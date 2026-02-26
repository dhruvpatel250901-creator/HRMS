import axios from "./axiosClient";

export const getOnboardingTasks = (onboardingId) =>
  axios.get(`/onboarding-tasks/${onboardingId}`);

export const createOnboardingTask = (data) =>
  axios.post("/onboarding-tasks", data);

export const completeOnboardingTask = (taskId) =>
  axios.post(`/onboarding-tasks/${taskId}/complete`);
