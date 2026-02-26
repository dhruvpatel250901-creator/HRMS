using Domain.HRMS.ViewModels;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Service.HRMS.CustomeServices.InterView;

namespace WebAPI.HRMS.Controllers
{
    [Authorize(Roles = "Admin,HR")]
    [Route("api/[controller]")]
    [ApiController]
    public class InterviewController : ControllerBase
    {
        private readonly IInterviewService _service;
        public InterviewController(IInterviewService service)
        {
            _service = service;
        }
        [HttpPost("schedule")]
        public async Task<IActionResult> Schedule([FromBody] InterviewViewModel model)
        {
            return Ok(await _service.ScheduleAsync(model));
        }
        [HttpGet("candidate/{candidateId}")]
        public async Task<IActionResult> GetByCandidate(Guid candidateId)
        {
            return Ok(await _service.GetByCandidateAsync(candidateId));
        }
    }
}
