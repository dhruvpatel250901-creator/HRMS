using Domain.HRMS.ViewModels;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Service.HRMS.CustomeServices.PMS;

namespace WebAPI.HRMS.Controllers
{
    [Authorize(Roles = "Admin,HR,Employee")]
    [ApiController]
    [Route("api/employee-kpi")]
    public class EmployeeKPIController : ControllerBase
    {
        private readonly IEmployeeKPIService _service;

        public EmployeeKPIController(IEmployeeKPIService service)
        {
            _service = service;
        }

        [HttpPost("assign")]
        public async Task<IActionResult> Assign(
            [FromBody] EmployeeKPIViewModel model)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);
            return Ok(await _service.AssignAsync(model));
        }
        [HttpGet]
        public async Task<IActionResult> GetAll([FromQuery] Guid? employeeId,[FromQuery] int? year,[FromQuery] int? month)
        {
            var result = await _service.GetAllAsync(employeeId, year, month);
            return Ok(result);
        }
        [HttpGet("{employeeId}/{year}/{month}")]
        public async Task<IActionResult> GetByEmployee(Guid employeeId,int year,int month)
        {
            var result = await _service.GetByEmployeeAsync(employeeId, year, month);
            return Ok(result);
        }
        [HttpPut("{employeeKpiId}/update")]
        public async Task<IActionResult> UpdateAchieved(
            Guid employeeKpiId,
            [FromBody] UpdateEmployeeKPIViewModel model)
        {
            await _service.UpdateAchievedAsync(employeeKpiId, model);
            return Ok("Employee KPI updated successfully");
        }

        [HttpPut("{employeeKpiId}/finalize")]
        public async Task<IActionResult> Finalize(Guid employeeKpiId,[FromBody] FinalizeEmployeeKpiRequest request)
        {
            await _service.FinalizeAsync(employeeKpiId, request?.Remarks);

            return Ok(new { message = "KPI finalized successfully" });
        }

    }
}