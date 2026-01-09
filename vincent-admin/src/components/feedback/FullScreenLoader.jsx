import { motion } from "framer-motion";

export default function FullScreenLoader({
  text = "Loading…",
  overlay = true,
}) {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        display: "grid",
        placeItems: "center",
        background: overlay
          ? "rgba(0,0,0,0.35)"
          : "transparent",
        backdropFilter: overlay ? "blur(12px)" : "none",
        WebkitBackdropFilter: overlay ? "blur(12px)" : "none",
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        style={{
          padding: "26px 30px",
          borderRadius: 18,
          background: "rgba(255,255,255,0.08)",
          boxShadow: "0 30px 60px rgba(0,0,0,0.45)",
          display: "grid",
          gap: 16,
          justifyItems: "center",
          minWidth: 220,
        }}
      >
        <div className="mac-spinner" />

        <div
          style={{
            fontSize: 13,
            color: "var(--muted)",
            letterSpacing: 0.3,
          }}
        >
          {text}
        </div>
      </motion.div>
    </div>
  );
}
