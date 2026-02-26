import api from "./axiosClient";

export const generateReview = (data) =>
  api.post("/performance-review/generate", data);

export const getReview = (employeeId, year, month) =>
  api.get(`/performance-review/${employeeId}/${year}/${month}`);

export const finalizeReview = (reviewId, remarks) =>
  api.post(`/performance-review/finalize/${reviewId}`, { remarks });

export const getAllReviews = (params) =>
  api.get("/performance-review", { params });
