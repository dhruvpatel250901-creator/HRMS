export const authStorage = {
  getUser() {
    const raw = localStorage.getItem("hrms_user");
    if (!raw) return null;

    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  },

  getToken() {
    return localStorage.getItem("hrms_token");
  },

  clear() {
    localStorage.removeItem("hrms_token");
    localStorage.removeItem("hrms_user");
  },
};
