using Domain.HRMS.ViewModels;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace WebAPI.HRMS.Controllers
{
    [Authorize(Roles = "Admin,HR,Employee")]
    [Route("api/[controller]")]
    [ApiController]
    public class PolicyAckController : ControllerBase
    {
        private readonly IPolicyAckService _service;
        public PolicyAckController(IPolicyAckService service)
        {
            _service = service;
        }
        [HttpPost("acknowledge")]
        public async Task<IActionResult> Acknowledge([FromBody] PolicyAckViewModel model)
        {
            var employeeIdClaim = User.FindFirst("EmployeeId")?.Value;

            if (string.IsNullOrWhiteSpace(employeeIdClaim))
                return Unauthorized("EmployeeId missing in token");

            model.EmployeeId = Guid.Parse(employeeIdClaim);

            return Ok(await _service.AcknowledgeAsync(model));
        }
        [HttpGet("policy/{policyId}")]
        public async Task<IActionResult> GetByPolicy(Guid policyId)
        {
            return Ok(await _service.GetByPolicyAsync(policyId));
        }
        [HttpGet("employee")]
        public async Task<IActionResult> GetMy()
        {
            var employeeId = User.FindFirst("EmployeeId")?.Value;
            if (employeeId == null) return Unauthorized();

            return Ok(await _service.GetByEmployeeAsync(Guid.Parse(employeeId)));
        }
    }
}