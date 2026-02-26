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
  Skeleton,
  Paper,
  Stack,
  useTheme,
  alpha,
  IconButton,
  Divider,
} from "@mui/material";

import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import CloseIcon from "@mui/icons-material/Close";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import CurrencyRupeeIcon from '@mui/icons-material/CurrencyRupee';
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";

import { getActiveSalaryByEmployee } from "../../../../api/salaryStructureApi";

const ViewSalaryStructureModal = ({ open, onClose, employee }) => {
  const theme = useTheme();
  const [salary, setSalary] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open || !employee?.id) return;

    setLoading(true);
    setSalary(null);

    getActiveSalaryByEmployee(employee.id)
      .then((res) => setSalary(res.data || null))
      .catch(() => setSalary(null))
      .finally(() => setLoading(false));
  }, [open, employee]);

  // Calculate totals
  const grossSalary = (salary?.basicSalary || 0) + (salary?.hra || 0) + (salary?.allowances || 0);
  const netSalary = grossSalary - (salary?.deductions || 0);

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
            <AccountBalanceWalletIcon fontSize="large" />
          </Box>
          <Box>
            <Typography variant="h5" fontWeight={800}>
              Active Salary Structure
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9, mt: 0.5 }}>
              {employee?.fullName}
            </Typography>
          </Box>
        </Stack>
      </Box>

      <DialogContent sx={{ p: 3 }}>
        {loading ? (
          <Skeleton
            variant="rectangular"
            height={300}
            sx={{ borderRadius: 3 }}
          />
        ) : !salary ? (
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
              <AccountBalanceWalletIcon sx={{ fontSize: 40, color: "primary.main" }} />
            </Box>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              No Active Salary Structure
            </Typography>
            <Typography variant="body2" color="text.secondary">
              This employee does not have an active salary structure.
            </Typography>
          </Paper>
        ) : (
          <Stack spacing={3}>
            {/* Salary Breakdown Card */}
            <Paper
              elevation={0}
              sx={{
                borderRadius: 3,
                border: `1px solid ${theme.palette.divider}`,
                overflow: "hidden",
              }}
            >
              {/* Earnings Section */}
              <Box sx={{ p: 3 }}>
                <Stack direction="row" spacing={1} alignItems="center" mb={3}>
                  <CurrencyRupeeIcon color="success" />
                  <Typography variant="h6" fontWeight={700}>
                    Earnings
                  </Typography>
                </Stack>

                <Grid container spacing={2}>
                  <Grid item xs={12} sm={4}>
                    <Paper
                      elevation={0}
                      sx={{
                        p: 2.5,
                        borderRadius: 2,
                        bgcolor: alpha(theme.palette.success.main, 0.05),
                        border: `1px solid ${alpha(theme.palette.success.main, 0.2)}`,
                        textAlign: "center",
                        transition: "all 0.2s ease",
                        "&:hover": {
                          transform: "translateY(-2px)",
                          boxShadow: theme.shadows[2],
                        },
                      }}
                    >
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        Basic Salary
                      </Typography>
                      <Typography variant="h5" fontWeight={700} color="success.main">
                        ₹ {(salary.basicSalary || 0).toLocaleString()}
                      </Typography>
                    </Paper>
                  </Grid>

                  <Grid item xs={12} sm={4}>
                    <Paper
                      elevation={0}
                      sx={{
                        p: 2.5,
                        borderRadius: 2,
                        bgcolor: alpha(theme.palette.info.main, 0.05),
                        border: `1px solid ${alpha(theme.palette.info.main, 0.2)}`,
                        textAlign: "center",
                        transition: "all 0.2s ease",
                        "&:hover": {
                          transform: "translateY(-2px)",
                          boxShadow: theme.shadows[2],
                        },
                      }}
                    >
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        HRA
                      </Typography>
                      <Typography variant="h5" fontWeight={700} color="info.main">
                        ₹ {(salary.hra || 0).toLocaleString()}
                      </Typography>
                    </Paper>
                  </Grid>

                  <Grid item xs={12} sm={4}>
                    <Paper
                      elevation={0}
                      sx={{
                        p: 2.5,
                        borderRadius: 2,
                        bgcolor: alpha(theme.palette.warning.main, 0.05),
                        border: `1px solid ${alpha(theme.palette.warning.main, 0.2)}`,
                        textAlign: "center",
                        transition: "all 0.2s ease",
                        "&:hover": {
                          transform: "translateY(-2px)",
                          boxShadow: theme.shadows[2],
                        },
                      }}
                    >
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        Allowances
                      </Typography>
                      <Typography variant="h5" fontWeight={700} color="warning.main">
                        ₹ {(salary.allowances || 0).toLocaleString()}
                      </Typography>
                    </Paper>
                  </Grid>
                </Grid>
              </Box>

              <Divider />

              {/* Deductions Section */}
              <Box sx={{ p: 3 }}>
                <Stack direction="row" spacing={1} alignItems="center" mb={3}>

                  <Typography variant="h6" fontWeight={700}>
                    Deductions
                  </Typography>
                </Stack>

                <Paper
                  elevation={0}
                  sx={{
                    p: 2.5,
                    borderRadius: 2,
                    bgcolor: alpha(theme.palette.error.main, 0.05),
                    border: `1px solid ${alpha(theme.palette.error.main, 0.2)}`,
                    textAlign: "center",
                    transition: "all 0.2s ease",
                    "&:hover": {
                      transform: "translateY(-2px)",
                      boxShadow: theme.shadows[2],
                    },
                  }}
                >
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Total Deductions
                  </Typography>
                  <Typography variant="h5" fontWeight={700} color="error.main">
                    ₹ {(salary.deductions || 0).toLocaleString()}
                  </Typography>
                </Paper>
              </Box>

              <Divider />

              {/* Net Salary Section */}
              <Box
                sx={{
                  p: 3,
                  background: `linear-gradient(135deg, ${theme.palette.success.main} 0%, ${theme.palette.success.dark} 100%)`,
                  color: "white",
                }}
              >
                <Grid container spacing={2} alignItems="center">
                  <Grid item xs={12} sm={6}>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Typography variant="h6" fontWeight={700}>
                        Gross Salary
                      </Typography>
                    </Stack>
                    <Typography variant="h4" fontWeight={800} sx={{ mt: 1 }}>
                      ₹ {grossSalary.toLocaleString()}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Typography variant="h6" fontWeight={700}>
                        Net Salary (Take Home)
                      </Typography>
                    </Stack>
                    <Typography variant="h4" fontWeight={800} sx={{ mt: 1 }}>
                      ₹ {netSalary.toLocaleString()}
                    </Typography>
                  </Grid>
                </Grid>
              </Box>
            </Paper>

            {/* Meta Info Card */}
            <Paper
              elevation={0}
              sx={{
                borderRadius: 3,
                border: `1px solid ${theme.palette.divider}`,
                overflow: "hidden",
              }}
            >
              <Box
                sx={{
                  px: 3,
                  py: 2,
                  bgcolor: alpha(theme.palette.grey[500], 0.05),
                  borderBottom: `1px solid ${theme.palette.divider}`,
                }}
              >
                <Typography variant="subtitle1" fontWeight={700}>
                  Details
                </Typography>
              </Box>

              <Box sx={{ p: 3 }}>
                <Grid container spacing={3}>
                  <Grid item xs={12} sm={6}>
                    <Stack direction="row" spacing={1.5} alignItems="center">
                      <Box
                        sx={{
                          p: 1,
                          borderRadius: 1.5,
                          bgcolor: alpha(theme.palette.primary.main, 0.1),
                          display: "flex",
                        }}
                      >
                        <CalendarTodayIcon color="primary" fontSize="small" />
                      </Box>
                      <Box>
                        <Typography variant="body2" color="text.secondary">
                          Effective From
                        </Typography>
                        <Typography variant="body1" fontWeight={600}>
                          {new Date(salary.effectiveFrom).toLocaleDateString("en-US", {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          })}
                        </Typography>
                      </Box>
                    </Stack>
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <Stack direction="row" spacing={1.5} alignItems="center">
                      <Box
                        sx={{
                          p: 1,
                          borderRadius: 1.5,
                          bgcolor: alpha(theme.palette.success.main, 0.1),
                          display: "flex",
                        }}
                      >
                        {salary.effectiveTo ? (
                          <CancelIcon color="error" fontSize="small" />
                        ) : (
                          <CheckCircleIcon color="success" fontSize="small" />
                        )}
                      </Box>
                      <Box>
                        <Typography variant="body2" color="text.secondary">
                          Status
                        </Typography>
                        <Chip
                          icon={salary.effectiveTo ? <CancelIcon /> : <CheckCircleIcon />}
                          label={salary.effectiveTo ? "Inactive" : "Active"}
                          color={salary.effectiveTo ? "default" : "success"}
                          size="small"
                          variant={salary.effectiveTo ? "outlined" : "filled"}
                          sx={{ fontWeight: 600, mt: 0.5 }}
                        />
                      </Box>
                    </Stack>
                  </Grid>
                </Grid>
              </Box>
            </Paper>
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

export default ViewSalaryStructureModal;