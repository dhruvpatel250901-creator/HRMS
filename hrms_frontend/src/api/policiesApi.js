import axios from "./axiosClient";


export const createPolicy = (data) =>
  axios.post("/Policy", data);

export const getPolicies = () =>
  axios.get("/Policy");

export const getPolicyById = (id) =>
  axios.get(`/Policy/${id}`);

export const disablePolicy = (id) =>
  axios.delete(`/Policy/${id}/disable`);

export const acknowledgePolicy = (payload) =>
  axios.post("/PolicyAck/acknowledge", payload);

export const getPolicyAckByEmployee = () =>
  axios.get("/PolicyAck/employee");

export const getPolicyAckByPolicy = (policyId) =>
  axios.get(`/PolicyAck/policy/${policyId}`);