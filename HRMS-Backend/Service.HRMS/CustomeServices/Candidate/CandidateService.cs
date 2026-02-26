using Domain.HRMS.Enums;
using Domain.HRMS.Exceptions;
using Domain.HRMS.ViewModels;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.ActionConstraints;
using Repository.HRMS.Repositories;
using Service.HRMS.CustomeServices.Candidate;
using Service.HRMS.Helpers;

using CandidateEntity = Domain.HRMS.Models.Candidate;
using JobOpeningEntity = Domain.HRMS.Models.JobOpening;

namespace Service.HRMS.CustomeServices.Recruitment
{
    public class CandidateService : ICandidateService
    {
        private readonly IRepository<CandidateEntity> _candidateRepo;
        private readonly IRepository<JobOpeningEntity> _jobRepo;
        private readonly IAuditLogHelper _auditLogHelper;

        public CandidateService(
            IRepository<CandidateEntity> candidateRepo,
            IRepository<JobOpeningEntity> jobRepo,
            IAuditLogHelper auditLogHelper)
        {
            _candidateRepo = candidateRepo;
            _jobRepo = jobRepo;
            _auditLogHelper = auditLogHelper;
        }

        public async Task<CandidateResponse> ApplyAsync(CandidateViewModel model)
        {
            var job = await _jobRepo.GetByIdAsync(model.JobOpeningId)
                ?? throw new BusinessException("Job opening not found");

            if (!job.IsActive)
                throw new BusinessException("Job opening is closed");

            var email = model.Email.Trim().ToLower();
            var exists = await _candidateRepo.FindAsync(c => c.Email.ToLower() == email);

            if (exists.Any())
                throw new BusinessException("Candidate with same email already exists");

            var entity = new CandidateEntity
            {
                Id = Guid.NewGuid(),
                JobOpeningId = model.JobOpeningId,
                FullName = model.FullName.Trim(),
                Email = email,
                PhoneNumber = model.PhoneNumber.Trim(),
                Status = CandidateStatus.Applied,
                AppliedDate = DateTime.UtcNow
            };

            await _candidateRepo.AddAsync(entity);
            await _candidateRepo.SaveChangesAsync();

            await _auditLogHelper.LogAsync(
                userId: null,
                action: "APPLY",
                module: "Recruitment/Candidate",
                description: $"Candidate applied. CandidateId={entity.Id}, JobOpeningId={entity.JobOpeningId}, Name={entity.FullName}, Email={entity.Email}"
            );

            return Map(entity);
        }

        public async Task<IEnumerable<CandidateResponse>> GetByJobAsync(Guid jobOpeningId)
        {
            var list = await _candidateRepo.FindAsync(c => c.JobOpeningId == jobOpeningId);
            return list.Select(Map);
        }

        public async Task<CandidateResponse> GetByIdAsync(Guid candidateId)
        {
            var entity = await _candidateRepo.GetByIdAsync(candidateId)
                ?? throw new BusinessException("Candidate not found");

            return Map(entity);
        }

        public async Task UpdateStatusAsync(Guid candidateId, CandidateStatus status)
        {
            var entity = await _candidateRepo.GetByIdAsync(candidateId)
                ?? throw new BusinessException("Candidate not found");

            var oldStatus = entity.Status;

            entity.Status = status;
            _candidateRepo.Update(entity);
            await _candidateRepo.SaveChangesAsync();

            await _auditLogHelper.LogAsync(
                userId: null,
                action: "STATUS_UPDATE",
                module: "Recruitment/Candidate",
                description: $"Candidate status updated. CandidateId={entity.Id}, Name={entity.FullName}, OldStatus={oldStatus}, NewStatus={entity.Status}"
            );
        }
        public async Task<IEnumerable<CandidateResponse>> GetAllAsync()
        {
            var candidates = await _candidateRepo.GetAllAsync();

            return candidates.Select(c => new CandidateResponse
            {
                Id = c.Id,
                JobOpeningId = c.JobOpeningId,
                FullName = c.FullName,
                Email = c.Email,
                PhoneNumber = c.PhoneNumber,
                Status = c.Status.ToString(), 
                AppliedDate = c.AppliedDate
            });
        }
        private static CandidateResponse Map(CandidateEntity c)
        {
            return new CandidateResponse
            {
                Id = c.Id,
                JobOpeningId = c.JobOpeningId,
                FullName = c.FullName,
                Email = c.Email,
                PhoneNumber = c.PhoneNumber,
                Status = c.Status.ToString(),
                AppliedDate = c.AppliedDate
            };
        }
    }
}
