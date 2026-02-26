// src/pages/master/employee/ViewEmployeeModal.js
import React from "react";
import {
  Dialog,
  DialogContent,
  DialogActions,
  Typography,
  Button,
  Stack,
  Paper,
  Avatar,
  Divider,
  Box,
  alpha,
  useTheme,
  Fade,
  IconButton,
} from "@mui/material";

import CloseIcon from "@mui/icons-material/Close";
import PersonIcon from "@mui/icons-material/Person";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import PhoneAndroidOutlinedIcon from "@mui/icons-material/PhoneAndroidOutlined";
import BusinessOutlinedIcon from "@mui/icons-material/BusinessOutlined";
import BadgeOutlinedIcon from "@mui/icons-material/BadgeOutlined";

export default function ViewEmployeeModal({ open, onClose, employee }) {
  const theme = useTheme();

  if (!employee) return null;

  const getInitials = (name) => {
    if (!name) return "E";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      TransitionComponent={Fade}
      PaperProps={{
        sx: {
          borderRadius: 4,
          boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
          overflow: "hidden",
        },
      }}
    >
      {/* Gradient Header */}
      <Box
        sx={{
          background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
          color: "white",
          p: 3,
          position: "relative",
          display: "flex",
          alignItems: "center",
          gap: 2,
        }}
      >
        {/* Decorative Circle */}
        <Box
          sx={{
            position: "absolute",
            right: -20,
            top: -20,
            width: 100,
            height: 100,
            borderRadius: "50%",
            bgcolor: "white",
            opacity: 0.1,
          }}
        />

        <Box
          sx={{
            p: 1.5,
            borderRadius: 2,
            bgcolor: "rgba(255,255,255,0.2)",
          }}
        >
          <PersonIcon sx={{ fontSize: 28 }} />
        </Box>

        <Box flex={1}>
          <Typography variant="h5" fontWeight={700}>
            Employee Details
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.9, mt: 0.5 }}>
            View employee information
          </Typography>
        </Box>

        <IconButton
          onClick={onClose}
          sx={{
            color: "white",
            "&:hover": { bgcolor: "rgba(255,255,255,0.15)" },
          }}
        >
          <CloseIcon />
        </IconButton>
      </Box>

      <DialogContent sx={{ p: 4 }}>
        <Stack spacing={3}>
          {/* Profile Card */}
          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 3,
              border: `1px solid ${theme.palette.divider}`,
              background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.05)} 0%, ${alpha(theme.palette.primary.main, 0.02)} 100%)`,
            }}
          >
            <Stack direction="row" spacing={2} alignItems="center">
              <Avatar
                sx={{
                  width: 70,
                  height: 70,
                  fontWeight: 700,
                  fontSize: 24,
                  bgcolor: "primary.main",
                  boxShadow: "0 4px 14px rgba(25, 118, 210, 0.3)",
                }}
              >
                {getInitials(employee.fullName)}
              </Avatar>
              <Box>
                <Typography variant="h5" fontWeight={700} color="primary">
                  {employee.fullName || "-"}
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 0.5 }}
                >
                  {employee.workEmail || "-"}
                </Typography>
                {employee.designation && (
                  <Typography
                    variant="caption"
                    sx={{
                      mt: 1,
                      display: "inline-block",
                      px: 1.5,
                      py: 0.5,
                      borderRadius: 1,
                      bgcolor: alpha(theme.palette.primary.main, 0.1),
                      color: "primary.main",
                      fontWeight: 600,
                    }}
                  >
                    {employee.designation.name}
                  </Typography>
                )}
              </Box>
            </Stack>
          </Paper>

          {/* Contact Info Card */}
          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 3,
              border: `1px solid ${theme.palette.divider}`,
            }}
          >
            <Typography
              variant="subtitle2"
              fontWeight={700}
              color="text.secondary"
              sx={{ mb: 2, textTransform: "uppercase", letterSpacing: 1 }}
            >
              Contact Information
            </Typography>

            <Stack spacing={2}>
              {/* Full Name */}
              <Box
                sx={{
                  p: 2,
                  borderRadius: 2,
                  bgcolor:
                    theme.palette.mode === "dark" ? "grey.900" : "grey.50",
                }}
              >
                <Stack direction="row" alignItems="center" gap={1.5} mb={0.5}>
                  <PersonIcon fontSize="small" color="action" />
                  <Typography
                    variant="body2"
                    fontWeight={600}
                    color="text.secondary"
                  >
                    Full Name
                  </Typography>
                </Stack>
                <Typography variant="body1" fontWeight={500}>
                  {employee.fullName || "N/A"}
                </Typography>
              </Box>

              {/* Work Email */}
              <Box
                sx={{
                  p: 2,
                  borderRadius: 2,
                  bgcolor:
                    theme.palette.mode === "dark" ? "grey.900" : "grey.50",
                }}
              >
                <Stack direction="row" alignItems="center" gap={1.5} mb={0.5}>
                  <EmailOutlinedIcon fontSize="small" color="action" />
                  <Typography
                    variant="body2"
                    fontWeight={600}
                    color="text.secondary"
                  >
                    Work Email
                  </Typography>
                </Stack>
                <Typography variant="body1" fontWeight={500}>
                  {employee.workEmail || "N/A"}
                </Typography>
              </Box>

              {/* Phone Number */}
              <Box
                sx={{
                  p: 2,
                  borderRadius: 2,
                  bgcolor:
                    theme.palette.mode === "dark" ? "grey.900" : "grey.50",
                }}
              >
                <Stack direction="row" alignItems="center" gap={1.5} mb={0.5}>
                  <PhoneAndroidOutlinedIcon fontSize="small" color="action" />
                  <Typography
                    variant="body2"
                    fontWeight={600}
                    color="text.secondary"
                  >
                    Phone Number
                  </Typography>
                </Stack>
                <Typography variant="body1" fontWeight={500}>
                  {employee.phoneNumber || "N/A"}
                </Typography>
              </Box>

              {/* Department */}
              {employee.department && (
                <Box
                  sx={{
                    p: 2,
                    borderRadius: 2,
                    bgcolor:
                      theme.palette.mode === "dark" ? "grey.900" : "grey.50",
                  }}
                >
                  <Stack direction="row" alignItems="center" gap={1.5} mb={0.5}>
                    <BusinessOutlinedIcon fontSize="small" color="action" />
                    <Typography
                      variant="body2"
                      fontWeight={600}
                      color="text.secondary"
                    >
                      Department
                    </Typography>
                  </Stack>
                  <Typography variant="body1" fontWeight={500}>
                    {employee.department.name}
                  </Typography>
                </Box>
              )}

              {/* Designation */}
              {employee.designation && (
                <Box
                  sx={{
                    p: 2,
                    borderRadius: 2,
                    bgcolor:
                      theme.palette.mode === "dark" ? "grey.900" : "grey.50",
                  }}
                >
                  <Stack direction="row" alignItems="center" gap={1.5} mb={0.5}>
                    <BadgeOutlinedIcon fontSize="small" color="action" />
                    <Typography
                      variant="body2"
                      fontWeight={600}
                      color="text.secondary"
                    >
                      Designation
                    </Typography>
                  </Stack>
                  <Typography variant="body1" fontWeight={500}>
                    {employee.designation.name}
                  </Typography>
                </Box>
              )}
            </Stack>
          </Paper>
        </Stack>
      </DialogContent>

      <Divider />

      <DialogActions sx={{ p: 3, pt: 2 }}>
        <Button
          onClick={onClose}
          variant="contained"
          sx={{
            borderRadius: 2,
            px: 4,
            py: 1,
            boxShadow: "0 4px 14px 0 rgba(25, 118, 210, 0.3)",
            fontWeight: 600,
          }}
        >
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
}
