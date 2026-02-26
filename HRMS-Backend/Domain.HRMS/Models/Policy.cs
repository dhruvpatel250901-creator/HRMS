using System.ComponentModel.DataAnnotations;

namespace Domain.HRMS.Models
{
    public class Policy : BaseEntity
    {
        [Required]
        [MaxLength(150)]
        public string Title { get; set; }
        [Required]
        [MaxLength(4000)]
        public string Content { get; set; } 
        public DateTime PublishedOn { get; set; }
        public bool IsActive { get; set; } = true;
    }
}