using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Domain.HRMS.ViewModels
{
    public class AttendanceLogResponse
    {
        public Guid Id { get; set; }
        public DateTime AttendanceDate { get; set; }
        public DateTime PunchTime { get; set; }
        public string PunchType { get; set; }
    }
}
