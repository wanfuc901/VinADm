export default function Loading({ label = "Loading..." }) {
  return (
    <div className="card" style={{ borderRadius: 22 }}>
      <div className="cardInner" style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <span
          style={{
            width: 14,
            height: 14,
            borderRadius: 999,
            border: "2px solid rgba(255,255,255,0.25)",
            borderTopColor: "rgba(255,255,255,0.85)",
            display: "inline-block",
            animation: "spin 0.8s linear infinite",
          }}
        />
        <div style={{ color: "var(--muted)" }}>{label}</div>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg);} }`}</style>
    </div>
  );
}
