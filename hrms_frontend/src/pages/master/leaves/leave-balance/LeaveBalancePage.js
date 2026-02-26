import React, { useEffect, useState, useCallback } from "react";
import {
  Box,
  Button,
  Stack,
  Typography,
  TextField,
  Chip,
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
  IconButton,
  LinearProgress,
  Grid,
} from "@mui/material";

import RefreshIcon from "@mui/icons-material/Refresh";
import AddIcon from "@mui/icons-material/Add";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import PersonIcon from "@mui/icons-material/Person";
import EventNoteIcon from "@mui/icons-material/EventNote";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import WarningIcon from "@mui/icons-material/Warning";
import CancelIcon from "@mui/icons-material/Cancel";

import {
  getAllLeaveBalances,
  initializeLeaveBalance,
} from "../../../../api/leavebalanceApi";
import { getEmployees } from "../../../../api/employeeApi";

import InitializeBalanceDialog from "./InitializeBalanceDialog";
import ConfirmInitializeDialog from "./ConfirmInitializeDialog.js";

const LeaveBalancePage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const currentYear = new Date().getFullYear();

  const [year, setYear] = useState(currentYear);
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);

  const [employees, setEmployees] = useState([]);
  const [openInit, setOpenInit] = useState(false);
  const [confirmInit, setConfirmInit] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState("");
  const [errors, setErrors] = useState({});

  const [snack, setSnack] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const showSnack = (message, severity = "success") =>
    setSnack({ open: true, message, severity });

  const closeSnack = () => setSnack((p) => ({ ...p, open: false }));

  const loadBalances = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getAllLeaveBalances(year);
      setRows(res.data || []);
    } catch {
      showSnack("Failed to load leave balances", "error");
    }
    setLoading(false);
  }, [year]);

  const loadEmployees = useCallback(async () => {
    try {
      const res = await getEmployees();
      setEmployees(res.data || []);
    } catch {
      showSnack("Failed to load employees", "error");
    }
  }, []);

  useEffect(() => {
    loadBalances();
    loadEmployees();
  }, [loadBalances, loadEmployees]);

  const handleInitialize = () => {
    const newErrors = {};
    if (!selectedEmployee) newErrors.employee = "Employee is required.";
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;
    setConfirmInit(true);
  };

  const confirmInitialize = async () => {
    try {
      await initializeLeaveBalance(selectedEmployee, year);
      showSnack("Leave balance initialized successfully");
      setOpenInit(false);
      setConfirmInit(false);
      loadBalances();
    } catch (err) {
      showSnack(
        err.response?.data?.message || "Initialization failed",
        "error",
      );
    }
  };

  const openInitModal = () => {
    setSelectedEmployee("");
    setErrors({});
    setOpenInit(true);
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
              <AccountBalanceIcon sx={{ fontSize: 40 }} />
            </Box>

            <Box flex={1}>
              <Typography
                variant="h3"
                fontWeight={800}
                fontSize={{ xs: "1.8rem", md: "2.5rem" }}
              >
                Leave Balances
              </Typography>
              <Typography variant="body1" sx={{ opacity: 0.9, mt: 0.5 }}>
                Manage employee leave entitlements for {year}.
              </Typography>
              <Chip
                icon={<EventNoteIcon sx={{ color: "white !important" }} />}
                label={`${rows.length} Records Found`}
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
              <TextField
                type="number"
                label="Year"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                variant="filled"
                size="small"
                sx={{
                  width: { xs: "100%", md: 120 },
                  bgcolor: "white",
                  borderRadius: 2,
                  "& .MuiFilledInput-root": { borderRadius: 2 },
                }}
              />

              <Tooltip title="Refresh Data">
                <IconButton
                  onClick={loadBalances}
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
                startIcon={<AddIcon />}
                onClick={openInitModal}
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
                {isMobile ? "Add" : "Initialize Balance"}
              </Button>
            </Stack>
          </Stack>
        </Paper>
      </Fade>

      <Box
        sx={{
          width: "100%",
          maxWidth: "100%",
        }}
      >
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
                <AccountBalanceIcon
                  sx={{ fontSize: 50, color: "primary.main" }}
                />
              </Box>
              <Typography variant="h5" fontWeight={700} gutterBottom>
                No Balances Found
              </Typography>
              <Typography
                variant="body1"
                color="text.secondary"
                sx={{ mb: 4, maxWidth: 400, mx: "auto" }}
              >
                Initialize leave balances for your employees to get started.
              </Typography>
              <Button
                variant="contained"
                size="large"
                startIcon={<AddIcon />}
                onClick={openInitModal}
                sx={{ borderRadius: 2 }}
              >
                Initialize Balance
              </Button>
            </Paper>
          </Fade>
        ) : (
          <Grid container spacing={2} justifyContent="center">
            {rows.map((row, index) => {
              let statusColor = "success";
              let statusIcon = <CheckCircleIcon />;
              if (row.remaining === 0) {
                statusColor = "error";
                statusIcon = <CancelIcon />;
              } else if (row.remaining <= 3) {
                statusColor = "warning";
                statusIcon = <WarningIcon />;
              }

              const usedPercent =
                row.totalAllowed > 0 ? (row.used / row.totalAllowed) * 100 : 0;

              return (
                <Grid
                  item
                  xs={12}
                  md={10}
                  lg={9}
                  key={`${row.employeeId}-${row.leaveTypeId}`}
                >
                  <Fade in={true} timeout={300 + index * 50}>
                    <Card
                      elevation={0}
                      sx={{
                        height: 160,
                        borderRadius: 3,
                        border: `1px solid ${theme.palette.divider}`,
                        transition: "all 0.3s ease",
                        display: "flex",
                        alignItems: "center",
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
                            sx={{ width: 240 }}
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
                              <Typography
                                variant="h6"
                                fontWeight={700}
                                noWrap
                                sx={{ maxWidth: 160 }}
                              >
                                {row.employeeName}
                              </Typography>
                              <Typography
                                variant="body2"
                                color="text.secondary"
                              >
                                {row.leaveTypeName}
                              </Typography>
                            </Box>
                          </Stack>

                          <Box
                            sx={{
                              flex: 1,
                              minWidth: 200,
                              px: 2,
                              display: { xs: "none", md: "block" },
                            }}
                          >
                            <Box
                              display="flex"
                              justifyContent="space-between"
                              mb={0.5}
                            >
                              <Typography
                                variant="caption"
                                color="text.secondary"
                              >
                                Used: {row.used} / {row.totalAllowed}
                              </Typography>
                            </Box>
                            <LinearProgress
                              variant="determinate"
                              value={usedPercent}
                              sx={{
                                height: 8,
                                borderRadius: 4,
                                bgcolor: alpha(theme.palette.grey[500], 0.1),
                                "& .MuiLinearProgress-bar": {
                                  borderRadius: 4,
                                  bgcolor:
                                    usedPercent > 80
                                      ? "error.main"
                                      : "primary.main",
                                },
                              }}
                            />
                          </Box>

                          <Stack
                            direction="row"
                            spacing={2}
                            alignItems="center"
                            sx={{ width: 260, justifyContent: "flex-end" }}
                          >
                            <Box sx={{ textAlign: "center" }}>
                              <Typography
                                variant="caption"
                                color="text.secondary"
                                display="block"
                              >
                                Total
                              </Typography>
                              <Typography variant="h6" fontWeight={700}>
                                {row.totalAllowed}
                              </Typography>
                            </Box>

                            <Box sx={{ textAlign: "center" }}>
                              <Typography
                                variant="caption"
                                color="text.secondary"
                                display="block"
                              >
                                Used
                              </Typography>
                              <Typography
                                variant="h6"
                                fontWeight={700}
                                color="text.secondary"
                              >
                                {row.used}
                              </Typography>
                            </Box>

                            <Box
                              sx={{
                                textAlign: "center",
                                minWidth: 60,
                                p: 1,
                                borderRadius: 2,
                                bgcolor: alpha(
                                  theme.palette[statusColor].main,
                                  0.1,
                                ),
                                color: theme.palette[statusColor].main,
                              }}
                            >
                              <Typography
                                variant="caption"
                                display="block"
                                sx={{ mb: 0.5 }}
                              >
                                Remaining
                              </Typography>
                              <Stack
                                direction="row"
                                spacing={0.5}
                                alignItems="center"
                                justifyContent="center"
                              >
                                {statusIcon}
                                <Typography variant="h6" fontWeight={700}>
                                  {row.remaining}
                                </Typography>
                              </Stack>
                            </Box>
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

      <InitializeBalanceDialog
        open={openInit}
        onClose={() => setOpenInit(false)}
        employees={employees}
        selectedEmployee={selectedEmployee}
        setSelectedEmployee={setSelectedEmployee}
        year={year}
        errors={errors}
        onInitialize={handleInitialize}
      />

      <ConfirmInitializeDialog
        open={confirmInit}
        onClose={() => setConfirmInit(false)}
        onConfirm={confirmInitialize}
      />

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
    </Box>
  );
};

export default LeaveBalancePage;
