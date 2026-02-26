import axios from "axios";
import { APP_CONFIG } from "../utils/constants";

const axiosClient = axios.create({
  baseURL: APP_CONFIG.API_BASE_URL, 
  headers: {
    "Content-Type": "application/json",
  },
});

axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(APP_CONFIG.TOKEN_KEY);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)  
);

axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.response?.status === 401) {
      localStorage.removeItem(APP_CONFIG.TOKEN_KEY);
      localStorage.removeItem(APP_CONFIG.USER_KEY);
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default axiosClient;
