import axiosClient from "./axiosClient";

export const getAllRoles = async () => {
  const res = await axiosClient.get("/Role");
  return res.data;
};

export const createRole = async (payload) => {
  const res = await axiosClient.post("/Role", payload);
  return res.data;
};
