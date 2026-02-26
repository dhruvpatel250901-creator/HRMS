using Domain.HRMS.Enums;
using Domain.HRMS.ViewModels;

namespace Service.HRMS.CustomeServices.Candidate
{
    public interface ICandidateService
    {
        Task<CandidateResponse> ApplyAsync (CandidateViewModel model);
        Task<IEnumerable<CandidateResponse>> GetByJobAsync (Guid jobOpeningId);
        Task <CandidateResponse> GetByIdAsync (Guid candidateId);
        Task UpdateStatusAsync (Guid candidateId, CandidateStatus status);
        Task<IEnumerable<CandidateResponse>> GetAllAsync();
    }
}
