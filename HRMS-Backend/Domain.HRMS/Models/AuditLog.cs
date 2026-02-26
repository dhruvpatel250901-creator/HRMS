using System.ComponentModel.DataAnnotations;

namespace Domain.HRMS.Models
{
    public class AuditLog : BaseEntity
    {
        [Required]
        [MaxLength(50)]
        public string Action { get; set; }  

        [Required]
        [MaxLength(100)]
        public string EntityName { get; set; } 

        public Guid? EntityId { get; set; }

        public Guid? PerformedByUserId { get; set; }

        [MaxLength(150)]
        public string? PerformedByName { get; set; }

        [MaxLength(50)]
        public string? IPAddress { get; set; }

        [MaxLength(1000)]
        public string? Details { get; set; } 

        public DateTime Timestamp { get; set; } = DateTime.UtcNow;
    }
}