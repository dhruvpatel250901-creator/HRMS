import React, { useState } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  Avatar,
  InputAdornment,
  Fade,
  CircularProgress,
  Alert,
  Link,
  Checkbox,
  FormControlLabel,
} from "@mui/material";
import {
  Email as EmailIcon,
  Lock as LockIcon,
  Login as LoginIcon,
  Business as BusinessIcon,
  Visibility,
  VisibilityOff,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { loginApi } from "../../api/authApi";
import { authStorage } from "../../utils/authStorage";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  // 🔁 ROLE → DASHBOARD REDIRECT
  const redirectByRole = (role) => {
    switch (role) {
      case "Admin":
        return "/admin/dashboard";
      case "HR":
        return "/hr/dashboard";
      case "Employee":
        return "/employee/dashboard";
      default:
        return "/unauthorized";
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await loginApi({ email, password });

      /**
       * Expected API response:
       * {
       *   token: "...",
       *   roles: ["Admin"],
       *   userId: "...",
       *   userName: "...",
       *   email: "..."
       * }
       */

      if (!data?.token || !data?.roles?.length) {
        throw new Error("Invalid login response");
      }

      const role = data.roles[0]; // 👈 SINGLE ROLE SYSTEM

      // ✅ SAVE AUTH DATA
      // ✅ SAVE FULL LOGIN RESPONSE (INCLUDING employeeId)
      localStorage.setItem(
        "hrms_user",
        JSON.stringify({
          userId: data.userId,
          userName: data.userName,
          email: data.email,
          role,
          employeeId: data.employeeId, // 🔥 THIS IS THE KEY
        }),
      );

      localStorage.setItem("hrms_token", data.token);

      // ✅ REDIRECT BASED ON ROLE
      navigate(redirectByRole(role), { replace: true });
    } catch (err) {
      console.error("Login error:", err);
      setError("Invalid email or password");
      authStorage.clear();
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background:
          "linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)",
        position: "relative",
        overflow: "hidden",
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: `
            radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.4) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 40% 40%, rgba(255, 119, 198, 0.2) 0%, transparent 50%)
          `,
          animation: "float 20s ease-in-out infinite",
          pointerEvents: "none",
        },
        "@keyframes float": {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "33%": { transform: "translateY(-10px) rotate(1deg)" },
          "66%": { transform: "translateY(10px) rotate(-1deg)" },
        },
      }}
    >
      {/* Floating Elements */}
      <Box
        sx={{
          position: "absolute",
          top: "10%",
          left: "10%",
          width: 100,
          height: 100,
          borderRadius: "50%",
          background: "rgba(255, 255, 255, 0.1)",
          animation: "floatReverse 15s ease-in-out infinite",
        }}
      />
      <Box
        sx={{
          position: "absolute",
          bottom: "15%",
          right: "15%",
          width: 150,
          height: 150,
          borderRadius: "50%",
          background: "rgba(255, 255, 255, 0.05)",
          animation: "float 25s ease-in-out infinite reverse",
        }}
      />

      <Fade in={true} timeout={1200}>
        <Paper
          elevation={24}
          sx={{
            p: { xs: 3, sm: 4 },
            width: { xs: "95%", sm: 420 },
            maxWidth: 420,
            borderRadius: 5,
            background: "rgba(255, 255, 255, 0.98)",
            backdropFilter: "blur(20px)",
            boxShadow:
              "0 25px 50px rgba(0,0,0,0.15), 0 0 0 1px rgba(255,255,255,0.2)",
            position: "relative",
            zIndex: 1,
            border: "1px solid rgba(255,255,255,0.3)",
          }}
        >
          {/* Header */}
          <Box sx={{ textAlign: "center", mb: 4 }}>
            <Avatar
              sx={{
                width: 90,
                height: 90,
                bgcolor: "primary.main",
                mx: "auto",
                mb: 3,
                boxShadow: "0 10px 20px rgba(25, 118, 210, 0.4)",
                animation: "pulse 3s ease-in-out infinite",
                "@keyframes pulse": {
                  "0%, 100%": {
                    transform: "scale(1)",
                    boxShadow: "0 10px 20px rgba(25, 118, 210, 0.4)",
                  },
                  "50%": {
                    transform: "scale(1.05)",
                    boxShadow: "0 15px 30px rgba(25, 118, 210, 0.6)",
                  },
                },
              }}
            >
              <BusinessIcon sx={{ fontSize: 45, color: "white" }} />
            </Avatar>
            <Typography
              variant="h4"
              fontWeight={900}
              sx={{
                color: "primary.main",
                mb: 1,
                background: "linear-gradient(45deg, #1976d2, #42a5f5, #90caf9)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                textShadow: "0 2px 4px rgba(0,0,0,0.1)",
              }}
            >
              Welcome Back
            </Typography>
            <Typography variant="body1" color="text.secondary" fontWeight={500}>
              Sign in to your HRMS account
            </Typography>
          </Box>

          {/* Error Alert */}
          {error && (
            <Fade in={true} timeout={500}>
              <Alert
                severity="error"
                sx={{ mb: 3, borderRadius: 3, fontWeight: 500 }}
              >
                {error}
              </Alert>
            </Fade>
          )}

          {/* Form */}
          <Box component="form" onSubmit={handleSubmit} sx={{ width: "100%" }}>
            <TextField
              label="Email Address"
              type="email"
              fullWidth
              margin="normal"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <EmailIcon color="primary" />
                  </InputAdornment>
                ),
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 3,
                  transition: "all 0.3s ease-in-out",
                  "&:hover fieldset": {
                    borderColor: "primary.main",
                    borderWidth: 2,
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "primary.main",
                    borderWidth: 2,
                    boxShadow: "0 0 0 3px rgba(25, 118, 210, 0.1)",
                  },
                },
                "& .MuiInputLabel-root": {
                  "&.Mui-focused": {
                    color: "primary.main",
                    fontWeight: 600,
                  },
                },
              }}
            />

            <TextField
              label="Password"
              type={showPassword ? "text" : "password"}
              fullWidth
              margin="normal"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LockIcon color="primary" />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <Button
                      onClick={() => setShowPassword(!showPassword)}
                      sx={{ minWidth: "auto", p: 0.5, color: "text.secondary" }}
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </Button>
                  </InputAdornment>
                ),
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 3,
                  transition: "all 0.3s ease-in-out",
                  "&:hover fieldset": {
                    borderColor: "primary.main",
                    borderWidth: 2,
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "primary.main",
                    borderWidth: 2,
                    boxShadow: "0 0 0 3px rgba(25, 118, 210, 0.1)",
                  },
                },
                "& .MuiInputLabel-root": {
                  "&.Mui-focused": {
                    color: "primary.main",
                    fontWeight: 600,
                  },
                },
              }}
            />

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mt: 2,
                mb: 3,
              }}
            >
              <FormControlLabel
                control={
                  <Checkbox
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    color="primary"
                  />
                }
                label={
                  <Typography variant="body2" color="text.secondary">
                    Remember me
                  </Typography>
                }
              />
              <Link
                href="#"
                variant="body2"
                color="primary.main"
                sx={{ fontWeight: 600 }}
              >
                Forgot password?
              </Link>
            </Box>

            <Button
              type="submit"
              fullWidth
              variant="contained"
              disabled={loading}
              startIcon={
                loading ? (
                  <CircularProgress size={20} color="inherit" />
                ) : (
                  <LoginIcon />
                )
              }
              sx={{
                mt: 2,
                py: 1.5,
                borderRadius: 3,
                fontWeight: 700,
                fontSize: "1rem",
                background: "linear-gradient(45deg, #1976d2, #42a5f5)",
                boxShadow: "0 4px 15px rgba(25, 118, 210, 0.3)",
                "&:hover": {
                  background: "linear-gradient(45deg, #1565c0, #1976d2)",
                  transform: "translateY(-3px)",
                  boxShadow: "0 8px 25px rgba(25, 118, 210, 0.4)",
                },
                "&:disabled": {
                  background: "grey.400",
                  color: "grey.600",
                  transform: "none",
                  boxShadow: "none",
                },
                transition: "all 0.3s ease-in-out",
              }}
            >
              {loading ? "Signing In..." : "Sign In"}
            </Button>
          </Box>

          {/* Footer */}
          <Box sx={{ textAlign: "center", mt: 4 }}>
            <Typography variant="body2" color="text.secondary" fontWeight={500}>
              © {new Date().getFullYear()} HRMS Portal. All rights reserved.
            </Typography>
            <Typography variant="caption" color="text.secondary" sx={{ mt: 1 }}>
              Secure login powered by advanced encryption
            </Typography>
          </Box>
        </Paper>
      </Fade>
    </Box>
  );
}
