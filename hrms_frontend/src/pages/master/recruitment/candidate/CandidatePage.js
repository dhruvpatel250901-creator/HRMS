import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  MenuItem,
  Paper,
  Select,
  Stack,
  Typography,
  Snackbar,
  Alert as MuiAlert,
  IconButton,
  Tooltip,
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

import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import RefreshIcon from "@mui/icons-material/Refresh";
import PeopleIcon from "@mui/icons-material/People";
import EventNoteIcon from "@mui/icons-material/EventNote";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import FilterListIcon from "@mui/icons-material/FilterList";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";

import { getJobOpenings } from "../../../../api/jobOpeningApi";
import {
  getAllCandidates,
  updateCandidateStatus,
} from "../../../../api/candidateApi";
import { startOnboarding } from "../../../../api/onboardingApi";

import CandidateForm from "./CandidateForm";

const STATUS_OPTIONS = [
  { label: "Applied", value: 1, color: "info" },
  { label: "Shortlisted", value: 2, color: "primary" },
  { label: "InterviewScheduled", value: 3, color: "warning" },
  { label: "Selected", value: 4, color: "success" },
  { label: "Rejected", value: 5, color: "error" },
  { label: "Onboarded", value: 6, color: "secondary" },
];

const getStatusChip = (status) => {
  const s = STATUS_OPTIONS.find((opt) => opt.label === status);
  return s || { label: status, color: "default" };
};

