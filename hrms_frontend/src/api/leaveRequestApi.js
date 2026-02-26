import axiosClient from "./axiosClient";

export const applyLeave = (data) =>
  axiosClient.post("/leave-requests", data);

export const getMyLeaveRequests = (employeeId) =>
    axiosClient.get("/leave-requests/my")

export const cancelLeaveRequest = (requestId) =>
  axiosClient.post(`/leave-requests/${requestId}/cancel`);

export const getPendingLeaveRequests = () =>
  axiosClient.get("/leave-requests/pending");

export const approveLeaveRequest = (requestId) =>
  axiosClient.post(`/leave-requests/${requestId}/approve`);

export const rejectLeaveRequest = (requestId) =>
  axiosClient.post(`/leave-requests/${requestId}/reject`);