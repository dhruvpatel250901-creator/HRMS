using Domain.HRMS.ViewModels;

namespace Service.HRMS.CustomeServices.ProfileService
{
    public interface IProfileService
    {
        Task<ProfileViewModel> GetMyProfileAsync(Guid userId);
        Task UpdateProfileAsync(ProfileViewModel model);
    }
}
