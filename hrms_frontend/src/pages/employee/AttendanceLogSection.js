import {
  Box,
  Typography,
  Paper,
  Stack,
  Chip,
  Skeleton,
  Avatar,
  useTheme,
  alpha,
  Grow,
  Fade,
  IconButton,
} from "@mui/material";
import {
  Login as LoginIcon,
  Logout as LogoutIcon,
  AccessTime as AccessTimeIcon,
  EventAvailable as EventAvailableIcon,
  History as HistoryIcon,
  MoreHoriz as MoreIcon,
  LocationOn as LocationIcon,
  Devices as DevicesIcon,
  Timer as TimerIcon,
} from "@mui/icons-material";

const formatTime = (utc) => {
  if (!utc) return "-";
  return new Date(utc + "Z").toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
};

const getTimeOfDay = (utc) => {
  if (!utc) return "Night";
  const hour = new Date(utc + "Z").getHours();
  if (hour < 12) return "Morning";
  if (hour < 17) return "Afternoon";
  return "Evening";
};

export default function AttendanceLogSection({ logs, loading }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  const getDelay = (index) => `${index * 150}ms`;

  return (
    <Box
      sx={{
        position: "relative",
        borderRadius: 6,
        overflow: "hidden",
        background: isDark
          ? "linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)"
          : "linear-gradient(135deg, #fdfbfb 0%, #ebedee 100%)",
        p: 0.5, 
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          top: -100,
          right: -100,
          width: 300,
          height: 300,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${alpha(theme.palette.primary.main, 0.3)} 0%, transparent 70%)`,
          filter: "blur(40px)",
          animation: "pulse 8s infinite alternate",
          zIndex: 0,
        }}
      />
      <Box
        sx={{
          position: "absolute",
          bottom: -50,
          left: -50,
          width: 250,
          height: 250,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${alpha(theme.palette.secondary.main, 0.2)} 0%, transparent 70%)`,
          filter: "blur(40px)",
          animation: "pulse 10s infinite alternate-reverse",
          zIndex: 0,
        }}
      />

      <Paper
        elevation={0}
        sx={{
          position: "relative",
          zIndex: 1,
          borderRadius: 5,
          backdropFilter: "blur(20px)",
          background: isDark
            ? alpha(theme.palette.grey[900], 0.6)
            : alpha(theme.palette.background.paper, 0.7),
          border: `1px solid ${isDark ? alpha("#fff", 0.1) : alpha("#fff", 0.5)}`,
          overflow: "hidden",
        }}
      >

        <Box
          sx={{
            p: 3,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
            background: isDark
              ? alpha(theme.palette.background.default, 0.4)
              : alpha(theme.palette.background.paper, 0.5),
          }}
        >
          <Stack direction="row" spacing={2} alignItems="center">
            <Box
              sx={{
                p: 1.5,
                borderRadius: "16px",
                background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
                color: "white",
                boxShadow: `0 8px 20px ${alpha(theme.palette.primary.main, 0.4)}`,
              }}
            >
              <HistoryIcon />
            </Box>
            <Box>
              <Typography variant="h6" fontWeight={800} letterSpacing={-0.5}>
                Daily Pulse
              </Typography>
              <Stack direction="row" spacing={1} alignItems="center">
                <Box
                  sx={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    bgcolor: theme.palette.success.main,
                    boxShadow: `0 0 8px ${theme.palette.success.main}`,
                  }}
                />
                <Typography
                  variant="caption"
                  color="text.secondary"
                  fontWeight={600}
                >
                  LIVE TRACKING
                </Typography>
              </Stack>
            </Box>
          </Stack>
          <IconButton size="small">
            <MoreIcon />
          </IconButton>
        </Box>

        <Box sx={{ p: 3, position: "relative", minHeight: 300 }}>
          {loading && (
            <Stack spacing={2}>
              {[1, 2, 3].map((i) => (
                <Skeleton
                  key={i}
                  height={120}
                  variant="rectangular"
                  sx={{ borderRadius: 4, opacity: 0.5 }}
                />
              ))}
            </Stack>
          )}

          {!loading && logs.length === 0 && (
            <Fade in={true} timeout={1000}>
              <Box
                sx={{
                  height: "100%",
                  minHeight: 260,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                  py: 4,
                }}
              >
                <Box
                  sx={{
                    width: 100,
                    height: 100,
                    mb: 3,
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: `2px dashed ${theme.palette.divider}`,
                  }}
                >
                  <AccessTimeIcon
                    sx={{ fontSize: 40, color: "text.disabled" }}
                  />
                </Box>
                <Typography variant="h6" fontWeight={700} gutterBottom>
                  No Activity Found
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ maxWidth: 280 }}
                >
                  Your timeline is clean. Punch in to start tracking your
                  productivity.
                </Typography>
              </Box>
            </Fade>
          )}

          {!loading && logs.length > 0 && (
            <Stack spacing={2.5}>
              {logs.map((log, index) => {
                const isIn = log.punchType === "In";
                const color = isIn
                  ? theme.palette.success.main
                  : theme.palette.error.main;
                const gradient = `linear-gradient(135deg, ${alpha(color, 0.05)} 0%, transparent 100%)`;

                return (
                  <Grow
                    in={true}
                    key={log.id}
                    style={{
                      transformOrigin: "center left",
                      delay: getDelay(index),
                    }}
                    timeout={800}
                  >
                    <Paper
                      elevation={0}
                      sx={{
                        p: 2.5,
                        borderRadius: 4,
                        position: "relative",
                        overflow: "hidden",
                        border: `1px solid ${alpha(color, 0.1)}`,
                        background: gradient,
                        transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                        cursor: "pointer",
                        "&:hover": {
                          transform: "translateY(-4px) scale(1.01)",
                          boxShadow: `0 12px 24px -8px ${alpha(color, 0.3)}`,
                          borderColor: alpha(color, 0.3),
                          "& .time-display": {
                            color: color,
                          },
                        },
                      }}
                    >
                      <Box
                        sx={{
                          position: "absolute",
                          top: 0,
                          left: 0,
                          width: "100%",
                          height: 4,
                          background: color,
                          opacity: 0.8,
                        }}
                      />

                      <Stack direction="row" spacing={2} alignItems="center">
                        <Avatar
                          sx={{
                            width: 56,
                            height: 56,
                            bgcolor: alpha(color, 0.1),
                            color: color,
                            border: `1px solid ${alpha(color, 0.2)}`,
                            transition: "transform 0.3s",
                            "&:hover": {
                              transform: "rotate(-10deg) scale(1.1)",
                            },
                          }}
                        >
                          {isIn ? (
                            <LoginIcon fontSize="large" />
                          ) : (
                            <LogoutIcon fontSize="large" />
                          )}
                        </Avatar>

                        <Box sx={{ flexGrow: 1 }}>
                          <Stack
                            direction="row"
                            justifyContent="space-between"
                            alignItems="flex-start"
                          >
                            <Box>
                              <Typography
                                variant="caption"
                                sx={{
                                  color: "text.secondary",
                                  textTransform: "uppercase",
                                  letterSpacing: 1.5,
                                  fontWeight: 700,
                                  fontSize: "0.7rem",
                                }}
                              >
                                {getTimeOfDay(log.punchTime)} Shift •{" "}
                                {isIn ? "Punch In" : "Punch Out"}
                              </Typography>
                              <Typography
                                variant="h4"
                                className="time-display"
                                sx={{
                                  fontWeight: 800,
                                  fontSize: "1.8rem",
                                  lineHeight: 1.1,
                                  fontFamily: "monospace",
                                  letterSpacing: -1,
                                  transition: "color 0.3s",
                                }}
                              >
                                {formatTime(log.punchTime)}
                              </Typography>
                            </Box>

                            <Chip
                              icon={
                                isIn ? <EventAvailableIcon /> : <TimerIcon />
                              }
                              label={isIn ? "ARRIVED" : "LEFT"}
                              size="small"
                              sx={{
                                height: 28,
                                borderRadius: "12px",
                                fontWeight: 700,
                                fontSize: "0.7rem",
                                bgcolor: alpha(color, 0.1),
                                color: color,
                                border: `1px solid ${alpha(color, 0.2)}`,
                                letterSpacing: 1,
                              }}
                            />
                          </Stack>

                          <Stack direction="row" spacing={2} sx={{ mt: 1.5 }}>
                            <Stack
                              direction="row"
                              alignItems="center"
                              spacing={0.5}
                            >
                              <LocationIcon
                                sx={{ fontSize: 14, color: "text.disabled" }}
                              />
                              <Typography
                                variant="caption"
                                color="text.secondary"
                                fontWeight={500}
                              >
                                HQ - Floor 3
                              </Typography>
                            </Stack>
                            <Stack
                              direction="row"
                              alignItems="center"
                              spacing={0.5}
                            >
                              <DevicesIcon
                                sx={{ fontSize: 14, color: "text.disabled" }}
                              />
                              <Typography
                                variant="caption"
                                color="text.secondary"
                                fontWeight={500}
                              >
                                Biometric
                              </Typography>
                            </Stack>
                          </Stack>
                        </Box>
                      </Stack>
                    </Paper>
                  </Grow>
                );
              })}
            </Stack>
          )}
        </Box>
      </Paper>

      <style>
        {`
          @keyframes pulse {
            0% { transform: scale(1); opacity: 0.5; }
            100% { transform: scale(1.1); opacity: 0.8; }
          }
        `}
      </style>
    </Box>
  );
}
