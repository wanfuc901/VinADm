const tones = {
  pending: { bg: "rgba(255, 200, 0, 0.10)", bd: "rgba(255, 200, 0, 0.25)", tx: "rgba(255,255,255,0.88)" },
  paid: { bg: "rgba(0, 160, 255, 0.10)", bd: "rgba(0, 160, 255, 0.25)", tx: "rgba(255,255,255,0.88)" },
  success: { bg: "rgba(40, 200, 120, 0.10)", bd: "rgba(40, 200, 120, 0.25)", tx: "rgba(255,255,255,0.88)" },
  fail: { bg: "rgba(255, 90, 90, 0.10)", bd: "rgba(255, 90, 90, 0.25)", tx: "rgba(255,255,255,0.88)" },
  active: { bg: "rgba(40, 200, 120, 0.10)", bd: "rgba(40, 200, 120, 0.25)", tx: "rgba(255,255,255,0.88)" },
  inactive: { bg: "rgba(255, 90, 90, 0.10)", bd: "rgba(255, 90, 90, 0.25)", tx: "rgba(255,255,255,0.88)" },
  muted: { bg: "rgba(255,255,255,0.06)", bd: "rgba(255,255,255,0.12)", tx: "rgba(255,255,255,0.70)" },
};

export default function Badge({ children, tone = "muted" }) {
  const t = tones[tone] || tones.muted;

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        padding: "6px 10px",
        borderRadius: 999,
        border: `1px solid ${t.bd}`,
        background: t.bg,
        color: t.tx,
        fontSize: 12,
        fontWeight: 700,
      }}
    >
      {children}
    </span>
  );
}
