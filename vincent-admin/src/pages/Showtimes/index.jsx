import Card from "../../components/ui/Card";
import EmptyState from "../../components/feedback/EmptyState";

export default function Showtimes() {
  return (
    <div style={{ display: "grid", gap: 14 }}>
      <div>
        <div style={{ fontSize: 26, fontWeight: 900 }}>Showtimes</div>
        <div style={{ color: "var(--muted)", marginTop: 4 }}>Schedule management (placeholder).</div>
      </div>

      <Card title="Showtimes">
        <EmptyState title="No showtimes wired" desc="Next: connect API then render table & forms." />
      </Card>
    </div>
  );
}
