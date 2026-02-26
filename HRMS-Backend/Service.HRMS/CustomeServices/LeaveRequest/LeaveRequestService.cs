using Domain.HRMS.Enums;
using Domain.HRMS.Exceptions;
using Domain.HRMS.Models;
using Domain.HRMS.ViewModels;
using Repository.HRMS.Repositories;
using Service.HRMS.Helpers;
using Service.HRMS.CustomeServices.Notifications;
using LeaveTypeEntity = Domain.HRMS.Models.LeaveType;
using PayrollEntity = Domain.HRMS.Models.Payroll;

namespace Service.HRMS.CustomeServices.Leave
{
    public class LeaveRequestService : ILeaveRequestService
    {
        private readonly IRepository<LeaveRequest> _leaveRequestRepo;
        private readonly IRepository<Employee> _employeeRepo;
        private readonly IRepository<LeaveTypeEntity> _leaveTypeRepo;
        private readonly IRepository<EmployeeLeaveBalance> _leaveBalanceRepo;
        private readonly IRepository<PayrollEntity> _payrollRepo;
        private readonly IAuditLogHelper _auditLogHelper;
        private readonly INotificationsService _notificationsService;
        private readonly IRepository<User> _userRepo;
        private readonly IRepository<UserRole> _userRoleRepo;
        private readonly IRepository<Role> _roleRepo;

