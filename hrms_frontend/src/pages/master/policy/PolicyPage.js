// src/pages/master/policy/PolicyPage.js
import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Button,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Stack,
  Chip,
  CircularProgress,
  IconButton,
  Tooltip,
  Snackbar,
  Alert,
  useTheme,
  useMediaQuery,
  Fade,
  Card,
  CardContent,
  alpha,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import BlockIcon from "@mui/icons-material/Block"; // Changed to Block for "Disable"
import PolicyIcon from "@mui/icons-material/Policy";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";

import {
  getPolicies,
  createPolicy,
  disablePolicy,
} from "../../../api/policiesApi";

export default function PolicyPage() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [policies, setPolicies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openDialog, setOpenDialog] = useState(false);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const [form, setForm] = useState({
    title: "",
    content: "",
  });

  const loadPolicies = async () => {
    try {
      setLoading(true);

      const response = await getPolicies();

      setPolicies(response?.data || []);
    } catch (err) {
      console.error("Failed to load policies", err);
      showSnackbar("Failed to load policies", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPolicies();
    // eslint-disable-next-line
  }, []);

  const showSnackbar = (message, severity = "success") => {
    setSnackbar({ open: true, message, severity });
  };

  const handleCreate = async () => {
    if (!form.title || !form.content) {
      showSnackbar("Please fill in all fields", "warning");
      return;
    }

    try {
      await createPolicy(form);
      setOpenDialog(false);
      setForm({ title: "", content: "" });
      showSnackbar("Policy created successfully");
      loadPolicies();
    } catch (err) {
      console.error("Create policy error", err);
      showSnackbar("Failed to create policy", "error");
    }
  };

  const handleDisable = async (id) => {
    try {
      await disablePolicy(id);
      showSnackbar("Policy disabled successfully");
      loadPolicies();
    } catch (err) {
      console.error("Disable error", err);
      showSnackbar("Failed to disable policy", "error");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: theme.palette.background.default,
        py: 4,
        px: { xs: 2, md: 4 },
      }}
    >
      <Fade in={true} timeout={800}>
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, md: 4 },
            mb: 4,
            borderRadius: { xs: 2, md: 4 },
            background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
            color: "white",
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            justifyContent: "space-between",
            alignItems: { xs: "flex-start", md: "center" },
            gap: 2,
            position: "relative",
            overflow: "hidden",
          }}
        >
          <Box
            sx={{
              position: "absolute",
              right: -20,
              top: -20,
              width: 150,
              height: 150,
              borderRadius: "50%",
              backgroundColor: "white",
              opacity: 0.05,
            }}
          />

          <Box display="flex" alignItems="center" gap={2}>
            <Box
              sx={{
                p: 1.5,
                borderRadius: 2,
                bgcolor: "rgba(255,255,255,0.2)",
                backdropFilter: "blur(10px)",
                display: "flex",
              }}
            >
              <PolicyIcon sx={{ fontSize: 32 }} />
            </Box>
            <Box>
              <Typography
                variant="h3"
                fontWeight={800}
                fontSize={{ xs: "1.8rem", md: "2.5rem" }}
              >
                Company Policies
              </Typography>
              <Typography variant="body1" sx={{ opacity: 0.9, mt: 0.5 }}>
                Manage, view, and update company guidelines
              </Typography>
            </Box>
          </Box>

          <Button
            variant="contained"
            size="large"
            startIcon={<AddIcon />}
            onClick={() => setOpenDialog(true)}
            sx={{
              bgcolor: "white",
              color: theme.palette.primary.main,
              fontWeight: 700,
              px: 3,
              py: 1.5,
              borderRadius: 2,
              boxShadow: "0 4px 14px 0 rgba(0,0,0,0.15)",
              "&:hover": {
                bgcolor: "grey.100",
                transform: "translateY(-2px)",
                boxShadow: "0 6px 20px 0 rgba(0,0,0,0.2)",
              },
              transition: "all 0.3s ease",
            }}
          >
            {isMobile ? "Add" : "Add New Policy"}
          </Button>
        </Paper>
      </Fade>

      <Box maxWidth="lg" mx="auto">
        {loading ? (
          <Stack spacing={2}>
            {[1, 2, 3].map((i) => (
              <Paper key={i} sx={{ p: 3, borderRadius: 3, height: 100 }}>
                <CircularProgress size={24} sx={{ mt: 4, ml: "50%" }} />
              </Paper>
            ))}
          </Stack>
        ) : policies.length === 0 ? (
          <Paper
            sx={{
              p: 6,
              borderRadius: 4,
              textAlign: "center",
              bgcolor: "transparent",
              border: `2px dashed ${theme.palette.divider}`,
            }}
          >
            <Box
              sx={{
                width: 80,
                height: 80,
                borderRadius: "50%",
                bgcolor: alpha(theme.palette.primary.main, 0.1),
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mx: "auto",
                mb: 2,
              }}
            >
              <DescriptionOutlinedIcon
                sx={{ fontSize: 40, color: "primary.main" }}
              />
            </Box>
            <Typography variant="h5" fontWeight={600} gutterBottom>
              No Policies Found
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Get started by creating your first company policy.
            </Typography>
            <Button
              variant="outlined"
              startIcon={<AddIcon />}
              onClick={() => setOpenDialog(true)}
            >
              Create Policy
            </Button>
          </Paper>
        ) : (
          <Stack spacing={2.5}>
            {policies.map((p, index) => (
              <Fade in={true} key={p.id} timeout={500 + index * 100}>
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
                      alignItems="flex-start"
                      gap={2}
                    >
                      <Box flex={1}>
                        <Box
                          display="flex"
                          alignItems="center"
                          gap={1.5}
                          mb={1}
                        >
                          <Typography variant="h6" fontWeight={700}>
                            {p.title}
                          </Typography>
                          <Chip
                            label={p.isActive ? "Active" : "Disabled"}
                            size="small"
                            sx={{
                              fontWeight: 600,
                              bgcolor: p.isActive
                                ? alpha(theme.palette.success.main, 0.1)
                                : alpha(theme.palette.error.main, 0.1),
                              color: p.isActive
                                ? theme.palette.success.main
                                : theme.palette.error.main,
                            }}
                          />
                        </Box>
                        <Typography
                          variant="body1"
                          color="text.secondary"
                          sx={{
                            display: "-webkit-box",
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: "vertical",
                            overflow: "hidden",
                            lineHeight: 1.6,
                          }}
                        >
                          {p.content}
                        </Typography>
                      </Box>

                      {p.isActive && (
                        <Tooltip title="Disable Policy">
                          <IconButton
                            color="error"
                            onClick={() => handleDisable(p.id)}
                            sx={{
                              bgcolor: alpha(theme.palette.error.main, 0.05),
                              "&:hover": {
                                bgcolor: alpha(theme.palette.error.main, 0.15),
                              },
                            }}
                          >
                            <BlockIcon />
                          </IconButton>
                        </Tooltip>
                      )}
                    </Box>
                  </CardContent>
                </Card>
              </Fade>
            ))}
          </Stack>
        )}
      </Box>

      <Dialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        maxWidth="sm"
        fullWidth
        TransitionComponent={Fade}
        PaperProps={{
          sx: { borderRadius: 3 },
        }}
      >
        <DialogTitle sx={{ pb: 1 }}>
          <Typography variant="h5" fontWeight={700}>
            Create New Policy
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Fill in the details below to publish a new policy.
          </Typography>
        </DialogTitle>

        <DialogContent dividers sx={{ pt: 2 }}>
          <Stack spacing={3}>
            <TextField
              label="Policy Title"
              fullWidth
              variant="outlined"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="e.g., Remote Work Policy"
            />

            <TextField
              label="Content"
              fullWidth
              multiline
              rows={5}
              variant="outlined"
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
              placeholder="Describe the policy details..."
            />
          </Stack>
        </DialogContent>

        <DialogActions sx={{ p: 2.5, pt: 1 }}>
          <Button
            onClick={() => setOpenDialog(false)}
            sx={{ color: "text.secondary" }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleCreate}
            size="large"
            sx={{ px: 4, borderRadius: 2 }}
          >
            Publish Policy
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          severity={snackbar.severity}
          variant="filled"
          sx={{ borderRadius: 2, boxShadow: 6 }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
