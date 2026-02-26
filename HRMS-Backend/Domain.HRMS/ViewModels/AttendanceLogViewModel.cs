using System;
using System.ComponentModel.DataAnnotations;

namespace Domain.HRMS.ViewModels
{
    public class AttendanceLogViewModel
    {
        [Required(ErrorMessage = "AttendanceId is required")]
        public Guid AttendanceId { get; set; }

        [Required(ErrorMessage = "Punch time is required")]
        public DateTime PunchTime { get; set; }
    }
}
