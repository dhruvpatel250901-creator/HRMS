import { Outlet } from "react-router-dom";
import AppShell from "./AppShell";

import { ROLES } from "../utils/constants";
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
import MoreTimeIcon from '@mui/icons-material/MoreTime';
import PolicyIcon from '@mui/icons-material/Policy';
import HouseOutlinedIcon from '@mui/icons-material/HouseOutlined';

export default function HrLayout() {
  const menuItems = [
    {
      label: "Dashboard",
      path: "/hr/dashboard",
      icon: <DashboardIcon />,
      roles: [ROLES.ADMIN, ROLES.HR],
    },
    {
      label: "Employees",
      path: "/hr/employees",
      icon: <GroupsIcon />,
      roles: [ROLES.ADMIN, ROLES.HR],
    },
    {
      label: "Departments",
      path: "/hr/departments",
      icon: <ApartmentIcon />,
      roles: [ROLES.ADMIN, ROLES.HR],
    },
    {
      label: "Designations",
      path: "/hr/designations",
      icon: <BadgeIcon />,
      roles: [ROLES.ADMIN, ROLES.HR],
    },
    {
      label: "Overtime",
      path: "/hr/overtime",
      icon: <MoreTimeIcon />,
      roles: [ROLES.ADMIN, ROLES.HR],
    },
    {
      label: "Policies",
      path: "/hr/policies",
      icon: <PolicyIcon />,
      roles: [ROLES.ADMIN, ROLES.HR],
    },
    {
      label: "Work Shift",
      icon: <AccessTimeIcon />,
      roles: [ROLES.ADMIN, ROLES.HR],
      children: [
        {
          label: "Shifts",
          path: "/hr/shifts",
          roles: [ROLES.ADMIN, ROLES.HR],
        },
        {
          label: "Employee Shift",
          path: "/hr/employee-shift",
          roles: [ROLES.ADMIN, ROLES.HR],
        },
      ],
    },
    {
      label: "Leave Request",
      icon: < HouseOutlinedIcon/>,
      path: "/hr/leave-requests",
      roles: [ROLES.Admin,ROLES.HR],
    },
    {
      label: "Leave",
      icon: <BeachAccessIcon />,
      roles: [ROLES.ADMIN, ROLES.HR],
      children: [
        {
          label: "Leave Type",
          path: "/hr/leave-type",
          roles: [ROLES.ADMIN, ROLES.HR],
        },
        {
          label: "Leave Balance",
          path: "/hr/leave-balance",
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
          path: "/hr/salary-structure",
          roles: [ROLES.ADMIN, ROLES.HR],
        },
        {
          label: "Payslip",
          path: "/hr/payroll",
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
          path: "/hr/job-openings",
        },
        {
          label: "Candidates",
          path: "/hr/candidates",
        },
        {
          label: "OnBoarding",
          path: "/hr/onboarding",
        },
      ],
    },
    {
      label: "PMS",
      icon: <InsightsIcon />,
      children: [
        {
          label: "KPI",
          path: "/hr/kpi",
        },
        {
          label: "Employee KPI",
          path: "/hr/employee-kpi",
        },
        {
          label: "Performance",
          path: "/hr/performance",
        },
      ],
    },
    {
      label: "Documents",
      path: "/hr/documents",
      icon: <DescriptionIcon />,
      roles: [ROLES.ADMIN, ROLES.HR],
    },
  ];

  return (
    <AppShell title="HR" menuItems={menuItems}>
      <Outlet />
    </AppShell>
  );
}
