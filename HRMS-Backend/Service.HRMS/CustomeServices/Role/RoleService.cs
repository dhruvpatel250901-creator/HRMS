using Domain.HRMS.Exceptions;
using Domain.HRMS.Models;
using Domain.HRMS.ViewModels;
using Repository.HRMS.Repositories;
using Service.HRMS.Helpers;

namespace Service.HRMS.CustomeServices.RoleService
{
    public class RoleService : IRoleService
    {
        private readonly IRepository<Role> _roleRepo;
        private readonly IAuditLogHelper _auditLogHelper;
        public RoleService(IRepository<Role> roleRepo, IAuditLogHelper auditLogHelper)
        {
            _roleRepo = roleRepo;
            _auditLogHelper = auditLogHelper;
        }
        public async Task CreateAsync(CreateRoleRequest model)
        {
            var name = model.Name.Trim();

            var exists = await _roleRepo.FindAsync(
                r => r.Name.ToLower() == name.ToLower());

            if (exists.Any())
                throw new BusinessException("Role already exists");

            var role = new Role
            {
                Id = Guid.NewGuid(),
                Name = name
            };

            await _roleRepo.AddAsync(role);
            await _roleRepo.SaveChangesAsync();

            await _auditLogHelper.LogAsync(
                userId: null,
                action: "CREATE",
                module: "Role",
                description: $"Role created. RoleId={role.Id}, Name={role.Name}"
            );
        }
        public async Task<IEnumerable<string>> GetAllAsync()
        {
            return (await _roleRepo.GetAllAsync())
                   .Select(r => r.Name);
        }
    }
}