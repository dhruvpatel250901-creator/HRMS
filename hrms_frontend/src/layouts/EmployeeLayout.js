import { Outlet } from "react-router-dom";
import AppShell from "./AppShell";

import DashboardIcon from "@mui/icons-material/Dashboard";
import HowToRegIcon from "@mui/icons-material/HowToReg";
import BeachAccessIcon from "@mui/icons-material/BeachAccess";
import DescriptionIcon from "@mui/icons-material/Description";
import PolicyIcon from "@mui/icons-material/Policy";
import MoreTimeIcon from "@mui/icons-material/MoreTime";
import TrendingUpIcon from '@mui/icons-material/TrendingUp';

import { ROLES } from "../utils/constants";
import { authStorage } from "../utils/authStorage";

const iconSx = {
  fontSize: 22,
  transition: "all 0.25s ease",
  color: "rgba(255,255,255,0.85)",
};

export default function EmployeeLayout() {
  const user = authStorage.getUser();

  const menuItems = [
    {
      label: "Dashboard",
      path: "/employee/dashboard",
      icon: <DashboardIcon sx={{ ...iconSx, color: "#90caf9" }} />,
      roles: [ROLES.EMPLOYEE, ROLES.HR, ROLES.ADMIN],
    },
    {
      label: "Attendance",
      path: "/employee/attendance",
      icon: <HowToRegIcon sx={{ ...iconSx, color: "#81c784" }} />,
      roles: [ROLES.EMPLOYEE, ROLES.HR, ROLES.ADMIN],
    },
    {
      label: "Overtime",
      path: "/employee/overtime",
      icon: <MoreTimeIcon sx={{ ...iconSx, color: "#ffb74d" }} />,
      roles: [ROLES.EMPLOYEE, ROLES.HR, ROLES.ADMIN],
    },
    {
      label: "Leave",
      path: "/employee/leave",
      icon: <BeachAccessIcon sx={{ ...iconSx, color: "#4fc3f7" }} />,
      roles: [ROLES.EMPLOYEE, ROLES.HR, ROLES.ADMIN],
    },
    {
      label: "Kpi's",
      path: "/employee/kpi-employee",
      icon: <TrendingUpIcon sx={{...iconSx, color: "#cecf75"}} />,
      roles: [ROLES.EMPLOYEE, ROLES.HR, ROLES.ADMIN],
    },
    {
      label: "Policies",
      path: "/employee/policies",
      icon: <PolicyIcon sx={{ ...iconSx, color: "#ce93d8" }} />,
      roles: [ROLES.EMPLOYEE, ROLES.HR, ROLES.ADMIN],
    },
    {
      label: "Documents",
      path: "/employee/documents",
      icon: <DescriptionIcon sx={{ ...iconSx, color: "#b0bec5" }} />,
      roles: [ROLES.EMPLOYEE, ROLES.HR, ROLES.ADMIN],
    },
  ];

  const filteredMenuItems = menuItems.filter(
    (item) => !item.roles || item.roles.includes(user?.role),
  );

  return (
    <AppShell title="Employee Portal" menuItems={filteredMenuItems}>
      <Outlet />
    </AppShell>
  );
}
