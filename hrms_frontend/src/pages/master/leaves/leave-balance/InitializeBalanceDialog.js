import React from "react";
import {
  Dialog,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Stack,
  MenuItem,
  Box,
  Typography,
  useTheme,
  alpha,
  IconButton,
  InputAdornment,
} from "@mui/material";

import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import CloseIcon from "@mui/icons-material/Close";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";

const InitializeBalanceDialog = ({
  open,
  onClose,
  employees,
  selectedEmployee,
  setSelectedEmployee,
  year,
  errors,
  onInitialize,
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
            <AddCircleOutlineIcon fontSize="large" />
          </Box>
          <Box>
            <Typography variant="h5" fontWeight={800}>
              Initialize Balance
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9, mt: 0.5 }}>
              Allocate leave days for an employee
            </Typography>
          </Box>
        </Stack>
      </Box>

      <DialogContent sx={{ p: 3, mt: 1 }}>
        <Stack spacing={3}>
          {/* Year Field (Read Only) */}
          <TextField
            label="Year"
            value={year}
            disabled
            fullWidth
            variant="filled"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <CalendarTodayIcon color="action" />
                </InputAdornment>
              ),
            }}
            sx={{
              "& .MuiFilledInput-root": {
                borderRadius: 2,
                bgcolor: alpha(theme.palette.grey[500], 0.05),
              },
            }}
          />

          {/* Employee Select Field */}
          <TextField
            select
            label="Select Employee"
            placeholder="Choose an employee"
            value={selectedEmployee}
            onChange={(e) => setSelectedEmployee(e.target.value)}
            error={!!errors.employee}
            helperText={errors.employee}
            fullWidth
            variant="outlined"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <PersonOutlineIcon color="primary" />
                </InputAdornment>
              ),
            }}
            SelectProps={{
              displayEmpty: true,
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 2,
                "&:hover fieldset": { borderColor: theme.palette.primary.main },
              },
            }}
          >
            <MenuItem value="" disabled>
              <Typography color="text.secondary">Select an employee...</Typography>
            </MenuItem>
            {employees.map((emp) => (
              <MenuItem key={emp.id} value={emp.id}>
                {emp.fullName}
              </MenuItem>
            ))}
          </TextField>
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
          onClick={onInitialize}
          startIcon={<AddCircleOutlineIcon />}
          sx={{
            borderRadius: 2,
            px: 4,
            boxShadow: "0 4px 14px rgba(25, 118, 210, 0.3)",
            "&:hover": {
              boxShadow: "0 6px 20px rgba(25, 118, 210, 0.4)",
            },
          }}
        >
          Initialize
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default InitializeBalanceDialog;