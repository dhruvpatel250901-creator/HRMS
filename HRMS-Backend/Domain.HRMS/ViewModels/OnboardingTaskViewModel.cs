using System;
using System.ComponentModel.DataAnnotations;

namespace Domain.HRMS.ViewModels
{
    public class OnboardingTaskViewModel
    {
        [Required]
        public Guid OnboardingId { get; set; }

        [Required]
        [MaxLength(150)]
        public string TaskName { get; set; }
    }

    public class OnboardingTaskResponse
    {
        public Guid Id { get; set; }
        public Guid OnboardingId { get; set; }
        public string TaskName { get; set; }
        public string Status { get; set; }
        public DateTime? CompletedOn { get; set; }
    }
}
