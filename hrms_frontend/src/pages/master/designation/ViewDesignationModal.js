// src/pages/master/designation/ViewDesignationModal.js
import React from "react";
import {
  Dialog,
  DialogContent,
  DialogActions,
  Typography,
  Button,
  Stack,
  Paper,
  Chip,
  Divider,
  Box,
  alpha,
  useTheme,
  Fade,
  IconButton,
} from "@mui/material";

import CloseIcon from "@mui/icons-material/Close";
import BadgeIcon from "@mui/icons-material/Badge";
import TagOutlinedIcon from "@mui/icons-material/TagOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";

export default function ViewDesignationModal({
  open,
  onClose,
  designation,
}) {
  const theme = useTheme();

  if (!designation) return null;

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
            backdropFilter: "blur(10px)",
            display: "flex",
          }}
        >
          <BadgeIcon sx={{ fontSize: 28 }} />
        </Box>

        <Box flex={1}>
          <Typography variant="h5" fontWeight={700}>
            Designation Details
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.9, mt: 0.5 }}>
            View designation information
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
          {/* Designation Info Card */}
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
              <Box
                sx={{
                  width: 60,
                  height: 60,
                  borderRadius: 2,
                  bgcolor: alpha(theme.palette.primary.main, 0.1),
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "primary.main",
                }}
              >
                <BadgeIcon sx={{ fontSize: 32 }} />
              </Box>
              <Box>
                <Typography variant="h5" fontWeight={700} color="primary">
                  {designation.name || "-"}
                </Typography>
                <Box sx={{ mt: 1 }}>
                  <Chip
                    label={designation.isActive ? "Active" : "Inactive"}
                    size="small"
                    sx={{
                      fontWeight: 600,
                      bgcolor: designation.isActive
                        ? alpha(theme.palette.success.main, 0.1)
                        : alpha(theme.palette.error.main, 0.1),
                      color: designation.isActive
                        ? theme.palette.success.main
                        : theme.palette.error.main,
                    }}
                  />
                </Box>
              </Box>
            </Stack>
          </Paper>

          {/* Details Card */}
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
              Information
            </Typography>

            <Stack spacing={2}>
              {/* ID Field */}
              <Box
                sx={{
                  p: 2,
                  borderRadius: 2,
                  bgcolor: theme.palette.mode === "dark" ? "grey.900" : "grey.50",
                }}
              >
                <Stack direction="row" alignItems="center" gap={1.5} mb={0.5}>
                  <TagOutlinedIcon fontSize="small" color="action" />
                  <Typography variant="body2" fontWeight={600} color="text.secondary">
                    Designation ID
                  </Typography>
                </Stack>
                <Typography variant="body1" fontWeight={500} sx={{ wordBreak: "break-all" }}>
                  {designation.id || "N/A"}
                </Typography>
              </Box>

              {/* Description Field (if exists) */}
              {designation.description && (
                <Box
                  sx={{
                    p: 2,
                    borderRadius: 2,
                    bgcolor: theme.palette.mode === "dark" ? "grey.900" : "grey.50",
                  }}
                >
                  <Stack direction="row" alignItems="center" gap={1.5} mb={0.5}>
                    <DescriptionOutlinedIcon fontSize="small" color="action" />
                    <Typography variant="body2" fontWeight={600} color="text.secondary">
                      Description
                    </Typography>
                  </Stack>
                  <Typography variant="body1" color="text.secondary">
                    {designation.description}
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