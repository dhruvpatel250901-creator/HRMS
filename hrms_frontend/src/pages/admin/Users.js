import React, { useEffect, useMemo, useState } from "react";
import {
  Avatar,
  Box,
  Button,
  Chip,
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
  Tooltip,
  Typography,
  TextField,
  Snackbar,
  Alert as MuiAlert,
  Skeleton,
  alpha,
  useTheme,
  InputAdornment,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import RefreshIcon from "@mui/icons-material/Refresh";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";
import PeopleIcon from "@mui/icons-material/People";
import EmailIcon from "@mui/icons-material/Email";
import PersonIcon from "@mui/icons-material/Person";
import CloseIcon from "@mui/icons-material/Close";

import {
  createUser,
  deleteUser,
  getAllUsers,
  getUserById,
} from "../../api/userApi";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  const [openAdd, setOpenAdd] = useState(false);
  const [openView, setOpenView] = useState(false);
  const [confirmAdd, setConfirmAdd] = useState(false);
  //eslint-disable-next-line
  const [selectedUser, setSelectedUser] = useState(null);
  const [userDetails, setUserDetails] = useState(null);

  const [confirm, setConfirm] = useState({
    open: false,
    row: null,
  });

  const [form, setForm] = useState({
    userName: "",
    email: "",
    password: "",
  });

  const [search, setSearch] = useState("");

  const [snack, setSnack] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const theme = useTheme();

  const showSnack = (message, severity = "success") =>
    setSnack({ open: true, message, severity });

  const closeSnack = () => setSnack((p) => ({ ...p, open: false }));

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await getAllUsers();
      const list = res?.data || res?.items || res?.result || res || [];
      setUsers(Array.isArray(list) ? list : []);
    } catch (err) {
      console.error(err);
      showSnack("Failed to load users", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
    //eslint-disable-next-line
  }, []);

  const filteredUsers = useMemo(() => {
    if (!search) return users;
    const lower = search.toLowerCase();
    return users.filter(
      (u) =>
        (u.userName && u.userName.toLowerCase().includes(lower)) ||
        (u.email && u.email.toLowerCase().includes(lower)) ||
        (u.id && u.id.toString().toLowerCase().includes(lower)),
    );
  }, [users, search]);

  const totalUsers = useMemo(() => filteredUsers.length, [filteredUsers]);

  const handleOpenAdd = () => {
    setForm({
      userName: "",
      email: "",
      password: "",
    });
    setOpenAdd(true);
  };

  const handleCreate = () => {
    if (!form.userName.trim()) {
      showSnack("User Name is required!", "error");
      return;
    }
    if (!form.email.trim()) {
      showSnack("Email is required!", "error");
      return;
    }
    if (!form.password.trim()) {
      showSnack("Password is required!", "error");
      return;
    }
    setConfirmAdd(true);
  };

  const confirmCreate = async () => {
    try {
      setLoading(true);
      await createUser({
        userName: form.userName.trim(),
        email: form.email.trim(),
        password: form.password.trim(),
      });
      showSnack(`"${form.userName}" user added successfully!`, "success");
      setOpenAdd(false);
      setConfirmAdd(false);
      await fetchUsers();
    } catch (err) {
      console.error(err);
      showSnack(
        err?.response?.data?.message || "Failed to create user",
        "error",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleView = async (row) => {
    try {
      setSelectedUser(row);
      setOpenView(true);
      setUserDetails(null);
      setLoading(true);
      const data = await getUserById(row.id || row.userId || row.Id);
      setUserDetails(data);
    } catch (err) {
      console.error(err);
      showSnack("Failed to load user details", "error");
    } finally {
      setLoading(false);
    }
  };

  const askDelete = (row) => {
    setConfirm({ open: true, row });
  };

  const doDelete = async () => {
    const row = confirm.row;
    if (!row) return;
    try {
      setLoading(true);
      await deleteUser(row.id || row.userId || row.Id);
      showSnack("User deleted successfully!", "warning");
      setConfirm({ open: false, row: null });
      await fetchUsers();
    } catch (err) {
      console.error(err);
      showSnack("Failed to delete user", "error");
    } finally {
      setLoading(false);
    }
  };

  const getInitials = (name) => {
    if (!name) return "U";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const getAvatarColor = (name) => {
    const colors = [
      theme.palette.primary.main,
      theme.palette.secondary.main,
      theme.palette.error.main,
      theme.palette.warning.main,
      theme.palette.success.main,
    ];
    const index = name ? name.charCodeAt(0) % colors.length : 0;
    return colors[index];
  };

  if (loading && users.length === 0) {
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
                <PeopleIcon fontSize="large" />
              </Box>
              <Box>
                <Typography
                  variant="h3"
                  fontWeight={800}
                  sx={{ letterSpacing: "-0.02em" }}
                >
                  Users
                </Typography>
                <Typography
                  variant="body1"
                  sx={{ opacity: 0.9, mt: 0.5, fontWeight: 500 }}
                >
                  Manage user accounts and access permissions.
                </Typography>
                <Stack direction="row" spacing={2} mt={1}>
                  <Chip
                    icon={
                      <PersonIcon
                        sx={{ color: "white !important", fontSize: 16 }}
                      />
                    }
                    label={`${users.length} Total`}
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
                  {totalUsers}
                </Typography>
                <Typography variant="caption" sx={{ opacity: 0.8 }}>
                  Users
                </Typography>
              </Paper>
              <Tooltip title="Refresh Users">
                <IconButton
                  onClick={fetchUsers}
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
            placeholder="Search users..."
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
            onClick={handleOpenAdd}
            sx={{
              borderRadius: 2,
              px: 4,
              py: 1,
              boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
              textTransform: "none",
              fontWeight: 600,
            }}
          >
            Add User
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
                    User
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
                    Email
                  </TableCell>
                  <TableCell
                    sx={{
                      fontWeight: 800,
                      color: "text.secondary",
                      fontSize: "0.75rem",
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                      width: 140,
                    }}
                  >
                    Status
                  </TableCell>
                  <TableCell
                    sx={{
                      fontWeight: 800,
                      color: "text.secondary",
                      fontSize: "0.75rem",
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                      width: 150,
                      textAlign: "center",
                    }}
                  >
                    Actions
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredUsers.map((u, index) => (
                  <TableRow
                    key={u.id || u.userId || index}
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
                        <Avatar
                          sx={{
                            width: 40,
                            height: 40,
                            fontWeight: 700,
                            bgcolor: getAvatarColor(u.userName),
                            fontSize: "0.875rem",
                          }}
                        >
                          {getInitials(u.userName)}
                        </Avatar>
                        <Box>
                          <Typography fontWeight={700} variant="subtitle2">
                            {u.userName || "-"}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            ID: {(u.id || u.Id || "").toString().slice(0, 8)}
                          </Typography>
                        </Box>
                      </Stack>
                    </TableCell>
                    <TableCell
                      sx={{ display: { xs: "none", md: "table-cell" } }}
                    >
                      <Stack direction="row" alignItems="center" spacing={1}>
                        <EmailIcon
                          sx={{ fontSize: 16, color: "text.secondary" }}
                        />
                        <Typography variant="body2" color="text.secondary">
                          {u.email || "-"}
                        </Typography>
                      </Stack>
                    </TableCell>
                    <TableCell>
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
                    </TableCell>
                    <TableCell align="center">
                      <Tooltip title="View Details">
                        <IconButton
                          onClick={() => handleView(u)}
                          sx={{
                            color: theme.palette.primary.main,
                            bgcolor: alpha(theme.palette.primary.main, 0.1),
                            "&:hover": {
                              bgcolor: alpha(theme.palette.primary.main, 0.2),
                              transform: "scale(1.1)",
                            },
                            transition: "all 0.2s",
                          }}
                        >
                          <VisibilityIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Delete User">
                        <IconButton
                          onClick={() => askDelete(u)}
                          sx={{
                            color: theme.palette.error.main,
                            bgcolor: alpha(theme.palette.error.main, 0.1),
                            "&:hover": {
                              bgcolor: alpha(theme.palette.error.main, 0.2),
                              transform: "scale(1.1)",
                            },
                            transition: "all 0.2s",
                            ml: 1,
                          }}
                        >
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))}
                {!loading && filteredUsers.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={5}>
                      <Box sx={{ py: 10, textAlign: "center" }}>
                        <Typography
                          variant="h5"
                          fontWeight={800}
                          color="text.primary"
                          gutterBottom
                        >
                          No users found
                        </Typography>
                        <Typography color="text.secondary">
                          Try adjusting your search or refresh the list.
                        </Typography>
                      </Box>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>

        {/* VIEW USER DIALOG */}
        <Dialog
          open={openView}
          onClose={() => setOpenView(false)}
          fullWidth
          maxWidth="sm"
          PaperProps={{ sx: { borderRadius: 3 } }}
        >
          <DialogTitle
            sx={{
              fontWeight: 800,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            User Details
            <IconButton onClick={() => setOpenView(false)}>
              <CloseIcon />
            </IconButton>
          </DialogTitle>

          <DialogContent dividers>
            {!userDetails ? (
              <Skeleton height={120} />
            ) : (
              <Stack spacing={2}>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Avatar
                    sx={{
                      width: 56,
                      height: 56,
                      bgcolor: getAvatarColor(userDetails.userName),
                      fontWeight: 700,
                    }}
                  >
                    {getInitials(userDetails.userName)}
                  </Avatar>
                  <Box>
                    <Typography fontWeight={700}>
                      {userDetails.userName}
                    </Typography>
                    <Typography color="text.secondary">
                      {userDetails.email}
                    </Typography>
                  </Box>
                </Stack>

                <Divider />

                <Typography variant="body2">
                  <strong>User ID:</strong> {userDetails.id}
                </Typography>
              </Stack>
            )}
          </DialogContent>

          <DialogActions>
            <Button onClick={() => setOpenView(false)}>Close</Button>
          </DialogActions>
        </Dialog>

        {/* ADD USER CONFIRMATION */}
        <Dialog
          open={confirmAdd}
          onClose={() => setConfirmAdd(false)}
          maxWidth="xs"
          fullWidth
        >
          <DialogTitle fontWeight={800}>Confirm Add User</DialogTitle>
          <DialogContent>
            <Typography>Are you sure you want to create this user?</Typography>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setConfirmAdd(false)}>Cancel</Button>
            <Button variant="contained" onClick={confirmCreate}>
              Confirm
            </Button>
          </DialogActions>
        </Dialog>

        {/* DELETE CONFIRMATION */}
        <Dialog
          open={confirm.open}
          onClose={() => setConfirm({ open: false, row: null })}
          maxWidth="xs"
          fullWidth
        >
          <DialogTitle fontWeight={800}>Delete User</DialogTitle>
          <DialogContent>
            <Typography>Are you sure you want to delete this user?</Typography>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setConfirm({ open: false, row: null })}>
              Cancel
            </Button>
            <Button variant="contained" color="error" onClick={doDelete}>
              Delete
            </Button>
          </DialogActions>
        </Dialog>

        {/* ADD USER DIALOG */}
        <Dialog
          open={openAdd}
          onClose={() => setOpenAdd(false)}
          maxWidth="sm"
          fullWidth
        >
          <DialogTitle fontWeight={800}>Add User</DialogTitle>
          <DialogContent dividers>
            <Stack spacing={2}>
              <TextField
                label="User Name"
                value={form.userName}
                onChange={(e) =>
                  setForm((p) => ({ ...p, userName: e.target.value }))
                }
                fullWidth
              />
              <TextField
                label="Email"
                value={form.email}
                onChange={(e) =>
                  setForm((p) => ({ ...p, email: e.target.value }))
                }
                fullWidth
              />
              <TextField
                label="Password"
                type="password"
                value={form.password}
                onChange={(e) =>
                  setForm((p) => ({ ...p, password: e.target.value }))
                }
                fullWidth
              />
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpenAdd(false)}>Cancel</Button>
            <Button variant="contained" onClick={handleCreate}>
              Create
            </Button>
          </DialogActions>
        </Dialog>

        {/* SNACKBAR */}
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
            sx={{ borderRadius: 2 }}
          >
            {snack.message}
          </MuiAlert>
        </Snackbar>
      </Box>
    </Box>
  );
}
