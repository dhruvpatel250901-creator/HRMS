using System;
using System.ComponentModel.DataAnnotations;

namespace Domain.HRMS.ViewModels
{
    public class InterviewViewModel
    {
        [Required(ErrorMessage = "CandidateId is required")]
        public Guid CandidateId { get; set; }

        [Required(ErrorMessage = "InterviewDate is required")]
        public DateTime InterviewDate { get; set; }

        [Required(ErrorMessage = "InterviewMode is required")]
        [MaxLength(50)]
        public string InterviewMode { get; set; }

        [MaxLength(300)]
        public string? Remarks { get; set; }
    }

    public class InterviewResponse
    {
        public Guid Id { get; set; }
        public Guid CandidateId { get; set; }
        public DateTime InterviewDate { get; set; }
        public string InterviewMode { get; set; }
        public string? Remarks { get; set; }
    }
}