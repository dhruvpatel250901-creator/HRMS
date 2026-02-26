using Domain.HRMS.ViewModels;

namespace Service.HRMS.CustomeServices.AuditLogs
{
    public interface IAuditLogService
    {
        Task LogAsync(string action, string entityName, Guid? entityId, string? performedByName = null, Guid? performedByUserId = null, string? ipAddress = null, string? details = null);
        Task<IEnumerable<AuditLogResponse>> GetAllAsync();
        Task<IEnumerable<AuditLogResponse>> GetByEntityAsync(string entityName, Guid entityId);
    }
}