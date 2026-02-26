import axiosClient from "./axiosClient";

export const getShiftByEmpId = (id) =>
  axiosClient.get(`/EmployeeShift/employee/${id}`);

export const assignEmployeeShift = (data) =>
  axiosClient.post("/EmployeeShift", data);
