using Domain.HRMS.Models;
using Domain.HRMS.ViewModels;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Repository.HRMS.Repositories;
using Service.HRMS.CustomeServices.Leave;
using System.Security.Claims;

namespace WebAPI.HRMS.Controllers
{
    [Authorize(Roles = "Admin,HR,Employee")]
    [ApiController]
    [Route("api/leave-requests")]
    public class LeaveRequestController : ControllerBase
    {
        private readonly ILeaveRequestService _service;
        private readonly IRepository<Employee> _employeeRepo;

        public LeaveRequestController(
            ILeaveRequestService service,
            IRepository<Employee> employeeRepo)
        {
            _service = service;
            _employeeRepo = employeeRepo;
        }

        private async Task<Guid> GetEmployeeIdAsync()
        {
            var userId = Guid.Parse(
                User.FindFirstValue(ClaimTypes.NameIdentifier)
                ?? throw new UnauthorizedAccessException("UserId claim missing")
            );

            var employee = (await _employeeRepo.FindAsync(e =>
                e.UserId == userId && !e.IsDeleted))
                .FirstOrDefault();

            if (employee == null)
                throw new UnauthorizedAccessException("Employee profile not found");

            return employee.Id;
        }

        [HttpPost]
        public async Task<IActionResult> Apply([FromBody] LeaveRequestViewModel model)
        {
            model.EmployeeId = await GetEmployeeIdAsync();
            return Ok(await _service.ApplyAsync(model));
        }

        [HttpGet("my")]
        public async Task<IActionResult> MyLeaves()
        {
            var employeeId = await GetEmployeeIdAsync();
            return Ok(await _service.GetMyAsync(employeeId));
        }

        [Authorize(Roles = "Admin,HR")]
        [HttpGet("pending")]
        public async Task<IActionResult> Pending()
        {
            return Ok(await _service.GetPendingAsync());
        }

        [Authorize(Roles = "Admin,HR")]
        [HttpPost("{requestId:guid}/approve")]
        public async Task<IActionResult> Approve(Guid requestId)
        {
            await _service.ApproveAsync(requestId);
            return Ok();
        }

        [Authorize(Roles = "Admin,HR")]
        [HttpPost("{requestId:guid}/reject")]
        public async Task<IActionResult> Reject(Guid requestId)
        {
            await _service.RejectAsync(requestId);
            return Ok();
        }

        [HttpPost("{requestId:guid}/cancel")]
        public async Task<IActionResult> Cancel(Guid requestId)
        {
            await _service.CancelAsync(requestId);
            return Ok();
        }
    }
}
