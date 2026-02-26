// src/pages/master/department/AddDepartmentModal.js
import React, { useState, useEffect } from "react";
import {
  Dialog,
  Paper,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Stack,
  Divider,
  Snackbar,
  Typography,
  Alert as MuiAlert,
  Box,
  alpha,
  useTheme,
  Fade,
  IconButton,
} from "@mui/material";

import CloseIcon from "@mui/icons-material/Close";
import ApartmentIcon from "@mui/icons-material/Apartment";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";

import { createDepartment } from "../../../api/departmentApi";

export default function AddDepartmentModal({ open, onClose, onSuccess }) {
  const theme = useTheme();

  const [name, setName] = useState("");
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
      setName("");
      setErrors({});
      setConfirmOpen(false);
    }
  }, [open]);

  const handleChange = (value) => {
    setName(value);
    if (errors.name) {
      setErrors({});
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!name.trim()) newErrors.name = "Department name is required";
    else if (name.trim().length < 2)
      newErrors.name = "Name must be at least 2 characters";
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
      await createDepartment({ name: name.trim() });
      showSnack("Department created successfully");
      onClose();
      onSuccess("Department added successfully");
    } catch (err) {
      console.error(err);
      showSnack(
        err?.response?.data?.message || "Failed to add department",
        "error"
      );
    } finally {
      setLoading(false);
      setConfirmOpen(false);
    }
  };

  return (
    <>
      {/* Main Add Department Dialog */}
      <Dialog
        open={open}
        onClose={onClose}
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
        {/* Gradient Header - Matches DepartmentPage */}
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
            <ApartmentIcon sx={{ fontSize: 28 }} />
          </Box>
          
          <Box flex={1}>
            <Typography variant="h5" fontWeight={700}>
              Add Department
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9, mt: 0.5 }}>
              Create a new department for your organization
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
          <Stack spacing={3}>
            <Box>
              <Typography
                variant="subtitle2"
                fontWeight={600}
                color="text.secondary"
                sx={{ mb: 1.5, ml: 1 }}
              >
                DEPARTMENT NAME
              </Typography>
              <TextField
                fullWidth
                value={name}
                onChange={(e) => handleChange(e.target.value)}
                error={!!errors.name}
                placeholder="e.g. Human Resources"
                variant="outlined"
                InputProps={{
                  sx: {
                    borderRadius: 3,
                    bgcolor: theme.palette.mode === "dark" ? "grey.900" : "grey.50",
                    "&:hover": {
                      bgcolor: theme.palette.mode === "dark" ? "grey.800" : "grey.100",
                    },
                    "&.Mui-focused": {
                      bgcolor: "background.paper",
                    },
                  },
                }}
              />
              {errors.name && (
                <Typography
                  variant="caption"
                  color="error"
                  sx={{ ml: 1, mt: 0.5, display: "block", fontWeight: 500 }}
                >
                  {errors.name}
                </Typography>
              )}
            </Box>
          </Stack>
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
              "&:hover": {
                borderColor: "grey.400",
                bgcolor: "grey.50",
              },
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
              textTransform: "none",
            }}
          >
            {loading ? "Creating..." : "Create Department"}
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
        PaperProps={{
          sx: { borderRadius: 4 },
        }}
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
            Are you sure you want to create this department?
          </Typography>

          <Paper
            elevation={0}
            sx={{
              mt: 3,
              p: 2,
              bgcolor: alpha(theme.palette.primary.main, 0.05),
              borderRadius: 2,
              border: `1px dashed ${theme.palette.primary.light}`,
            }}
          >
            <Typography variant="h6" fontWeight={600} color="primary">
              "{name}"
            </Typography>
          </Paper>
        </DialogContent>

        <DialogActions
          sx={{ pb: 3, px: 3, justifyContent: "center", gap: 2 }}
        >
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