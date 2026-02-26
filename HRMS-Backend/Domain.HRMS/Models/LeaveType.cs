using System.ComponentModel.DataAnnotations;

namespace Domain.HRMS.Models
{
    public class LeaveType : BaseEntity
    {
        [Required]
        [MaxLength(30)]
        public string Name { get; set; }

        [MaxLength(200)]
        public string Description { get; set; }

        [Range(1, 365)]
        public int MaxDaysPerYear { get; set; }

        public bool IsPaid { get; set; }
        public bool IsCarryForward { get; set; }
        public int? MaxCarryForwardDays { get; set; }
    }
}