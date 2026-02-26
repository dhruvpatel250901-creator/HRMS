using Domain.HRMS.ViewModels;

public interface IPolicyAckService
{
    Task<object> AcknowledgeAsync(PolicyAckViewModel model);
    Task<IEnumerable<PolicyAckResponse>> GetByPolicyAsync(Guid policyId);
    Task<IEnumerable<PolicyAckResponse>> GetByEmployeeAsync(Guid employeeId);
}
