import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
} from "@mui/material";

import { rejectOvertime } from "../../api/overtimeApi";

const RejectOvertimeDialog = ({ overtimeId, onClose, onSuccess }) => {
  const [reason, setReason] = useState("");

  if (!overtimeId) return null;

  const handleReject = async () => {
    await rejectOvertime(overtimeId, reason);
    onClose();
    onSuccess();
  };

  return (
    <Dialog open onClose={onClose}>
      <DialogTitle>Reject Overtime</DialogTitle>

      <DialogContent>
        <TextField
          fullWidth
          label="Reason"
          multiline
          rows={3}
          value={reason}
          onChange={(e) => setReason(e.target.value)}
        />
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button color="error" onClick={handleReject}>
          Reject
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default RejectOvertimeDialog;