        public LeaveRequestService(
            IRepository<LeaveRequest> leaveRequestRepo,
            IRepository<Employee> employeeRepo,
            IRepository<LeaveTypeEntity> leaveTypeRepo,
            IRepository<EmployeeLeaveBalance> leaveBalanceRepo,
            IRepository<PayrollEntity> payrollRepo,
            IRepository<User> userRepo,
            IRepository<UserRole> userRoleRepo,
            IRepository<Role> roleRepo,
            IAuditLogHelper auditLogHelper,
            INotificationsService notificationsService)
        {
            _leaveRequestRepo = leaveRequestRepo;
            _employeeRepo = employeeRepo;
            _leaveTypeRepo = leaveTypeRepo;
            _leaveBalanceRepo = leaveBalanceRepo;
            _userRepo = userRepo;
            _userRoleRepo = userRoleRepo;
            _roleRepo = roleRepo;
            _payrollRepo = payrollRepo;
            _auditLogHelper = auditLogHelper;
            _notificationsService = notificationsService;
        }
        private static LeaveRequestResponse Map(
            LeaveRequest r,
            Employee emp,
            Dictionary<Guid, string> leaveTypeDict)
        {
            return new LeaveRequestResponse
            {
                Id = r.Id,
                EmployeeId = r.EmployeeId,
                EmployeeName = $"{emp.FirstName} {emp.LastName}",
                LeaveTypeId = r.LeaveTypeId,
                LeaveTypeName = leaveTypeDict.TryGetValue(r.LeaveTypeId, out var lt) ? lt : "N/A",
                StartDate = r.FromDate,
                EndDate = r.ToDate,
                TotalDays = (r.ToDate - r.FromDate).Days + 1,
                Status = r.Status.ToString(),
                Reason = r.Reason
            };
        }
        public async Task<LeaveRequestResponse> ApplyAsync(LeaveRequestViewModel model)
        {
            if (model == null)
                throw new BusinessException("Invalid request");

            var entity = new LeaveRequest
            {
                Id = Guid.NewGuid(),
                EmployeeId = model.EmployeeId,
                LeaveTypeId = model.LeaveTypeId,
                FromDate = model.StartDate.Date,
                ToDate = model.EndDate.Date,
                Reason = model.Reason,
                Status = LeaveStatus.Pending,
                CreatedAt = DateTime.UtcNow
            };

            await _leaveRequestRepo.AddAsync(entity);
            await _leaveRequestRepo.SaveChangesAsync();

            var employee = await _employeeRepo.GetByIdAsync(model.EmployeeId)
                ?? throw new BusinessException("Employee not found");

            var hrEmployeeIds = await GetHrEmployeeIdsAsync();

            foreach (var hrEmployeeId in hrEmployeeIds)
            {
                await _notificationsService.CreateAsync(new NotificationViewModel
                {
                    EmployeeId = hrEmployeeId,
                    Title = "New Leave Request",
                    Message = $"{employee.FirstName} {employee.LastName} applied for leave from {entity.FromDate:dd MMM yyyy} to {entity.ToDate:dd MMM yyyy}."
                });
            }

            var leaveTypes = await _leaveTypeRepo.GetAllAsync();
            var leaveTypeDict = leaveTypes.ToDictionary(x => x.Id, x => x.Name);

            return Map(entity, employee, leaveTypeDict);
        }
        public async Task ApproveAsync(Guid requestId)
        {
            var request = await _leaveRequestRepo.GetByIdAsync(requestId)
                ?? throw new BusinessException("Leave request not found");

            if (request.Status != LeaveStatus.Pending)
                throw new BusinessException("Leave already processed");

            request.Status = LeaveStatus.Approved;
            _leaveRequestRepo.Update(request);
            await _leaveRequestRepo.SaveChangesAsync();

            await _notificationsService.CreateAsync(new NotificationViewModel
            {
                EmployeeId = request.EmployeeId,
                Title = "Leave Approved",
                Message = $"Your leave request from {request.FromDate:dd MMM yyyy} to {request.ToDate:dd MMM yyyy} has been approved.",
            });
        }
        public async Task RejectAsync(Guid requestId)
        {
            var request = await _leaveRequestRepo.GetByIdAsync(requestId)
                ?? throw new BusinessException("Leave request not found");

            if (request.Status != LeaveStatus.Pending)
                throw new BusinessException("Leave already processed");

            request.Status = LeaveStatus.Rejected;
            _leaveRequestRepo.Update(request);
            await _leaveRequestRepo.SaveChangesAsync();

            await _notificationsService.CreateAsync(new NotificationViewModel
            {
                EmployeeId = request.EmployeeId,
                Title = "Leave Rejected",
                Message = $"Your leave request from {request.FromDate:dd MMM yyyy} to {request.ToDate:dd MMM yyyy} has been rejected.",
            });
        }
        public async Task CancelAsync(Guid requestId)
        {
            var request = await _leaveRequestRepo.GetByIdAsync(requestId)
                ?? throw new BusinessException("Leave request not found");

            request.Status = LeaveStatus.Cancelled;
            _leaveRequestRepo.Update(request);
            await _leaveRequestRepo.SaveChangesAsync();
        }
        public async Task<IEnumerable<LeaveRequestResponse>> GetPendingAsync()
        {
            var requests = await _leaveRequestRepo.FindAsync(x =>
                x.Status == LeaveStatus.Pending && !x.IsDeleted);

            var employees = await _employeeRepo.GetAllAsync();
            var employeeDict = employees.ToDictionary(e => e.Id);

            var leaveTypes = await _leaveTypeRepo.GetAllAsync();
            var leaveTypeDict = leaveTypes.ToDictionary(l => l.Id, l => l.Name);

            return requests
                .OrderByDescending(x => x.CreatedAt)
                .Select(r => Map(r, employeeDict[r.EmployeeId], leaveTypeDict));
        }
        public async Task<IEnumerable<LeaveRequestResponse>> GetMyAsync(Guid employeeId)
        {
            var requests = await _leaveRequestRepo.FindAsync(x =>
                x.EmployeeId == employeeId && !x.IsDeleted);

            var employee = await _employeeRepo.GetByIdAsync(employeeId)
                ?? throw new BusinessException("Employee not found");

            var leaveTypes = await _leaveTypeRepo.GetAllAsync();
            var leaveTypeDict = leaveTypes.ToDictionary(x => x.Id, x => x.Name);

            return requests
                .OrderByDescending(x => x.CreatedAt)
                .Select(r => Map(r, employee, leaveTypeDict));
        }
        public async Task<IEnumerable<LeaveRequestResponse>> GetByEmployeeAsync(Guid employeeId)
        {
            return await GetMyAsync(employeeId);
        }
        private async Task<List<Guid>> GetHrEmployeeIdsAsync()
        {
            var hrRole = (await _roleRepo.FindAsync(r => r.Name == "HR"))
                            .FirstOrDefault();

            if (hrRole == null)
                return new List<Guid>();

            var hrUserRoles = await _userRoleRepo
                .FindAsync(ur => ur.RoleId == hrRole.Id);

            var hrUserIds = hrUserRoles
                .Select(ur => ur.UserId)
                .ToList();

            if (!hrUserIds.Any())
                return new List<Guid>();

            var hrEmployees = await _employeeRepo
                .FindAsync(e => hrUserIds.Contains(e.UserId));

            return hrEmployees
                .Select(e => e.Id)
                .ToList();
        }
    }
}