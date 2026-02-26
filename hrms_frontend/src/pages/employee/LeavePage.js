import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Stack,
  Typography,
  CircularProgress,
  Paper,
  Chip,
  Divider,
  Skeleton,
  Grid,
  Alert,
  Snackbar,
  Avatar,
  TextField,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import SendIcon from "@mui/icons-material/Send";
import ErrorIcon from "@mui/icons-material/Error";
import DashboardIcon from "@mui/icons-material/Dashboard";

import {
  applyLeave,
  getMyLeaveRequests,
  cancelLeaveRequest,
} from "../../api/leaveRequestApi";

export default function LeaveRequestPage({ employeeId }) {
  const [leaveRequests, setLeaveRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState(null);
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const [formData, setFormData] = useState({
    leaveTypeId: "",
    startDate: "",
    endDate: "",
    reason: "",
  });

  const loadLeaveRequests = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await getMyLeaveRequests(employeeId);

      const mapped = res.data.map((x, index) => ({
        ...x,
        srNo: index + 1,
      }));

      setLeaveRequests(mapped);
    } catch (err) {
      console.error("Failed to load leave requests", err);
      setError("Failed to load leave requests. Please try again.");
      setSnackbarOpen(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLeaveRequests();
    // eslint-disable-next-line
  }, [employeeId]);

  const handleApplyLeave = async () => {
    setActionLoading(true);
    setError(null);
    try {
      await applyLeave({
        employeeId,
        leaveTypeId: formData.leaveTypeId,
        startDate: formData.startDate,
        endDate: formData.endDate,
        reason: formData.reason,
      });

      setFormData({
        leaveTypeId: "",
        startDate: "",
        endDate: "",
        reason: "",
      });

      await loadLeaveRequests();
    } catch (err) {
      console.error("Failed to apply leave", err);
      setError("Failed to apply for leave. Please try again.");
      setSnackbarOpen(true);
    } finally {
      setActionLoading(false);
    }
  };
  // eslint-disable-next-line
  const handleCancelRequest = async (requestId) => {
    setActionLoading(true);
    setError(null);
    try {
      await cancelLeaveRequest(requestId);
      await loadLeaveRequests();
    } catch (err) {
      console.error("Failed to cancel leave", err);
      setError("Failed to cancel leave request.");
      setSnackbarOpen(true);
    } finally {
      setActionLoading(false);
    }
  };

  const columns = [
    {
      field: "srNo",
      headerName: "#",
      width: 90,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "leaveTypeName",
      headerName: "Leave Type",
      flex: 1,
      minWidth: 170,
    },
    {
      field: "startDate",
      headerName: "Start Date",
      flex: 1,
      minWidth: 170,
      renderCell: (p) => new Date(p.value).toLocaleDateString(),
    },
    {
      field: "endDate",
      headerName: "End Date",
      flex: 1,
      minWidth: 170,
      renderCell: (p) => new Date(p.value).toLocaleDateString(),
    },
    {
      field: "status",
      headerName: "Status",
      flex: 1,
      minWidth: 170,
      renderCell: (p) => (
        <Chip
          label={p.value}
          color={
            p.value === "Approved"
              ? "success"
              : p.value === "Rejected"
              ? "error"
              : p.value === "Cancelled"
              ? "warning"
              : "info"
          }
          variant="outlined"
          size="small"
        />
      ),
    },
  ];

  const skeletonRows = Array.from({ length: 5 }, (_, index) => ({
    id: `skeleton-${index}`,
    srNo: <Skeleton variant="text" width={50} />,
    leaveTypeName: <Skeleton variant="text" width={150} />,
    startDate: <Skeleton variant="text" width={100} />,
    endDate: <Skeleton variant="text" width={100} />,
    status: <Skeleton variant="rectangular" width={80} height={24} />,
  }));

  return (
    <Box
      sx={{
        p: { xs: 2, md: 3 },
        maxWidth: 1200,
        mx: "auto",
        background: "linear-gradient(135deg, #f5f7fa 0%, #e3f2fd 100%)",
        minHeight: "100vh",
        borderRadius: 2,
      }}
    >
      <Stack
        direction="row"
        spacing={2}
        alignItems="center"
        mb={3}
        justifyContent={{ xs: "center", md: "flex-start" }}
      >
        <Avatar sx={{ bgcolor: "primary.main", width: 56, height: 56 }}>
          <DashboardIcon sx={{ fontSize: 32, color: "white" }} />
        </Avatar>
        <Box>
          <Typography
            variant="h4"
            fontWeight={800}
            sx={{
              color: "primary.main",
              textShadow: "0 2px 4px rgba(0,0,0,0.1)",
            }}
          >
            Leave Requests
          </Typography>
          <Typography variant="subtitle1" color="text.secondary">
            Apply for leave and manage your requests efficiently.
          </Typography>
        </Box>
      </Stack>

      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Paper
            elevation={6}
            sx={{
              p: 3,
              borderRadius: 4,
              background: "linear-gradient(135deg, #ffffff 0%, #e8f5e8 100%)",
              minHeight: 455,
              boxShadow: "0 12px 48px rgba(0,0,0,0.15)",
              transition: "all 0.3s ease-in-out",
              "&:hover": {
                transform: "translateY(-3px)",
                boxShadow: "0 18px 60px rgba(0,0,0,0.2)",
              },
              position: "relative",
              overflow: "hidden",
              "&::before": {
                content: '""',
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: 6,
                background: "linear-gradient(90deg, #1976d2, #42a5f5)",
              },
            }}
          >
            <Stack spacing={2}>
              <Stack direction="row" spacing={1} alignItems="center">
                <SendIcon color="primary" sx={{ fontSize: 32 }} />
                <Typography variant="h6" fontWeight={700} color="primary.dark">
                  Apply for Leave
                </Typography>
              </Stack>

              <Divider sx={{ borderColor: "primary.light", borderWidth: 1 }} />

              <FormControl fullWidth>
                <InputLabel>Leave Type</InputLabel>
                <Select
                  label="Leave Type"
                  value={formData.leaveTypeId}
                  onChange={(e) =>
                    setFormData({ ...formData, leaveTypeId: e.target.value })
                  }
                  sx={{
                    borderRadius: 2,
                    "& .MuiOutlinedInput-root": {
                      "&:hover fieldset": {
                        borderColor: "primary.main",
                      },
                    },
                  }}
                >
                  <MenuItem value="E6AD88E5-1348-419F-B176-CDBD7CFDBD03">Sick Leave</MenuItem>
                  <MenuItem value="D01CD498-A349-4435-A8AE-57D0D2B45986">Casual Leave</MenuItem>
                  <MenuItem value="029C4F2B-34E4-4528-B16E-3D5950B36F30">Privilege Leave</MenuItem>
                </Select>
              </FormControl>

              <TextField
                type="date"
                label="Start Date"
                InputLabelProps={{ shrink: true }}
                value={formData.startDate}
                onChange={(e) =>
                  setFormData({ ...formData, startDate: e.target.value })
                }
                fullWidth
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 2,
                    "&:hover fieldset": {
                      borderColor: "primary.main",
                    },
                  },
                }}
              />

              <TextField
                type="date"
                label="End Date"
                InputLabelProps={{ shrink: true }}
                value={formData.endDate}
                onChange={(e) =>
                  setFormData({ ...formData, endDate: e.target.value })
                }
                fullWidth
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 2,
                    "&:hover fieldset": {
                      borderColor: "primary.main",
                    },
                  },
                }}
              />

              <TextField
                label="Reason"
                multiline
                rows={3}
                value={formData.reason}
                onChange={(e) =>
                  setFormData({ ...formData, reason: e.target.value })
                }
                fullWidth
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 2,
                    "&:hover fieldset": {
                      borderColor: "primary.main",
                    },
                  },
                }}
              />

              <Button
                fullWidth
                variant="contained"
                startIcon={<SendIcon />}
                disabled={
                  actionLoading ||
                  !formData.leaveTypeId ||
                  !formData.startDate ||
                  !formData.endDate
                }
                onClick={handleApplyLeave}
                sx={{
                  py: 1.5,
                  fontWeight: 600,
                  borderRadius: 3,
                  backgroundColor: "primary.main",
                  "&:hover": {
                    backgroundColor: "primary.dark",
                    transform: "scale(1.03)",
                    boxShadow: "0 6px 20px rgba(0,0,0,0.25)",
                  },
                  "&:disabled": { opacity: 0.6 },
                  transition: "all 0.3s ease-in-out",
                }}
              >
                {actionLoading ? (
                  <CircularProgress size={20} color="inherit" />
                ) : (
                  "Apply Leave"
                )}
              </Button>
            </Stack>
          </Paper>
        </Grid>

        <Grid item xs={12} md={8}>
          <Paper
            elevation={6}
            sx={{
              height: { xs: 400, md: 500 },
              borderRadius: 4,
              overflow: "visible",  // ✅ FIXED: was "hidden"
              boxShadow: "0 12px 48px rgba(0,0,0,0.15)",
              transition: "all 0.3s ease-in-out",
              "&:hover": {
                transform: "translateY(-3px)",
                boxShadow: "0 18px 60px rgba(0,0,0,0.2)",
              },
              background: "linear-gradient(135deg, #ffffff 0%, #fafafa 100%)",
            }}
          >
            {loading ? (
              <Box sx={{ p: 2 }}>
                <Stack spacing={2}>
                  {skeletonRows.map((row) => (
                    <Stack
                      key={row.id}
                      direction="row"
                      spacing={2}
                      alignItems="center"
                      sx={{ py: 1 }}
                    >
                      {row.srNo}
                      {row.leaveTypeName}
                      {row.startDate}
                      {row.endDate}
                      {row.status}
                    </Stack>
                  ))}
                </Stack>
              </Box>
            ) : (
              <Box sx={{ height: 450, width: '100%' }}> 
                <DataGrid
                  rows={leaveRequests}
                  columns={columns}
                  pageSizeOptions={[5, 10, 25]}
                  disableRowSelectionOnClick
                  initialState={{
                    pagination: {
                      paginationModel: { pageSize: 5, page: 0 },
                    },
                  }}
                  sx={{
                    border: "none",
                    // ✅ HEADER FIX - Added comprehensive header styling
                    '& .MuiDataGrid-columnHeaders': {
                      backgroundColor: "#1976d2 !important",
                      color: "#fff !important",
                      fontWeight: "800 !important",
                      fontSize: "1rem !important",
                      textTransform: "uppercase !important",
                      letterSpacing: "0.5px !important",
                      zIndex: 1000,
                    },
                    '& .MuiDataGrid-columnHeader': {
                      color: "#fff !important",
                      backgroundColor: "#1976d2 !important",
                    },
                    '& .MuiDataGrid-columnHeaderTitle': {
                      color: "#fff !important",
                      fontWeight: "800 !important",
                      fontSize: "1rem !important",
                      whiteSpace: "normal !important",
                      lineHeight: "1.2 !important",
                    },
                    '& .MuiDataGrid-columnHeaderTitleContainer': {
                      color: "#fff !important",
                      opacity: "1 !important",
                    },
                    "& .MuiDataGrid-row:hover": {
                      backgroundColor: "action.hover",
                      transition: "background-color 0.2s ease-in-out",
                    },
                    "& .MuiDataGrid-cell": {
                      borderBottom: "1px solid rgba(224, 224, 224, 0.5)",
                      fontSize: "0.9rem",
                    },
                    "& .MuiDataGrid-footerContainer": {
                      backgroundColor: "grey.50",
                    },
                  }}
                />
              </Box>
            )}
          </Paper>
        </Grid>
      </Grid>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={6000}
        onClose={() => setSnackbarOpen(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={() => setSnackbarOpen(false)}
          severity="error"
          icon={<ErrorIcon />}
          sx={{
            width: "100%",
            boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
            borderRadius: 2,
          }}
        >
          {error}
        </Alert>
      </Snackbar>
    </Box>
  );
}
