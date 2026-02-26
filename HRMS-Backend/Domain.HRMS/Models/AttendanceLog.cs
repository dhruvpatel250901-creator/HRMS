using Domain.HRMS.Enums;
using System;

namespace Domain.HRMS.Models
{
    public class AttendanceLog : BaseEntity
    {
        public Guid AttendanceId { get; set; }

        public DateTime PunchTime { get; set; }

        public PunchType PunchType { get; set; }

        public Attendance Attendance { get; set; }
    }
}
