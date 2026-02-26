import React, { forwardRef, useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
  Stack,
  Typography,
  IconButton,
  Box,
  Slide,
  useTheme,
  useMediaQuery,
  CircularProgress,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";

import { assignEmployeeKpi } from "../../../../api/employeeKpiApi";
import { getEmployees } from "../../../../api/employeeApi";
import { getKpis } from "../../../../api/kpiApi";

// 1. Custom Transition
const Transition = forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

export default function EmployeeKpiAssignForm({ open, onClose, onSuccess }) {
  const [employees, setEmployees] = useState([]);
  const [kpis, setKpis] = useState([]);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    employeeId: "",
    kpiId: "",
    year: new Date().getFullYear(),
    month: new Date().getMonth() + 1,
    targetValue: "",
  });

  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("sm"));

  useEffect(() => {
    if (!open) return;

    Promise.all([getEmployees(), getKpis()])
      .then(([empRes, kpiRes]) => {
        setEmployees(empRes.data || []);
        setKpis(kpiRes.data || []);
      })
      .catch(console.error);
  }, [open]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);

      const payload = {
        employeeId: form.employeeId,
        kpiId: form.kpiId,
        year: Number(form.year),
        month: Number(form.month),
        targetValue: Number(form.targetValue),
      };

      await assignEmployeeKpi(payload);

      onSuccess?.();
      onClose();
    } catch (err) {
      alert(
        err?.response?.data?.message ||
          "KPI already assigned for this employee"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    onClose();
  };

  return (
    <Dialog
      open={open}
      TransitionComponent={Transition}
      keepMounted
      onClose={handleClose}
      fullScreen={fullScreen}
      PaperProps={{
        elevation: 24,
        sx: {
          borderRadius: { xs: 0, sm: "16px" },
          maxWidth: "550px",
          width: "100%",
        },
      }}
    >
      {/* Header */}
      <DialogTitle
        sx={{
          m: 0,
          p: 3,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: "1px solid",
          borderColor: "divider",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              bgcolor: "primary.light",
              color: "primary.main",
              borderRadius: "50%",
              p: 0.75,
            }}
          >
            <AddCircleOutlineIcon fontSize="small" />
          </Box>
          <Typography variant="h6" component="div" fontWeight="600">
            Assign KPI
          </Typography>
        </Box>
        <IconButton aria-label="close" onClick={handleClose} size="small">
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>

      {/* Content */}
      <DialogContent sx={{ p: 3, pt: 4 }}>
        <Stack spacing={2.5}>
          <Typography variant="body2" color="text.secondary">
            Assign a Key Performance Indicator to an employee for a specific period.
          </Typography>

          {/* Employee Select */}
          <TextField
            select
            label="Employee *"
            name="employeeId"
            value={form.employeeId}
            onChange={handleChange}
            fullWidth
            SelectProps={{
              native: false, // Ensures Material UI MenuItem rendering
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                bgcolor: "grey.50",
                borderRadius: "8px",
              },
            }}
          >
            <MenuItem value="" disabled>
              <em>Select an Employee</em>
            </MenuItem>
            {employees.map((e) => (
              <MenuItem key={e.id} value={e.id}>
                {e.fullName ||
                  e.employeeName ||
                  `${e.firstName ?? ""} ${e.lastName ?? ""}`}
              </MenuItem>
            ))}
          </TextField>

          {/* KPI Select */}
          <TextField
            select
            label="KPI *"
            name="kpiId"
            value={form.kpiId}
            onChange={handleChange}
            fullWidth
            SelectProps={{
              native: false,
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                bgcolor: "grey.50",
                borderRadius: "8px",
              },
            }}
          >
            <MenuItem value="" disabled>
              <em>Select a KPI</em>
            </MenuItem>
            {kpis.map((k) => (
              <MenuItem key={k.id} value={k.id}>
                <Box component="span" sx={{ fontWeight: 500 }}>
                  {k.name}
                </Box>
                <Box component="span" sx={{ ml: 1, color: "text.secondary", fontSize: "0.8em" }}>
                  ({k.weightage}%)
                </Box>
              </MenuItem>
            ))}
          </TextField>

          {/* Year & Month Row */}
          <Stack direction="row" spacing={2}>
            <TextField
              label="Year"
              name="year"
              type="number"
              value={form.year}
              onChange={handleChange}
              fullWidth
              sx={{
                "& .MuiOutlinedInput-root": {
                  bgcolor: "grey.50",
                  borderRadius: "8px",
                },
              }}
            />
            <TextField
              label="Month"
              name="month"
              type="number"
              value={form.month}
              onChange={handleChange}
              fullWidth
              sx={{
                "& .MuiOutlinedInput-root": {
                  bgcolor: "grey.50",
                  borderRadius: "8px",
                },
              }}
            />
          </Stack>

          {/* Target Value */}
          <TextField
            label="Target Value *"
            name="targetValue"
            type="number"
            value={form.targetValue}
            onChange={handleChange}
            fullWidth
            sx={{
              "& .MuiOutlinedInput-root": {
                bgcolor: "grey.50",
                borderRadius: "8px",
              },
            }}
          />

          {/* Helper Text */}
          <Box
            sx={{
              mt: 1,
              p: 1.5,
              bgcolor: "warning.light",
              color: "warning.dark",
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            <Typography variant="caption" sx={{ fontWeight: 500 }}>
              Note:
            </Typography>
            <Typography variant="caption">
              KPI will be created in <strong>Draft</strong> state.
            </Typography>
          </Box>
        </Stack>
      </DialogContent>

      {/* Actions */}
      <DialogActions sx={{ p: 3, pt: 0 }}>
        <Button
          onClick={handleClose}
          color="inherit"
          sx={{
            fontWeight: 600,
            borderRadius: "8px",
            textTransform: "none",
            px: 2,
          }}
        >
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={loading || !form.employeeId || !form.kpiId || !form.targetValue}
          disableElevation
          sx={{
            fontWeight: 600,
            borderRadius: "8px",
            textTransform: "none",
            px: 3,
            minWidth: "100px",
            boxShadow: "none",
            "&:hover": {
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            },
          }}
        >
          {loading ? <CircularProgress size={24} color="inherit" /> : "Assign KPI"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}