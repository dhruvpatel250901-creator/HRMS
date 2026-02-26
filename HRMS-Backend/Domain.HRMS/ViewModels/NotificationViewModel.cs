using System;
using System.ComponentModel.DataAnnotations;

namespace Domain.HRMS.ViewModels
{
    public class NotificationViewModel
    {
        public Guid? EmployeeId { get; set; }

        [Required]
        [MaxLength(150)]
        public string Title { get; set; }

        [Required]
        [MaxLength(500)]
        public string Message { get; set; }
    }

    public class NotificationResponse
    {
        public Guid Id { get; set; }
        public Guid? EmployeeId { get; set; }

        public string Title { get; set; }
        public string Message { get; set; }

        public bool IsRead { get; set; }
        public DateTime CreatedOn { get; set; }
    }
}