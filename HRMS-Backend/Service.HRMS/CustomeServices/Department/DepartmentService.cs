using Domain.HRMS.Exceptions;
using Domain.HRMS.ViewModels;
using Repository.HRMS.Repositories;
using Service.HRMS.Helpers;
using DepartmentEntity = Domain.HRMS.Models.Department;

namespace Service.HRMS.CustomeServices.DepartmentService
{
    public class DepartmentService : IDepartmentService
    {
        private readonly IRepository<DepartmentEntity> _repo;
        private readonly IAuditLogHelper _auditLogHelper;
        public DepartmentService(
            IRepository<DepartmentEntity> repo,
            IAuditLogHelper auditLogHelper)
        {
            _repo = repo;
            _auditLogHelper = auditLogHelper;
        }

        public async Task<DepartmentResponse> CreateAsync(DepartmentInsertViewModel model)
        {
            var name = model.Name.Trim();

            var exists = await _repo.FindAsync(
                d => d.Name.ToLower() == name.ToLower());

            if (exists.Any())
                throw new BusinessException("Department already exists");

            var department = new DepartmentEntity
            {
                Id = Guid.NewGuid(),
                Name = name,
                IsActive = true
            };
            await _repo.AddAsync(department);
            await _repo.SaveChangesAsync();

            await _auditLogHelper.LogAsync(
                userId: null,
                action: "CREATE",
                module: "Department",
                description: $"Department created. DepartmentId={department.Id}, Name={department.Name}"
            );
            return new DepartmentResponse
            {
                Id = department.Id,
                Name = department.Name,
                IsActive = department.IsActive
            };
        }

        public async Task<IEnumerable<DepartmentResponse>> GetAllAsync()
        {
            var departments = await _repo.GetAllAsync();
            return departments.Select(d => new DepartmentResponse
            {
                Id = d.Id,
                Name = d.Name,
                IsActive = d.IsActive
            });
        }
    }
}