import { NavLink } from "react-router-dom";
import {
  LayoutGrid,
  Film,
  CalendarDays,
  Ticket,
  BarChart3,
  Settings,
} from "lucide-react";

const nav = [
  { to: "/", label: "Dashboard", icon: LayoutGrid },
  { to: "/movies", label: "Movies", icon: Film },
  { to: "/showtimes", label: "Showtimes", icon: CalendarDays },
  { to: "/tickets", label: "Tickets", icon: Ticket },
  { to: "/revenue", label: "Revenue", icon: BarChart3 },
];

function NavItem({ to, label, icon: Icon, end }) {
  return (
    <NavLink
      to={to}
      end={end}
      style={({ isActive }) => ({
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "10px 14px",
        borderRadius: 16,
        fontSize: 13,
        fontWeight: 700,
        color: isActive
          ? "var(--text)"
          : "rgba(255,255,255,0.70)",
        background: isActive
          ? "rgba(255,255,255,0.10)"
          : "transparent",
        border: `1px solid ${
          isActive ? "rgba(255,255,255,0.18)" : "transparent"
        }`,
        transition: "all .15s ease",
      })}
    >
      <Icon size={18} />
      {label}
    </NavLink>
  );
}

export default function Sidebar() {
  return (
    <aside
      style={{
        width: 270,
        padding: 14,
        borderRight: "1px solid var(--border)",
        display: "flex",
        flexDirection: "column",
        gap: 12,
      }}
    >
      {/* Quick actions */}
      <div
        className="card"
        style={{ borderRadius: 20, background: "rgba(0,0,0,0.22)" }}
      >
        <div className="cardInner">
          <div style={{ fontWeight: 800, fontSize: 13 }}>
            Quick Actions
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 10,
              marginTop: 12,
            }}
          >
            <button className="card" style={{ padding: 10, borderRadius: 14 }}>
              + Movie
            </button>
            <button className="card" style={{ padding: 10, borderRadius: 14 }}>
              + Showtime
            </button>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav style={{ display: "grid", gap: 6 }}>
        {nav.map((item) => (
          <NavItem
            key={item.to}
            {...item}
            end={item.to === "/"}
          />
        ))}
      </nav>

      {/* System */}
      <div style={{ marginTop: "auto" }}>
        <div
          style={{
            fontSize: 11,
            letterSpacing: 1.2,
            color: "var(--muted2)",
            margin: "12px 8px",
          }}
        >
          SYSTEM
        </div>

        <button
          style={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "10px 14px",
            borderRadius: 16,
            fontSize: 13,
            fontWeight: 700,
            background: "transparent",
            color: "rgba(255,255,255,0.70)",
            border: "1px solid transparent",
            cursor: "pointer",
          }}
          onClick={() => alert("Settings (placeholder)")}
        >
          <Settings size={18} />
          Settings
        </button>
      </div>
    </aside>
  );
}
