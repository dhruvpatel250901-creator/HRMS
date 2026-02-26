using Domain.HRMS.Exceptions;
using Domain.HRMS.Models;
using Domain.HRMS.ViewModels;
using Repository.HRMS.Repositories;
using Service.HRMS.CustomeServices.Notifications;
using Service.HRMS.Helpers;

using OvertimeEntity = Domain.HRMS.Models.Overtime;

namespace Service.HRMS.CustomeServices.Overtime
{
    public class OvertimeService : IOverTimeService
    {
        private readonly IRepository<OvertimeEntity> _repo;
        private readonly IRepository<Employee> _employeeRepo;
        private readonly IAuditLogHelper _auditLogHelper;
        private readonly IRepository<User> _userRepo;
        private readonly IRepository<UserRole> _userRoleRepo;
        private readonly IRepository<Role> _roleRepo;
        private readonly INotificationsService _notificationsService;

        public OvertimeService(
            IRepository<OvertimeEntity> repo,
            IRepository<Employee> employeeRepo,
            IRepository<User> userRepo,
            IRepository<UserRole> userRoleRepo,
            IRepository<Role> roleRepo,
            IAuditLogHelper auditLogHelper,
            INotificationsService notificationsService)
        {
            _repo = repo;
            _employeeRepo = employeeRepo;
            _userRepo = userRepo;
            _userRoleRepo = userRoleRepo;
            _roleRepo = roleRepo;
            _notificationsService = notificationsService;
            _auditLogHelper = auditLogHelper;
        }
        private async Task<List<Guid>> GetHrEmployeeIdsAsync()
        {
            var hrRole = (await _roleRepo.FindAsync(r => r.Name == "HR"))
                            .FirstOrDefault();

            if (hrRole == null)
                return new();

            var hrUserIds = (await _userRoleRepo
                .FindAsync(ur => ur.RoleId == hrRole.Id))
                .Select(ur => ur.UserId)
                .ToList();

            if (!hrUserIds.Any())
                return new();

            var hrEmployees = await _employeeRepo
                .FindAsync(e => hrUserIds.Contains(e.UserId));

            return hrEmployees.Select(e => e.Id).ToList();
        }
        public async Task CreateAsync(Guid userId, OvertimeViewModel model)
        {
            if (model.Hours <= 0 || model.Hours > 6)
                throw new BusinessException("Overtime hours must be between 1 and 6");

            var employee = (await _employeeRepo.FindAsync(
                e => e.UserId == userId && !e.IsDeleted))
                .FirstOrDefault()
                ?? throw new BusinessException("Employee not found for this user");

            var exists = await _repo.FindAsync(o =>
                o.EmployeeId == employee.Id &&
                o.Date.Date == model.Date.Date &&
                !o.IsDeleted);

            if (exists.Any())
                throw new BusinessException("Overtime already recorded for this date");

            var entity = new OvertimeEntity
            {
                Id = Guid.NewGuid(),
                EmployeeId = employee.Id,
                Date = model.Date.Date,
                Hours = model.Hours,
                RatePerHour = 0,
                IsApproved = false,
                IsRejected = false,
                RejectionReason = null
            };
            await _repo.AddAsync(entity);
            await _repo.SaveChangesAsync();

            var hrEmployeeIds = await GetHrEmployeeIdsAsync();
            foreach(var hrId in hrEmployeeIds)
            {
                await _notificationsService.CreateAsync(new NotificationViewModel
                {
                    EmployeeId = hrId,
                    Title = "New Overtime Request",
                    Message = $"{employee.FirstName} {employee.LastName} requested {model.Hours} hour(s) overtime on {model.Date:dd MMM yyyy}."
                });
            }

            await _auditLogHelper.LogAsync(
                userId: userId,
                action: "CREATE",
                module: "Overtime",
                description: $"Overtime created. EmployeeId={employee.Id}, Date={model.Date:yyyy-MM-dd}, Hours={model.Hours}"
            );
        }
        public async Task<IEnumerable<OvertimeResponse>> GetMyOvertimeAsync(Guid userId)
        {
            var employee = (await _employeeRepo.FindAsync(
                e => e.UserId == userId && !e.IsDeleted))
                .FirstOrDefault()
                ?? throw new BusinessException("Employee not found for this user");

            var list = (await _repo.FindAsync(
                o => o.EmployeeId == employee.Id && !o.IsDeleted))
                .OrderByDescending(o => o.Date);
            return list.Select(o => new OvertimeResponse
            {
                Id = o.Id,
                EmployeeId = o.EmployeeId,
                Date = o.Date,
                Hours = o.Hours,
                IsApproved = o.IsApproved,
                IsRejected = o.IsRejected,
                RejectionReason = o.RejectionReason
            });
        }
        public async Task<IEnumerable<OvertimeResponse>> GetByEmployeeAsync(Guid employeeId)
        {
            var list = (await _repo.FindAsync(
                o => o.EmployeeId == employeeId && !o.IsDeleted))
                .OrderByDescending(o => o.Date);
            return list.Select(o => new OvertimeResponse
            {
                Id = o.Id,
                EmployeeId = o.EmployeeId,
                Date = o.Date,
                Hours = o.Hours,
                IsApproved = o.IsApproved,
                IsRejected = o.IsRejected,
                RejectionReason = o.RejectionReason
            });
        }
        public async Task<IEnumerable<OvertimeResponse>> GetAllAsync()
        {
            var overtimeList = await _repo.GetAllAsync();
            var employees = await _employeeRepo.GetAllAsync();
            return overtimeList
                .Where(o => !o.IsDeleted)
                .Select(o =>
                {
                    var emp = employees.FirstOrDefault(e => e.Id == o.EmployeeId);

                    return new OvertimeResponse
                    {
                        Id = o.Id,
                        EmployeeId = o.EmployeeId,
                        EmployeeName = emp != null
                            ? $"{emp.FirstName} {emp.LastName}"
                            : "-",
                        Date = o.Date,
                        Hours = o.Hours,
                        IsApproved = o.IsApproved,
                        IsRejected = o.IsRejected,
                        RejectionReason = o.RejectionReason
                    };
                });
        }
        public async Task ApprovedAsync(Guid overtimeId)
        {
            var overtime = await _repo.GetByIdAsync(overtimeId)
                ?? throw new BusinessException("Overtime record not found");

            if (overtime.IsApproved)
                throw new BusinessException("Overtime already approved");

            if (overtime.IsRejected)
                throw new BusinessException("Rejected overtime cannot be approved");

            overtime.IsApproved = true;
            overtime.IsRejected = false;
            overtime.RejectionReason = null;

            _repo.Update(overtime);
            await _repo.SaveChangesAsync();

            await _notificationsService.CreateAsync(new NotificationViewModel
            {
                EmployeeId = overtime.EmployeeId,
                Title = "Overtime Approved",
                Message = $"Your overtime request for {overtime.Date:dd MMM yyyy} has been approved."
            });

            await _auditLogHelper.LogAsync(
                userId: overtime.EmployeeId,
                action: "APPROVE",
                module: "Overtime",
                description: $"Overtime approved. OvertimeId={overtime.Id}"
            );
        }
        public async Task RejectAsync(Guid overtimeId, string? rejectionReason)
        {
            var overtime = await _repo.GetByIdAsync(overtimeId)
                ?? throw new BusinessException("Overtime record not found");

            if (overtime.IsRejected)
                throw new BusinessException("Overtime already rejected");

            if (overtime.IsApproved)
                throw new BusinessException("Approved overtime cannot be rejected");

            overtime.IsRejected = true;
            overtime.IsApproved = false;
            overtime.RejectionReason = rejectionReason;

            _repo.Update(overtime);
            await _repo.SaveChangesAsync();

            await _notificationsService.CreateAsync(new NotificationViewModel
            {
                EmployeeId = overtime.EmployeeId,
                Title = "Overtime Rejected",
                Message = $"Your overtime request for {overtime.Date:dd MMM yyyy} has been rejected. Reason: {rejectionReason}"
            });

            await _auditLogHelper.LogAsync(
                userId: overtime.EmployeeId,
                action: "REJECT",
                module: "Overtime",
                description: $"Overtime rejected. OvertimeId={overtime.Id}, Reason={rejectionReason}"
            );
        }
    }
}