import { useState } from "react";
import {
  Menu,
  MenuItem,
  Typography,
  Box,
  CircularProgress,
  Divider,
  Chip,
} from "@mui/material";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";

const NotificationMenu = ({
  open,
  anchorEl,
  onClose,
  items,
  loading,
  onRead,
}) => {
  const [showAll, setShowAll] = useState(false);

  return (
    <Menu
      anchorEl={anchorEl}
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          width: 450,
          borderRadius: 3,
          boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
        },
      }}
    >
      <Box sx={{ px: 2, py: 1.5, backgroundColor: "#fafafa" }}>
        <Typography fontWeight={700}>Notifications</Typography>
      </Box>

      <Divider />

      {loading && (
        <Box sx={{ py: 4, textAlign: "center" }}>
          <CircularProgress size={22} />
        </Box>
      )}

      {!loading && (!items || items.length === 0) && (
        <Box sx={{ py: 4, textAlign: "center", px: 2 }}>
          <Typography color="text.secondary">
            You’re all caught up 🎉
          </Typography>
        </Box>
      )}

      {items?.slice(0, showAll ? items.length : 3).map((n) => (
        <MenuItem
          key={n.id}
          onClick={() => onRead(n.id)}
          sx={{
            alignItems: "flex-start",
            gap: 1.5,
            px: 2,
            py: 1.5,
            backgroundColor: n.isRead ? "inherit" : "#f5f8ff",
            borderLeft: n.isRead
              ? "4px solid transparent"
              : "4px solid #1976d2",
            "&:hover": { backgroundColor: "#eef3ff" },
          }}
        >
          {!n.isRead && (
            <FiberManualRecordIcon
              sx={{ fontSize: 10, color: "#1976d2", mt: 0.7 }}
            />
          )}

          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography fontWeight={n.isRead ? 500 : 700}>{n.title}</Typography>

            <Typography
              variant="body2"
              color="text.secondary"
              sx={{
                display: "-webkit-box",
                WebkitBoxOrient: "vertical",
                WebkitLineClamp: 2,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "normal",
                wordBreak: "break-word",
                lineHeight: 1.4,
              }}
            >
              {n.message}
            </Typography>

            {n.createdAt && (
              <Box sx={{ mt: 0.8 }}>
                <Chip
                  size="small"
                  label={new Date(n.createdAt).toLocaleString()}
                  sx={{
                    height: 20,
                    fontSize: "0.7rem",
                    backgroundColor: "#e3f2fd",
                  }}
                />
              </Box>
            )}
          </Box>
        </MenuItem>
      ))}

      {/* Footer: View All / Show Less */}
      {!loading && items?.length > 3 && (
        <>
          <Divider />
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              px: 2,
              py: 1,
            }}
          >
            <Typography
              sx={{
                fontSize: "0.85rem",
                fontWeight: 600,
                color: "primary.main",
                cursor: "pointer",
                "&:hover": { textDecoration: "underline" },
              }}
              onClick={() => setShowAll((prev) => !prev)}
            >
              {showAll ? "Show Less" : "Show More"}
            </Typography>
          </Box>
        </>
      )}
    </Menu>
  );
};

export default NotificationMenu;
