import axios from "./axiosClient";

export const getJobOpenings = () =>
  axios.get("/job-openings");

export const getJobOpeningById = (id) =>
  axios.get(`/job-openings/${id}`);

export const createJobOpening = (data) =>
  axios.post("/job-openings", data);

export const closeJobOpening = (id) =>
  axios.post(`/job-openings/${id}/close`);
