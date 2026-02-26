import React, { useState, useEffect } from "react";
import {
  Box,
  Button,
  Stack,
  TextField,
  Typography,
  Paper,
  Snackbar,
  Alert as MuiAlert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  InputAdornment,
  IconButton,
  useTheme,
  alpha,
  Fade,
  CircularProgress,
  useMediaQuery,
} from "@mui/material";

import CloseIcon from "@mui/icons-material/Close";
import PersonAddAlt1Icon from "@mui/icons-material/PersonAddAlt1";
import WorkOutlineIcon from "@mui/icons-material/WorkOutline";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import SendIcon from "@mui/icons-material/Send";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";

import { applyCandidate } from "../../../../api/candidateApi";

const CandidateForm = ({ jobOpenings, onCancel, onSuccess }) => {
  const theme = useTheme();
  //eslint-disable-next-line
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [form, setForm] = useState({
    jobOpeningId: "",
    fullName: "",
    email: "",
    phoneNumber: "",
  });
  const [saving, setSaving] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [errors, setErrors] = useState({});

  const [snack, setSnack] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const showSnack = (msg, sev = "success") =>
    setSnack({ open: true, message: msg, severity: sev });

  const closeSnack = () => setSnack((p) => ({ ...p, open: false }));

  useEffect(() => {
    if (onSuccess) {
      setForm({
        jobOpeningId: "",
        fullName: "",
        email: "",
        phoneNumber: "",
      });
      setErrors({});
    }
  }, [onSuccess]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    if (errors[name]) {
      setErrors((p) => ({ ...p, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!form.jobOpeningId) newErrors.jobOpeningId = "Job Opening is required.";
    if (!form.fullName.trim()) newErrors.fullName = "Full Name is required.";
    if (!form.email.trim()) newErrors.email = "Email is required.";
    if (!form.phoneNumber.trim()) newErrors.phoneNumber = "Phone Number is required.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validateForm()) return;
    setConfirmOpen(true);
  };

  const confirmSubmit = async () => {
    try {
      setSaving(true);
      await applyCandidate(form);
      showSnack("Candidate applied successfully!");
      setConfirmOpen(false);
      if (onSuccess) onSuccess();
    } catch (err) {
      console.error(err);
      showSnack(
        err?.response?.data?.message || "Failed to apply candidate",
        "error"
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <Dialog
        open={true}
        onClose={onCancel}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: { xs: 2, md: 4 },
            overflow: "hidden",
            boxShadow: "0 20px 60px rgba(0,0,0,0.2)",
          },
        }}
      >
        <Box
          sx={{
            background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
            color: "white",
            p: { xs: 3, md: 4 },
            position: "relative",
            overflow: "hidden",
          }}
        >
          <Box
            sx={{
              position: "absolute",
              right: -40,
              top: -40,
              width: 150,
              height: 150,
              borderRadius: "50%",
              bgcolor: "white",
              opacity: 0.1,
            }}
          />
           <Box
            sx={{
              position: "absolute",
              left: "20%",
              bottom: -30,
              width: 80,
              height: 80,
              borderRadius: "50%",
              bgcolor: "white",
              opacity: 0.1,
            }}
          />

          <Stack direction="row" alignItems="center" justifyContent="space-between">
            <Stack direction="row" spacing={2} alignItems="center">
              <Box
                sx={{
                  p: 1.5,
                  borderRadius: 2,
                  bgcolor: "rgba(255,255,255,0.2)",
                  backdropFilter: "blur(10px)",
                  display: "flex",
                }}
              >
                <PersonAddAlt1Icon sx={{ fontSize: 28 }} />
              </Box>
              <Box>
                <Typography variant="h5" fontWeight={800} letterSpacing={0.5}>
                  Apply Candidate
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.9, mt: 0.5 }}>
                  Enter details to register a new candidate.
                </Typography>
              </Box>
            </Stack>
            <IconButton onClick={onCancel} sx={{ color: "white", opacity: 0.8 }}>
              <CloseIcon />
            </IconButton>
          </Stack>
        </Box>

        <Fade in={true} timeout={500}>
          <DialogContent sx={{ p: 0, bgcolor: "background.default" }}>
            <Box p={3} pt={4}>
              <Stack spacing={3}>
                
                <Paper
                  elevation={0}
                  sx={{
                    p: 3,
                    borderRadius: 3,
                    border: `1px solid ${theme.palette.divider}`,
                    transition: "all 0.3s ease",
                    "&:hover": {
                      borderColor: alpha(theme.palette.primary.main, 0.5),
                      boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
                    },
                  }}
                >
                  <Stack direction="row" spacing={1} alignItems="center" mb={2}>
                    <WorkOutlineIcon color="primary" />
                    <Typography variant="subtitle1" fontWeight={700} color="primary.main">
                      Job Details
                    </Typography>
                  </Stack>
                  
                  <TextField
                    select
                    label="Select Job Opening"
                    name="jobOpeningId"
                    value={form.jobOpeningId}
                    onChange={handleChange}
                    fullWidth
                    error={!!errors.jobOpeningId}
                    helperText={errors.jobOpeningId}
                    SelectProps={{
                      native: true,
                    }}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: 2,
                        bgcolor: "background.paper",
                      },
                    }}
                  >
                    <option value="">Select Job Opening</option>
                    {jobOpenings.map((job) => (
                      <option key={job.id} value={job.id}>
                        {job.title}
                      </option>
                    ))}
                  </TextField>
                </Paper>

                <Paper
                  elevation={0}
                  sx={{
                    p: 3,
                    borderRadius: 3,
                    border: `1px solid ${theme.palette.divider}`,
                    transition: "all 0.3s ease",
                    "&:hover": {
                      borderColor: alpha(theme.palette.primary.main, 0.5),
                      boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
                    },
                  }}
                >
                  <Stack direction="row" spacing={1} alignItems="center" mb={2}>
                    <PersonOutlineIcon color="primary" />
                    <Typography variant="subtitle1" fontWeight={700} color="primary.main">
                      Personal Information
                    </Typography>
                  </Stack>

                  <Stack spacing={2.5}>
                    <TextField
                      label="Full Name"
                      name="fullName"
                      value={form.fullName}
                      onChange={handleChange}
                      fullWidth
                      error={!!errors.fullName}
                      helperText={errors.fullName}
                      placeholder="e.g. John Doe"
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <PersonOutlineIcon color="action" fontSize="small" />
                          </InputAdornment>
                        ),
                      }}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          borderRadius: 2,
                          "&:hover .MuiOutlinedInput-notchedOutline": {
                            borderColor: theme.palette.primary.main,
                          },
                        },
                      }}
                    />

                    <TextField
                      label="Email Address"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      fullWidth
                      error={!!errors.email}
                      helperText={errors.email}
                      placeholder="john.doe@example.com"
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <EmailOutlinedIcon color="action" fontSize="small" />
                          </InputAdornment>
                        ),
                      }}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          borderRadius: 2,
                          "&:hover .MuiOutlinedInput-notchedOutline": {
                            borderColor: theme.palette.primary.main,
                          },
                        },
                      }}
                    />

                    <TextField
                      label="Phone Number"
                      name="phoneNumber"
                      value={form.phoneNumber}
                      onChange={handleChange}
                      fullWidth
                      error={!!errors.phoneNumber}
                      helperText={errors.phoneNumber}
                      placeholder="+1 234 567 890"
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <PhoneOutlinedIcon color="action" fontSize="small" />
                          </InputAdornment>
                        ),
                      }}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          borderRadius: 2,
                          "&:hover .MuiOutlinedInput-notchedOutline": {
                            borderColor: theme.palette.primary.main,
                          },
                        },
                      }}
                    />
                  </Stack>
                </Paper>
              </Stack>
            </Box>
          </DialogContent>
        </Fade>

        <DialogActions sx={{ px: 4, pb: 4, pt: 2 }}>
          <Stack direction="row" spacing={2} width="100%" justifyContent="flex-end">
            <Button
              onClick={onCancel}
              variant="outlined"
              sx={{
                borderRadius: 2,
                px: 3,
                borderColor: "grey.300",
                color: "text.secondary",
                "&:hover": {
                  borderColor: "grey.400",
                  bgcolor: "grey.50",
                },
              }}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              onClick={handleSubmit}
              disabled={saving}
              startIcon={saving ? <CircularProgress size={20} color="inherit" /> : <SendIcon />}
              sx={{
                borderRadius: 2,
                px: 4,
                py: 1.2,
                fontWeight: 700,
                boxShadow: "0 4px 14px rgba(25, 118, 210, 0.4)",
                transition: "all 0.3s ease",
                "&:hover": {
                  transform: "translateY(-2px)",
                  boxShadow: "0 6px 20px rgba(25, 118, 210, 0.6)",
                },
              }}
            >
              {saving ? "Applying..." : "Apply Candidate"}
            </Button>
          </Stack>
        </DialogActions>
      </Dialog>

      <Dialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        PaperProps={{
          sx: { borderRadius: 3, p: 1 }
        }}
      >
        <DialogTitle sx={{ fontWeight: 700, textAlign: 'center', pt: 3 }}>
          Confirm Application
        </DialogTitle>
        <DialogContent sx={{ textAlign: 'center', pb: 1 }}>
          <Box 
            sx={{ 
              width: 60, 
              height: 60, 
              borderRadius: '50%', 
              bgcolor: alpha(theme.palette.success.main, 0.1),
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mx: 'auto',
              mb: 2
            }}
          >
            <CheckCircleOutlineIcon sx={{ fontSize: 30, color: 'success.main' }} />
          </Box>
          <Typography color="text.secondary">
            Are you sure you want to apply this candidate for the selected job?
          </Typography>
        </DialogContent>
        <DialogActions sx={{ justifyContent: 'center', pb: 3, gap: 1 }}>
          <Button 
            onClick={() => setConfirmOpen(false)} 
            sx={{ borderRadius: 2, color: 'text.secondary' }}
          >
            Cancel
          </Button>
          <Button 
            onClick={confirmSubmit} 
            variant="contained" 
            color="success"
            sx={{ borderRadius: 2, px: 3, boxShadow: '0 4px 10px rgba(56, 142, 60, 0.3)' }}
          >
            Confirm
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={snack.open}
        autoHideDuration={4000}
        onClose={closeSnack}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <MuiAlert
          onClose={closeSnack}
          severity={snack.severity}
          variant="filled"
          sx={{
            width: "100%",
            borderRadius: 2,
            boxShadow: 6,
            fontWeight: 600,
          }}
        >
          {snack.message}
        </MuiAlert>
      </Snackbar>
    </>
  );
};

export default CandidateForm;