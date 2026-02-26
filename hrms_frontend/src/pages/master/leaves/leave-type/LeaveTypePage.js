import React, { useEffect, useState } from "react";
import {
  Box,
  Paper,
  Typography,
  Stack,
  Button,
  IconButton,
  Tooltip,
  Chip,
  Skeleton,
  Snackbar,
  Alert as MuiAlert,
  useTheme,
  useMediaQuery,
  Fade,
  Card,
  CardContent,
  alpha,
} from "@mui/material";

import EventNoteIcon from "@mui/icons-material/EventNote";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import RefreshIcon from "@mui/icons-material/Refresh";
import AddIcon from "@mui/icons-material/Add";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import SwapHorizIcon from "@mui/icons-material/SwapHoriz";
import CurrencyRupeeIcon from '@mui/icons-material/CurrencyRupee';

import {
  getLeaveTypes,
  createLeaveType,
  updateLeaveType,
  deleteLeaveType,
} from "../../../../api/leavetypeApi";

import LeaveTypeFormDialog from "./LeaveTypeFormDialog";
import LeaveTypeViewDialog from "./LeaveTypeViewDialog";

const initialForm = {
  name: "",
  description: "",
  maxDaysPerYear: "",
  isPaid: true,
  isCarryForward: false,
  maxCarryForwardDays: "",
};

