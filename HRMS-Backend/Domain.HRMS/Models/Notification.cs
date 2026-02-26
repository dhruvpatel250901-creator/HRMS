using System;
using System.ComponentModel.DataAnnotations;

namespace Domain.HRMS.Models
{
    public class Notification : BaseEntity
    {
        public Guid? EmployeeId { get; set; } 

        [Required]
        [MaxLength(150)]
        public string Title { get; set; }

        [Required]
        [MaxLength(500)]
        public string Message { get; set; }

        public bool IsRead { get; set; } = false;

        public DateTime CreatedOn { get; set; } = DateTime.UtcNow;

        public Employee Employee { get; set; }
    }
}
