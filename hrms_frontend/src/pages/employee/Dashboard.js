import { useEffect, useState } from "react";
import {
  Box,
  Grid,
  Typography,
  Paper,
  Stack,
  Button,
  Chip,
  Avatar,
  alpha,
} from "@mui/material";
import {
  AccessTime as AccessTimeIcon,
  EventAvailable as EventAvailableIcon,
  ArrowForward as ArrowForwardIcon,
  TrendingUp as TrendingUpIcon,
  Schedule as ScheduleIcon,
  Warning as WarningIcon,
} from "@mui/icons-material";

import { getEmployeeLeaveBalance } from "../../api/leavebalanceApi";
import { getMyAttendance } from "../../api/attendanceApi";
import { getEmployeeKpis } from "../../api/employeeKpiApi";
import { getShiftByEmpId } from "../../api/employeeShiftApi";
import { getNotificationsByEmployee } from "../../api/notificationApi";
import { getPolicies } from "../../api/policiesApi";
import { useNavigate } from "react-router-dom";

const theme = {
  primary: "#4F46E5",
  bg: "#F8FAFC",
  cardBg: "#FFFFFF",
  text: "#0F172A",
  textSec: "#64748B",
  success: "#10B981",
  warning: "#F59E0B",
  danger: "#EF4444",
  border: "#E2E8F0",
};

const StatCard = ({ icon, label, value, trend, trendColor, color }) => (
  <Paper
    elevation={0}
    sx={{
      p: 5.5,
      borderRadius: 5.5,
      border: `7px solid ${theme.border}`,
      backgroundColor: theme.cardBg,
      height: "110%",
      transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
      position: "relative",
      overflow: "hidden",
      "&:hover": {
        transform: "translateY(-4px)",
        boxShadow:
          "0 20px 25px -5px rgba(0, 0, 0, 0.05), 0 10px 10px -5px rgba(0, 0, 0, 0.01)",
        borderColor: alpha(color, 0.3),
      },
    }}
  >
    <Box
      sx={{
        position: "absolute",
        top: -10,
        right: -10,
        width: 100,
        height: 100,
        borderRadius: "50%",
        backgroundColor: alpha(color, 0.11),
      }}
    />

    <Stack
      direction="row"
      justifyContent="space-between"
      alignItems="flex-start"
      position="relative"
      mb={2}
    >
      <Box
        sx={{
          width: 50,
          height: 40,
          borderRadius: 2.5,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: alpha(color, 0.11),
          color: color,
        }}
      >
        {icon}
      </Box>
      {trend && (
        <Chip
          size="small"
          icon={<TrendingUpIcon sx={{ fontSize: 12 }} />}
          label={trend}
          sx={{
            height: 25,
            fontSize: "0.7rem",
            fontWeight: 600,
            backgroundColor: alpha(trendColor || color, 0.1),
            color: trendColor || color,
            "& .MuiChip-icon": {
              color: trendColor || color,
              marginLeft: "4px",
            },
          }}
        />
      )}
    </Stack>

    <Box>
      <Typography
        variant="body2"
        color="text.secondary"
        fontWeight={500}
        mb={0.5}
        letterWidth="0.3px"
      >
        {label}
      </Typography>
      <Typography variant="h5" fontWeight={700} color={theme.text}>
        {value}
      </Typography>
    </Box>
  </Paper>
);

const SectionHeader = ({ title, actionText, onAction }) => (
  <Stack
    direction="row"
    justifyContent="space-between"
    alignItems="center"
    mb={2}
  >
    <Typography variant="h6" fontWeight={700} color={theme.text}>
      {title}
    </Typography>
    {actionText && (
      <Button
        size="small"
        endIcon={<ArrowForwardIcon />}
        sx={{
          fontWeight: 600,
          fontSize: "0.85rem",
          color: theme.primary,
          "&:hover": { backgroundColor: alpha(theme.primary, 0.05) },
        }}
        onClick={onAction}
      >
        {actionText}
      </Button>
    )}
  </Stack>
);

const getTodayAttendanceFromList = (list) => {
  if (!Array.isArray(list)) return null;

  const todayStr = new Date().toISOString().split("T")[0];

  return (
    list.find((a) => {
      if (!a.attendanceDate) return false;
      return a.attendanceDate.startsWith(todayStr);
    }) || null
  );
};

