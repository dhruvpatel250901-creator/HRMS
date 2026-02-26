using Domain.HRMS.Models;
using Repository.HRMS.Repositories;

namespace Service.HRMS.Helpers
{
    public class AuditLogHelper : IAuditLogHelper
    {
        private readonly IRepository<AuditLog> _repo;

        public AuditLogHelper(IRepository<AuditLog> repo)
        {
            _repo = repo;
        }

        public async Task LogAsync(Guid? userId, string action, string module, string description)
        {
            var log = new AuditLog
            {
                Id = Guid.NewGuid(),
                Action = action,
                EntityName = module,          // mapping module -> EntityName
                EntityId = userId,            // optional store userId as entityId
                PerformedByUserId = userId,   // who did it
                PerformedByName = null,
                IPAddress = null,
                Details = description,
                Timestamp = DateTime.UtcNow
            };

            await _repo.AddAsync(log);
            await _repo.SaveChangesAsync();
        }
    }
}
