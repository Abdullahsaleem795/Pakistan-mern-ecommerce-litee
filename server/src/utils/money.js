/** Money helpers — all prices are stored in PKR as whole rupees (integers).
 * LITE version: no coupons (coupons are in the paid kit). */
export function formatPKR(amount) {
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0,
  }).format(amount);
}

/** Cart totals: items [{price, qty}]. Free delivery over Rs 5,000. */
export function cartTotals(items, deliveryFee = 200) {
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const delivery = subtotal >= 5000 || subtotal === 0 ? 0 : deliveryFee;
  return { subtotal, discount: 0, delivery, total: subtotal + delivery };
}
