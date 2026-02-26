using System.ComponentModel.DataAnnotations;

namespace Domain.HRMS.ViewModels
{
    public class PolicyAckViewModel
    {
        [Required]
        public Guid PolicyId { get; set; }
        [Required]
        public Guid EmployeeId { get; set; }
    }
    public class PolicyAckResponse
    {
        public Guid Id { get; set; }
        public Guid PolicyId { get; set; }
        public Guid EmployeeId { get; set; }
        public DateTime AcknowledgedOn { get; set; }
    }
}
