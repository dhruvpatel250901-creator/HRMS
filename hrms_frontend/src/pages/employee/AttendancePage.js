import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Stack,
  Typography,
  CircularProgress,
  Paper,
  Chip,
  Divider,
  Skeleton,
  Grid,
  Alert,
  Snackbar,
  Avatar,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  useTheme,
  alpha,
} from "@mui/material";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import LoginIcon from "@mui/icons-material/Login";
import LogoutIcon from "@mui/icons-material/Logout";
import TodayIcon from "@mui/icons-material/Today";
import DashboardIcon from "@mui/icons-material/Dashboard";
import FilterListIcon from "@mui/icons-material/FilterList";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";

import {
  getMyAttendance,
  createTodayAttendance,
  punchIn,
  punchOut,
} from "../../api/attendanceApi";
import { getAttendanceLogsByAttendanceId } from "../../api/attendanceLogApi";
import AttendanceLogSection from "./AttendanceLogSection";

export default function AttendancePage() {
  const theme = useTheme();
  const [rows, setRows] = useState([]);
  const [todayAttendance, setTodayAttendance] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [logs, setLogs] = useState([]);
  const [logLoading, setLogLoading] = useState(false);
  const [error, setError] = useState(null);
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const loadAttendance = async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await getMyAttendance();

      const attendanceList = Array.isArray(res?.data) ? res.data : [];

      const mappedRows = attendanceList.map((x, index) => ({
        id: x.id,
        srNo: index + 1,
        attendanceDate: x.attendanceDate
          ? new Date(x.attendanceDate).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })
          : "-",
        status: x.status || "Absent",
        totalMinutes: x.totalWorkingMinutes || 0,
      }));

      setRows(mappedRows);

      const today = new Date().toISOString().split("T")[0];

      const todayRow = attendanceList.find(
        (x) => x.attendanceDate && x.attendanceDate.split("T")[0] === today,
      );

      setTodayAttendance(todayRow || null);

      if (todayRow?.id) {
        await loadLogs(todayRow.id);
      } else {
        setLogs([]);
      }
    } catch (err) {
      console.error("Failed to load attendance", err);
      setError("Failed to load attendance data.");
      setSnackbarOpen(true);
    } finally {
      setLoading(false);
    }
  };

  const loadLogs = async (attendanceId) => {
    setLogLoading(true);
    try {
      const res = await getAttendanceLogsByAttendanceId(attendanceId);
      setLogs(res.data);
    } catch (err) {
      console.error("Failed to load logs", err);
    } finally {
      setLogLoading(false);
    }
  };

  useEffect(() => {
    loadAttendance();
    // eslint-disable-next-line
  }, []);

  const handleStartDay = async () => {
    setActionLoading(true);
    try {
      await createTodayAttendance();
      await loadAttendance();
    } catch (err) {
      setError("Failed to start day.");
      setSnackbarOpen(true);
    } finally {
      setActionLoading(false);
    }
  };

  const handlePunchIn = async () => {
    setActionLoading(true);
    try {
      await punchIn(todayAttendance.id);
      await loadAttendance();
    } catch (err) {
      setError("Failed to punch in.");
      setSnackbarOpen(true);
    } finally {
      setActionLoading(false);
    }
  };

  const handlePunchOut = async () => {
    setActionLoading(true);
    try {
      await punchOut(todayAttendance.id);
      await loadAttendance();
    } catch (err) {
      setError("Failed to punch out.");
      setSnackbarOpen(true);
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <Box
      sx={{
        p: { xs: 2, md: 4 },
        maxWidth: 1600,
        mx: "auto",
        minHeight: "100vh",
        bgcolor: theme.palette.mode === "dark" ? "#0f172a" : "#f8fafc",
      }}
    >
      {/* --- HEADER SECTION --- */}
      <Box
        sx={{
          mb: 5,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        <Stack direction="row" spacing={3} alignItems="center">
          <Avatar
            sx={{
              bgcolor: theme.palette.primary.main,
              width: 64,
              height: 64,
              boxShadow: `0 8px 20px ${alpha(theme.palette.primary.main, 0.4)}`,
            }}
          >
            <DashboardIcon sx={{ fontSize: 32, color: "white" }} />
          </Avatar>
          <Box>
            <Typography
              variant="h3"
              fontWeight={800}
              sx={{
                letterSpacing: "-1px",
                color: theme.palette.mode === "dark" ? "white" : "#1e293b",
              }}
            >
              Attendance
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mt: 0.5 }}>
              Track your daily productivity and history.
            </Typography>
          </Box>
        </Stack>

        <Stack direction="row" spacing={2}>
          <Button
            variant="outlined"
            startIcon={<FilterListIcon />}
            sx={{ borderRadius: 2 }}
          >
            Filter
          </Button>
          <Button
            variant="contained"
            startIcon={<ArrowDownwardIcon />}
            sx={{ borderRadius: 2, px: 3 }}
          >
            Export
          </Button>
        </Stack>
      </Box>

      {/* --- MAIN GRID --- */}
      <Grid container spacing={4} mb={5} alignItems="stretch">
        {/* --- LEFT: ACTIONS CARD --- */}
        <Grid item xs={12} md={5}>
          <Paper
            elevation={0}
            sx={{
              p: 4,
              borderRadius: 5,
              height: "100%",
              minHeight: 420,
              position: "relative",
              overflow: "hidden",
              border: `1px solid ${theme.palette.divider}`,
              background:
                theme.palette.mode === "dark"
                  ? `linear-gradient(145deg, ${theme.palette.grey[900]}, #111827)`
                  : `linear-gradient(180deg, #FFFFFF 0%, #F1F5F9 100%)`,
              boxShadow: "0 20px 40px -10px rgba(0,0,0,0.1)",
            }}
          >
            {/* Decorative gradient blob */}
            <Box
              sx={{
                position: "absolute",
                top: -50,
                right: -50,
                width: 200,
                height: 200,
                borderRadius: "50%",
                background: `radial-gradient(circle, ${alpha(theme.palette.primary.main, 0.15)} 0%, transparent 70%)`,
                zIndex: 0,
              }}
            />

            <Stack spacing={4} sx={{ position: "relative", zIndex: 1 }}>
              <Stack direction="row" spacing={2} alignItems="center">
                <Box
                  sx={{
                    p: 1.5,
                    borderRadius: 2,
                    bgcolor: alpha(theme.palette.primary.main, 0.1),
                    color: theme.palette.primary.main,
                  }}
                >
                  <TodayIcon sx={{ fontSize: 32 }} />
                </Box>
                <Typography variant="h5" fontWeight={800} color="text.primary">
                  Today's Shift
                </Typography>
              </Stack>

              <Divider
                sx={{ borderColor: alpha(theme.palette.divider, 0.5) }}
              />

              {loading ? (
                <Stack spacing={3}>
                  <Skeleton variant="text" width={180} height={48} />
                  <Skeleton
                    variant="rectangular"
                    width="100%"
                    height={80}
                    sx={{ borderRadius: 2 }}
                  />
                </Stack>
              ) : !todayAttendance ? (
                <Box sx={{ textAlign: "center", py: 4 }}>
                  <Typography variant="h6" color="text.secondary" gutterBottom>
                    Ready to start your day?
                  </Typography>
                  <Button
                    variant="contained"
                    startIcon={<AccessTimeIcon />}
                    onClick={handleStartDay}
                    disabled={actionLoading}
                    fullWidth
                    size="large"
                    sx={{
                      py: 2.5,
                      fontWeight: 800,
                      borderRadius: 3,
                      fontSize: "1.1rem",
                      backgroundColor: theme.palette.primary.main,
                      boxShadow: `0 8px 20px ${alpha(theme.palette.primary.main, 0.4)}`,
                      "&:hover": {
                        backgroundColor: theme.palette.primary.dark,
                        transform: "translateY(-2px)",
                        boxShadow: `0 12px 24px ${alpha(theme.palette.primary.main, 0.5)}`,
                      },
                      transition: "all 0.3s",
                    }}
                  >
                    {actionLoading ? (
                      <CircularProgress size={28} color="inherit" />
                    ) : (
                      "Start Day"
                    )}
                  </Button>
                </Box>
              ) : (
                <Stack spacing={3}>
                  <Box
                    sx={{
                      p: 2,
                      borderRadius: 3,
                      bgcolor: alpha(theme.palette.success.main, 0.1),
                      border: `1px solid ${alpha(theme.palette.success.main, 0.2)}`,
                      textAlign: "center",
                    }}
                  >
                    <Chip
                      label="Active Shift"
                      color="success"
                      sx={{ fontWeight: 700, px: 1, mb: 1 }}
                    />
                    <Typography variant="body2" color="text.secondary">
                      Don't forget to punch out when done!
                    </Typography>
                  </Box>

                  <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                    <Button
                      variant="contained"
                      startIcon={<LoginIcon />}
                      onClick={handlePunchIn}
                      disabled={actionLoading}
                      fullWidth
                      size="large"
                      sx={{
                        py: 2,
                        fontWeight: 700,
                        borderRadius: 3,
                        backgroundColor: theme.palette.success.main,
                        boxShadow: `0 8px 20px ${alpha(theme.palette.success.main, 0.3)}`,
                        "&:hover": {
                          backgroundColor: theme.palette.success.dark,
                          transform: "translateY(-2px)",
                        },
                        transition: "all 0.3s",
                      }}
                    >
                      {actionLoading ? (
                        <CircularProgress size={24} color="inherit" />
                      ) : (
                        "Punch In"
                      )}
                    </Button>
                    <Button
                      variant="contained"
                      color="error"
                      startIcon={<LogoutIcon />}
                      onClick={handlePunchOut}
                      disabled={actionLoading}
                      fullWidth
                      size="large"
                      sx={{
                        py: 2,
                        fontWeight: 700,
                        borderRadius: 3,
                        backgroundColor: theme.palette.error.main,
                        boxShadow: `0 8px 20px ${alpha(theme.palette.error.main, 0.3)}`,
                        "&:hover": {
                          backgroundColor: theme.palette.error.dark,
                          transform: "translateY(-2px)",
                        },
                        transition: "all 0.3s",
                      }}
                    >
                      {actionLoading ? (
                        <CircularProgress size={24} color="inherit" />
                      ) : (
                        "Punch Out"
                      )}
                    </Button>
                  </Stack>

                  {todayAttendance.totalWorkingMinutes > 0 && (
                    <Box
                      sx={{
                        mt: 2,
                        p: 3,
                        borderRadius: 3,
                        bgcolor: "background.default",
                        border: `1px dashed ${theme.palette.divider}`,
                        textAlign: "center",
                      }}
                    >
                      <Typography
                        variant="h4"
                        fontWeight={800}
                        color="primary.main"
                      >
                        {Math.floor(todayAttendance.totalWorkingMinutes / 60)}h{" "}
                        {todayAttendance.totalWorkingMinutes % 60}m
                      </Typography>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        fontWeight={600}
                      >
                        TOTAL WORKED TODAY
                      </Typography>
                    </Box>
                  )}
                </Stack>
              )}
            </Stack>
          </Paper>
        </Grid>

        {/* --- RIGHT: LOGS --- */}
        <Grid item xs={12} md={7} sx={{ height: "100%" }}>
          <AttendanceLogSection logs={logs} loading={logLoading} />
        </Grid>
      </Grid>

      {/* --- BOTTOM: HISTORY TABLE --- */}
      <Paper
        elevation={0}
        sx={{
          borderRadius: 5,
          overflow: "hidden",
          border: `1px solid ${theme.palette.divider}`,
          boxShadow: "0 10px 30px -10px rgba(0,0,0,0.1)",
        }}
      >
        <Box
          sx={{
            p: 3,
            borderBottom: `1px solid ${theme.palette.divider}`,
            bgcolor: "background.paper",
          }}
        >
          <Typography variant="h6" fontWeight={800} color="text.primary">
            Attendance History
          </Typography>
        </Box>

        {loading ? (
          <Box sx={{ p: 3 }}>
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} height={60} sx={{ mb: 1, borderRadius: 2 }} />
            ))}
          </Box>
        ) : rows.length === 0 ? (
          <Box
            sx={{
              p: 6,
              textAlign: "center",
              bgcolor: "background.paper",
            }}
          >
            <Typography variant="h6" color="text.secondary" gutterBottom>
              No attendance records found
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Start your first day to see attendance history here.
            </Typography>
          </Box>
        ) : (
          <TableContainer
            sx={{
              maxHeight: 520,
              overflow: "auto",
            }}
          >
            <Table stickyHeader sx={{ tableLayout: "fixed" }}>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ width: 80, fontWeight: 800 }}>#</TableCell>
                  <TableCell sx={{ fontWeight: 800 }}>Date</TableCell>
                  <TableCell sx={{ fontWeight: 800 }}>Status</TableCell>
                  <TableCell sx={{ fontWeight: 800 }}>Worked Time</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {rows.map((row) => (
                  <TableRow
                    key={row.id}
                    hover
                    sx={{
                      transition: "background-color 0.2s",
                      "&:hover": {
                        bgcolor: alpha(theme.palette.primary.main, 0.04),
                      },
                    }}
                  >
                    <TableCell sx={{ fontWeight: 600 }}>{row.srNo}</TableCell>

                    <TableCell sx={{ fontWeight: 600 }}>
                      {row.attendanceDate}
                    </TableCell>

                    <TableCell>
                      <Chip
                        label={row.status}
                        color={row.status === "Present" ? "success" : "default"}
                        size="small"
                        sx={{ fontWeight: 700 }}
                      />
                    </TableCell>

                    <TableCell sx={{ fontWeight: 600 }}>
                      {Math.floor(row.totalMinutes / 60)}h{" "}
                      {row.totalMinutes % 60}m
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Paper>

      {/* --- ERROR SNACKBAR --- */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={6000}
        onClose={() => setSnackbarOpen(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
      >
        <Alert
          onClose={() => setSnackbarOpen(false)}
          severity="error"
          sx={{ width: "100%" }}
        >
          {error}
        </Alert>
      </Snackbar>
    </Box>
  );
}
