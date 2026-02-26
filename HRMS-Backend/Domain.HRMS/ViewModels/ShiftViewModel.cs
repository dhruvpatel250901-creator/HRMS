using System.ComponentModel.DataAnnotations;

namespace Domain.HRMS.ViewModels
{
    public class ShiftViewModel
    {
        [Required(ErrorMessage = "Shift name is required")]
        [StringLength(30, ErrorMessage = "Shift name cannot exceed 30 characters")]
        public string Name { get; set; }

        [Required(ErrorMessage = "Start time is required")]
        public TimeSpan StartTime { get; set; }

        [Required(ErrorMessage = "End time is required")]
        public TimeSpan EndTime { get; set; }

        public bool IsNightShift { get; set; }

    }

    public class ShiftResponseViewModel
    {
        public Guid Id { get; set; }
        public string Name { get; set; }
        public TimeSpan StartTime { get; set; }
        public TimeSpan EndTime { get; set; }
        public bool IsNightShift { get; set; }
    }
}
