using Domain.HRMS.Exceptions;
using Domain.HRMS.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Repository.HRMS.Repositories;
using Service.HRMS.CustomeServices.Attendance;
using System;
using System.Linq;
using System.Security.Claims;
using System.Threading.Tasks;

namespace WebAPI.HRMS.Controllers
{
    [Authorize(Roles = "Admin,HR,Employee")]
    [ApiController]
    [Route("api/[controller]")]
    public class AttendanceController : ControllerBase
    {
        private readonly IAttendanceService _attendanceService;
        private readonly IRepository<Employee> _employeeRepo;

        public AttendanceController(
            IAttendanceService attendanceService,
            IRepository<Employee> employeeRepo)
        {
            _attendanceService = attendanceService;
            _employeeRepo = employeeRepo;
        }

        private async Task<Guid> GetEmployeeIdAsync()
        {
            var userIdClaim =
                User.FindFirst(ClaimTypes.NameIdentifier) ??
                User.FindFirst("sub");

            if (userIdClaim == null)
                throw new UnauthorizedAccessException("UserId claim missing");

            var userId = Guid.Parse(userIdClaim.Value);

            var employee = (await _employeeRepo.FindAsync(e => e.UserId == userId))
                           .FirstOrDefault();

            if (employee == null)
                throw new UnauthorizedAccessException("Employee not mapped to this user");

            return employee.Id;
        }

        [HttpPost]
        public async Task<IActionResult> Create()
        {
            try
            {
                var employeeId = await GetEmployeeIdAsync();

                var result = await _attendanceService.CreateAttendanceAsync(
                    employeeId,
                    DateTime.UtcNow
                );

                return Ok(result);
            }
            catch (BusinessException ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("{attendanceId:guid}/punch-in")]
        public async Task<IActionResult> PunchIn(Guid attendanceId)
        {
            try
            {
                await _attendanceService.PunchInAsync(attendanceId);
                return Ok();
            }
            catch (BusinessException ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("{attendanceId:guid}/punch-out")]
        public async Task<IActionResult> PunchOut(Guid attendanceId)
        {
            try
            {
                await _attendanceService.PunchOutAsync(attendanceId);
                return Ok();
            }
            catch (BusinessException ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpGet("my")]
        public async Task<IActionResult> MyAttendance()
        {
            var employeeId = await GetEmployeeIdAsync();
            var result = await _attendanceService.GetEmployeeAttendanceAsync(employeeId);
            return Ok(result);
        }

        [HttpGet("my/date/{date}")]
        public async Task<IActionResult> MyAttendanceByDate(DateTime date)
        {
            var employeeId = await GetEmployeeIdAsync();
            var result = await _attendanceService.GetAttendanceByDateAsync(employeeId, date);
            return Ok(result);
        }

        [HttpGet("overview")]
        [Authorize(Roles = "Admin,HR,Employee")]
        public async Task<IActionResult> Overview()
        {
            var overview = await _attendanceService.GetAttendanceOverviewAsync();
            return Ok(overview);
        }
    }
}
