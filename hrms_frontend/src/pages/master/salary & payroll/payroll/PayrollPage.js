import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  IconButton,
  Stack,
  Button,
  Paper,
  Tooltip,
  Skeleton,
  Snackbar,
  Alert as MuiAlert,
  useTheme,
  useMediaQuery,
  Fade,
  Card,
  CardContent,
  alpha,
  Grid,
  Chip,
  Dialog,
} from "@mui/material";

import VisibilityIcon from "@mui/icons-material/Visibility";
import DownloadIcon from "@mui/icons-material/Download";
import LockIcon from "@mui/icons-material/Lock";
import LockOpenIcon from "@mui/icons-material/LockOpen";
import PaymentsIcon from "@mui/icons-material/Payments";
import RefreshIcon from "@mui/icons-material/Refresh";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import PersonIcon from "@mui/icons-material/Person";

import {
  getGeneratedPayrolls,
  getPayslip,
  freezePayroll,
  unfreezePayroll,
} from "../../../../api/payrollApi";

import GeneratePayrollModal from "./GeneratePayrollModal";
import ViewPayrollModal from "./ViewPayrollModal";

const PayrollPage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);

  const [openGenerate, setOpenGenerate] = useState(false);
  const [openView, setOpenView] = useState(false);
  const [confirmFreeze, setConfirmFreeze] = useState(false);
  const [selectedPayroll, setSelectedPayroll] = useState(null);

  const [snack, setSnack] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const showSnack = (message, severity = "success") => {
    setSnack({ open: true, message, severity });
  };

  const closeSnack = () => setSnack((p) => ({ ...p, open: false }));

  const loadPayrolls = async () => {
    setLoading(true);
    try {
      const res = await getGeneratedPayrolls();
      setRows(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Failed to load payrolls", err);
      showSnack("Failed to load payrolls", "error");
      setRows([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPayrolls();
    // eslint-disable-next-line
  }, []);

  const handleDownloadPayslip = async (row) => {
    try {
      const res = await getPayslip(row.employeeId, row.year, row.month);
      const blob = new Blob([res.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `Payslip_${row.employeeName}_${row.month}-${row.year}.pdf`;
      link.click();
      window.URL.revokeObjectURL(url);
      showSnack("Payslip downloaded successfully");
    } catch (err) {
      console.error(err);
      showSnack("Failed to download payslip", "error");
    }
  };

  const handleFreezeToggle = (row) => {
    setSelectedPayroll(row);
    setConfirmFreeze(true);
  };

  const confirmFreezeToggle = async () => {
    try {
      if (selectedPayroll.isFrozen) {
        await unfreezePayroll(
          selectedPayroll.employeeId,
          selectedPayroll.year,
          selectedPayroll.month,
        );
        showSnack("Payroll unfrozen successfully", "warning");
      } else {
        await freezePayroll(
          selectedPayroll.employeeId,
          selectedPayroll.year,
          selectedPayroll.month,
        );
        showSnack("Payroll frozen successfully");
      }
      loadPayrolls();
    } catch (err) {
      showSnack("Action failed", "error");
    } finally {
      setConfirmFreeze(false);
      setSelectedPayroll(null);
    }
  };

  // Initial Loading Skeleton
  if (loading && rows.length === 0) {
    return (
      <Box
        sx={{
          p: { xs: 2, md: 4 },
          minHeight: "100vh",
          bgcolor: "background.default",
        }}
      >
        <Skeleton
          variant="rectangular"
          height={180}
          sx={{ borderRadius: 4, mb: 4 }}
        />
        <Stack spacing={2}>
          {[1, 2, 3, 4].map((i) => (
            <Skeleton
              key={i}
              variant="rectangular"
              height={120}
              sx={{ borderRadius: 3 }}
            />
          ))}
        </Stack>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "background.default",
        py: 4,
        px: { xs: 2, md: 4 },
      }}
    >
      {/* Header Section - Gradient & Modern */}
      <Fade in={true} timeout={600}>
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, md: 4 },
            mb: 4,
            borderRadius: { xs: 2, md: 4 },
            background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
            color: "white",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Decorative Background Elements */}
          <Box
            sx={{
              position: "absolute",
              right: -50,
              top: -50,
              width: 200,
              height: 200,
              borderRadius: "50%",
              bgcolor: "white",
              opacity: 0.05,
            }}
          />
          <Box
            sx={{
              position: "absolute",
              left: "30%",
              bottom: -30,
              width: 100,
              height: 100,
              borderRadius: "50%",
              bgcolor: "white",
              opacity: 0.05,
            }}
          />

          <Stack
            direction={{ xs: "column", md: "row" }}
            alignItems={{ xs: "flex-start", md: "center" }}
            spacing={3}
          >
            <Box
              sx={{
                p: 2,
                borderRadius: 3,
                bgcolor: "rgba(255,255,255,0.2)",
                backdropFilter: "blur(10px)",
                display: "flex",
              }}
            >
              <PaymentsIcon sx={{ fontSize: 40 }} />
            </Box>

            <Box flex={1}>
              <Typography
                variant="h3"
                fontWeight={800}
                fontSize={{ xs: "1.8rem", md: "2.5rem" }}
              >
                Payroll Management
              </Typography>
              <Typography variant="body1" sx={{ opacity: 0.9, mt: 0.5 }}>
                Generate, freeze, and manage monthly payroll.
              </Typography>
              <Chip
                icon={<CalendarTodayIcon sx={{ color: "white !important" }} />}
                label={`${rows.length} Payroll Records`}
                sx={{
                  mt: 2,
                  bgcolor: "rgba(255,255,255,0.2)",
                  color: "white",
                  fontWeight: 600,
                  backdropFilter: "blur(5px)",
                }}
              />
            </Box>

            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              sx={{ width: { xs: "100%", md: "auto" } }}
            >
              <Tooltip title="Refresh Data">
                <IconButton
                  onClick={loadPayrolls}
                  sx={{
                    bgcolor: "white",
                    color: theme.palette.primary.main,
                    "&:hover": {
                      bgcolor: "grey.100",
                      transform: "rotate(180deg)",
                    },
                    transition: "all 0.5s ease",
                    borderRadius: 2,
                    p: 1.5,
                  }}
                >
                  <RefreshIcon />
                </IconButton>
              </Tooltip>

              <Button
                variant="contained"
                startIcon={<PaymentsIcon />}
                onClick={() => setOpenGenerate(true)}
                sx={{
                  borderRadius: 2,
                  px: 3,
                  py: 1.5,
                  bgcolor: "white",
                  color: theme.palette.primary.main,
                  fontWeight: 700,
                  boxShadow: "0 4px 14px rgba(0,0,0,0.2)",
                  "&:hover": {
                    bgcolor: "grey.100",
                    transform: "translateY(-2px)",
                    boxShadow: "0 6px 20px rgba(0,0,0,0.25)",
                  },
                  transition: "all 0.3s ease",
                }}
              >
                {isMobile ? "Add" : "Generate Payroll"}
              </Button>
            </Stack>
          </Stack>
        </Paper>
      </Fade>

      {/* Content Section - Card List */}
      <Box maxWidth="100%">
        {rows.length === 0 && !loading ? (
          <Fade in={true}>
            <Paper
              sx={{
                p: 8,
                borderRadius: 4,
                textAlign: "center",
                bgcolor: "transparent",
                border: `2px dashed ${theme.palette.divider}`,
              }}
            >
              <Box
                sx={{
                  width: 100,
                  height: 100,
                  borderRadius: "50%",
                  bgcolor: alpha(theme.palette.primary.main, 0.1),
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  mx: "auto",
                  mb: 3,
                }}
              >
                <PaymentsIcon sx={{ fontSize: 50, color: "primary.main" }} />
              </Box>
              <Typography variant="h5" fontWeight={700} gutterBottom>
                No Payrolls Found
              </Typography>
              <Typography
                variant="body1"
                color="text.secondary"
                sx={{ mb: 4, maxWidth: 400, mx: "auto" }}
              >
                Generate payroll for your employees to see records here.
              </Typography>
              <Button
                variant="contained"
                size="large"
                startIcon={<PaymentsIcon />}
                onClick={() => setOpenGenerate(true)}
                sx={{ borderRadius: 2 }}
              >
                Generate Payroll
              </Button>
            </Paper>
          </Fade>
        ) : (
          <Grid container spacing={2}>
            {rows.map((row, index) => {
              return (
                <Grid
                  item
                  xs={12}
                  key={`${row.employeeId}-${row.year}-${row.month}`}
                >
                  <Fade in={true} timeout={300 + index * 50}>
                    <Card
                      elevation={0}
                      sx={{
                        height: 150,
                        display: "flex",
                        alignItems: "center",
                        borderRadius: 3,
                        border: `1px solid ${theme.palette.divider}`,
                        transition: "all 0.3s ease",
                        "&:hover": {
                          transform: "translateY(-2px)",
                          boxShadow: theme.shadows[3],
                          borderColor: theme.palette.primary.light,
                        },
                      }}
                    >
                      <CardContent
                        sx={{
                          p: { xs: 2, md: 3 },
                          width: "100%",
                          height: "100%",
                          display: "flex",
                          alignItems: "center",
                        }}
                      >
                        <Box
                          display="flex"
                          alignItems="center"
                          width="100%"
                          gap={2}
                        >
                          <Stack
                            direction="row"
                            spacing={2}
                            alignItems="center"
                            sx={{ width: 260 }}
                          >
                            <Box
                              sx={{
                                width: 48,
                                height: 48,
                                borderRadius: 2,
                                bgcolor: alpha(theme.palette.primary.main, 0.1),
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                color: "primary.main",
                              }}
                            >
                              <PersonIcon />
                            </Box>
                            <Box>
                              <Typography variant="h6" fontWeight={700}>
                                {row.employeeName}
                              </Typography>
                              <Stack
                                direction="row"
                                spacing={1}
                                alignItems="center"
                                mt={0.5}
                              >
                                <CalendarTodayIcon
                                  fontSize="small"
                                  color="action"
                                />
                                <Typography
                                  variant="body2"
                                  color="text.secondary"
                                >
                                  {`${row.month}/${row.year}`}
                                </Typography>
                              </Stack>
                            </Box>
                          </Stack>

                          {/* Middle: Stats */}
                          <Stack
                            direction="row"
                            spacing={2}
                            alignItems="center"
                            sx={{ flex: 1, justifyContent: "center" }} // ✅ stable
                          >
                            {/* <Box sx={{ textAlign: "center", px: 2 }}> */}
                            <Box
                              sx={{
                                width: 160,
                                height: 70,
                                borderRadius: 2,
                                bgcolor: alpha(theme.palette.primary.main, 0.1),
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                justifyContent: "center",
                              }}
                            >
                              <Typography
                                variant="caption"
                                color="text.secondary"
                                display="block"
                              >
                                Paid Days
                              </Typography>
                              <Typography
                                variant="h6"
                                fontWeight={700}
                                color="success.main"
                              >
                                {row.paidDays}
                              </Typography>
                            </Box>

                            <Box
                              sx={{
                                textAlign: "center",
                                px: 2,
                                display: { xs: "none", md: "block" },
                              }}
                            >
                              <Typography
                                variant="caption"
                                color="text.secondary"
                                display="block"
                              >
                                LOP
                              </Typography>
                              <Typography
                                variant="h6"
                                fontWeight={700}
                                color="error.main"
                              >
                                {row.leaveWithoutPay}
                              </Typography>
                            </Box>

                            <Box
                              sx={{
                                textAlign: "center",
                                minWidth: 100,
                                p: 1.5,
                                borderRadius: 2,
                                bgcolor: alpha(theme.palette.primary.main, 0.1),
                              }}
                            >
                              <Typography
                                variant="caption"
                                color="text.secondary"
                                display="block"
                              >
                                Net Salary
                              </Typography>
                              <Typography
                                variant="h6"
                                fontWeight={700}
                                color="primary.main"
                              >
                                ₹ {Number(row.netSalary || 0).toLocaleString()}
                              </Typography>
                            </Box>
                          </Stack>

                          <Stack
                            direction="row"
                            spacing={1.5}
                            alignItems="center"
                            sx={{ width: 260, justifyContent: "flex-end" }}
                          >
                            <Chip
                              label={row.isFrozen ? "Frozen" : "Active"}
                              size="small"
                              icon={
                                row.isFrozen ? <LockIcon /> : <LockOpenIcon />
                              }
                              color={row.isFrozen ? "warning" : "success"}
                              variant={row.isFrozen ? "filled" : "outlined"}
                              sx={{
                                minWidth: 90, 
                                justifyContent: "center",
                                fontWeight: 600,
                              }}
                            />

                            <Tooltip title="View Details">
                              <IconButton
                                color="primary"
                                onClick={() => {
                                  setSelectedPayroll(row);
                                  setOpenView(true);
                                }}
                                sx={{
                                  bgcolor: alpha(
                                    theme.palette.primary.main,
                                    0.05,
                                  ),
                                  "&:hover": {
                                    bgcolor: alpha(
                                      theme.palette.primary.main,
                                      0.15,
                                    ),
                                    transform: "scale(1.1)",
                                  },
                                  transition: "all 0.2s ease",
                                  borderRadius: 2,
                                  p: 1.5,
                                }}
                              >
                                <VisibilityIcon />
                              </IconButton>
                            </Tooltip>

                            <Tooltip
                              title={
                                row.isFrozen
                                  ? "Download Payslip"
                                  : "Freeze to download"
                              }
                            >
                              <IconButton
                                onClick={() => handleDownloadPayslip(row)}
                                disabled={!row.isFrozen}
                                sx={{
                                  bgcolor: row.isFrozen
                                    ? alpha(theme.palette.success.main, 0.05)
                                    : alpha(theme.palette.grey[500], 0.05),
                                  color: row.isFrozen
                                    ? "success.main"
                                    : "grey.400",
                                  cursor: row.isFrozen
                                    ? "pointer"
                                    : "not-allowed",
                                  "&:hover": {
                                    bgcolor: row.isFrozen
                                      ? alpha(theme.palette.success.main, 0.15)
                                      : "transparent",
                                    transform: row.isFrozen
                                      ? "scale(1.1)"
                                      : "none",
                                  },
                                  transition: "all 0.2s ease",
                                  borderRadius: 2,
                                  p: 1.5,
                                }}
                              >
                                <DownloadIcon />
                              </IconButton>
                            </Tooltip>

                            <Tooltip
                              title={
                                row.isFrozen
                                  ? "Unfreeze Payroll"
                                  : "Freeze Payroll"
                              }
                            >
                              <IconButton
                                onClick={() => handleFreezeToggle(row)}
                                sx={{
                                  bgcolor: row.isFrozen
                                    ? alpha(theme.palette.warning.main, 0.05)
                                    : alpha(theme.palette.info.main, 0.05),
                                  color: row.isFrozen
                                    ? "warning.main"
                                    : "info.main",
                                  "&:hover": {
                                    bgcolor: row.isFrozen
                                      ? alpha(theme.palette.warning.main, 0.15)
                                      : alpha(theme.palette.info.main, 0.15),
                                    transform: "scale(1.1)",
                                  },
                                  transition: "all 0.2s ease",
                                  borderRadius: 2,
                                  p: 1.5,
                                }}
                              >
                                {row.isFrozen ? <LockOpenIcon /> : <LockIcon />}
                              </IconButton>
                            </Tooltip>
                          </Stack>
                        </Box>
                      </CardContent>
                    </Card>
                  </Fade>
                </Grid>
              );
            })}
          </Grid>
        )}
      </Box>

      {/* Modals */}
      <GeneratePayrollModal
        open={openGenerate}
        employee={null}
        onClose={(success) => {
          setOpenGenerate(false);
          if (success) loadPayrolls();
        }}
      />

      <ViewPayrollModal
        open={openView}
        payroll={selectedPayroll}
        onClose={() => {
          setOpenView(false);
          setSelectedPayroll(null);
        }}
      />

      {/* Freeze/Unfreeze Confirmation Dialog */}
      <Dialog
        open={confirmFreeze}
        onClose={() => setConfirmFreeze(false)}
        fullWidth
        maxWidth="xs"
        PaperProps={{
          sx: { borderRadius: 3 },
        }}
      >
        <Box
          sx={{
            background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
            color: "white",
            p: 3,
            textAlign: "center",
          }}
        >
          <Typography variant="h6" fontWeight={700} gutterBottom>
            {selectedPayroll?.isFrozen
              ? "Unfreeze Payroll?"
              : "Freeze Payroll?"}
          </Typography>
          <Typography variant="body2" sx={{ mb: 3 }}>
            Are you sure you want to{" "}
            {selectedPayroll?.isFrozen ? "unfreeze" : "freeze"} the payroll for{" "}
            <strong>{selectedPayroll?.employeeName}</strong> for{" "}
            <strong>{`${selectedPayroll?.month}/${selectedPayroll?.year}`}</strong>
            ?
          </Typography>
          <Stack direction="row" spacing={2} justifyContent="center">
            <Button
              variant="outlined"
              color="inherit"
              onClick={() => setConfirmFreeze(false)}
              sx={{ borderRadius: 2 }}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              color={selectedPayroll?.isFrozen ? "warning" : "primary"}
              onClick={confirmFreezeToggle}
              sx={{ borderRadius: 2 }}
            >
              {selectedPayroll?.isFrozen ? "Unfreeze" : "Freeze"}
            </Button>
          </Stack>
        </Box>
      </Dialog>

      {/* Snackbar */}
      <Snackbar
        open={snack.open}
        autoHideDuration={6000}
        onClose={closeSnack}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <MuiAlert
          onClose={closeSnack}
          severity={snack.severity}
          variant="filled"
        >
          {snack.message}
        </MuiAlert>
      </Snackbar>
    </Box>
  );
};

export default PayrollPage;
