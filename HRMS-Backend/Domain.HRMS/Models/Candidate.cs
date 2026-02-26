using Domain.HRMS.Enums;
using System;
using System.ComponentModel.DataAnnotations;

namespace Domain.HRMS.Models
{
    public class Candidate : BaseEntity
    {
        [Required]
        public Guid JobOpeningId { get; set; }

        [Required, MaxLength(80)]
        public string FullName { get; set; }

        [Required, MaxLength(100)]
        public string Email { get; set; }

        [Required, MaxLength(15)]
        public string PhoneNumber { get; set; }

        public CandidateStatus Status { get; set; } = CandidateStatus.Applied;

        public DateTime AppliedDate { get; set; } = DateTime.UtcNow;

        public JobOpening JobOpening { get; set; }
    }
}
