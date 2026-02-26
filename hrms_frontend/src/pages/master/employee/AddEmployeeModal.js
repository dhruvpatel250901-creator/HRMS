import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  MenuItem,
  Divider,
  Snackbar,
  Typography,
  Alert as MuiAlert,
  Box,
  alpha,
  useTheme,
  Fade,
  IconButton,
  Grid,
} from "@mui/material";

import CloseIcon from "@mui/icons-material/Close";
import PersonAddAlt1Icon from "@mui/icons-material/PersonAddAlt1";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";

import { createEmployee } from "../../../api/employeeApi";
import { getDepartments } from "../../../api/departmentApi";
import { getDesignations } from "../../../api/designationApi";
import { authStorage } from "../../../utils/authStorage";

export default function AddEmployeeModal({ open, onClose, onSuccess }) {
  const theme = useTheme();
  const user = authStorage.getUser();

  const [form, setForm] = useState({
    userId: user?.id,
    firstName: "",
    lastName: "",
    workEmail: "",
    phoneNumber: "",
    departmentId: "",
    designationId: "",
    managerId: null,
  });

  const [departments, setDepartments] = useState([]);
  const [designations, setDesignations] = useState([]);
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
      loadDropdowns();
      setForm({
        userId: user?.id,
        firstName: "",
        lastName: "",
        workEmail: "",
        phoneNumber: "",
        departmentId: "",
        designationId: "",
        managerId: null,
      });
      setErrors({});
    }
    // eslint-disable-next-line
  }, [open, user?.id]);

  const loadDropdowns = async () => {
    try {
      const [dRes, gRes] = await Promise.all([getDepartments(), getDesignations()]);
      setDepartments(dRes?.data ?? dRes ?? []);
      setDesignations(gRes?.data ?? gRes ?? []);
    } catch (err) {
      console.error(err);
      showSnack("Failed to load dropdown data", "error");
    }
  };

  const handleChange = (key, value) => {
    setForm((p) => ({ ...p, [key]: value }));
    if (errors[key]) {
      setErrors((p) => ({ ...p, [key]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!form.firstName.trim()) newErrors.firstName = "First Name is required";
    if (!form.lastName.trim()) newErrors.lastName = "Last Name is required";
    if (!form.workEmail.trim()) newErrors.workEmail = "Work Email is required";
    if (!form.departmentId) newErrors.departmentId = "Department is required";
    if (!form.designationId) newErrors.designationId = "Designation is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (!validateForm()) return;
    setConfirmOpen(true);
  };

  const confirmSave = async () => {
    try {
      setLoading(true);
      await createEmployee(form);
      showSnack("Employee created successfully");
      onClose();
      onSuccess("Employee created successfully");
    } catch (err) {
      console.error(err);
      showSnack(err?.response?.data?.message || "Failed to create employee", "error");
    } finally {
      setLoading(false);
      setConfirmOpen(false);
    }
  };

  return (
    <>
      {/* Main Add Employee Dialog */}
      <Dialog
        open={open}
        onClose={onClose}
        fullWidth
        maxWidth="md"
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
          {/* Decorative Circle */}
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
            <PersonAddAlt1Icon sx={{ fontSize: 28 }} />
          </Box>

          <Box flex={1}>
            <Typography variant="h5" fontWeight={700}>
              Add New Employee
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9, mt: 0.5 }}>
              Create a new employee record
            </Typography>
          </Box>

          <IconButton
            onClick={onClose}
            sx={{
              color: "white",
              "&:hover": { bgcolor: "rgba(255,255,255,0.15)" },
            }}
          >
            <CloseIcon />
          </IconButton>
        </Box>

        <DialogContent sx={{ p: 4 }}>
          <Box sx={{ maxWidth: 600, mx: "auto" }}>
            <Grid container spacing={3}>
              {/* First Name */}
              <Grid item xs={12}>
                <Typography variant="subtitle2" fontWeight={600} color="text.secondary" sx={{ mb: 1.5, ml: 1 }}>
                  FIRST NAME
                </Typography>
                <TextField
                  fullWidth
                  value={form.firstName}
                  onChange={(e) => handleChange("firstName", e.target.value)}
                  error={!!errors.firstName}
                  placeholder="e.g. John"
                  variant="outlined"
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 3,
                    },
                  }}
                />
                {errors.firstName && <Typography variant="caption" color="error" sx={{ ml: 1, mt: 0.5, display: "block" }}>{errors.firstName}</Typography>}
              </Grid>

              {/* Last Name */}
              <Grid item xs={12}>
                <Typography variant="subtitle2" fontWeight={600} color="text.secondary" sx={{ mb: 1.5, ml: 1 }}>
                  LAST NAME
                </Typography>
                <TextField
                  fullWidth
                  value={form.lastName}
                  onChange={(e) => handleChange("lastName", e.target.value)}
                  error={!!errors.lastName}
                  placeholder="e.g. Doe"
                  variant="outlined"
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 3,
                    },
                  }}
                />
                {errors.lastName && <Typography variant="caption" color="error" sx={{ ml: 1, mt: 0.5, display: "block" }}>{errors.lastName}</Typography>}
              </Grid>

              {/* Work Email */}
              <Grid item xs={12}>
                <Typography variant="subtitle2" fontWeight={600} color="text.secondary" sx={{ mb: 1.5, ml: 1 }}>
                  WORK EMAIL
                </Typography>
                <TextField
                  fullWidth
                  value={form.workEmail}
                  onChange={(e) => handleChange("workEmail", e.target.value)}
                  error={!!errors.workEmail}
                  placeholder="e.g. john.doe@company.com"
                  variant="outlined"
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 3,
                    },
                  }}
                />
                {errors.workEmail && <Typography variant="caption" color="error" sx={{ ml: 1, mt: 0.5, display: "block" }}>{errors.workEmail}</Typography>}
              </Grid>

              {/* Phone Number */}
              <Grid item xs={12}>
                <Typography variant="subtitle2" fontWeight={600} color="text.secondary" sx={{ mb: 1.5, ml: 1 }}>
                  PHONE NUMBER
                </Typography>
                <TextField
                  fullWidth
                  value={form.phoneNumber}
                  onChange={(e) => handleChange("phoneNumber", e.target.value)}
                  placeholder="e.g. +1234567890"
                  variant="outlined"
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 3,
                    },
                  }}
                />
              </Grid>

              {/* Department */}
              <Grid item xs={12}>
                <Typography variant="subtitle2" fontWeight={600} color="text.secondary" sx={{ mb: 1.5, ml: 1 }}>
                  DEPARTMENT
                </Typography>
                <TextField
                  select
                  fullWidth
                  value={form.departmentId}
                  onChange={(e) => handleChange("departmentId", e.target.value)}
                  error={!!errors.departmentId}
                  variant="outlined"
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 3,
                    },
                  }}
                >
                  <MenuItem value="" disabled>Select Department</MenuItem>
                  {departments.map((d) => (
                    <MenuItem key={d.id} value={d.id}>{d.name}</MenuItem>
                  ))}
                </TextField>
                {errors.departmentId && <Typography variant="caption" color="error" sx={{ ml: 1, mt: 0.5, display: "block" }}>{errors.departmentId}</Typography>}
              </Grid>

              {/* Designation */}
              <Grid item xs={12}>
                <Typography variant="subtitle2" fontWeight={600} color="text.secondary" sx={{ mb: 1.5, ml: 1 }}>
                  DESIGNATION
                </Typography>
                <TextField
                  select
                  fullWidth
                  value={form.designationId}
                  onChange={(e) => handleChange("designationId", e.target.value)}
                  error={!!errors.designationId}
                  variant="outlined"
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 3,
                    },
                  }}
                >
                  <MenuItem value="" disabled>Select Designation</MenuItem>
                  {designations.map((d) => (
                    <MenuItem key={d.id} value={d.id}>{d.name}</MenuItem>
                  ))}
                </TextField>
                {errors.designationId && <Typography variant="caption" color="error" sx={{ ml: 1, mt: 0.5, display: "block" }}>{errors.designationId}</Typography>}
              </Grid>
            </Grid>
          </Box>
        </DialogContent>

        <Divider />

        <DialogActions sx={{ p: 3, pt: 2 }}>
          <Button
            onClick={onClose}
            variant="outlined"
            sx={{
              borderRadius: 2,
              px: 3,
              py: 1,
              borderColor: "grey.300",
              color: "text.secondary",
              "&:hover": { borderColor: "grey.400", bgcolor: "grey.50" },
            }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            disabled={loading}
            variant="contained"
            sx={{
              borderRadius: 2,
              px: 4,
              py: 1,
              boxShadow: "0 4px 14px 0 rgba(25, 118, 210, 0.3)",
              fontWeight: 600,
            }}
          >
            {loading ? "Creating..." : "Add Employee"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Confirmation Dialog */}
      <Dialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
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
            <CheckCircleOutlineIcon sx={{ fontSize: 40, color: "success.main" }} />
          </Box>

          <Typography variant="h5" fontWeight={700} gutterBottom>
            Confirm Action
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Are you sure you want to add this employee?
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
              {form.firstName} {form.lastName}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {form.workEmail}
            </Typography>
          </Box>
        </DialogContent>

        <DialogActions sx={{ pb: 3, px: 3, justifyContent: "center", gap: 2 }}>
          <Button
            onClick={() => setConfirmOpen(false)}
            variant="outlined"
            sx={{ borderRadius: 2, px: 4 }}
          >
            Cancel
          </Button>
          <Button
            onClick={confirmSave}
            variant="contained"
            color="success"
            sx={{
              borderRadius: 2,
              px: 4,
              boxShadow: "0 4px 14px 0 rgba(46, 125, 50, 0.3)",
            }}
          >
            Yes, Create
          </Button>
        </DialogActions>
      </Dialog>

      {/* Notifications */}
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
}