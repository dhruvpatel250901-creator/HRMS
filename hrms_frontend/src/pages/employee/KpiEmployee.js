import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Grid,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  LinearProgress,
  alpha,
  Skeleton,
  TextField,
  InputAdornment,
  useTheme,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import SearchIcon from "@mui/icons-material/Search";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import EditNoteIcon from "@mui/icons-material/EditNote";
import AssignmentTurnedInIcon from "@mui/icons-material/AssignmentTurnedIn";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import SpeedIcon from "@mui/icons-material/Speed";

import { getEmployeeKpisByMonth } from "../../api/employeeKpiApi";

const resolveStatus = (status) => {
  if (typeof status === "number") {
    return (
      {
        0: "Pending",
        1: "In Progress",
        2: "Completed",
      }[status] ?? "Active"
    );
  }
  return status || "Active";
};

const getProgressColor = (progress) => {
  if (progress >= 90) return "#10B981"; // Emerald
  if (progress >= 70) return "#6366F1"; // Indigo
  if (progress >= 40) return "#F59E0B"; // Amber
  return "#EF4444"; // Red
};

const Card = styled(Paper)(({ theme }) => ({
  background: "#FFFFFF",
  borderRadius: 24,
  boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.03)",
  border: "1px solid",
  borderColor:
    theme.palette.mode === "dark" ? "rgba(255,255,255,0.08)" : "#E5E7EB",
  overflow: "hidden",
  transition: "transform 0.2s ease, box-shadow 0.2s ease",
}));

const StatCard = ({ title, value, icon, color, gradient }) => (
  <Card sx={{ p: 3, position: "relative", overflow: "hidden" }}>
    <Box
      sx={{
        position: "absolute",
        right: -20,
        top: -20,
        opacity: 0.1,
        color: color,
        "& svg": { fontSize: 120 },
      }}
    >
      {icon}
    </Box>
    <Box
      sx={{
        width: 48,
        height: 48,
        borderRadius: 12,
        background: gradient,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        mb: 2,
        boxShadow: `0 8px 16px ${alpha(color, 0.2)}`,
        color: "#fff",
      }}
    >
      {icon}
    </Box>
    <Typography
      variant="body2"
      color="text.secondary"
      fontWeight={500}
      gutterBottom
    >
      {title}
    </Typography>
    <Typography variant="h4" fontWeight={800} color="text.primary">
      {value}
    </Typography>
  </Card>
);

const StyledTableContainer = styled(TableContainer)(({ theme }) => ({
  borderRadius: 24,
  border: `1px solid ${theme.palette.divider}`,
  boxShadow: "none",
}));

const StyledTableHead = styled(TableHead)(({ theme }) => ({
  backgroundColor: theme.palette.grey[50],
  "& .MuiTableCell-root": {
    fontWeight: 700,
    fontSize: "0.75rem",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
    color: theme.palette.text.secondary,
    borderBottom: `2px solid ${theme.palette.divider}`,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:hover": {
    backgroundColor: alpha(theme.palette.primary.light, 0.04),
  },
  "& td": {
    borderBottom: `1px solid ${theme.palette.divider}`,
  },
}));

const StatusChip = ({ status }) => {
  const label = resolveStatus(status);
  const isCompleted = label === "Completed";
  const isPending = label === "Pending";

  const getColors = () => {
    if (isCompleted)
      return { bg: "#DCFCE7", text: "#166534", icon: <CheckCircleIcon /> };
    if (isPending)
      return { bg: "#F3F4F6", text: "#374151", icon: <EditNoteIcon /> };
    return { bg: "#FEF3C7", text: "#92400E", icon: <EditNoteIcon /> };
  };

  const colors = getColors();

  return (
    <Chip
      icon={
        <Box
          sx={{
            ml: 1,
            color: colors.text,
            display: "flex",
            alignItems: "center",
          }}
        >
          {colors.icon}
        </Box>
      }
      label={label}
      size="small"
      sx={{
        backgroundColor: colors.bg,
        color: colors.text,
        fontWeight: 700,
        borderRadius: "8px",
        "& .MuiChip-label": { px: 1 },
        "& .MuiChip-icon": { ml: 0.5 },
      }}
    />
  );
};

const ProgressBar = ({ value }) => {
  const color = getProgressColor(value);
  return (
    <Box sx={{ width: "100%", minWidth: 120 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.5 }}>
        <Typography variant="caption" fontWeight={600} sx={{ color: color }}>
          {value.toFixed(1)}%
        </Typography>
      </Box>
      <LinearProgress
        variant="determinate"
        value={value}
        sx={{
          height: 8,
          borderRadius: 4,
          backgroundColor: alpha(color, 0.15),
          "& .MuiLinearProgress-bar": {
            borderRadius: 4,
            backgroundColor: color,
          },
        }}
      />
    </Box>
  );
};

