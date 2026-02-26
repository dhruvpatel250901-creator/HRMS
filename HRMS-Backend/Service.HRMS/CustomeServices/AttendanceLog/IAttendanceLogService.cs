using Domain.HRMS.ViewModels;

namespace Service.HRMS.CustomeServices.AttendanceLog
{
    public interface IAttendanceLogService
    {
        Task<IEnumerable<AttendanceLogResponse>> GetByAttendanceIdAsync(Guid attendanceId);
        Task<IEnumerable<AttendanceLogResponse>> GetByEmployeeIdAsync(Guid employeeId);
    }

}