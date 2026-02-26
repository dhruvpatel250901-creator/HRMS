import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Stack,
  Button,
  Chip,
  CircularProgress,
  Tooltip,
  alpha,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import EventNoteIcon from "@mui/icons-material/EventNote";

import {
  getPendingLeaveRequests,
  approveLeaveRequest,
  rejectLeaveRequest,
} from "../../api/leaveRequestApi";

const LeaveRequests = () => {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null);

  const loadData = async () => {
    try {
      setLoading(true);
      const res = await getPendingLeaveRequests();
      setRows(res.data || []);
    } catch (err) {
      console.error("Failed to load leave requests", err);
      setRows([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleApprove = async (id) => {
    try {
      setActionLoading(id);
      await approveLeaveRequest(id);
      loadData();
    } finally {
      setActionLoading(null);
    }
  };

  const handleReject = async (id) => {
    try {
      setActionLoading(id);
      await rejectLeaveRequest(id);
      loadData();
    } finally {
      setActionLoading(null);
    }
  };

  return (
    <Box sx={{ p: { xs: 2, md: 4 } }}>
      {/* Header */}
      <Stack direction="row" spacing={2} alignItems="center" mb={4}>
        <EventNoteIcon sx={{ fontSize: 36, color: "primary.main" }} />
        <Box>
          <Typography variant="h4" fontWeight={800}>
            Leave Requests
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Review and manage employee leave requests
          </Typography>
        </Box>
      </Stack>

      <Paper
        elevation={0}
        sx={{
          borderRadius: 3,
          border: "1px solid",
          borderColor: "divider",
          overflow: "hidden",
        }}
      >
        {loading ? (
          <Box sx={{ py: 6, textAlign: "center" }}>
            <CircularProgress />
            <Typography mt={2} color="text.secondary">
              Loading leave requests...
            </Typography>
          </Box>
        ) : rows.length === 0 ? (
          <Box sx={{ py: 6, textAlign: "center" }}>
            <Typography color="text.secondary">
              No pending leave requests 🎉
            </Typography>
          </Box>
        ) : (
          <Table>
            <TableHead sx={{ backgroundColor: alpha("#1976d2", 0.04) }}>
              <TableRow>
                <TableCell><b>Employee</b></TableCell>
                <TableCell><b>Leave Type</b></TableCell>
                <TableCell><b>From</b></TableCell>
                <TableCell><b>To</b></TableCell>
                <TableCell><b>Days</b></TableCell>
                <TableCell><b>Reason</b></TableCell>
                <TableCell align="right"><b>Action</b></TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {rows.map((r) => (
                <TableRow key={r.id} hover>
                  <TableCell>
                    <Typography fontWeight={600}>
                      {r.employeeName}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {r.employeeCode}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Chip
                      label={r.leaveType}
                      size="small"
                      sx={{ fontWeight: 600 }}
                    />
                  </TableCell>

                  <TableCell>{new Date(r.fromDate).toLocaleDateString()}</TableCell>
                  <TableCell>{new Date(r.toDate).toLocaleDateString()}</TableCell>
                  <TableCell>{r.totalDays}</TableCell>

                  <TableCell sx={{ maxWidth: 240 }}>
                    <Tooltip title={r.reason}>
                      <Typography
                        variant="body2"
                        noWrap
                        color="text.secondary"
                      >
                        {r.reason}
                      </Typography>
                    </Tooltip>
                  </TableCell>

                  <TableCell align="right">
                    <Stack direction="row" spacing={1} justifyContent="flex-end">
                      <Button
                        size="small"
                        variant="contained"
                        color="success"
                        startIcon={<CheckCircleIcon />}
                        disabled={actionLoading === r.id}
                        onClick={() => handleApprove(r.id)}
                      >
                        Approve
                      </Button>

                      <Button
                        size="small"
                        variant="outlined"
                        color="error"
                        startIcon={<CancelIcon />}
                        disabled={actionLoading === r.id}
                        onClick={() => handleReject(r.id)}
                      >
                        Reject
                      </Button>
                    </Stack>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Paper>
    </Box>
  );
};

export default LeaveRequests;