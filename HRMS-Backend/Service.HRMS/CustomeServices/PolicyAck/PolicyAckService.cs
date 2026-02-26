using Domain.HRMS.Exceptions;
using Domain.HRMS.Models;
using Domain.HRMS.ViewModels;
using Repository.HRMS.Repositories;
using Service.HRMS.CustomeServices.Notifications;
using Service.HRMS.Helpers;

using EmployeeEntity = Domain.HRMS.Models.Employee;
using PolicyAckEntity = Domain.HRMS.Models.PolicyAcknowledgement;
using PolicyEntity = Domain.HRMS.Models.Policy;

namespace Service.HRMS.CustomeServices.Policies
{
    public class PolicyAckService : IPolicyAckService
    {
        private readonly IRepository<PolicyAckEntity> _repo;
        private readonly IRepository<PolicyEntity> _policyRepo;
        private readonly IRepository<EmployeeEntity> _employeeRepo;
        private readonly IAuditLogHelper _auditLogHelper;
        private readonly INotificationsService _notificationService;
        private readonly IRepository<User> _userRepo;
        public PolicyAckService(
            IRepository<PolicyAckEntity> repo,
            IRepository<PolicyEntity> policyRepo,
            IRepository<EmployeeEntity> employeeRepo,
            IAuditLogHelper auditLogHelper,
            INotificationsService notificationsService,
            IRepository<User> userRepo
        )
        {
            _repo = repo;
            _policyRepo = policyRepo;
            _employeeRepo = employeeRepo;
            _auditLogHelper = auditLogHelper;
            _notificationService = notificationsService;
            _userRepo = userRepo;
        }

        public async Task<object> AcknowledgeAsync(PolicyAckViewModel model)
        {
            var policy = await _policyRepo.GetByIdAsync(model.PolicyId)
                ?? throw new BusinessException("Policy not found");

            if (!policy.IsActive)
                throw new BusinessException("Policy is inactive");

            var employee = await _employeeRepo.GetByIdAsync(model.EmployeeId)
                ?? throw new BusinessException("Employee not found");

            var exists = await _repo.FindAsync(a =>
                a.PolicyId == model.PolicyId &&
                a.EmployeeId == model.EmployeeId);

            if (exists.Any())
                throw new BusinessException("Policy already acknowledged");

            var entity = new PolicyAckEntity
            {
                Id = Guid.NewGuid(),
                PolicyId = model.PolicyId,
                EmployeeId = model.EmployeeId,
                AcknowledgedOn = DateTime.UtcNow
            };

            await _repo.AddAsync(entity);
            await _repo.SaveChangesAsync();

            var employeeName = $"{employee.FirstName} {employee.LastName}".Trim();

            await _auditLogHelper.LogAsync(
                userId: model.EmployeeId,
                action: "ACKNOWLEDGE",
                module: "PolicyAcknowledgement",
                description:
                    $"Policy acknowledged. PolicyId={policy.Id}, Title={policy.Title}, Employee={employeeName}"
            );

            await _notificationService.CreateAsync(new NotificationViewModel
            {
                EmployeeId = null,
                Title = "Policy Acknowledged",
                Message = $"{employeeName} has acknowledged the policy '{policy.Title}'."
            });

            return new
            {
                message = $"Policy '{policy.Title}' acknowledged successfully.",
                data = new PolicyAckResponse
                {
                    Id = entity.Id,
                    PolicyId = entity.PolicyId,
                    EmployeeId = entity.EmployeeId,
                    AcknowledgedOn = entity.AcknowledgedOn
                }
            };
        }


        public async Task<IEnumerable<PolicyAckResponse>> GetByPolicyAsync(Guid policyId)
        {
            var list = await _repo.FindAsync(a => a.PolicyId == policyId);

            return list.Select(a => new PolicyAckResponse
            {
                Id = a.Id,
                PolicyId = a.PolicyId,
                EmployeeId = a.EmployeeId,
                AcknowledgedOn = a.AcknowledgedOn
            });
        }

        public async Task<IEnumerable<PolicyAckResponse>> GetByEmployeeAsync(Guid employeeId)
        {
            var list = await _repo.FindAsync(a => a.EmployeeId == employeeId);

            return list.Select(a => new PolicyAckResponse
            {
                Id = a.Id,
                PolicyId = a.PolicyId,
                EmployeeId = a.EmployeeId,
                AcknowledgedOn = a.AcknowledgedOn
            });
        }

    }
}