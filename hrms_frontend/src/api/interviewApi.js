import axios from "./axiosClient";

export const scheduleInterview = (data) =>
  axios.post("/Interview/schedule", data);

export const getInterviewsByCandidate = (candidateId) =>
  axios.get(`/Interview/candidate/${candidateId}`);
