using Domain.HRMS.Exceptions;
using Domain.HRMS.ViewModels;
using Repository.HRMS.Repositories;
using Service.HRMS.CustomeServices.AttendanceLog;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

using AttendanceEntity = Domain.HRMS.Models.Attendance;
using AttendanceLogEntity = Domain.HRMS.Models.AttendanceLog;

namespace Service.HRMS.CustomeServices.Attendance
{
    public class AttendanceLogService : IAttendanceLogService
    {
        private readonly IRepository<AttendanceLogEntity> _attendanceLogRepo;
        private readonly IRepository<AttendanceEntity> _attendanceRepo;

        public AttendanceLogService(
            IRepository<AttendanceLogEntity> attendanceLogRepo,
            IRepository<AttendanceEntity> attendanceRepo)
        {
            _attendanceLogRepo = attendanceLogRepo;
            _attendanceRepo = attendanceRepo;
        }

        public async Task<IEnumerable<AttendanceLogResponse>> GetByAttendanceIdAsync(Guid attendanceId)
        {
            var attendance = await _attendanceRepo.GetByIdAsync(attendanceId)
                ?? throw new BusinessException("Attendance not found");

            var logs = await _attendanceLogRepo.FindAsync(
                l => l.AttendanceId == attendanceId);

            return logs
                .OrderBy(l => l.PunchTime)
                .Select(l => new AttendanceLogResponse
                {
                    Id = l.Id,
                    AttendanceDate = attendance.AttendanceDate,
                    PunchTime = l.PunchTime,
                    PunchType = l.PunchType.ToString()
                });
        }

        public async Task<IEnumerable<AttendanceLogResponse>> GetByEmployeeIdAsync(Guid employeeId)
        {
            var attendances = await _attendanceRepo.FindAsync(
                a => a.EmployeeId == employeeId);

            if (!attendances.Any())
                return Enumerable.Empty<AttendanceLogResponse>();

            var attendanceIds = attendances.Select(a => a.Id).ToList();
            var dateMap = attendances.ToDictionary(
                a => a.Id, a => a.AttendanceDate);

            var logs = await _attendanceLogRepo.FindAsync(
                l => attendanceIds.Contains(l.AttendanceId));

            return logs
                .OrderBy(l => l.PunchTime)
                .Select(l => new AttendanceLogResponse
                {
                    Id = l.Id,
                    AttendanceDate = dateMap[l.AttendanceId],
                    PunchTime = l.PunchTime,
                    PunchType = l.PunchType.ToString()
                });
        }
    }
}