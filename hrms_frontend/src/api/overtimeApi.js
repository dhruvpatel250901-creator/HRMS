import axiosClient from "./axiosClient";

// EMPLOYEE
export const applyOvertime = (payload) =>
  axiosClient.post("/overtime", payload);

export const getMyOvertime = () =>
  axiosClient.get("/overtime/my");

// HR / ADMIN
export const getAllOvertime = () =>
  axiosClient.get("/overtime");

export const approveOvertime = (id) =>
  axiosClient.post(`/overtime/${id}/approve`);

export const rejectOvertime = (id, reason) =>
  axiosClient.post(`/overtime/${id}/reject`, {
    rejectionReason: reason,
  });
