import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  IconButton,
  Stack,
  Typography,
  Chip,
  TextField,
  MenuItem,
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
  Avatar,
} from "@mui/material";

import VisibilityIcon from "@mui/icons-material/Visibility";
import SyncAltIcon from "@mui/icons-material/SyncAlt";
import RefreshIcon from "@mui/icons-material/Refresh";
import PeopleIcon from "@mui/icons-material/People";
import CloseIcon from "@mui/icons-material/Close";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import AccessTimeIcon from "@mui/icons-material/AccessTime";

import { getEmployees } from "../../../api/employeeApi";
import {
  getShiftByEmpId,
  assignEmployeeShift,
} from "../../../api/employeeShiftApi";
import { getShifts } from "../../../api/shiftApi";

const EmployeeShiftPage = () => {
  const theme = useTheme();
  // eslint-disable-next-line
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [employees, setEmployees] = useState([]);
  const [shifts, setShifts] = useState([]);
  const [loading, setLoading] = useState(false);

  const [openView, setOpenView] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [shiftHistory, setShiftHistory] = useState([]);

  const [openAssign, setOpenAssign] = useState(false);
  const [confirmAssign, setConfirmAssign] = useState(false);
  const [assignForm, setAssignForm] = useState({
    employeeId: "",
    shiftId: "",
    effectiveFrom: "",
    effectiveTo: "",
  });
  const [errors, setErrors] = useState({});

  const [snack, setSnack] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const showSnack = (message, severity = "success") => {
    setSnack({ open: true, message, severity });
  };

  const closeSnack = () => setSnack((p) => ({ ...p, open: false }));

  const loadEmployees = async () => {
    setLoading(true);
    try {
      const res = await getEmployees();
      const mapped = (Array.isArray(res.data) ? res.data : []).map((emp) => ({
        id: emp.id,
        fullName: emp.fullName,
      }));
      setEmployees(mapped);
    } catch {
      showSnack("Failed to load employees", "error");
    }
    setLoading(false);
  };

  const loadShifts = async () => {
    try {
      const res = await getShifts();
      setShifts(Array.isArray(res.data) ? res.data : []);
    } catch {
      showSnack("Failed to load shifts", "error");
    }
  };

  useEffect(() => {
    loadEmployees();
    loadShifts();
    // eslint-disable-next-line
  }, []);

  const getShiftName = (shiftId) => {
    return shifts.find((s) => s.id === shiftId)?.name || "Unknown Shift";
  };

  const handleView = async (employee) => {
    setSelectedEmployee(employee);
    try {
      const res = await getShiftByEmpId(employee.id);
      setShiftHistory(Array.isArray(res.data) ? res.data : []);
      setOpenView(true);
    } catch {
      showSnack("Failed to load shift history", "error");
    }
  };

  const openAssignDialog = (employee) => {
    setSelectedEmployee(employee);
    setAssignForm({
      employeeId: employee.id,
      shiftId: "",
      effectiveFrom: "",
    });
    setErrors({});
    setOpenAssign(true);
  };

  const handleAssign = () => {
    const newErrors = {};
    if (!assignForm.shiftId) newErrors.shiftId = "Shift is required.";
    if (!assignForm.effectiveFrom)
      newErrors.effectiveFrom = "Effective date is required.";
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;
    setConfirmAssign(true);
  };

  const confirmAssignShift = async () => {
    const payload = {
      employeeId: assignForm.employeeId,
      shiftId: assignForm.shiftId,
      effectiveFrom: new Date(assignForm.effectiveFrom).toISOString(),
      effectiveTo: assignForm.effectiveTo
        ? new Date(assignForm.effectiveTo).toISOString()
        : null,
    };

    try {
      await assignEmployeeShift(payload);
      showSnack("Shift assigned successfully", "success");
      setOpenAssign(false);
      setConfirmAssign(false);
      if (selectedEmployee) {
        handleView(selectedEmployee);
      }
    } catch (err) {
      showSnack(
        err.response?.data?.message || "Failed to assign shift",
        "error",
      );
    }
  };

  if (loading && employees.length === 0) {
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
                Employee Shift
              </Typography>
              <Typography variant="body1" sx={{ opacity: 0.9, mt: 0.5 }}>
                Assign and manage employee shifts efficiently.
              </Typography>
              <Chip
                icon={<AccessTimeIcon sx={{ color: "white !important" }} />}
                label={`${employees.length} Total Employees`}
                sx={{
                  mt: 2,
                  bgcolor: "rgba(255,255,255,0.2)",
                  color: "white",
                  fontWeight: 600,
                  backdropFilter: "blur(5px)",
                }}
              />
            </Box>

            <Tooltip title="Refresh Data">
              <IconButton
                onClick={loadEmployees}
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
        </Paper>
      </Fade>

      <Box maxWidth="lg" mx="auto">
        {!loading && employees.length === 0 ? (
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
                <PeopleIcon sx={{ fontSize: 50, color: "primary.main" }} />
              </Box>
              <Typography variant="h5" fontWeight={700} gutterBottom>
                No Employees Found
              </Typography>
              <Typography
                variant="body1"
                color="text.secondary"
                sx={{ mb: 4, maxWidth: 400, mx: "auto" }}
              >
                Add employees to manage their shifts.
              </Typography>
            </Paper>
          </Fade>
        ) : (
          <Stack spacing={2}>
            {employees.map((emp, index) => (
              <Fade in={true} key={emp.id} timeout={300 + index * 100}>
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
                            width: 48,
                            height: 48,
                            bgcolor: alpha(theme.palette.primary.main, 0.1),
                            color: "primary.main",
                            fontWeight: 700,
                          }}
                        >
                          {emp.fullName?.charAt(0) || "E"}
                        </Avatar>
                        <Box>
                          <Typography variant="h6" fontWeight={700}>
                            {emp.fullName}
                          </Typography>
                        </Box>
                      </Box>

                      <Stack direction="row" spacing={1}>
                        <Tooltip title="View Shift History">
                          <IconButton
                            color="primary"
                            onClick={() => handleView(emp)}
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
                            <VisibilityIcon />
                          </IconButton>
                        </Tooltip>

                        <Tooltip title="Assign Shift">
                          <IconButton
                            color="primary"
                            onClick={() => openAssignDialog(emp)}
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
                            <SyncAltIcon />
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
            <PeopleIcon sx={{ fontSize: 28 }} />
          </Box>

          <Box flex={1}>
            <Typography variant="h5" fontWeight={700}>
              Shift History
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9, mt: 0.5 }}>
              {selectedEmployee?.fullName}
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

        <Divider />
        <DialogContent sx={{ p: 4 }}>
          {shiftHistory.length === 0 ? (
            <Typography color="text.secondary" align="center" sx={{ py: 4 }}>
              No shift history found.
            </Typography>
          ) : (
            <Stack spacing={2}>
              {shiftHistory.map((s, index) => (
                <Paper
                  key={index}
                  elevation={0}
                  sx={{
                    p: 2,
                    borderRadius: 2,
                    border: `1px solid ${theme.palette.divider}`,
                  }}
                >
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                  >
                    <Box>
                      <Typography fontWeight={700}>
                        {shifts.length === 0
                          ? "Loading..."
                          : getShiftName(s.shiftId)}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        From: {new Date(s.effectiveFrom).toLocaleDateString()}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        To:{" "}
                        {s.effectiveTo
                          ? new Date(s.effectiveTo).toLocaleDateString()
                          : "Present"}
                      </Typography>
                    </Box>
                    {(() => {
                      const today = new Date();
                      const from = new Date(s.effectiveFrom);
                      const to = s.effectiveTo ? new Date(s.effectiveTo) : null;

                      let label = "Inactive";
                      let color = "default";

                      if (today < from) {
                        label = "Upcoming";
                        color = "info";
                      } else if (!to || today <= to) {
                        label = "Active";
                        color = "success";
                      }

                      return (
                        <Chip
                          size="small"
                          label={label}
                          color={color}
                          sx={{ fontWeight: 600 }}
                        />
                      );
                    })()}
                  </Stack>
                </Paper>
              ))}
            </Stack>
          )}
        </DialogContent>
        <DialogActions sx={{ p: 3, pt: 1 }}>
          <Button
            onClick={() => setOpenView(false)}
            variant="contained"
            sx={{
              borderRadius: 2,
              px: 4,
              boxShadow: "0 4px 14px 0 rgba(25, 118, 210, 0.3)",
            }}
          >
            Close
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={openAssign}
        onClose={() => setOpenAssign(false)}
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
            <SyncAltIcon sx={{ fontSize: 28 }} />
          </Box>

          <Box flex={1}>
            <Typography variant="h5" fontWeight={700}>
              Assign Shift
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9, mt: 0.5 }}>
              {selectedEmployee?.fullName}
            </Typography>
          </Box>

          <IconButton
            onClick={() => setOpenAssign(false)}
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
                EMPLOYEE
              </Typography>
              <TextField
                fullWidth
                value={selectedEmployee?.fullName || ""}
                disabled
                variant="outlined"
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 3,
                  },
                }}
              />
            </Box>

            <Box>
              <Typography
                variant="subtitle2"
                fontWeight={600}
                color="text.secondary"
                sx={{ mb: 1.5, ml: 1 }}
              >
                SHIFT
              </Typography>
              <TextField
                select
                fullWidth
                value={assignForm.shiftId}
                onChange={(e) =>
                  setAssignForm({ ...assignForm, shiftId: e.target.value })
                }
                error={!!errors.shiftId}
                variant="outlined"
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 3,
                  },
                }}
              >
                <MenuItem value="" disabled>
                  Select Shift
                </MenuItem>
                {shifts.map((s) => (
                  <MenuItem key={s.id} value={s.id}>
                    {s.name} ({s.startTime} - {s.endTime})
                  </MenuItem>
                ))}
              </TextField>
              {errors.shiftId && (
                <Typography
                  variant="caption"
                  color="error"
                  sx={{ ml: 1, mt: 0.5, display: "block" }}
                >
                  {errors.shiftId}
                </Typography>
              )}
            </Box>

            <Box>
              <Typography
                variant="subtitle2"
                fontWeight={600}
                color="text.secondary"
                sx={{ mb: 1.5, ml: 1 }}
              >
                EFFECTIVE FROM
              </Typography>
              <TextField
                type="date"
                fullWidth
                InputLabelProps={{ shrink: true }}
                value={assignForm.effectiveFrom}
                onChange={(e) =>
                  setAssignForm({
                    ...assignForm,
                    effectiveFrom: e.target.value,
                  })
                }
                error={!!errors.effectiveFrom}
                variant="outlined"
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 3,
                  },
                }}
              />
              {errors.effectiveFrom && (
                <Typography
                  variant="caption"
                  color="error"
                  sx={{ ml: 1, mt: 0.5, display: "block" }}
                >
                  {errors.effectiveFrom}
                </Typography>
              )}
            </Box>

            <Box mt={3}>
              <Typography
                variant="subtitle2"
                fontWeight={600}
                color="text.secondary"
                sx={{ mb: 1.5, ml: 1 }}
              >
                EFFECTIVE TO
              </Typography>

              <TextField
                type="date"
                fullWidth
                InputLabelProps={{ shrink: true }}
                value={assignForm.effectiveTo}
                onChange={(e) =>
                  setAssignForm({ ...assignForm, effectiveTo: e.target.value })
                }
                error={!!errors.effectiveTo}
                variant="outlined"
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 3,
                  },
                }}
              />

              {errors.effectiveTo && (
                <Typography
                  variant="caption"
                  color="error"
                  sx={{ ml: 1, mt: 0.5, display: "block" }}
                >
                  {errors.effectiveTo}
                </Typography>
              )}
            </Box>
          </Stack>
        </DialogContent>

        <Divider />

        <DialogActions sx={{ p: 3, pt: 2 }}>
          <Button
            onClick={() => setOpenAssign(false)}
            variant="outlined"
            sx={{
              borderRadius: 2,
              px: 3,
              py: 1,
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
            onClick={handleAssign}
            variant="contained"
            sx={{
              borderRadius: 2,
              px: 4,
              py: 1,
              boxShadow: "0 4px 14px 0 rgba(25, 118, 210, 0.3)",
              fontWeight: 600,
            }}
          >
            Assign Shift
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={confirmAssign}
        onClose={() => setConfirmAssign(false)}
        maxWidth="xs"
        fullWidth
        TransitionComponent={Fade}
        PaperProps={{ sx: { borderRadius: 4 } }}
      >
        <DialogContent sx={{ textAlign: "center", py: 5, px: 4 }}>
          <Box
            sx={{
              width: 80,
              height: 80,
              borderRadius: "50%",
              bgcolor: alpha(theme.palette.success.main, 0.1),
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mx: "auto",
              mb: 3,
            }}
          >
            <CheckCircleOutlineIcon
              sx={{ fontSize: 40, color: "success.main" }}
            />
          </Box>

          <Typography variant="h5" fontWeight={700} gutterBottom>
            Confirm Action
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Are you sure you want to assign this shift to{" "}
            {selectedEmployee?.fullName}?
          </Typography>

          <Box
            sx={{
              mt: 3,
              p: 2,
              bgcolor: alpha(theme.palette.primary.main, 0.05),
              borderRadius: 2,
              border: `1px dashed ${theme.palette.primary.light}`,
            }}
          >
            <Typography variant="h6" fontWeight={600} color="primary">
              {shifts.find((s) => s.id === assignForm.shiftId)?.name}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Effective From: {assignForm.effectiveFrom}
            </Typography>
          </Box>
        </DialogContent>

        <DialogActions sx={{ pb: 3, px: 3, justifyContent: "center", gap: 2 }}>
          <Button
            onClick={() => setConfirmAssign(false)}
            variant="outlined"
            sx={{ borderRadius: 2, px: 4 }}
          >
            Cancel
          </Button>
          <Button
            onClick={confirmAssignShift}
            variant="contained"
            color="success"
            sx={{
              borderRadius: 2,
              px: 4,
              boxShadow: "0 4px 14px 0 rgba(46, 125, 50, 0.3)",
            }}
          >
            Yes, Assign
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
    </Box>
  );
};

export default EmployeeShiftPage;
