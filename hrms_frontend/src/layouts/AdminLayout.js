import { Outlet } from "react-router-dom";
import AppShell from "./AppShell";

import SecurityIcon from "@mui/icons-material/Security";
import PeopleIcon from "@mui/icons-material/People";
import DashboardIcon from "@mui/icons-material/Dashboard";
import GroupsIcon from "@mui/icons-material/Groups";
import ApartmentIcon from "@mui/icons-material/Apartment";
import BadgeIcon from "@mui/icons-material/Badge";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import BeachAccessIcon from "@mui/icons-material/BeachAccess";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import WorkOutlineIcon from "@mui/icons-material/WorkOutline";
import InsightsIcon from "@mui/icons-material/Insights";
import DescriptionIcon from "@mui/icons-material/Description";
import HistoryIcon from "@mui/icons-material/History";

import { ROLES } from "../utils/constants";
import { authStorage } from "../utils/authStorage";

export default function AdminLayout() {
  const user = authStorage.getUser();

  const menuItems = [
    {
      label: "Dashboard",
      path: "/admin/dashboard",
      icon: <DashboardIcon />,
      roles: [ROLES.ADMIN],
    },
    {
      label: "Roles",
      path: "/admin/roles",
      icon: <SecurityIcon />,
      roles: [ROLES.ADMIN],
    },
    {
      label: "Users",
      path: "/admin/users",
      icon: <PeopleIcon />,
      roles: [ROLES.ADMIN],
    },
    {
      label: "Employees",
      path: "/admin/employees",
      icon: <GroupsIcon />,
      roles: [ROLES.ADMIN, ROLES.HR],
    },
    {
      label: "Departments",
      path: "/admin/departments",
      icon: <ApartmentIcon />,
      roles: [ROLES.ADMIN, ROLES.HR],
    },
    {
      label: "Designations",
      path: "/admin/designations",
      icon: <BadgeIcon />,
      roles: [ROLES.ADMIN, ROLES.HR],
    },

    {
      label: "Work Shift",
      icon: <AccessTimeIcon />,
      roles: [ROLES.ADMIN, ROLES.HR],
      children: [
        {
          label: "Shifts",
          path: "/admin/shifts",
          roles: [ROLES.ADMIN, ROLES.HR],
        },
        {
          label: "Employee Shift",
          path: "/admin/employee-shift",
          roles: [ROLES.ADMIN, ROLES.HR],
        },
      ],
    },

    {
      label: "Leave",
      icon: <BeachAccessIcon />,
      roles: [ROLES.ADMIN, ROLES.HR],
      children: [
        {
          label: "Leave Type",
          path: "/admin/leave-type",
          roles: [ROLES.ADMIN, ROLES.HR],
        },
        {
          label: "Leave Balance",
          path: "/admin/leave-balance",
          roles: [ROLES.ADMIN, ROLES.HR],
        },
      ],
    },

    {
      label: "Payroll",
      icon: <AccountBalanceWalletIcon />,
      roles: [ROLES.ADMIN, ROLES.HR],
      children: [
        {
          label: "Salary Structure",
          path: "/admin/salary-structure",
          roles: [ROLES.ADMIN, ROLES.HR],
        },
        {
          label: "Payslip",
          path: "/admin/payroll",
          roles: [ROLES.ADMIN, ROLES.HR],
        },
      ],
    },
    {
      label: "Recruitment",
      icon: <WorkOutlineIcon />,
      children: [
        {
          label: "Job Openings",
          path: "/admin/job-openings",
        },
        {
          label: "Candidates",
          path: "/admin/candidates",
        },
        {
          label: "OnBoarding",
          path: "/admin/onboarding",
        },
      ],
    },
    {
      label: "PMS",
      icon: <InsightsIcon />,
      children: [
        {
          label: "KPI",
          path: "/admin/kpi",
        },
        {
          label: "Employee KPI",
          path: "/admin/employee-kpi",
        },
        {
          label: "Performance",
          path: "/admin/performance",
        },
      ],
    },
    {
      label: "Documents",
      path: "/admin/documents",
      icon: <DescriptionIcon />,
      roles: [ROLES.ADMIN, ROLES.HR],
    },
    {
      label: "Audit Logs",
      path: "/admin/auditlogs",
      icon: <HistoryIcon />,
      roles: [ROLES.ADMIN],
    },
  ];

  const filteredMenuItems = menuItems.filter(
    (item) => !item.roles || item.roles.includes(user.role),
  );

  return (
    <AppShell title="Admin" menuItems={filteredMenuItems}>
      <Outlet />
    </AppShell>
  );
}
