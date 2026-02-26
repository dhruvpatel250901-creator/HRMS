import React, { useEffect, useState } from "react";
import {
  Box,
  Paper,
  Typography,
  Stack,
  Button,
  IconButton,
  Tooltip,
  Skeleton,
  Snackbar,
  Alert as MuiAlert,
  useTheme,
  useMediaQuery,
  Fade,
  Card,
  CardContent,
  alpha,
  Chip,
  Avatar,
} from "@mui/material";

import VisibilityIcon from "@mui/icons-material/Visibility";
import DeleteIcon from "@mui/icons-material/Delete";
import GroupsIcon from "@mui/icons-material/Groups";
import AddIcon from "@mui/icons-material/Add";
import RefreshIcon from "@mui/icons-material/Refresh";
import PersonSearchOutlinedIcon from "@mui/icons-material/PersonSearchOutlined";

import {
  getEmployees,
  getEmployeeById,
  deleteEmployee,
} from "../../../api/employeeApi";
import AddEmployeeModal from "./AddEmployeeModal";
import ViewEmployeeModal from "./ViewEmployeeModal";
import ConfirmDialog from "../../../components/common/ConfirmDialog";

export default function EmployeePage() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  const [openAdd, setOpenAdd] = useState(false);
  const [openView, setOpenView] = useState(false);
  const [selected, setSelected] = useState(null);

  const [openConfirm, setOpenConfirm] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const [snack, setSnack] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const showSnack = (msg, sev = "success") =>
    setSnack({ open: true, message: msg, severity: sev });

  const closeSnack = () => setSnack((p) => ({ ...p, open: false }));

  useEffect(() => {
    loadEmployees();
    // eslint-disable-next-line
  }, []);

  const loadEmployees = async () => {
    try {
      setLoading(true);
      const res = await getEmployees();
      setEmployees(res?.data ?? res ?? []);
    } catch (err) {
      console.error(err);
      showSnack("Failed to load employees", "error");
    } finally {
      setLoading(false);
    }
  };

  const viewEmployee = async (id) => {
    try {
      setLoading(true);
      const res = await getEmployeeById(id);
      setSelected(res?.data ?? res);
      setOpenView(true);
    } catch (err) {
      console.error(err);
      showSnack("Failed to load employee details", "error");
    } finally {
      setLoading(false);
    }
  };

  const confirmDelete = (id) => {
    setDeleteId(id);
    setOpenConfirm(true);
  };

  const handleDelete = async () => {
    try {
      setLoading(true);
      await deleteEmployee(deleteId);
      showSnack("Employee deleted successfully");
      setOpenConfirm(false);
      setDeleteId(null);
      loadEmployees();
    } catch (err) {
      console.error(err);
      showSnack(
        err?.response?.data?.message || "Failed to delete employee",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  // Initial Loading Skeleton
  if (loading && employees.length === 0) {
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
              height={90}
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
              <GroupsIcon sx={{ fontSize: 40 }} />
            </Box>

            <Box flex={1}>
              <Typography
                variant="h3"
                fontWeight={800}
                fontSize={{ xs: "1.8rem", md: "2.5rem" }}
              >
                Employees
              </Typography>
              <Typography variant="body1" sx={{ opacity: 0.9, mt: 0.5 }}>
                Manage employee records and details.
              </Typography>
              <Chip
                icon={
                  <PersonSearchOutlinedIcon sx={{ color: "white !important" }} />
                }
                label={`${employees.length} Total Employees`}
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
                  onClick={loadEmployees}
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
                onClick={() => setOpenAdd(true)}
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
                {isMobile ? "Add" : "Add Employee"}
              </Button>
            </Stack>
          </Stack>
        </Paper>
      </Fade>

      {/* Content Section */}
      <Box maxWidth="lg" mx="auto">
        {/* Empty State */}
        {!loading && employees.length === 0 ? (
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
                <GroupsIcon sx={{ fontSize: 50, color: "primary.main" }} />
              </Box>
              <Typography variant="h5" fontWeight={700} gutterBottom>
                No Employees Yet
              </Typography>
              <Typography
                variant="body1"
                color="text.secondary"
                sx={{ mb: 4, maxWidth: 400, mx: "auto" }}
              >
                Start building your team by adding your first employee.
              </Typography>
              <Button
                variant="contained"
                size="large"
                startIcon={<AddIcon />}
                onClick={() => setOpenAdd(true)}
                sx={{ borderRadius: 2 }}
              >
                Create First Employee
              </Button>
            </Paper>
          </Fade>
        ) : (
          /* Card List - Replaces Table */
          <Stack spacing={2}>
            {employees.map((e, index) => (
              <Fade in={true} key={e.id} timeout={300 + index * 100}>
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
                    >
                      <Box display="flex" alignItems="center" gap={3}>
                        <Avatar
                          src={e.profileImage || e.avatarUrl}
                          sx={{
                            width: 56,
                            height: 56,
                            bgcolor: alpha(theme.palette.primary.main, 0.1),
                            color: "primary.main",
                            fontSize: 24,
                            fontWeight: 700,
                          }}
                        >
                          {e.fullName?.charAt(0) || "U"}
                        </Avatar>
                        <Box>
                          <Typography variant="h6" fontWeight={700}>
                            {e.fullName || "-"}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {e.workEmail || "-"}
                          </Typography>
                          {e.departmentName && (
                            <Chip
                              label={e.departmentName}
                              size="small"
                              sx={{
                                mt: 0.5,
                                height: 22,
                                fontSize: "0.75rem",
                                bgcolor: alpha(theme.palette.primary.main, 0.1),
                                color: "primary.main",
                              }}
                            />
                          )}
                        </Box>
                      </Box>

                      <Stack direction="row" spacing={1}>
                        <Tooltip title="View Details">
                          <IconButton
                            color="primary"
                            onClick={() => viewEmployee(e.id)}
                            sx={{
                              bgcolor: alpha(theme.palette.primary.main, 0.05),
                              "&:hover": {
                                bgcolor: alpha(theme.palette.primary.main, 0.15),
                                transform: "scale(1.1)",
                              },
                              transition: "all 0.2s ease",
                              borderRadius: 2,
                              p: 1.5,
                            }}
                          >
                            <VisibilityIcon />
                          </IconButton>
                        </Tooltip>

                        <Tooltip title="Delete">
                          <IconButton
                            color="error"
                            onClick={() => confirmDelete(e.id)}
                            sx={{
                              bgcolor: alpha(theme.palette.error.main, 0.05),
                              "&:hover": {
                                bgcolor: alpha(theme.palette.error.main, 0.15),
                                transform: "scale(1.1)",
                              },
                              transition: "all 0.2s ease",
                              borderRadius: 2,
                              p: 1.5,
                            }}
                          >
                            <DeleteIcon />
                          </IconButton>
                        </Tooltip>
                      </Stack>
                    </Box>
                  </CardContent>
                </Card>
              </Fade>
            ))}
          </Stack>
        )}
      </Box>

      {/* Modals */}
      <AddEmployeeModal
        open={openAdd}
        onClose={() => setOpenAdd(false)}
        onSuccess={(msg, sev) => {
          showSnack(msg, sev);
          loadEmployees();
        }}
      />

      <ViewEmployeeModal
        open={openView}
        employee={selected}
        onClose={() => {
          setOpenView(false);
          setSelected(null);
        }}
      />

      <ConfirmDialog
        open={openConfirm}
        title="Delete Employee"
        message="Are you sure you want to delete this employee? This action cannot be undone."
        onCancel={() => setOpenConfirm(false)}
        onConfirm={handleDelete}
      />

      {/* Notifications */}
      <Snackbar
        open={snack.open}
        autoHideDuration={4000}
        onClose={closeSnack}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <MuiAlert
          onClose={closeSnack}
          severity={snack.severity}
          variant="filled"
          sx={{
            width: "100%",
            borderRadius: 2,
            boxShadow: 6,
            fontWeight: 600,
          }}
        >
          {snack.message}
        </MuiAlert>
      </Snackbar>
    </Box>
  );
}