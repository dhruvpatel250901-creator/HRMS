using Domain.HRMS.ViewModels;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Service.HRMS.CustomeServices.EmployeeService;

namespace WebAPI.HRMS.Controllers
{
    [Authorize(Roles = "Admin,HR")]
    [Route("api/[controller]")]
    [ApiController]
    public class EmployeeController : ControllerBase
    {
        private readonly IEmployeeService employeeService;
        public EmployeeController(IEmployeeService employeeService)
        {
            this.employeeService = employeeService;
        }
        [HttpPost]
        public async Task<IActionResult> Create([FromBody] EmployeeViewModel model)
        {
            return Ok(await employeeService.CreateAsync(model));
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            return Ok(await employeeService.GetAllAsync());
        }
        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(Guid id)
        {
            var employee = await employeeService.GetByIdAsync(id);
            return employee == null ? NotFound() : Ok(employee);
        }
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(Guid id)
        {
            await employeeService.DeleteAsync(id);
            return Ok(new { Message = "Employee deleted successfully" });
        }
    }
}