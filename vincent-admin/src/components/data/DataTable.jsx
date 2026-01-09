import Badge from "../ui/Badge";
import Button from "../ui/Button";

export default function DataTable({ title, columns, rows, rightSlot }) {
  return (
    <div className="card" style={{ borderRadius: 22, overflow: "hidden" }}>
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
        <div style={{ fontWeight: 800 }}>{title}</div>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          {rightSlot}
          <Button size="sm" variant="ghost">Export</Button>
        </div>
      </div>

      <div style={{ overflow: "auto" }}>
        <table className="table">
          <thead>
            <tr>
              {columns.map((c) => (
                <th key={c.key}>{c.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, idx) => (
              <tr key={idx}>
                {columns.map((c) => {
                  const val = r[c.key];
                  if (c.type === "badge") return <td key={c.key}><Badge tone={val}>{val}</Badge></td>;
                  return <td key={c.key}>{val}</td>;
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {!rows.length ? (
        <div style={{ padding: 16 }}>
          <Badge tone="muted">No data</Badge>
        </div>
      ) : null}
    </div>
  );
}
