import React, { useEffect, useMemo, useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
  Tooltip,
  Chip,
  Snackbar,
  Alert as MuiAlert,
  Skeleton,
  alpha,
  useTheme,
  InputAdornment,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import RefreshIcon from "@mui/icons-material/Refresh";
import SecurityIcon from "@mui/icons-material/Security";
import VerifiedIcon from "@mui/icons-material/Verified";
import PeopleIcon from "@mui/icons-material/People";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";

import { createRole, getAllRoles } from "../../api/roleApi";

export default function Roles() {
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(false);

  const [openModal, setOpenModal] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    roleName: "",
  });

  const [snack, setSnack] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const theme = useTheme();

  const systemRoles = ["Admin", "HR", "Employee"];

  const showSnack = (message, severity = "success") =>
    setSnack({ open: true, message, severity });

  const closeSnack = () => setSnack((p) => ({ ...p, open: false }));

  const fetchRoles = async () => {
    try {
      setLoading(true);
      const data = await getAllRoles();
      setRoles(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      showSnack("Failed to load roles", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRoles();
    //eslint-disable-next-line
  }, []);

  const filteredRoles = useMemo(() => {
    if (!search) return roles;
    const lower = search.toLowerCase();
    return roles.filter((role) => role.toLowerCase().includes(lower));
  }, [roles, search]);

  const totalRoles = useMemo(() => filteredRoles.length, [filteredRoles]);

  const openAdd = () => {
    setForm({ roleName: "" });
    setOpenModal(true);
  };

  const handleSave = () => {
    const roleName = form.roleName.trim();

    if (!roleName) {
      showSnack("Role name is required!", "error");
      return;
    }

    if (roles.some((x) => x.toLowerCase() === roleName.toLowerCase())) {
      showSnack("Role already exists!", "warning");
      return;
    }

    setConfirmOpen(true);
  };

  const confirmSave = async () => {
    try {
      setLoading(true);
      await createRole({ name: form.roleName.trim() });
      showSnack("Role added successfully!", "success");
      setOpenModal(false);
      setConfirmOpen(false);
      setForm({ roleName: "" });
      await fetchRoles();
    } catch (err) {
      console.error(err);
      showSnack(
        err?.response?.data?.message || "Failed to create role",
        "error",
      );
    } finally {
      setLoading(false);
    }
  };

  const getRoleTypeChip = (roleName) => {
    const isSystem = systemRoles.includes(roleName);
    return isSystem ? (
      <Chip
        size="small"
        label="System"
        color="info"
        variant="filled"
        sx={{
          fontWeight: 600,
          fontSize: "0.7rem",
          borderRadius: "6px",
          boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
        }}
      />
    ) : (
      <Chip
        size="small"
        label="Custom"
        variant="outlined"
        sx={{
          fontWeight: 600,
          fontSize: "0.7rem",
          borderRadius: "6px",
        }}
      />
    );
  };

  if (loading && roles.length === 0) {
    return (
      <Box sx={{ p: { xs: 2, md: 6 }, maxWidth: 1600, mx: "auto" }}>
        <Skeleton
          variant="rectangular"
          height={180}
          sx={{ borderRadius: 4, mb: 4 }}
        />
        <Skeleton
          variant="rectangular"
          height={60}
          sx={{ borderRadius: 2, mb: 3 }}
        />
        <Skeleton variant="rectangular" height={500} sx={{ borderRadius: 3 }} />
      </Box>
    );
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: theme.palette.mode === "dark" ? "#111827" : "#F3F4F6",
        py: { xs: 2, md: 5 },
        px: { xs: 2, md: 4 },
      }}
    >
      <Box sx={{ maxWidth: 1600, mx: "auto" }}>
        {/* Header Section */}
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, md: 4 },
            mb: 4,
            borderRadius: 4,
            background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
            color: "white",
            position: "relative",
            overflow: "hidden",
            boxShadow: "0 10px 30px -5px rgba(0, 0, 0, 0.2)",
          }}
        >
          <Box
            sx={{
              position: "absolute",
              top: -50,
              right: -50,
              width: 200,
              height: 200,
              borderRadius: "50%",
              bgcolor: "rgba(255,255,255,0.1)",
            }}
          />
          <Box
            sx={{
              position: "absolute",
              bottom: -30,
              left: -30,
              width: 120,
              height: 120,
              borderRadius: "50%",
              bgcolor: "rgba(255,255,255,0.05)",
            }}
          />
          <Stack
            direction={{ xs: "column", md: "row" }}
            alignItems={{ xs: "flex-start", md: "center" }}
            justifyContent="space-between"
            spacing={3}
            position="relative"
            zIndex={1}
          >
            <Stack direction="row" spacing={3} alignItems="center">
              <Box
                sx={{
                  p: 1.5,
                  borderRadius: 2,
                  bgcolor: "rgba(255,255,255,0.2)",
                  display: "flex",
                  backdropFilter: "blur(10px)",
                }}
              >
                <AdminPanelSettingsIcon fontSize="large" />
              </Box>
              <Box>
                <Typography
                  variant="h3"
                  fontWeight={800}
                  sx={{ letterSpacing: "-0.02em" }}
                >
                  Roles
                </Typography>
                <Typography
                  variant="body1"
                  sx={{ opacity: 0.9, mt: 0.5, fontWeight: 500 }}
                >
                  Create and manage roles for permissions and module access.
                </Typography>
                <Stack direction="row" spacing={2} mt={1}>
                  <Chip
                    icon={
                      <PeopleIcon
                        sx={{ color: "white !important", fontSize: 16 }}
                      />
                    }
                    label={`${roles.length} Total`}
                    size="small"
                    sx={{
                      bgcolor: "rgba(255,255,255,0.2)",
                      color: "white",
                      fontWeight: 600,
                      "& .MuiChip-icon": { color: "white" },
                    }}
                  />
                </Stack>
              </Box>
            </Stack>

            <Stack direction="row" spacing={2} alignItems="center">
              <Paper
                elevation={0}
                sx={{
                  px: 3,
                  py: 1.5,
                  borderRadius: 2,
                  bgcolor: "rgba(255,255,255,0.15)",
                  backdropFilter: "blur(10px)",
                  color: "white",
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                }}
              >
                <Typography variant="h6" fontWeight={700}>
                  {totalRoles}
                </Typography>
                <Typography variant="caption" sx={{ opacity: 0.8 }}>
                  Roles
                </Typography>
              </Paper>
              <Tooltip title="Refresh Roles">
                <IconButton
                  onClick={fetchRoles}
                  sx={{
                    bgcolor: "white",
                    color: theme.palette.primary.main,
                    "&:hover": {
                      bgcolor: "grey.100",
                      transform: "rotate(180deg)",
                    },
                    transition: "all 0.5s",
                    width: 48,
                    height: 48,
                  }}
                >
                  <RefreshIcon />
                </IconButton>
              </Tooltip>
            </Stack>
          </Stack>
        </Paper>

        {/* Filters & Actions */}
        <Paper
          elevation={0}
          sx={{
            p: 2.5,
            mb: 4,
            borderRadius: 3,
            border: `1px solid ${theme.palette.divider}`,
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
            boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05)",
          }}
        >
          <TextField
            size="small"
            placeholder="Search roles..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            sx={{
              minWidth: 300,
              "& .MuiOutlinedInput-root": { borderRadius: 2 },
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon color="action" />
                </InputAdornment>
              ),
              endAdornment: search && (
                <IconButton size="small" onClick={() => setSearch("")}>
                  <ClearIcon fontSize="small" />
                </IconButton>
              ),
            }}
          />
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={openAdd}
            sx={{
              borderRadius: 2,
              px: 4,
              py: 1,
              boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
              textTransform: "none",
              fontWeight: 600,
            }}
          >
            Add Role
          </Button>
        </Paper>

        {/* Table Section */}
        <Paper
          elevation={0}
          sx={{
            borderRadius: 3,
            overflow: "hidden",
            border: `1px solid ${theme.palette.divider}`,
            boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05)",
          }}
        >
          <TableContainer sx={{ maxHeight: "70vh" }}>
            <Table stickyHeader>
              <TableHead>
                <TableRow
                  sx={{
                    bgcolor:
                      theme.palette.mode === "dark" ? "#1f2937" : "#f9fafb",
                  }}
                >
                  <TableCell
                    sx={{
                      fontWeight: 800,
                      width: 60,
                      color: "text.secondary",
                      fontSize: "0.75rem",
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                    }}
                  >
                    #
                  </TableCell>
                  <TableCell
                    sx={{
                      fontWeight: 800,
                      color: "text.secondary",
                      fontSize: "0.75rem",
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                    }}
                  >
                    Role
                  </TableCell>
                  <TableCell
                    sx={{
                      fontWeight: 800,
                      color: "text.secondary",
                      fontSize: "0.75rem",
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                      display: { xs: "none", md: "table-cell" },
                    }}
                  >
                    Type
                  </TableCell>
                  <TableCell
                    sx={{
                      fontWeight: 800,
                      color: "text.secondary",
                      fontSize: "0.75rem",
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                      width: 160,
                    }}
                  >
                    Status
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredRoles.map((roleName, index) => (
                  <TableRow
                    key={roleName}
                    hover
                    sx={{
                      "&:hover": {
                        bgcolor:
                          theme.palette.mode === "dark"
                            ? "rgba(255,255,255,0.05)"
                            : "rgba(0,0,0,0.02)",
                      },
                      transition: "background-color 0.2s",
                      borderBottom: `1px solid ${theme.palette.divider}`,
                    }}
                  >
                    <TableCell>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        fontWeight={600}
                      >
                        {index + 1}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Stack direction="row" spacing={1.5} alignItems="center">
                        <Box
                          sx={{
                            p: 1,
                            borderRadius: 1.5,
                            bgcolor: alpha(theme.palette.primary.main, 0.1),
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <SecurityIcon
                            fontSize="small"
                            sx={{ color: theme.palette.primary.main }}
                          />
                        </Box>
                        <Typography fontWeight={700} variant="subtitle2">
                          {roleName}
                        </Typography>
                      </Stack>
                    </TableCell>

                    <TableCell
                      sx={{ display: { xs: "none", md: "table-cell" } }}
                    >
                      {getRoleTypeChip(roleName)}
                    </TableCell>

                    <TableCell>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <VerifiedIcon
                          fontSize="small"
                          sx={{ color: theme.palette.success.main }}
                        />
                        <Chip
                          size="small"
                          label="Active"
                          color="success"
                          variant="filled"
                          sx={{
                            fontWeight: 600,
                            fontSize: "0.7rem",
                            borderRadius: "6px",
                            boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                          }}
                        />
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))}
                {!loading && filteredRoles.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={4}>
                      <Box sx={{ py: 10, textAlign: "center" }}>
                        <Typography
                          variant="h5"
                          fontWeight={800}
                          color="text.primary"
                          gutterBottom
                        >
                          No roles found
                        </Typography>
                        <Typography color="text.secondary">
                          Try adjusting your search or add a new role.
                        </Typography>
                      </Box>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>

        {/* Add Role Modal */}
        <Dialog
          open={openModal}
          onClose={() => setOpenModal(false)}
          fullWidth
          maxWidth="sm"
          PaperProps={{
            sx: {
              borderRadius: 3,
              overflow: "hidden",
            },
          }}
        >
          <DialogTitle
            sx={{
              fontWeight: 800,
              bgcolor: theme.palette.mode === "dark" ? "#1f2937" : "#f9fafb",
              color: "text.primary",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              py: 2,
              px: 3,
              borderBottom: `1px solid ${theme.palette.divider}`,
            }}
          >
            <Stack direction="row" alignItems="center" spacing={2}>
              <SecurityIcon color="primary" />
              <Typography variant="h6">Add New Role</Typography>
            </Stack>
            <IconButton onClick={() => setOpenModal(false)}>
              <ClearIcon />
            </IconButton>
          </DialogTitle>
          <Divider />
          <DialogContent sx={{ p: 3 }}>
            <Stack spacing={3}>
              <TextField
                fullWidth
                label="Role Name"
                value={form.roleName}
                onChange={(e) => setForm({ roleName: e.target.value })}
                placeholder="e.g. Manager"
                helperText="Keep names simple and unique."
                sx={{
                  "& .MuiOutlinedInput-root": { borderRadius: 2 },
                }}
              />
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <Button
              variant="outlined"
              onClick={() => setOpenModal(false)}
              sx={{ borderRadius: 2 }}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              onClick={handleSave}
              disabled={loading}
              sx={{ borderRadius: 2 }}
            >
              Add Role
            </Button>
          </DialogActions>
        </Dialog>

        {/* Confirmation Dialog */}
        <Dialog
          open={confirmOpen}
          onClose={() => setConfirmOpen(false)}
          maxWidth="xs"
          fullWidth
          PaperProps={{
            sx: {
              borderRadius: 3,
            },
          }}
        >
          <DialogTitle
            sx={{
              fontWeight: 800,
              textAlign: "center",
              pt: 3,
            }}
          >
            Confirm Role Creation
          </DialogTitle>
          <DialogContent sx={{ textAlign: "center", pb: 1 }}>
            <Typography color="text.secondary">
              Are you sure you want to create this role?
            </Typography>
            <Typography fontWeight={700} mt={1}>
              {form.roleName}
            </Typography>
          </DialogContent>
          <DialogActions
            sx={{
              justifyContent: "center",
              pb: 3,
              gap: 1,
            }}
          >
            <Button
              variant="outlined"
              onClick={() => setConfirmOpen(false)}
              sx={{ borderRadius: 2 }}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              onClick={confirmSave}
              disabled={loading}
              sx={{ borderRadius: 2 }}
            >
              Confirm
            </Button>
          </DialogActions>
        </Dialog>

        {/* Snackbar */}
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
            sx={{ width: "100%", borderRadius: 2 }}
          >
            {snack.message}
          </MuiAlert>
        </Snackbar>
      </Box>
    </Box>
  );
}
