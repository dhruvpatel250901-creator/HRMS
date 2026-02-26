using Domain.HRMS.Enums;
using System;
using System.ComponentModel.DataAnnotations;

namespace Domain.HRMS.Models
{
    public class Onboarding : BaseEntity
    {
        [Required]
        public Guid CandidateId { get; set; }

        public DateTime StartDate { get; set; } = DateTime.UtcNow;

        public DateTime? CompletedDate { get; set; }

        public OnboardingStatus Status { get; set; } = OnboardingStatus.Pending;

        public Candidate Candidate { get; set; }
    }
}
