import { useState, useEffect } from "react";
import {
  IconButton,
  Badge,
  CircularProgress,
  Snackbar,
  Alert,
} from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";
import NotificationMenu from "./NotificationMenu";
import { useNotifications } from "../../hooks/useNotifications";

const NotificationBell = ({ employeeId, autoCloseOnRead = false }) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [bellLoading, setBellLoading] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const {
    items,
    unreadCount,
    loading,
    error,
    loadNotifications,
    markNotificationRead,
    hasNewNotification, // 🔥 from hook
  } = useNotifications(employeeId);

  const open = Boolean(anchorEl);

  /* ===============================
     🔥 Show popup when NEW notification arrives
  =============================== */
  useEffect(() => {
    if (hasNewNotification && !open) {
      setShowToast(true);
    }
  }, [hasNewNotification, open]);

  /* ===============================
     Open bell (load notifications)
  =============================== */
  const handleOpen = async (e) => {
    if (bellLoading) return;

    setAnchorEl(e.currentTarget);
    setBellLoading(true);

    try {
      await loadNotifications();
    } finally {
      setBellLoading(false);
    }
  };

  const handleClose = () => setAnchorEl(null);

  /* ===============================
     Mark notification as read
  =============================== */
  const handleMarkRead = async (id) => {
    await markNotificationRead(id);
    if (autoCloseOnRead) {
      handleClose();
    }
  };

  return (
    <>
      {/* 🔔 Bell Icon */}
      <IconButton
        color="inherit"
        onClick={handleOpen}
        disabled={bellLoading}
        aria-label={`Notifications${
          unreadCount > 0 ? ` (${unreadCount} unread)` : ""
        }`}
      >
        {bellLoading ? (
          <CircularProgress size={20} color="inherit" />
        ) : (
          <Badge badgeContent={unreadCount} color="error" showZero={false}>
            <NotificationsIcon />
          </Badge>
        )}
      </IconButton>

      {/* 📋 Notification Menu */}
      <NotificationMenu
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        items={items}
        loading={loading}
        error={error}
        onRead={handleMarkRead}
      />

      {/* 🔥 3-Second Popup */}
      <Snackbar
        open={showToast}
        autoHideDuration={3000}
        onClose={() => setShowToast(false)}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert
          severity="info"
          variant="filled"
          onClose={() => setShowToast(false)}
          sx={{ borderRadius: 2 }}
        >
          📩 New notification received
        </Alert>
      </Snackbar>
    </>
  );
};

export default NotificationBell;
