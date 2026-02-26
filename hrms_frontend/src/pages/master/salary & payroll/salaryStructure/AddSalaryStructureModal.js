import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Typography,
  Stack,
  Grid,
  Paper,
  Snackbar,
  Alert as MuiAlert,
  useTheme,
  alpha,
  IconButton,
  InputAdornment,
  Box,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";
import PersonIcon from "@mui/icons-material/Person";
import CurrencyRupeeIcon from '@mui/icons-material/CurrencyRupee';
import HomeWorkIcon from "@mui/icons-material/HomeWork";
import SavingsIcon from "@mui/icons-material/Savings";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";

import { createSalaryStructure } from "../../../../api/salaryStructureApi";

const AddSalaryStructureModal = ({ open, onClose, employee, onSuccess }) => {
  const theme = useTheme();

  const [form, setForm] = useState({
    basicSalary: "",
    hra: "",
    allowances: "",
    deductions: "",
    effectiveFrom: "",
  });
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
      setForm({
        basicSalary: "",
        hra: "",
        allowances: "",
        deductions: "",
        effectiveFrom: "",
      });
      setErrors({});
    }
  }, [open]);

  const handleChange = (field) => (e) => {
    setForm({ ...form, [field]: e.target.value });
    if (errors[field]) {
      setErrors((p) => ({ ...p, [field]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!form.basicSalary.trim()) newErrors.basicSalary = "Basic Salary is required.";
    if (!form.effectiveFrom) newErrors.effectiveFrom = "Effective From date is required.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (!validateForm()) return;
    setConfirmOpen(true);
  };

  const confirmSave = async () => {
    const payload = {
      employeeId: employee.id,
      basicSalary: Number(form.basicSalary),
      hra: Number(form.hra || 0),
      allowances: Number(form.allowances || 0),
      deductions: Number(form.deductions || 0),
      effectiveFrom: form.effectiveFrom,
    };

    try {
      setLoading(true);
      await createSalaryStructure(payload);
      showSnack("Salary structure added successfully");
      onSuccess?.();
      onClose();
    } catch (err) {
      showSnack(
        err?.response?.data?.message || "Failed to add salary structure",
        "error"
      );
    } finally {
      setLoading(false);
      setConfirmOpen(false);
    }
  };

  // Calculate totals
  const grossSalary = 
    Number(form.basicSalary || 0) + 
    Number(form.hra || 0) + 
    Number(form.allowances || 0);
  const netSalary = grossSalary - Number(form.deductions || 0);

  return (
    <>
      <Dialog
        open={open}
        onClose={onClose}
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
              onClick={onClose}
              sx={{ color: "rgba(255,255,255,0.8)" }}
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
                Add Salary Structure
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9, mt: 0.5 }}>
                Create a new salary structure for employee
              </Typography>
            </Box>
          </Stack>
        </Box>

        <DialogContent sx={{ p: 3 }}>
          <Stack spacing={3}>
            {/* Employee Details Card */}
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: 2,
                border: `1px solid ${theme.palette.divider}`,
              }}
            >
              <Stack direction="row" spacing={1} alignItems="center" mb={2}>
                <PersonIcon color="primary" />
                <Typography variant="h6" fontWeight={700}>
                  Employee Details
                </Typography>
              </Stack>
              <TextField
                label="Employee"
                value={employee?.fullName || ""}
                fullWidth
                disabled
                variant="filled"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonIcon color="action" />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  "& .MuiFilledInput-root": {
                    borderRadius: 2,
                    bgcolor: alpha(theme.palette.grey[500], 0.05),
                  },
                }}
              />
            </Paper>

            {/* Salary Breakdown Card */}
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: 2,
                border: `1px solid ${theme.palette.divider}`,
              }}
            >
              <Stack direction="row" spacing={1} alignItems="center" mb={3}>
                <CurrencyRupeeIcon color="primary" />
                <Typography variant="h6" fontWeight={700}>
                  Salary Breakdown
                </Typography>
              </Stack>

              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label="Basic Salary"
                    type="number"
                    fullWidth
                    value={form.basicSalary}
                    onChange={handleChange("basicSalary")}
                    error={!!errors.basicSalary}
                    helperText={errors.basicSalary || "Required"}
                    variant="outlined"
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <CurrencyRupeeIcon color="success" fontSize="small" />
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: 2,
                      },
                    }}
                    placeholder="e.g. 50000"
                  />
                </Grid>

                <Grid item xs={12} sm={6}>
                  <TextField
                    label="HRA"
                    type="number"
                    fullWidth
                    value={form.hra}
                    onChange={handleChange("hra")}
                    variant="outlined"
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <HomeWorkIcon color="info" fontSize="small" />
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: 2,
                      },
                    }}
                    placeholder="e.g. 10000"
                  />
                </Grid>

                <Grid item xs={12} sm={6}>
                  <TextField
                    label="Allowances"
                    type="number"
                    fullWidth
                    value={form.allowances}
                    onChange={handleChange("allowances")}
                    variant="outlined"
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <SavingsIcon color="warning" fontSize="small" />
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: 2,
                      },
                    }}
                    placeholder="e.g. 5000"
                  />
                </Grid>

                <Grid item xs={12} sm={6}>
                  <TextField
                    label="Deductions"
                    type="number"
                    fullWidth
                    value={form.deductions}
                    onChange={handleChange("deductions")}
                    variant="outlined"
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <CurrencyRupeeIcon color="error" fontSize="small" />
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: 2,
                      },
                    }}
                    placeholder="e.g. 2000"
                  />
                </Grid>
              </Grid>

              {/* Live Preview */}
              {(form.basicSalary || form.hra || form.allowances || form.deductions) && (
                <Box
                  sx={{
                    mt: 3,
                    p: 2,
                    borderRadius: 2,
                    bgcolor: alpha(theme.palette.primary.main, 0.05),
                    border: `1px dashed ${theme.palette.primary.main}`,
                  }}
                >
                  <Typography variant="body2" fontWeight={600} color="primary.main" gutterBottom>
                    💰 Live Preview
                  </Typography>
                  <Stack direction="row" spacing={3}>
                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        Gross Salary
                      </Typography>
                      <Typography variant="body1" fontWeight={700} color="success.main">
                        ₹ {grossSalary.toLocaleString()}
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        Net Salary
                      </Typography>
                      <Typography variant="body1" fontWeight={700} color="primary.main">
                        ₹ {netSalary.toLocaleString()}
                      </Typography>
                    </Box>
                  </Stack>
                </Box>
              )}
            </Paper>

            {/* Effective Date Card */}
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: 2,
                border: `1px solid ${theme.palette.divider}`,
              }}
            >
              <Stack direction="row" spacing={1} alignItems="center" mb={2}>
                <CalendarTodayIcon color="primary" />
                <Typography variant="h6" fontWeight={700}>
                  Effective Date
                </Typography>
              </Stack>
              <TextField
                label="Effective From"
                type="date"
                InputLabelProps={{ shrink: true }}
                fullWidth
                value={form.effectiveFrom}
                onChange={handleChange("effectiveFrom")}
                error={!!errors.effectiveFrom}
                helperText={errors.effectiveFrom}
                variant="outlined"
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 2,
                  },
                }}
              />
            </Paper>
          </Stack>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button
            onClick={onClose}
            variant="outlined"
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
            onClick={handleSave}
            disabled={loading}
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
            Add Salary Structure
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
              Confirm Add Salary Structure
            </Typography>
          </Stack>
        </Box>
        <DialogContent sx={{ py: 3 }}>
          <Typography>
            Are you sure you want to add this salary structure for <b>{employee?.fullName}</b>?
          </Typography>
          <Box
            sx={{
              mt: 2,
              p: 2,
              borderRadius: 2,
              bgcolor: alpha(theme.palette.primary.main, 0.05),
            }}
          >
            <Stack direction="row" justifyContent="space-between">
              <Typography variant="body2" color="text.secondary">
                Net Salary:
              </Typography>
              <Typography variant="body1" fontWeight={700}>
                ₹ {netSalary.toLocaleString()}
              </Typography>
            </Stack>
          </Box>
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
            onClick={confirmSave}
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

export default AddSalaryStructureModal;