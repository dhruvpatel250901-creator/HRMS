import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Stack,
  Typography,
  Box,
  useTheme,
  alpha,
  Fade,
  CircularProgress,
  InputAdornment,
  IconButton,
  Paper,
  Chip,
} from "@mui/material";

import CloseIcon from "@mui/icons-material/Close";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import FlagIcon from "@mui/icons-material/Flag";
import SendIcon from "@mui/icons-material/Send";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";

import { updateEmployeeKpi } from "../../../../api/employeeKpiApi";

export default function EmployeeKpiUpdateForm({ row, onClose, onSuccess }) {
  const theme = useTheme();
  const [achievedValue, setAchievedValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (row) {
      setAchievedValue(row.achievedValue?.toString() || "");
      setErrors({});
      setConfirmOpen(false);
    }
  }, [row]);

  const validateForm = () => {
    const newErrors = {};
    if (!achievedValue || achievedValue < 0) {
      newErrors.achievedValue = "Achieved value must be a positive number.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!row) return;
    if (!validateForm()) return;
    setConfirmOpen(true);
  };

  const confirmSubmit = async () => {
    if (!row) return;
    setLoading(true);
    try {
      await updateEmployeeKpi(row.id, { achievedValue: Number(achievedValue) });
      setConfirmOpen(false);
      onSuccess();
      onClose();
    } catch (err) {
      console.error("Update failed:", err);
    } finally {
      setLoading(false);
    }
  };

  if (!row) return null;

  return (
    <>
      <Dialog
        open={!!row}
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
                  Update KPI
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.9, mt: 0.5 }}>
                  Update the achieved value for employee KPI.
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
              {/* KPI Info Card */}
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  mb: 3,
                  borderRadius: 3,
                  border: `1px solid ${theme.palette.divider}`,
                  bgcolor: alpha(theme.palette.primary.main, 0.03),
                }}
              >
                <Stack spacing={2}>
                  <Box display="flex" justifyContent="space-between" alignItems="center">
                    <Typography variant="subtitle2" color="text.secondary">Employee</Typography>
                    <Typography variant="body1" fontWeight={700}>{row.employeeName}</Typography>
                  </Box>
                  <Box display="flex" justifyContent="space-between" alignItems="center">
                    <Typography variant="subtitle2" color="text.secondary">KPI</Typography>
                    <Typography variant="body1" fontWeight={700}>{row.kpiName}</Typography>
                  </Box>
                  <Box display="flex" justifyContent="space-between" alignItems="center">
                    <Typography variant="subtitle2" color="text.secondary">Weightage</Typography>
                    <Chip label={`${row.kpiWeightage}%`} size="small" sx={{ fontWeight: 700 }} />
                  </Box>
                  <Box display="flex" justifyContent="space-between" alignItems="center">
                    <Typography variant="subtitle2" color="text.secondary">Target</Typography>
                    <Typography variant="body1" fontWeight={700} color="primary.main">{row.targetValue}</Typography>
                  </Box>
                  <Box display="flex" justifyContent="space-between" alignItems="center">
                    <Typography variant="subtitle2" color="text.secondary">Score</Typography>
                    <Typography variant="body1" fontWeight={700}>{row.score}</Typography>
                  </Box>
                </Stack>
              </Paper>

              {/* Input Field */}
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
                <Stack spacing={2}>
                  <TextField
                    label="Achieved Value"
                    type="number"
                    value={achievedValue}
                    onChange={(e) => setAchievedValue(e.target.value)}
                    fullWidth
                    error={!!errors.achievedValue}
                    helperText={errors.achievedValue}
                    placeholder="Enter achieved value"
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <FlagIcon color="action" />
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

                  {/* Progress Preview */}
                  {achievedValue && (
                    <Box>
                      <Stack direction="row" justifyContent="space-between" mb={1}>
                        <Typography variant="caption" color="text.secondary">Progress</Typography>
                        <Typography variant="caption" fontWeight={700}>
                          {row.targetValue > 0 ? Math.round((achievedValue / row.targetValue) * 100) : 0}% of target
                        </Typography>
                      </Stack>
                      <Box sx={{ width: '100%', height: 8, borderRadius: 4, bgcolor: alpha(theme.palette.primary.main, 0.1), overflow: 'hidden' }}>
                        <Box 
                          sx={{ 
                            width: `${Math.min((achievedValue / row.targetValue) * 100, 100)}%`, 
                            height: '100%', 
                            borderRadius: 4, 
                            background: `linear-gradient(90deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.light} 100%)` 
                          }} 
                        />
                      </Box>
                    </Box>
                  )}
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
              {loading ? "Updating..." : "Update KPI"}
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
          Confirm Update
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
            Are you sure you want to update the achieved value to <b>{achievedValue}</b>?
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
    </>
  );
}