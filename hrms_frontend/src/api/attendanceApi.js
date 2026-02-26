import axiosClient from "./axiosClient";

export const createTodayAttendance = () =>
  axiosClient.post("/Attendance");

export const punchIn = (attendanceId) =>
  axiosClient.post(`/Attendance/${attendanceId}/punch-in`);

export const punchOut = (attendanceId) =>
  axiosClient.post(`/Attendance/${attendanceId}/punch-out`);

export const getMyAttendance = () =>
  axiosClient.get("/Attendance/my");

export const getAttendanceOverview = () =>
  axiosClient.get("/Attendance/overview");
