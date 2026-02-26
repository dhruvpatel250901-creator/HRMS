import React, { useState, forwardRef } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box,
  Typography,
  IconButton,
  Slide,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import EmojiEventsOutlinedIcon from "@mui/icons-material/EmojiEventsOutlined";

const Transition = forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

export default function EmployeeKpiFinalizeDialog({ open, onClose, onSubmit }) {
  const [remarks, setRemarks] = useState("");
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("sm"));

  const MAX_CHARS = 500;

  const handleSubmit = () => {
    onSubmit(remarks);
    setRemarks("");
  };

  const handleClose = () => {
    onClose();
    setRemarks("");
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
          maxWidth: "500px",
          width: "100%",
        },
      }}
    >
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
            <EmojiEventsOutlinedIcon fontSize="small" />
          </Box>
          <Typography variant="h6" component="div" fontWeight="600">
            Finalize KPI
          </Typography>
        </Box>
        <IconButton aria-label="close" onClick={handleClose} size="small">
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ p: 3, pt: 4 }}>
        <Box sx={{ mb: 2 }}>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            Please provide final remarks for this evaluation period.
          </Typography>
        </Box>

        <TextField
          autoFocus
          margin="dense"
          id="remarks"
          label="Evaluation Remarks"
          placeholder="e.g., Employee showed significant improvement in..."
          type="text"
          fullWidth
          variant="outlined"
          multiline
          rows={5}
          value={remarks}
          onChange={(e) => setRemarks(e.target.value)}
          inputProps={{ maxLength: MAX_CHARS }}
          sx={{
            "& .MuiOutlinedInput-root": {
              bgcolor: "grey.50",
              "&:hover .MuiOutlinedInput-notchedOutline": {
                borderColor: "primary.main",
              },
            },
          }}
          helperText={`${remarks.length} / ${MAX_CHARS}`}
        />
      </DialogContent>

      <DialogActions sx={{ p: 3, pt: 0 }}>
        <Button
          onClick={handleClose}
          color="inherit"
          sx={{ 
            fontWeight: 600, 
            borderRadius: "8px",
            textTransform: "none",
            px: 2
          }}
        >
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disableElevation
          sx={{
            fontWeight: 600,
            borderRadius: "8px",
            textTransform: "none",
            px: 3,
            boxShadow: "none",
            "&:hover": {
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            },
          }}
        >
          Confirm Finalize
        </Button>
      </DialogActions>
    </Dialog>
  );
}