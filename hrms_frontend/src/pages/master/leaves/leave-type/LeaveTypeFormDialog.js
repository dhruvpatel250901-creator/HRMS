import React from "react";
import {
  Dialog,
  IconButton,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Stack,
  Switch,
  FormControlLabel,
  Box,
  Typography,
  alpha,
  useTheme,
  InputAdornment,
  Divider,
} from "@mui/material";

import EventNoteIcon from "@mui/icons-material/EventNote";
import DescriptionIcon from "@mui/icons-material/Description";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
// import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import CurrencyRupeeIcon from '@mui/icons-material/CurrencyRupee';
import SwapHorizIcon from "@mui/icons-material/SwapHoriz";
import CloseIcon from "@mui/icons-material/Close";

const LeaveTypeFormDialog = ({
  open,
  onClose,
  onSubmit,
  form,
  setForm,
  errors,
  isEdit,
}) => {
  const theme = useTheme();

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          boxShadow: "0px 8px 40px rgba(0,0,0,0.12)",
          overflow: "hidden",
        },
      }}
    >
      {/* Modern Header */}
      <Box
        sx={{
          background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
          p: 3,
          pb: 4,
          color: "white",
          position: "relative",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            top: 8,
            right: 8,
          }}
        >
          <IconButton
            onClick={onClose}
            sx={{ color: "rgba(255,255,255,0.7)", "&:hover": { color: "white" } }}
          >
            <CloseIcon />
          </IconButton>
        </Box>
        
        <Stack direction="row" spacing={2} alignItems="center">
          <Box
            sx={{
              p: 1.5,
              borderRadius: 2,
              bgcolor: "rgba(255,255,255,0.2)",
              display: "flex",
            }}
          >
            <EventNoteIcon fontSize="large" />
          </Box>
          <Box>
            <Typography variant="h5" fontWeight={800}>
              {isEdit ? "Edit Leave Type" : "New Leave Type"}
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9, mt: 0.5 }}>
              {isEdit ? "Update leave policy details" : "Define a new category for leave"}
            </Typography>
          </Box>
        </Stack>
      </Box>

      <DialogContent sx={{ p: 3, mt: 1 }}>
        <Stack spacing={3}>
          {/* Name Field */}
          <TextField
            label="Leave Name"
            placeholder="e.g., Annual Leave, Sick Leave"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            error={!!errors?.name}
            helperText={errors?.name}
            fullWidth
            variant="outlined"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <EventNoteIcon color="primary" />
                </InputAdornment>
              ),
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 2,
                "&:hover fieldset": { borderColor: theme.palette.primary.main },
              },
            }}
          />

          {/* Description Field */}
          <TextField
            label="Description"
            placeholder="Brief details about this leave type"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            fullWidth
            multiline
            rows={2}
            variant="outlined"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <DescriptionIcon color="action" />
                </InputAdornment>
              ),
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 2,
              },
            }}
          />

          {/* Max Days Field */}
          <TextField
            label="Max Days Per Year"
            type="number"
            value={form.maxDaysPerYear}
            onChange={(e) => setForm({ ...form, maxDaysPerYear: e.target.value })}
            error={!!errors?.maxDaysPerYear}
            helperText={errors?.maxDaysPerYear}
            fullWidth
            variant="outlined"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <CalendarTodayIcon color="primary" />
                </InputAdornment>
              ),
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 2,
              },
            }}
          />

          <Divider sx={{ my: 1 }} />

          {/* Toggle Switches */}
          <Box
            sx={{
              p: 2,
              borderRadius: 2,
              bgcolor: alpha(theme.palette.background.default, 1),
              border: `1px solid ${theme.palette.divider}`,
            }}
          >
            <Stack spacing={2}>
              <FormControlLabel
                control={
                  <Switch
                    checked={form.isPaid}
                    onChange={(e) => setForm({ ...form, isPaid: e.target.checked })}
                    color="primary"
                  />
                }
                label={
                  <Stack direction="row" spacing={1} alignItems="center">
                    <CurrencyRupeeIcon fontSize="small" color="action" />
                    <Typography variant="body1" fontWeight={500}>
                      Paid Leave
                    </Typography>
                  </Stack>
                }
                sx={{ m: 0, width: "100%", justifyContent: "space-between" }}
              />

              <FormControlLabel
                control={
                  <Switch
                    checked={form.isCarryForward}
                    onChange={(e) =>
                      setForm({ ...form, isCarryForward: e.target.checked })
                    }
                    color="primary"
                  />
                }
                label={
                  <Stack direction="row" spacing={1} alignItems="center">
                    <SwapHorizIcon fontSize="small" color="action" />
                    <Typography variant="body1" fontWeight={500}>
                      Allow Carry Forward
                    </Typography>
                  </Stack>
                }
                sx={{ m: 0, width: "100%", justifyContent: "space-between" }}
              />
            </Stack>
          </Box>

          {/* Conditional Field */}
          {form.isCarryForward && (
            <TextField
              label="Max Carry Forward Days"
              type="number"
              value={form.maxCarryForwardDays}
              onChange={(e) =>
                setForm({
                  ...form,
                  maxCarryForwardDays: e.target.value,
                })
              }
              fullWidth
              variant="outlined"
              autoFocus
              sx={{
                animation: "fadeIn 0.3s ease-in-out",
                "@keyframes fadeIn": {
                  "0%": { opacity: 0, transform: "translateY(-10px)" },
                  "100%": { opacity: 1, transform: "translateY(0)" },
                },
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                },
              }}
            />
          )}
        </Stack>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 3 }}>
        <Button
          onClick={onClose}
          variant="outlined"
          sx={{
            borderRadius: 2,
            px: 3,
            color: "text.secondary",
            borderColor: theme.palette.divider,
          }}
        >
          Cancel
        </Button>
        <Button
          variant="contained"
          onClick={onSubmit}
          sx={{
            borderRadius: 2,
            px: 4,
            boxShadow: "0 4px 14px rgba(25, 118, 210, 0.3)",
            "&:hover": {
              boxShadow: "0 6px 20px rgba(25, 118, 210, 0.4)",
            },
          }}
        >
          {isEdit ? "Update Changes" : "Create Leave Type"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default LeaveTypeFormDialog;