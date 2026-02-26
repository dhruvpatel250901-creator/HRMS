using Domain.HRMS.ViewModels;

namespace Service.HRMS.CustomeServices.Overtime
{
    public interface IOverTimeService
    {
        Task CreateAsync(Guid userId, OvertimeViewModel model);

        Task<IEnumerable<OvertimeResponse>> GetMyOvertimeAsync(Guid userId);

        Task<IEnumerable<OvertimeResponse>> GetByEmployeeAsync(Guid employeeId);
        Task<IEnumerable<OvertimeResponse>> GetAllAsync();
        Task ApprovedAsync(Guid overtimeId);
        Task RejectAsync(Guid overtimeId, string? rejectionReason);
    }
}
