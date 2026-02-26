using System;
using System.ComponentModel.DataAnnotations;

namespace Domain.HRMS.ViewModels
{
    public class OnboardingViewModel
    {
        [Required]
        public Guid CandidateId { get; set; }
    }

    public class OnboardingResponse
    {
        public Guid Id { get; set; }
        public Guid CandidateId { get; set; }

        public string CandidateName { get; set; }
        public string CandidateEmail { get; set; }
        public string CandidatePhone { get; set; }

        public string Status { get; set; }
        public DateTime StartDate { get; set; }
        public DateTime? CompletedDate { get; set; }
    }


}