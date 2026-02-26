using System.ComponentModel.DataAnnotations;

namespace Domain.HRMS.ViewModels
{
     public class EmployeeShiftViewModel
    {
        [Required(ErrorMessage = "EmployeeId is required")]
        public Guid EmployeeId { get; set; }

        [Required(ErrorMessage = "ShiftId is required")]
        public Guid ShiftId { get; set; }

        [Required(ErrorMessage = "EffectiveFrom date is required")]
        public DateTime EffectiveFrom { get; set; }

        public DateTime? EffectiveTo { get; set; }
    }

    public class EmployeeShiftResponseViewModel
    {
        public Guid ShiftId { get; set; }
        public DateTime EffectiveFrom { get; set; }
        public DateTime? EffectiveTo { get; set; }
    }
}
