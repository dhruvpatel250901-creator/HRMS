namespace Domain.HRMS.ViewModels
{
    public class OvertimeViewModel
    {
        public DateTime Date { get; set; }
        public decimal Hours { get; set; }
    }

    public class OvertimeResponse
    {
        public Guid Id { get; set; }
        public Guid EmployeeId { get; set; }
        public string EmployeeName { get; set; } = "";
        public DateTime Date { get; set; }
        public decimal Hours { get; set; }
        public bool IsApproved { get; set; }
        public bool IsRejected { get; set; }
        public string? RejectionReason { get; set; }
    }
}
