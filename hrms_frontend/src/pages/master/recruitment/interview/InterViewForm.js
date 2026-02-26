import { useState, useEffect } from "react";
import {
  Box,
  Button,
  MenuItem,
  Stack,
  TextField,
  Typography,
  Divider,
  Paper,
  Snackbar,
  Alert as MuiAlert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import EventIcon from "@mui/icons-material/Event";

import { scheduleInterview } from "../../../../api/interviewApi";

const InterviewForm = ({ candidateId, onCancel, onSuccess }) => {
  const [form, setForm] = useState({
    interviewDate: "",
    interviewMode: "Online",
    remarks: "",
  });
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
    if (onSuccess) {
      setForm({
        interviewDate: "",
        interviewMode: "Online",
        remarks: "",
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
    if (!form.interviewDate) newErrors.interviewDate = "Interview Date & Time is required.";
    if (!form.interviewMode) newErrors.interviewMode = "Interview Mode is required.";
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
      await scheduleInterview({
        candidateId,
        interviewDate: form.interviewDate,
        interviewMode: form.interviewMode,
        remarks: form.remarks,
      });
      showSnack("Interview scheduled successfully");
      onSuccess();
    } catch (err) {
      showSnack(
        err?.response?.data?.message || "Failed to schedule interview",
        "error"
      );
    } finally {
      setSaving(false);
      setConfirmOpen(false);
    }
  };

  return (
    <>
      <Box p={3}>
        <Stack direction="row" spacing={1} alignItems="center" mb={1}>
          <EventIcon color="primary" />
          <Typography variant="h6" fontWeight={900}>
            Schedule Interview
          </Typography>
        </Stack>
        <Typography variant="body2" color="text.secondary">
          Fill interview details carefully.
        </Typography>

        <Divider sx={{ my: 3 }} />

        <Stack spacing={3}>
          <Paper sx={{ p: 3, borderRadius: 3, boxShadow: 2 }}>
            <Typography variant="h6" fontWeight={900} sx={{ mb: 2 }}>
              Interview Details
            </Typography>
            <Stack spacing={3}>
              <TextField
                label="Interview Date & Time"
                type="datetime-local"
                name="interviewDate"
                InputLabelProps={{ shrink: true }}
                value={form.interviewDate}
                onChange={handleChange}
                fullWidth
                error={!!errors.interviewDate}
                helperText={errors.interviewDate}
              />

              <TextField
                select
                label="Interview Mode"
                name="interviewMode"
                value={form.interviewMode}
                onChange={handleChange}
                fullWidth
                error={!!errors.interviewMode}
                helperText={errors.interviewMode}
              >
                <MenuItem value="Online">Online</MenuItem>
                <MenuItem value="Offline">Offline</MenuItem>
              </TextField>

              <TextField
                label="Remarks / Round Details"
                name="remarks"
                multiline
                rows={3}
                placeholder="e.g. Technical Round 1"
                value={form.remarks}
                onChange={handleChange}
                fullWidth
              />
            </Stack>
          </Paper>

          <Stack direction="row" justifyContent="flex-end" spacing={2}>
            <Button variant="outlined" onClick={onCancel} sx={{ borderRadius: 3 }}>
              Cancel
            </Button>
            <Button
              variant="contained"
              onClick={handleSubmit}
              disabled={saving}
              sx={{ borderRadius: 3 }}
            >
              {saving ? "Scheduling..." : "Schedule Interview"}
            </Button>
          </Stack>
        </Stack>
      </Box>

      <Dialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle sx={{ fontWeight: 900 }}>Confirm Schedule Interview</DialogTitle>
        <DialogContent>
          <Typography>Are you sure you want to schedule this interview?</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmOpen(false)}>Cancel</Button>
          <Button onClick={confirmSubmit} variant="contained">Confirm</Button>
        </DialogActions>
      </Dialog>
      <Snackbar
        open={snack.open}
        autoHideDuration={4000}
        onClose={closeSnack}
      >
        <MuiAlert
          onClose={closeSnack}
          severity={snack.severity}
          sx={{ width: "100%" }}
        >
          {snack.message}
        </MuiAlert>
      </Snackbar>
    </>
  );
};

export default InterviewForm;