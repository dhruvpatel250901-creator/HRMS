using Domain.HRMS.Exceptions;
using Domain.HRMS.ViewModels;
using Repository.HRMS.Repositories;
using Service.HRMS.Helpers;
using Service.HRMS.CustomeServices.Notifications;

using PolicyEntity = Domain.HRMS.Models.Policy;
using EmployeeEntity = Domain.HRMS.Models.Employee;

namespace Service.HRMS.CustomeServices.Policies
{
    public class PolicyService : IPolicyService
    {
        private readonly IRepository<PolicyEntity> _repo;
        private readonly IRepository<EmployeeEntity> _employeeRepo;
        private readonly IAuditLogHelper _auditLogHelper;
        private readonly INotificationsService _notificationsService;

        public PolicyService(
            IRepository<PolicyEntity> repo,
            IRepository<EmployeeEntity> employeeRepo,
            IAuditLogHelper auditLogHelper,
            INotificationsService notificationsService)
        {
            _repo = repo;
            _employeeRepo = employeeRepo;
            _auditLogHelper = auditLogHelper;
            _notificationsService = notificationsService;
        }

        public async Task<PolicyResponse> CreateAsync(PolicyViewModel model)
        {
            if (string.IsNullOrWhiteSpace(model.Title))
                throw new BusinessException("Title is required");

            if (string.IsNullOrWhiteSpace(model.Content))
                throw new BusinessException("Content is required");

            var entity = new PolicyEntity
            {
                Id = Guid.NewGuid(),
                Title = model.Title.Trim(),
                Content = model.Content.Trim(),
                PublishedOn = DateTime.UtcNow,
                IsActive = true
            };

            await _repo.AddAsync(entity);
            await _repo.SaveChangesAsync();

            await _auditLogHelper.LogAsync(
                userId: null,
                action: "CREATE",
                module: "Policy",
                description: $"Policy created. PolicyId={entity.Id}, Title={entity.Title}"
            );

            var employees = await _employeeRepo.FindAsync(e => !e.IsDeleted);

            foreach (var emp in employees)
            {
                await _notificationsService.CreateAsync(new NotificationViewModel
                {
                    EmployeeId = emp.Id,
                    Title = "New Company Policy",
                    Message = $"A new policy \"{entity.Title}\" has been published. Please review it."
                });
            }

            return Map(entity);
        }

        public async Task<IEnumerable<PolicyResponse>> GetAllAsync()
        {
            var entities = await _repo.GetAllAsync();
            return entities.Select(Map);
        }

        public async Task<PolicyResponse> GetByIdAsync(Guid id)
        {
            var policy = await _repo.GetByIdAsync(id);

            if (policy == null || !policy.IsActive)
                throw new BusinessException("Policy not found");

            return Map(policy);
        }

        public async Task DisableAsync(Guid policyId)
        {
            var entity = await _repo.GetByIdAsync(policyId)
                ?? throw new BusinessException("Policy not found");

            if (!entity.IsActive)
                throw new BusinessException("Policy already disabled");

            entity.IsActive = false;
            _repo.Update(entity);

            await _repo.SaveChangesAsync();

            await _auditLogHelper.LogAsync(
                userId: null,
                action: "DISABLE",
                module: "Policy",
                description: $"Policy disabled. PolicyId={entity.Id}, Title={entity.Title}"
            );

            var employees = await _employeeRepo.FindAsync(e => !e.IsDeleted);

            var tasks = employees.Select(emp =>
                _notificationsService.CreateAsync(new NotificationViewModel
                {
                    EmployeeId = emp.Id,
                    Title = "Policy Disabled",
                    Message = $"The policy \"{entity.Title}\" has been disabled."
                })
            );

            await Task.WhenAll(tasks);
        }

        private static PolicyResponse Map(PolicyEntity p)
        {
            return new PolicyResponse
            {
                Id = p.Id,
                Title = p.Title,
                Content = p.Content,
                PublishedOn = p.PublishedOn,
                IsActive = p.IsActive
            };
        }
    }
}