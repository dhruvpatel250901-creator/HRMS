namespace Domain.HRMS.Models
{
    public class Overtime : BaseEntity
    {
        public Guid EmployeeId { get; set; }
        public DateTime Date { get; set; }
        public decimal Hours { get; set; }
        public decimal RatePerHour { get; set; }

        public bool IsApproved { get; set; }

        // ✅ ADD THESE (HR Decision State)
        public bool IsRejected { get; set; }
        public string? RejectionReason { get; set; }

        public Employee Employee { get; set; }
    }
}
