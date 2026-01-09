import Button from "../ui/Button";

export default function EmptyState({ title = "No data", desc = "Nothing to show here.", actionLabel, onAction }) {
  return (
    <div className="card" style={{ borderRadius: 22 }}>
      <div className="cardInner">
        <div style={{ fontWeight: 900, fontSize: 16 }}>{title}</div>
        <div style={{ color: "var(--muted)", marginTop: 6 }}>{desc}</div>
        {actionLabel ? (
          <div style={{ marginTop: 14 }}>
            <Button onClick={onAction}>{actionLabel}</Button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
