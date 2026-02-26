import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogActions,
  Typography,
  Box,
  Stack,
  Button,
  CircularProgress,
  Alert,
  Chip,
  Paper,
  Snackbar,
  Alert as MuiAlert,
  useTheme,
  IconButton,
  Divider,
  Grid,
} from "@mui/material";

import VisibilityIcon from "@mui/icons-material/Visibility";
import LockIcon from "@mui/icons-material/Lock";
import LockOpenIcon from "@mui/icons-material/LockOpen";
import CloseIcon from "@mui/icons-material/Close";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import PersonIcon from "@mui/icons-material/Person";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CurrencyRupeeIcon from '@mui/icons-material/CurrencyRupee';

import {
  getPayroll,
  freezePayroll,
  unfreezePayroll,
} from "../../../../api/payrollApi";

const ViewPayrollModal = ({ open, payroll, onClose }) => {
  const theme = useTheme();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState("");
  const [confirmFreeze, setConfirmFreeze] = useState(false);

  const [snack, setSnack] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const showSnack = (msg, sev = "success") =>
    setSnack({ open: true, message: msg, severity: sev });

  const closeSnack = () => setSnack((p) => ({ ...p, open: false }));

  useEffect(() => {
    if (!open || !payroll) return;

    const loadPayroll = async () => {
      setLoading(true);
      setError("");

      try {
        const res = await getPayroll(
          payroll.employeeId,
          payroll.year,
          payroll.month
        );

        const api = res.data;

        setData({
          ...api,
          basicSalary: api.grossSalary || 0,
          allowances: 0,
          overtimeAmount: api.overtimePay || 0,
          deductions: api.totalDeductions || 0,
          lopAmount: 0,
        });
      } catch (err) {
        setError("Failed to load payroll details");
      } finally {
        setLoading(false);
      }
    };

    loadPayroll();
  }, [open, payroll]);

  const handleFreezeToggle = () => {
    setConfirmFreeze(true);
  };

  const confirmFreezeToggle = async () => {
    if (!data) return;

    setActionLoading(true);
    try {
      if (data.isFrozen) {
        await unfreezePayroll({
          employeeId: data.employeeId,
          year: data.year,
          month: data.month,
        });
        showSnack("Payroll unfrozen successfully", "warning");
      } else {
        await freezePayroll({
          employeeId: data.employeeId,
          year: data.year,
          month: data.month,
        });
        showSnack("Payroll frozen successfully");
      }

      onClose(true);
    } catch {
      showSnack("Failed to update payroll status", "error");
    } finally {
      setActionLoading(false);
      setConfirmFreeze(false);
    }
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={() => onClose(false)}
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
              <VisibilityIcon fontSize="large" />
            </Box>
            <Box>
              <Typography variant="h5" fontWeight={800}>
                Payroll Details
              </Typography>
              <Stack direction="row" spacing={1} alignItems="center" mt={0.5}>
                <PersonIcon fontSize="small" sx={{ opacity: 0.8 }} />
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  {payroll?.employeeName}
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.6 }}>•</Typography>
                <CalendarTodayIcon fontSize="small" sx={{ opacity: 0.8 }} />
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  {payroll?.month} {payroll?.year}
                </Typography>
              </Stack>
            </Box>
          </Stack>
        </Box>

        <DialogContent sx={{ p: 3 }}>
          {loading && (
            <Stack alignItems="center" py={6}>
              <CircularProgress size={28} />
            </Stack>
          )}

          {error && <Alert severity="error">{error}</Alert>}

          {data && (
            <Stack spacing={3}>
              <Paper
                elevation={0}
                sx={{
                  p: 2.5,
                  borderRadius: 2,
                  border: `1px solid ${theme.palette.divider}`,
                }}
              >
                <Stack direction="row" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap={2}>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Box sx={{ textAlign: 'center' }}>
                      <Typography variant="caption" color="text.secondary">Paid Days</Typography>
                      <Typography variant="h6" fontWeight={700} color="success.main">{data.paidDays}</Typography>
                    </Box>
                    <Box sx={{ height: 30, width: 1, bgcolor: 'divider' }} />
                    <Box sx={{ textAlign: 'center' }}>
                      <Typography variant="caption" color="text.secondary">LOP</Typography>
                      <Typography variant="h6" fontWeight={700} color="error.main">{data.leaveWithoutPay}</Typography>
                    </Box>
                  </Stack>
                  
                  <Chip 
                    label={data.isFrozen ? "Frozen" : "Active"} 
                    icon={data.isFrozen ? <LockIcon /> : <CheckCircleIcon />}
                    color={data.isFrozen ? "warning" : "success"}
                    variant={data.isFrozen ? "filled" : "outlined"}
                    sx={{ fontWeight: 600 }}
                  />
                </Stack>
              </Paper>

              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <Paper
                    elevation={0}
                    sx={{
                      p: 3,
                      borderRadius: 2,
                      border: `1px solid ${theme.palette.divider}`,
                      height: '100%',
                    }}
                  >
                    <Stack direction="row" spacing={1} alignItems="center" mb={2}>
                      <CurrencyRupeeIcon sx={{ color: "success.main" }} />
                      <Typography variant="h6" fontWeight={700}>Earnings</Typography>
                    </Stack>
                    <Stack spacing={1.5}>
                      <Row label="Basic Salary" value={data.basicSalary} />
                      <Row label="Allowances" value={data.allowances} />
                      <Row label="Overtime" value={data.overtimeAmount} />
                      <Divider sx={{ my: 1 }} />
                      <Row label="Gross Salary" value={data.grossSalary} isBold />
                    </Stack>
                  </Paper>
                </Grid>

                <Grid item xs={12} md={6}>
                  <Paper
                    elevation={0}
                    sx={{
                      p: 3,
                      borderRadius: 2,
                      border: `1px solid ${theme.palette.divider}`,
                      height: '100%',
                    }}
                  >
                    <Stack direction="row" spacing={1} alignItems="center" mb={2}>
                      <CurrencyRupeeIcon sx={{ color: "error.main" }} />
                      <Typography variant="h6" fontWeight={700}>Deductions</Typography>
                    </Stack>
                    <Stack spacing={1.5}>
                      <Row label="Deductions" value={data.deductions} />
                      <Row label="Leave Without Pay" value={data.lopAmount} />
                      <Divider sx={{ my: 1 }} />
                      <Row label="Total Deductions" value={data.totalDeductions} isBold />
                    </Stack>
                  </Paper>
                </Grid>
              </Grid>

              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  borderRadius: 2,
                  background: `linear-gradient(135deg, ${theme.palette.success.main} 0%, ${theme.palette.success.dark} 100%)`,
                  color: "white",
                }}
              >
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Stack direction="row" spacing={1} alignItems="center">
                    <AccountBalanceWalletIcon />
                    <Typography variant="h6" fontWeight={700}>Net Salary</Typography>
                  </Stack>
                  <Chip
                    label={`₹ ${Number(data.netSalary || 0).toLocaleString()}`}
                    sx={{ 
                      bgcolor: "rgba(255,255,255,0.2)", 
                      color: "white",
                      fontWeight: 700, 
                      fontSize: "1rem",
                      backdropFilter: "blur(5px)"
                    }}
                  />
                </Stack>
              </Paper>
            </Stack>
          )}
        </DialogContent>

        <Divider />

        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button
            onClick={() => onClose(false)}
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

          {data && (
            <Button
              variant="contained"
              color={data.isFrozen ? "warning" : "primary"}
              startIcon={data.isFrozen ? <LockOpenIcon /> : <LockIcon />}
              onClick={handleFreezeToggle}
              disabled={actionLoading}
              sx={{
                borderRadius: 2,
                px: 3,
                boxShadow: "0 4px 14px rgba(0,0,0,0.1)",
                "&:hover": {
                  boxShadow: "0 6px 20px rgba(0,0,0,0.15)",
                },
              }}
            >
              {data.isFrozen ? "Unfreeze Payroll" : "Freeze Payroll"}
            </Button>
          )}
        </DialogActions>
      </Dialog>

      <Dialog
        open={confirmFreeze}
        onClose={() => setConfirmFreeze(false)}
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
          <Typography variant="h6" fontWeight={800}>
            {data?.isFrozen ? "Unfreeze Payroll" : "Freeze Payroll"}
          </Typography>
        </Box>
        <DialogContent sx={{ py: 3 }}>
          <Typography>
            Are you sure you want to {data?.isFrozen ? "unfreeze" : "freeze"} the payroll for <b>{payroll?.employeeName}</b> ({payroll?.month}/{payroll?.year})?
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button
            onClick={() => setConfirmFreeze(false)}
            variant="outlined"
            sx={{ borderRadius: 2 }}
          >
            Cancel
          </Button>
          <Button
            onClick={confirmFreezeToggle}
            variant="contained"
            color={data?.isFrozen ? "warning" : "primary"}
            sx={{ borderRadius: 2 }}
          >
            {data?.isFrozen ? "Unfreeze" : "Freeze"}
          </Button>
        </DialogActions>
      </Dialog>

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

const Row = ({ label, value, isBold }) => (
  <Stack direction="row" justifyContent="space-between">
    <Typography 
      color={isBold ? "text.primary" : "text.secondary"} 
      fontWeight={isBold ? 700 : 400}
    >
      {label}
    </Typography>
    <Typography 
      fontWeight={isBold ? 700 : 600}
      color={isBold ? "primary.main" : "text.primary"}
    >
      ₹ {Number(value || 0).toLocaleString()}
    </Typography>
  </Stack>
);

export default ViewPayrollModal;