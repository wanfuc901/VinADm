export default function MovieForm() {
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <div>
        <div style={{ color: "var(--muted2)", fontSize: 12, letterSpacing: 1.2, textTransform: "uppercase" }}>
          Title
        </div>
        <input className="input" placeholder="Movie title..." />
      </div>

      <div style={{ display: "grid", gap: 12, gridTemplateColumns: "1fr 1fr" }}>
        <div>
          <div style={{ color: "var(--muted2)", fontSize: 12, letterSpacing: 1.2, textTransform: "uppercase" }}>
            Duration (min)
          </div>
          <input className="input" placeholder="120" />
        </div>

        <div>
          <div style={{ color: "var(--muted2)", fontSize: 12, letterSpacing: 1.2, textTransform: "uppercase" }}>
            Status
          </div>
          <select className="input" defaultValue="active">
            <option value="active">active</option>
            <option value="inactive">inactive</option>
          </select>
        </div>
      </div>

      <div>
        <div style={{ color: "var(--muted2)", fontSize: 12, letterSpacing: 1.2, textTransform: "uppercase" }}>
          Description
        </div>
        <textarea className="input" rows={4} placeholder="Short description..." />
      </div>
    </div>
  );
}
