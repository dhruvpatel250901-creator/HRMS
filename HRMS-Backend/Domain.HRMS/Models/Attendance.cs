using Domain.HRMS.Enums;
using System;
using System.Collections.Generic;

namespace Domain.HRMS.Models
{
    public class Attendance : BaseEntity
    {
        public Guid EmployeeId { get; set; }

        public DateTime AttendanceDate { get; set; }

        public AttendanceStatus Status { get; set; }

        public int TotalWorkingMinutes { get; set; }

        public Employee Employee { get; set; }
        //public object AttendanceLogs { get; set; }


        public ICollection<AttendanceLog> AttendanceLogs { get; set; }
            = new List<AttendanceLog>();
    }
}
