  import React, { useState, useEffect } from "react";
  import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Button,
    Stack,
    Paper,
    Snackbar,
    Alert as MuiAlert,
    Typography,
    Box,
    useTheme,
    alpha,
    Fade,
    CircularProgress,
    InputAdornment,
    IconButton,
  } from "@mui/material";

  import CloseIcon from "@mui/icons-material/Close";
  import TrendingUpIcon from "@mui/icons-material/TrendingUp";
  import DescriptionIcon from "@mui/icons-material/Description";
  import SendIcon from "@mui/icons-material/Send";
  import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";

  import { createKpi } from "../../../../api/kpiApi";

  const initialState = {
    name: "",
    description: "",
    weightage: "",
  };

  const KpiForm = ({ open, onClose, onSuccess }) => {
    const theme = useTheme();
    const [form, setForm] = useState(initialState);
    const [loading, setLoading] = useState(false);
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
      if (open) {
        setForm(initialState);
        setErrors({});
        setConfirmOpen(false);
      }
    }, [open]);

    const handleChange = (e) => {
      const { name, value } = e.target;
      setForm({ ...form, [name]: value });
      if (errors[name]) {
        setErrors((p) => ({ ...p, [name]: "" }));
      }
    };

    const validateForm = () => {
      const newErrors = {};
      if (!form.name.trim()) newErrors.name = "Name is required.";
      if (!form.weightage || form.weightage < 1 || form.weightage > 100) {
        newErrors.weightage = "Weightage must be between 1 and 100.";
      }
      setErrors(newErrors);
      return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = () => {
      if (!validateForm()) return;
      setConfirmOpen(true);
    };

    const confirmSubmit = async () => {
      try {
        setLoading(true);
        const payload = {
          name: form.name,
          description: form.description,
          weightage: Number(form.weightage),
        };
        await createKpi(payload);
        showSnack("KPI created successfully");
        onSuccess();
        onClose();
      } catch (err) {
        showSnack(
          err?.response?.data?.message || "Failed to create KPI",
          "error",
        );
      } finally {
        setLoading(false);
        setConfirmOpen(false);
      }
    };

    return (
      <>
        <Dialog
          open={open}
          onClose={onClose}
          fullWidth
          maxWidth="sm"
          PaperProps={{
            sx: {
              borderRadius: { xs: 2, md: 4 },
              overflow: "hidden",
              boxShadow: "0 20px 60px rgba(0,0,0,0.2)",
            },
          }}
        >
          {/* Gradient Header */}
          <Box
            sx={{
              background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
              color: "white",
              p: { xs: 3, md: 4 },
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Decorative Circles */}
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
                  <TrendingUpIcon sx={{ fontSize: 28 }} />
                </Box>
                <Box>
                  <Typography variant="h5" fontWeight={800} letterSpacing={0.5}>
                    Add KPI
                  </Typography>
                  <Typography variant="body2" sx={{ opacity: 0.9, mt: 0.5 }}>
                    Create a new KPI for performance tracking.
                  </Typography>
                </Box>
              </Stack>
              <IconButton onClick={onClose} sx={{ color: "white", opacity: 0.8 }}>
                <CloseIcon />
              </IconButton>
            </Stack>
          </Box>

          <Fade in={true} timeout={500}>
            <DialogContent sx={{ p: 0, bgcolor: "background.default" }}>
              <Box p={3} pt={4}>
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
                  <Stack spacing={2.5}>
                    <TextField
                      label="KPI Name"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      fullWidth
                      error={!!errors.name}
                      helperText={errors.name}
                      placeholder="e.g. Sales Target"
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <TrendingUpIcon color="action" />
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
                      label="Description"
                      name="description"
                      value={form.description}
                      onChange={handleChange}
                      multiline
                      rows={3}
                      fullWidth
                      placeholder="Optional description"
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start" sx={{ alignSelf: 'flex-start', mt: 1.5 }}>
                            <DescriptionIcon color="action" />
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
                      label="Weightage (1–100)"
                      name="weightage"
                      type="number"
                      value={form.weightage}
                      onChange={handleChange}
                      fullWidth
                      error={!!errors.weightage}
                      helperText={errors.weightage}
                      inputProps={{ min: 1, max: 100 }}
                      placeholder="e.g. 50"
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <TrendingUpIcon color="action" />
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
              </Box>
            </DialogContent>
          </Fade>

          <DialogActions sx={{ px: 4, pb: 4, pt: 2 }}>
            <Stack direction="row" spacing={2} width="100%" justifyContent="flex-end">
              <Button
                onClick={onClose}
                variant="outlined"
                disabled={loading}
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
                disabled={loading}
                startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <SendIcon />}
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
                {loading ? "Creating..." : "Create KPI"}
              </Button>
            </Stack>
          </DialogActions>
        </Dialog>

        {/* Confirmation Dialog */}
        <Dialog
          open={confirmOpen}
          onClose={() => setConfirmOpen(false)}
          PaperProps={{
            sx: { borderRadius: 3, p: 1 }
          }}
        >
          <DialogTitle sx={{ fontWeight: 700, textAlign: 'center', pt: 3 }}>
            Confirm Create KPI
          </DialogTitle>
          <DialogContent sx={{ textAlign: 'center', pb: 1 }}>
            <Box 
              sx={{ 
                width: 60, 
                height: 60, 
                borderRadius: '50%', 
                bgcolor: alpha(theme.palette.primary.main, 0.1),
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mx: 'auto',
                mb: 2
              }}
            >
              <CheckCircleOutlineIcon sx={{ fontSize: 30, color: 'primary.main' }} />
            </Box>
            <Typography color="text.secondary">
              Are you sure you want to create this KPI?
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
              sx={{ borderRadius: 2, px: 3 }}
            >
              Confirm
            </Button>
          </DialogActions>
        </Dialog>

        {/* Snackbar */}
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
            sx={{ width: "100%", borderRadius: 2, boxShadow: 6, fontWeight: 600 }}
          >
            {snack.message}
          </MuiAlert>
        </Snackbar>
      </>
    );
  };

  export default KpiForm;