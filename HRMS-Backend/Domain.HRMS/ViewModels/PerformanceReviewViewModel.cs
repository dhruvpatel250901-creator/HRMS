using Domain.HRMS.Enums;
using System.ComponentModel.DataAnnotations;

namespace Domain.HRMS.ViewModels
{
    public class PerformanceReviewViewModel
    {
        [Required]
        public Guid EmployeeId { get; set; }

        [Range(2000, 2100)]
        public int Year { get; set; }

        [Range(1, 12)]
        public int Month { get; set; }
    }

    public class PerformanceReviewResponse
    {
        public Guid Id { get; set; }

        public Guid EmployeeId { get; set; }
        public string EmployeeName { get; set; }   

        public int Year { get; set; }
        public int Month { get; set; }

        public decimal TotalScore { get; set; }

        public PerformanceReviewStatus Status { get; set; } 

        public string? Rating { get; set; }   
        public string? Remarks { get; set; }

        public DateTime CreatedAt { get; set; }
    }
    public class FinalizePerformanceReviewRequest
    {
        public string? Remarks { get; set; }
    }
}
