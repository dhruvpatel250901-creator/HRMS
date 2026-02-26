using System.ComponentModel.DataAnnotations;

namespace Domain.HRMS.ViewModels
{
    public class KPIViewModel
    {
        [Required, MaxLength(100)]
        public string Name { get; set; }

        [MaxLength(300)]
        public string? Description { get; set; }

        [Range(1, 100)]
        public int Weightage { get; set; }
    }

    public class KPIResponse
    {
        public Guid Id { get; set; }
        public string Name { get; set; }
        public string? Description { get; set; }
        public int Weightage { get; set; }
        public bool IsActive { get; set; }
    }
}