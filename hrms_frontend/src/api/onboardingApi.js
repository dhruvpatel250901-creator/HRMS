import axios from "./axiosClient";

export const startOnboarding = (candidateId) =>
  axios.post("/onboarding/start", { candidateId });

export const getOnboardings = () =>
  axios.get("/onboarding");

export const completeOnboarding = (onboardingId) =>
  axios.post(`/onboarding/${onboardingId}/complete`);
