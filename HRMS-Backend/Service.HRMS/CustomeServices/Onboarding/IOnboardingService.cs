using Domain.HRMS.ViewModels;

namespace Service.HRMS.CustomeServices.Onboarding
{
    public interface IOnboardingService
    {
        Task<OnboardingResponse> StartAsync(OnboardingViewModel model);
        Task<IEnumerable<OnboardingResponse>> GetAllAsync();
        Task CompleteAsync(Guid onboardingId);
    }
}
