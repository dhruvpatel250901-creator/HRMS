import React, { useState, useEffect, useRef } from "react";
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Avatar,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  Stack,
  Paper,
  Snackbar,
  Alert,
  TextField,
  InputAdornment,
  useTheme,
  useMediaQuery,
  alpha,
  LinearProgress,
  Fade,
  Grow,
} from "@mui/material";
import { Bar, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip as ChartTooltip,
  Legend,
  Filler,
} from "chart.js";
import {
  People as PeopleIcon,
  WorkOutline as WorkIcon,
  HowToReg as OnboardIcon,
  TrendingUp as TrendingUpIcon,
  Add as AddIcon,
  Refresh as RefreshIcon,
  Visibility as ViewIcon,
  Search as SearchIcon,
  TrendingDown as TrendingDownIcon,
  PersonAdd as PersonAddIcon,

} from "@mui/icons-material";
import { DataGrid } from "@mui/x-data-grid";
import { useNavigate } from "react-router-dom";
import { getEmployees } from "../../api/employeeApi";
import { getJobOpenings } from "../../api/jobOpeningApi";
import { getKpis } from "../../api/kpiApi";
import { getOnboardings } from "../../api/onboardingApi";
import { getAllReviews } from "../../api/performanceReviewApi";
import { getPolicies } from "../../api/policiesApi";
import { getAllAuditLogs } from "../../api/auditLogApi";
import { getAllCandidates } from "../../api/candidateApi";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  ChartTooltip,
  Legend,
  Filler,
);

// ============ ANIMATED COUNTER HOOK ============
function useCountUp(end, duration = 1500, start = 0) {
  const [count, setCount] = useState(start);
  const [isInView, setIsInView] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isInView) return;
    let startTime = null;
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * (end - start) + start));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [isInView, end, duration, start]);

  return { count, ref };
}

// ============ METRIC CARD COMPONENT ============
function MetricCard({ title, value, icon, color, trend, onClick, delay = 0 }) {
  //eslint-disable-next-line
  const theme = useTheme();
  const { count, ref } = useCountUp(value);
  const isPositive = trend >= 0;

  return (
    <Grow in={true} timeout={500 + delay}>
      <Card
        ref={ref}
        onClick={onClick}
        sx={{
          height: "100%",
          borderRadius: 4,
          background: `linear-gradient(135deg, ${color} 0%, ${alpha(color, 0.8)} 100%)`,
          color: "white",
          cursor: onClick ? "pointer" : "default",
          boxShadow: `0 8px 32px ${alpha(color, 0.4)}`,
          transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
          overflow: "hidden",
          position: "relative",
          "&:hover": {
            transform: onClick ? "translateY(-8px) scale(1.02)" : "none",
            boxShadow: `0 16px 48px ${alpha(color, 0.5)}`,
          },
          "&::before": {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: `linear-gradient(45deg, transparent 30%, ${alpha("#fff", 0.1)} 50%, transparent 70%)`,
            backgroundSize: "200% 200%",
            animation: "shimmer 3s infinite",
          },
          "@keyframes shimmer": {
            "0%": { backgroundPosition: "200% 200%" },
            "100%": { backgroundPosition: "-200% -200%" },
          },
        }}
      >
        <CardContent sx={{ p: 3, position: "relative", zIndex: 1 }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
            }}
          >
            <Box>
              <Typography
                variant="body2"
                sx={{
                  opacity: 0.9,
                  fontWeight: 500,
                  textTransform: "uppercase",
                  letterSpacing: 1,
                  fontSize: "0.75rem",
                }}
              >
                {title}
              </Typography>
              <Typography
                variant="h3"
                sx={{ fontWeight: 800, mt: 1, mb: 1, fontSize: "2.5rem" }}
              >
                {count.toLocaleString()}
              </Typography>
              {trend !== undefined && (
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                  {isPositive ? (
                    <TrendingUpIcon sx={{ fontSize: 16 }} />
                  ) : (
                    <TrendingDownIcon sx={{ fontSize: 16 }} />
                  )}
                  <Typography variant="caption" sx={{ fontWeight: 600 }}>
                    {isPositive ? "+" : ""}
                    {trend}% from last month
                  </Typography>
                </Box>
              )}
            </Box>
            <Avatar
              sx={{
                bgcolor: alpha("#fff", 0.2),
                width: 56,
                height: 56,
                backdropFilter: "blur(10px)",
              }}
            >
              {icon}
            </Avatar>
          </Box>
          <Box
            sx={{
              position: "absolute",
              bottom: -20,
              right: -20,
              width: 100,
              height: 100,
              borderRadius: "50%",
              background: alpha("#fff", 0.1),
            }}
          />
        </CardContent>
      </Card>
    </Grow>
  );
}

