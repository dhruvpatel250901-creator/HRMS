import React, { useEffect, useMemo, useState } from "react";
import {
  Box,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  MenuItem,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Tooltip,
  Typography,
  Button,
  Skeleton,
  Snackbar,
  Alert as MuiAlert,
  Grid,
  alpha,
  useTheme,
} from "@mui/material";

import RefreshIcon from "@mui/icons-material/Refresh";
import VisibilityIcon from "@mui/icons-material/Visibility";
import HistoryIcon from "@mui/icons-material/History";
import FilterListIcon from "@mui/icons-material/FilterList";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import DescriptionIcon from "@mui/icons-material/Description";
import CloseIcon from "@mui/icons-material/Close";

import { getAllAuditLogs, getAuditLogsByEntity } from "../../api/auditLogApi";

export default function AuditLogs() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(false);

  const [filters, setFilters] = useState({
    entityName: "All",
    action: "All",
  });

  const [openView, setOpenView] = useState(false);
  const [selectedLog, setSelectedLog] = useState(null);

  const [entityHistory, setEntityHistory] = useState([]);
  const [loadingHistory, setLoadingHistory] = useState(false);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const theme = useTheme();

  const showSnack = (message, severity = "success") =>
    setSnackbar({ open: true, message, severity });

  const closeSnack = () => setSnackbar((p) => ({ ...p, open: false }));

  const fetchLogs = async () => {
    try {
      setLoading(true);
      const data = await getAllAuditLogs();
      setLogs(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      showSnack("Failed to load audit logs", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
    // eslint-disable-next-line
  }, []);

  const entityNames = useMemo(() => {
    return ["All", ...new Set(logs.map((x) => x.entityName).filter(Boolean))];
  }, [logs]);

  const actions = ["All", "CREATE", "UPDATE", "DELETE"];

  const filteredLogs = useMemo(() => {
    return logs.filter((x) => {
      const matchEntity =
        filters.entityName === "All" || x.entityName === filters.entityName;

      const matchAction =
        filters.action === "All" || x.action === filters.action;

      return matchEntity && matchAction;
    });
  }, [logs, filters]);

  const totalLogs = filteredLogs.length;

  const formatDateTime = (value) => {
    if (!value) return "-";
    try {
      const d = new Date(value);
      return d.toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return value;
    }
  };

  const getActionChip = (action) => {
    let color = "default";
    if (action === "CREATE") color = "success";
    if (action === "UPDATE") color = "info";
    if (action === "DELETE") color = "error";

    return (
      <Chip
        size="small"
        label={action}
        color={color}
        variant="filled"
        sx={{
          fontWeight: 700,
          fontSize: "0.7rem",
          letterSpacing: "0.5px",
          borderRadius: "6px",
          minWidth: "70px",
          boxShadow: "none",
        }}
      />
    );
  };

  const handleView = async (row) => {
    setSelectedLog(row);
    setOpenView(true);
    setEntityHistory([]);

    if (!row?.entityName || !row?.entityId) return;

    try {
      setLoadingHistory(true);
      const data = await getAuditLogsByEntity(row.entityName, row.entityId);
      setEntityHistory(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      showSnack("Failed to load entity history", "error");
    } finally {
      setLoadingHistory(false);
    }
  };

  if (loading && logs.length === 0) {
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
          <Stack
            direction={{ xs: "column", md: "row" }}
            alignItems={{ xs: "flex-start", md: "center" }}
            justifyContent="space-between"
            spacing={3}
          >
            <Stack direction="row" spacing={3} alignItems="center">
              <Box
                sx={{
                  p: 1.5,
                  borderRadius: 2,
                  bgcolor: "rgba(255,255,255,0.2)",
                  display: "flex",
                }}
              >
                <HistoryIcon fontSize="large" />
              </Box>
              <Box>
                <Typography
                  variant="h3"
                  fontWeight={800}
                  sx={{ letterSpacing: "-0.02em" }}
                >
                  Audit Logs
                </Typography>
                <Typography
                  variant="body1"
                  sx={{ opacity: 0.9, mt: 0.5, fontWeight: 500 }}
                >
                  Track system activities, data modifications, and user actions.
                </Typography>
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
                  {totalLogs}
                </Typography>
                <Typography variant="caption" sx={{ opacity: 0.8 }}>
                  Total Records
                </Typography>
              </Paper>

              <Tooltip title="Refresh Data">
                <IconButton
                  onClick={fetchLogs}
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

        {/* Filters Section */}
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
            gap: 2,
            boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05)",
          }}
        >
          <Stack
            direction="row"
            alignItems="center"
            spacing={1}
            sx={{ width: { xs: "100%", md: "auto" } }}
          >
            <FilterListIcon color="action" />
            <Typography
              variant="subtitle1"
              fontWeight={700}
              color="text.secondary"
            >
              Filters:
            </Typography>
          </Stack>

          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={2}
            sx={{ width: "100%" }}
          >
            <TextField
              select
              size="small"
              label="Entity Type"
              value={filters.entityName}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, entityName: e.target.value }))
              }
              sx={{
                minWidth: 220,
                "& .MuiOutlinedInput-root": { borderRadius: 2 },
              }}
            >
              {entityNames.map((x) => (
                <MenuItem key={x} value={x}>
                  {x}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              select
              size="small"
              label="Action Type"
              value={filters.action}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, action: e.target.value }))
              }
              sx={{
                minWidth: 220,
                "& .MuiOutlinedInput-root": { borderRadius: 2 },
              }}
            >
              {actions.map((x) => (
                <MenuItem key={x} value={x}>
                  {x}
                </MenuItem>
              ))}
            </TextField>

            <Button
              variant="outlined"
              color="secondary"
              onClick={() => setFilters({ entityName: "All", action: "All" })}
              sx={{
                borderRadius: 2,
                px: 3,
                height: 40,
                borderColor: theme.palette.divider,
                color: theme.palette.text.secondary,
                "&:hover": {
                  borderColor: theme.palette.primary.main,
                  bgcolor: alpha(theme.palette.primary.main, 0.05),
                },
              }}
            >
              Reset Filters
            </Button>
          </Stack>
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
          <TableContainer
            sx={{
              maxHeight: "70vh",
              overflowX: "auto",
            }}
          >
            <Table stickyHeader sx={{ tableLayout: "fixed" }}>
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
                    Action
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
                    Entity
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
                    Details
                  </TableCell>
                  <TableCell
                    sx={{
                      fontWeight: 800,
                      color: "text.secondary",
                      fontSize: "0.75rem",
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                      width: 200,
                    }}
                  >
                    Timestamp
                  </TableCell>
                  <TableCell
                    sx={{
                      fontWeight: 800,
                      color: "text.secondary",
                      fontSize: "0.75rem",
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                      width: 100,
                      textAlign: "center",
                    }}
                  >
                    View
                  </TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {filteredLogs.map((row, index) => (
                  <TableRow
                    key={row.id || index}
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
                    <TableCell>{getActionChip(row.action)}</TableCell>
                    <TableCell>
                      <Box>
                        <Typography variant="subtitle2" fontWeight={700}>
                          {row.entityName || "-"}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {row.entityId
                            ? `ID: ${row.entityId.slice(0, 12)}...`
                            : "No ID"}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell
                      sx={{ display: { xs: "none", md: "table-cell" } }}
                    >
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
                          maxWidth: 500,
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {row.details || "No details provided"}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" alignItems="center" spacing={1}>
                        <CalendarTodayIcon
                          sx={{ fontSize: 14, color: "text.secondary" }}
                        />
                        <Typography variant="body2" color="text.secondary">
                          {formatDateTime(row.timestamp)}
                        </Typography>
                      </Stack>
                    </TableCell>
                    <TableCell align="center">
                      <Tooltip title="View Details">
                        <IconButton
                          onClick={() => handleView(row)}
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
                    </TableCell>
                  </TableRow>
                ))}

                {!loading && filteredLogs.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={6}>
                      <Box sx={{ py: 10, textAlign: "center" }}>
                        <Typography
                          variant="h5"
                          fontWeight={800}
                          color="text.primary"
                          gutterBottom
                        >
                          No logs found
                        </Typography>
                        <Typography color="text.secondary">
                          Try adjusting your filters or refreshing the data.
                        </Typography>
                      </Box>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>

        {/* Details Dialog */}
        <Dialog
          open={openView}
          onClose={() => setOpenView(false)}
          fullWidth
          maxWidth="md"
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
              <DescriptionIcon color="primary" />
              <Typography variant="h6">Audit Log Details</Typography>
            </Stack>
            <IconButton onClick={() => setOpenView(false)}>
              <CloseIcon />
            </IconButton>
          </DialogTitle>

          <DialogContent sx={{ px: 3, py: 3 }}>
            {selectedLog && (
              <Stack spacing={3}>
                {/* Main Log Info */}
                <Box>
                  <Typography
                    variant="subtitle2"
                    color="text.secondary"
                    gutterBottom
                  >
                    Action
                  </Typography>
                  {getActionChip(selectedLog.action)}
                </Box>

                <Divider />

                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <Typography variant="subtitle2" color="text.secondary">
                      Entity Name
                    </Typography>
                    <Typography fontWeight={700}>
                      {selectedLog.entityName || "-"}
                    </Typography>
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <Typography variant="subtitle2" color="text.secondary">
                      Entity ID
                    </Typography>
                    <Typography fontWeight={700}>
                      {selectedLog.entityId || "-"}
                    </Typography>
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <Typography variant="subtitle2" color="text.secondary">
                      Timestamp
                    </Typography>
                    <Typography>
                      {formatDateTime(selectedLog.timestamp)}
                    </Typography>
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <Typography variant="subtitle2" color="text.secondary">
                      Performed By
                    </Typography>
                    <Typography>
                      {selectedLog.performedBy || "System"}
                    </Typography>
                  </Grid>
                </Grid>

                <Divider />

                <Box>
                  <Typography
                    variant="subtitle2"
                    color="text.secondary"
                    gutterBottom
                  >
                    Details
                  </Typography>
                  <Paper
                    variant="outlined"
                    sx={{
                      p: 2,
                      bgcolor:
                        theme.palette.mode === "dark"
                          ? "rgba(255,255,255,0.03)"
                          : "#f9fafb",
                      borderRadius: 2,
                      maxHeight: 200,
                      overflow: "auto",
                      fontFamily: "monospace",
                      fontSize: "0.8rem",
                    }}
                  >
                    {selectedLog.details || "No details provided"}
                  </Paper>
                </Box>

                {/* Entity History Section */}
                {selectedLog.entityId && (
                  <>
                    <Divider />

                    <Stack direction="row" alignItems="center" spacing={1}>
                      <HistoryIcon color="action" />
                      <Typography variant="subtitle1" fontWeight={700}>
                        Entity History
                      </Typography>
                    </Stack>

                    {loadingHistory ? (
                      <Box sx={{ py: 3 }}>
                        <Skeleton height={40} />
                        <Skeleton height={40} />
                        <Skeleton height={40} />
                      </Box>
                    ) : entityHistory.length === 0 ? (
                      <Typography color="text.secondary">
                        No additional history found for this entity.
                      </Typography>
                    ) : (
                      <Stack spacing={2}>
                        {entityHistory.map((history, idx) => (
                          <Paper
                            key={history.id || idx}
                            variant="outlined"
                            sx={{
                              p: 2,
                              borderRadius: 2,
                              borderColor: theme.palette.divider,
                            }}
                          >
                            <Stack
                              direction="row"
                              justifyContent="space-between"
                              alignItems="center"
                              mb={1}
                            >
                              {getActionChip(history.action)}
                              <Typography
                                variant="caption"
                                color="text.secondary"
                              >
                                {formatDateTime(history.timestamp)}
                              </Typography>
                            </Stack>

                            <Typography
                              variant="body2"
                              color="text.secondary"
                              sx={{
                                fontFamily: "monospace",
                                whiteSpace: "pre-wrap",
                              }}
                            >
                              {history.details || "No details"}
                            </Typography>
                          </Paper>
                        ))}
                      </Stack>
                    )}
                  </>
                )}
              </Stack>
            )}
          </DialogContent>

          <DialogActions
            sx={{
              px: 3,
              py: 2,
              borderTop: `1px solid ${theme.palette.divider}`,
            }}
          >
            <Button
              onClick={() => setOpenView(false)}
              variant="outlined"
              sx={{ borderRadius: 2 }}
            >
              Close
            </Button>
          </DialogActions>
        </Dialog>

        {/* Snackbar */}
        <Snackbar
          open={snackbar.open}
          autoHideDuration={4000}
          onClose={closeSnack}
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        >
          <MuiAlert
            onClose={closeSnack}
            severity={snackbar.severity}
            variant="filled"
            sx={{ width: "100%", borderRadius: 2 }}
          >
            {snackbar.message}
          </MuiAlert>
        </Snackbar>
      </Box>
    </Box>
  );
}
