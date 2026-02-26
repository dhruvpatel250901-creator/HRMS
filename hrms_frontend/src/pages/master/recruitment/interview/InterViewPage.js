import React, { useEffect, useState } from "react";
import {
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Paper,
  Stack,
  Typography,
  Snackbar,
  Alert as MuiAlert,
  Tooltip,
  IconButton,
  Skeleton,
  Box,
  useTheme,
  useMediaQuery,
  Fade,
  Card,
  CardContent,
  alpha,
  Avatar,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import EventIcon from "@mui/icons-material/Event";
import RefreshIcon from "@mui/icons-material/Refresh";
import VideoCallIcon from "@mui/icons-material/VideoCall";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import NotesIcon from "@mui/icons-material/Notes";
import ScheduleIcon from "@mui/icons-material/Schedule";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import { useParams } from "react-router-dom";

import { getInterviewsByCandidate } from "../../../../api/interviewApi";
// import InterviewForm from "./InterViewForm";
import InterviewForm from "./InterViewForm";

const InterviewPage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const { candidateId } = useParams();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [openForm, setOpenForm] = useState(false);
  const [confirmSchedule, setConfirmSchedule] = useState(false);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const showSnack = (message, severity = "success") => {
    setSnackbar({ open: true, message, severity });
  };

  const closeSnack = () => setSnackbar((p) => ({ ...p, open: false }));

  const loadInterviews = async () => {
    setLoading(true);
    try {
      const res = await getInterviewsByCandidate(candidateId);
      setRows(res.data || []);
    } catch {
      showSnack("Failed to load interviews", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadInterviews();
    // eslint-disable-next-line
  }, [candidateId]);

  const handleSchedule = () => {
    setConfirmSchedule(true);
  };

  const confirmScheduleInterview = () => {
    setOpenForm(true);
    setConfirmSchedule(false);
  };

  if (loading && rows.length === 0) {
    return (
      <Box sx={{ p: { xs: 2, md: 4 }, minHeight: "100vh", bgcolor: "background.default" }}>
        <Skeleton variant="rectangular" height={200} sx={{ borderRadius: 4, mb: 4 }} />
        <Stack spacing={2}>
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} variant="rectangular" height={120} sx={{ borderRadius: 3 }} />
          ))}
        </Stack>
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default", py: 4, px: { xs: 2, md: 4 } }}>
      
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
          <Box sx={{ position: "absolute", right: -50, top: -50, width: 200, height: 200, borderRadius: "50%", bgcolor: "white", opacity: 0.05 }} />
          <Box sx={{ position: "absolute", left: "30%", bottom: -30, width: 100, height: 100, borderRadius: "50%", bgcolor: "white", opacity: 0.05 }} />

          <Stack direction={{ xs: "column", md: "row" }} alignItems={{ xs: "flex-start", md: "center" }} spacing={3}>
            <Box sx={{ p: 2, borderRadius: 3, bgcolor: "rgba(255,255,255,0.2)", backdropFilter: "blur(10px)", display: "flex" }}>
              <EventIcon sx={{ fontSize: 40 }} />
            </Box>

            <Box flex={1}>
              <Typography variant="h3" fontWeight={800} fontSize={{ xs: "1.8rem", md: "2.5rem" }}>
                Interviews
              </Typography>
              <Typography variant="body1" sx={{ opacity: 0.9, mt: 0.5 }}>
                Schedule and manage interviews for this candidate.
              </Typography>
              <Chip 
                icon={<ScheduleIcon sx={{ color: "white !important" }} />}
                label={`${rows.length} Total Interviews`}
                sx={{ mt: 2, bgcolor: "rgba(255,255,255,0.2)", color: "white", fontWeight: 600, backdropFilter: "blur(5px)" }}
              />
            </Box>

            <Stack direction="row" spacing={2} sx={{ width: { xs: "100%", md: "auto" } }}>
              <Tooltip title="Refresh Data">
                <IconButton
                  onClick={loadInterviews}
                  sx={{
                    bgcolor: "white",
                    color: theme.palette.primary.main,
                    "&:hover": { bgcolor: "grey.100", transform: "rotate(180deg)" },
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
                onClick={handleSchedule}
                sx={{
                  borderRadius: 2,
                  px: 3,
                  py: 1.5,
                  bgcolor: "white",
                  color: theme.palette.primary.main,
                  fontWeight: 700,
                  boxShadow: "0 4px 14px rgba(0,0,0,0.2)",
                  "&:hover": { bgcolor: "grey.100", transform: "translateY(-2px)", boxShadow: "0 6px 20px rgba(0,0,0,0.25)" },
                  transition: "all 0.3s ease",
                }}
              >
                {isMobile ? "Add" : "Schedule Interview"}
              </Button>
            </Stack>
          </Stack>
        </Paper>
      </Fade>

      <Box maxWidth="lg" mx="auto">
        
        {!loading && rows.length === 0 ? (
          <Fade in={true}>
            <Paper sx={{ p: 8, borderRadius: 4, textAlign: "center", border: `2px dashed ${theme.palette.divider}` }}>
              <Box sx={{ width: 100, height: 100, borderRadius: "50%", bgcolor: alpha(theme.palette.primary.main, 0.1), display: "flex", alignItems: "center", justifyContent: "center", mx: "auto", mb: 3 }}>
                <EventIcon sx={{ fontSize: 50, color: "primary.main" }} />
              </Box>
              <Typography variant="h5" fontWeight={700} gutterBottom>No Interviews Found</Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 4, maxWidth: 400, mx: "auto" }}>
                Schedule an interview to track candidate progress.
              </Typography>
              <Button variant="contained" size="large" startIcon={<AddIcon />} onClick={handleSchedule} sx={{ borderRadius: 2 }}>
                Schedule First Interview
              </Button>
            </Paper>
          </Fade>
        ) : (
          <Stack spacing={2}>
            {rows.map((row, index) => (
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
                    <Box display="flex" justifyContent="space-between" alignItems="center">
                      <Box display="flex" alignItems="center" gap={3}>
                        <Avatar sx={{ width: 56, height: 56, bgcolor: alpha(theme.palette.primary.main, 0.1), color: "primary.main", fontSize: 24, fontWeight: 700 }}>
                          {index + 1}
                        </Avatar>
                        <Box>
                          <Typography variant="h6" fontWeight={700}>
                            Interview Round {index + 1}
                          </Typography>
                          
                          <Stack direction="row" spacing={2} alignItems="center" mt={1}>
                            <Chip 
                              size="small" 
                              label={row.interviewMode} 
                              icon={row.interviewMode === "Online" ? <VideoCallIcon /> : <LocationOnIcon />}
                              color={row.interviewMode === "Online" ? "info" : "secondary"} 
                              sx={{ fontWeight: 700, height: 24, fontSize: "0.75rem" }} 
                            />
                            <Stack direction="row" spacing={0.5} alignItems="center">
                              <EventIcon sx={{ fontSize: 16, color: "text.secondary" }} />
                              <Typography variant="body2" color="text.secondary">
                                {row.interviewDate ? new Date(row.interviewDate + "Z").toLocaleString() : "N/A"}
                              </Typography>
                            </Stack>
                          </Stack>
                          
                          {row.remarks && (
                             <Stack direction="row" spacing={1} alignItems="center" mt={1.5}>
                                <NotesIcon sx={{ fontSize: 16, color: "text.disabled" }} />
                                <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic' }}>
                                  {row.remarks}
                                </Typography>
                             </Stack>
                          )}
                        </Box>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </Fade>
            ))}
          </Stack>
        )}
      </Box>

      <Dialog
        open={confirmSchedule}
        onClose={() => setConfirmSchedule(false)}
        PaperProps={{
          sx: { borderRadius: 3, p: 1 }
        }}
      >
        <DialogTitle sx={{ fontWeight: 700, textAlign: 'center', pt: 3 }}>
          Confirm Schedule
        </DialogTitle>
        <DialogContent sx={{ textAlign: 'center', pb: 1 }}>
          <Box sx={{ width: 60, height: 60, borderRadius: '50%', bgcolor: alpha(theme.palette.primary.main, 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', mx: 'auto', mb: 2 }}>
            <CheckCircleOutlineIcon sx={{ fontSize: 30, color: 'primary.main' }} />
          </Box>
          <Typography color="text.secondary">
            Are you sure you want to schedule an interview for this candidate?
          </Typography>
        </DialogContent>
        <DialogActions sx={{ justifyContent: 'center', pb: 3, gap: 1 }}>
          <Button onClick={() => setConfirmSchedule(false)} sx={{ borderRadius: 2, color: 'text.secondary' }}>Cancel</Button>
          <Button onClick={confirmScheduleInterview} variant="contained" sx={{ borderRadius: 2, px: 3 }}>Schedule</Button>
        </DialogActions>
      </Dialog>

      <Dialog open={openForm} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: { xs: 2, md: 4 }, overflow: "hidden" } }}>
        <InterviewForm
          candidateId={candidateId}
          onCancel={() => setOpenForm(false)}
          onSuccess={() => {
            setOpenForm(false);
            loadInterviews();
            showSnack("Interview scheduled successfully");
          }}
        />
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

export default InterviewPage;