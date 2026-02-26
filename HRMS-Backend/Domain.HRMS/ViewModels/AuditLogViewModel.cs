using System;

namespace Domain.HRMS.ViewModels
{
    public class AuditLogResponse
    {
        public Guid Id { get; set; }
        public string Action { get; set; }
        public string EntityName { get; set; }
        public Guid? EntityId { get; set; }

        public Guid? PerformedByUserId { get; set; }
        public string? PerformedByName { get; set; }

        public string? IPAddress { get; set; }
        public string? Details { get; set; }

        public DateTime Timestamp { get; set; }
    }
}