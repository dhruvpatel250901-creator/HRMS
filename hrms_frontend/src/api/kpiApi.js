import axios from "./axiosClient";

export const getKpis = () => axios.get("/kpi");

export const getKpiById = (id) =>
  axios.get(`/kpi/${id}`);

export const createKpi = (data) =>
  axios.post("/kpi", data);

export const disableKpi = (id) =>
  axios.put(`/kpi/${id}/disable`);
