import React, { useEffect, useState } from "react";
import {
  Avatar,
  Box,
  Card,
  CardContent,
  Typography,
  Divider,
  CircularProgress,
  Snackbar,
  Alert,
  Fade,
  Chip,
  Stack,
  Container,
} from "@mui/material";
import {
  Person as PersonIcon,
  Email as EmailIcon,
  GitHub as GitHubIcon,
  LinkedIn as LinkedInIcon,
  Business as BusinessIcon,
  CalendarToday as CalendarIcon,
  Verified as VerifiedIcon,
  AccountCircle as AccountCircleIcon,
} from "@mui/icons-material";
import EditableField from "./EditableField";
import { getMyProfile, updateMyProfile } from "../../api/profileApi";

const ProfilePage = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const getInitials = (name) => {
    if (!name) return "E";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  useEffect(() => {
    const loadProfile = async () => {
      try {
        setLoading(true);
        const data = await getMyProfile();
        setProfile(data);
      } catch {
        setError("Failed to load profile");
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  const saveField = async (field, value) => {
    const updatedProfile = { ...profile, [field]: value };
    setProfile(updatedProfile);

    try {
      await updateMyProfile(updatedProfile);
      setSuccess(true);
    } catch {
      setError("Failed to update profile");
    }
  };

  if (loading) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: "linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)",
        }}
      >
        <Box sx={{ textAlign: "center" }}>
          <CircularProgress size={60} sx={{ color: "primary.main", mb: 2 }} />
          <Typography
            variant="h6"
            sx={{ color: "text.secondary", fontWeight: 500 }}
          >
            Loading your profile...
          </Typography>
        </Box>
      </Box>
    );
  }

  if (!profile) return null;

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)",
        py: { xs: 2, md: 4 },
        position: "relative",
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage:
            "radial-gradient(circle at 20% 80%, rgba(0, 123, 255, 0.03) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(108, 117, 125, 0.03) 0%, transparent 50%)",
          pointerEvents: "none",
          zIndex: -1,
        },
      }}
    >
      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
        {/* Top Card: Profile Header */}
        <Fade in={true} timeout={800}>
          <Card
            elevation={16}
            sx={{
              mb: { xs: 3, md: 4 },
              borderRadius: { xs: 4, md: 3 },
              background: "linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)",
              boxShadow: "0 16px 40px rgba(0,0,0,0.1)",
              border: "1px solid rgba(0,0,0,0.05)",
              "&::before": {
                content: '""',
                position: "absolute",
                top: 0,
                left: 25,
                right: 25,
                height: 20,
                background: "linear-gradient(90deg, #007bff, #28a745, #6c757d)",
                borderRadius: "6px 6px 0 0",
              },
            }}
          >
            <CardContent sx={{ p: { xs: 3, md: 5 } }}>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  alignItems: { xs: "center", sm: "flex-start" },
                  gap: { xs: 3, md: 4 },
                  textAlign: { xs: "center", sm: "left" },
                }}
              >
                <Avatar
                  sx={{
                    width: { xs: 100, md: 120 },
                    height: { xs: 100, md: 120 },
                    bgcolor: "primary.main",
                    boxShadow: "0 10px 20px rgba(0, 123, 255, 0.3)",
                    fontSize: { xs: 40, md: 50 },
                    border: "4px solid white",
                  }}
                >
                  {getInitials(`${profile.firstName} ${profile.lastName}`)}
                </Avatar>

                <Box sx={{ flex: 1 }}>
                  <Stack
                    direction={{ xs: "column", sm: "row" }}
                    alignItems={{ xs: "center", sm: "flex-start" }}
                    spacing={2}
                    sx={{ mb: 1 }}
                  >
                    <Typography
                      variant="h3"
                      fontWeight={900}
                      sx={{
                        color: "text.primary",
                        background: "linear-gradient(45deg, #007bff, #28a745)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        fontSize: { xs: "2rem", md: "2.5rem" },
                      }}
                    >
                      {profile.firstName} {profile.lastName}
                    </Typography>
                    <VerifiedIcon
                      sx={{
                        color: "success.main",
                        fontSize: { xs: 24, md: 28 },
                      }}
                    />
                  </Stack>
                  <Typography
                    variant="h6"
                    color="text.secondary"
                    fontWeight={500}
                    sx={{ mb: 2 }}
                  >
                    Employee Profile
                  </Typography>
                  <Stack
                    direction="row"
                    spacing={2}
                    flexWrap="wrap"
                    justifyContent={{ xs: "center", sm: "flex-start" }}
                  >
                    <Chip
                      icon={<BusinessIcon />}
                      label="Active Employee"
                      color="primary"
                      variant="outlined"
                      sx={{ fontWeight: 600 }}
                    />
                    <Chip
                      icon={<CalendarIcon />}
                      label={`Joined ${new Date().getFullYear()}`}
                      color="secondary"
                      variant="outlined"
                      sx={{ fontWeight: 600 }}
                    />
                  </Stack>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Fade>

        <Fade in={true} timeout={1000}>
          <Card
            elevation={12}
            sx={{
              borderRadius: { xs: 4, md: 6 },
              background: "linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)",
              boxShadow: "0 12px 32px rgba(0,0,0,0.08)",
              border: "1px solid rgba(0,0,0,0.05)",
              transition: "transform 0.3s ease-in-out",
              "&:hover": { transform: "translateY(-4px)" },
            }}
          >
            <CardContent sx={{ p: { xs: 3, md: 4 } }}>
              <Box
                sx={{ display: "flex", alignItems: "center", gap: 2, mb: 3 }}
              >
                <AccountCircleIcon
                  sx={{ fontSize: { xs: 32, md: 40 }, color: "primary.main" }}
                />
                <Typography
                  variant="h5"
                  fontWeight={800}
                  color="primary.main"
                  sx={{ fontSize: { xs: "1.5rem", md: "1.75rem" } }}
                >
                  Account Details
                </Typography>
              </Box>

              <Typography
                variant="body1"
                color="text.secondary"
                sx={{ mb: 4, fontWeight: 500 }}
              >
                Manage your personal information and professional links below.
              </Typography>

              <Divider
                sx={{ borderColor: "primary.light", borderWidth: 3, mb: 4 }}
              />

              <Stack spacing={3}>
                <EditableField
                  label="Email Address"
                  value={profile.email}
                  disabled
                  icon={<EmailIcon />}
                />
                <EditableField
                  label="First Name"
                  value={profile.firstName}
                  onSave={(v) => saveField("firstName", v)}
                  icon={<PersonIcon />}
                />
                <EditableField
                  label="GitHub Profile"
                  value={profile.gitHubLink}
                  onSave={(v) => saveField("gitHubLink", v)}
                  icon={<GitHubIcon />}
                  placeholder="https://github.com/username"
                />
                <EditableField
                  label="LinkedIn Profile"
                  value={profile.linkedInLink}
                  onSave={(v) => saveField("linkedInLink", v)}
                  icon={<LinkedInIcon />}
                  placeholder="https://linkedin.com/in/username"
                />
              </Stack>
            </CardContent>
          </Card>
        </Fade>

        <Snackbar
          open={success}
          autoHideDuration={4000}
          onClose={() => setSuccess(false)}
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        >
          <Alert
            severity="success"
            sx={{
              borderRadius: 4,
              fontWeight: 600,
              boxShadow: "0 6px 16px rgba(40, 167, 69, 0.3)",
              "& .MuiAlert-icon": { fontSize: 24 },
            }}
          >
            Profile updated successfully!
          </Alert>
        </Snackbar>

        <Snackbar
          open={!!error}
          autoHideDuration={5000}
          onClose={() => setError("")}
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        >
          <Alert
            severity="error"
            sx={{
              borderRadius: 4,
              fontWeight: 600,
              boxShadow: "0 6px 16px rgba(220, 53, 69, 0.3)",
              "& .MuiAlert-icon": { fontSize: 24 },
            }}
          >
            {error}
          </Alert>
        </Snackbar>
      </Container>
    </Box>
  );
};

export default ProfilePage;
