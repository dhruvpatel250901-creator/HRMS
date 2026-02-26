using Domain.HRMS.ViewModels;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Service.HRMS.CustomeServices.Policies;

namespace WebAPI.HRMS.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PolicyController : ControllerBase
    {
        private readonly IPolicyService _service;
        public PolicyController(IPolicyService service)
        {
            _service = service;
        }
        [Authorize(Roles = "Admin,HR")]
        [HttpPost]
        public async Task<IActionResult> Create([FromBody] PolicyViewModel model)
        {
            return Ok(await _service.CreateAsync(model));
        }
        [Authorize(Roles = "Admin,HR,Employee")]
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            return Ok(await _service.GetAllAsync());
        }
        [Authorize(Roles = "Admin,HR,Employee")]
        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(Guid id)
        {
            return Ok(await _service.GetByIdAsync(id));
        }
        [Authorize(Roles = "Admin,HR")]
        [HttpDelete("{id}/disable")]
        public async Task<IActionResult> Disable(Guid id)
        {
            await _service.DisableAsync(id);
            return Ok("Policy is disabled!");
        }
    }
}