import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Chip,
  Dialog,
  DialogContent,
  DialogActions,
  Stack,
  Typography,
  Paper,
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
  Grid,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import LockIcon from "@mui/icons-material/Lock";
import RefreshIcon from "@mui/icons-material/Refresh";
import WorkIcon from "@mui/icons-material/Work";
import BusinessIcon from "@mui/icons-material/Business";
import PeopleIcon from "@mui/icons-material/People";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";

import { getJobOpenings, closeJobOpening } from "../../../../api/jobOpeningApi";

import JobOpeningForm from "./JobOpeningForm";

const JobOpeningPage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [openForm, setOpenForm] = useState(false);
  const [confirmClose, setConfirmClose] = useState(false);
  const [selectedJobId, setSelectedJobId] = useState(null);
  const [selectedJobTitle, setSelectedJobTitle] = useState("");

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const showSnack = (message, severity = "success") => {
    setSnackbar({ open: true, message, severity });
  };

  const closeSnack = () => setSnackbar((p) => ({ ...p, open: false }));

  const loadJobOpenings = async () => {
    setLoading(true);
    try {
      const res = await getJobOpenings();
      setRows(res.data || []);
    } catch (err) {
      console.error(err);
      showSnack("Failed to load job openings", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadJobOpenings();
    //eslint-disable-next-line
  }, []);

  const handleConfirmClose = (job) => {
    setSelectedJobId(job.id);
    setSelectedJobTitle(job.title);
    setConfirmClose(true);
  };

  const confirmCloseJob = async () => {
    try {
      await closeJobOpening(selectedJobId);
      showSnack("Job opening closed successfully");
      loadJobOpenings();
    } catch (err) {
      showSnack("Failed to close job opening", "error");
    } finally {
      setConfirmClose(false);
      setSelectedJobId(null);
      setSelectedJobTitle("");
    }
  };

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
          height={180}
          sx={{ borderRadius: 4, mb: 4 }}
        />
        <Stack spacing={2}>
          {[1, 2, 3, 4].map((i) => (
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
              <WorkIcon sx={{ fontSize: 40 }} />
            </Box>

            <Box flex={1}>
              <Typography
                variant="h3"
                fontWeight={800}
                fontSize={{ xs: "1.8rem", md: "2.5rem" }}
              >
                Job Openings
              </Typography>
              <Typography variant="body1" sx={{ opacity: 0.9, mt: 0.5 }}>
                Manage and track all active job openings.
              </Typography>
              <Chip
                icon={<PeopleIcon sx={{ color: "white !important" }} />}
                label={`${rows.length} Job Openings`}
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
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              sx={{ width: { xs: "100%", md: "auto" } }}
            >
              <Tooltip title="Refresh Data">
                <IconButton
                  onClick={loadJobOpenings}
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
                {isMobile ? "Add" : "Add Job Opening"}
              </Button>
            </Stack>
          </Stack>
        </Paper>
      </Fade>

      <Box maxWidth="lg" mx="auto">
        {rows.length === 0 && !loading ? (
          <Fade in={true}>
            <Paper
              sx={{
                p: 8,
                borderRadius: 4,
                textAlign: "center",
                bgcolor: "transparent",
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
                <WorkIcon sx={{ fontSize: 50, color: "primary.main" }} />
              </Box>
              <Typography variant="h5" fontWeight={700} gutterBottom>
                No Job Openings Found
              </Typography>
              <Typography
                variant="body1"
                color="text.secondary"
                sx={{ mb: 4, maxWidth: 400, mx: "auto" }}
              >
                Create your first job opening to start attracting candidates.
              </Typography>
              <Button
                variant="contained"
                size="large"
                startIcon={<AddIcon />}
                onClick={() => setOpenForm(true)}
                sx={{ borderRadius: 2 }}
              >
                Add Job Opening
              </Button>
            </Paper>
          </Fade>
        ) : (
          <Grid container spacing={2}>
            {rows.map((row, index) => (
              <Grid item xs={12} key={row.id}>
                <Fade in={true} timeout={300 + index * 50}>
                  <Card
                    elevation={0}
                    sx={{
                      borderRadius: 3,
                      border: `1px solid ${theme.palette.divider}`,
                      transition: "all 0.3s ease",
                      "&:hover": {
                        transform: "translateY(-2px)",
                        boxShadow: theme.shadows[3],
                        borderColor: theme.palette.primary.light,
                      },
                    }}
                  >
                    <CardContent sx={{ p: { xs: 2, md: 3 } }}>
                      <Box
                        sx={{
                          display: "grid",
                          gridTemplateColumns: "1fr auto",
                          alignItems: "center",
                          columnGap: 16,
                          width: "100%",
                        }}
                      >
                        <Stack
                          direction="row"
                          spacing={2}
                          alignItems="center"
                          sx={{ flex: 1, minWidth: 300 }}
                        >
                          <Box
                            sx={{
                              width: 56,
                              height: 56,
                              borderRadius: 2,
                              bgcolor: alpha(theme.palette.primary.main, 0.1),
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              color: "primary.main",
                            }}
                          >
                            <WorkIcon fontSize="large" />
                          </Box>
                          <Box>
                            <Typography variant="h6" fontWeight={700}>
                              {row.title}
                            </Typography>
                            <Stack direction="row" spacing={2} mt={0.5}>
                              <Stack
                                direction="row"
                                spacing={0.5}
                                alignItems="center"
                              >
                                <BusinessIcon fontSize="small" color="action" />
                                <Typography
                                  variant="body2"
                                  color="text.secondary"
                                >
                                  {row.department}
                                </Typography>
                              </Stack>
                              <Stack
                                direction="row"
                                spacing={0.5}
                                alignItems="center"
                              >
                                <PeopleIcon fontSize="small" color="action" />
                                <Typography
                                  variant="body2"
                                  color="text.secondary"
                                >
                                  {row.vacancies}{" "}
                                  {row.vacancies === 1
                                    ? "Vacancy"
                                    : "Vacancies"}
                                </Typography>
                              </Stack>
                            </Stack>
                          </Box>
                        </Stack>

                        <Stack
                          direction="row"
                          spacing={2}
                          alignItems="center"
                          justifyContent="flex-end"
                          sx={{ minWidth: 200 }}
                        >
                          <Chip
                            icon={row.isActive ? <WorkIcon /> : <LockIcon />}
                            label={row.isActive ? "Open" : "Closed"}
                            color={row.isActive ? "success" : "default"}
                            variant={row.isActive ? "filled" : "outlined"}
                            sx={{ fontWeight: 600 }}
                          />

                          {row.isActive ? (
                            <Tooltip title="Close Job Opening">
                              <Button
                                size="small"
                                color="error"
                                variant="outlined"
                                startIcon={<LockIcon />}
                                onClick={() => handleConfirmClose(row)}
                                sx={{
                                  borderRadius: 2,
                                  px: 2,
                                }}
                              >
                                Close
                              </Button>
                            </Tooltip>
                          ) : (
                            <Typography
                              variant="caption"
                              color="text.secondary"
                            >
                              Closed
                            </Typography>
                          )}
                        </Stack>
                      </Box>
                    </CardContent>
                  </Card>
                </Fade>
              </Grid>
            ))}
          </Grid>
        )}
      </Box>

      <Dialog
        open={confirmClose}
        onClose={() => setConfirmClose(false)}
        maxWidth="xs"
        fullWidth
        PaperProps={{ sx: { borderRadius: 3 } }}
      >
        <Box
          sx={{
            background: `linear-gradient(135deg, ${theme.palette.error.main} 0%, ${theme.palette.error.dark} 100%)`,
            p: 3,
            color: "white",
          }}
        >
          <Stack direction="row" spacing={2} alignItems="center">
            <WarningAmberIcon fontSize="large" />
            <Typography variant="h6" fontWeight={800}>
              Confirm Close Job Opening
            </Typography>
          </Stack>
        </Box>
        <DialogContent sx={{ py: 3 }}>
          <Typography>
            Are you sure you want to close the job opening for{" "}
            <b>{selectedJobTitle}</b>?
          </Typography>
          <Box
            sx={{
              mt: 2,
              p: 2,
              borderRadius: 2,
              bgcolor: alpha(theme.palette.error.main, 0.1),
            }}
          >
            <Typography variant="body2" color="error.main">
              <WarningAmberIcon /> This action cannot be undone. Candidates will
              no longer be able to apply for this position.
            </Typography>
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button
            onClick={() => setConfirmClose(false)}
            variant="outlined"
            sx={{ borderRadius: 2 }}
          >
            Cancel
          </Button>
          <Button
            onClick={confirmCloseJob}
            variant="contained"
            color="error"
            sx={{ borderRadius: 2 }}
          >
            Close Job
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={openForm}
        onClose={() => setOpenForm(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 3,
            boxShadow: "0px 8px 40px rgba(0,0,0,0.12)",
          },
        }}
      >
        <JobOpeningForm
          onSuccess={() => {
            setOpenForm(false);
            loadJobOpenings();
            showSnack("Job opening added successfully");
          }}
          onCancel={() => setOpenForm(false)}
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
          sx={{
            width: "100%",
            borderRadius: 2,
            boxShadow: 6,
            fontWeight: 600,
          }}
        >
          {snackbar.message}
        </MuiAlert>
      </Snackbar>
    </Box>
  );
};

export default JobOpeningPage;
