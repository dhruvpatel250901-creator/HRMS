using Domain.HRMS.ViewModels;
using Repository.HRMS.Repositories;
using AuditEntity = Domain.HRMS.Models.AuditLog;

namespace Service.HRMS.CustomeServices.AuditLogs
{
    public class AuditLogService : IAuditLogService
    {
        private readonly IRepository<AuditEntity> _repo;
        public AuditLogService(IRepository<AuditEntity> repo)
        {
            _repo = repo;
        }
        public async Task LogAsync(
            string action,
            string entityName,
            Guid? entityId,
            string? performedByName = null,
            Guid? performedByUserId = null,
            string? ipAddress = null,
            string? details = null)
        {
            var log = new AuditEntity
            {
                Id = Guid.NewGuid(),
                Action = action,
                EntityName = entityName,
                EntityId = entityId,
                PerformedByName = performedByName,
                PerformedByUserId = performedByUserId,
                IPAddress = ipAddress,
                Details = details,
                Timestamp = DateTime.UtcNow
            };
            await _repo.AddAsync(log);
            await _repo.SaveChangesAsync();
        }
        public async Task<IEnumerable<AuditLogResponse>> GetAllAsync()
        {
            var logs = await _repo.GetAllAsync();

            return logs
                .OrderByDescending(x => x.Timestamp)
                .Select(Map);
        }
        public async Task<IEnumerable<AuditLogResponse>> GetByEntityAsync(string entityName, Guid entityId)
        {
            var logs = await _repo.FindAsync(x => x.EntityName == entityName && x.EntityId == entityId);

            return logs
                .OrderByDescending(x => x.Timestamp)
                .Select(Map);
        }
        private static AuditLogResponse Map(AuditEntity a)
        {
            return new AuditLogResponse
            {
                Id = a.Id,
                Action = a.Action,
                EntityName = a.EntityName,
                EntityId = a.EntityId,
                PerformedByUserId = a.PerformedByUserId,
                PerformedByName = a.PerformedByName,
                IPAddress = a.IPAddress,
                Details = a.Details,
                Timestamp = a.Timestamp
            };
        }
    }
}