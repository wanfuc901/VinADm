import clsx from "clsx";

export default function Button({
  children,
  onClick,
  disabled,
  variant = "primary",
  size = "md",
  type = "button",
  style,
}) {
  const base = "btnBase";
  const cls = clsx(base, `btn-${variant}`, `btn-${size}`, disabled && "btn-disabled");

  return (
    <button type={type} className={cls} onClick={onClick} disabled={disabled} style={style}>
      {children}
      <style>{css}</style>
    </button>
  );
}

const css = `
.btnBase{
  border: 1px solid var(--border);
  background: rgba(255,255,255,0.08);
  color: var(--text);
  border-radius: 14px;
  padding: 10px 14px;
  cursor: pointer;
  transition: all .16s ease;
  box-shadow: var(--shadow2);
}
.btnBase:hover{ background: rgba(255,255,255,0.12); transform: translateY(-1px); }
.btnBase:active{ transform: translateY(0px); opacity: .92; }
.btn-disabled{ opacity: .5; cursor: not-allowed; box-shadow: none; }

.btn-primary{
  background: rgba(255,255,255,0.92);
  color: rgba(0,0,0,0.88);
  border-color: rgba(255,255,255,0.25);
}
.btn-primary:hover{ background: rgba(255,255,255,0.88); }

.btn-ghost{
  background: rgba(255,255,255,0.06);
  color: var(--text);
}
.btn-ghost:hover{ background: rgba(255,255,255,0.10); }

.btn-sm{ padding: 8px 12px; border-radius: 12px; font-size: 13px; }
.btn-md{ padding: 10px 14px; border-radius: 14px; font-size: 14px; }
`;
