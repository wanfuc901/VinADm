import { useState } from "react";
import { Bell, Search, Sparkles, LogOut } from "lucide-react";
import { useLogout } from "../../hooks/useLogout";

function TrafficLights() {
  return (
    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
      <span style={{ width: 10, height: 10, borderRadius: 999, background: "#ff5f57" }} />
      <span style={{ width: 10, height: 10, borderRadius: 999, background: "#febc2e" }} />
      <span style={{ width: 10, height: 10, borderRadius: 999, background: "#28c840" }} />
    </div>
  );
}

export default function Topbar() {
  const [open, setOpen] = useState(false);
  const logout = useLogout();

  return (
    <header
      style={{
        display: "flex",
        gap: 12,
        alignItems: "center",
        justifyContent: "space-between",
        padding: "14px 18px",
        borderBottom: "1px solid var(--border)",
        position: "relative",
      }}
    >
      {/* LEFT */}
      <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
        <TrafficLights />
        <div style={{ lineHeight: 1.15 }}>
          <div style={{ fontWeight: 700 }}>Vincent Cinemas Admin</div>
          <div style={{ fontSize: 12, color: "var(--muted)" }}>
          </div>
        </div>
      </div>

      {/* RIGHT */}
      <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
        {/* Search */}
        <div
          className="card"
          style={{
            borderRadius: 16,
            background: "rgba(0,0,0,0.22)",
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "8px 12px",
          }}
        >
          <Search size={16} color="rgba(255,255,255,0.65)" />
          <input
            className="input"
            style={{ border: "none", padding: 0, background: "transparent" }}
            placeholder="Search..."
          />
          <span className="kbd">Ctrl K</span>
        </div>

        <button className="card" style={{ borderRadius: 16, padding: 10 }}>
          <Sparkles size={18} />
        </button>

        <button className="card" style={{ borderRadius: 16, padding: 10 }}>
          <Bell size={18} />
        </button>

        {/* USER MENU */}
        <div style={{ position: "relative" }}>
          <div
            className="card"
            onClick={() => setOpen(v => !v)}
            style={{
              cursor: "pointer",
              borderRadius: 16,
              padding: "8px 12px",
              display: "flex",
              gap: 10,
              alignItems: "center",
            }}
          >
            <div
              style={{
                width: 28,
                height: 28,
                borderRadius: 999,
                background:
                  "linear-gradient(135deg, rgba(255,255,255,0.20), rgba(255,255,255,0.05))",
                border: "1px solid var(--border)",
              }}
            />
            <div style={{ lineHeight: 1.1 }}>
              <div style={{ fontSize: 13, fontWeight: 700 }}>Admin</div>
              <div style={{ fontSize: 11, color: "var(--muted)" }}>
              </div>
            </div>
          </div>

          {/* DROPDOWN */}
          {open && (
            <div
              className="card"
              style={{
                position: "absolute",
                right: 0,
                top: "calc(100% + 10px)",
                borderRadius: 14,
                padding: 8,
                minWidth: 160,
                background: "rgba(20,20,20,0.85)",
                backdropFilter: "blur(16px)",
              }}
            >
              <button
                onClick={logout}
                style={{
                  width: "100%",
                  display: "flex",
                  gap: 10,
                  alignItems: "center",
                  padding: "10px 12px",
                  borderRadius: 10,
                  background: "transparent",
                  border: "none",
                  color: "#ff6b6b",
                  cursor: "pointer",
                }}
              >
                <LogOut size={16} />
                Log out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
