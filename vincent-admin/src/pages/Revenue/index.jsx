import Card from "../../components/ui/Card";
import BaseChart from "../../components/charts/BaseChart.jsx";

export default function Revenue() {
  return (
    <div style={{ display: "grid", gap: 14 }}>
      <div>
        <div style={{ fontSize: 26, fontWeight: 900 }}>Revenue</div>
        <div style={{ color: "var(--muted)", marginTop: 4 }}>Analytics (placeholder chart).</div>
      </div>

      <Card title="Monthly Revenue">
        <BaseChart />
      </Card>
    </div>
  );
}
