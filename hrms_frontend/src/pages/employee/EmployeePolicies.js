import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Stack,
  CircularProgress,
  Divider,
  Avatar,
  Skeleton,
  Fade,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  IconButton,
  Chip,
} from "@mui/material";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PolicyIcon from "@mui/icons-material/Policy";
import EventNoteIcon from "@mui/icons-material/EventNote";
import CloseIcon from "@mui/icons-material/Close";

import {
  getPolicies,
  getPolicyAckByEmployee,
  acknowledgePolicy,
} from "../../api/policiesApi";

const authUser = JSON.parse(localStorage.getItem("hrms_user"));
const employeeId = authUser?.employeeId;

const EmployeePolicies = () => {
  const [policies, setPolicies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPolicy, setSelectedPolicy] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const loadPolicies = async () => {
    try {
      setLoading(true);
      const res = await getPolicies();

      console.log("POLICIES API RESPONSE:", res.data);

      setPolicies(res.data || []);
    } catch (err) {
      console.error("Failed to load policies", err);
      setPolicies([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPolicies();
  }, []);

  const [ackLoading, setAckLoading] = useState(false);
  const [ackStatus, setAckStatus] = useState(null);

  const formatDate = (date) => {
    if (!date) return "-";
    const d = new Date(date);
    return isNaN(d.getTime()) ? "-" : d.toLocaleDateString();
  };

  const handlePolicyClick = (policy) => {
    setSelectedPolicy(policy);
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setSelectedPolicy(null);
  };

  useEffect(() => {
    if (!dialogOpen || !selectedPolicy || !employeeId) return;

    setAckLoading(true);

    getPolicyAckByEmployee()
      .then((res) => {
        const acknowledgements = res.data || [];
        const isAcknowledged = acknowledgements.some(
          (ack) => ack.policyId === selectedPolicy.id,
        );
        setAckStatus(isAcknowledged);
      })
      .catch(() => {
        setAckStatus(false);
      })
      .finally(() => {
        setAckLoading(false);
      });
      // eslint-disable-next-line 
  }, [dialogOpen, selectedPolicy, employeeId]);
  const skeletonPolicies = Array.from({ length: 3 }, (_, index) => (
    <Fade in={true} timeout={500 + index * 200} key={`skeleton-${index}`}>
      <Paper
        elevation={3}
        sx={{
          p: 4,
          mb: 4,
          borderRadius: 5,
          background: "linear-gradient(135deg, #ffffff 0%, #f9f9f9 100%)",
          boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
        }}
      >
        <Stack direction="row" spacing={2} alignItems="center" mb={2}>
          <Skeleton variant="circular" width={40} height={40} />
          <Skeleton variant="text" width="60%" height={40} />
        </Stack>
        <Skeleton variant="text" width="30%" height={20} sx={{ mb: 3 }} />
        <Divider sx={{ mb: 3 }} />
        <Skeleton variant="text" width="100%" height={20} sx={{ mb: 1 }} />
        <Skeleton variant="text" width="100%" height={20} sx={{ mb: 1 }} />
        <Skeleton variant="text" width="80%" height={20} />
      </Paper>
    </Fade>
  ));

  return (
    <Box
      sx={{
        p: { xs: 2, md: 4 },
        maxWidth: 1400,
        mx: "auto",
        minHeight: "100vh",
        bgcolor: "linear-gradient(135deg, #f5f7fa 0%, #e3f2fd 100%)",
        position: "relative",
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage:
            "radial-gradient(circle at 20% 80%, rgba(25, 118, 210, 0.05) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(66, 165, 245, 0.05) 0%, transparent 50%)",
          pointerEvents: "none",
        },
      }}
    >
      {/* Header */}
      <Stack
        direction="row"
        spacing={3}
        alignItems="center"
        mb={5}
        position="relative"
        zIndex={1}
      >
        <Avatar
          sx={{
            bgcolor: "primary.main",
            width: 64,
            height: 64,
            boxShadow: 3,
            animation: "pulse 2s infinite",
          }}
        >
          <DashboardIcon sx={{ fontSize: 36, color: "white" }} />
        </Avatar>
        <Box>
          <Typography
            variant="h3"
            fontWeight={900}
            sx={{
              color: "primary.main",
              textShadow: "1px 1px 2px rgba(0,0,0,0.1)",
              background: "linear-gradient(45deg, #1976d2, #42a5f5)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Company Policies
          </Typography>
          <Typography
            variant="subtitle1"
            color="text.secondary"
            sx={{ mt: 1, fontWeight: 500 }}
          >
            Please review the company policies carefully.
          </Typography>
        </Box>
      </Stack>

      <Typography
        variant="h5"
        fontWeight={800}
        mb={4}
        color="primary.main"
        position="relative"
        zIndex={1}
      >
        Policies List
      </Typography>

      {/* Loading */}
      {loading && (
        <Box
          sx={{ textAlign: "center", mt: 6, position: "relative", zIndex: 1 }}
        >
          <CircularProgress size={48} sx={{ color: "primary.main" }} />
          <Typography variant="body1" color="text.secondary" sx={{ mt: 2 }}>
            Loading policies...
          </Typography>
        </Box>
      )}

      {/* Empty */}
      {!loading && policies.length === 0 && (
        <Fade in={true} timeout={1000}>
          <Paper
            elevation={8}
            sx={{
              p: 6,
              textAlign: "center",
              color: "text.secondary",
              borderRadius: 5,
              background: "linear-gradient(135deg, #ffffff 0%, #fafafa 100%)",
              boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
              position: "relative",
              zIndex: 1,
            }}
          >
            <PolicyIcon sx={{ fontSize: 64, color: "primary.light", mb: 2 }} />
            <Typography variant="h6" fontWeight={600}>
              No policies available at the moment.
            </Typography>
            <Typography variant="body2" sx={{ mt: 1 }}>
              Check back later for updates.
            </Typography>
          </Paper>
        </Fade>
      )}

      {/* Policy List */}
      {!loading &&
        policies.map((policy, index) => (
          <Fade in={true} timeout={500 + index * 200} key={policy.id}>
            <Paper
              elevation={8}
              onClick={() => handlePolicyClick(policy)}
              sx={{
                p: 4,
                mb: 4,
                borderRadius: 5,
                background: "linear-gradient(135deg, #ffffff 0%, #f3f9ff 100%)",
                boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
                transition: "all 0.3s ease-in-out",
                "&:hover": {
                  transform: "translateY(-6px) scale(1.02)",
                  boxShadow: "0 12px 48px rgba(0,0,0,0.15)",
                  cursor: "pointer",
                },
                position: "relative",
                overflow: "hidden",
                zIndex: 1,
                "&::before": {
                  content: '""',
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 6,
                  background:
                    "linear-gradient(90deg, #1976d2, #42a5f5, #90caf9)",
                },
                "&::after": {
                  content: '""',
                  position: "absolute",
                  bottom: 0,
                  right: 0,
                  width: 100,
                  height: 100,
                  background:
                    "radial-gradient(circle, rgba(25, 118, 210, 0.1) 0%, transparent 70%)",
                  pointerEvents: "none",
                },
              }}
            >
              <Stack direction="row" spacing={2} alignItems="center" mb={2}>
                <Avatar sx={{ bgcolor: "primary.main", width: 48, height: 48 }}>
                  <DescriptionOutlinedIcon
                    sx={{ fontSize: 24, color: "white" }}
                  />
                </Avatar>
                <Typography
                  variant="h5"
                  fontWeight={800}
                  color="primary.main"
                  sx={{
                    background: "linear-gradient(45deg, #1976d2, #42a5f5)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  {policy.title}
                </Typography>
              </Stack>

              <Stack direction="row" spacing={1} alignItems="center" mb={3}>
                <EventNoteIcon sx={{ fontSize: 20, color: "primary.main" }} />
                <Typography
                  variant="body2"
                  color="text.secondary"
                  fontWeight={500}
                >
                  Published on: {formatDate(policy.publishedOn)}
                </Typography>
              </Stack>

              <Divider
                sx={{ borderColor: "primary.light", borderWidth: 2, mb: 3 }}
              />

              <Typography
                variant="body1"
                sx={{
                  whiteSpace: "pre-line",
                  lineHeight: 1.8,
                  fontWeight: 500,
                  color: "text.primary",
                  display: "-webkit-box",
                  WebkitLineClamp: 3,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                }}
              >
                {policy.content}
              </Typography>
            </Paper>
          </Fade>
        ))}

      {/* Skeleton for loading */}
      {loading && skeletonPolicies}

      {/* Policy Detail Dialog */}
      <Dialog
        open={dialogOpen}
        onClose={handleCloseDialog}
        maxWidth="md"
        fullWidth
        sx={{
          "& .MuiDialog-paper": {
            borderRadius: 5,
            background: "linear-gradient(135deg, #ffffff 0%, #f3f9ff 100%)",
            boxShadow: "0 12px 48px rgba(0,0,0,0.2)",
          },
        }}
      >
        {selectedPolicy && (
          <>
            <DialogTitle
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                pb: 1,
              }}
            >
              <Stack direction="row" spacing={2} alignItems="center">
                <Avatar sx={{ bgcolor: "primary.main", width: 48, height: 48 }}>
                  <DescriptionOutlinedIcon
                    sx={{ fontSize: 24, color: "white" }}
                  />
                </Avatar>
                <Typography
                  variant="h5"
                  fontWeight={800}
                  color="primary.main"
                  sx={{
                    background: "linear-gradient(45deg, #1976d2, #42a5f5)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  {selectedPolicy.title}
                </Typography>
              </Stack>
              <IconButton
                onClick={handleCloseDialog}
                sx={{ color: "primary.main" }}
              >
                <CloseIcon />
              </IconButton>
            </DialogTitle>
            <DialogContent sx={{ pt: 0 }}>
              <Stack direction="row" spacing={1} alignItems="center" mb={3}>
                <EventNoteIcon sx={{ fontSize: 20, color: "primary.main" }} />
                <Typography
                  variant="body2"
                  color="text.secondary"
                  fontWeight={500}
                >
                  Published on: {formatDate(selectedPolicy.publishedOn)}
                </Typography>
              </Stack>
              <Divider
                sx={{ borderColor: "primary.light", borderWidth: 2, mb: 3 }}
              />
              <Typography
                variant="body1"
                sx={{
                  whiteSpace: "pre-line",
                  lineHeight: 1.8,
                  fontWeight: 500,
                  color: "text.primary",
                }}
              >
                {selectedPolicy.content}
              </Typography>

              <Box mt={4}>
                <Divider sx={{ mb: 2 }} />

                {ackLoading ? (
                  <Stack spacing={1}>
                    <Skeleton width={160} height={28} />
                    <Skeleton width={120} height={36} />
                  </Stack>
                ) : ackStatus ? (
                  <Chip
                    label="Acknowledged"
                    color="success"
                    sx={{ fontWeight: 600 }}
                  />
                ) : (
                  <Button
                    variant="contained"
                    color="primary"
                    sx={{ minWidth: 160, borderRadius: 3 }}
                    disabled={ackLoading}
                    onClick={async () => {
                      try {
                        setAckLoading(true);

                        await acknowledgePolicy({
                          policyId: selectedPolicy.id
                        });

                        setAckStatus(true);
                      } catch (err) {
                        console.error("Failed to acknowledge policy", err);
                      } finally {
                        setAckLoading(false);
                      }
                    }}
                  >
                    Acknowledge
                  </Button>
                )}
              </Box>
            </DialogContent>
            <DialogActions sx={{ p: 3, pt: 0 }}>
              <Button
                onClick={handleCloseDialog}
                variant="contained"
                sx={{
                  fontWeight: 600,
                  borderRadius: 3,
                  backgroundColor: "primary.main",
                  "&:hover": { backgroundColor: "primary.dark" },
                }}
              >
                Close
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
};

export default EmployeePolicies;
