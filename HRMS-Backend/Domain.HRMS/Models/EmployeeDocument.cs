using System.ComponentModel.DataAnnotations;

namespace Domain.HRMS.Models
{
    public class EmployeeDocument : BaseEntity
    {
        [Required]
        public Guid EmployeeId { get; set; }

        [Required]
        public Guid DocumentId { get; set; }

        public bool IsVerified { get; set; } = false;

        public DateTime? VerifiedOn { get; set; }

        public Employee Employee { get; set; }
        public Document Document { get; set; }
    }
}