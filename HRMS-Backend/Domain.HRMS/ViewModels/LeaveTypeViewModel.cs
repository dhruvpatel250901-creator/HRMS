using System.ComponentModel.DataAnnotations;

namespace Domain.HRMS.ViewModels
{
    public class LeaveTypeViewModel
    {
        [Required(ErrorMessage = "Leave type name is required")]
        [MaxLength(50)]
        public string Name { get; set; }

        [MaxLength(200)]
        public string Description { get; set; }

        [Range(0, 365)]
        public int MaxDaysPerYear { get; set; }

        public bool IsPaid { get; set; }

        public bool IsCarryForward { get; set; }

        public int? MaxCarryForwardDays { get; set; }
    }
    public class LeaveTypeResponse
    {
        public Guid Id { get; set; }
        public string Name { get; set; }
        public string Description { get; set; }
        public int MaxDaysPerYear { get; set; }
        public bool IsPaid { get; set; }
        public bool IsCarryForward { get; set; }
        public int? MaxCarryForwardDays { get; set; }
    }
}