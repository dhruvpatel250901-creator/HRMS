using Domain.HRMS.ViewModels;

namespace Service.HRMS.CustomeServices.Policies
{
    public interface IPolicyService
    {
        Task<PolicyResponse> CreateAsync(PolicyViewModel model);
        Task<IEnumerable<PolicyResponse>> GetAllAsync();
        Task<PolicyResponse> GetByIdAsync(Guid id);
        Task DisableAsync(Guid policyid);
    }
}
