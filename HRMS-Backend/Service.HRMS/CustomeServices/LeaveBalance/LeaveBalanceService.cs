using Domain.HRMS.Exceptions;
using Domain.HRMS.ViewModels;
using Microsoft.EntityFrameworkCore;
using Repository.HRMS.Repositories;
using Service.HRMS.Helpers;
using LeaveEntity = Domain.HRMS.Models.LeaveType;

namespace Service.HRMS.CustomeServices.LeaveBalance
{
    public class LeaveBalanceService : ILeaveBalanceService
    {
        private readonly IRepository<EmployeeLeaveBalance> _repo;
        private readonly IRepository<LeaveEntity> _leaveTypeRepo;
        private readonly IAuditLogHelper _auditLogHelper;

        public LeaveBalanceService(
            IRepository<EmployeeLeaveBalance> repo,
            IRepository<LeaveEntity> leaveTypeRepo,
            IAuditLogHelper auditLogHelper)
        {
            _repo = repo;
            _leaveTypeRepo = leaveTypeRepo;
            _auditLogHelper = auditLogHelper;
        }

        public async Task InitializeAsync(Guid employeeId, int year)
        {
            var leaveTypes = await _leaveTypeRepo.GetAllAsync();

            if (!leaveTypes.Any())
                throw new BusinessException("No leave types configured");

            foreach (var leaveType in leaveTypes)
            {
                var exists = await _repo.FindAsync(b =>
                    b.EmployeeId == employeeId &&
                    b.LeaveTypeId == leaveType.Id &&
                    b.Year == year);

                if (exists.Any()) continue;

                await _repo.AddAsync(new EmployeeLeaveBalance
                {
                    Id = Guid.NewGuid(),
                    EmployeeId = employeeId,
                    LeaveTypeId = leaveType.Id,
                    Year = year,
                    TotalAllowed = leaveType.MaxDaysPerYear,
                    Used = 0
                });
            }

            await _repo.SaveChangesAsync();

            await _auditLogHelper.LogAsync(
                userId: employeeId,
                action: "INITIALIZE",
                module: "LeaveBalance",
                description: $"Leave balance initialized. EmployeeId={employeeId}, Year={year}"
            );
        }

        public async Task<IEnumerable<EmployeeLeaveBalanceViewModel>> GetByEmployeeAsync(
            Guid employeeId,
            int year)
        {
            var balances = await _repo.FindAsync(
                b => b.EmployeeId == employeeId && b.Year == year,
                include: q => q.Include(x => x.LeaveType)
            );

            return balances.Select(b => new EmployeeLeaveBalanceViewModel
            {
                EmployeeId = b.EmployeeId,
                LeaveTypeId = b.LeaveTypeId,
                LeaveTypeName = b.LeaveType.Name,
                Year = b.Year,
                TotalAllowed = b.TotalAllowed,
                Used = b.Used,
                Remaining = b.Remaining
            });
        }

        public async Task<IEnumerable<EmployeeLeaveBalanceViewModel>> GetAllAsync(int year)
        {
            var balances = await _repo.FindAsync(
                b => b.Year == year,
                include: q => q
                    .Include(x => x.Employee)
                    .Include(x => x.LeaveType)
            );

            return balances.Select(b => new EmployeeLeaveBalanceViewModel
            {
                EmployeeId = b.EmployeeId,
                EmployeeName = $"{b.Employee.FirstName} {b.Employee.LastName}",
                LeaveTypeId = b.LeaveTypeId,
                LeaveTypeName = b.LeaveType.Name,
                Year = b.Year,
                TotalAllowed = b.TotalAllowed,
                Used = b.Used,
                Remaining = b.Remaining
            });
        }
    }
}
