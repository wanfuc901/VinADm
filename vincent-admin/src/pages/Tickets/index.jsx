import { useMemo, useState } from "react";
import DataTable from "../../components/data/DataTable";

export default function Tickets() {
  const [status, setStatus] = useState("all");

  const columns = [
    { key: "id", label: "Ticket ID" },
    { key: "email", label: "Customer" },
    { key: "status", label: "Status", type: "badge" },
    { key: "total", label: "Total" },
  ];

  const data = [
    { id: "TK-0001", email: "a@x.com", status: "pending", total: "120,000₫" },
    { id: "TK-0002", email: "b@x.com", status: "success", total: "90,000₫" },
    { id: "TK-0003", email: "c@x.com", status: "paid", total: "150,000₫" },
  ];

  const rows = useMemo(() => {
    if (status === "all") return data;
    return data.filter((x) => x.status === status);
  }, [status]);

  return (
    <div style={{ display: "grid", gap: 14 }}>
      <div>
        <div style={{ fontSize: 26, fontWeight: 900 }}>Tickets</div>
        <div style={{ color: "var(--muted)", marginTop: 4 }}>Track booking & payment status.</div>
      </div>

      <DataTable
        title="Tickets List"
        columns={columns}
        rows={rows}
        rightSlot={
          <select className="input" style={{ width: 180 }} value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="all">all</option>
            <option value="pending">pending</option>
            <option value="paid">paid</option>
            <option value="success">success</option>
            <option value="fail">fail</option>
          </select>
        }
      />
    </div>
  );
}
