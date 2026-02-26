using Domain.HRMS.Enums;
using System;
using System.ComponentModel.DataAnnotations;

namespace Domain.HRMS.Models
{
    public class OnboardingTask : BaseEntity
    {
        [Required]
        public Guid OnboardingId { get; set; }

        [Required, MaxLength(150)]
        public string TaskName { get; set; }

        public OnboardingTaskStatus Status { get; set; } = OnboardingTaskStatus.Pending;

        public DateTime? CompletedOn { get; set; }

        public Onboarding Onboarding { get; set; }
    }
}
