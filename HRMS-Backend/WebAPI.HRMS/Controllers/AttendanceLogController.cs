using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Service.HRMS.CustomeServices.AttendanceLog;

namespace WebAPI.HRMS.Controllers
{
    [Authorize(Roles = "Admin,HR,Employee")]
    [ApiController]
    [Route("api/attendance-log")]
    public class AttendanceLogController : ControllerBase
    {
        private readonly IAttendanceLogService _attendanceLogService;
        public AttendanceLogController(IAttendanceLogService attendanceLogService)
        {
            _attendanceLogService = attendanceLogService;
        }

        [HttpGet("{attendanceId:guid}")]
        public async Task<IActionResult> GetByAttendanceId(Guid attendanceId)
        {
            var result = await _attendanceLogService.GetByAttendanceIdAsync(attendanceId);
            return Ok(result);
        }

        [HttpGet("employee/{employeeId:guid}")]
        public async Task<IActionResult> GetByEmployeeId(Guid employeeId)
        {
            var result = await _attendanceLogService.GetByEmployeeIdAsync(employeeId);
            return Ok(result);
        }
    }
}