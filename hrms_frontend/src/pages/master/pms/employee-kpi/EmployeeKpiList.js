import React, { useEffect, useState } from "react";
import {
  Box,
  Paper,
  Typography,
  Button,
  Chip,
  Stack,
  IconButton,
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
  Avatar,
  LinearProgress,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import LockIcon from "@mui/icons-material/Lock";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import RefreshIcon from "@mui/icons-material/Refresh";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import PersonIcon from "@mui/icons-material/Person";
import FlagIcon from "@mui/icons-material/Flag";

import {
  getEmployeeKpis,
  finalizeEmployeeKpi,
} from "../../../../api/employeeKpiApi";

import EmployeeKpiAssignForm from "./EmployeeKpiAssignForm";
import EmployeeKpiUpdateForm from "./EmployeeKpiUpdateForm";
import EmployeeKpiFinalizeDialog from "./EmployeeKpiFinalizeDialog";

/* 🔒 Backend enum mapping */
const EMPLOYEE_KPI_STATUS = {
  DRAFT: 1,
  FINALIZED: 2,
};

export default function EmployeeKpiList() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  const [assignOpen, setAssignOpen] = useState(false);
  const [updateRow, setUpdateRow] = useState(null);
  const [finalizeRow, setFinalizeRow] = useState(null);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const showSnack = (message, severity = "success") => {
    setSnackbar({ open: true, message, severity });
  };

  const closeSnack = () => setSnackbar((p) => ({ ...p, open: false }));

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await getEmployeeKpis();
      setRows(res.data || []);
    } catch (err) {
      console.error("Failed to fetch KPIs:", err);
      showSnack("Failed to load employee KPIs", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line
  }, []);

  /* ✅ Finalize only AFTER remarks */
  const handleFinalizeSubmit = async (remarks) => {
    try {
      await finalizeEmployeeKpi(finalizeRow.id, remarks);
      setFinalizeRow(null);
      fetchData();
      showSnack("Employee KPI finalized successfully");
    } catch (err) {
      console.error("Finalize failed:", err);
      showSnack("Failed to finalize employee KPI", "error");
    }
  };

  const draftCount = rows.filter(
    (r) => r.status === EMPLOYEE_KPI_STATUS.DRAFT,
  ).length;
  const finalizedCount = rows.filter(
    (r) => r.status === EMPLOYEE_KPI_STATUS.FINALIZED,
  ).length;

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
          height={200}
          sx={{ borderRadius: 4, mb: 4 }}
        />
        <Stack spacing={2}>
          {[1, 2, 3].map((i) => (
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
      {/* Header Section */}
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
              <TrendingUpIcon sx={{ fontSize: 40 }} />
            </Box>

            <Box flex={1}>
              <Typography
                variant="h3"
                fontWeight={800}
                fontSize={{ xs: "1.8rem", md: "2.5rem" }}
              >
                Employee KPIs
              </Typography>
              <Typography variant="body1" sx={{ opacity: 0.9, mt: 0.5 }}>
                Assign and monitor employee performance indicators
              </Typography>
              <Stack direction="row" spacing={2} mt={2}>
                <Chip
                  icon={<FlagIcon sx={{ color: "white !important" }} />}
                  label={`${draftCount} Draft`}
                  sx={{
                    bgcolor: "rgba(255,255,255,0.2)",
                    color: "white",
                    fontWeight: 600,
                  }}
                />
                <Chip
                  icon={<CheckCircleIcon sx={{ color: "white !important" }} />}
                  label={`${finalizedCount} Finalized`}
                  sx={{
                    bgcolor: "rgba(255,255,255,0.2)",
                    color: "white",
                    fontWeight: 600,
                  }}
                />
              </Stack>
            </Box>

            <Stack
              direction="row"
              spacing={2}
              sx={{ width: { xs: "100%", md: "auto" } }}
            >
              <Tooltip title="Refresh Data">
                <IconButton
                  onClick={fetchData}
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
                onClick={() => setAssignOpen(true)}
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
                {isMobile ? "Add" : "Assign KPI"}
              </Button>
            </Stack>
          </Stack>
        </Paper>
      </Fade>

      {/* Content Section */}
      <Box maxWidth="lg" mx="auto">
        {!loading && rows.length === 0 ? (
          <Fade in={true}>
            <Paper
              sx={{
                p: 8,
                borderRadius: 4,
                textAlign: "center",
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
                <TrendingUpIcon sx={{ fontSize: 50, color: "primary.main" }} />
              </Box>
              <Typography variant="h5" fontWeight={700} gutterBottom>
                No Employee KPIs Found
              </Typography>
              <Typography
                variant="body1"
                color="text.secondary"
                sx={{ mb: 4, maxWidth: 400, mx: "auto" }}
              >
                Assign KPIs to employees to start tracking their performance.
              </Typography>
              <Button
                variant="contained"
                size="large"
                startIcon={<AddIcon />}
                onClick={() => setAssignOpen(true)}
                sx={{ borderRadius: 2 }}
              >
                Assign First KPI
              </Button>
            </Paper>
          </Fade>
        ) : (
          <Stack spacing={2}>
            {rows.map((r, index) => {
              const progress =
                r.targetValue > 0 ? (r.achievedValue / r.targetValue) * 100 : 0;

              return (
                <Fade in={true} key={r.id} timeout={300 + index * 100}>
                  <Card
                    elevation={0}
                    sx={{
                      borderRadius: 3,
                      border: `1px solid ${theme.palette.divider}`,
                      transition: "all 0.3s ease",
                      "&:hover": {
                        transform: "translateY(-3px)",
                        boxShadow: theme.shadows[4],
                        borderColor: theme.palette.primary.light,
                      },
                    }}
                  >
                    <CardContent sx={{ p: { xs: 2, md: 3 } }}>
                      <Box
                        display="flex"
                        justifyContent="space-between"
                        alignItems="center"
                      >
                        <Box display="flex" alignItems="center" gap={3}>
                          <Avatar
                            sx={{
                              width: 56,
                              height: 56,
                              bgcolor: alpha(theme.palette.primary.main, 0.1),
                              color: "primary.main",
                              fontSize: 24,
                              fontWeight: 700,
                            }}
                          >
                            <PersonIcon />
                          </Avatar>
                          <Box>
                            <Typography variant="h6" fontWeight={700}>
                              {r.employeeName}
                            </Typography>

                            <Stack
                              direction="row"
                              spacing={2}
                              alignItems="center"
                              mt={0.5}
                            >
                              <Chip
                                size="small"
                                label={r.kpiName}
                                sx={{
                                  fontWeight: 600,
                                  height: 24,
                                  fontSize: "0.75rem",
                                }}
                              />
                              <Typography
                                variant="body2"
                                color="text.secondary"
                              >
                                {r.kpiWeightage}% weightage
                              </Typography>
                            </Stack>

                            <Stack
                              direction="row"
                              spacing={3}
                              alignItems="center"
                              mt={1.5}
                            >
                              <Box>
                                <Typography
                                  variant="caption"
                                  color="text.disabled"
                                >
                                  Target
                                </Typography>
                                <Typography variant="body2" fontWeight={700}>
                                  {r.targetValue}
                                </Typography>
                              </Box>
                              <Box>
                                <Typography
                                  variant="caption"
                                  color="text.disabled"
                                >
                                  Achieved
                                </Typography>
                                <Typography
                                  variant="body2"
                                  fontWeight={700}
                                  color={
                                    r.achievedValue >= r.targetValue
                                      ? "success.main"
                                      : "text.primary"
                                  }
                                >
                                  {r.achievedValue}
                                </Typography>
                              </Box>
                              <Box>
                                <Typography
                                  variant="caption"
                                  color="text.disabled"
                                >
                                  Score
                                </Typography>
                                <Typography
                                  variant="body2"
                                  fontWeight={800}
                                  color="primary.main"
                                >
                                  {r.score}
                                </Typography>
                              </Box>
                              <Box sx={{ minWidth: 100 }}>
                                <Typography
                                  variant="caption"
                                  color="text.disabled"
                                >
                                  Progress
                                </Typography>
                                <Box
                                  sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 1,
                                  }}
                                >
                                  <LinearProgress
                                    variant="determinate"
                                    value={Math.min(progress, 100)}
                                    sx={{
                                      flexGrow: 1,
                                      height: 8,
                                      borderRadius: 4,
                                      bgcolor: alpha(
                                        theme.palette.primary.main,
                                        0.1,
                                      ),
                                      "& .MuiLinearProgress-bar": {
                                        borderRadius: 4,
                                        bgcolor:
                                          progress >= 100
                                            ? "success.main"
                                            : "primary.main",
                                      },
                                    }}
                                  />
                                  <Typography
                                    variant="caption"
                                    fontWeight={600}
                                  >
                                    {Math.round(progress)}%
                                  </Typography>
                                </Box>
                              </Box>
                            </Stack>
                          </Box>
                        </Box>

                        <Stack direction="row" spacing={2} alignItems="center">
                          <Stack direction="row" spacing={1}>
                            <Chip
                              label={
                                r.status === EMPLOYEE_KPI_STATUS.DRAFT
                                  ? "Draft"
                                  : "Finalized"
                              }
                              size="small"
                              icon={
                                r.status === EMPLOYEE_KPI_STATUS.DRAFT ? (
                                  <FlagIcon />
                                ) : (
                                  <CheckCircleIcon />
                                )
                              }
                              sx={{
                                fontWeight: 700,
                                borderRadius: 2,
                                bgcolor:
                                  r.status === EMPLOYEE_KPI_STATUS.DRAFT
                                    ? alpha(theme.palette.warning.main, 0.1)
                                    : alpha(theme.palette.success.main, 0.1),
                                color:
                                  r.status === EMPLOYEE_KPI_STATUS.DRAFT
                                    ? theme.palette.warning.main
                                    : theme.palette.success.main,
                                border: `1px solid ${
                                  r.status === EMPLOYEE_KPI_STATUS.DRAFT
                                    ? alpha(theme.palette.warning.main, 0.3)
                                    : alpha(theme.palette.success.main, 0.3)
                                }`,
                              }}
                            />
                            <Chip
                              label={`${r.month} ${r.year}`}
                              size="small"
                              sx={{ fontWeight: 600, borderRadius: 2 }}
                            />
                          </Stack>

                          {r.status === EMPLOYEE_KPI_STATUS.DRAFT ? (
                            <Stack direction="row" spacing={1}>
                              <Tooltip title="Update KPI">
                                <IconButton
                                  onClick={() => setUpdateRow(r)}
                                  sx={{
                                    bgcolor: alpha(
                                      theme.palette.primary.main,
                                      0.08,
                                    ),
                                    color: theme.palette.primary.main,
                                    borderRadius: 2,
                                    "&:hover": {
                                      bgcolor: theme.palette.primary.main,
                                      color: "white",
                                      transform: "scale(1.1)",
                                      boxShadow:
                                        "0 4px 12px rgba(25, 118, 210, 0.4)",
                                    },
                                    transition: "all 0.2s ease",
                                  }}
                                >
                                  <EditIcon />
                                </IconButton>
                              </Tooltip>

                              <Tooltip title="Finalize KPI">
                                <IconButton
                                  onClick={() => setFinalizeRow(r)}
                                  sx={{
                                    bgcolor: alpha(
                                      theme.palette.success.main,
                                      0.08,
                                    ),
                                    color: theme.palette.success.main,
                                    borderRadius: 2,
                                    "&:hover": {
                                      bgcolor: theme.palette.success.main,
                                      color: "white",
                                      transform: "scale(1.1)",
                                      boxShadow:
                                        "0 4px 12px rgba(56, 142, 60, 0.4)",
                                    },
                                    transition: "all 0.2s ease",
                                  }}
                                >
                                  <CheckCircleIcon />
                                </IconButton>
                              </Tooltip>
                            </Stack>
                          ) : (
                            <Tooltip title="Finalized">
                              <IconButton disabled>
                                <LockIcon color="disabled" />
                              </IconButton>
                            </Tooltip>
                          )}
                        </Stack>
                      </Box>
                    </CardContent>
                  </Card>
                </Fade>
              );
            })}
          </Stack>
        )}
      </Box>

      {/* ASSIGN KPI */}
      <EmployeeKpiAssignForm
        open={assignOpen}
        onClose={() => setAssignOpen(false)}
        onSuccess={() => {
          fetchData();
          showSnack("Employee KPI assigned successfully");
        }}
      />

      {/* UPDATE KPI */}
      <EmployeeKpiUpdateForm
        row={updateRow}
        onClose={() => setUpdateRow(null)}
        onSuccess={() => {
          fetchData();
          showSnack("Employee KPI updated successfully");
        }}
      />

      {/* FINALIZE WITH REMARKS */}
      <EmployeeKpiFinalizeDialog
        open={Boolean(finalizeRow)}
        onClose={() => setFinalizeRow(null)}
        onSubmit={handleFinalizeSubmit}
      />

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={closeSnack}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <MuiAlert
          onClose={closeSnack}
          severity={snackbar.severity}
          variant="filled"
          sx={{ width: "100%", borderRadius: 2, boxShadow: 6, fontWeight: 600 }}
        >
          {snackbar.message}
        </MuiAlert>
      </Snackbar>
    </Box>
  );
}
