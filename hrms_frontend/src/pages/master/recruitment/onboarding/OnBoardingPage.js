import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Chip,
  Paper,
  Stack,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Snackbar,
  Alert as MuiAlert,
  Tooltip,
  IconButton,
  Skeleton,
  useTheme,
  useMediaQuery,
  Fade,
  Card,
  CardContent,
  alpha,
  Avatar,
} from "@mui/material";

import { authStorage } from "../../../../utils/authStorage";
import VisibilityIcon from "@mui/icons-material/Visibility";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import RefreshIcon from "@mui/icons-material/Refresh";
import GroupAddIcon from "@mui/icons-material/GroupAdd";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import AssignmentIcon from "@mui/icons-material/Assignment";
import { useNavigate } from "react-router-dom";

import {
  getOnboardings,
  completeOnboarding,
} from "../../../../api/onboardingApi";
import { getAllCandidates } from "../../../../api/candidateApi";

const StatusChip = ({ status }) => {
  if (status === "Completed")
    return (
      <Chip
        label="Completed"
        color="success"
        size="small"
        sx={{ fontWeight: 700, height: 24, fontSize: "0.75rem" }}
      />
    );
  return (
    <Chip
      label="In Progress"
      color="warning"
      size="small"
      sx={{ fontWeight: 700, height: 24, fontSize: "0.75rem" }}
    />
  );
};

