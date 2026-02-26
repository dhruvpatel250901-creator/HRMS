import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Chip,
  Stack,
  Typography,
  IconButton,
  Tooltip,
  Card,
  CardContent,
  useTheme,
  useMediaQuery,
  Avatar,
  Paper,
  LinearProgress,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import VisibilityIcon from "@mui/icons-material/Visibility";
import AssessmentIcon from "@mui/icons-material/Assessment";
import AddIcon from "@mui/icons-material/Add";
import RefreshIcon from "@mui/icons-material/Refresh";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import EditNoteIcon from "@mui/icons-material/EditNote";
import GroupsIcon from "@mui/icons-material/Groups";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";

import { useNavigate } from "react-router-dom";

import { getAllReviews } from "../../../../api/performanceReviewApi";
import GenerateReviewDialog from "./GenerateReviewDialog";
import { Check, WarningAmber } from "@mui/icons-material";

const StatusChip = ({ status }) => {
  const isFinalized = status === 1;
  return (
    <Chip
      icon={
        isFinalized ? (
          <CheckCircleIcon sx={{ fontSize: 16 }} />
        ) : (
          <EditNoteIcon sx={{ fontSize: 16 }} />
        )
      }
      label={isFinalized ? "Finalized" : "Draft"}
      color={isFinalized ? "success" : "warning"}
      variant={isFinalized ? "filled" : "outlined"}
      size="small"
      sx={{ fontWeight: 600, borderRadius: "6px" }}
    />
  );
};

const RatingChip = ({ rating }) => {
  if (!rating)
    return (
      <Typography variant="body2" color="text.disabled">
        —
      </Typography>
    );

  const config = {
    Outstanding: { color: "success", icon: "🌟" },
    "Exceeds Expectations": { color: "primary", icon: <RocketLaunchIcon /> },
    "Meets Expectations": { color: "info", icon: <Check /> },
    "Needs Improvement": { color: "error", icon: <WarningAmber /> },
  };

  const { color, icon } = config[rating] || { color: "default", icon: "" };

  return (
    <Chip
      avatar={<Avatar sx={{ bgcolor: "white", fontSize: 12 }}>{icon}</Avatar>}
      label={rating}
      color={color}
      size="small"
      variant="soft"
      sx={{ fontWeight: 500, borderRadius: "6px" }}
    />
  );
};

