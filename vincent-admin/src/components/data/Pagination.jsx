import Button from "../ui/Button";

export default function Pagination({ page, totalPages, onPrev, onNext }) {
  return (
    <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
      <Button size="sm" variant="ghost" onClick={onPrev} disabled={page <= 1}>Prev</Button>
      <span style={{ color: "var(--muted)", fontSize: 13 }}>
        {page} / {totalPages}
      </span>
      <Button size="sm" variant="ghost" onClick={onNext} disabled={page >= totalPages}>Next</Button>
    </div>
  );
}