const OnboardingPage = () => {
  const theme = useTheme();
  //eslint-disable-next-line
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const navigate = useNavigate();

  const goToTasks = (onboardingId) => {
    const role = authStorage.getUser()?.role;

    if (!role) {
      navigate("/unauthorized");
      return;
    }

    navigate(`/${role.toLowerCase()}/onboarding/${onboardingId}/tasks`);
  };
  const [onboardings, setOnboardings] = useState([]);
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(false);
  const [confirmComplete, setConfirmComplete] = useState(false);
  const [selectedOnboardingId, setSelectedOnboardingId] = useState(null);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const showSnack = (message, severity = "success") => {
    setSnackbar({ open: true, message, severity });
  };

  const closeSnack = () => setSnackbar((p) => ({ ...p, open: false }));

  useEffect(() => {
    loadData();
    // eslint-disable-next-line
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [onboardingRes, candidateRes] = await Promise.all([
        getOnboardings(),
        getAllCandidates(),
      ]);
      setOnboardings(onboardingRes.data || []);
      setCandidates(candidateRes.data || []);
    } catch {
      showSnack("Failed to load onboarding data", "error");
    } finally {
      setLoading(false);
    }
  };

  const getCandidate = (candidateId) =>
    candidates.find((c) => c.id === candidateId);

  const handleComplete = (id) => {
    setSelectedOnboardingId(id);
    setConfirmComplete(true);
  };

  const confirmCompleteOnboarding = async () => {
    try {
      await completeOnboarding(selectedOnboardingId);
      showSnack("Onboarding completed successfully");
      loadData();
    } catch {
      showSnack("Failed to complete onboarding", "error");
    } finally {
      setConfirmComplete(false);
      setSelectedOnboardingId(null);
    }
  };

  if (loading && onboardings.length === 0) {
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
              <GroupAddIcon sx={{ fontSize: 40 }} />
            </Box>

            <Box flex={1}>
              <Typography
                variant="h3"
                fontWeight={800}
                fontSize={{ xs: "1.8rem", md: "2.5rem" }}
              >
                Onboarding
              </Typography>
              <Typography variant="body1" sx={{ opacity: 0.9, mt: 0.5 }}>
                Track and manage employee onboarding processes.
              </Typography>
              <Chip
                icon={<AssignmentIcon sx={{ color: "white !important" }} />}
                label={`${onboardings.length} Total Onboardings`}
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
                  onClick={loadData}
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
            </Stack>
          </Stack>
        </Paper>
      </Fade>

      {/* Content Section */}
      <Box maxWidth="lg" mx="auto">
        {!loading && onboardings.length === 0 ? (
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
                <GroupAddIcon sx={{ fontSize: 50, color: "primary.main" }} />
              </Box>
              <Typography variant="h5" fontWeight={700} gutterBottom>
                No Onboardings Found
              </Typography>
              <Typography
                variant="body1"
                color="text.secondary"
                sx={{ mb: 4, maxWidth: 400, mx: "auto" }}
              >
                Onboardings will appear here once started from the candidates
                section.
              </Typography>
            </Paper>
          </Fade>
        ) : (
          <Stack spacing={2}>
            {onboardings.map((row, index) => {
              const candidate = getCandidate(row.candidateId);
              return (
                <Fade in={true} key={row.id} timeout={300 + index * 100}>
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
                            {candidate?.fullName?.charAt(0) || "C"}
                          </Avatar>
                          <Box>
                            <Typography variant="h6" fontWeight={700}>
                              {candidate?.fullName || "-"}
                            </Typography>

                            <Stack
                              direction="row"
                              spacing={2}
                              alignItems="center"
                              mt={0.5}
                            >
                              <Stack
                                direction="row"
                                spacing={0.5}
                                alignItems="center"
                              >
                                <EmailIcon
                                  sx={{ fontSize: 16, color: "text.secondary" }}
                                />
                                <Typography
                                  variant="body2"
                                  color="text.secondary"
                                >
                                  {candidate?.email || "-"}
                                </Typography>
                              </Stack>
                              <Stack
                                direction="row"
                                spacing={0.5}
                                alignItems="center"
                                sx={{ display: { xs: "none", md: "flex" } }}
                              >
                                <PhoneIcon
                                  sx={{ fontSize: 16, color: "text.secondary" }}
                                />
                                <Typography
                                  variant="body2"
                                  color="text.secondary"
                                >
                                  {candidate?.phoneNumber || "-"}
                                </Typography>
                              </Stack>
                            </Stack>

                            <Stack
                              direction="row"
                              spacing={2}
                              alignItems="center"
                              mt={1}
                            >
                              <StatusChip status={row.status} />
                              <Stack
                                direction="row"
                                spacing={0.5}
                                alignItems="center"
                              >
                                <CalendarTodayIcon
                                  sx={{ fontSize: 14, color: "text.disabled" }}
                                />
                                <Typography
                                  variant="caption"
                                  color="text.disabled"
                                >
                                  Started:{" "}
                                  {row.startDate
                                    ? new Date(
                                        row.startDate,
                                      ).toLocaleDateString()
                                    : "N/A"}
                                </Typography>
                              </Stack>
                            </Stack>
                          </Box>
                        </Box>

                        <Stack direction="row" spacing={1} alignItems="center">
                          <Tooltip title="View Tasks">
                            <Button
                              size="small"
                              variant="outlined"
                              onClick={() => goToTasks(row.id)}
                              sx={{
                                borderRadius: 2,
                                textTransform: "none",
                                fontWeight: 600,
                              }}
                              startIcon={<VisibilityIcon />}
                            >
                              View Tasks
                            </Button>
                          </Tooltip>
                          {row.status !== "Completed" && (
                            <Tooltip title="Complete Onboarding">
                              <Button
                                size="small"
                                variant="contained"
                                color="success"
                                onClick={() => handleComplete(row.id)}
                                sx={{
                                  borderRadius: 2,
                                  textTransform: "none",
                                  fontWeight: 700,
                                  boxShadow:
                                    "0 4px 10px rgba(56, 142, 60, 0.3)",
                                }}
                                startIcon={<CheckCircleIcon />}
                              >
                                Complete
                              </Button>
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

      {/* Confirmation Dialog for Completing Onboarding */}
      <Dialog
        open={confirmComplete}
        onClose={() => setConfirmComplete(false)}
        PaperProps={{
          sx: { borderRadius: 3, p: 1 },
        }}
      >
        <DialogTitle sx={{ fontWeight: 700, textAlign: "center", pt: 3 }}>
          Confirm Complete
        </DialogTitle>
        <DialogContent sx={{ textAlign: "center", pb: 1 }}>
          <Box
            sx={{
              width: 60,
              height: 60,
              borderRadius: "50%",
              bgcolor: alpha(theme.palette.success.main, 0.1),
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mx: "auto",
              mb: 2,
            }}
          >
            <CheckCircleOutlineIcon
              sx={{ fontSize: 30, color: "success.main" }}
            />
          </Box>
          <Typography color="text.secondary">
            Are you sure you want to mark this onboarding as completed?
          </Typography>
        </DialogContent>
        <DialogActions sx={{ justifyContent: "center", pb: 3, gap: 1 }}>
          <Button
            onClick={() => setConfirmComplete(false)}
            sx={{ borderRadius: 2, color: "text.secondary" }}
          >
            Cancel
          </Button>
          <Button
            onClick={confirmCompleteOnboarding}
            variant="contained"
            color="success"
            sx={{
              borderRadius: 2,
              px: 3,
              boxShadow: "0 4px 10px rgba(56, 142, 60, 0.3)",
            }}
          >
            Complete
          </Button>
        </DialogActions>
      </Dialog>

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
};

export default OnboardingPage;