const PerformanceReviewList = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  //eslint-disable-next-line
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [openGenerate, setOpenGenerate] = useState(false);

  const [stats, setStats] = useState({
    total: 0,
    finalized: 0,
    draft: 0,
    avgScore: 0,
  });

  const loadReviews = async () => {
    setLoading(true);
    try {
      const res = await getAllReviews();
      const data = (res.data || []).map((x) => ({
        id: x.id,
        employeeId: x.employeeId,
        employeeName: x.employeeName,
        year: x.year,
        month: x.month,
        totalScore: x.totalScore,
        rating: x.rating,
        status: x.status,
      }));

      setRows(data);

      const finalized = data.filter((d) => d.status === 1).length;
      const totalScore = data.reduce(
        (acc, curr) => acc + (curr.totalScore || 0),
        0,
      );

      setStats({
        total: data.length,
        finalized: finalized,
        draft: data.length - finalized,
        avgScore: data.length ? (totalScore / data.length).toFixed(1) : 0,
      });
    } catch (error) {
      console.error("Failed to load reviews", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReviews();
  }, []);

  const columns = [
    {
      field: "employeeName",
      headerName: "Employee",
      flex: 1.5,
      minWidth: 180,
      renderCell: (params) => (
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <Avatar
            sx={{
              width: 32,
              height: 32,
              fontSize: 14,
              bgcolor: "primary.light",
              color: "primary.main",
            }}
          >
            {params.value.charAt(0)}
          </Avatar>
          <Typography variant="body2" fontWeight={500}>
            {params.value}
          </Typography>
        </Box>
      ),
    },
    {
      field: "period",
      headerName: "Period",
      minWidth: 120,
      valueGetter: (_, row) => `${row.month}/${row.year}`,
    },
    {
      field: "totalScore",
      headerName: "Score",
      minWidth: 100,
      renderCell: (p) => (
        <Box sx={{ width: "100%" }}>
          <Typography variant="body2" fontWeight={700} color="primary.dark">
            {p.value || 0}
          </Typography>
          <LinearProgress
            variant="determinate"
            value={p.value}
            sx={{ height: 4, borderRadius: 2, mt: 0.5, bgcolor: "grey.200" }}
          />
        </Box>
      ),
    },
    {
      field: "rating",
      headerName: "Rating",
      minWidth: 180,
      renderCell: (p) => <RatingChip rating={p.value} />,
    },
    {
      field: "status",
      headerName: "Status",
      minWidth: 130,
      renderCell: (p) => <StatusChip status={p.value} />,
    },
    {
      field: "actions",
      headerName: "Actions",
      minWidth: 100,
      sortable: false,
      renderCell: (params) => (
        <Tooltip title="View Details">
          <IconButton
            color="primary"
            onClick={() =>
              navigate(
                `/hr/performance/${params.row.employeeId}/${params.row.year}/${params.row.month}`,
              )
            }
            sx={{
              bgcolor: "primary.shades",
              "&:hover": { bgcolor: "primary.main", color: "white" },
            }}
          >
            <VisibilityIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      ),
    },
  ];

  return (
    <Box sx={{ bgcolor: "#f4f6f8", minHeight: "100vh", p: { xs: 2, md: 4 } }}>
      <Box
        sx={{
          mb: 4,
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          justifyContent: "space-between",
          alignItems: { xs: "start", md: "center" },
          gap: 2,
        }}
      >
        <Stack direction="row" spacing={2} alignItems="center">
          <Box
            sx={{
              width: 50,
              height: 50,
              borderRadius: "12px",
              bgcolor: "primary.main",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              boxShadow: "0 4px 14px rgba(25, 118, 210, 0.3)",
            }}
          >
            <AssessmentIcon fontSize="large" />
          </Box>
          <Box>
            <Typography
              variant="h4"
              fontWeight={800}
              color="grey.900"
              letterSpacing={-0.5}
            >
              Performance Reviews
            </Typography>
            <Typography variant="body2" color="text.secondary" fontWeight={500}>
              Manage and track employee monthly evaluations
            </Typography>
          </Box>
        </Stack>

        <Stack direction="row" spacing={1.5}>
          <Button
            variant="outlined"
            startIcon={<RefreshIcon />}
            onClick={loadReviews}
            sx={{
              borderRadius: "10px",
              textTransform: "none",
              fontWeight: 600,
            }}
          >
            Refresh
          </Button>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => setOpenGenerate(true)}
            sx={{
              borderRadius: "10px",
              textTransform: "none",
              fontWeight: 600,
              px: 2.5,
              boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            }}
          >
            Generate Review
          </Button>
        </Stack>
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "1fr 1fr",
            md: "repeat(4, 1fr)",
          },
          gap: 3,
          mb: 4,
        }}
      >
        <Card
          sx={{
            borderRadius: "16px",
            boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
            border: "1px solid",
            borderColor: "divider",
          }}
        >
          <CardContent>
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="start"
            >
              <Box>
                <Typography
                  variant="caption"
                  color="text.secondary"
                  fontWeight={600}
                  textTransform="uppercase"
                >
                  Total Reviews
                </Typography>
                <Typography
                  variant="h4"
                  fontWeight={800}
                  color="grey.800"
                  mt={0.5}
                >
                  {stats.total}
                </Typography>
              </Box>
              <Avatar
                variant="rounded"
                sx={{ bgcolor: "primary.light", color: "primary.main" }}
              >
                <GroupsIcon />
              </Avatar>
            </Stack>
          </CardContent>
        </Card>

        <Card
          sx={{
            borderRadius: "16px",
            boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
            border: "1px solid",
            borderColor: "divider",
          }}
        >
          <CardContent>
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="start"
            >
              <Box>
                <Typography
                  variant="caption"
                  color="text.secondary"
                  fontWeight={600}
                  textTransform="uppercase"
                >
                  Finalized
                </Typography>
                <Typography
                  variant="h4"
                  fontWeight={800}
                  color="success.main"
                  mt={0.5}
                >
                  {stats.finalized}
                </Typography>
              </Box>
              <Avatar
                variant="rounded"
                sx={{ bgcolor: "success.light", color: "success.main" }}
              >
                <CheckCircleIcon />
              </Avatar>
            </Stack>
          </CardContent>
        </Card>

        <Card
          sx={{
            borderRadius: "16px",
            boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
            border: "1px solid",
            borderColor: "divider",
          }}
        >
          <CardContent>
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="start"
            >
              <Box>
                <Typography
                  variant="caption"
                  color="text.secondary"
                  fontWeight={600}
                  textTransform="uppercase"
                >
                  Draft
                </Typography>
                <Typography
                  variant="h4"
                  fontWeight={800}
                  color="warning.main"
                  mt={0.5}
                >
                  {stats.draft}
                </Typography>
              </Box>
              <Avatar
                variant="rounded"
                sx={{ bgcolor: "warning.light", color: "warning.main" }}
              >
                <EditNoteIcon />
              </Avatar>
            </Stack>
          </CardContent>
        </Card>

        <Card
          sx={{
            borderRadius: "16px",
            boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
            border: "1px solid",
            borderColor: "divider",
          }}
        >
          <CardContent>
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="start"
            >
              <Box>
                <Typography
                  variant="caption"
                  color="text.secondary"
                  fontWeight={600}
                  textTransform="uppercase"
                >
                  Avg Score
                </Typography>
                <Typography
                  variant="h4"
                  fontWeight={800}
                  color="grey.800"
                  mt={0.5}
                >
                  {stats.avgScore}
                </Typography>
              </Box>
              <Avatar
                variant="rounded"
                sx={{ bgcolor: "secondary.light", color: "secondary.main" }}
              >
                <AssessmentIcon />
              </Avatar>
            </Stack>
          </CardContent>
        </Card>
      </Box>

      <Paper
        elevation={0}
        sx={{
          borderRadius: "16px",
          overflow: "hidden",
          border: "1px solid",
          borderColor: "divider",
        }}
      >
        <Box sx={{ height: 600, width: "100%" }}>
          <DataGrid
            rows={rows}
            columns={columns}
            loading={loading}
            pageSizeOptions={[10, 25, 50]}
            disableRowSelectionOnClick
            rowHeight={70}
            sx={{
              border: "none",
              px: 2,
              "& .MuiDataGrid-columnHeaders": {
                backgroundColor: "#f8f9fa",
                color: "#6b778c",
                fontWeight: 700,
                fontSize: "0.875rem",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              },
              "& .MuiDataGrid-columnHeaderTitle": {
                fontWeight: 700,
              },
              "& .MuiDataGrid-row": {
                transition: "background-color 0.2s",
                "&:hover": {
                  backgroundColor: "#f5f7fa !important",
                },
              },
              "& .MuiDataGrid-cell": {
                borderBottom: "1px solid #f0f0f0",
                display: "flex",
                alignItems: "center",
              },
              "& .MuiDataGrid-footerContainer": {
                borderTop: "1px solid #f0f0f0",
              },
              "& .MuiDataGrid-virtualScroller": {
                "&::-webkit-scrollbar": {
                  width: "8px",
                  height: "8px",
                },
                "&::-webkit-scrollbar-thumb": {
                  backgroundColor: "#c1c1c1",
                  borderRadius: "4px",
                },
                "&::-webkit-scrollbar-thumb:hover": {
                  backgroundColor: "#a8a8a8",
                },
              },
            }}
          />
        </Box>
      </Paper>

      <GenerateReviewDialog
        open={openGenerate}
        onClose={() => setOpenGenerate(false)}
        onSuccess={loadReviews}
      />
    </Box>
  );
};

export default PerformanceReviewList;