const KpiEmployee = () => {
  const [kpis, setKpis] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const theme = useTheme();

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);

        // 1. Logged-in employee
        const user = JSON.parse(localStorage.getItem("hrms_user"));
        const employeeId = user?.employeeId;

        if (!employeeId) {
          setKpis([]);
          return;
        }

        const today = new Date();
        const year = today.getFullYear();
        const month = today.getMonth() + 1;

        const res = await getEmployeeKpisByMonth(employeeId, year, month);
        setKpis(res.data || []);
      } catch (err) {
        console.error("Failed to load KPIs", err);
        setKpis([]);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const filtered = kpis.filter((k) =>
    k.kpiName?.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const paginated = filtered.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage,
  );

  const total = kpis.length;
  const completed = kpis.filter((k) => k.status === 2).length;
  const totalScore = kpis.reduce((acc, curr) => acc + (curr.score || 0), 0);
  const avgScore = total > 0 ? (totalScore / total).toFixed(1) : 0;

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  /* ------------------ Render ------------------ */

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#F8FAFC",
        p: { xs: 2, md: 4 },
        fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
      }}
    >
      {/* Header */}
      <Box
        sx={{
          mb: 4,
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          justifyContent: "space-between",
          alignItems: { md: "flex-end" },
          gap: 2,
        }}
      >
        <Box>
          <Typography
            variant="h3"
            fontWeight={800}
            color="#1E293B"
            sx={{ letterSpacing: "-0.02em" }}
          >
            My Performance
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mt: 0.5 }}>
            Track your key performance indicators and goals for this month.
          </Typography>
        </Box>

        {/* Search Bar */}
        <TextField
          placeholder="Search KPIs..."
          size="small"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          sx={{
            width: { xs: "100%", md: 300 },
            "& .MuiOutlinedInput-root": {
              borderRadius: "12px",
              bgcolor: "white",
              boxShadow: "0px 2px 8px rgba(0,0,0,0.05)",
              "& fieldset": { borderColor: "transparent" },
              "&:hover fieldset": { borderColor: theme.palette.divider },
              "&.Mui-focused fieldset": {
                borderColor: theme.palette.primary.main,
                borderWidth: 1,
              },
            },
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: "text.secondary" }} />
              </InputAdornment>
            ),
          }}
        />
      </Box>

      <Grid container spacing={5} sx={{ mb: 4 }}>
        <Grid item xs={12} md={4}>
          <StatCard
            title="Total KPIs"
            value={total}
            icon={<AssignmentTurnedInIcon />}
            color={theme.palette.primary.main}
            gradient="linear-gradient(135deg, #6366F1 0%, #4338CA 100%)"
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <StatCard
            title="Completed"
            value={completed}
            icon={<EmojiEventsIcon />}
            color="#10B981"
            gradient="linear-gradient(135deg, #10B981 0%, #059669 100%)"
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <StatCard
            title="Average Score"
            value={`${avgScore}%`}
            icon={<SpeedIcon />}
            color="#F59E0B"
            gradient="linear-gradient(135deg, #F59E0B 0%, #D97706 100%)"
          />
        </Grid>
      </Grid>

      <Card>
        {loading ? (
          <Box sx={{ p: 4 }}>
            <Skeleton
              variant="rectangular"
              height={400}
              sx={{ borderRadius: 4 }}
            />
          </Box>
        ) : (
          <>
            <StyledTableContainer>
              <Table>
                <StyledTableHead>
                  <TableRow>
                    <TableCell>KPI Name</TableCell>
                    <TableCell>Target</TableCell>
                    <TableCell>Achieved</TableCell>
                    <TableCell>Weightage</TableCell>
                    <TableCell>Performance</TableCell>
                    <TableCell>Status</TableCell>
                  </TableRow>
                </StyledTableHead>

                <TableBody>
                  {paginated.length > 0 ? (
                    paginated.map((kpi) => (
                      <StyledTableRow key={kpi.id}>
                        <TableCell>
                          <Typography fontWeight={600} color="text.primary">
                            {kpi.kpiName}
                          </Typography>
                        </TableCell>
                        <TableCell>{kpi.targetValue}</TableCell>
                        <TableCell>{kpi.achievedValue}</TableCell>
                        <TableCell>{kpi.kpiWeightage}%</TableCell>
                        <TableCell>
                          <ProgressBar value={kpi.score} />
                        </TableCell>
                        <TableCell>
                          <StatusChip status={kpi.status} />
                        </TableCell>
                      </StyledTableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={7} align="center" sx={{ py: 8 }}>
                        <Typography variant="h6" color="text.secondary">
                          No KPIs found
                        </Typography>
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </StyledTableContainer>

            <TablePagination
              rowsPerPageOptions={[5, 10, 25]}
              component="div"
              count={filtered.length}
              rowsPerPage={rowsPerPage}
              page={page}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleChangeRowsPerPage}
              sx={{
                borderTop: `1px solid ${theme.palette.divider}`,
                ".MuiTablePagination-selectLabel, .MuiTablePagination-displayedRows":
                  {
                    fontSize: "0.875rem",
                  },
              }}
            />
          </>
        )}
      </Card>
    </Box>
  );
};

export default KpiEmployee;
