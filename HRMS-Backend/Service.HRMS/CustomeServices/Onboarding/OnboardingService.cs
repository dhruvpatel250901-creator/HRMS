using Domain.HRMS.Enums;
using Domain.HRMS.Exceptions;
using Domain.HRMS.Models;
using Domain.HRMS.ViewModels;
using Repository.HRMS.Repositories;
using Service.HRMS.CustomeServices.Onboarding;
using Service.HRMS.CustomeServices.OnboardingTask;
using Service.HRMS.Helpers;
using CandidateEntity = Domain.HRMS.Models.Candidate;
using OnboardingEntity = Domain.HRMS.Models.Onboarding;

namespace Service.HRMS.CustomeServices.OnboardingService
{
    public class OnboardingService : IOnboardingService
    {
        private readonly IRepository<OnboardingEntity> _repo;
        private readonly IRepository<CandidateEntity> _candidateRepo;
        private readonly IAuditLogHelper _auditLogHelper;
        private readonly IOnboardingTaskService _onboardingTaskService;

        public OnboardingService(
            IRepository<OnboardingEntity> repo,
            IRepository<CandidateEntity> candidateRepo,
            IAuditLogHelper auditLogHelper,
            IOnboardingTaskService onboardingTaskService)
        {
            _repo = repo;
            _candidateRepo = candidateRepo;
            _auditLogHelper = auditLogHelper;
            _onboardingTaskService = onboardingTaskService;
        }
        public async Task<OnboardingResponse> StartAsync(OnboardingViewModel model)
        {
            var candidate = await _candidateRepo.GetByIdAsync(model.CandidateId)
                ?? throw new BusinessException("Candidate not found");

            if (candidate.Status != CandidateStatus.Selected)
                throw new BusinessException("Only selected candidates can be onboarded");

            var exists = await _repo.FindAsync(o => o.CandidateId == model.CandidateId);
            if (exists.Any())
                throw new BusinessException("Onboarding already started for this candidate");

            var entity = new OnboardingEntity
            {
                Id = Guid.NewGuid(),
                CandidateId = model.CandidateId,
                Status = OnboardingStatus.InProgress,
                StartDate = DateTime.UtcNow
            };

            await _repo.AddAsync(entity);
            await _repo.SaveChangesAsync();

            await _onboardingTaskService.CreateDefaultTasksAsync(entity.Id);

            await _auditLogHelper.LogAsync(
                userId: null,
                action: "START",
                module: "Onboarding",
                description: $"Onboarding started. OnboardingId={entity.Id}, CandidateId={entity.CandidateId}"
            );

            return new OnboardingResponse
            {
                Id = entity.Id,
                CandidateId = entity.CandidateId,

                CandidateName = candidate.FullName,
                CandidateEmail = candidate.Email,
                CandidatePhone = candidate.PhoneNumber,

                Status = entity.Status.ToString(),
                StartDate = entity.StartDate,
                CompletedDate = entity.CompletedDate
            };
        }

        public async Task<IEnumerable<OnboardingResponse>> GetAllAsync()
        {
            var onboardings = await _repo.GetAllAsync();
            var candidates = await _candidateRepo.GetAllAsync();

            return onboardings.Select(o =>
            {
                var candidate = candidates.FirstOrDefault(c => c.Id == o.CandidateId);

                return new OnboardingResponse
                {
                    Id = o.Id,
                    CandidateId = o.CandidateId,

                    CandidateName = candidate?.FullName,
                    CandidateEmail = candidate?.Email,
                    CandidatePhone = candidate?.PhoneNumber,
                    Status = o.Status.ToString(),
                    StartDate = o.StartDate,
                    CompletedDate = o.CompletedDate
                };
            });
        }
        public async Task CompleteAsync(Guid onboardingId)
        {
            var onboarding = await _repo.GetByIdAsync(onboardingId)
                ?? throw new BusinessException("Onboarding not found");

            if (onboarding.Status == OnboardingStatus.Completed)
                throw new BusinessException("Onboarding already completed");

            onboarding.Status = OnboardingStatus.Completed;
            onboarding.CompletedDate = DateTime.UtcNow;

            _repo.Update(onboarding);
            await _repo.SaveChangesAsync();

            await _auditLogHelper.LogAsync(
                userId: null,
                action: "COMPLETE",
                module: "Onboarding",
                description: $"Onboarding completed. OnboardingId={onboarding.Id}, CandidateId={onboarding.CandidateId}"
            );
        }
    }
}