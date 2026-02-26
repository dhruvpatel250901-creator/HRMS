import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  Chip,
  Grid,
  CircularProgress,
  Paper,
  Stack,
  useTheme,
  alpha,
  IconButton,
  Divider,
} from "@mui/material";

import HistoryIcon from "@mui/icons-material/History";
import CloseIcon from "@mui/icons-material/Close";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import CurrencyRupeeIcon from '@mui/icons-material/CurrencyRupee';
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";

import { getSalaryHistoryByEmployee } from "../../../../api/salaryStructureApi";

const SalaryHistoryModal = ({ open, onClose, employee }) => {
  const theme = useTheme();
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open || !employee?.id) return;

    setLoading(true);
    setHistory([]);

    getSalaryHistoryByEmployee(employee.id)
      .then((res) => {
        setHistory(Array.isArray(res.data) ? res.data : []);
      })
      .catch(() => {
        setHistory([]);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [open, employee?.id]);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="md"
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
            <HistoryIcon fontSize="large" />
          </Box>
          <Box>
            <Typography variant="h5" fontWeight={800}>
              Salary History
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9, mt: 0.5 }}>
              {employee?.fullName}
            </Typography>
          </Box>
        </Stack>
      </Box>

      <DialogContent sx={{ p: 3 }}>
        {loading ? (
          <Box display="flex" justifyContent="center" alignItems="center" py={6}>
            <CircularProgress size={28} />
          </Box>
        ) : history.length === 0 ? (
          <Paper
            sx={{
              p: 6,
              borderRadius: 3,
              textAlign: "center",
              bgcolor: alpha(theme.palette.grey[500], 0.05),
              border: `1px dashed ${theme.palette.divider}`,
            }}
          >
            <Box
              sx={{
                width: 80,
                height: 80,
                borderRadius: "50%",
                bgcolor: alpha(theme.palette.primary.main, 0.1),
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mx: "auto",
                mb: 2,
              }}
            >
              <HistoryIcon sx={{ fontSize: 40, color: "primary.main" }} />
            </Box>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              No Salary History
            </Typography>
            <Typography variant="body2" color="text.secondary">
              No salary history records found for this employee.
            </Typography>
          </Paper>
        ) : (
          <Stack spacing={3}>
            {history.map((s, index) => {
              const netSalary =
                (s.basicSalary || 0) +
                (s.hra || 0) +
                (s.allowances || 0) -
                (s.deductions || 0);

              const isActive = !s.effectiveTo;

              return (
                <Paper
                  key={s.id}
                  elevation={0}
                  sx={{
                    borderRadius: 3,
                    border: `1px solid ${theme.palette.divider}`,
                    overflow: "hidden",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      boxShadow: theme.shadows[2],
                    },
                  }}
                >
                  {/* Card Header */}
                  <Box
                    sx={{
                      px: 3,
                      py: 2,
                      bgcolor: isActive
                        ? alpha(theme.palette.success.main, 0.1)
                        : alpha(theme.palette.grey[500], 0.05),
                      borderBottom: `1px solid ${theme.palette.divider}`,
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Stack direction="row" spacing={1.5} alignItems="center">
                      <CalendarTodayIcon sx={{ color: "primary.main" }} />
                      <Typography variant="h6" fontWeight={700}>
                        Effective From: {new Date(s.effectiveFrom).toLocaleDateString()}
                      </Typography>
                      {s.effectiveTo && (
                        <Typography variant="body2" color="text.secondary">
                          - {new Date(s.effectiveTo).toLocaleDateString()}
                        </Typography>
                      )}
                    </Stack>
                    <Chip
                      icon={isActive ? <CheckCircleIcon /> : <CancelIcon />}
                      label={isActive ? "Active" : "Inactive"}
                      color={isActive ? "success" : "default"}
                      size="small"
                      variant={isActive ? "filled" : "outlined"}
                      sx={{ fontWeight: 600 }}
                    />
                  </Box>

                  {/* Card Content */}
                  <Box sx={{ p: 3 }}>
                    <Grid container spacing={2}>
                      {/* Earnings */}
                      <Grid item xs={12} md={6}>
                        <Paper
                          elevation={0}
                          sx={{
                            p: 2,
                            borderRadius: 2,
                            bgcolor: alpha(theme.palette.success.main, 0.05),
                            border: `1px solid ${alpha(theme.palette.success.main, 0.2)}`,
                          }}
                        >
                          <Stack direction="row" spacing={1} alignItems="center" mb={2}>
                            <CurrencyRupeeIcon color="success" />
                            <Typography variant="subtitle1" fontWeight={700} color="success.main">
                              Earnings
                            </Typography>
                          </Stack>
                          <Stack spacing={1.5}>
                            <Stack direction="row" justifyContent="space-between">
                              <Typography variant="body2" color="text.secondary">
                                Basic Salary
                              </Typography>
                              <Typography variant="body2" fontWeight={600}>
                                ₹ {s.basicSalary?.toLocaleString() ?? 0}
                              </Typography>
                            </Stack>
                            <Stack direction="row" justifyContent="space-between">
                              <Typography variant="body2" color="text.secondary">
                                HRA
                              </Typography>
                              <Typography variant="body2" fontWeight={600}>
                                ₹ {s.hra?.toLocaleString() ?? 0}
                              </Typography>
                            </Stack>
                            <Stack direction="row" justifyContent="space-between">
                              <Typography variant="body2" color="text.secondary">
                                Allowances
                              </Typography>
                              <Typography variant="body2" fontWeight={600}>
                                ₹ {s.allowances?.toLocaleString() ?? 0}
                              </Typography>
                            </Stack>
                          </Stack>
                        </Paper>
                      </Grid>

                      {/* Deductions */}
                      <Grid item xs={12} md={6}>
                        <Paper
                          elevation={0}
                          sx={{
                            p: 2,
                            borderRadius: 2,
                            bgcolor: alpha(theme.palette.error.main, 0.05),
                            border: `1px solid ${alpha(theme.palette.error.main, 0.2)}`,
                          }}
                        >
                          <Stack direction="row" spacing={1} alignItems="center" mb={2}>
                            <CurrencyRupeeIcon color="error" />
                            <Typography variant="subtitle1" fontWeight={700} color="error.main">
                              Deductions
                            </Typography>
                          </Stack>
                          <Stack spacing={1.5}>
                            <Stack direction="row" justifyContent="space-between">
                              <Typography variant="body2" color="text.secondary">
                                Deductions
                              </Typography>
                              <Typography variant="body2" fontWeight={600} color="error.main">
                                ₹ {s.deductions?.toLocaleString() ?? 0}
                              </Typography>
                            </Stack>
                          </Stack>
                        </Paper>
                      </Grid>
                    </Grid>

                    <Divider sx={{ my: 2 }} />

                    {/* Net Salary */}
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "flex-end",
                        alignItems: "center",
                        gap: 2,
                      }}
                    >
                      <Typography variant="subtitle1" fontWeight={700}>
                        Net Salary:
                      </Typography>
                      <Chip
                        icon={<CurrencyRupeeIcon />}
                        label={`₹ ${netSalary.toLocaleString()}`}
                        sx={{
                          bgcolor: alpha(theme.palette.primary.main, 0.1),
                          color: "primary.main",
                          fontWeight: 700,
                          fontSize: "1rem",
                          py: 2.5,
                        }}
                      />
                    </Box>
                  </Box>
                </Paper>
              );
            })}
          </Stack>
        )}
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
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default SalaryHistoryModal;