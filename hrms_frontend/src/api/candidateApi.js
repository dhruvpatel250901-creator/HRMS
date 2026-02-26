import axios from "./axiosClient";

export const applyCandidate = (data) => axios.post("/candidates/apply", data);

export const getCandidatesByJob = (jobOpeningId) =>
  axios.get(`/candidates/job/${jobOpeningId}`);

export const getAllCandidates = () => 
    axios.get("/candidates");

export const updateCandidateStatus = (id, status) =>
  axios.put(`/candidates/${id}/status`, { status });
