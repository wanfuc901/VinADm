import api from "./api";

export const revenueService = {
  summary: (params) => api.get("/admin/revenue/summary", { params }).then((r) => r.data),
  chart: (params) => api.get("/admin/revenue/chart", { params }).then((r) => r.data),
};
