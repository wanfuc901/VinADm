import api from "./api.js";

export const authService = {
  login: (email, password) =>
    api.post(
      "",
      { email, password },
      { params: { path: "/auth/login" } }
    ),

  me: () =>
    api.get("", { params: { path: "/auth/me" } }),

  logout: () =>
    api.post("", {}, { params: { path: "/auth/logout" } }),
};
