import axiosClient from "./axiosClient";

export const getShifts = () =>
  axiosClient.get("/shifts");

// export const getShiftById = (id) =>
//   axiosClient.get(`/shifts/${id}`);

export const createShift = (data) =>
  axiosClient.post("/shifts", data);

export const deleteShift = (id) =>
  axiosClient.delete(`/shifts/${id}`);
