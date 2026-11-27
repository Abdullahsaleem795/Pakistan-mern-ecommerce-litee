import { createContext, useContext, useEffect, useState } from "react";
const Ctx = createContext(null);
export function CartProvider({ children }) {
  const [items, setItems] = useState(() => { try { return JSON.parse(localStorage.getItem("cart") || "[]"); } catch { return []; } });
  useEffect(() => localStorage.setItem("cart", JSON.stringify(items)), [items]);
  const add = (product, qty = 1) => setItems((prev) => {
    const found = prev.find((i) => i.productId === product._id);
    if (found) return prev.map((i) => i.productId === product._id ? { ...i, qty: Math.min(i.qty + qty, product.stock) } : i);
    return [...prev, { productId: product._id, name: product.name, price: product.price, image: product.image, slug: product.slug, qty }];
  });
  const setQty = (id, qty) => setItems((prev) => qty <= 0 ? prev.filter((i) => i.productId !== id) : prev.map((i) => i.productId === id ? { ...i, qty } : i));
  const remove = (id) => setItems((prev) => prev.filter((i) => i.productId !== id));
  const clear = () => setItems([]);
  const count = items.reduce((s, i) => s + i.qty, 0);
  return <Ctx.Provider value={{ items, add, setQty, remove, clear, count }}>{children}</Ctx.Provider>;
}
export const useCart = () => useContext(Ctx);
