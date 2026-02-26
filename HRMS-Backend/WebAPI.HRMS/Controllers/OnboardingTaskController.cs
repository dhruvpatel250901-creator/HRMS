using Domain.HRMS.ViewModels;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Service.HRMS.CustomeServices.OnboardingService;
using Service.HRMS.CustomeServices.OnboardingTask;

namespace WebAPI.HRMS.Controllers
{
    [Authorize(Roles = "Admin,HR")]
    [ApiController]
    [Route("api/onboarding-tasks")]
    public class OnboardingTaskController : ControllerBase
    {
        private readonly IOnboardingTaskService _service;

        public OnboardingTaskController(IOnboardingTaskService service)
        {
            _service = service;
        }
        [HttpPost]
        public async Task<IActionResult> AddTask([FromBody] OnboardingTaskViewModel model)
        {
            return Ok(await _service.AddTaskAsync(model));
        }
        [HttpGet("{onboardingId}")]
        public async Task<IActionResult> GetTasks(Guid onboardingId)
        {
            return Ok(await _service.GetTasksAsync(onboardingId));
        }
        [HttpPost("{taskId}/complete")]
        public async Task<IActionResult> CompleteTask(Guid taskId)
        {
            await _service.CompleteTaskAsync(taskId);
            return Ok("Task completed");
        }
    }
}