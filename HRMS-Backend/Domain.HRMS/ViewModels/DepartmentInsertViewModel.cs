using System;
using System.ComponentModel.DataAnnotations;

namespace Domain.HRMS.ViewModels
{
    public class DepartmentInsertViewModel
    {
        [Required(ErrorMessage = "Department name is required")]
        [StringLength(50, MinimumLength = 2)]
        public string Name { get; set; }
    }

    public class DepartmentResponse
    {
        public Guid Id { get; set; }
        public string Name { get; set; }
        public bool IsActive { get; set; }
    }
}
