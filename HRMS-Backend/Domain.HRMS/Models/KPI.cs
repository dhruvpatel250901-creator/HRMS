using System.ComponentModel.DataAnnotations;

namespace Domain.HRMS.Models
{
    public class KPI : BaseEntity
    {
        [Required, MaxLength(100)]
        public string Name { get; set; }

        [MaxLength(300)]
        public string? Description { get; set; }

        [Range(1, 100)]
        public int Weightage { get; set; } = 10;

        public bool IsActive { get; set; } = true;
    }
}