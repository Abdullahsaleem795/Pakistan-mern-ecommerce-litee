export const pkr = (n) =>
  new Intl.NumberFormat("en-PK", { style: "currency", currency: "PKR", maximumFractionDigits: 0 }).format(n);
// LITE version: no coupons (coupons are in the paid kit).
export function cartTotals(items) {
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const delivery = subtotal >= 5000 || subtotal === 0 ? 0 : 200;
  return { subtotal, discount: 0, delivery, total: subtotal + delivery };
}
