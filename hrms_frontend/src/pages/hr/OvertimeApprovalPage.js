import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Chip,
  Paper,
  Stack,
  Typography,
  Skeleton,
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  DialogActions,
  IconButton,
  Tooltip,
  useTheme,
  useMediaQuery,
  Fade,
  alpha,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import DashboardIcon from "@mui/icons-material/Dashboard";
import RefreshIcon from "@mui/icons-material/Refresh";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined";
import AccessTimeFilledIcon from "@mui/icons-material/AccessTimeFilled";

import {
  getAllOvertime,
  approveOvertime,
  rejectOvertime,
} from "../../api/overtimeApi";

const OvertimeApprovalPage = () => {
  const theme = useTheme();
  // eslint-disable-next-line
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [rejectId, setRejectId] = useState(null);
  const [reason, setReason] = useState("");

  const loadData = async () => {
    setLoading(true);
    try {
      const res = await getAllOvertime();
      const mappedRows = res.data.map((item, index) => ({
        ...item,
        srNo: index + 1,
      }));
      setRows(mappedRows);
    } catch (err) {
      console.error("Failed to load overtime", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const formatDate = (dateValue) => {
    if (!dateValue) return "-";
    const date = new Date(dateValue);
    return isNaN(date.getTime()) ? "Invalid Date" : date.toLocaleDateString();
  };

  const columns = [
    {
      field: "srNo",
      headerName: "#",
      width: 80,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "employeeName",
      headerName: "Employee Name",
      flex: 1,
      minWidth: 150,
      renderCell: (params) => (
        <Typography variant="body2" sx={{ fontWeight: 600 }}>
          {params.value || "-"}
        </Typography>
      ),
    },
    {
      field: "date",
      headerName: "Date",
      width: 130,
      align: "center",
      headerAlign: "center",
      renderCell: (params) => (
        <Typography variant="body2" sx={{ fontWeight: 500 }}>
          {formatDate(params.value)}
        </Typography>
      ),
    },
    {
      field: "hours",
      headerName: "Hours",
      width: 100,
      align: "center",
      headerAlign: "center",
      renderCell: (params) => (
        <Chip
          icon={<AccessTimeFilledIcon sx={{ fontSize: "16px !important" }} />}
          label={`${params.value} hrs`}
          size="small"
          sx={{
            fontWeight: 600,
            bgcolor: alpha(theme.palette.primary.main, 0.1),
            color: "primary.main",
          }}
        />
      ),
    },
    {
      field: "status",
      headerName: "Status",
      width: 130,
      align: "center",
      headerAlign: "center",
      renderCell: (params) => {
        const row = params.row;
        if (row.isApproved) {
          return (
            <Chip
              icon={<CheckCircleOutlineIcon />}
              label="Approved"
              color="success"
              size="small"
              sx={{ fontWeight: 600 }}
            />
          );
        }
        if (row.isRejected) {
          return (
            <Chip
              icon={<CancelOutlinedIcon />}
              label="Rejected"
              color="error"
              size="small"
              sx={{ fontWeight: 600 }}
            />
          );
        }
        return (
          <Chip
            label="Pending"
            color="warning"
            size="small"
            sx={{ fontWeight: 600 }}
          />
        );
      },
    },
    {
      field: "actions",
      headerName: "Actions",
      width: 200,
      align: "center",
      headerAlign: "center",
      renderCell: (params) => {
        const row = params.row;
        if (row.isApproved || row.isRejected) return null;
        return (
          <Stack direction="row" spacing={1}>
            <Tooltip title="Approve">
              <Button
                size="small"
                variant="contained"
                color="success"
                onClick={() => approveOvertime(row.id).then(loadData)}
                sx={{
                  fontWeight: 600,
                  borderRadius: 2,
                  boxShadow: "0 2px 8px rgba(46, 125, 50, 0.3)",
                  "&:hover": {
                    transform: "scale(1.05)",
                    boxShadow: "0 4px 12px rgba(46, 125, 50, 0.4)",
                  },
                }}
              >
                Approve
              </Button>
            </Tooltip>
            <Tooltip title="Reject">
              <Button
                size="small"
                variant="outlined"
                color="error"
                onClick={() => setRejectId(row.id)}
                sx={{
                  fontWeight: 600,
                  borderRadius: 2,
                  "&:hover": {
                    transform: "scale(1.05)",
                  },
                }}
              >
                Reject
              </Button>
            </Tooltip>
          </Stack>
        );
      },
    },
  ];

  const skeletonRows = Array.from({ length: 5 }, (_, index) => ({
    id: `skeleton-${index}`,
    srNo: <Skeleton variant="text" width={50} />,
    employeeName: <Skeleton variant="text" width={150} />,
    date: <Skeleton variant="text" width={100} />,
    hours: <Skeleton variant="text" width={80} />,
    status: <Skeleton variant="rectangular" width={100} height={32} />,
    actions: <Skeleton variant="rectangular" width={150} height={36} />,
  }));

  const submitReject = async () => {
    try {
      await rejectOvertime(rejectId, reason);
      setRejectId(null);
      setReason("");
      loadData();
    } catch (err) {
      console.error("Failed to reject overtime", err);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "background.default",
        py: 4,
        px: { xs: 2, md: 4 },
      }}
    >
      {/* Header Section - Gradient & Modern */}
      <Fade in={true} timeout={600}>
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, md: 4 },
            mb: 4,
            borderRadius: { xs: 2, md: 4 },
            background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
            color: "white",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Decorative Background Elements */}
          <Box
            sx={{
              position: "absolute",
              right: -50,
              top: -50,
              width: 200,
              height: 200,
              borderRadius: "50%",
              bgcolor: "white",
              opacity: 0.05,
            }}
          />
          <Box
            sx={{
              position: "absolute",
              left: "30%",
              bottom: -30,
              width: 100,
              height: 100,
              borderRadius: "50%",
              bgcolor: "white",
              opacity: 0.05,
            }}
          />

          <Stack
            direction={{ xs: "column", md: "row" }}
            alignItems={{ xs: "flex-start", md: "center" }}
            spacing={3}
          >
            <Box
              sx={{
                p: 2,
                borderRadius: 3,
                bgcolor: "rgba(255,255,255,0.2)",
                backdropFilter: "blur(10px)",
                display: "flex",
              }}
            >
              <DashboardIcon sx={{ fontSize: 40 }} />
            </Box>

            <Box flex={1}>
              <Typography
                variant="h3"
                fontWeight={800}
                fontSize={{ xs: "1.8rem", md: "2.5rem" }}
              >
                Overtime Approval
              </Typography>
              <Typography variant="body1" sx={{ opacity: 0.9, mt: 0.5 }}>
                Review and manage overtime requests efficiently.
              </Typography>
              <Chip
                icon={<AccessTimeFilledIcon sx={{ color: "white !important" }} />}
                label={`${rows.length} Pending Requests`}
                sx={{
                  mt: 2,
                  bgcolor: "rgba(255,255,255,0.2)",
                  color: "white",
                  fontWeight: 600,
                  backdropFilter: "blur(5px)",
                }}
              />
            </Box>

            <Stack direction="row" spacing={2}>
              <Tooltip title="Refresh Data">
                <IconButton
                  onClick={loadData}
                  sx={{
                    bgcolor: "white",
                    color: theme.palette.primary.main,
                    "&:hover": {
                      bgcolor: "grey.100",
                      transform: "rotate(180deg)",
                    },
                    transition: "all 0.5s ease",
                    borderRadius: 2,
                    p: 1.5,
                  }}
                >
                  <RefreshIcon />
                </IconButton>
              </Tooltip>
            </Stack>
          </Stack>
        </Paper>
      </Fade>

      {/* DataGrid Section */}
      <Paper
        elevation={0}
        sx={{
          borderRadius: 4,
          border: `1px solid ${theme.palette.divider}`,
          overflow: "hidden",
        }}
      >
        {loading ? (
          <Box sx={{ p: 3 }}>
            <Stack spacing={3}>
              {skeletonRows.map((row) => (
                <Stack
                  key={row.id}
                  direction="row"
                  spacing={3}
                  alignItems="center"
                  sx={{ py: 2 }}
                >
                  {row.srNo}
                  {row.employeeName}
                  {row.date}
                  {row.hours}
                  {row.status}
                  {row.actions}
                </Stack>
              ))}
            </Stack>
          </Box>
        ) : (
          <Box sx={{ width: "100%" }}>
            <DataGrid
              autoHeight
              rows={rows}
              columns={columns}
              rowHeight={70}
              pageSizeOptions={[10, 25, 50, 100]}
              disableRowSelectionOnClick
              getRowId={(row) => row.id}
              sx={{
                border: "none",
                "& .MuiDataGrid-columnHeaders": {
                  backgroundColor: alpha(theme.palette.primary.main, 0.1),
                  color: theme.palette.primary.main,
                  fontWeight: "800 !important",
                  fontSize: "0.875rem !important",
                  textTransform: "uppercase !important",
                  letterSpacing: "0.5px !important",
                },
                "& .MuiDataGrid-columnHeaderTitle": {
                  fontWeight: "800 !important",
                  whiteSpace: "normal !important",
                  lineHeight: "1.2 !important",
                },
                "& .MuiDataGrid-row:hover": {
                  backgroundColor: alpha(theme.palette.primary.main, 0.04),
                },
                "& .MuiDataGrid-cell": {
                  display: "flex",
                  alignItems: "center",
                  borderBottom: `1px solid ${theme.palette.divider}`,
                },
                "& .MuiDataGrid-footerContainer": {
                  borderTop: `1px solid ${theme.palette.divider}`,
                },
              }}
            />
          </Box>
        )}
      </Paper>

      {/* Reject Dialog */}
      <Dialog
        open={!!rejectId}
        onClose={() => setRejectId(null)}
        maxWidth="sm"
        fullWidth
        TransitionComponent={Fade}
        PaperProps={{ sx: { borderRadius: 4 } }}
      >
        <DialogTitle sx={{ fontWeight: 700, color: "error.main" }}>
          Reject Overtime Request
        </DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Please provide a reason for rejecting this overtime request.
          </Typography>
          <TextField
            label="Rejection Reason"
            fullWidth
            multiline
            rows={3}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Enter reason for rejection..."
            variant="outlined"
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 3,
              },
            }}
          />
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button
            onClick={() => setRejectId(null)}
            sx={{ fontWeight: 600, color: "text.secondary" }}
          >
            Cancel
          </Button>
          <Button
            color="error"
            variant="contained"
            onClick={submitReject}
            sx={{
              fontWeight: 600,
              boxShadow: "0 4px 14px 0 rgba(211, 47, 47, 0.3)",
            }}
          >
            Reject Request
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default OvertimeApprovalPage;