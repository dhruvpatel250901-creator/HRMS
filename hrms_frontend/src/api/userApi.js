import axiosClient from "./axiosClient";

export const getAllUsers = async () => {
  const res = await axiosClient.get("/User");
  return res.data;
};

export const getUserById = async (id) => {
  const res = await axiosClient.get(`/User/${id}`);
  return res.data;
};

export const createUser = async (payload) => {
  const res = await axiosClient.post("/User", payload);
  return res.data;
};

export const deleteUser = async (id) => {
  const res = await axiosClient.delete(`/User/${id}`);
  return res.data;
};
