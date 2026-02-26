using Domain.HRMS.ViewModels;

namespace Service.HRMS.CustomeServices.PMS
{
    public interface IKPIService
    {
        Task<KPIResponse> CreateAsync(KPIViewModel model);
        Task<IEnumerable<KPIResponse>> GetAllAsync();
        Task<KPIResponse> GetByIdAsync(Guid id);
        Task DisableAsync(Guid id);
    }
}