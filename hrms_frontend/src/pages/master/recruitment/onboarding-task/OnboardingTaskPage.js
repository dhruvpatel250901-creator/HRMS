import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import {
  Paper,
  Typography,
  Stack,
  Chip,
  Button,
  LinearProgress,
  Snackbar,
  Alert as MuiAlert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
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
} from "@mui/material";

import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import AssignmentIcon from "@mui/icons-material/Assignment";
import RefreshIcon from "@mui/icons-material/Refresh";
import TaskIcon from "@mui/icons-material/Task";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import EventIcon from "@mui/icons-material/Event";

import {
  getOnboardingTasks,
  completeOnboardingTask,
} from "../../../../api/onboardingTaskApi";

const StatusChip = ({ status }) => {
  if (status === "Completed")
    return <Chip label="Completed" color="success" size="small" sx={{ fontWeight: 700, height: 24, fontSize: "0.75rem" }} />;
  return <Chip label="Pending" color="warning" size="small" sx={{ fontWeight: 700, height: 24, fontSize: "0.75rem" }} />;
};

const OnboardingTaskPage = () => {
  const theme = useTheme();
  //eslint-disable-next-line
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const { onboardingId } = useParams();

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [confirmComplete, setConfirmComplete] = useState(false);
  const [selectedTaskId, setSelectedTaskId] = useState(null);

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
    loadTasks();
    // eslint-disable-next-line 
  }, [onboardingId]);

  const loadTasks = async () => {
    setLoading(true);
    try {
      const res = await getOnboardingTasks(onboardingId);
      setTasks(res.data || []);
    } catch {
      showSnack("Failed to load onboarding tasks", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleComplete = (taskId) => {
    setSelectedTaskId(taskId);
    setConfirmComplete(true);
  };

  const confirmCompleteTask = async () => {
    try {
      await completeOnboardingTask(selectedTaskId);
      showSnack("Task marked as completed");
      loadTasks();
    } catch {
      showSnack("Failed to complete task", "error");
    } finally {
      setConfirmComplete(false);
      setSelectedTaskId(null);
    }
  };

  const completedCount = tasks.filter((t) => t.status === "Completed").length;
  const progress = tasks.length === 0 ? 0 : (completedCount / tasks.length) * 100;

  if (loading && tasks.length === 0) {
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
          <Box sx={{ position: "absolute", right: -50, top: -50, width: 200, height: 200, borderRadius: "50%", bgcolor: "white", opacity: 0.05 }} />
          <Box sx={{ position: "absolute", left: "30%", bottom: -30, width: 100, height: 100, borderRadius: "50%", bgcolor: "white", opacity: 0.05 }} />

          <Stack direction={{ xs: "column", md: "row" }} alignItems={{ xs: "flex-start", md: "center" }} spacing={3}>
            <Box sx={{ p: 2, borderRadius: 3, bgcolor: "rgba(255,255,255,0.2)", backdropFilter: "blur(10px)", display: "flex" }}>
              <TaskIcon sx={{ fontSize: 40 }} />
            </Box>

            <Box flex={1}>
              <Typography variant="h3" fontWeight={800} fontSize={{ xs: "1.8rem", md: "2.5rem" }}>
                Onboarding Tasks
              </Typography>
              <Typography variant="body1" sx={{ opacity: 0.9, mt: 0.5 }}>
                Track and complete onboarding steps for the selected candidate.
              </Typography>
              <Chip 
                icon={<AssignmentIcon sx={{ color: "white !important" }} />}
                label={`${completedCount}/${tasks.length} Tasks Completed`}
                sx={{ mt: 2, bgcolor: "rgba(255,255,255,0.2)", color: "white", fontWeight: 600, backdropFilter: "blur(5px)" }}
              />
            </Box>

            <Tooltip title="Refresh Data">
              <IconButton
                onClick={loadTasks}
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
          </Stack>
        </Paper>
      </Fade>

      {/* Progress Section */}
      <Fade in={true} timeout={700}>
        <Paper 
          elevation={0}
          sx={{ 
            p: 3, 
            mb: 4, 
            borderRadius: 3, 
            border: `1px solid ${theme.palette.divider}`,
          }}
        >
          <Stack spacing={2}>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Typography variant="h6" fontWeight={700}>Overall Progress</Typography>
              <Typography variant="h6" fontWeight={800} color="primary.main">{Math.round(progress)}%</Typography>
            </Stack>
            <Box sx={{ position: 'relative' }}>
              <LinearProgress
                variant="determinate"
                value={progress}
                sx={{ 
                  height: 12, 
                  borderRadius: 6,
                  bgcolor: alpha(theme.palette.primary.main, 0.1),
                  "& .MuiLinearProgress-bar": {
                    borderRadius: 6,
                    background: `linear-gradient(90deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.light} 100%)`,
                  }
                }}
              />
            </Box>
            <Stack direction="row" spacing={2} mt={1}>
              <Chip 
                icon={<CheckCircleIcon />} 
                label={`${completedCount} Completed`} 
                color="success" 
                size="small" 
                sx={{ fontWeight: 600 }} 
              />
              <Chip 
                icon={<AssignmentIcon />} 
                label={`${tasks.length - completedCount} Pending`} 
                color="warning" 
                size="small" 
                sx={{ fontWeight: 600 }} 
              />
            </Stack>
          </Stack>
        </Paper>
      </Fade>

      {/* Tasks List */}
      <Box maxWidth="lg" mx="auto">
        {!loading && tasks.length === 0 ? (
          <Fade in={true}>
            <Paper sx={{ p: 8, borderRadius: 4, textAlign: "center", border: `2px dashed ${theme.palette.divider}` }}>
              <Box sx={{ width: 100, height: 100, borderRadius: "50%", bgcolor: alpha(theme.palette.primary.main, 0.1), display: "flex", alignItems: "center", justifyContent: "center", mx: "auto", mb: 3 }}>
                <TaskIcon sx={{ fontSize: 50, color: "primary.main" }} />
              </Box>
              <Typography variant="h5" fontWeight={700} gutterBottom>No Tasks Found</Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 4, maxWidth: 400, mx: "auto" }}>
                Tasks will appear here once assigned to this onboarding.
              </Typography>
            </Paper>
          </Fade>
        ) : (
          <Stack spacing={2}>
            {tasks.map((task, index) => (
              <Fade in={true} key={task.id} timeout={300 + index * 100}>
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
                        <Box 
                          sx={{ 
                            width: 48, 
                            height: 48, 
                            borderRadius: 2, 
                            bgcolor: task.status === "Completed" ? alpha(theme.palette.success.main, 0.1) : alpha(theme.palette.warning.main, 0.1),
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                          }}
                        >
                          {task.status === "Completed" ? (
                            <CheckCircleIcon sx={{ color: "success.main", fontSize: 28 }} />
                          ) : (
                            <AssignmentIcon sx={{ color: "warning.main", fontSize: 28 }} />
                          )}
                        </Box>
                        <Box>
                          <Typography variant="h6" fontWeight={700}>
                            {task.taskName}
                          </Typography>
                          <Stack direction="row" spacing={2} alignItems="center" mt={1}>
                            <StatusChip status={task.status} />
                            {task.completedOn && (
                              <Stack direction="row" spacing={0.5} alignItems="center">
                                <EventIcon sx={{ fontSize: 14, color: "text.disabled" }} />
                                <Typography variant="caption" color="text.disabled">
                                  Completed: {new Date(task.completedOn).toLocaleDateString()}
                                </Typography>
                              </Stack>
                            )}
                          </Stack>
                        </Box>
                      </Box>

                      {task.status !== "Completed" ? (
                        <Tooltip title="Mark as Complete">
                          <Button
                            variant="contained"
                            startIcon={<CheckCircleIcon />}
                            onClick={() => handleComplete(task.id)}
                            sx={{ 
                              borderRadius: 2, 
                              textTransform: 'none', 
                              fontWeight: 700,
                              boxShadow: "0 4px 10px rgba(56, 142, 60, 0.3)"
                            }}
                          >
                            Mark Complete
                          </Button>
                        </Tooltip>
                      ) : (
                        <Chip
                          icon={<CheckCircleIcon />}
                          label="Completed"
                          color="success"
                          variant="outlined"
                          sx={{ fontWeight: 700 }}
                        />
                      )}
                    </Box>
                  </CardContent>
                </Card>
              </Fade>
            ))}
          </Stack>
        )}
      </Box>

      {/* Confirmation Dialog for Completing Task */}
      <Dialog
        open={confirmComplete}
        onClose={() => setConfirmComplete(false)}
        PaperProps={{
          sx: { borderRadius: 3, p: 1 }
        }}
      >
        <DialogTitle sx={{ fontWeight: 700, textAlign: 'center', pt: 3 }}>
          Confirm Complete Task
        </DialogTitle>
        <DialogContent sx={{ textAlign: 'center', pb: 1 }}>
          <Box sx={{ width: 60, height: 60, borderRadius: '50%', bgcolor: alpha(theme.palette.success.main, 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', mx: 'auto', mb: 2 }}>
            <CheckCircleOutlineIcon sx={{ fontSize: 30, color: 'success.main' }} />
          </Box>
          <Typography color="text.secondary">
            Are you sure you want to mark this task as completed?
          </Typography>
        </DialogContent>
        <DialogActions sx={{ justifyContent: 'center', pb: 3, gap: 1 }}>
          <Button onClick={() => setConfirmComplete(false)} sx={{ borderRadius: 2, color: 'text.secondary' }}>Cancel</Button>
          <Button onClick={confirmCompleteTask} variant="contained" color="success" sx={{ borderRadius: 2, px: 3, boxShadow: "0 4px 10px rgba(56, 142, 60, 0.3)" }}>Complete</Button>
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

export default OnboardingTaskPage;