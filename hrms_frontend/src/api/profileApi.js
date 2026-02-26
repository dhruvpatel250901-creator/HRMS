import axios from "./axiosClient";

export const getMyProfile = async () => {
  const response = await axios.get("/profile/me");
  return response.data;
};

export const updateMyProfile = async (profileData) => {
  await axios.put("/profile", profileData);
};
