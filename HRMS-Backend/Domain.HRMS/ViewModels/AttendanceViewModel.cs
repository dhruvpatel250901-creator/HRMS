using System;
using System.ComponentModel.DataAnnotations;

namespace Domain.HRMS.ViewModels
{
    public class AttendanceViewModel
    {
        [Required(ErrorMessage = "EmployeeId is required")]
        public Guid EmployeeId { get; set; }

        [Required(ErrorMessage = "Attendance date is required")]
        public DateTime AttendanceDate { get; set; }
    }

    public class AttendanceResponse
    {
        public Guid Id { get; set; }
        public DateTime AttendanceDate { get; set; }
        public string Status { get; set; }
        public int TotalWorkingMinutes { get; set; }
    }
    public class AttendanceOverviewViewModel
    {
        [Required]
        public int Present { get; set; }

        [Required]
        public int Absent { get; set; }

        [Required]
        public int HalfDay { get; set; }
    }
}
