export default function Skeleton({ height = 14, radius = 12 }) {
  return (
    <div
      style={{
        height,
        borderRadius: radius,
        border: "1px solid var(--border)",
        background:
          "linear-gradient(90deg, rgba(255,255,255,0.06), rgba(255,255,255,0.12), rgba(255,255,255,0.06))",
        backgroundSize: "200% 100%",
        animation: "sk 1.1s ease-in-out infinite",
      }}
    >
      <style>{`@keyframes sk { 0%{background-position: 0% 0%} 100%{background-position: 200% 0%} }`}</style>
    </div>
  );
}
