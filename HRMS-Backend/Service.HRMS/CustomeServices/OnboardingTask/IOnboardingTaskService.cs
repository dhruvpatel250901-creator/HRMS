using Domain.HRMS.ViewModels;
namespace Service.HRMS.CustomeServices.OnboardingTask
{
    public interface IOnboardingTaskService
    {
        Task<OnboardingTaskResponse> AddTaskAsync(OnboardingTaskViewModel model);
        Task<IEnumerable<OnboardingTaskResponse>> GetTasksAsync(Guid onboardingId);
        Task CompleteTaskAsync(Guid taskId);
        Task CreateDefaultTasksAsync(Guid onboardingId);
    }
}