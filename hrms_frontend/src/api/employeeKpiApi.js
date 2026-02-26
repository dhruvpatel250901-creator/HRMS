import api from "./axiosClient";

export const assignEmployeeKpi = (data) =>
  api.post("/employee-kpi/assign", data);

export const getEmployeeKpis = () =>
  api.get("/employee-kpi");

export const getEmployeeKpisByMonth = (employeeId, year, month) =>
  api.get(`/employee-kpi/${employeeId}/${year}/${month}`);

export const updateEmployeeKpi = (id, data) =>
  api.put(`/employee-kpi/${id}/update`, data);

export const finalizeEmployeeKpi = (id, remarks) =>
  api.put(`/employee-kpi/${id}/finalize`, { remarks });

