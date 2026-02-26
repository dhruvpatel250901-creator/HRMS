import axiosClient from "./axiosClient";

export const getAllAuditLogs = async () => {
  const res = await axiosClient.get("/auditlogs");
  return res.data;
};

export const getAuditLogsByEntity = async (entityName, entityId) => {
  const res = await axiosClient.get(`/auditlogs/${entityName}/${entityId}`);
  return res.data;
};
