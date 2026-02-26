import React from "react";
import {
  Dialog,
  DialogContent,
  DialogActions,
  Button,
  Stack,
  Box,
  Typography,
  useTheme,
  alpha,
  IconButton,
} from "@mui/material";

import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import CloseIcon from "@mui/icons-material/Close";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";

const ConfirmInitializeDialog = ({ open, onClose, onConfirm }) => {
  const theme = useTheme();

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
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
          background: `linear-gradient(135deg, ${theme.palette.warning.main} 0%, ${theme.palette.warning.dark} 100%)`,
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
            <WarningAmberIcon fontSize="large" />
          </Box>
          <Box>
            <Typography variant="h5" fontWeight={800}>
              Confirm Initialization
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9, mt: 0.5 }}>
              Are you sure you want to proceed?
            </Typography>
          </Box>
        </Stack>
      </Box>

      <DialogContent sx={{ p: 3, textAlign: "center" }}>
        <Box
          sx={{
            mb: 2,
            p: 2,
            borderRadius: 2,
            bgcolor: alpha(theme.palette.warning.main, 0.1),
            border: `1px dashed ${theme.palette.warning.main}`,
          }}
        >
          <Typography variant="body1" color="text.secondary">
            This action will allocate leave balances for the selected employee for the current year.
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            This process cannot be undone.
          </Typography>
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 3, gap: 1 }}>
        <Button
          onClick={onClose}
          variant="outlined"
          sx={{
            borderRadius: 2,
            px: 3,
            flex: 1,
            color: "text.secondary",
            borderColor: theme.palette.divider,
          }}
        >
          Cancel
        </Button>
        <Button
          variant="contained"
          onClick={onConfirm}
          startIcon={<CheckCircleOutlineIcon />}
          sx={{
            borderRadius: 2,
            px: 3,
            flex: 1,
            bgcolor: "warning.main",
            color: "white",
            boxShadow: "0 4px 14px rgba(255, 152, 0, 0.3)",
            "&:hover": {
              bgcolor: "warning.dark",
              boxShadow: "0 6px 20px rgba(255, 152, 0, 0.4)",
            },
          }}
        >
          Confirm
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ConfirmInitializeDialog;