const CandidatePage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const navigate = useNavigate();


  // const role = authStorage.getUser()?.role;

  const [jobOpenings, setJobOpenings] = useState([]);
  const [candidates, setCandidates] = useState([]);
  const [filterJobId, setFilterJobId] = useState("");
  const [loading, setLoading] = useState(false);

  const [openForm, setOpenForm] = useState(false);

  const [openStatus, setOpenStatus] = useState(false);
  const [confirmStatus, setConfirmStatus] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [newStatus, setNewStatus] = useState("");

  const [confirmOnboarding, setConfirmOnboarding] = useState(false);
  const [onboardingId, setOnboardingId] = useState(null);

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
    loadJobOpenings();
    loadCandidates();
    // eslint-disable-next-line
  }, []);

  const loadJobOpenings = async () => {
    try {
      const res = await getJobOpenings();
      setJobOpenings(res.data || []);
    } catch {
      showSnack("Failed to load job openings", "error");
    }
  };

  const goToInterview = (id) => {
    const role = authStorage.getUser()?.role;

    if (!role) {
      navigate("/unauthorized");
      return;
    }

    navigate(`/${role.toLowerCase()}/interviews/${id}`);
  };

  const loadCandidates = async () => {
    setLoading(true);
    try {
      const res = await getAllCandidates();
      setCandidates(res.data || []);
    } catch {
      showSnack("Failed to load candidates", "error");
    } finally {
      setLoading(false);
    }
  };

  const filteredCandidates = filterJobId
    ? candidates.filter((c) => c.jobOpeningId === parseInt(filterJobId))
    : candidates;

  const handleStatusUpdate = (candidate) => {
    setSelectedCandidate(candidate);
    const current = STATUS_OPTIONS.find((s) => s.label === candidate.status);
    setNewStatus(current ? current.value : 1);
    setOpenStatus(true);
  };

  const handleStatusSave = () => {
    if (!selectedCandidate || !newStatus) return;
    setConfirmStatus(true);
  };

  const confirmStatusUpdate = async () => {
    try {
      setLoading(true);
      await updateCandidateStatus(selectedCandidate.id, newStatus);
      setOpenStatus(false);
      setConfirmStatus(false);
      loadCandidates();
      showSnack("Candidate status updated successfully");
    } catch (err) {
      console.error(err);
      showSnack(
        err?.response?.data?.message || "Failed to update status",
        "error",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleStartOnboarding = (candidateId) => {
    setOnboardingId(candidateId);
    setConfirmOnboarding(true);
  };

  const confirmStartOnboarding = async () => {
    try {
      setLoading(true);
      await startOnboarding(onboardingId);
      loadCandidates();
      showSnack("Onboarding started successfully");
    } catch (err) {
      showSnack(
        err?.response?.data?.message || "Failed to start onboarding",
        "error",
      );
    } finally {
      setConfirmOnboarding(false);
      setOnboardingId(null);
      setLoading(false);
    }
  };

  if (loading && candidates.length === 0) {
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
              <PeopleIcon sx={{ fontSize: 40 }} />
            </Box>

            <Box flex={1}>
              <Typography
                variant="h3"
                fontWeight={800}
                fontSize={{ xs: "1.8rem", md: "2.5rem" }}
              >
                Candidates
              </Typography>
              <Typography variant="body1" sx={{ opacity: 0.9, mt: 0.5 }}>
                Manage and track job applicants.
              </Typography>
              <Chip
                icon={<PeopleIcon sx={{ color: "white !important" }} />}
                label={`${filteredCandidates.length} Total Candidates`}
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
                  onClick={loadCandidates}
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
                onClick={() => setOpenForm(true)}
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
                {isMobile ? "Add" : "Add Candidate"}
              </Button>
            </Stack>
          </Stack>
        </Paper>
      </Fade>

      <Fade in={true} timeout={800}>
        <Paper
          elevation={0}
          sx={{
            p: 2,
            mb: 3,
            borderRadius: 3,
            border: `1px solid ${theme.palette.divider}`,
            display: "flex",
            alignItems: "center",
            gap: 2,
          }}
        >
          <FilterListIcon color="action" />
          <Typography variant="body2" fontWeight={600} sx={{ minWidth: 80 }}>
            Filter by Job:
          </Typography>
          <Select
            size="small"
            value={filterJobId}
            onChange={(e) => setFilterJobId(e.target.value)}
            displayEmpty
            sx={{ flexGrow: 1, borderRadius: 2 }}
          >
            <MenuItem value="">
              <em>All Job Openings</em>
            </MenuItem>
            {jobOpenings.map((job) => (
              <MenuItem key={job.id} value={job.id}>
                {job.title}
              </MenuItem>
            ))}
          </Select>
        </Paper>
      </Fade>

      <Box maxWidth="lg" mx="auto">
        {!loading && filteredCandidates.length === 0 ? (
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
                <PeopleIcon sx={{ fontSize: 50, color: "primary.main" }} />
              </Box>
              <Typography variant="h5" fontWeight={700} gutterBottom>
                No Candidates Found
              </Typography>
              <Typography
                variant="body1"
                color="text.secondary"
                sx={{ mb: 4, maxWidth: 400, mx: "auto" }}
              >
                Start recruiting by adding your first candidate.
              </Typography>
              <Button
                variant="contained"
                size="large"
                startIcon={<AddIcon />}
                onClick={() => setOpenForm(true)}
                sx={{ borderRadius: 2 }}
              >
                Create First Candidate
              </Button>
            </Paper>
          </Fade>
        ) : (
          <Stack spacing={2}>
            {filteredCandidates.map((candidate, index) => (
              <Fade in={true} key={candidate.id} timeout={300 + index * 100}>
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
                          {candidate.fullName?.charAt(0) || "C"}
                        </Avatar>
                        <Box>
                          <Typography variant="h6" fontWeight={700}>
                            {candidate.fullName || "-"}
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
                                {candidate.email || "-"}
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
                                {candidate.phoneNumber || "-"}
                              </Typography>
                            </Stack>
                          </Stack>

                          <Stack
                            direction="row"
                            spacing={2}
                            alignItems="center"
                            mt={1}
                          >
                            <Chip
                              size="small"
                              label={getStatusChip(candidate.status).label}
                              color={getStatusChip(candidate.status).color}
                              sx={{
                                fontWeight: 700,
                                height: 24,
                                fontSize: "0.75rem",
                              }}
                            />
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
                                {candidate.appliedDate
                                  ? new Date(
                                      candidate.appliedDate.replace(
                                        /\.\d+$/,
                                        "",
                                      ) + "Z",
                                    ).toLocaleDateString()
                                  : "N/A"}
                              </Typography>
                            </Stack>
                          </Stack>
                        </Box>
                      </Box>

                      <Stack direction="row" spacing={1} alignItems="center">
                        {candidate.status === "Shortlisted" && (
                          <Button
                            size="small"
                            variant="outlined"
                            onClick={() => goToInterview(candidate.id)}
                            sx={{
                              borderRadius: 2,
                              textTransform: "none",
                              fontWeight: 600,
                            }}
                            startIcon={<EventNoteIcon />}
                          >
                            Interview
                          </Button>
                        )}
                        {candidate.status === "InterviewScheduled" && (
                          <Button
                            size="small"
                            variant="text"
                            onClick={() => goToInterview(candidate.id)}
                            sx={{
                              borderRadius: 2,
                              textTransform: "none",
                              fontWeight: 600,
                            }}
                          >
                            View Schedule
                          </Button>
                        )}
                        {candidate.status === "Selected" && (
                          <Button
                            size="small"
                            variant="contained"
                            color="success"
                            onClick={() => handleStartOnboarding(candidate.id)}
                            sx={{
                              borderRadius: 2,
                              textTransform: "none",
                              fontWeight: 700,
                              boxShadow: "0 4px 10px rgba(56, 142, 60, 0.3)",
                            }}
                            startIcon={<CheckCircleIcon />}
                          >
                            Onboard
                          </Button>
                        )}

                        {![
                          "Shortlisted",
                          "InterviewScheduled",
                          "Selected",
                        ].includes(candidate.status) && (
                          <Box sx={{ width: 90 }} />
                        )}

                        <Tooltip title="Update Status">
                          <IconButton
                            color="primary"
                            onClick={() => handleStatusUpdate(candidate)}
                            sx={{
                              bgcolor: alpha(theme.palette.primary.main, 0.05),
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
                            <EditIcon />
                          </IconButton>
                        </Tooltip>
                      </Stack>
                    </Box>
                  </CardContent>
                </Card>
              </Fade>
            ))}
          </Stack>
        )}
      </Box>

      <Dialog
        open={openForm}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: { borderRadius: { xs: 2, md: 4 }, overflow: "hidden" },
        }}
      >
        <CandidateForm
          jobOpenings={jobOpenings}
          onCancel={() => setOpenForm(false)}
          onSuccess={() => {
            setOpenForm(false);
            loadCandidates();
            showSnack("Candidate added successfully");
          }}
        />
      </Dialog>

      <Dialog
        open={openStatus}
        onClose={() => setOpenStatus(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: { borderRadius: { xs: 2, md: 4 }, overflow: "hidden" },
        }}
      >
        <DialogTitle sx={{ fontWeight: 700, mb: 2 }}>
          Update Candidate Status
        </DialogTitle>
        <DialogContent>
          <Select
            fullWidth
            value={newStatus}
            onChange={(e) => setNewStatus(e.target.value)}
            sx={{ mt: 2 }}
          >
            {STATUS_OPTIONS.map((opt) => (
              <MenuItem key={opt.value} value={opt.value}>
                {opt.label}
              </MenuItem>
            ))}
          </Select>
        </DialogContent>
        <DialogActions sx={{ p: 2, gap: 1 }}>
          <Button onClick={() => setOpenStatus(false)}>Cancel</Button>
          <Button onClick={handleStatusSave} variant="contained">
            Update
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={confirmStatus}
        onClose={() => setConfirmStatus(false)}
        fullWidth
        maxWidth="xs"
        PaperProps={{ sx: { borderRadius: 3 } }}
      >
        <DialogTitle sx={{ fontWeight: 900, textAlign: "center", pt: 3 }}>
          Confirm Update
        </DialogTitle>
        <DialogContent sx={{ textAlign: "center", pb: 1 }}>
          <Box
            sx={{
              width: 60,
              height: 60,
              borderRadius: "50%",
              bgcolor: alpha(theme.palette.primary.main, 0.1),
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mx: "auto",
              mb: 2,
            }}
          >
            <CheckCircleOutlineIcon
              sx={{ fontSize: 30, color: "primary.main" }}
            />
          </Box>
          <Typography color="text.secondary">
            Are you sure you want to change status to{" "}
            <b>{STATUS_OPTIONS.find((s) => s.value === newStatus)?.label}</b>?
          </Typography>
        </DialogContent>
        <DialogActions sx={{ justifyContent: "center", pb: 3, gap: 1 }}>
          <Button
            onClick={() => setConfirmStatus(false)}
            sx={{ borderRadius: 2, color: "text.secondary" }}
          >
            Cancel
          </Button>
          <Button
            onClick={confirmStatusUpdate}
            variant="contained"
            sx={{ borderRadius: 2, px: 3 }}
          >
            Confirm
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={confirmOnboarding}
        onClose={() => setConfirmOnboarding(false)}
        fullWidth
        maxWidth="xs"
        PaperProps={{ sx: { borderRadius: 3 } }}
      >
        <DialogTitle sx={{ fontWeight: 900, textAlign: "center", pt: 3 }}>
          Start Onboarding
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
            Are you sure you want to start onboarding for this candidate?
          </Typography>
        </DialogContent>
        <DialogActions sx={{ justifyContent: "center", pb: 3, gap: 1 }}>
          <Button
            onClick={() => setConfirmOnboarding(false)}
            sx={{ borderRadius: 2, color: "text.secondary" }}
          >
            Cancel
          </Button>
          <Button
            onClick={confirmStartOnboarding}
            variant="contained"
            color="success"
            sx={{
              borderRadius: 2,
              px: 3,
              boxShadow: "0 4px 10px rgba(56, 142, 60, 0.3)",
            }}
          >
            Start Onboarding
          </Button>
        </DialogActions>
      </Dialog>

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

export default CandidatePage;
