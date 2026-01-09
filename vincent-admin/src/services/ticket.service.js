import api from "./api";

export const ticketService = {
  list: (params) => api.get("/admin/tickets", { params }).then((r) => r.data),
  detail: (id) => api.get(`/admin/tickets/${id}`).then((r) => r.data),
};
