using Domain.HRMS.ViewModels;

namespace Service.HRMS.CustomeServices.PMS
{
    public interface IEmployeeKPIService
    {
        Task<EmployeeKPIResponse> AssignAsync(EmployeeKPIViewModel model);
        Task<IEnumerable<EmployeeKPIResponse>> GetByEmployeeAsync(Guid employeeId,int year,int month);
        Task UpdateAchievedAsync(Guid employeeKpiId, UpdateEmployeeKPIViewModel model);
        Task<IEnumerable<EmployeeKPIResponse>> GetAllAsync(Guid? employeeId,int? year,int? month);
        Task FinalizeAsync(Guid employeeKpiId , string remarks);
    }
}
