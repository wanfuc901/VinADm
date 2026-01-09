import { useState } from "react";
import { motion } from "framer-motion";
import Button from "../../components/ui/Button.jsx";
import { authService } from "../../services/auth.service.js";
import FullScreenLoader from "../../components/feedback/FullScreenLoader";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await authService.login(email, password);

      // giữ loader 1s cho UX mượt
      await new Promise((res) => setTimeout(res, 1000));

      window.location.href = "/";
    } catch (err) {
      setError("Invalid email or password");
      setLoading(false);
    }
  };

  return (
    <>
      {/* 🔥 FULLSCREEN LOADER */}
      {loading && <FullScreenLoader text="Signing in…" />}

      <div
        style={{
          minHeight: "calc(100vh - 48px)",
          display: "grid",
          placeItems: "center",
        }}
      >
        <motion.form
          onSubmit={submit}
          initial={{ opacity: 0, y: 14, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="card"
          style={{
            width: "min(460px, 100%)",
            borderRadius: 22,
            background: "rgba(255,255,255,0.07)",
          }}
        >
          <div style={{ padding: 18, borderBottom: "1px solid var(--border)" }}>
            <div style={{ fontWeight: 900, fontSize: 18 }}>Admin Login</div>
            <div style={{ color: "var(--muted)", marginTop: 4 }}>
              Sign in to manage Vincent Cinemas.
            </div>
          </div>

          <div style={{ padding: 18, display: "grid", gap: 12 }}>
            {error && (
              <div style={{ color: "#ff6b6b", fontSize: 13 }}>{error}</div>
            )}

            <div>
              <div
                style={{
                  color: "var(--muted2)",
                  fontSize: 12,
                  letterSpacing: 1.2,
                  textTransform: "uppercase",
                  marginBottom: 6,
                }}
              >
                Email
              </div>
              <input
                className="input"
                placeholder="admin@vincentcinemas"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <div
                style={{
                  color: "var(--muted2)",
                  fontSize: 12,
                  letterSpacing: 1.2,
                  textTransform: "uppercase",
                  marginBottom: 6,
                }}
              >
                Password
              </div>
              <input
                className="input"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <Button type="submit" style={{ width: "100%" }} disabled={loading}>
              {loading ? "Signing in..." : "Sign In"}
            </Button>

            <div style={{ color: "var(--muted)", fontSize: 12 }}>
              API: <span className="kbd">/auth/login</span> ·{" "}
              <span className="kbd">/auth/me</span>
            </div>
          </div>
        </motion.form>
      </div>
    </>
  );
}
