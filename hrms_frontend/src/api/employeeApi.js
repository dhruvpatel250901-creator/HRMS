import axiosClient from "./axiosClient";

export const getEmployees = () =>
  axiosClient.get("/Employee");

export const getEmployeeById = (id) =>
  axiosClient.get(`/Employee/${id}`);

export const createEmployee = (payload) =>
  axiosClient.post("/Employee", payload);

export const deleteEmployee = (id) =>
  axiosClient.delete(`/Employee/${id}`);
