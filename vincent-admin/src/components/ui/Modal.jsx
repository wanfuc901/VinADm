import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

export default function Modal({ open, title, children, onClose, footer }) {
  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0,0,0,0.55)",
              zIndex: 50,
            }}
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            style={{
              position: "fixed",
              left: "50%",
              top: "50%",
              transform: "translate(-50%,-50%)",
              width: "min(720px, calc(100% - 28px))",
              zIndex: 60,
              borderRadius: 22,
              border: "1px solid var(--border)",
              background: "rgba(255,255,255,0.07)",
              boxShadow: "var(--shadow)",
              overflow: "hidden",
              backdropFilter: "blur(18px)",
            }}
          >
            <div
              style={{
                padding: "14px 16px",
                borderBottom: "1px solid var(--border)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
              }}
            >
              <div style={{ fontWeight: 900 }}>{title}</div>
              <button
                onClick={onClose}
                style={{
                  borderRadius: 12,
                  padding: 8,
                  border: "1px solid var(--border)",
                  background: "rgba(0,0,0,0.22)",
                  color: "var(--text)",
                  cursor: "pointer",
                }}
              >
                <X size={16} />
              </button>
            </div>

            <div style={{ padding: 16 }}>{children}</div>

            {footer ? (
              <div style={{ padding: 16, borderTop: "1px solid var(--border)" }}>
                {footer}
              </div>
            ) : null}
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  );
}
