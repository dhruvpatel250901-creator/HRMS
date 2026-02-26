import React, { useMemo, useState, useEffect } from "react";
import {
  AppBar,
  Avatar,
  Box,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
  useMediaQuery,
  Collapse,
  Tooltip,
  Badge,
} from "@mui/material";

import NotificationMenu from "../components/notifications/NotificationMenu";
import { useNotifications } from "../hooks/useNotifications";
import MenuIcon from "@mui/icons-material/Menu";
import LogoutIcon from "@mui/icons-material/Logout";
import DashboardIcon from "@mui/icons-material/Dashboard";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";
import PersonIcon from "@mui/icons-material/Person";
import NotificationsIcon from "@mui/icons-material/Notifications";
import BusinessIcon from "@mui/icons-material/Business";

import { useLocation, useNavigate } from "react-router-dom";
import { authStorage } from "../utils/authStorage";

const drawerWidth = 280;

export default function AppShell({ title = "HRMS", menuItems = [], children }) {
  const isMobile = useMediaQuery("(max-width:900px)");
  const location = useLocation();
  const navigate = useNavigate();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenus, setOpenMenus] = useState({});

  const user = authStorage.getUser();

  useEffect(() => {
    if (isMobile) {
      setMobileOpen(false);
    }
  }, [location.pathname, isMobile]);

  const headerTitle = useMemo(() => {
    const flatItems = menuItems.flatMap((m) => (m.children ? m.children : [m]));
    const current = flatItems.find((x) => x.path === location.pathname);
    return current?.label || title;
  }, [menuItems, location.pathname, title]);

  const handleLogout = () => {
    authStorage.clear();
    navigate("/login", { replace: true });
  };

  const toggleMenu = (label) => {
    setOpenMenus((prev) => ({
      ...prev,
      [label]: !prev[label],
    }));
  };
  const [anchorEl, setAnchorEl] = useState(null);

  const {
    items: notifications,
    unreadCount,
    loading,
    loadNotifications,
    markNotificationRead,
  } = useNotifications(user?.employeeId);

  const handleOpenNotifications = async (e) => {
    setAnchorEl(e.currentTarget);
    await loadNotifications();
  };

  const handleCloseNotifications = () => setAnchorEl(null);

  const drawerContent = (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        background: "linear-gradient(180deg, #ffffff 0%, #ffffff 100%)",
        boxShadow: "inset 0 0 10px rgba(0,0,0,0.02)",
      }}
    >
      <Box
        sx={{
          p: 2,
          borderRadius: "0 0 20px 20px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
          display: "flex",
          alignItems: "center",
          gap: 2,
        }}
      >
        <Avatar
          sx={{
            bgcolor: "primary.main",
            width: 48,
            height: 48,
            boxShadow: "0 2px 8px rgba(25, 118, 210, 0.3)",
          }}
        >
          <BusinessIcon sx={{ fontSize: 24, color: "white" }} />
        </Avatar>
        <Box>
          <Typography variant="h6" fontWeight={800} color="primary.main">
            HRMS Portal
          </Typography>
          <Typography variant="body2" color="text.secondary" fontWeight={500}>
            {user?.fullName || user?.name || user?.userName || "Employee"}
          </Typography>
        </Box>
      </Box>

      <Divider sx={{ mx: 2, my: 1, borderColor: "rgba(0,0,0,0.05)" }} />

      <Box sx={{ flex: 1, overflowY: "auto", px: 1 }}>
        <List>
          {menuItems.map((item, index) => {
            const hasChildren = Array.isArray(item.children);
            const isOpen = openMenus[item.label];
            const active = location.pathname === item.path;
            const itemColor =
              item.color || "linear-gradient(45deg, #e3f2fd, #f3e5f5)";
            const hoverColor = item.hoverColor || "#f5f5f5";

            if (hasChildren) {
              return (
                <Box key={item.label}>
                  <ListItemButton
                    onClick={() => toggleMenu(item.label)}
                    sx={{
                      mx: 1,
                      my: 0.5,
                      borderRadius: 3,
                      transition: "all 0.3s ease-in-out",
                      background: isOpen ? itemColor : "transparent",
                      color: isOpen ? "primary.main" : "text.primary",
                      "&:hover": {
                        background: hoverColor,
                        color: "primary.main",
                        transform: "translateX(4px)",
                        boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                      },
                    }}
                  >
                    <ListItemIcon
                      sx={{
                        minWidth: 40,
                        color: isOpen ? "primary.main" : "text.secondary",
                      }}
                    >
                      {item.icon || <DashboardIcon />}
                    </ListItemIcon>
                    <ListItemText
                      primary={item.label}
                      primaryTypographyProps={{
                        fontWeight: 600,
                        fontSize: "0.95rem",
                      }}
                    />
                    {isOpen ? <ExpandLess /> : <ExpandMore />}
                  </ListItemButton>

                  <Collapse in={isOpen} timeout="auto" unmountOnExit>
                    <List component="div" disablePadding>
                      {item.children.map((child) => {
                        const childActive = location.pathname === child.path;

                        return (
                          <ListItemButton
                            key={child.path}
                            selected={childActive}
                            onClick={() => navigate(child.path)}
                            sx={{
                              pl: 6,
                              mx: 1,
                              my: 0.5,
                              borderRadius: 2,
                              transition: "all 0.2s ease-in-out",
                              "&.Mui-selected": {
                                background:
                                  "linear-gradient(45deg, #e3f2fd, #f3e5f5)",
                                color: "primary.main",
                                "&:hover": {
                                  background:
                                    "linear-gradient(45deg, #f3e5f5, #e3f2fd)",
                                },
                              },
                              "&:hover": {
                                backgroundColor: "action.hover",
                                transform: "translateX(2px)",
                              },
                            }}
                          >
                            <ListItemText
                              primary={child.label}
                              primaryTypographyProps={{
                                fontSize: "0.9rem",
                                fontWeight: 500,
                              }}
                            />
                          </ListItemButton>
                        );
                      })}
                    </List>
                  </Collapse>
                </Box>
              );
            }

            return (
              <ListItemButton
                key={item.path}
                selected={active}
                onClick={() => navigate(item.path)}
                sx={{
                  mx: 1,
                  my: 0.5,
                  borderRadius: 3,
                  transition: "all 0.3s ease-in-out",
                  background: active ? itemColor : "transparent",
                  color: active ? "primary.main" : "text.primary",
                  "&:hover": {
                    background: active ? itemColor : hoverColor,
                    color: "primary.main",
                    transform: "translateX(4px)",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                  },
                  "&.Mui-selected": {
                    background: itemColor,
                    color: "primary.main",
                    "&:hover": {
                      background: hoverColor,
                    },
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 40,
                    color: active ? "primary.main" : "text.secondary",
                  }}
                >
                  {item.icon || <DashboardIcon />}
                </ListItemIcon>
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    fontWeight: 600,
                    fontSize: "0.95rem",
                  }}
                />
                {item.badge && (
                  <Badge color="error" variant="dot" sx={{ ml: 1 }} />
                )}
              </ListItemButton>
            );
          })}
        </List>
      </Box>

      <Divider sx={{ mx: 2, borderColor: "rgba(0,0,0,0.05)" }} />

      {/* Footer */}
      <Box
        sx={{
          p: 2,
          background: "linear-gradient(135deg, #fafafa 0%, #f5f5f5 100%)",
          borderRadius: "20px 20px 0 0",
        }}
      >
        <Typography variant="caption" color="text.secondary" fontWeight={500}>
          © {new Date().getFullYear()} HRMS - Professional Portal
        </Typography>
      </Box>
    </Box>
  );

  return (
    <Box
      sx={{ display: "flex", minHeight: "100vh", backgroundColor: "#fafafa" }}
    >
      <Box component="nav" sx={{ width: { lg: drawerWidth }, flexShrink: 0 }}>
        {isMobile ? (
          <Drawer
            variant="temporary"
            open={mobileOpen}
            onClose={() => setMobileOpen(false)}
            ModalProps={{ keepMounted: true }}
            sx={{
              "& .MuiDrawer-paper": {
                width: drawerWidth,
                borderRadius: "0 20px 20px 0",
                boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
              },
            }}
          >
            {drawerContent}
          </Drawer>
        ) : (
          <Drawer
            variant="permanent"
            open
            sx={{
              "& .MuiDrawer-paper": {
                width: drawerWidth,
                boxSizing: "border-box",
                borderRight: "1px solid #f0f0f0",
                borderRadius: "0 20px 20px 0",
                boxShadow: "0 4px 16px rgba(0,0,0,0.05)",
              },
            }}
          >
            {drawerContent}
          </Drawer>
        )}
      </Box>

      <Box sx={{ flexGrow: 1, display: "flex", flexDirection: "column" }}>
        <AppBar
          position="static"
          elevation={0}
          sx={{
            bgcolor: "background.paper",
            color: "text.primary",
            borderBottom: "1px solid #f0f0f0",
            background: "linear-gradient(90deg, #ffffff 0%, #fafafa 100%)",
            boxShadow: "0 1px 4px rgba(0,0,0,0.02)",
          }}
        >
          <Toolbar sx={{ minHeight: 64, px: { xs: 2, md: 3 } }}>
            {isMobile && (
              <IconButton
                onClick={() => setMobileOpen(true)}
                sx={{
                  mr: 2,
                  color: "text.secondary",
                  "&:hover": {
                    backgroundColor: "action.hover",
                    transform: "scale(1.05)",
                  },
                  transition: "all 0.2s ease-in-out",
                }}
              >
                <MenuIcon />
              </IconButton>
            )}

            <Typography
              variant="h6"
              fontWeight={700}
              sx={{
                color: "text.primary",
                flexGrow: 1,
              }}
            >
              {headerTitle}
            </Typography>

            {/* Right Side Icons */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Tooltip title="Profile">
                <IconButton
                  onClick={() => navigate("/employee/profile")}
                  sx={{
                    color: "text.secondary",
                    "&:hover": {
                      backgroundColor: "action.hover",
                      transform: "scale(1.05)",
                    },
                    transition: "all 0.2s ease-in-out",
                  }}
                >
                  <PersonIcon />
                </IconButton>
              </Tooltip>

              <Tooltip title="Notifications">
                <IconButton
                  onClick={handleOpenNotifications}
                  sx={{
                    color: "text.secondary",
                    "&:hover": {
                      backgroundColor: "action.hover",
                      transform: "scale(1.05)",
                    },
                    transition: "all 0.2s ease-in-out",
                  }}
                >
                  <Badge color="error" badgeContent={unreadCount}>
                    <NotificationsIcon />
                  </Badge>
                </IconButton>
              </Tooltip>

              <NotificationMenu
                open={Boolean(anchorEl)}
                anchorEl={anchorEl}
                onClose={handleCloseNotifications}
                items={notifications}
                loading={loading}
                onRead={markNotificationRead}
              />

              <Tooltip title="Logout">
                <IconButton
                  onClick={handleLogout}
                  sx={{
                    color: "text.secondary",
                    "&:hover": {
                      backgroundColor: "error.light",
                      color: "error.main",
                      transform: "scale(1.05)",
                    },
                    transition: "all 0.2s ease-in-out",
                  }}
                >
                  <LogoutIcon />
                </IconButton>
              </Tooltip>
            </Box>
          </Toolbar>
        </AppBar>

        <Box
          sx={{
            flexGrow: 1,
            p: { xs: 2, md: 3 },
            background: "linear-gradient(135deg, #fafafa 0%, #f5f5f5 100%)",
            minHeight: "calc(100vh - 64px)",
          }}
        >
          {children}
        </Box>
      </Box>
    </Box>
  );
}
