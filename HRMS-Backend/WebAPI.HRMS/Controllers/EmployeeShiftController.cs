using Domain.HRMS.Models;
using Domain.HRMS.ViewModels;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Service.HRMS.CustomeServices.EmployeeShift;

namespace WebAPI.HRMS.Controllers
{
    [Authorize(Roles = "Admin,HR,Employee ")]
    [Route("api/[controller]")]
    [ApiController]
    public class EmployeeShiftController : ControllerBase
    {
        private readonly IEmployeeShiftService _employeeShiftService;
        public EmployeeShiftController(IEmployeeShiftService employeeShiftService)
        {
            _employeeShiftService = employeeShiftService;
        }
        [HttpPost]
        public async Task<IActionResult> Assign(EmployeeShiftViewModel model)
        {
            if (!ModelState.IsValid)
                return BadRequest(model);
            await _employeeShiftService.AssignAsync(model);
            return Ok(model);
        }
        [HttpGet("employee/{employeeId:Guid}")]
        public async Task<IActionResult> GetByEmployee(Guid employeeId)
        {
            var result = await _employeeShiftService.GetByEmployeeAsync(employeeId);
            return Ok(result);
        }
    }
}