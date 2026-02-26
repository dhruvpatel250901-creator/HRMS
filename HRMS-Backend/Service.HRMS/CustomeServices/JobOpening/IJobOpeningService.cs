using Domain.HRMS.ViewModels;

namespace Service.HRMS.CustomeServices.JobOpening
{
    public interface IJobOpeningService
    {
        Task<JobOpeningResponse> CreateJob(JobOpeningViewModel model);
        Task<IEnumerable<JobOpeningResponse>> GetAllAsync();
        Task<JobOpeningResponse> GetByIdAsync(Guid Id);
        Task CloseJobAsync (Guid Id);
    }
}
