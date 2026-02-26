using Domain.HRMS.ViewModels;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Service.HRMS.CustomeServices.Payroll;
using System;
using System.Threading.Tasks;

namespace WebAPI.HRMS.Controllers
{
    [Authorize(Roles = "Admin,HR")]
    [ApiController]
    [Route("api/salary-structures")]
    public class SalaryStructureController : ControllerBase
    {
        private readonly ISalaryStructureService _salaryStructureService;

        public SalaryStructureController(
            ISalaryStructureService salaryStructureService)
        {
            _salaryStructureService = salaryStructureService;
        }
        
        [HttpPost]
        public async Task<IActionResult> Create(
            [FromBody] SalaryStructureViewModel model)
        {
            await _salaryStructureService.CreateAsync(model);
            return Ok(new { message = "Salary structure created successfully" });
        }

        [HttpGet("employee/{employeeId:guid}/active")]
        public async Task<IActionResult> GetActiveByEmployee(Guid employeeId)
        {
            var result = await _salaryStructureService
                .GetActiveByEmployeeAsync(employeeId);

            if (result == null)
                return NotFound("No active salary structure found");

            return Ok(result);
        }

        [HttpGet("employee/{employeeId:guid}/history")]
        public async Task<IActionResult> GetHistoryByEmployee(Guid employeeId)
        {
            var result = await _salaryStructureService
                .GetHistoryByEmployeeAsync(employeeId);

            return Ok(result);
        }
    }
}