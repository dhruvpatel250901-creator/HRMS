using System;
using System.ComponentModel.DataAnnotations;

namespace Domain.HRMS.ViewModels
{
    public class EmployeeViewModel
    {
        [Required(ErrorMessage = "UserId is required")]
        public Guid UserId { get; set; }

        [Required]
        [StringLength(50, MinimumLength = 2)]
        [RegularExpression(@"^[A-Za-z\s]+$", ErrorMessage = "First name must contain only letters")]
        public string FirstName { get; set; }

        [Required]
        [StringLength(50, MinimumLength = 2)]
        [RegularExpression(@"^[A-Za-z\s]+$", ErrorMessage = "Last name must contain only letters")]
        public string LastName { get; set; }

        [Required]
        [EmailAddress(ErrorMessage = "Invalid work email")]
        [StringLength(100)]
        public string WorkEmail { get; set; }

        [Required]
        [RegularExpression(@"^[6-9]\d{9}$", ErrorMessage = "Invalid Indian phone number")]
        public string PhoneNumber { get; set; }

        [Required(ErrorMessage = "Department is required")]
        public Guid DepartmentId { get; set; }

        [Required(ErrorMessage = "Designation is required")]
        public Guid DesignationId { get; set; }

        public Guid? ManagerId { get; set; }
    }

    public class EmployeeResponse
    {
        public Guid Id { get; set; }
        public string FullName { get; set; }
        public string WorkEmail { get; set; }
        public string PhoneNumber { get; set; }
        public string EmploymentStatus { get; set; }
    }
}
