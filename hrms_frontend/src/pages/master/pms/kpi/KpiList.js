import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Chip,
  Paper,
  Stack,
  Typography,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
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
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import BlockIcon from "@mui/icons-material/Block";
import RefreshIcon from "@mui/icons-material/Refresh";
import AssessmentIcon from "@mui/icons-material/Assessment";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";

import KpiForm from "./KpiForm";
import { getKpis, disableKpi } from "../../../../api/kpiApi";

const KpiList = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [kpis, setKpis] = useState([]);
  const [loading, setLoading] = useState(false);
  //eslint-disable-next-line
  const [openForm, setOpenForm] = useState(false);
  //eslint-disable-next-line
  const [selectedId, setSelectedId] = useState(null);
  const [confirmDisable, setConfirmDisable] = useState(false);
  const [disableId, setDisableId] = useState(null);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const showSnack = (message, severity = "success") => {
    setSnackbar({ open: true, message, severity });
  };

  const closeSnack = () => setSnackbar((p) => ({ ...p, open: false }));

  const fetchKpis = async () => {
    setLoading(true);
    try {
      const res = await getKpis();
      setKpis(res.data || []);
    } catch {
      showSnack("Failed to load KPIs", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchKpis();
    // eslint-disable-next-line
  }, []);

  const handleDisable = (id) => {
    setDisableId(id);
    setConfirmDisable(true);
  };

  const confirmDisableKpi = async () => {
    try {
      await disableKpi(disableId);
      showSnack("KPI disabled successfully");
      fetchKpis();
    } catch {
      showSnack("Failed to disable KPI", "error");
    } finally {
      setConfirmDisable(false);
      setDisableId(null);
    }
  };

  if (loading && kpis.length === 0) {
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
              <AssessmentIcon sx={{ fontSize: 40 }} />
            </Box>

            <Box flex={1}>
              <Typography
                variant="h3"
                fontWeight={800}
                fontSize={{ xs: "1.8rem", md: "2.5rem" }}
              >
                KPIs
              </Typography>
              <Typography variant="body1" sx={{ opacity: 0.9, mt: 0.5 }}>
                Manage and track performance indicators.
              </Typography>
              <Chip
                icon={<AssessmentIcon sx={{ color: "white !important" }} />}
                label={`${kpis.length} Total KPIs`}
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
              direction="row"
              spacing={2}
              sx={{ width: { xs: "100%", md: "auto" } }}
            >
              <Tooltip title="Refresh Data">
                <IconButton
                  onClick={fetchKpis}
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
                onClick={() => {
                  setSelectedId(null);
                  setOpenForm(true);
                }}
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
                {isMobile ? "Add" : "Add KPI"}
              </Button>
            </Stack>
          </Stack>
        </Paper>
      </Fade>

      {/* Content Section */}
      <Box maxWidth="lg" mx="auto">
        {!loading && kpis.length === 0 ? (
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
                <AssessmentIcon sx={{ fontSize: 50, color: "primary.main" }} />
              </Box>
              <Typography variant="h5" fontWeight={700} gutterBottom>
                No KPIs Found
              </Typography>
              <Typography
                variant="body1"
                color="text.secondary"
                sx={{ mb: 4, maxWidth: 400, mx: "auto" }}
              >
                Create KPIs to start tracking employee performance.
              </Typography>
              <Button
                variant="contained"
                size="large"
                startIcon={<AddIcon />}
                onClick={() => setOpenForm(true)}
                sx={{ borderRadius: 2 }}
              >
                Create First KPI
              </Button>
            </Paper>
          </Fade>
        ) : (
          <Stack spacing={2}>
            {kpis.map((kpi, index) => (
              <Fade in={true} key={kpi.id} timeout={300 + index * 100}>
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
                          {kpi.name?.charAt(0).toUpperCase() || "K"}
                        </Avatar>
                        <Box>
                          <Typography variant="h6" fontWeight={700}>
                            {kpi.name}
                          </Typography>

                          <Stack
                            direction="row"
                            spacing={2}
                            alignItems="center"
                            mt={1}
                          >
                            <Stack
                              direction="row"
                              spacing={1}
                              alignItems="center"
                            >
                              <Box
                                sx={{
                                  width: 60,
                                  height: 8,
                                  borderRadius: 4,
                                  bgcolor: alpha(
                                    theme.palette.primary.main,
                                    0.1,
                                  ),
                                  overflow: "hidden",
                                }}
                              >
                                <Box
                                  sx={{
                                    width: `${kpi.weightage}%`,
                                    height: "100%",
                                    borderRadius: 4,
                                    background: `linear-gradient(90deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.light} 100%)`,
                                  }}
                                />
                              </Box>
                              <Typography
                                variant="body2"
                                fontWeight={700}
                                color="primary.main"
                              >
                                {kpi.weightage}%
                              </Typography>
                            </Stack>
                          </Stack>
                        </Box>
                      </Box>

                      <Stack direction="row" spacing={1} alignItems="center">
                        <Chip
                          icon={
                            kpi.isActive ? <CheckCircleIcon /> : <CancelIcon />
                          }
                          label={kpi.isActive ? "Active" : "Inactive"}
                          size="small"
                          sx={{
                            fontWeight: 700,
                            borderRadius: 2,
                            bgcolor: kpi.isActive
                              ? alpha(theme.palette.success.main, 0.1)
                              : alpha(theme.palette.error.main, 0.1),
                            color: kpi.isActive
                              ? theme.palette.success.main
                              : theme.palette.error.main,
                            border: `1px solid ${
                              kpi.isActive
                                ? alpha(theme.palette.success.main, 0.3)
                                : alpha(theme.palette.error.main, 0.3)
                            }`,
                          }}
                        />

                        {kpi.isActive && (
                          <Tooltip title="Disable KPI">
                            <IconButton
                              onClick={() => handleDisable(kpi.id)}
                              sx={{
                                bgcolor: alpha(theme.palette.error.main, 0.08),
                                color: theme.palette.error.main,
                                borderRadius: 2,
                                "&:hover": {
                                  bgcolor: theme.palette.error.main,
                                  color: "white",
                                  transform: "scale(1.1)",
                                  boxShadow:
                                    "0 4px 12px rgba(244, 67, 54, 0.4)",
                                },
                                transition: "all 0.2s ease",
                              }}
                            >
                              <BlockIcon />
                            </IconButton>
                          </Tooltip>
                        )}
                      </Stack>
                    </Box>
                  </CardContent>
                </Card>
              </Fade>
            ))}
          </Stack>
        )}
      </Box>

      {/* Confirmation Dialog for Disabling KPI */}
      <Dialog
        open={confirmDisable}
        onClose={() => setConfirmDisable(false)}
        PaperProps={{
          sx: { borderRadius: 3, p: 1 },
        }}
      >
        <DialogTitle sx={{ fontWeight: 700, textAlign: "center", pt: 3 }}>
          Confirm Disable KPI
        </DialogTitle>
        <DialogContent sx={{ textAlign: "center", pb: 1 }}>
          <Box
            sx={{
              width: 60,
              height: 60,
              borderRadius: "50%",
              bgcolor: alpha(theme.palette.error.main, 0.1),
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mx: "auto",
              mb: 2,
            }}
          >
            <CancelIcon sx={{ fontSize: 30, color: "error.main" }} />
          </Box>
          <Typography color="text.secondary">
            Are you sure you want to disable this KPI? This action can be
            reversed later.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ justifyContent: "center", pb: 3, gap: 1 }}>
          <Button
            onClick={() => setConfirmDisable(false)}
            sx={{ borderRadius: 2, color: "text.secondary" }}
          >
            Cancel
          </Button>
          <Button
            onClick={confirmDisableKpi}
            variant="contained"
            color="error"
            sx={{
              borderRadius: 2,
              px: 3,
              boxShadow: "0 4px 10px rgba(244, 67, 54, 0.3)",
            }}
          >
            Disable
          </Button>
        </DialogActions>
      </Dialog>

      <KpiForm
        open={openForm}
        onClose={() => setOpenForm(false)}
        kpiId={selectedId}
        onSuccess={() => {
          fetchKpis();
          showSnack("KPI saved successfully");
        }}
      />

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
};

export default KpiList;
