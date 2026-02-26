namespace Domain.HRMS.ViewModels
{
    public class EmployeeLeaveBalanceViewModel
    {
        public Guid EmployeeId { get; set; }
        public string EmployeeName { get; set; }

        public Guid LeaveTypeId { get; set; }
        public string LeaveTypeName { get; set; }

        public int Year { get; set; }

        public int TotalAllowed { get; set; }
        public int Used { get; set; }
        public int Remaining { get; set; }
    }
}
