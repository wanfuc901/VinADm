import { useEffect, useState } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { authService } from "../services/auth.service";
import FullScreenLoader from "../components/feedback/FullScreenLoader";

export default function AuthGuard() {
  const [checking, setChecking] = useState(true);
  const [authed, setAuthed] = useState(false);
  const loc = useLocation();

  useEffect(() => {
    authService
      .me()              // gọi /auth/me
      .then(() => setAuthed(true))
      .catch(() => setAuthed(false))
      .finally(() => setChecking(false));
  }, []);

  if (checking) {
    return <div style={{ padding: 40, color: "#999" }}>Checking session…</div>;
  }

  if (!authed) {
    return <Navigate to="/login" replace state={{ from: loc.pathname }} />;
  }


if (checking) {
    return <FullScreenLoader text="Checking session…" />;
  }
  return <Outlet />;
}
