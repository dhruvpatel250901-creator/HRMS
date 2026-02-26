using Microsoft.AspNetCore.Mvc;
using Service.HRMS.CustomeServices.AuditLogs;

namespace WebAPI.HRMS.Controllers
{
    [ApiController]
    [Route("api/auditlogs")]
    public class AuditLogController : ControllerBase
    {
        private readonly IAuditLogService _service;

        public AuditLogController(IAuditLogService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            return Ok(await _service.GetAllAsync());
        }

        [HttpGet("{entityName}/{entityId}")]
        public async Task<IActionResult> GetByEntity(string entityName, Guid entityId)
        {
            return Ok(await _service.GetByEntityAsync(entityName, entityId));
        }
    }
}
                