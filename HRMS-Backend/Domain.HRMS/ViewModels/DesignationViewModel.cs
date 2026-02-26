using System;
using System.ComponentModel.DataAnnotations;

namespace Domain.HRMS.ViewModels
{
    public class DesignationViewModel
    {
        [Required(ErrorMessage = "Designation name is required")]
        [StringLength(50, MinimumLength = 2, ErrorMessage = "Designation name must be between 2 and 50 characters")]
        public string Name { get; set; }
    }

    public class DesignationResponse
    {
        public Guid Id { get; set; }
        public string Name { get; set; }
        public bool IsActive { get; set; }
    }
}