// ============ CHART CARD COMPONENT ============
function ChartCard({ title, subtitle, children, action, height = 300 }) {
  return (
    <Card
      sx={{
        borderRadius: 4,
        boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
        height: "100%",
        transition: "all 0.3s ease",
        "&:hover": {
          boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
        },
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3,
          }}
        >
          <Box>
            <Typography variant="h6" fontWeight={700} color="text.primary">
              {title}
            </Typography>
            {subtitle && (
              <Typography variant="body2" color="text.secondary">
                {subtitle}
              </Typography>
            )}
          </Box>
          {action}
        </Box>
        <Box sx={{ height }}>{children}</Box>
      </CardContent>
    </Card>
  );
}

//eslint-disable-next-line
function QuickAction({ icon, label, color, onClick }) {
  return (
    <Paper
      onClick={onClick}
      sx={{
        p: 2,
        borderRadius: 3,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 1,
        cursor: "pointer",
        transition: "all 0.3s ease",
        background: `linear-gradient(135deg, ${alpha(color, 0.1)} 0%, ${alpha(color, 0.05)} 100%)`,
        border: `1px solid ${alpha(color, 0.2)}`,
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: `0 8px 24px ${alpha(color, 0.2)}`,
          background: `linear-gradient(135deg, ${alpha(color, 0.2)} 0%, ${alpha(color, 0.1)} 100%)`,
        },
      }}
    >
      <Avatar sx={{ bgcolor: alpha(color, 0.15), color }}>{icon}</Avatar>
      <Typography
        variant="body2"
        fontWeight={600}
        color="text.primary"
        textAlign="center"
      >
        {label}
      </Typography>
    </Paper>
  );
}

//eslint-disable-next-line
function ActivityItem({ icon, title, description, time, color, index }) {
  return (
    <Fade in={true} timeout={300 + index * 100}>
      <Box
        sx={{
          display: "flex",
          gap: 2,
          p: 2,
          borderRadius: 3,
          transition: "all 0.2s ease",
          "&:hover": {
            bgcolor: "action.hover",
          },
        }}
      >
        <Avatar sx={{ bgcolor: alpha(color, 0.15), color }}>{icon}</Avatar>
        <Box sx={{ flex: 1 }}>
          <Typography variant="body2" fontWeight={600}>
            {title}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {description}
          </Typography>
        </Box>
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ whiteSpace: "nowrap" }}
        >
          {time}
        </Typography>
      </Box>
    </Fade>
  );
}

