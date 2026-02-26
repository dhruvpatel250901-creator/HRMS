import axiosClient from "./axiosClient";

export const loginApi = async (payload) => {
  const res = await axiosClient.post("/auth/login", payload);
  return res.data;
};
