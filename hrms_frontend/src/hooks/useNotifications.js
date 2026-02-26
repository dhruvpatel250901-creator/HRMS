import { useEffect, useState, useCallback, useRef } from "react";
import {
  getNotificationsByEmployee,
  getUnreadCount,
  markAsRead,
} from "../api/notificationApi";

export const useNotifications = (employeeId) => {
  const [items, setItems] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const prevUnreadRef = useRef(0);

  const loadUnreadCount = useCallback(async () => {
    if (!employeeId) return;

    try {
      const res = await getUnreadCount(employeeId);
      setUnreadCount(res.data.unreadCount ?? 0);
    } catch (err) {
      setError(err.message || "Failed to load unread count");
    }
  }, [employeeId]);

  const loadNotifications = useCallback(async () => {
    if (!employeeId) return;

    setLoading(true);
    setError(null);

    try {
      const res = await getNotificationsByEmployee(employeeId);
      setItems(res.data || []);
    } catch (err) {
      setError(err.message || "Failed to load notifications");
    } finally {
      setLoading(false);
    }
  }, [employeeId]);

  const markNotificationRead = useCallback(async (id) => {
    try {
      await markAsRead(id);

      setItems((prev) =>
        prev.map((n) =>
          n.id === id ? { ...n, isRead: true } : n
        )
      );

      setUnreadCount((prev) => Math.max(0, prev - 1));
    } catch (err) {
      setError(err.message || "Failed to mark notification as read");
    }
  }, []);

  useEffect(() => {
    if (employeeId) {
      loadUnreadCount();
    }
  }, [employeeId, loadUnreadCount]);

  useEffect(() => {
    if (!employeeId) return;

    const interval = setInterval(() => {
      loadUnreadCount();
    }, 5000);

    return () => clearInterval(interval);
  }, [employeeId, loadUnreadCount]);

  const hasNewNotification = unreadCount > prevUnreadRef.current;

  useEffect(() => {
    prevUnreadRef.current = unreadCount;
  }, [unreadCount]);

  return {
    items,
    unreadCount,
    loading,
    error,
    loadNotifications,       
    markNotificationRead,
    hasNewNotification,    
  };
};
