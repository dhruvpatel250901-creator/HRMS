using Domain.HRMS.Exceptions;
using Domain.HRMS.ViewModels;
using Repository.HRMS.Repositories;
using Service.HRMS.CustomeServices.JobOpening;
using Service.HRMS.Helpers;

using JobOpeningEntity = Domain.HRMS.Models.JobOpening;

namespace Service.HRMS.CustomeServices.Recruitment
{
    public class JobOpeningService : IJobOpeningService
    {
        private readonly IRepository<JobOpeningEntity> _repo;
        private readonly IAuditLogHelper _auditLogHelper;

        public JobOpeningService(
            IRepository<JobOpeningEntity> repo,
            IAuditLogHelper auditLogHelper)
        {
            _repo = repo;
            _auditLogHelper = auditLogHelper;
        }

        public async Task<JobOpeningResponse> CreateJob(JobOpeningViewModel model)
        {
            if (string.IsNullOrWhiteSpace(model.Title))
                throw new BusinessException("Job title is required");

            if (string.IsNullOrWhiteSpace(model.Department))
                throw new BusinessException("Department is required");

            if (model.Vacancies <= 0)
                throw new BusinessException("Vacancies must be greater than 0");

            var entity = new JobOpeningEntity
            {
                Id = Guid.NewGuid(),
                Title = model.Title.Trim(),
                Department = model.Department.Trim(),
                Vacancies = model.Vacancies,
                OpenDate = DateTime.UtcNow,
                IsActive = true
            };

            await _repo.AddAsync(entity);
            await _repo.SaveChangesAsync();

            await _auditLogHelper.LogAsync(
                userId: null,
                action: "CREATE",
                module: "Recruitment/JobOpening",
                description: $"Job opening created. JobOpeningId={entity.Id}, Title={entity.Title}, Department={entity.Department}, Vacancies={entity.Vacancies}"
            );

            return Map(entity);
        }

        public async Task<IEnumerable<JobOpeningResponse>> GetAllAsync()
        {
            var list = await _repo.GetAllAsync();
            return list.Select(Map);
        }

        public async Task<JobOpeningResponse> GetByIdAsync(Guid id)
        {
            var entity = await _repo.GetByIdAsync(id)
                ?? throw new BusinessException("Job opening not found");

            return Map(entity);
        }

        public async Task CloseJobAsync(Guid id)
        {
            var entity = await _repo.GetByIdAsync(id)
                ?? throw new BusinessException("Job opening not found");

            if (!entity.IsActive)
                throw new BusinessException("Job opening already closed");

            entity.IsActive = false;
            _repo.Update(entity);
            await _repo.SaveChangesAsync();

            await _auditLogHelper.LogAsync(
                userId: null,
                action: "CLOSE",
                module: "Recruitment/JobOpening",
                description: $"Job opening closed. JobOpeningId={entity.Id}, Title={entity.Title}"
            );
        }

        private static JobOpeningResponse Map(JobOpeningEntity e)
        {
            return new JobOpeningResponse
            {
                Id = e.Id,
                Title = e.Title,
                Department = e.Department,
                Vacancies = e.Vacancies,
                OpenDate = e.OpenDate,
                IsActive = e.IsActive
            };
        }
    }
}
