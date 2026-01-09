import { motion } from "framer-motion";

function StatCard({ title, value, hint, icon: Icon }) {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.16 }}
      className="card"
      style={{ borderRadius: 22 }}
    >
      <div className="cardInner" style={{ display: "flex", justifyContent: "space-between", gap: 14 }}>
        <div>
          <div style={{ fontSize: 12, letterSpacing: 1.2, color: "var(--muted2)", textTransform: "uppercase" }}>
            {title}
          </div>
          <div style={{ marginTop: 8, fontSize: 30, fontWeight: 900 }}>{value}</div>
          <div style={{ marginTop: 4, color: "var(--muted)", fontSize: 13 }}>{hint}</div>
        </div>

        <div
          className="card"
          style={{
            borderRadius: 16,
            padding: 12,
            height: "fit-content",
            background: "rgba(0,0,0,0.22)",
          }}
        >
          <Icon size={18} />
        </div>
      </div>
    </motion.div>
  );
}

export default function DashboardStats({ items }) {
  return (
    <div
      style={{
        display: "grid",
        gap: 12,
        gridTemplateColumns: "repeat(5, minmax(0, 1fr))",
      }}
    >
      {items.map((it) => (
        <StatCard key={it.title} {...it} />
      ))}
    </div>
  );
}
