import { Routes, Route, Navigate } from "react-router-dom";
import AuthGuard from "./authGuard";
import AdminLayout from "../layouts/AdminLayout";
import AuthLayout from "../layouts/AuthLayout";

import Dashboard from "../pages/Dashboard";
import Movies from "../pages/Movies";
import Showtimes from "../pages/Showtimes";
import Tickets from "../pages/Tickets";
import Revenue from "../pages/Revenue";
import Login from "../pages/Auth/Login";

export default function AppRouter() {
  return (
    <Routes>
      {/* Auth */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
      </Route>

      {/* Admin */}
      <Route element={<AuthGuard />}>
        <Route element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="movies" element={<Movies />} />
          <Route path="showtimes" element={<Showtimes />} />
          <Route path="tickets" element={<Tickets />} />
          <Route path="revenue" element={<Revenue />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
