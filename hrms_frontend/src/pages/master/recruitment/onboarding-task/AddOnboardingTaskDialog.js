import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Paper,
  Typography,
  TextField,
  Button,
  Snackbar,
  Alert as MuiAlert,
  Stack,
  Box,
  useTheme,
  alpha,
  Fade,
  CircularProgress,
  InputAdornment,
  IconButton,
} from "@mui/material";

import CloseIcon from "@mui/icons-material/Close";
import AddTaskIcon from "@mui/icons-material/AddTask";
import TaskAltIcon from "@mui/icons-material/TaskAlt";
import SendIcon from "@mui/icons-material/Send";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";

const AddOnboardingTaskDialog = ({ open, onboardingId, onClose, onSuccess }) => {
  const theme = useTheme();
  const [taskName, setTaskName] = useState("");
  const [saving, setSaving] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [errors, setErrors] = useState({});

  const [snack, setSnack] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const showSnack = (msg, sev = "success") =>
    setSnack({ open: true, message: msg, severity: sev });

  const closeSnack = () => setSnack((p) => ({ ...p, open: false }));

  useEffect(() => {
    if (open) {
      setTaskName("");
      setErrors({});
      setConfirmOpen(false);
    }
  }, [open]);

  const handleChange = (e) => {
    setTaskName(e.target.value);
    if (errors.taskName) {
      setErrors((p) => ({ ...p, taskName: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!taskName.trim()) newErrors.taskName = "Task name is required.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validateForm()) return;
    setConfirmOpen(true);
  };

  const confirmSubmit = async () => {
    try {
      setSaving(true);
      await onSuccess(taskName);
      showSnack("Onboarding task added successfully");
      setTaskName("");
      onClose();
    } catch (err) {
      showSnack(
        err?.response?.data?.message || "Failed to add task",
        "error"
      );
    } finally {
      setSaving(false);
      setConfirmOpen(false);
    }
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={onClose}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: { xs: 2, md: 4 },
            overflow: "hidden",
            boxShadow: "0 20px 60px rgba(0,0,0,0.2)",
          },
        }}
      >
        {/* Gradient Header */}
        <Box
          sx={{
            background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
            color: "white",
            p: { xs: 3, md: 4 },
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Decorative Circles */}
          <Box
            sx={{
              position: "absolute",
              right: -40,
              top: -40,
              width: 150,
              height: 150,
              borderRadius: "50%",
              bgcolor: "white",
              opacity: 0.1,
            }}
          />
          <Box
            sx={{
              position: "absolute",
              left: "20%",
              bottom: -30,
              width: 80,
              height: 80,
              borderRadius: "50%",
              bgcolor: "white",
              opacity: 0.1,
            }}
          />

          <Stack direction="row" alignItems="center" justifyContent="space-between">
            <Stack direction="row" spacing={2} alignItems="center">
              <Box
                sx={{
                  p: 1.5,
                  borderRadius: 2,
                  bgcolor: "rgba(255,255,255,0.2)",
                  backdropFilter: "blur(10px)",
                  display: "flex",
                }}
              >
                <AddTaskIcon sx={{ fontSize: 28 }} />
              </Box>
              <Box>
                <Typography variant="h5" fontWeight={800} letterSpacing={0.5}>
                  Add Onboarding Task
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.9, mt: 0.5 }}>
                  Create a new task for this onboarding.
                </Typography>
              </Box>
            </Stack>
            <IconButton onClick={onClose} sx={{ color: "white", opacity: 0.8 }}>
              <CloseIcon />
            </IconButton>
          </Stack>
        </Box>

        <Fade in={true} timeout={500}>
          <DialogContent sx={{ p: 0, bgcolor: "background.default" }}>
            <Box p={3} pt={4}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  borderRadius: 3,
                  border: `1px solid ${theme.palette.divider}`,
                  transition: "all 0.3s ease",
                  "&:hover": {
                    borderColor: alpha(theme.palette.primary.main, 0.5),
                    boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
                  },
                }}
              >
                <Stack direction="row" spacing={1} alignItems="center" mb={2}>
                  <TaskAltIcon color="primary" />
                  <Typography variant="subtitle1" fontWeight={700} color="primary.main">
                    Task Details
                  </Typography>
                </Stack>

                <TextField
                  fullWidth
                  label="Task Name"
                  placeholder="e.g. Submit Documents"
                  value={taskName}
                  onChange={handleChange}
                  error={!!errors.taskName}
                  helperText={errors.taskName}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <TaskAltIcon color="action" />
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 2,
                      "&:hover .MuiOutlinedInput-notchedOutline": {
                        borderColor: theme.palette.primary.main,
                      },
                    },
                  }}
                />
              </Paper>
            </Box>
          </DialogContent>
        </Fade>

        <DialogActions sx={{ px: 4, pb: 4, pt: 2 }}>
          <Stack direction="row" spacing={2} width="100%" justifyContent="flex-end">
            <Button
              onClick={onClose}
              variant="outlined"
              sx={{
                borderRadius: 2,
                px: 3,
                borderColor: "grey.300",
                color: "text.secondary",
                "&:hover": {
                  borderColor: "grey.400",
                  bgcolor: "grey.50",
                },
              }}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              onClick={handleSubmit}
              disabled={saving}
              startIcon={saving ? <CircularProgress size={20} color="inherit" /> : <SendIcon />}
              sx={{
                borderRadius: 2,
                px: 4,
                py: 1.2,
                fontWeight: 700,
                boxShadow: "0 4px 14px rgba(25, 118, 210, 0.4)",
                transition: "all 0.3s ease",
                "&:hover": {
                  transform: "translateY(-2px)",
                  boxShadow: "0 6px 20px rgba(25, 118, 210, 0.6)",
                },
              }}
            >
              {saving ? "Adding..." : "Add Task"}
            </Button>
          </Stack>
        </DialogActions>
      </Dialog>

      {/* Confirmation Dialog */}
      <Dialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        PaperProps={{
          sx: { borderRadius: 3, p: 1 }
        }}
      >
        <DialogTitle sx={{ fontWeight: 700, textAlign: 'center', pt: 3 }}>
          Confirm Add Task
        </DialogTitle>
        <DialogContent sx={{ textAlign: 'center', pb: 1 }}>
          <Box 
            sx={{ 
              width: 60, 
              height: 60, 
              borderRadius: '50%', 
              bgcolor: alpha(theme.palette.primary.main, 0.1),
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mx: 'auto',
              mb: 2
            }}
          >
            <CheckCircleOutlineIcon sx={{ fontSize: 30, color: 'primary.main' }} />
          </Box>
          <Typography color="text.secondary">
            Are you sure you want to add this onboarding task?
          </Typography>
        </DialogContent>
        <DialogActions sx={{ justifyContent: 'center', pb: 3, gap: 1 }}>
          <Button 
            onClick={() => setConfirmOpen(false)} 
            sx={{ borderRadius: 2, color: 'text.secondary' }}
          >
            Cancel
          </Button>
          <Button 
            onClick={confirmSubmit} 
            variant="contained" 
            sx={{ borderRadius: 2, px: 3 }}
          >
            Confirm
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar */}
      <Snackbar
        open={snack.open}
        autoHideDuration={4000}
        onClose={closeSnack}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <MuiAlert
          onClose={closeSnack}
          severity={snack.severity}
          variant="filled"
          sx={{ width: "100%", borderRadius: 2, boxShadow: 6, fontWeight: 600 }}
        >
          {snack.message}
        </MuiAlert>
      </Snackbar>
    </>
  );
};

export default AddOnboardingTaskDialog;