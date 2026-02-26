using Domain.HRMS.Enums;
using Microsoft.AspNetCore.Http;
using System;
using System.ComponentModel.DataAnnotations;

namespace Domain.HRMS.ViewModels
{
    public class DocumentViewModel
    {
        [Required]
        [MaxLength(150)]
        public string FileName { get; set; }

        [Required]
        [MaxLength(300)]
        public string FilePath { get; set; }

        [Required]
        public DocumentType DocumentType { get; set; }

        [MaxLength(200)]
        public string? Remarks { get; set; }
    }

    public class DocumentResponse
    {
        public Guid Id { get; set; }
        public string FileName { get; set; }
        public string FilePath { get; set; }
        public string DocumentType { get; set; }
        public string? Remarks { get; set; }
        public DateTime UploadedOn { get; set; }
    }
    public class DocumentsViewModels
    {
        public IFormFile File { get; set; }
        public string? DocumentType { get; set; }
        public string? Remarks { get; set; }
    }
}
