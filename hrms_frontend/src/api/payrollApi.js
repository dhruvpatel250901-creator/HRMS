import axiosClient from "./axiosClient";

export const getGeneratedPayrolls = () => {
  return axiosClient.get("/payroll/list");
};

export const generatePayroll = (payload) => {
  return axiosClient.post("/payroll/generate", payload);
};

export const getPayroll = (employeeId, year, month) => {
  return axiosClient.get(`/payroll/${employeeId}/${year}/${month}`);
};

export const getPayslip = (employeeId, year, month) => {
  return axiosClient.get(`/payroll/${employeeId}/${year}/${month}/payslip`,{ responseType: "blob" });
};

export const freezePayroll = ({ employeeId, year, month }) => {
  return axiosClient.post(
    `/payroll/freeze?employeeId=${employeeId}&year=${year}&month=${month}`
  );
};

export const unfreezePayroll = ({ employeeId, year, month }) => {
  return axiosClient.post(
    `/payroll/unfreeze?employeeId=${employeeId}&year=${year}&month=${month}`
  );
};

