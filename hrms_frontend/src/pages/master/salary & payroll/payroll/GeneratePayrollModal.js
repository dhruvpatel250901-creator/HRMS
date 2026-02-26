import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Typography,
  Box,
  Stack,
  MenuItem,
  CircularProgress,
  Chip,
  Paper,
  Snackbar,
  Alert as MuiAlert,
  useTheme,
  alpha,
  IconButton,
  InputAdornment,
} from "@mui/material";

import PaymentsIcon from "@mui/icons-material/Payments";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import CloseIcon from "@mui/icons-material/Close";
import GroupIcon from "@mui/icons-material/Group";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";

import { generatePayroll } from "../../../../api/payrollApi";

const months = [
  { value: 1, label: "January" },
  { value: 2, label: "February" },
  { value: 3, label: "March" },
  { value: 4, label: "April" },
  { value: 5, label: "May" },
  { value: 6, label: "June" },
  { value: 7, label: "July" },
  { value: 8, label: "August" },
  { value: 9, label: "September" },
  { value: 10, label: "October" },
  { value: 11, label: "November" },
  { value: 12, label: "December" },
];

const GeneratePayrollModal = ({ open, onClose }) => {
  const theme = useTheme();
  const currentYear = new Date().getFullYear();

  const [year, setYear] = useState(currentYear);
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [loading, setLoading] = useState(false);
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
      setYear(currentYear);
      setMonth(new Date().getMonth() + 1);
      setErrors({});
    }
  }, [open, currentYear]);

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    if (field === "year") setYear(value);
    if (field === "month") setMonth(value);
    if (errors[field]) {
      setErrors((p) => ({ ...p, [field]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!year) newErrors.year = "Year is required.";
    if (!month) newErrors.month = "Month is required.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleGenerate = () => {
    if (!validateForm()) return;
    setConfirmOpen(true);
  };

  const confirmGenerate = async () => {
    setLoading(true);
    try {
      await generatePayroll({ year, month });
      showSnack("Payroll generated successfully");
      onClose(true);
    } catch (err) {
      showSnack(
        err.response?.data?.message || "Failed to generate payroll",
        "error"
      );
    } finally {
      setLoading(false);
      setConfirmOpen(false);
    }
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={() => onClose(false)}
        fullWidth
        maxWidth="sm"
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
              onClick={() => onClose(false)}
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
              <PaymentsIcon fontSize="large" />
            </Box>
            <Box>
              <Typography variant="h5" fontWeight={800}>
                Generate Payroll
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9, mt: 0.5 }}>
                Monthly payroll generation for all employees
              </Typography>
            </Box>
          </Stack>
        </Box>

        <DialogContent sx={{ p: 3 }}>
          <Stack spacing={3}>
            {/* Employee Selection Card */}
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: 2,
                border: `1px solid ${theme.palette.divider}`,
              }}
            >
              <Stack direction="row" spacing={1} alignItems="center" mb={2}>
                <GroupIcon color="primary" />
                <Typography variant="h6" fontWeight={700}>
                  Employee Selection
                </Typography>
              </Stack>
              <TextField
                label="Employee"
                value="All Employees"
                disabled
                fullWidth
                variant="filled"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <GroupIcon color="action" />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  "& .MuiFilledInput-root": {
                    borderRadius: 2,
                    bgcolor: alpha(theme.palette.grey[500], 0.05),
                  },
                }}
                helperText="Payroll will be generated for all active employees."
              />
            </Paper>

            {/* Payroll Period Card */}
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: 2,
                border: `1px solid ${theme.palette.divider}`,
              }}
            >
              <Stack direction="row" spacing={1} alignItems="center" mb={2}>
                <CalendarMonthIcon color="primary" />
                <Typography variant="h6" fontWeight={700}>
                  Payroll Period
                </Typography>
              </Stack>

              <Stack direction="row" spacing={2}>
                <TextField
                  select
                  label="Year"
                  value={year}
                  onChange={handleChange("year")}
                  fullWidth
                  error={!!errors.year}
                  helperText={errors.year}
                  variant="outlined"
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 2,
                    },
                  }}
                >
                  {[...Array(6)].map((_, i) => {
                    const y = currentYear - 4 + i;
                    return (
                      <MenuItem key={y} value={y}>
                        {y}
                      </MenuItem>
                    );
                  })}
                </TextField>

                <TextField
                  select
                  label="Month"
                  value={month}
                  onChange={handleChange("month")}
                  fullWidth
                  error={!!errors.month}
                  helperText={errors.month}
                  variant="outlined"
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 2,
                    },
                  }}
                >
                  {months.map((m) => (
                    <MenuItem key={m.value} value={m.value}>
                      {m.label}
                    </MenuItem>
                  ))}
                </TextField>
              </Stack>
            </Paper>

            {/* Info Card */}
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: 2,
                bgcolor: alpha(theme.palette.info.main, 0.05),
                border: `1px dashed ${theme.palette.info.main}`,
              }}
            >
              <Typography fontWeight={700} variant="body2" sx={{ mb: 2 }}>
                Payroll will include:
              </Typography>
              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                <Chip 
                  icon={<CheckCircleIcon />} 
                  size="small" 
                  label="Active Salary Structure" 
                  sx={{ fontWeight: 600, bgcolor: 'white' }} 
                />
                <Chip 
                  icon={<CheckCircleIcon />} 
                  size="small" 
                  label="Attendance & Leaves" 
                  sx={{ fontWeight: 600, bgcolor: 'white' }} 
                />
                <Chip 
                  icon={<CheckCircleIcon />} 
                  size="small" 
                  label="Overtime" 
                  sx={{ fontWeight: 600, bgcolor: 'white' }} 
                />
              </Stack>
            </Paper>
          </Stack>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button
            variant="outlined"
            onClick={() => onClose(false)}
            disabled={loading}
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
            size="large"
            onClick={handleGenerate}
            disabled={loading}
            startIcon={loading ? <CircularProgress size={18} color="inherit" /> : <PaymentsIcon />}
            sx={{
              borderRadius: 2,
              px: 4,
              boxShadow: "0 4px 14px rgba(25, 118, 210, 0.3)",
              "&:hover": {
                boxShadow: "0 6px 20px rgba(25, 118, 210, 0.4)",
              },
            }}
          >
            {loading ? "Generating..." : "Generate Payroll"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Confirmation Dialog */}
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
              Confirm Generate Payroll
            </Typography>
          </Stack>
        </Box>
        <DialogContent sx={{ py: 3 }}>
          <Typography>
            Are you sure you want to generate payroll for <b>{months.find((m) => m.value === month)?.label} {year}</b> for all employees?
          </Typography>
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
            onClick={confirmGenerate}
            variant="contained"
            color="warning"
            sx={{ borderRadius: 2 }}
          >
            Generate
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
          sx={{
            width: "100%",
            borderRadius: 2,
            boxShadow: 6,
            fontWeight: 600,
          }}
        >
          {snack.message}
        </MuiAlert>
      </Snackbar>
    </>
  );
};

export default GeneratePayrollModal;