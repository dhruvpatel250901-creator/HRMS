import axiosClient from "./axiosClient";

export const createSalaryStructure = (payload) =>
  axiosClient.post("/salary-structures", payload);

// export const getActiveSalaryByEmployee = (employeeId) =>
//   axiosClient.get(`/salary-structures/employee/${employeeId}/active`);
export const getActiveSalaryByEmployee = (employeeId) =>
  axiosClient.get(`/salary-structures/employee/${employeeId}/active`);

export const getSalaryHistoryByEmployee = (employeeId) =>
  axiosClient.get(`/salary-structures/employee/${employeeId}/history`);
