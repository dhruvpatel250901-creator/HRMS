using Domain.HRMS.ViewModels;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Service.HRMS.CustomeServices.PMS;

namespace WebAPI.HRMS.Controllers
{
    [Authorize(Roles = "Admin,HR")]
    [ApiController]
    [Route("api/kpi")]
    public class KPIController : ControllerBase
    {
        private readonly IKPIService _service;

        public KPIController(IKPIService service)
        {
            _service = service;
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] KPIViewModel model)
        {
            return Ok(await _service.CreateAsync(model));
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            return Ok(await _service.GetAllAsync());
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(Guid id)
        {
            return Ok(await _service.GetByIdAsync(id));
        }

        [HttpPut("{id}/disable")]
        public async Task<IActionResult> Disable(Guid id)
        {
            await _service.DisableAsync(id);
            return Ok("KPI disabled");
        }
    }
}
