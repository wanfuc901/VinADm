export default function Card({ title, subtitle, right, children }) {
  return (
    <div className="card" style={{ borderRadius: 22 }}>
      {(title || right) ? (
        <div
          style={{
            padding: "14px 16px",
            borderBottom: "1px solid var(--border)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
          }}
        >
          <div>
            <div style={{ fontWeight: 900 }}>{title}</div>
            {subtitle ? <div style={{ color: "var(--muted)", fontSize: 13 }}>{subtitle}</div> : null}
          </div>
          {right}
        </div>
      ) : null}
      <div className="cardInner">{children}</div>
    </div>
  );
}
