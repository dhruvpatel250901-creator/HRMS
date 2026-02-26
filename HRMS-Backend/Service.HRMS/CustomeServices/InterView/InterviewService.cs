using Domain.HRMS.Exceptions;
using Domain.HRMS.ViewModels;
using Repository.HRMS.Repositories;
using Service.HRMS.Helpers;

using InterviewEntity = Domain.HRMS.Models.Interview;
using CandidateEntity = Domain.HRMS.Models.Candidate;

namespace Service.HRMS.CustomeServices.InterView
{
    public class InterviewService : IInterviewService
    {
        private readonly IRepository<InterviewEntity> _repo;
        private readonly IRepository<CandidateEntity> _candidateRepo;
        private readonly IAuditLogHelper _auditLogHelper;

        public InterviewService(
            IRepository<InterviewEntity> repo,
            IRepository<CandidateEntity> candidateRepo,
            IAuditLogHelper auditLogHelper)
        {
            _repo = repo;
            _candidateRepo = candidateRepo;
            _auditLogHelper = auditLogHelper;
        }

        public async Task<InterviewResponse> ScheduleAsync(InterviewViewModel model)
        {
            var candidate = await _candidateRepo.GetByIdAsync(model.CandidateId)
                ?? throw new BusinessException("Candidate not found");

            if (model.InterviewDate <= DateTime.UtcNow)
                throw new BusinessException("Interview date must be in future");

            var interview = new InterviewEntity
            {
                Id = Guid.NewGuid(),
                CandidateId = model.CandidateId,
                InterviewDate = model.InterviewDate,
                InterviewMode = model.InterviewMode.Trim(),
                Remarks = model.Remarks?.Trim()
            };

            await _repo.AddAsync(interview);
            await _repo.SaveChangesAsync();

            await _auditLogHelper.LogAsync(
                userId: null,
                action: "SCHEDULE",
                module: "Recruitment/Interview",
                description: $"Interview scheduled. InterviewId={interview.Id}, CandidateId={candidate.Id}, CandidateName={candidate.FullName}, InterviewDate={interview.InterviewDate:yyyy-MM-dd HH:mm:ss}, Mode={interview.InterviewMode}"
            );

            return new InterviewResponse
            {
                Id = interview.Id,
                CandidateId = interview.CandidateId,
                InterviewDate = interview.InterviewDate,
                InterviewMode = interview.InterviewMode,
                Remarks = interview.Remarks
            };
        }

        public async Task<IEnumerable<InterviewResponse>> GetByCandidateAsync(Guid candidateId)
        {
            var list = await _repo.FindAsync(i => i.CandidateId == candidateId);

            return list
                .OrderByDescending(i => i.InterviewDate)
                .Select(i => new InterviewResponse
                {
                    Id = i.Id,
                    CandidateId = i.CandidateId,
                    InterviewDate = i.InterviewDate,
                    InterviewMode = i.InterviewMode,
                    Remarks = i.Remarks
                });
        }
    }
}