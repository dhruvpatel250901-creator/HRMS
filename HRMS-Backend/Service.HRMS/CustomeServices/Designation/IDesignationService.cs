using Domain.HRMS.ViewModels;

namespace Service.HRMS.CustomeServices.Designation
{
    public interface IDesignationService
    {
        Task<DesignationResponse> CreateAsync(DesignationViewModel model);
        Task<IEnumerable<DesignationResponse>> GetAllAsync();
        Task ActivateAsync(Guid id);
        Task DeactivateAsync(Guid id);
    }
}
