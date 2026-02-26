import React from "react";
import {
  Dialog,
  DialogContent,
  DialogActions,
  Typography,
  Button,
  Stack,
  Box,
  Divider,
  useTheme,
  alpha,
  Paper,
  IconButton,
} from "@mui/material";

import EventNoteIcon from "@mui/icons-material/EventNote";
import DescriptionIcon from "@mui/icons-material/Description";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import SwapHorizIcon from "@mui/icons-material/SwapHoriz";
import CloseIcon from "@mui/icons-material/Close";

const LeaveTypeViewDialog = ({ open, onClose, data }) => {
  const theme = useTheme();

  if (!data) return null;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          boxShadow: "0px 8px 40px rgba(0,0,0,0.12)",
          overflow: "hidden",
        },
      }}
    >
      {/* Modern Header */}
      <Box
        sx={{
          background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
          p: 3,
          pb: 4,
          color: "white",
          position: "relative",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            top: 8,
            right: 8,
          }}
        >
          <IconButton
            onClick={onClose}
            sx={{ color: "rgba(255,255,255,0.7)", "&:hover": { color: "white" } }}
          >
            <CloseIcon />
          </IconButton>
        </Box>

        <Stack direction="row" spacing={2} alignItems="center">
          <Box
            sx={{
              p: 1.5,
              borderRadius: 2,
              bgcolor: "rgba(255,255,255,0.2)",
              display: "flex",
            }}
          >
            <EventNoteIcon fontSize="large" />
          </Box>
          <Box>
            <Typography variant="h5" fontWeight={800}>
              {data.name}
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9, mt: 0.5 }}>
              Leave Type Details
            </Typography>
          </Box>
        </Stack>
      </Box>

      <DialogContent sx={{ p: 3, mt: 1 }}>
        <Stack spacing={3}>
          {/* Description Section */}
          <Box>
            <Typography
              variant="subtitle2"
              color="text.secondary"
              gutterBottom
              sx={{ display: 'flex', alignItems: 'center', gap: 1 }}
            >
              <DescriptionIcon fontSize="small" /> Description
            </Typography>
            <Paper
              variant="outlined"
              sx={{
                p: 2,
                borderRadius: 2,
                bgcolor: alpha(theme.palette.background.default, 1),
                borderColor: theme.palette.divider,
              }}
            >
              <Typography variant="body1" color="text.primary">
                {data.description || "No description provided."}
              </Typography>
            </Paper>
          </Box>

          <Divider />

          {/* Key Details Grid */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
              gap: 2,
            }}
          >
            {/* Max Days */}
            <Box
              sx={{
                p: 2,
                borderRadius: 2,
                bgcolor: alpha(theme.palette.primary.main, 0.05),
                border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
              }}
            >
              <Stack direction="row" spacing={1} alignItems="center" mb={1}>
                <CalendarTodayIcon color="primary" fontSize="small" />
                <Typography variant="subtitle2" color="text.secondary">
                  Max Days / Year
                </Typography>
              </Stack>
              <Typography variant="h6" fontWeight={700}>
                {data.maxDaysPerYear} Days
              </Typography>
            </Box>

             {/* Paid Status */}
             <Box
              sx={{
                p: 2,
                borderRadius: 2,
                bgcolor: alpha(theme.palette.success.main, 0.05),
                border: `1px solid ${alpha(theme.palette.success.main, 0.2)}`,
              }}
            >
              <Stack direction="row" spacing={1} alignItems="center" mb={1}>
                <AttachMoneyIcon color="success" fontSize="small" />
                <Typography variant="subtitle2" color="text.secondary">
                  Paid Status
                </Typography>
              </Stack>
              <Typography 
                variant="h6" 
                fontWeight={700}
                color={data.isPaid ? "success.main" : "text.secondary"}
              >
                {data.isPaid ? "Paid Leave" : "Unpaid Leave"}
              </Typography>
            </Box>
          </Box>

          {/* Carry Forward Info */}
          <Box
            sx={{
              p: 2,
              borderRadius: 2,
              bgcolor: alpha(theme.palette.info.main, 0.05),
              border: `1px solid ${alpha(theme.palette.info.main, 0.2)}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}
          >
            <Stack direction="row" spacing={1} alignItems="center">
              <SwapHorizIcon color="info" />
              <Typography variant="subtitle2" color="text.secondary">
                Carry Forward Policy
              </Typography>
            </Stack>
            <Typography variant="body1" fontWeight={600}>
              {data.isCarryForward 
                ? `${data.maxCarryForwardDays || 0} Days Allowed` 
                : "Not Allowed"}
            </Typography>
          </Box>
        </Stack>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 3 }}>
        <Button
          onClick={onClose}
          variant="contained"
          sx={{
            borderRadius: 2,
            px: 4,
            boxShadow: "0 4px 14px rgba(25, 118, 210, 0.3)",
            "&:hover": {
              boxShadow: "0 6px 20px rgba(25, 118, 210, 0.4)",
            },
          }}
        >
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default LeaveTypeViewDialog;