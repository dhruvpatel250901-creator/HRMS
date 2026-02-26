using Domain.HRMS.ViewModels;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Service.HRMS.CustomeServices.Documents;

namespace WebAPI.HRMS.Controllers
{
    [Authorize(Roles = "Admin,HR,Employee")]
    [ApiController]
    [Route("api/employee-documents")]
    public class EmployeeDocumentController : ControllerBase
    {
        private readonly IEmployeeDocumentService _service;

        public EmployeeDocumentController(IEmployeeDocumentService service)
        {
            _service = service;
        }
        [HttpPost("assign")]
        public async Task<IActionResult> Assign([FromBody] EmployeeDocumentViewModel model)
        {
            await _service.AssignAsync(model);
            return Ok("Document assigned to employee");
        }
        [HttpPost("{employeeDocumentId}/verify")]
        public async Task<IActionResult> Verify(Guid employeeDocumentId)
        {
            await _service.VerifyAsync(employeeDocumentId);
            return Ok("Document verified");
        }
        [HttpGet("employee/{employeeId}")]
        public async Task<IActionResult> GetByEmployee(Guid employeeId)
        {
            return Ok(await _service.GetByEmployeeAsync(employeeId));
        }
    }
}