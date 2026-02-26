using Domain.HRMS.Enums;
using System;
using System.ComponentModel.DataAnnotations;

namespace Domain.HRMS.ViewModels
{
    public class CandidateViewModel
    {
        [Required(ErrorMessage = "JobOpeningId is required")]
        public Guid JobOpeningId { get; set; }

        [Required(ErrorMessage = "FullName is required")]
        [MaxLength(80)]
        public string FullName { get; set; }

        [Required(ErrorMessage = "Email is required")]
        [EmailAddress(ErrorMessage = "Invalid email format")]
        [MaxLength(100)]
        public string Email { get; set; }

        [Required(ErrorMessage = "PhoneNumber is required")]
        [MaxLength(15)]
        public string PhoneNumber { get; set; }
    }
    public class CandidateResponse
    {
        public Guid Id { get; set; }
        public Guid JobOpeningId { get; set; }
        public string FullName { get; set; }
        public string Email { get; set; }
        public string PhoneNumber { get; set; }
        public string Status { get; set; }
        public DateTime AppliedDate { get; set; }
    }
    public class UpdateCandidateStatusViewModel
    {
        [Required]
        public CandidateStatus Status { get; set; }
    }
}