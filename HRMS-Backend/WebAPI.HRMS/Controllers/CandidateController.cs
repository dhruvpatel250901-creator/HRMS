using Domain.HRMS.ViewModels;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Service.HRMS.CustomeServices.Candidate;
using Service.HRMS.CustomeServices.Recruitment;

namespace WebAPI.HRMS.Controllers
{
    [Authorize(Roles = "Admin,HR")]
    [ApiController]
    [Route("api/candidates")]
    public class CandidateController : ControllerBase
    {
        private readonly ICandidateService _service;

        public CandidateController(ICandidateService service)
        {
            _service = service;
        }

        [HttpPost("apply")]
        public async Task<IActionResult> Apply([FromBody] CandidateViewModel model)
        {
            return Ok(await _service.ApplyAsync(model));
        }

        [HttpGet("job/{jobOpeningId}")]
        public async Task<IActionResult> GetByJob(Guid jobOpeningId)
        {
            return Ok(await _service.GetByJobAsync(jobOpeningId));
        }

        [HttpGet("{candidateId}")]
        public async Task<IActionResult> GetById(Guid candidateId)
        {
            return Ok(await _service.GetByIdAsync(candidateId));
        }

        [HttpPut("{candidateId}/status")]
        public async Task<IActionResult> UpdateStatus(Guid candidateId, [FromBody] UpdateCandidateStatusViewModel model)
        {
            await _service.UpdateStatusAsync(candidateId, model.Status);
            return Ok("Status updated");
        }
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var result = await _service.GetAllAsync();
            return Ok(result);
        }
    }
}
