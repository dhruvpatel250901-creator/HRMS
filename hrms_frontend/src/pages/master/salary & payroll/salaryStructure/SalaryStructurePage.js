import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  IconButton,
  Stack,
  Chip,
  Tooltip,
  Paper,
  Skeleton,
  Snackbar,
  Alert as MuiAlert,
  useTheme,
  useMediaQuery,
  Fade,
  Card,
  CardContent,
  alpha,
  Grid,
} from "@mui/material";

import VisibilityIcon from "@mui/icons-material/Visibility";
import HistoryIcon from "@mui/icons-material/History";
import AddIcon from "@mui/icons-material/Add";
import RefreshIcon from "@mui/icons-material/Refresh";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import PersonIcon from "@mui/icons-material/Person";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

import { getEmployees } from "../../../../api/employeeApi";
import ViewSalaryStructureModal from "./ViewSalaryStructureModal";
import SalaryHistoryModal from "./SalaryHistoryModal";
import AddSalaryStructureModal from "./AddSalaryStructureModal";

const SalaryStructurePage = () => {
  const theme = useTheme();
  //eslint-disable-next-line
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);

  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [openView, setOpenView] = useState(false);
  const [openHistory, setOpenHistory] = useState(false);
  const [openAdd, setOpenAdd] = useState(false);

  const [snack, setSnack] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const showSnack = (message, severity = "success") => {
    setSnack({ open: true, message, severity });
  };

  const closeSnack = () => setSnack((p) => ({ ...p, open: false }));

  const loadEmployees = async () => {
    setLoading(true);
    try {
      const res = await getEmployees();
      setEmployees(
        (Array.isArray(res.data) ? res.data : []).map((e) => ({
          id: e.id,
          fullName: e.fullName,
        })),
      );
    } catch {
      showSnack("Failed to load employees", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEmployees();
    // eslint-disable-next-line
  }, []);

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
              height={100}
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
              <AccountBalanceWalletIcon sx={{ fontSize: 40 }} />
            </Box>

            <Box flex={1}>
              <Typography
                variant="h3"
                fontWeight={800}
                fontSize={{ xs: "1.8rem", md: "2.5rem" }}
              >
                Salary Structures
              </Typography>
              <Typography variant="body1" sx={{ opacity: 0.9, mt: 0.5 }}>
                Manage employee salary structures and history.
              </Typography>
              <Chip
                icon={<PersonIcon sx={{ color: "white !important" }} />}
                label={`${employees.length} Employees`}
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
              direction={{ xs: "column", sm: "row" }}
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
            </Stack>
          </Stack>
        </Paper>
      </Fade>

      <Box maxWidth="lg" mx="auto">
        {employees.length === 0 && !loading ? (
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
                <AccountBalanceWalletIcon
                  sx={{ fontSize: 50, color: "primary.main" }}
                />
              </Box>
              <Typography variant="h5" fontWeight={700} gutterBottom>
                No Employees Found
              </Typography>
              <Typography
                variant="body1"
                color="text.secondary"
                sx={{ mb: 4, maxWidth: 400, mx: "auto" }}
              >
                Add employees to manage their salary structures.
              </Typography>
            </Paper>
          </Fade>
        ) : (
          <Grid container spacing={2}>
            {employees.map((emp, index) => (
              <Grid item xs={12} key={emp.id}>
                <Fade in={true} timeout={300 + index * 50}>
                  <Card
                    elevation={0}
                    sx={{
                      borderRadius: 3,
                      border: `1px solid ${theme.palette.divider}`,
                      transition: "all 0.3s ease",
                      "&:hover": {
                        transform: "translateY(-2px)",
                        boxShadow: theme.shadows[3],
                        borderColor: theme.palette.primary.light,
                      },
                    }}
                  >
                    <CardContent sx={{ p: { xs: 2, md: 3 } }}>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          width: "100%",
                        }}
                      >
                        <Stack
                          direction="row"
                          spacing={2}
                          alignItems="center"
                          sx={{ width: 260 }}
                        >
                          <Box
                            sx={{
                              width: 48,
                              height: 48,
                              borderRadius: 2,
                              bgcolor: alpha(theme.palette.primary.main, 0.1),
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              color: "primary.main",
                            }}
                          >
                            <PersonIcon />
                          </Box>
                          <Box>
                            <Typography variant="h6" fontWeight={700}>
                              {emp.fullName}
                            </Typography>
                            <Chip
                              icon={<CheckCircleIcon />}
                              label="Active"
                              size="small"
                              color="success"
                              variant="outlined"
                              sx={{ mt: 0.5, fontWeight: 600 }}
                            />
                          </Box>
                        </Stack>

                        <Stack
                          direction="row"
                          spacing={1.5}
                          alignItems="center"
                          justifyContent="flex-end"
                          sx={{ width: 180 }}
                        >
                          <Tooltip title="View Active Salary">
                            <IconButton
                              onClick={() => {
                                setSelectedEmployee(emp);
                                setOpenView(true);
                              }}
                              sx={{
                                bgcolor: alpha(
                                  theme.palette.primary.main,
                                  0.05,
                                ),
                                color: "primary.main",
                                "&:hover": {
                                  bgcolor: alpha(
                                    theme.palette.primary.main,
                                    0.15,
                                  ),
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

                          <Tooltip title="View Salary History">
                            <IconButton
                              onClick={() => {
                                setSelectedEmployee(emp);
                                setOpenHistory(true);
                              }}
                              sx={{
                                bgcolor: alpha(theme.palette.info.main, 0.05),
                                color: "info.main",
                                "&:hover": {
                                  bgcolor: alpha(theme.palette.info.main, 0.15),
                                  transform: "scale(1.1)",
                                },
                                transition: "all 0.2s ease",
                                borderRadius: 2,
                                p: 1.5,
                              }}
                            >
                              <HistoryIcon />
                            </IconButton>
                          </Tooltip>

                          <Tooltip title="Add Salary Structure">
                            <IconButton
                              onClick={() => {
                                setSelectedEmployee(emp);
                                setOpenAdd(true);
                              }}
                              sx={{
                                bgcolor: alpha(
                                  theme.palette.primary.main,
                                  0.05,
                                ),
                                color: "primary.main",
                                "&:hover": {
                                  bgcolor: alpha(
                                    theme.palette.primary.main,
                                    0.15,
                                  ),
                                  transform: "scale(1.1)",
                                },
                                transition: "all 0.2s ease",
                                borderRadius: 2,
                                p: 1.5,
                              }}
                            >
                              <AddIcon />
                            </IconButton>
                          </Tooltip>
                        </Stack>
                      </Box>
                    </CardContent>
                  </Card>
                </Fade>
              </Grid>
            ))}
          </Grid>
        )}
      </Box>

      <ViewSalaryStructureModal
        open={openView}
        employee={selectedEmployee}
        onClose={() => setOpenView(false)}
      />

      <SalaryHistoryModal
        open={openHistory}
        employee={selectedEmployee}
        onClose={() => setOpenHistory(false)}
      />

      <AddSalaryStructureModal
        open={openAdd}
        employee={selectedEmployee}
        onClose={() => {
          setOpenAdd(false);
          loadEmployees();
        }}
        onSuccess={(msg, sev) => showSnack(msg, sev)}
      />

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
};

export default SalaryStructurePage;
