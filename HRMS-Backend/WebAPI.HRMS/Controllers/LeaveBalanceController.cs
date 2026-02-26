using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Service.HRMS.CustomeServices.LeaveBalance;

namespace WebAPI.HRMS.Controllers
{
    [Authorize(Roles = "Admin,HR,Employee")]
    [ApiController]
    [Route("api/leave-balance")]
    public class LeaveBalanceController : ControllerBase
    {
        private readonly ILeaveBalanceService _service;

        public LeaveBalanceController(ILeaveBalanceService service)
        {
            _service = service;
        }

        [HttpPost("initialize")]
        public async Task<IActionResult> Initialize(
            [FromQuery] Guid employeeId,
            [FromQuery] int year)
        {
            await _service.InitializeAsync(employeeId, year);
            return Ok("Leave balance initialized");
        }


        [HttpGet("{employeeId}/{year}")]
        public async Task<IActionResult> Get(
            Guid employeeId,
            int year)
        {
            return Ok(await _service.GetByEmployeeAsync(employeeId, year));
        }

        [HttpGet("all/{year}")]
        public async Task<IActionResult> GetAll(int year)
        {
            var result = await _service.GetAllAsync(year);
            return Ok(result);
        }
    }
}
