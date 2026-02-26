import axiosClient from "./axiosClient";

export const getAttendanceLogsByAttendanceId = (attendanceId) =>
  axiosClient.get(`/attendance-log/${attendanceId}`);

export const getMyAttendanceLogs = () =>
  axiosClient.get(`/attendance-log/my`);
