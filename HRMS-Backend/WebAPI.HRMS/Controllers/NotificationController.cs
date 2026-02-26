using Domain.HRMS.ViewModels;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Service.HRMS.CustomeServices.Notifications;

namespace WebAPI.HRMS.Controllers
{
    [Authorize(Roles = "Admin,HR,Employee")]
    [Route("api/[controller]")]
    [ApiController]
    public class NotificationController : ControllerBase
    {
        private readonly INotificationsService _notificationService;
        public NotificationController(INotificationsService notificationService)
        {
            _notificationService = notificationService;
        }
        [HttpPost]
        public async Task<IActionResult> Create([FromBody] NotificationViewModel model)
        {
            return Ok(await _notificationService.CreateAsync(model));
        }
        [HttpGet("employee/{employeeId}")]
        public async Task<IActionResult> GetByEmployee(Guid employeeId)
        {
            return Ok(await _notificationService.GetByEmployeeAsync(employeeId));
        }
        [HttpGet("employee/{employeeId}/unread-count")]
        public async Task<IActionResult> GetUnreadCount(Guid employeeId)
        {
            var count = await _notificationService.GetUnreadCountAsync(employeeId);
            return Ok(new { UnreadCount = count });
        }
        [HttpPost("{notificationId}/mark-as-read")]
        public async Task<IActionResult> MarkAsRead(Guid notificationId)
        {
            await _notificationService.MarkAsReadAsync(notificationId);
            return Ok("Message Read!");
        }
    }
}