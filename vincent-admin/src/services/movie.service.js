import api from "./api";

export const movieService = {
  list: (params) => api.get("/admin/movies", { params }).then((r) => r.data),
  create: (payload) => api.post("/admin/movies", payload).then((r) => r.data),
  update: (id, payload) => api.put(`/admin/movies/${id}`, payload).then((r) => r.data),
  remove: (id) => api.delete(`/admin/movies/${id}`).then((r) => r.data),
};
