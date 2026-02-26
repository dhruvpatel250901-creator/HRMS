using Domain.HRMS.Enums;

namespace Domain.HRMS.Models
{
    public class Performance : BaseEntity
    {
        public Guid EmployeeId { get; set; }

        public int Year { get; set; }
        public int Month { get; set; }

        public decimal TotalScore { get; set; }
        public string? Rating { get; set; }
        public string? Remarks { get; set; }

        public PerformanceReviewStatus Status { get; set; }

        public Employee Employee { get; set; }
    }
}
