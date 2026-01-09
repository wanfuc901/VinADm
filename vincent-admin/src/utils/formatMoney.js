export function formatMoney(v) {
  const n = Number(v || 0);
  return n.toLocaleString("vi-VN") + "₫";
}
