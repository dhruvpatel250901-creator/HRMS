import axiosClient from "./axiosClient";

export const getDepartments = () =>
  axiosClient.get("/Department");

export const createDepartment = (data) =>
  axiosClient.post("/Department", data);
