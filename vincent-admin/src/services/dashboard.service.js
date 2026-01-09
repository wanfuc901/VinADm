import api from "./api";

export const dashboardService = {
  getStats: () =>
    api.get("", {
      params: { path: "/admin/dashboard/stats" },
    }),

  getRecentTickets: () =>
    api.get("", {
      params: { path: "/admin/dashboard/recent-tickets" },
    }),
};
