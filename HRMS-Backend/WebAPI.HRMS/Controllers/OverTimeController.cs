using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using System.Security.Claims;
using Service.HRMS.CustomeServices.Overtime;
using Domain.HRMS.ViewModels;

namespace WebAPI.HRMS.Controllers
{
    [ApiController]
    [Route("api/overtime")]
    public class OvertimeController : ControllerBase
    {
        private readonly IOverTimeService _overtimeService;
        public OvertimeController(IOverTimeService overtimeService)
        {
            _overtimeService = overtimeService;
        }
        [Authorize(Roles = "Employee")]
        [HttpPost]
        public async Task<IActionResult> Create([FromBody] OvertimeViewModel model)
        {
            var userId = GetUserId();
            await _overtimeService.CreateAsync(userId, model);
            return Ok("Overtime submitted");
        }
        [Authorize(Roles = "Employee")]
        [HttpGet("my")]
        public async Task<IActionResult> GetMyOvertime()
        {
            var userId = GetUserId();
            var result = await _overtimeService.GetMyOvertimeAsync(userId);
            return Ok(result);
        }
        [Authorize(Roles = "Admin,HR")]
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var result = await _overtimeService.GetAllAsync();
            return Ok(result);
        }
        [Authorize(Roles = "Admin,HR")]
        [HttpGet("employee/{employeeId}")]
        public async Task<IActionResult> GetByEmployee(Guid employeeId)
        {
            var result = await _overtimeService.GetByEmployeeAsync(employeeId);
            return Ok(result);
        }
        [Authorize(Roles = "Admin,HR")]
        [HttpPost("{overtimeId}/approve")]
        public async Task<IActionResult> Approve(Guid overtimeId)
        {
            await _overtimeService.ApprovedAsync(overtimeId);
            return Ok("Overtime approved");
        }
        [Authorize(Roles = "Admin,HR")]
        [HttpPost("{overtimeId}/reject")]
        public async Task<IActionResult> Reject(Guid overtimeId,[FromBody] RejectOvertimeRequest request)
        {
            await _overtimeService.RejectAsync(overtimeId, request.RejectionReason);
            return Ok("Overtime rejected");
        }
        private Guid GetUserId()
        {
            var claim = User.FindFirst(ClaimTypes.NameIdentifier);

            if (claim == null || string.IsNullOrWhiteSpace(claim.Value))
                throw new UnauthorizedAccessException("UserId claim missing");
            return Guid.Parse(claim.Value);
        }
    }
    public class RejectOvertimeRequest
    {
        public string? RejectionReason { get; set; }
    }
}