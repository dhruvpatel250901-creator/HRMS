using System;

namespace Service.HRMS.Helpers
{
    public interface IAuditLogHelper
    {
        Task LogAsync(Guid? userId, string action, string module, string description);
    }
}