// ============ MAIN DASHBOARD COMPONENT ============
export default function Dashboard() {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [metrics, setMetrics] = useState({
    totalEmployees: 0,
    totalDepartments: 0,
    totalDesignations: 0,
    jobOpening: 0,
    onboardings: 0,
    kpis: 0,
    performanceReviews: 0,
    policies: 0,
    totalCandidates: 0,
  });
  const [tableRows, setTableRows] = useState([]);
  //eslint-disable-next-line
  const [employees, setEmployees] = useState([]);
  const [openView, setOpenView] = useState(false);
  const [selectedLog, setSelectedLog] = useState(null);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });
  const [searchQuery, setSearchQuery] = useState("");

  // Chart Data
  const hireTrendData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "New Hires",
        data: [12, 19, 15, 25, 22, 30],
        backgroundColor: (context) => {
          const ctx = context.chart.ctx;
          const gradient = ctx.createLinearGradient(0, 0, 0, 300);
          gradient.addColorStop(0, "rgba(74, 144, 226, 0.8)");
          gradient.addColorStop(1, "rgba(74, 144, 226, 0.1)");
          return gradient;
        },
        borderRadius: 8,
        borderSkipped: false,
      },
    ],
  };

  const departmentData = {
    labels: [
      "Engineering",
      "Sales",
      "Marketing",
      "HR",
      "Finance",
      "Operations",
    ],
    datasets: [
      {
        data: [35, 25, 15, 10, 8, 7],
        backgroundColor: [
          "#4A90E2",
          "#FF9800",
          "#4CAF50",
          "#9C27B0",
          "#FF5722",
          "#009688",
        ],
        borderWidth: 0,
        hoverOffset: 10,
      },
    ],
  };
  //eslint-disable-next-line
  const performanceTrendData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Performance Score",
        data: [75, 78, 82, 79, 85, 88],
        borderColor: "#FF9800",
        backgroundColor: "rgba(255, 152, 0, 0.1)",
        tension: 0.4,
        fill: true,
        pointBackgroundColor: "#FF9800",
        pointBorderColor: "#fff",
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "rgba(0,0,0,0.8)",
        padding: 12,
        cornerRadius: 8,
        titleFont: { weight: "bold" },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: theme.palette.text.secondary },
      },
      y: {
        grid: { color: alpha(theme.palette.divider, 0.5) },
        ticks: { color: theme.palette.text.secondary },
      },
    },
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "right",
        labels: {
          usePointStyle: true,
          padding: 15,
          font: { size: 11 },
        },
      },
    },
    cutout: "65%",
  };

  const formatDateTime = (value) => {
    if (!value) return "-";
    try {
      return new Date(value).toLocaleString();
    } catch {
      return value;
    }
  };

  const getActionChip = (action) => {
    const config = {
      CREATE: { color: "success", label: "Created" },
      UPDATE: { color: "info", label: "Updated" },
      DELETE: { color: "error", label: "Deleted" },
    };
    const { color, label } = config[action] || {
      color: "default",
      label: action || "N/A",
    };
    return (
      <Chip
        size="small"
        label={label}
        color={color}
        sx={{ fontWeight: 700, fontSize: "0.7rem" }}
      />
    );
  };

  const handleView = (row) => {
    setSelectedLog(row);
    setOpenView(true);
  };

  const handleRefresh = async () => {
    setLoading(true);
    await fetchDashboardData();
    setSnackbar({
      open: true,
      message: "Dashboard refreshed successfully!",
      severity: "success",
    });
  };

  const fetchDashboardData = async () => {
    setError(null);
    const newMetrics = { ...metrics };

    try {
      const employeesData = await getEmployees();
      setEmployees(employeesData.data || employeesData);
      newMetrics.totalEmployees =
        employeesData.length || employeesData.data?.length || 0;
    } catch (err) {
      console.error("Employees API failed:", err);
    }

    try {
      const jobs = await getJobOpenings();
      newMetrics.jobOpening = jobs.length || jobs.data?.length || 0;
    } catch (err) {
      console.error("Job Openings API failed:", err);
    }

    try {
      const kpis = await getKpis();
      newMetrics.kpis = kpis.length || kpis.data?.length || 0;
    } catch (err) {
      console.error("KPIs API failed:", err);
    }

    try {
      const onboardings = await getOnboardings();
      newMetrics.onboardings =
        onboardings.length || onboardings.data?.length || 0;
    } catch (err) {
      console.error("Onboardings API failed:", err);
    }

    try {
      const reviews = await getAllReviews();
      newMetrics.performanceReviews =
        reviews.length || reviews.data?.length || 0;
    } catch (err) {
      console.error("Performance Reviews API failed:", err);
    }

    try {
      const policies = await getPolicies();
      newMetrics.policies = policies.length || policies.data?.length || 0;
    } catch (err) {
      console.error("Policies API failed:", err);
    }

    try {
      const candidates = await getAllCandidates();
      newMetrics.totalCandidates =
        candidates.length || candidates.data?.length || 0;
    } catch (err) {
      console.error("Candidates API failed:", err);
    }

    try {
      const auditLogs = await getAllAuditLogs();
      const mappedLogs = (auditLogs || []).map((log, idx) => ({
        ...log,
        id: log.id || idx,
        index: idx + 1,
      }));
      setTableRows(mappedLogs);
    } catch (err) {
      console.error("Audit Logs API failed:", err);
    }

    setMetrics(newMetrics);
    setLoading(false);
  };

  useEffect(() => {
    fetchDashboardData();
    // eslint-disable-next-line
  }, []);

  const filteredRows = tableRows.filter((row) =>
    row?.entityName?.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  if (loading) {
    return (
      <Box sx={{ p: 4 }}>
        <LinearProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ p: 4 }}>
        <Alert severity="error">{error}</Alert>
      </Box>
    );
  }

  return (
    <Box
      sx={{ p: { xs: 2, md: 4 }, bgcolor: theme.palette.background.default }}
    >
      <Stack
        direction={isMobile ? "column" : "row"}
        justifyContent="space-between"
        alignItems="center"
        spacing={2}
        sx={{ mb: 4 }}
      >
        <Box>
          <Typography variant="h4" fontWeight={800}>
             Admin Dashboard
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Overview of Admin metrics and activities
          </Typography>
        </Box>

        <Stack direction="row" spacing={2}>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => navigate("/admin/employees")}
            sx={{ borderRadius: 3 }}
          >
            Add Employee
          </Button>
          <IconButton
            onClick={handleRefresh}
            sx={{
              bgcolor: "primary.main",
              color: "#fff",
              "&:hover": { bgcolor: "primary.dark" },
            }}
          >
            <RefreshIcon />
          </IconButton>
        </Stack>
      </Stack>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Total Employees"
            value={metrics.totalEmployees}
            icon={<PeopleIcon />}
            color="#4A90E2"
            trend={5}
            onClick={() => navigate("/admin/employees")}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Candidates"
            value={metrics.totalCandidates}
            icon={<PersonAddIcon />}
            color="#FF5722"
            trend={3}
            onClick={() => navigate("/admin/candidates")}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Job Openings"
            value={metrics.jobOpening}
            icon={<WorkIcon />}
            color="#FF9800"
            trend={-2}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Onboardings"
            value={metrics.onboardings}
            icon={<OnboardIcon />}
            color="#4CAF50"
            trend={8}
          />
        </Grid>
      </Grid>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={4}>
          <ChartCard title="Hiring Trend">
            <Bar data={hireTrendData} options={chartOptions} />
          </ChartCard>
        </Grid>

        <Grid item xs={12} md={4}>
          <ChartCard title="Department Distribution">
            <Doughnut data={departmentData} options={doughnutOptions} />
          </ChartCard>
        </Grid>
        
      </Grid>

      <Card sx={{ borderRadius: 4, boxShadow: 3 }}>
        <CardContent>
          <Stack
            direction={isMobile ? "column" : "row"}
            justifyContent="space-between"
            alignItems="center"
            spacing={2}
            sx={{ mb: 2 }}
          >
            <Typography variant="h6" fontWeight={700}>
              Recent Activities
            </Typography>

            <TextField
              size="small"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon fontSize="small" />
                  </InputAdornment>
                ),
              }}
              sx={{ width: 250 }}
            />
          </Stack>

          <Box sx={{ height: 450 }}>
            <DataGrid
              rows={filteredRows}
              columns={[
                { field: "index", headerName: "#", width: 70 },
                {
                  field: "action",
                  headerName: "Action",
                  width: 130,
                  renderCell: (params) => getActionChip(params.value),
                },
                { field: "entityName", headerName: "Entity", width: 180 },
                {
                  field: "details",
                  headerName: "Details",
                  flex: 1,
                  minWidth: 250,
                },
                {
                  field: "timestamp",
                  headerName: "Timestamp",
                  width: 180,
                  renderCell: (params) => formatDateTime(params.value),
                },
                {
                  field: "view",
                  headerName: "View",
                  width: 90,
                  renderCell: (params) => (
                    <IconButton onClick={() => handleView(params.row)}>
                      <ViewIcon fontSize="small" />
                    </IconButton>
                  ),
                },
              ]}
              pageSize={10}
              rowsPerPageOptions={[5, 10]}
            />
          </Box>
        </CardContent>
      </Card>

      <Dialog
        open={openView}
        onClose={() => setOpenView(false)}
        fullWidth
        maxWidth="md"
      >
        <DialogTitle>Audit Log Details</DialogTitle>
        <Divider />
        <DialogContent>
          {selectedLog ? (
            <Stack spacing={2}>
              <Typography>
                <strong>Entity:</strong> {selectedLog.entityName}
              </Typography>
              <Typography>
                <strong>Action:</strong> {selectedLog.action}
              </Typography>
              <Typography>
                <strong>Details:</strong> {selectedLog.details}
              </Typography>
              <Typography>
                <strong>Timestamp:</strong>{" "}
                {formatDateTime(selectedLog.timestamp)}
              </Typography>
            </Stack>
          ) : (
            <Typography>No data available.</Typography>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenView(false)}>Close</Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert severity={snackbar.severity}>{snackbar.message}</Alert>
      </Snackbar>
    </Box>
  );
}
