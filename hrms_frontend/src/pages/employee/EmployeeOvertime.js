import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Chip,
  Paper,
  Stack,
  Typography,
  Avatar,
  useTheme,
  alpha,
  IconButton,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import AddIcon from "@mui/icons-material/Add";
import DashboardIcon from "@mui/icons-material/Dashboard";
import MoreVertIcon from "@mui/icons-material/MoreVert";

import { getMyOvertime } from "../../api/overtimeApi";
import EmployeeOvertimeForm from "./EmployeeOvertimeForm";

const EmployeeOvertime = () => {
  const theme = useTheme();
  const [rows, setRows] = useState([]);
  // eslint-disable-next-line
  const [loading, setLoading] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);

  const loadData = async () => {
    try {
      setLoading(true);
      const res = await getMyOvertime();

      const mappedRows = res.data.map((item, index) => {
        const rawDate =
          item.date || item.createdAt || item.updatedAt || "NO_DATE_FIELD";

        return {
          id: item.id ?? index,
          srNo: index + 1,
          date: rawDate,
          hours: item.hours ?? 0,
          isApproved: !!item.isApproved,
          isRejected: !!item.isRejected,
          rejectionReason: item.rejectionReason,
        };
      });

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

  const columns = [
    {
      field: "srNo",
      headerName: "#",
      width: 80,
      align: "center",
      headerAlign: "center",
      sortable: false,
    },
    {
      field: "date",
      headerName: "Date",
      flex: 1,
      minWidth: 150,
      renderCell: (params) => (
        <Typography variant="body2" fontWeight={600} color="text.primary">
          {params.value || "-"}
        </Typography>
      ),
    },
    {
      field: "hours",
      headerName: "Hours",
      flex: 1,
      minWidth: 120,
      renderCell: (params) => (
        <Stack direction="row" alignItems="center" gap={1}>
          <Box
            sx={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              bgcolor: theme.palette.warning.main,
              boxShadow: `0 0 8px ${theme.palette.warning.main}`,
            }}
          />
          <Typography variant="body2" fontWeight={600} color="text.secondary">
            {params.value}h
          </Typography>
        </Stack>
      ),
    },
    {
      field: "status",
      headerName: "Status",
      flex: 1,
      minWidth: 150,
      renderCell: (params) => {
        const row = params.row;
        let color = "default";
        let label = "Pending";

        if (row.isApproved) {
          color = "success";
          label = "Approved";
        } else if (row.isRejected) {
          color = "error";
          label = "Rejected";
        } else {
          color = "warning";
        }

        return (
          <Chip
            label={label}
            color={color}
            size="small"
            variant="filled"
            sx={{
              fontWeight: 700,
              borderRadius: "12px",
              fontSize: "0.75rem",
              boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
            }}
          />
        );
      },
    },
    {
      field: "actions",
      headerName: "",
      width: 60,
      sortable: false,
      renderCell: () => (
        <IconButton size="small">
          <MoreVertIcon fontSize="small" />
        </IconButton>
      ),
    },
  ];

  const handleApplyOvertime = () => {
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    loadData();
  };

  return (
    <Box
      sx={{
        p: { xs: 2, md: 4 },
        maxWidth: 1600,
        mx: "auto",
        minHeight: "100vh",
        bgcolor:
          theme.palette.mode === "dark"
            ? theme.palette.background.default
            : "#f8fafc",
      }}
    >
      {/* --- HEADER SECTION --- */}
      <Paper
        elevation={0}
        sx={{
          p: 3,
          mb: 4,
          borderRadius: 4,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 2,
          background:
            theme.palette.mode === "dark"
              ? `linear-gradient(135deg, ${theme.palette.grey[900]} 0%, ${theme.palette.grey[900]} 100%)`
              : `linear-gradient(135deg, #ffffff 0%, #f1f5f9 100%)`,
          border: `1px solid ${theme.palette.divider}`,
          boxShadow: "0 4px 20px -5px rgba(0,0,0,0.05)",
        }}
      >
        <Stack direction="row" spacing={3} alignItems="center">
          <Avatar
            sx={{
              bgcolor: theme.palette.primary.main,
              width: 56,
              height: 56,
              boxShadow: `0 8px 16px ${alpha(theme.palette.primary.main, 0.4)}`,
            }}
          >
            <DashboardIcon sx={{ fontSize: 28, color: "white" }} />
          </Avatar>
          <Box>
            <Typography variant="h4" fontWeight={800} color="text.primary">
              My Overtime
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Manage your extra working hours and requests.
            </Typography>
          </Box>
        </Stack>

        <Stack direction="row" spacing={2}>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleApplyOvertime}
            sx={{
              borderRadius: 2,
              px: 3,
              fontWeight: 700,
              boxShadow: `0 4px 12px ${alpha(theme.palette.primary.main, 0.4)}`,
              "&:hover": {
                boxShadow: `0 8px 16px ${alpha(theme.palette.primary.main, 0.6)}`,
              },
            }}
          >
            Apply Overtime
          </Button>
        </Stack>
      </Paper>

      {/* --- DATA TABLE SECTION --- */}
      <Paper
        elevation={0}
        sx={{
          borderRadius: 4,
          overflow: "hidden",
          border: `1px solid ${theme.palette.divider}`,
          boxShadow: "0 10px 30px -10px rgba(0,0,0,0.1)",
        }}
      >
        <Box sx={{ height: 600, width: "100%" }}>
          <DataGrid
            rows={rows}
            columns={columns}
            pageSizeOptions={[10, 25, 50]}
            disableRowSelectionOnClick
            getRowId={(row) => row.id}
            sx={{
              border: "none",
              // Header Styling
              "& .MuiDataGrid-columnHeaders": {
                backgroundColor:
                  theme.palette.mode === "dark"
                    ? theme.palette.grey[900]
                    : "#f1f5f9",
                color: theme.palette.text.primary,
                fontWeight: "700 !important",
                fontSize: "0.85rem !important",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
                borderBottom: `2px solid ${theme.palette.divider}`,
              },
              "& .MuiDataGrid-columnHeader": {
                backgroundColor: "transparent",
              },
              // Cell Styling
              "& .MuiDataGrid-row:hover": {
                backgroundColor: alpha(theme.palette.primary.main, 0.04),
                cursor: "pointer",
              },
              "& .MuiDataGrid-cell": {
                borderBottom: `1px solid ${theme.palette.divider}`,
                fontSize: "0.9rem",
              },
              // Footer & Pagination
              "& .MuiDataGrid-footerContainer": {
                borderTop: `1px solid ${theme.palette.divider}`,
              },
              "& .MuiTablePagination-root": {
                fontSize: "0.85rem",
              },
            }}
          />
        </Box>
      </Paper>

      <EmployeeOvertimeForm
        open={dialogOpen}
        onClose={handleCloseDialog}
        onSuccess={loadData}
      />
    </Box>
  );
};

export default EmployeeOvertime;
