import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
  Stack,
  Grid,
  Avatar,
  Typography,
  InputAdornment,
  Box,
  CircularProgress,
} from "@mui/material";
import {
  Person,
  CalendarMonth,
  Send,
  Close,
  RateReview,
} from "@mui/icons-material";

import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';

import AppSnackBar from "../../../../components/common/AppSnackBar";
import { generateReview } from "../../../../api/performanceReviewApi";
import { getEmployees } from "../../../../api/employeeApi";

const MONTHS = [
  { label: "January", value: 1 },
  { label: "February", value: 2 },
  { label: "March", value: 3 },
  { label: "April", value: 4 },
  { label: "May", value: 5 },
  { label: "June", value: 6 },
  { label: "July", value: 7 },
  { label: "August", value: 8 },
  { label: "September", value: 9 },
  { label: "October", value: 10 },
  { label: "November", value: 11 },
  { label: "December", value: 12 },
];

export default function GenerateReviewDialog({ open, onClose, onSuccess }) {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isFetchingEmp, setIsFetchingEmp] = useState(false);

  const [form, setForm] = useState({
    employeeId: "",
    year: new Date().getFullYear(),
    month: new Date().getMonth() + 1,
  });

  const [confirmOpen, setConfirmOpen] = useState(false);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  useEffect(() => {
    if (open) {
      setIsFetchingEmp(true);
      getEmployees()
        .then((res) => setEmployees(res.data || []))
        .catch((err) => console.error(err))
        .finally(() => setIsFetchingEmp(false));
    }
  }, [open]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "year" || name === "month" ? Number(value) : value,
    }));
  };

  const handleConfirmGenerate = async () => {
    try {
      setLoading(true);

      const payload = {
        employeeId: form.employeeId,
        year: Number(form.year),
        month: Number(form.month),
      };

      await generateReview(payload);

      setSnackbar({
        open: true,
        message: "Review generated successfully!",
        severity: "success",
      });

      onSuccess?.();
      setConfirmOpen(false);
      onClose();
    } catch (err) {
      setSnackbar({
        open: true,
        message: err?.response?.data?.message || "Failed to generate review",
        severity: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = () => {
    setConfirmOpen(true);
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={onClose}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: { borderRadius: 3, overflow: "hidden" },
        }}
      >
        <Box
          sx={{
            bgcolor: "primary.main",
            p: 3,
            color: "white",
            display: "flex",
            alignItems: "center",
            gap: 2,
          }}
        >
          <Avatar sx={{ bgcolor: "rgba(255,255,255,0.2)" }}>
            <RateReview />
          </Avatar>
          <Box>
            <Typography variant="h6" fontWeight="bold">
              Generate Review
            </Typography>
            <Typography variant="caption" sx={{ opacity: 0.8 }}>
              Create a new performance evaluation
            </Typography>
          </Box>
        </Box>

        <DialogContent sx={{ p: 3, mt: 1 }}>
          <Stack spacing={3}>
            <TextField
              select
              label="Select Employee"
              name="employeeId"
              value={form.employeeId}
              onChange={handleChange}
              fullWidth
              disabled={isFetchingEmp}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Person color="action" />
                  </InputAdornment>
                ),
              }}
            >
              {isFetchingEmp ? (
                <MenuItem disabled>Loading employees...</MenuItem>
              ) : (
                employees.map((e) => (
                  <MenuItem key={e.id} value={e.id}>
                    {e.fullName || e.employeeName}
                  </MenuItem>
                ))
              )}
            </TextField>

            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Year"
                  name="year"
                  type="number"
                  value={form.year}
                  onChange={handleChange}
                  fullWidth
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <CalendarMonth color="action" />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  select
                  label="Month"
                  name="month"
                  value={form.month}
                  onChange={handleChange}
                  fullWidth
                  SelectProps={{ native: true }}
                >
                  {MONTHS.map((m) => (
                    <option key={m.value} value={m.value}>
                      {m.label}
                    </option>
                  ))}
                </TextField>
              </Grid>
            </Grid>
          </Stack>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 3, gap: 1 }}>
          <Button
            onClick={onClose}
            variant="outlined"
            color="inherit"
            startIcon={<Close />}
            sx={{ borderRadius: 2 }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleSubmit}
            disabled={loading || !form.employeeId}
            startIcon={
              loading ? (
                <CircularProgress size={20} color="inherit" />
              ) : (
                <Send />
              )
            }
            sx={{
              borderRadius: 2,
              px: 4,
              boxShadow: 2,
              textTransform: "none",
              fontWeight: "bold",
            }}
          >
            Generate Review
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        maxWidth="xs"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 4,
            boxShadow: "0 24px 48px -12px rgba(0, 0, 0, 0.18)", // Deep, modern shadow
            overflow: "hidden",
          },
        }}
      >
        <DialogContent
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            pt: 6,
            pb: 2,
            px: 4,
          }}
        >
          {/* Visual Icon with colored background */}
          <Box
            sx={{
              width: 72,
              height: 72,
              borderRadius: "50%",
              backgroundColor: "primary.light",
              color: "primary.main",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mb: 3,
              boxShadow: "0 8px 24px rgba(25, 118, 210, 0.25)",
            }}
          >
            <AutoAwesomeIcon sx={{ fontSize: 40 }} />
          </Box>

          <Typography variant="h5" fontWeight={700} gutterBottom>
            Confirm Generation
          </Typography>

          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ maxWidth: 320, lineHeight: 1.6 }}
          >
            Are you sure you want to generate a performance review for this
            employee?
          </Typography>
        </DialogContent>

        <DialogActions
          sx={{
            justifyContent: "center",
            pb: 4,
            px: 4,
            gap: 2,
          }}
        >
          <Button
            onClick={() => setConfirmOpen(false)}
            color="inherit"
            sx={{
              px: 4,
              py: 1.2,
              borderRadius: 2,
              color: "text.secondary",
              fontWeight: 600,
              "&:hover": {
                backgroundColor: "action.hover",
                color: "text.primary",
              },
            }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleConfirmGenerate}
            disabled={loading}
            sx={{
              px: 4,
              py: 1.2,
              borderRadius: 2,
              fontSize: "1rem",
              fontWeight: 600,
              boxShadow: "0 4px 14px 0 rgba(25, 118, 210, 0.39)",
              textTransform: "none",
              minWidth: 120, // Ensures button doesn't shrink
            }}
          >
            {loading ? (
              <CircularProgress size={24} color="inherit" />
            ) : (
              "Confirm"
            )}
          </Button>
        </DialogActions>
      </Dialog>

      <AppSnackBar
        open={snackbar.open}
        message={snackbar.message}
        severity={snackbar.severity}
        onClose={() =>
          setSnackbar((prev) => ({
            ...prev,
            open: false,
          }))
        }
      />
    </>
  );
}
