using Domain.HRMS.Enums;
using System;

namespace Domain.HRMS.Models
{
    public class LeaveRequest : BaseEntity
    {
        public Guid EmployeeId { get; set; }
        public Guid LeaveTypeId { get; set; }

        public DateTime FromDate { get; set; }
        public DateTime ToDate { get; set; }

        public string Reason { get; set; }
        public LeaveStatus Status { get; set; }

        public Guid? ApprovedBy { get; set; }

        public Employee Employee { get; set; }
        public LeaveType LeaveType { get; set; }
    }
}
