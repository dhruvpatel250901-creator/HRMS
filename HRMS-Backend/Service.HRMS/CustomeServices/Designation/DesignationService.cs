using Domain.HRMS.Exceptions;
using Domain.HRMS.ViewModels;
using Repository.HRMS.Repositories;
using Service.HRMS.CustomeServices.Designation;
using Service.HRMS.Helpers;

using DesignationEntity = Domain.HRMS.Models.Designation;

namespace Service.HRMS.CustomeServices.DesignationService
{
    public class DesignationService : IDesignationService
    {
        private readonly IRepository<DesignationEntity> _repo;
        private readonly IAuditLogHelper _auditLogHelper;

        public DesignationService(
            IRepository<DesignationEntity> repo,
            IAuditLogHelper auditLogHelper)
        {
            _repo = repo;
            _auditLogHelper = auditLogHelper;
        }

        public async Task<DesignationResponse> CreateAsync(DesignationViewModel model)
        {
            var name = model.Name.Trim();

            var exists = await _repo.FindAsync(
                d => d.Name.ToLower() == name.ToLower());

            if (exists.Any())
                throw new BusinessException("Designation already exists");

            var entity = new DesignationEntity
            {
                Id = Guid.NewGuid(),
                Name = name,
                IsActive = true
            };
            await _repo.AddAsync(entity);
            await _repo.SaveChangesAsync();

            await _auditLogHelper.LogAsync(
                userId: null,
                action: "CREATE",
                module: "Designation",
                description: $"Designation created. DesignationId={entity.Id}, Name={entity.Name}"
            );
            return Map(entity);
        }

        public async Task<IEnumerable<DesignationResponse>> GetAllAsync()
        {
            var designations = await _repo.GetAllAsync();

            return designations
                .OrderBy(d => d.Name)
                .Select(Map);
        }

        public async Task ActivateAsync(Guid id)
        {
            var entity = await _repo.GetByIdAsync(id)
                ?? throw new BusinessException("Designation not found");

            entity.IsActive = true;
            _repo.Update(entity);
            await _repo.SaveChangesAsync();

            await _auditLogHelper.LogAsync(
                userId: null,
                action: "ACTIVATE",
                module: "Designation",
                description: $"Designation activated. DesignationId={entity.Id}, Name={entity.Name}"
            );
        }

        public async Task DeactivateAsync(Guid id)
        {
            var entity = await _repo.GetByIdAsync(id)
                ?? throw new BusinessException("Designation not found");

            entity.IsActive = false;
            _repo.Update(entity);
            await _repo.SaveChangesAsync();

            await _auditLogHelper.LogAsync(
                userId: null,
                action: "DEACTIVATE",
                module: "Designation",
                description: $"Designation deactivated. DesignationId={entity.Id}, Name={entity.Name}"
            );
        }

        private static DesignationResponse Map(DesignationEntity d)
        {
            return new DesignationResponse
            {
                Id = d.Id,
                Name = d.Name,
                IsActive = d.IsActive
            };
        }
    }
}