// src/services/api.js
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8000/api/index.php",
  withCredentials: true, // ⭐ BẮT BUỘC
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

export default api;
