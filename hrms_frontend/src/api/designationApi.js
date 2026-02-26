import axiosClient from "./axiosClient";

export const getDesignations = () =>
  axiosClient.get("/Designation");

export const createDesignation = (payload) =>
  axiosClient.post("/Designation", payload);

export const activateDesignation = (id) =>
  axiosClient.put(`/Designation/${id}/activate`);

export const deactivateDesignation = (id) =>
  axiosClient.put(`/Designation/${id}/deactivate`);
