using System;
using System.ComponentModel.DataAnnotations;

namespace Domain.HRMS.ViewModels
{
    public class EmployeeDocumentViewModel
    {
        [Required]
        public Guid EmployeeId { get; set; }

        [Required]
        public Guid DocumentId { get; set; }
    }

    public class EmployeeDocumentResponse
    {
        public Guid Id { get; set; }
        public Guid EmployeeId { get; set; }
        public Guid DocumentId { get; set; }
        public bool IsVerified { get; set; }
        public DateTime? VerifiedOn { get; set; }
    }
}