const formatRelativeTime = (dateString) => {
  if (!dateString) return "";

  const date = new Date(dateString);
  if (isNaN(date)) return "";

  const diffMs = Date.now() - date.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  const diffHr = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHr / 24);

  if (diffMin < 1) return "Just now";
  if (diffMin < 60) return `${diffMin} min ago`;
  if (diffHr < 24) return `${diffHr} hours ago`;
  return `${diffDay} days ago`;
};

const getNotificationDotColor = (type) => {
  switch (type) {
    case "Policy":
      return theme.primary;
    case "Holiday":
      return theme.warning;
    case "Attendance":
      return theme.success;
    default:
      return theme.primary;
  }
};

const EmployeeDashboard = () => {
  const [totalAttendance, setTotalAttendance] = useState(0);
  const [attendanceLoading, setAttendanceLoading] = useState(true);

  const [leaveBalance, setLeaveBalance] = useState(0);

  //eslint-disable-next-line
  const [kpiCount, setKpiCount] = useState(0);
  const [kpiLoading, setKpiLoading] = useState(true);

  const [shift, setShift] = useState(null);
  const [shiftLoading, setShiftLoading] = useState(true);

  //eslint-disable-next-line
  const [todayAttendance, setTodayAttendance] = useState(null);
  //eslint-disable-next-line
  const [attendanceActionLoading, setAttendanceActionLoading] = useState(false);

  const [notifications, setNotifications] = useState([]);
  const [notificationsLoading, setNotificationsLoading] = useState(true);

  const [policies, setPolicies] = useState([]);
  const [policiesLoading, setPoliciesLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    const loadAttendance = async () => {
      try {
        const res = await getMyAttendance();

        if (res.data && Array.isArray(res.data)) {
          const presentDays = res.data.filter(
            (a) => a.status === "Present",
          ).length;

          setTotalAttendance(presentDays);
        }
      } catch (error) {
        console.error("Error loading attendance:", error);
      } finally {
        setAttendanceLoading(false);
      }
    };

    loadAttendance();
  }, []);

  useEffect(() => {
    const fetchLeaveBalance = async () => {
      try {
        const user = JSON.parse(localStorage.getItem("hrms_user"));
        const employeeId = user?.employeeId;
        const year = new Date().getFullYear();

        if (!employeeId) return;

        const res = await getEmployeeLeaveBalance(employeeId, year);

        const totalRemaining = (res.data || []).reduce(
          (sum, leave) => sum + (parseInt(leave.remaining) || 0),
          0,
        );

        setLeaveBalance(totalRemaining);
        console.log("Leave balance API:", res.data);
      } catch (err) {
        console.error("Leave balance fetch failed:", err);
      }
    };

    fetchLeaveBalance();
  }, []);

  useEffect(() => {
    const fetchKpis = async () => {
      try {
        const user = JSON.parse(localStorage.getItem("hrms_user"));
        const employeeId = user?.employeeId;

        if (!employeeId) {
          setKpiCount(0);
          return;
        }

        const res = await getEmployeeKpis();
        const myKpis = res.data.filter((kpi) => kpi.employeeId === employeeId);
        setKpiCount(myKpis.length);
      } catch (err) {
        console.error("Failed to load KPIs", err);
        setKpiCount(0);
      } finally {
        setKpiLoading(false);
      }
    };

    fetchKpis();
  }, []);

  useEffect(() => {
    const loadShift = async () => {
      try {
        const user = JSON.parse(localStorage.getItem("hrms_user"));
        const employeeId = user?.employeeId;

        if (!employeeId) return;

        const res = await getShiftByEmpId(employeeId);

        const shiftData = Array.isArray(res.data) ? res.data[0] : res.data;

        setShift(shiftData);
      } catch (err) {
        console.error("Failed to load shift", err);
        setShift(null);
      } finally {
        setShiftLoading(false);
      }
    };

    loadShift();
  }, []);

  const loadTodayAttendance = async () => {
    try {
      const res = await getMyAttendance();
      const today = getTodayAttendanceFromList(res.data);
      setTodayAttendance(today);
    } catch (err) {
      console.error("Failed to load today's attendance", err);
      setTodayAttendance(null);
    }
  };

  useEffect(() => {
    loadTodayAttendance();
  }, []);

  useEffect(() => {
    const loadNotifications = async () => {
      try {
        const user = JSON.parse(localStorage.getItem("hrms_user"));
        const employeeId = user?.employeeId;
        if (!employeeId) return;

        const res = await getNotificationsByEmployee(employeeId);
        setNotifications(res.data || []);
      } catch (err) {
        console.error("Failed to load notifications", err);
        setNotifications([]);
      } finally {
        setNotificationsLoading(false);
      }
    };

    loadNotifications();
  }, []);

  useEffect(() => {
    const loadPolicies = async () => {
      try {
        const res = await getPolicies();

        const list = Array.isArray(res.data) ? res.data : [];

        const activePolicies = list.filter((p) => p.isActive !== false);

        setPolicies(activePolicies);
      } catch (err) {
        console.error("Failed to load policies", err);
        setPolicies([]);
      } finally {
        setPoliciesLoading(false);
      }
    };

    loadPolicies();
  }, []);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: theme.bg,
        py: 4,
        px: { xs: 2, sm: 3, md: 6 },
        fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
      }}
    >
      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "flex-start", sm: "center" }}
        mb={5}
        spacing={3}
      >
        <Box>
          <Typography
            variant="h4"
            fontWeight={800}
            color={theme.text}
            letterSpacing="-0.03em"
          >
            Good Morning, Dhruv 👋
          </Typography>
          <Typography
            variant="body1"
            color={theme.textSec}
            mt={0.5}
            fontWeight={500}
          >
            Here's what's happening with your account today.
          </Typography>
        </Box>

        <Stack direction="row" spacing={2} alignItems="center">
          <Button
            variant="outlined"
            startIcon={<ScheduleIcon />}
            onClick={() => navigate("/employee/leave")}
            sx={{
              borderColor: theme.border,
              color: theme.text,
              borderRadius: 2,
              textTransform: "none",
              fontWeight: 600,
              px: 3,
              py: 1.5,
              backgroundColor: theme.cardBg,
              "&:hover": {
                borderColor: theme.primary,
                color: theme.primary,
                backgroundColor: alpha(theme.primary, 0.02),
              },
            }}
          >
            Request Leave
          </Button>

          <Avatar
            sx={{
              width: 44,
              height: 44,
              bgcolor: theme.primary,
              cursor: "pointer",
              boxShadow: "0 4px 6px -1px rgba(79, 70, 229, 0.2)",
            }}
          >
            DP
          </Avatar>
        </Stack>
      </Stack>

      <Grid container spacing={3} mb={5} columns={5}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            icon={<AccessTimeIcon />}
            label="Today's Attendance"
            value={
              attendanceLoading
                ? "Loading..."
                : totalAttendance > 0
                  ? `${totalAttendance} Days`
                  : "Not Marked"
            }
            trend="On Time"
            trendColor={theme.success}
            color={theme.success}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            icon={<EventAvailableIcon />}
            label="Leave Balance"
            value={`${leaveBalance} Days`}
            trend="Current Year"
            trendColor={theme.primary}
            color={theme.warning}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            icon={<TrendingUpIcon />}
            label="KPIs Assigned"
            value={kpiLoading ? "Loading..." : kpiCount}
            trend={kpiCount > 0 ? "Active KPIs" : "No KPIs"}
            trendColor={theme.primary}
            color={theme.primary}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            icon={<ScheduleIcon />}
            label="Shift"
            value={
              shiftLoading
                ? "Loading..."
                : shift
                  ? shift.shiftName || "Assigned"
                  : "Not Assigned"
            }
            trend={"Active Shift"}
            trendColor={theme.primary}
            color={theme.danger}
          />
        </Grid>
      </Grid>

      <Grid container spacing={2} alignItems="stretch">
        <Grid item xs={12} md={7} sx={{ width: "100%" }}>
          <Paper
            sx={{
              p: 0,
              borderRadius: 5,
              border: `1px solid ${theme.border}`,
              backgroundColor: theme.cardBg,
              height: "100%",
              boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.05)",
            }}
          >
            <Box sx={{ mt: 3, mb: 3, px: 7, pb: 3 }}>
              <Typography variant="h6" fontWeight={700} mb={2}>
                Notifications
              </Typography>
              {notificationsLoading ? (
                <Typography color="text.secondary">
                  Loading notifications...
                </Typography>
              ) : notifications.length === 0 ? (
                <Typography color="text.secondary">No notifications</Typography>
              ) : (
                <Stack spacing={1}>
                  {notifications.slice(0, 5).map((n) => (
                    <Box
                      key={n.id}
                      sx={{
                        p: 2,
                        borderRadius: 2,
                        border: `1px solid ${theme.border}`,
                        display: "flex",
                        gap: 2,
                        alignItems: "flex-start",
                        backgroundColor: n.isRead
                          ? theme.cardBg
                          : alpha(theme.primary, 0.04),
                        cursor: "pointer",
                        "&:hover": {
                          backgroundColor: alpha(theme.primary, 0.06),
                        },
                      }}
                    >
                      <Box
                        sx={{
                          mt: 0.6,
                          width: 10,
                          height: 10,
                          borderRadius: "50%",
                          bgcolor: getNotificationDotColor(n.type),
                          boxShadow: `0 0 0 4px ${alpha(
                            getNotificationDotColor(n.type),
                            0.15,
                          )}`,
                        }}
                      />

                      <Box sx={{ flex: 1 }}>
                        <Typography fontWeight={600} color={theme.text}>
                          {n.title || n.message}
                        </Typography>

                        {n.message && (
                          <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ mt: 0.3 }}
                          >
                            {n.message}
                          </Typography>
                        )}

                        <Typography
                          variant="caption"
                          color="text.secondary"
                          sx={{ mt: 0.5, display: "block" }}
                        >
                          {formatRelativeTime(n.createdAt)}
                        </Typography>
                      </Box>

                      {!n.isRead && (
                        <Chip
                          size="small"
                          label="New"
                          sx={{
                            fontSize: "0.65rem",
                            height: 20,
                            bgcolor: alpha(theme.primary, 0.15),
                            color: theme.primary,
                            fontWeight: 600,
                          }}
                        />
                      )}
                    </Box>
                  ))}
                </Stack>
              )}
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12}>
          <Paper
            sx={{
              p: 0,
              borderRadius: 4,
              border: `1px solid ${theme.border}`,
              backgroundColor: theme.cardBg,
              boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.05)",
            }}
          >
            <Box sx={{ p: 3, pb: 2 }}>
              <SectionHeader
                title="Pending Documents & Policies"
                actionText="Go to Documents"
              />
            </Box>

            <Box sx={{ px: 3, pb: 3 }}>
              {policiesLoading ? (
                <Typography color="text.secondary">
                  Loading policies...
                </Typography>
              ) : policies.length === 0 ? (
                <Typography color="text.secondary">
                  No pending policies
                </Typography>
              ) : (
                <Grid container spacing={2}>
                  {policies.slice(0, 3).map((policy) => (
                    <Grid item xs={12} sm={6} md={4} key={policy.id}>
                      <Box
                        sx={{
                          p: 3,
                          borderRadius: 3,
                          border: `1px solid ${theme.border}`,
                          bgcolor: alpha(theme.primary, 0.02),
                          transition: "0.2s",
                          "&:hover": {
                            borderColor: theme.primary,
                            bgcolor: alpha(theme.primary, 0.05),
                          },
                        }}
                      >
                        <Stack direction="row" spacing={2} alignItems="center">
                          <Box
                            sx={{
                              width: 40,
                              height: 40,
                              borderRadius: 2,
                              bgcolor: theme.cardBg,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              color: theme.danger,
                              border: `1px solid ${theme.border}`,
                            }}
                          >
                            <WarningIcon fontSize="small" />
                          </Box>

                          <Box>
                            <Typography variant="body2" color="text.secondary">
                              Required Action
                            </Typography>
                            <Typography
                              variant="body1"
                              fontWeight={600}
                              color={theme.text}
                              sx={{
                                whiteSpace: "nowrap",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                maxWidth: 384,
                              }}
                            >
                              {policy.title || policy.policyName}
                            </Typography>
                          </Box>
                        </Stack>

                        <Button
                          size="small"
                          fullWidth
                          variant="outlined"
                          sx={{
                            mt: 2,
                            borderColor: theme.border,
                            color: theme.text,
                            fontWeight: 600,
                            "&:hover": {
                              borderColor: theme.primary,
                              color: theme.primary,
                            },
                          }}
                          onClick={() => navigate("/employee/policies")}
                        >
                          REVIEW & SIGN
                        </Button>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              )}
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default EmployeeDashboard;
