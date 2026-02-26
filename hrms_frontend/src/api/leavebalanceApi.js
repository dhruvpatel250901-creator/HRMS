import axiosClient from "./axiosClient";

export const getAllLeaveBalances = (year) =>
  axiosClient.get(`/leave-balance/all/${year}`);

export const initializeLeaveBalance = (employeeId, year) =>
  axiosClient.post(
    `/leave-balance/initialize?employeeId=${employeeId}&year=${year}`
  );

export const getEmployeeLeaveBalance = (employeeId, year) =>
  axiosClient.get(`/leave-balance/${employeeId}/${year}`);
