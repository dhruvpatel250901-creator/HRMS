using Domain.HRMS.Enums;
using System.ComponentModel.DataAnnotations;

namespace Domain.HRMS.Models
{
    public class Document : BaseEntity
    {
        [Required, MaxLength(150)]
        public string FileName { get; set; }

        [Required, MaxLength(300)]
        public string FilePath { get; set; }
        public DocumentType DocumentType { get; set; } = DocumentType.Other;

        [MaxLength(200)]
        public string? Remarks { get; set; }
        public DateTime UploadedOn { get; set; } = DateTime.UtcNow;
    }
}