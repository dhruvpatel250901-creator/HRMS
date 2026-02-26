import api from "./axiosClient";

export const getNotificationsByEmployee = (employeeId) =>
  api.get(`/Notification/employee/${employeeId}`);

export const getUnreadCount = (employeeId) =>
  api.get(`/Notification/employee/${employeeId}/unread-count`);

export const markAsRead = (notificationId) =>
  api.post(`/Notification/${notificationId}/mark-as-read`);
