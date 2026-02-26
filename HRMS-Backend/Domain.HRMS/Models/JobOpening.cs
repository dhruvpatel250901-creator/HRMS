using System;
using System.ComponentModel.DataAnnotations;

namespace Domain.HRMS.Models
{
    public class JobOpening : BaseEntity
    {
        [Required, MaxLength(100)]
        public string Title { get; set; }

        [Required, MaxLength(50)]
        public string Department { get; set; }

        [Required]
        public int Vacancies { get; set; }

        public DateTime OpenDate { get; set; } = DateTime.UtcNow;

        public bool IsActive { get; set; } = true;
    }
}
