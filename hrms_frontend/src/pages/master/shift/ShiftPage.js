// src/pages/master/shift/ShiftPage.js
import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
  TextField,
  Typography,
  Checkbox,
  FormControlLabel,
  Chip,
  Paper,
  Tooltip,
  Skeleton,
  Snackbar,
  Alert as MuiAlert,
  Divider,
  useTheme,
  useMediaQuery,
  Fade,
  Card,
  CardContent,
  alpha,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";
import RefreshIcon from "@mui/icons-material/Refresh";
import ScheduleIcon from "@mui/icons-material/Schedule";
import CloseIcon from "@mui/icons-material/Close";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";

import { getShifts, createShift, deleteShift } from "../../../api/shiftApi";

const ShiftPage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);

  const [openAdd, setOpenAdd] = useState(false);
  const [openView, setOpenView] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [selectedShift, setSelectedShift] = useState(null);

  const [form, setForm] = useState({
    name: "",
    startTime: "",
    endTime: "",
    isNightShift: false,
  });

  const [snack, setSnack] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const showSnack = (message, severity = "success") =>
    setSnack({ open: true, message, severity });

  const closeSnack = () => setSnack((p) => ({ ...p, open: false }));

  const loadShifts = async () => {
    setLoading(true);
    try {
      const res = await getShifts();
      setRows(res.data || []);
    } catch {
      showSnack("Failed to load shifts", "error");
    }
    setLoading(false);
  };

  useEffect(() => {
    loadShifts();
    // eslint-disable-next-line
  }, []);

  const handleSave = async () => {
    if (!form.name.trim() || !form.startTime || !form.endTime) {
      showSnack("Please fill all required fields", "error");
      return;
    }
    try {
      await createShift(form);
      setOpenAdd(false);
      setForm({ name: "", startTime: "", endTime: "", isNightShift: false });
      loadShifts();
      showSnack("Shift added successfully");
    } catch (err) {
      showSnack(err.response?.data?.message || "Failed to create shift", "error");
    }
  };

  const handleDelete = (id) => {
    setDeleteId(id);
    setConfirmDelete(true);
  };

  const confirmDeleteShift = async () => {
    try {
      await deleteShift(deleteId);
      loadShifts();
      showSnack("Shift deleted successfully", "warning");
    } catch {
      showSnack("Failed to delete shift", "error");
    } finally {
      setConfirmDelete(false);
      setDeleteId(null);
    }
  };

  // Initial Loading Skeleton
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
              height={80}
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
      {/* Header Section - Gradient & Modern */}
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
              <ScheduleIcon sx={{ fontSize: 40 }} />
            </Box>

            <Box flex={1}>
              <Typography
                variant="h3"
                fontWeight={800}
                fontSize={{ xs: "1.8rem", md: "2.5rem" }}
              >
                Shifts
              </Typography>
              <Typography variant="body1" sx={{ opacity: 0.9, mt: 0.5 }}>
                Manage work shifts and schedules.
              </Typography>
              <Chip
                icon={<ScheduleIcon sx={{ color: "white !important" }} />}
                label={`${rows.length} Total Shifts`}
                sx={{
                  mt: 2,
                  bgcolor: "rgba(255,255,255,0.2)",
                  color: "white",
                  fontWeight: 600,
                  backdropFilter: "blur(5px)",
                }}
              />
            </Box>

            <Stack direction="row" spacing={2}>
              <Tooltip title="Refresh Data">
                <IconButton
                  onClick={loadShifts}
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
                onClick={() => setOpenAdd(true)}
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
                {isMobile ? "Add" : "Add Shift"}
              </Button>
            </Stack>
          </Stack>
        </Paper>
      </Fade>

      {/* Content Section */}
      <Box maxWidth="lg" mx="auto">
        {/* Empty State */}
        {!loading && rows.length === 0 ? (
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
                <ScheduleIcon sx={{ fontSize: 50, color: "primary.main" }} />
              </Box>
              <Typography variant="h5" fontWeight={700} gutterBottom>
                No Shifts Found
              </Typography>
              <Typography
                variant="body1"
                color="text.secondary"
                sx={{ mb: 4, maxWidth: 400, mx: "auto" }}
              >
                Start creating shifts for your organization.
              </Typography>
              <Button
                variant="contained"
                size="large"
                startIcon={<AddIcon />}
                onClick={() => setOpenAdd(true)}
                sx={{ borderRadius: 2 }}
              >
                Create First Shift
              </Button>
            </Paper>
          </Fade>
        ) : (
          /* Card List - Replaces Table */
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
                    <Box
                      display="flex"
                      justifyContent="space-between"
                      alignItems="center"
                    >
                      <Box display="flex" alignItems="center" gap={3}>
                        <Box
                          sx={{
                            width: 48,
                            height: 48,
                            borderRadius: 2,
                            bgcolor: alpha(theme.palette.primary.main, 0.1),
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "primary.main",
                          }}
                        >
                          <ScheduleIcon />
                        </Box>
                        <Box>
                          <Typography variant="h6" fontWeight={700}>
                            {row.name}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {row.startTime} - {row.endTime}
                          </Typography>
                        </Box>
                      </Box>

                      <Stack direction="row" spacing={1} alignItems="center">
                        <Chip
                          label={row.isNightShift ? "Night" : "Day"}
                          size="small"
                          sx={{
                            fontWeight: 600,
                            bgcolor: row.isNightShift
                              ? alpha(theme.palette.warning.main, 0.1)
                              : alpha(theme.palette.success.main, 0.1),
                            color: row.isNightShift
                              ? theme.palette.warning.main
                              : theme.palette.success.main,
                          }}
                        />

                        <Tooltip title="View Details">
                          <IconButton
                            color="primary"
                            onClick={() => {
                              setSelectedShift(row);
                              setOpenView(true);
                            }}
                            sx={{
                              bgcolor: alpha(theme.palette.primary.main, 0.05),
                              "&:hover": {
                                bgcolor: alpha(theme.palette.primary.main, 0.15),
                                transform: "scale(1.1)",
                              },
                              transition: "all 0.2s ease",
                              borderRadius: 2,
                              p: 1.5,
                            }}
                          >
                            <VisibilityIcon />
                          </IconButton>
                        </Tooltip>

                        <Tooltip title="Delete">
                          <IconButton
                            color="error"
                            onClick={() => handleDelete(row.id)}
                            sx={{
                              bgcolor: alpha(theme.palette.error.main, 0.05),
                              "&:hover": {
                                bgcolor: alpha(theme.palette.error.main, 0.15),
                                transform: "scale(1.1)",
                              },
                              transition: "all 0.2s ease",
                              borderRadius: 2,
                              p: 1.5,
                            }}
                          >
                            <DeleteIcon />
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

      {/* Add Shift Dialog */}
      <Dialog
        open={openAdd}
        onClose={() => setOpenAdd(false)}
        fullWidth
        maxWidth="sm"
        TransitionComponent={Fade}
        PaperProps={{
          sx: {
            borderRadius: 4,
            boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
            overflow: "hidden",
          },
        }}
      >
        {/* Gradient Header */}
        <Box
          sx={{
            background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
            color: "white",
            p: 3,
            position: "relative",
            display: "flex",
            alignItems: "center",
            gap: 2,
          }}
        >
          <Box
            sx={{
              position: "absolute",
              right: -20,
              top: -20,
              width: 100,
              height: 100,
              borderRadius: "50%",
              bgcolor: "white",
              opacity: 0.1,
            }}
          />

          <Box
            sx={{
              p: 1.5,
              borderRadius: 2,
              bgcolor: "rgba(255,255,255,0.2)",
              backdropFilter: "blur(10px)",
              display: "flex",
            }}
          >
            <AddIcon sx={{ fontSize: 28 }} />
          </Box>

          <Box flex={1}>
            <Typography variant="h5" fontWeight={700}>
              Add New Shift
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9, mt: 0.5 }}>
              Create a new work shift
            </Typography>
          </Box>

          <IconButton
            onClick={() => setOpenAdd(false)}
            sx={{
              color: "white",
              "&:hover": { bgcolor: "rgba(255,255,255,0.15)" },
            }}
          >
            <CloseIcon />
          </IconButton>
        </Box>

        <DialogContent sx={{ p: 4 }}>
          <Stack spacing={3}>
            <Box>
              <Typography
                variant="subtitle2"
                fontWeight={600}
                color="text.secondary"
                sx={{ mb: 1.5, ml: 1 }}
              >
                SHIFT NAME
              </Typography>
              <TextField
                fullWidth
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Morning Shift"
                variant="outlined"
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 3,
                  },
                }}
              />
            </Box>

            <Stack direction="row" spacing={2}>
              <Box flex={1}>
                <Typography
                  variant="subtitle2"
                  fontWeight={600}
                  color="text.secondary"
                  sx={{ mb: 1.5, ml: 1 }}
                >
                  START TIME
                </Typography>
                <TextField
                  type="time"
                  fullWidth
                  InputLabelProps={{ shrink: true }}
                  value={form.startTime}
                  onChange={(e) => setForm({ ...form, startTime: e.target.value })}
                  variant="outlined"
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 3,
                    },
                  }}
                />
              </Box>
              <Box flex={1}>
                <Typography
                  variant="subtitle2"
                  fontWeight={600}
                  color="text.secondary"
                  sx={{ mb: 1.5, ml: 1 }}
                >
                  END TIME
                </Typography>
                <TextField
                  type="time"
                  fullWidth
                  InputLabelProps={{ shrink: true }}
                  value={form.endTime}
                  onChange={(e) => setForm({ ...form, endTime: e.target.value })}
                  variant="outlined"
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 3,
                    },
                  }}
                />
              </Box>
            </Stack>

            <FormControlLabel
              control={
                <Checkbox
                  checked={form.isNightShift}
                  onChange={(e) => setForm({ ...form, isNightShift: e.target.checked })}
                  sx={{
                    color: theme.palette.warning.main,
                    "&.Mui-checked": {
                      color: theme.palette.warning.main,
                    },
                  }}
                />
              }
              label={
                <Typography fontWeight={600}>Night Shift</Typography>
              }
            />
          </Stack>
        </DialogContent>

        <Divider />

        <DialogActions sx={{ p: 3, pt: 2 }}>
          <Button
            onClick={() => setOpenAdd(false)}
            variant="outlined"
            sx={{
              borderRadius: 2,
              px: 3,
              py: 1,
              borderColor: "grey.300",
              color: "text.secondary",
              "&:hover": {
                borderColor: "grey.400",
                bgcolor: "grey.100",
              },
            }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            variant="contained"
            sx={{
              borderRadius: 2,
              px: 3,
              py: 1,
              bgcolor: theme.palette.primary.main,
              color: "white",
              fontWeight: 700,
              "&:hover": {
                bgcolor: theme.palette.primary.dark,
              },
            }}
          >
            Save Shift
          </Button>
              </DialogActions>
            </Dialog>

            <Dialog
              open={openView}
              onClose={() => setOpenView(false)}
              fullWidth
              maxWidth="sm"
              TransitionComponent={Fade}
              PaperProps={{
                sx: {
                  borderRadius: 4,
                  boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
                  overflow: "hidden",
                },
              }}
            >
              <Box
                sx={{
                  background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
                  color: "white",
                  p: 3,
                  position: "relative",
                  display: "flex",
                  alignItems: "center",
                  gap: 2,
                }}
              >
                <Box
                  sx={{
                    p: 1.5,
                    borderRadius: 2,
                    bgcolor: "rgba(255,255,255,0.2)",
                    backdropFilter: "blur(10px)",
                    display: "flex",
                  }}
                >
                  <VisibilityIcon sx={{ fontSize: 28 }} />
                </Box>
      
                <Box flex={1}>
                  <Typography variant="h5" fontWeight={700}>
                    Shift Details
                  </Typography>
                </Box>
      
                <IconButton
                  onClick={() => setOpenView(false)}
                  sx={{
                    color: "white",
                    "&:hover": { bgcolor: "rgba(255,255,255,0.15)" },
                  }}
                >
                  <CloseIcon />
                </IconButton>
              </Box>
      
              <DialogContent sx={{ p: 4 }}>
                {selectedShift && (
                  <Stack spacing={3}>
                    <Box>
                      <Typography variant="subtitle2" fontWeight={600} color="text.secondary" sx={{ mb: 1 }}>
                        Name
                      </Typography>
                      <Typography variant="body1" fontWeight={600}>
                        {selectedShift.name}
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="subtitle2" fontWeight={600} color="text.secondary" sx={{ mb: 1 }}>
                        Time
                      </Typography>
                      <Typography variant="body1" fontWeight={600}>
                        {selectedShift.startTime} - {selectedShift.endTime}
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="subtitle2" fontWeight={600} color="text.secondary" sx={{ mb: 1 }}>
                        Type
                      </Typography>
                      <Chip
                        label={selectedShift.isNightShift ? "Night Shift" : "Day Shift"}
                        icon={<CheckCircleOutlineIcon />}
                        sx={{
                          fontWeight: 600,
                          bgcolor: selectedShift.isNightShift
                            ? alpha(theme.palette.warning.main, 0.1)
                            : alpha(theme.palette.success.main, 0.1),
                          color: selectedShift.isNightShift
                            ? theme.palette.warning.main
                            : theme.palette.success.main,
                        }}
                      />
                    </Box>
                  </Stack>
                )}
              </DialogContent>
      
              <DialogActions sx={{ p: 3 }}>
                <Button
                  onClick={() => setOpenView(false)}
                  variant="contained"
                  sx={{ borderRadius: 2 }}
                >
                  Close
                </Button>
              </DialogActions>
            </Dialog>
      
            {/* Delete Confirmation Dialog */}
            <Dialog open={confirmDelete} onClose={() => setConfirmDelete(false)}>
              <DialogTitle sx={{ fontWeight: 700 }}>Confirm Delete</DialogTitle>
              <DialogContent>
                <Typography>Are you sure you want to delete this shift?</Typography>
              </DialogContent>
              <DialogActions>
                <Button onClick={() => setConfirmDelete(false)}>Cancel</Button>
                <Button onClick={confirmDeleteShift} color="error" variant="contained">
                  Delete
                </Button>
              </DialogActions>
            </Dialog>
      
            {/* Snackbar for notifications */}
            <Snackbar
              open={snack.open}
              autoHideDuration={4000}
              onClose={closeSnack}
              anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            >
              <MuiAlert onClose={closeSnack} severity={snack.severity} sx={{ width: "100%" }} variant="filled">
                {snack.message}
              </MuiAlert>
            </Snackbar>
          </Box>
        );
      };
      
      export default ShiftPage;
      