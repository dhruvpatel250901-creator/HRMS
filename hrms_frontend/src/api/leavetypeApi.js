import axiosClient from "./axiosClient";

export const getLeaveTypes = () =>
  axiosClient.get("/LeaveType");

export const getLeaveTypeById = (id) =>
  axiosClient.get(`/LeaveType/${id}`);

export const createLeaveType = (data) =>
  axiosClient.post("/LeaveType", data);

export const updateLeaveType = (id, data) =>
  axiosClient.put(`/LeaveType/${id}`, data);

export const deleteLeaveType = (id) =>
  axiosClient.delete(`/LeaveType/${id}`);
