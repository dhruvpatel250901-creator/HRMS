import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Stack,
  TextField,
  Typography,
  IconButton,
  Box,
  useTheme,
  alpha,
  Divider,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import SendIcon from "@mui/icons-material/Send";

import { applyOvertime } from "../../api/overtimeApi";

const EmployeeOvertimeForm = ({ open, onClose, onSuccess }) => {
  const theme = useTheme();
  const [date, setDate] = useState("");
  const [hours, setHours] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if(!date || !hours) return;
    
    setLoading(true);
    try {
      await applyOvertime({
        date,
        hours: Number(hours),
      });

      setDate("");
      setHours("");
      onClose();
      onSuccess();
    } catch (error) {
        console.error(error);
    } finally {
        setLoading(false);
    }
  };

  return (
    <Dialog 
      open={open} 
      onClose={onClose} 
      fullWidth 
      maxWidth="sm"
      PaperProps={{
        sx: {
          borderRadius: 4,
          boxShadow: "0 24px 48px -12px rgba(0, 0, 0, 0.25)",
          background: theme.palette.mode === 'dark'
            ? `linear-gradient(135deg, ${theme.palette.grey[900]} 0%, ${theme.palette.grey[800]} 100%)`
            : `linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)`,
        }
      }}
    >
      <DialogTitle sx={{ pb: 1 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Stack direction="row" spacing={1.5} alignItems="center">
                <Box sx={{ 
                    p: 1, 
                    borderRadius: 2, 
                    bgcolor: alpha(theme.palette.primary.main, 0.1),
                    color: theme.palette.primary.main
                }}>
                    <AccessTimeIcon />
                </Box>
                <Typography variant="h6" fontWeight={700}>
                    Apply Overtime
                </Typography>
            </Stack>
            <IconButton onClick={onClose} size="small">
                <CloseIcon />
            </IconButton>
        </Stack>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, ml: 5.5 }}>
            Enter the details for your extra working hours.
        </Typography>
      </DialogTitle>

      <Divider sx={{ opacity: 0.1 }} />

      <DialogContent sx={{ mt: 2 }}>
        <Stack spacing={3}>
          <TextField
            fullWidth
            type="date"
            label="Date"
            InputLabelProps={{ shrink: true }}
            value={date}
            onChange={(e) => setDate(e.target.value)}
            InputProps={{
                startAdornment: (
                    <CalendarTodayIcon sx={{ mr: 1, color: 'text.secondary', fontSize: 20 }} />
                )
            }}
            sx={{
                '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                    '&:hover .MuiOutlinedInput-notchedOutline': {
                        borderColor: theme.palette.primary.main,
                    }
                }
            }}
          />
          <TextField
            fullWidth
            type="number"
            label="Hours"
            placeholder="e.g. 2"
            inputProps={{ min: 1, max: 12 }}
            value={hours}
            onChange={(e) => setHours(e.target.value)}
            InputProps={{
                startAdornment: (
                    <AccessTimeIcon sx={{ mr: 1, color: 'text.secondary', fontSize: 20 }} />
                ),
                endAdornment: (
                    <Typography variant="caption" color="text.secondary">hrs</Typography>
                )
            }}
            sx={{
                '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                    '&:hover .MuiOutlinedInput-notchedOutline': {
                        borderColor: theme.palette.primary.main,
                    }
                }
            }}
          />
        </Stack>
      </DialogContent>

      <DialogActions sx={{ p: 3, pt: 1 }}>
        <Button 
            onClick={onClose} 
            variant="outlined" 
            sx={{ 
                borderRadius: 2,
                fontWeight: 600,
                borderColor: theme.palette.divider,
                color: theme.palette.text.primary,
                '&:hover': {
                    borderColor: theme.palette.text.secondary,
                    bgcolor: 'transparent'
                }
            }}
        >
            Cancel
        </Button>
        <Button 
            variant="contained" 
            onClick={handleSubmit}
            disabled={!date || !hours || loading}
            startIcon={<SendIcon />}
            sx={{ 
                borderRadius: 2,
                px: 3,
                fontWeight: 700,
                backgroundColor: theme.palette.primary.main,
                boxShadow: `0 4px 12px ${alpha(theme.palette.primary.main, 0.4)}`,
                '&:hover': {
                    backgroundColor: theme.palette.primary.dark,
                    boxShadow: `0 8px 16px ${alpha(theme.palette.primary.main, 0.5)}`,
                },
                '&.Mui-disabled': {
                    backgroundColor: theme.palette.action.disabledBackground
                }
            }}
        >
            {loading ? "Submitting..." : "Submit Request"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default EmployeeOvertimeForm;