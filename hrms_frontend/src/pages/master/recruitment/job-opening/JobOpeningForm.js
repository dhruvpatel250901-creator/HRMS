import React, { useState, useEffect } from "react";
import {
  Box,
  Button,
  Stack,
  TextField,
  Typography,
  Snackbar,
  Alert as MuiAlert,
  Paper,
  Dialog,
  DialogContent,
  DialogActions,
  useTheme,
  alpha,
  IconButton,
  InputAdornment,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";
import WorkIcon from "@mui/icons-material/Work";
import BusinessIcon from "@mui/icons-material/Business";
import PeopleIcon from "@mui/icons-material/People";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import EmojiObjectsOutlinedIcon from '@mui/icons-material/EmojiObjectsOutlined';

import { createJobOpening } from "../../../../api/jobOpeningApi";

const JobOpeningForm = ({ onSuccess, onCancel }) => {
  const theme = useTheme();

  const [form, setForm] = useState({
    title: "",
    department: "",
    vacancies: "",
  });
  const [saving, setSaving] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [errors, setErrors] = useState({});

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const showSnack = (msg, sev = "success") =>
    setSnackbar({ open: true, message: msg, severity: sev });

  const closeSnack = () => setSnackbar((p) => ({ ...p, open: false }));

  useEffect(() => {
    if (onSuccess) {
      setForm({
        title: "",
        department: "",
        vacancies: "",
      });
      setErrors({});
    }
  }, [onSuccess]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    if (errors[name]) {
      setErrors((p) => ({ ...p, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!form.title.trim()) newErrors.title = "Job Title is required.";
    if (!form.department.trim()) newErrors.department = "Department is required.";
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
      await createJobOpening({
        title: form.title,
        department: form.department,
        vacancies: Number(form.vacancies || 0),
      });
      showSnack("Job opening created successfully");
      setTimeout(() => {
        onSuccess();
      }, 800);
    } catch (err) {
      showSnack(
        err?.response?.data?.message || "Failed to create job opening",
        "error"
      );
    } finally {
      setSaving(false);
      setConfirmOpen(false);
    }
  };

  return (
    <>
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
            onClick={onCancel}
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
            <AddIcon fontSize="large" />
          </Box>
          <Box>
            <Typography variant="h5" fontWeight={800}>
              Add Job Opening
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9, mt: 0.5 }}>
              Fill in the details to create a new job opening
            </Typography>
          </Box>
        </Stack>
      </Box>

      <Box p={3}>
        <Stack spacing={3}>
          {/* Job Details Card */}
          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 2,
              border: `1px solid ${theme.palette.divider}`,
            }}
          >
            <Stack direction="row" spacing={1} alignItems="center" mb={3}>
              <WorkIcon color="primary" />
              <Typography variant="h6" fontWeight={700}>
                Job Details
              </Typography>
            </Stack>

            <Stack spacing={2.5}>
              <TextField
                label="Job Title"
                name="title"
                value={form.title}
                onChange={handleChange}
                fullWidth
                error={!!errors.title}
                helperText={errors.title}
                variant="outlined"
                placeholder="e.g. Software Engineer"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <WorkIcon color="primary" fontSize="small" />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 2,
                    "&:hover fieldset": { borderColor: theme.palette.primary.main },
                    "&.Mui-focused fieldset": { borderColor: theme.palette.primary.main },
                  },
                }}
              />

              <TextField
                label="Department"
                name="department"
                value={form.department}
                onChange={handleChange}
                fullWidth
                error={!!errors.department}
                helperText={errors.department}
                variant="outlined"
                placeholder="e.g. Engineering"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <BusinessIcon color="primary" fontSize="small" />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 2,
                    "&:hover fieldset": { borderColor: theme.palette.primary.main },
                    "&.Mui-focused fieldset": { borderColor: theme.palette.primary.main },
                  },
                }}
              />

              <TextField
                label="Vacancies"
                type="number"
                name="vacancies"
                value={form.vacancies}
                onChange={handleChange}
                fullWidth
                variant="outlined"
                placeholder="e.g. 5"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PeopleIcon color="primary" fontSize="small" />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 2,
                    "&:hover fieldset": { borderColor: theme.palette.primary.main },
                    "&.Mui-focused fieldset": { borderColor: theme.palette.primary.main },
                  },
                }}
              />
            </Stack>
          </Paper>

          {/* Info Card */}
          <Paper
            elevation={0}
            sx={{
              p: 2.5,
              borderRadius: 2,
              bgcolor: alpha(theme.palette.info.main, 0.05),
              border: `1px dashed ${theme.palette.info.main}`,
            }}
          >
            <Typography variant="body2" color="info.main" fontWeight={500}>
              <EmojiObjectsOutlinedIcon sx={{ fontSize: 17, verticalAlign: "large", mt: 0.89 }} />
              Tip: Make sure to provide accurate department and vacancy details to attract the right candidates.
            </Typography>
          </Paper>

          <Stack direction="row" justifyContent="flex-end" spacing={2}>
            <Button
              variant="outlined"
              onClick={onCancel}
              disabled={saving}
              sx={{
                borderRadius: 2,
                px: 3,
                color: "text.secondary",
                borderColor: theme.palette.divider,
              }}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              onClick={handleSubmit}
              disabled={saving}
              startIcon={<AddIcon />}
              sx={{
                borderRadius: 2,
                px: 4,
                boxShadow: "0 4px 14px rgba(25, 118, 210, 0.3)",
                "&:hover": {
                  boxShadow: "0 6px 20px rgba(25, 118, 210, 0.4)",
                },
              }}
            >
              {saving ? "Creating..." : "Create Job Opening"}
            </Button>
          </Stack>
        </Stack>
      </Box>

      <Dialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        maxWidth="xs"
        fullWidth
        PaperProps={{ sx: { borderRadius: 3 } }}
      >
        <Box
          sx={{
            background: `linear-gradient(135deg, ${theme.palette.warning.main} 0%, ${theme.palette.warning.dark} 100%)`,
            p: 3,
            color: "white",
          }}
        >
          <Stack direction="row" spacing={2} alignItems="center">
            <WarningAmberIcon fontSize="large" />
            <Typography variant="h6" fontWeight={800}>
              Confirm Create Job Opening
            </Typography>
          </Stack>
        </Box>
        <DialogContent sx={{ py: 3 }}>
          <Typography>
            Are you sure you want to create this job opening?
          </Typography>
          <Paper
            elevation={0}
            sx={{
              mt: 2,
              p: 2,
              borderRadius: 2,
              bgcolor: alpha(theme.palette.primary.main, 0.05),
            }}
          >
            <Stack spacing={1}>
              <Stack direction="row" justifyContent="space-between">
                <Typography variant="body2" color="text.secondary">
                  Job Title:
                </Typography>
                <Typography variant="body2" fontWeight={600}>
                  {form.title}
                </Typography>
              </Stack>
              <Stack direction="row" justifyContent="space-between">
                <Typography variant="body2" color="text.secondary">
                  Department:
                </Typography>
                <Typography variant="body2" fontWeight={600}>
                  {form.department}
                </Typography>
              </Stack>
              <Stack direction="row" justifyContent="space-between">
                <Typography variant="body2" color="text.secondary">
                  Vacancies:
                </Typography>
                <Typography variant="body2" fontWeight={600}>
                  {form.vacancies || 0}
                </Typography>
              </Stack>
            </Stack>
          </Paper>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button
            onClick={() => setConfirmOpen(false)}
            variant="outlined"
            sx={{ borderRadius: 2 }}
          >
            Cancel
          </Button>
          <Button
            onClick={confirmSubmit}
            variant="contained"
            color="warning"
            sx={{ borderRadius: 2 }}
          >
            Confirm
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={closeSnack}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <MuiAlert
          onClose={closeSnack}
          severity={snackbar.severity}
          variant="filled"
          sx={{
            width: "100%",
            borderRadius: 2,
            boxShadow: 6,
            fontWeight: 600,
          }}
        >
          {snackbar.message}
        </MuiAlert>
      </Snackbar>
    </>
  );
};

export default JobOpeningForm;