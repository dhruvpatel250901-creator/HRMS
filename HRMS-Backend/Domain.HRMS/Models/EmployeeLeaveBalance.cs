using Domain.HRMS;
using Domain.HRMS.Models;

public class EmployeeLeaveBalance : BaseEntity
{
    public Guid EmployeeId { get; set; }
    public Guid LeaveTypeId { get; set; }
    public int Year { get; set; }

    public int TotalAllowed { get; set; }
    public int Used { get; set; }

    public int Remaining => TotalAllowed - Used;

    public Employee Employee { get; set; }
    public LeaveType LeaveType { get; set; }
}
