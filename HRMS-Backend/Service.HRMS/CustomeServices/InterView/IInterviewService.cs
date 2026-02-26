using Domain.HRMS.ViewModels;

namespace Service.HRMS.CustomeServices.InterView
{
    public interface IInterviewService
    {
        Task<InterviewResponse> ScheduleAsync(InterviewViewModel model);
        Task<IEnumerable<InterviewResponse>> GetByCandidateAsync(Guid candidateId);
    }
}