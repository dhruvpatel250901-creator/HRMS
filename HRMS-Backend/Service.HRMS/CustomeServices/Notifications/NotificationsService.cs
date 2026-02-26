using Domain.HRMS.Exceptions;
using Domain.HRMS.ViewModels;
using Microsoft.AspNetCore.SignalR;
using Repository.HRMS.Repositories;
using Service.HRMS.SignalR;
using NotificationEntity = Domain.HRMS.Models.Notification;

namespace Service.HRMS.CustomeServices.Notifications
{
    public class NotificationService : INotificationsService
    {
        private readonly IRepository<NotificationEntity> _repo;
        private readonly IHubContext<NotificationsHub> _hubContext;
        public NotificationService(
            IRepository<NotificationEntity> repo,
            IHubContext<NotificationsHub> hubContext)
        {
            _repo = repo;
            _hubContext = hubContext;
        }
        public async Task<NotificationResponse> CreateAsync(NotificationViewModel model)
        {
            var entity = new NotificationEntity
            {
                Id = Guid.NewGuid(),
                EmployeeId = model.EmployeeId,
                Title = model.Title.Trim(),
                Message = model.Message.Trim(),
                IsRead = false,
                CreatedOn = DateTime.UtcNow
            };

            await _repo.AddAsync(entity);
            await _repo.SaveChangesAsync();

            if (entity.EmployeeId.HasValue)
            {
                await _hubContext.Clients
                    .Group(entity.EmployeeId.Value.ToString())
                    .SendAsync("ReceiveNotification", Map(entity));
            }
            else
            {
                await _hubContext.Clients
                    .All
                    .SendAsync("ReceiveNotification", Map(entity));
            }

            return Map(entity);
        }
        public async Task<IEnumerable<NotificationResponse>> GetByEmployeeAsync(Guid employeeId)
        {
            var list = await _repo.FindAsync(n =>
                n.EmployeeId == employeeId || n.EmployeeId == null);

            return list
                .OrderByDescending(n => n.CreatedOn)
                .Select(Map);
        }
        public async Task<int> GetUnreadCountAsync(Guid employeeId)
        {
            var list = await _repo.FindAsync(n =>
                (n.EmployeeId == employeeId || n.EmployeeId == null) && !n.IsRead);

            return list.Count();
        }
        public async Task MarkAsReadAsync(Guid notificationId)
        {
            var notification = await _repo.GetByIdAsync(notificationId)
                ?? throw new BusinessException("Notification not found");

            notification.IsRead = true;
            _repo.Update(notification);

            await _repo.SaveChangesAsync();
        }
        private static NotificationResponse Map(NotificationEntity n)
        {
            return new NotificationResponse
            {
                Id = n.Id,
                EmployeeId = n.EmployeeId,
                Title = n.Title,
                Message = n.Message,
                IsRead = n.IsRead,
                CreatedOn = n.CreatedOn
            };
        }
    }
}