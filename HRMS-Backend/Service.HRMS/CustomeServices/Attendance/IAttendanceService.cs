using Domain.HRMS.ViewModels;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace Service.HRMS.CustomeServices.Attendance
{
    public interface IAttendanceService
    {
        Task<AttendanceResponse> CreateAttendanceAsync(Guid employeeId, DateTime attendanceDate);
        Task PunchInAsync(Guid attendanceId);
        Task PunchOutAsync(Guid attendanceId);

        Task<IEnumerable<AttendanceResponse>> GetEmployeeAttendanceAsync(Guid employeeId);
        Task<AttendanceResponse> GetAttendanceByDateAsync(Guid employeeId, DateTime date);

        Task<AttendanceOverviewViewModel> GetAttendanceOverviewAsync();
    }
}
