import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import ProtectedRoute from "./ProtectedRoute";

import AdminLayout from "../layouts/AdminLayout";
import HrLayout from "../layouts/HrLayout";
import EmployeeLayout from "../layouts/EmployeeLayout";

import Login from "../pages/auth/Login";
import Unauthorized from "../pages/auth/Unauthorized";

import AdminDashboard from "../pages/admin/Dashboard";
import HrDashboard from "../pages/hr/Dashboard";

import Roles from "../pages/admin/Roles";
import Users from "../pages/admin/Users";
import AuditLogs from "../pages/admin/AuditLogs";

import DepartmentPage from "../pages/master/department/DepartmentPage";
import DesignationPage from "../pages/master/designation/DesignationPage";
import EmployeePage from "../pages/master/employee/EmployeePage";
import ShiftPage from "../pages/master/shift/ShiftPage";
import EmployeeShiftPage from "../pages/master/shift/EmployeeShiftPage";
import LeaveTypePage from "../pages/master/leaves/leave-type/LeaveTypePage";
import LeaveBalancePage from "../pages/master/leaves/leave-balance/LeaveBalancePage";

import SalaryStructurePage from "../pages/master/salary & payroll/salaryStructure/SalaryStructurePage";
import PayrollPage from "../pages/master/salary & payroll/payroll/PayrollPage";

import JobOpeningPage from "../pages/master/recruitment/job-opening/JobOpeningPage";
import CandidatePag from "../pages/master/recruitment/candidate/CandidatePage";
import InterviewPage from "../pages/master/recruitment/interview/InterViewPage";
import OnboardingPage from "../pages/master/recruitment/onboarding/OnBoardingPage";
import OnboardingTasksPage from "../pages/master/recruitment/onboarding-task/OnboardingTaskPage";
import PolicyPage from "../pages/master/policy/PolicyPage";

import KpiList from "../pages/master/pms/kpi/KpiList";
import EmployeeKpiList from "../pages/master/pms/employee-kpi/EmployeeKpiList";
import PerformanceReviewList from "../pages/master/pms/performance/PerformanceReviewList";
import PerformanceReviewView from "../pages/master/pms/performance/PerformanceReviewView";

import DocumentList from "../pages/master/document/DocumentList";

import Dashboard from "../pages/employee/Dashboard";
import AttendancePage from "../pages/employee/AttendancePage";
import LeavePage from "../pages/employee/LeavePage";
import DocumentsPage from "../pages/employee/EmployeeDocumentPage";
import PoliciesPage from "../pages/employee/EmployeePolicies";
import OvertimePage from "../pages/employee/EmployeeOvertime";
import OvertimeApprovalPage from "../pages/hr/OvertimeApprovalPage";

import ProfilePage from "../pages/profile/ProfilePage"; 
import LeaveRequests from "../pages/hr/LeaveRequest";
import KpiEmployee from "../pages/employee/KpiEmployee";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/unauthorized" element={<Unauthorized />} />

      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={["Admin"]}>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="roles" element={<Roles />} />
        <Route path="users" element={<Users />} />
        <Route path="auditlogs" element={<AuditLogs />} />

        <Route path="departments" element={<DepartmentPage />} />
        <Route path="designations" element={<DesignationPage />} />
        <Route path="employees" element={<EmployeePage />} />
        <Route path="shifts" element={<ShiftPage />} />
        <Route path="employee-shift" element={<EmployeeShiftPage />} />

        <Route path="leave-type" element={<LeaveTypePage />} />
        <Route path="leave-balance" element={<LeaveBalancePage />} />

        <Route path="salary-structure" element={<SalaryStructurePage />} />
        <Route path="payroll" element={<PayrollPage />} />

        <Route path="job-openings" element={<JobOpeningPage />} />
        <Route path="candidates" element={<CandidatePag />} />
        <Route path="interviews/:candidateId" element={<InterviewPage />} />
        <Route path="onboarding" element={<OnboardingPage />} />
        <Route
          path="onboarding/:onboardingId/tasks"
          element={<OnboardingTasksPage />}
        />

        <Route path="kpi" element={<KpiList />} />
        <Route path="employee-kpi" element={<EmployeeKpiList />} />
        <Route path="performance" element={<PerformanceReviewList />} />
        <Route
          path="performance/:employeeId/:year/:month"
          element={<PerformanceReviewView />}
        />

        <Route path="documents" element={<DocumentList />} />
      </Route>

      <Route
        path="/hr"
        element={
          <ProtectedRoute allowedRoles={["HR"]}>
            <HrLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<HrDashboard />} />

        <Route path="employees" element={<EmployeePage />} />
        <Route path="departments" element={<DepartmentPage />} />
        <Route path="designations" element={<DesignationPage />} />
        <Route path="shifts" element={<ShiftPage />} />
        <Route path="employee-shift" element={<EmployeeShiftPage />} />

        <Route path="leave-requests" element={<LeaveRequests/>}/>
        <Route path="leave-type" element={<LeaveTypePage />} />
        <Route path="leave-balance" element={<LeaveBalancePage />} />
        <Route path="salary-structure" element={<SalaryStructurePage />} />
        <Route path="payroll" element={<PayrollPage />} />

        <Route path="job-openings" element={<JobOpeningPage />} />
        <Route path="candidates" element={<CandidatePag />} />
        <Route path="interviews/:candidateId" element={<InterviewPage />} />
        <Route path="onboarding" element={<OnboardingPage />} />
        <Route
          path="onboarding/:onboardingId/tasks"
          element={<OnboardingTasksPage />}
        />

        <Route path="kpi" element={<KpiList />} />
        <Route path="employee-kpi" element={<EmployeeKpiList />} />
        <Route path="performance" element={<PerformanceReviewList />} />
        <Route
          path="performance/:employeeId/:year/:month"
          element={<PerformanceReviewView />}
        />

        <Route path="overtime" element={<OvertimeApprovalPage />} />
        <Route path="documents" element={<DocumentList />} />
        <Route path="policies" element={<PolicyPage />} />
      </Route>

      <Route
        path="/employee"
        element={
          <ProtectedRoute allowedRoles={["Employee", "HR", "Admin"]}>
            <EmployeeLayout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="attendance" element={<AttendancePage />} />
        <Route path="leave" element={<LeavePage />} />
        <Route path="documents" element={<DocumentsPage />} />
        <Route path="policies" element={<PoliciesPage />} />
        <Route path="overtime" element={<OvertimePage />} />
        <Route path="kpi-employee" element={<KpiEmployee/>} />

        <Route path="profile" element={<ProfilePage />} />
      </Route>

      <Route path="*" element={<div>404 Not Found</div>} />
    </Routes>
  );
}
