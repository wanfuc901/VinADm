import { useMemo, useState } from "react";
import Button from "../../components/ui/Button";
import DataTable from "../../components/data/DataTable";
import MovieModal from "./MovieModal";

export default function Movies() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");

  const columns = [
    { key: "id", label: "ID" },
    { key: "title", label: "Title" },
    { key: "status", label: "Status", type: "badge" },
    { key: "updated", label: "Updated" },
  ];

  const data = [
    { id: 1, title: "Interstellar", status: "active", updated: "2026-01-07" },
    { id: 2, title: "Dune", status: "inactive", updated: "2026-01-03" },
  ];

  const rows = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return data;
    return data.filter((x) => String(x.title).toLowerCase().includes(s));
  }, [q]);

  return (
    <div style={{ display: "grid", gap: 14 }}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "end" }}>
        <div>
          <div style={{ fontSize: 26, fontWeight: 900 }}>Movies</div>
          <div style={{ color: "var(--muted)", marginTop: 4 }}>Manage your catalog.</div>
        </div>
        <Button onClick={() => setOpen(true)}>+ Add Movie</Button>
      </div>

      <DataTable
        title="Movies List"
        columns={columns}
        rows={rows}
        rightSlot={
          <input
            className="input"
            style={{ width: 260 }}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Filter by title..."
          />
        }
      />

      <MovieModal open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
