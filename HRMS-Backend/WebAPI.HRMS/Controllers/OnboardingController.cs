using Domain.HRMS.ViewModels;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Service.HRMS.CustomeServices.Onboarding;
using Service.HRMS.CustomeServices.OnboardingTask;

namespace WebAPI.HRMS.Controllers
{
    [Authorize(Roles = "Admin,HR")]
    [ApiController]
    [Route("api/onboarding")]
    public class OnboardingController : ControllerBase
    {
        private readonly IOnboardingService _service;
        private readonly IOnboardingTaskService _taskService;
        public OnboardingController(
            IOnboardingService service,
            IOnboardingTaskService taskService)
        {
            _service = service;
            _taskService = taskService;
        }
        [HttpPost("start")]
        public async Task<IActionResult> Start([FromBody] OnboardingViewModel model)
        {
            var result = await _service.StartAsync(model);

            await _taskService.CreateDefaultTasksAsync(result.Id);

            return Ok(result);
        }
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            return Ok(await _service.GetAllAsync());
        }
        [HttpPost("{onboardingId}/complete")]
        public async Task<IActionResult> Complete(Guid onboardingId)
        {
            await _service.CompleteAsync(onboardingId);
            return Ok("Onboarding completed");
        }
    }
}
