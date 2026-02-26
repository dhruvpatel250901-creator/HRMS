using Domain.HRMS.ViewModels;

namespace Service.HRMS.CustomeServices.LeaveBalance
{
    public interface ILeaveBalanceService
    {
        Task InitializeAsync(Guid employeeId, int year);
        Task<IEnumerable<EmployeeLeaveBalanceViewModel>> GetByEmployeeAsync(Guid employeeId, int year);
        Task<IEnumerable<EmployeeLeaveBalanceViewModel>> GetAllAsync(int year);
    }
}
