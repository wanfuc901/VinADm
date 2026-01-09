import Card from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";

export default function DashboardRealtime() {
  const items = [
    { text: "Seat locked: A1", tone: "paid" },
    { text: "New order created", tone: "pending" },
    { text: "Payment success", tone: "success" },
  ];

  return (
    <Card title="Realtime Activity" subtitle="Socket.IO ready">
      <div style={{ display: "grid", gap: 10 }}>
        {items.map((x, i) => (
          <div
            key={i}
            className="card"
            style={{
              borderRadius: 18,
              padding: "10px 12px",
              background: "rgba(0,0,0,0.22)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 10,
            }}
          >
            <div style={{ fontWeight: 700 }}>{x.text}</div>
            <Badge tone={x.tone}>{x.tone}</Badge>
          </div>
        ))}
      </div>
    </Card>
  );
}
