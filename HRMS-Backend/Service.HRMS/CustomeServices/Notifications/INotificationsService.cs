using Domain.HRMS.ViewModels;

namespace Service.HRMS.CustomeServices.Notifications
{
    public interface INotificationsService
    {
        Task<NotificationResponse> CreateAsync(NotificationViewModel model);
        Task<IEnumerable<NotificationResponse>> GetByEmployeeAsync(Guid employeeId);
        Task<int> GetUnreadCountAsync(Guid employeeId);
        Task MarkAsReadAsync(Guid notificationId);
    }
}
