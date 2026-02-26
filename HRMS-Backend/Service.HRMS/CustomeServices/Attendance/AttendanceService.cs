using Domain.HRMS.Enums;
using Domain.HRMS.Exceptions;
using Domain.HRMS.ViewModels;
using Repository.HRMS.Repositories;
using Service.HRMS.Helpers;

using AttendanceEntity = Domain.HRMS.Models.Attendance;
using AttendanceLogEntity = Domain.HRMS.Models.AttendanceLog;

namespace Service.HRMS.CustomeServices.Attendance
{
    public class AttendanceService : IAttendanceService
    {
        private readonly IRepository<AttendanceEntity> _attendanceRepo;
        private readonly IRepository<AttendanceLogEntity> _attendanceLogRepo;
        private readonly IAuditLogHelper _auditLogHelper;

        public AttendanceService(
            IRepository<AttendanceEntity> attendanceRepo,
            IRepository<AttendanceLogEntity> attendanceLogRepo,
            IAuditLogHelper auditLogHelper)
        {
            _attendanceRepo = attendanceRepo;
            _attendanceLogRepo = attendanceLogRepo;
            _auditLogHelper = auditLogHelper;
        }

        public async Task<AttendanceResponse> CreateAttendanceAsync(Guid employeeId, DateTime attendanceDate)
        {
            var date = attendanceDate.Date;

            if (date > DateTime.UtcNow.Date)
                throw new BusinessException("Attendance date cannot be in the future");

            var exists = await _attendanceRepo.FindAsync(a =>
                a.EmployeeId == employeeId &&
                a.AttendanceDate == date);

            if (exists.Any())
                throw new BusinessException("Attendance already marked for today");

            var attendance = new AttendanceEntity
            {
                Id = Guid.NewGuid(),
                EmployeeId = employeeId,
                AttendanceDate = date,
                Status = AttendanceStatus.Present,
                TotalWorkingMinutes = 0
            };

            await _attendanceRepo.AddAsync(attendance);
            await _attendanceRepo.SaveChangesAsync();

            await _auditLogHelper.LogAsync(
                employeeId,
                "CREATE",
                "Attendance",
                $"Attendance created for {date:yyyy-MM-dd}"
            );

            return Map(attendance);
        }

        public async Task PunchInAsync(Guid attendanceId)
        {
            var attendance = await _attendanceRepo.GetByIdAsync(attendanceId)
                ?? throw new BusinessException("Attendance not found");

            var logs = (await _attendanceLogRepo
                .FindAsync(x => x.AttendanceId == attendanceId))
                .OrderBy(x => x.PunchTime)
                .ToList();

            if (logs.Any() && logs.Last().PunchType == PunchType.In)
                throw new BusinessException("Already punched in");

            var log = new AttendanceLogEntity
            {
                Id = Guid.NewGuid(),
                AttendanceId = attendanceId,
                PunchTime = DateTime.UtcNow,
                PunchType = PunchType.In
            };

            await _attendanceLogRepo.AddAsync(log);
            await _attendanceLogRepo.SaveChangesAsync();
        }

        public async Task PunchOutAsync(Guid attendanceId)
        {
            var attendance = await _attendanceRepo.GetByIdAsync(attendanceId)
                ?? throw new BusinessException("Attendance not found");

            var logs = (await _attendanceLogRepo
                .FindAsync(x => x.AttendanceId == attendanceId))
                .OrderBy(x => x.PunchTime)
                .ToList();

            if (!logs.Any() || logs.Last().PunchType != PunchType.In)
                throw new BusinessException("Punch-in required before punch-out");

            var inTime = logs.Last().PunchTime;
            var outTime = DateTime.UtcNow;

            attendance.TotalWorkingMinutes +=
                (int)(outTime - inTime).TotalMinutes;

            _attendanceRepo.Update(attendance);

            await _attendanceLogRepo.AddAsync(new AttendanceLogEntity
            {
                Id = Guid.NewGuid(),
                AttendanceId = attendanceId,
                PunchTime = outTime,
                PunchType = PunchType.Out
            });

            await _attendanceRepo.SaveChangesAsync();
            await _attendanceLogRepo.SaveChangesAsync();
        }

        public async Task<IEnumerable<AttendanceResponse>> GetEmployeeAttendanceAsync(Guid employeeId)
        {
            var records = await _attendanceRepo.FindAsync(x => x.EmployeeId == employeeId);

            return records
                .OrderByDescending(x => x.AttendanceDate)
                .Select(Map);
        }

        public async Task<AttendanceResponse> GetAttendanceByDateAsync(Guid employeeId, DateTime date)
        {
            var record = (await _attendanceRepo.FindAsync(x =>
                x.EmployeeId == employeeId &&
                x.AttendanceDate == date.Date))
                .FirstOrDefault()
                ?? throw new BusinessException("Attendance not found");

            return Map(record);
        }

        public async Task<AttendanceOverviewViewModel> GetAttendanceOverviewAsync()
        {
            var today = DateTime.UtcNow.Date;
            var tomorrow = today.AddDays(1);

            var list = await _attendanceRepo.FindAsync(x =>
                x.AttendanceDate >= today && x.AttendanceDate < tomorrow);

            return new AttendanceOverviewViewModel
            {
                Present = list.Count(x => x.Status == AttendanceStatus.Present),
                Absent = list.Count(x => x.Status == AttendanceStatus.Absent),
                HalfDay = list.Count(x => x.Status == AttendanceStatus.HalfDay)
            };
        }

        private static AttendanceResponse Map(AttendanceEntity a)
        {
            return new AttendanceResponse
            {
                Id = a.Id,
                AttendanceDate = a.AttendanceDate,
                Status = a.Status.ToString(),
                TotalWorkingMinutes = a.TotalWorkingMinutes
            };
        }
    }
}