const LeaveTypePage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);

  const [openAdd, setOpenAdd] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [openView, setOpenView] = useState(false);

  // eslint-disable-next-line
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});

  const [snack, setSnack] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const showSnack = (message, severity = "success") =>
    setSnack({ open: true, message, severity });

  const closeSnack = () => setSnack((p) => ({ ...p, open: false }));

  const loadLeaveTypes = async () => {
    setLoading(true);
    try {
      const res = await getLeaveTypes();
      setRows(Array.isArray(res.data) ? res.data : []);
    } catch {
      showSnack("Failed to load leave types", "error");
    }
    setLoading(false);
  };

  useEffect(() => {
    loadLeaveTypes();
    // eslint-disable-next-line
  }, []);

  const handleCreate = async () => {
    if (!form.name || !form.maxDaysPerYear) {
      setErrors({
        name: !form.name ? "Required" : "",
        maxDaysPerYear: !form.maxDaysPerYear ? "Required" : "",
      });
      return;
    }

    await createLeaveType(form);
    showSnack("Leave type created successfully");
    setOpenAdd(false);
    loadLeaveTypes();
  };

  const handleUpdate = async () => {
    await updateLeaveType(selected.id, form);
    showSnack("Leave type updated successfully");
    setOpenEdit(false);
    loadLeaveTypes();
  };

  // eslint-disable-next-line
  const handleDelete = async () => {
    await deleteLeaveType(deleteId);
    showSnack("Leave type deleted", "warning");
    setConfirmDelete(false);
    loadLeaveTypes();
  };

  if (loading && rows.length === 0) {
    return (
      <Box
        sx={{
          p: { xs: 2, md: 4 },
          minHeight: "100vh",
          bgcolor: "background.default",
        }}
      >
        <Skeleton
          variant="rectangular"
          height={180}
          sx={{ borderRadius: 4, mb: 4 }}
        />
        <Stack spacing={2}>
          {[1, 2, 3, 4].map((i) => (
            <Skeleton
              key={i}
              variant="rectangular"
              height={120}
              sx={{ borderRadius: 3 }}
            />
          ))}
        </Stack>
      </Box>
    );
  }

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
              <EventNoteIcon sx={{ fontSize: 40 }} />
            </Box>

            <Box flex={1}>
              <Typography
                variant="h3"
                fontWeight={800}
                fontSize={{ xs: "1.8rem", md: "2.5rem" }}
              >
                Leave Types
              </Typography>
              <Typography variant="body1" sx={{ opacity: 0.9, mt: 0.5 }}>
                Configure leave categories and policies.
              </Typography>
              <Chip
                icon={
                  <CalendarTodayIcon sx={{ color: "white !important" }} />
                }
                label={`${rows.length} Types Configured`}
                sx={{
                  mt: 2,
                  bgcolor: "rgba(255,255,255,0.2)",
                  color: "white",
                  fontWeight: 600,
                  backdropFilter: "blur(5px)",
                }}
              />
            </Box>

            <Stack
              direction="row"
              spacing={2}
              sx={{ width: { xs: "100%", md: "auto" } }}
            >
              <Tooltip title="Refresh Data">
                <IconButton
                  onClick={loadLeaveTypes}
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

              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={() => {
                  setForm(initialForm);
                  setOpenAdd(true);
                }}
                sx={{
                  borderRadius: 2,
                  px: 3,
                  py: 1.5,
                  bgcolor: "white",
                  color: theme.palette.primary.main,
                  fontWeight: 700,
                  boxShadow: "0 4px 14px rgba(0,0,0,0.2)",
                  "&:hover": {
                    bgcolor: "grey.100",
                    transform: "translateY(-2px)",
                    boxShadow: "0 6px 20px rgba(0,0,0,0.25)",
                  },
                  transition: "all 0.3s ease",
                }}
              >
                {isMobile ? "Add" : "Add Leave Type"}
              </Button>
            </Stack>
          </Stack>
        </Paper>
      </Fade>

      {/* Content Section - Card List */}
      <Box maxWidth="lg" mx="auto">
        {rows.length === 0 && !loading ? (
          <Fade in={true}>
            <Paper
              sx={{
                p: 8,
                borderRadius: 4,
                textAlign: "center",
                bgcolor: "transparent",
                border: `2px dashed ${theme.palette.divider}`,
              }}
            >
              <Box
                sx={{
                  width: 100,
                  height: 100,
                  borderRadius: "50%",
                  bgcolor: alpha(theme.palette.primary.main, 0.1),
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  mx: "auto",
                  mb: 3,
                }}
              >
                <EventNoteIcon sx={{ fontSize: 50, color: "primary.main" }} />
              </Box>
              <Typography variant="h5" fontWeight={700} gutterBottom>
                No Leave Types Defined
              </Typography>
              <Typography
                variant="body1"
                color="text.secondary"
                sx={{ mb: 4, maxWidth: 400, mx: "auto" }}
              >
                Create your first leave type to start managing employee time off.
              </Typography>
              <Button
                variant="contained"
                size="large"
                startIcon={<AddIcon />}
                onClick={() => setOpenAdd(true)}
                sx={{ borderRadius: 2 }}
              >
                Create Leave Type
              </Button>
            </Paper>
          </Fade>
        ) : (
          <Stack spacing={2}>
            {rows.map((r, index) => (
              <Fade in={true} key={r.id} timeout={300 + index * 100}>
                <Card
                  elevation={0}
                  sx={{
                    borderRadius: 3,
                    border: `1px solid ${theme.palette.divider}`,
                    transition: "all 0.3s ease",
                    "&:hover": {
                      transform: "translateY(-3px)",
                      boxShadow: theme.shadows[4],
                      borderColor: theme.palette.primary.light,
                    },
                  }}
                >
                  <CardContent sx={{ p: { xs: 2, md: 3 } }}>
                    <Box
                      display="flex"
                      justifyContent="space-between"
                      alignItems="center"
                      flexWrap="wrap"
                      gap={2}
                    >
                      {/* Left: Title & Description */}
                      <Box flex={1} minWidth="200px">
                        <Typography variant="h6" fontWeight={700}>
                          {r.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                          {r.description || "No description provided"}
                        </Typography>
                        
                        {/* Quick Stats Row */}
                        <Stack direction="row" spacing={1} sx={{ mt: 2 }} flexWrap="wrap" useFlexGap>
                           <Chip 
                              icon={<CalendarTodayIcon sx={{fontSize: '16px !important'}} />}
                              label={`${r.maxDaysPerYear} Days/Year`} 
                              size="small" 
                              variant="outlined"
                              sx={{ borderRadius: 1 }}
                           />
                           <Chip 
                              icon={<CurrencyRupeeIcon sx={{fontSize: '16px !important'}} />}
                              label={r.isPaid ? "Paid" : "Unpaid"} 
                              size="small" 
                              color={r.isPaid ? "success" : "default"}
                              variant={r.isPaid ? "filled" : "outlined"}
                              sx={{ borderRadius: 1 }}
                           />
                           <Chip 
                              icon={<SwapHorizIcon sx={{fontSize: '16px !important'}} />}
                              label={r.isCarryForward ? "Carry Over" : "No Carry Over"} 
                              size="small" 
                              color={r.isCarryForward ? "info" : "default"}
                              variant={r.isCarryForward ? "filled" : "outlined"}
                              sx={{ borderRadius: 1 }}
                           />
                        </Stack>
                      </Box>
                      
                      {/* Right: Actions */}
                      <Box display="flex" gap={1}>
                        <Tooltip title="View Details">
                          <IconButton
                            size="small"
                            onClick={() => {
                              setSelected(r);
                              setOpenView(true);
                            }}
                          >
                            <VisibilityIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Edit">
                          <IconButton
                            size="small"
                            onClick={() => {
                              setSelected(r);
                              setForm({
                                name: r.name,
                                description: r.description,
                                maxDaysPerYear: r.maxDaysPerYear,
                                isPaid: r.isPaid,
                                isCarryForward: r.isCarryForward,
                                maxCarryForwardDays: r.maxCarryForwardDays || "",
                              });
                              setOpenEdit(true);
                            }}
                          >
                            <EditIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Delete">
                          <IconButton
                            size="small"
                            onClick={() => {
                              setDeleteId(r.id);
                              setConfirmDelete(true);
                            }}
                          >
                            <DeleteIcon fontSize="small" color="error" />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </Fade>
            ))}
          </Stack>
        )}
      </Box>

      {/* Dialogs */}
      <LeaveTypeFormDialog
        open={openAdd}
        onClose={() => setOpenAdd(false)}
        onSubmit={handleCreate}
        form={form}
        setForm={setForm}
        errors={errors}
        isEdit={false}
      />
      <LeaveTypeFormDialog
        open={openEdit}
        onClose={() => setOpenEdit(false)}
        onSubmit={handleUpdate}
        form={form}
        setForm={setForm}
        errors={errors}
        isEdit={true}
      />
      <LeaveTypeViewDialog
        open={openView}
        onClose={() => setOpenView(false)}
        data={selected}
      />  
      <Snackbar
        open={snack.open}
        autoHideDuration={3000}
        onClose={closeSnack}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      > 
        <MuiAlert
          onClose={closeSnack}
          severity={snack.severity}
          sx={{ width: "100%" }}
        >
          {snack.message}
        </MuiAlert>
      </Snackbar>
    </Box>
  );
}
export default LeaveTypePage;
