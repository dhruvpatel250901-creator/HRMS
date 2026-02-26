using System.ComponentModel.DataAnnotations;

namespace Domain.HRMS.Models
{
    public class PolicyAcknowledgement : BaseEntity
    {
        [Required]
        public Guid PolicyId { get; set; }
        public Guid EmployeeId { get; set; }
        public DateTime AcknowledgedOn { get; set; }
        public Policy Policy { get; set; }
        public Employee Employee { get; set; }
    }
}
