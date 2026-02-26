import axiosClient from "./axiosClient";

export const getDocuments = () =>
  axiosClient.get("/documents");

export const uploadDocument = (formData) =>
  axiosClient.post("/documents", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export const viewDocument = (id) =>
  axiosClient.get(`/documents/${id}`, {
    responseType: "blob",
  });

export const deleteDocument = (id) =>
  axiosClient.delete(`/documents/${id}`);

