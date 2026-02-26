using System;
using System.ComponentModel.DataAnnotations;

namespace Domain.HRMS.Models
{
    public class Interview : BaseEntity
    {
        [Required]
        public Guid CandidateId { get; set; }

        [Required]
        public DateTime InterviewDate { get; set; }

        [Required, MaxLength(50)]
        public string InterviewMode { get; set; }

        [MaxLength(300)]
        public string Remarks { get; set; }

        public Candidate Candidate { get; set; }
    }
}
