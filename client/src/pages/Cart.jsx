import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { pkr, cartTotals } from "../lib/money.js";
export default function Cart() {
  const { items, setQty, remove } = useCart();
  const t = cartTotals(items);
  if (items.length === 0) return <main className="max-w-4xl mx-auto px-4 py-10"><h1 className="text-xl font-bold">Your cart is empty</h1><Link to="/" className="text-emerald-700 underline">Browse products</Link></main>;
  return (
    <main className="max-w-4xl mx-auto px-4 py-6">
      <h1 className="text-xl font-bold mb-4">Your Cart</h1>
      {items.map((i) => (
        <div key={i.productId} className="bg-white rounded-lg p-3 mb-2 flex items-center gap-3">
          <img src={i.image} alt="" className="w-16 h-16 object-cover rounded" />
          <div className="flex-1"><Link to={`/product/${i.slug}`} className="font-semibold">{i.name}</Link><p className="text-sm text-slate-500">{pkr(i.price)} each</p></div>
          <input type="number" min="1" value={i.qty} onChange={(e) => setQty(i.productId, +e.target.value)} className="w-16 border rounded px-2 py-1" />
          <span className="font-semibold w-24 text-right">{pkr(i.price * i.qty)}</span>
          <button onClick={() => remove(i.productId)} className="text-red-600 text-sm">Remove</button>
        </div>
      ))}
      <div className="bg-white rounded-lg p-4 mt-4 space-y-1">
        <p className="flex justify-between"><span>Subtotal</span><span>{pkr(t.subtotal)}</span></p>
        <p className="flex justify-between"><span>Delivery {t.delivery === 0 ? "(free over Rs 5,000)" : ""}</span><span>{t.delivery === 0 ? "Free" : pkr(t.delivery)}</span></p>
        <p className="flex justify-between font-bold text-lg"><span>Total</span><span>{pkr(t.total)}</span></p>
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mt-2 text-sm">
          <p className="font-semibold">Checkout is not included in this FREE LITE version.</p>
          <p className="text-slate-600 mt-1">Get the full kit — COD checkout, JazzCash / Easypaisa manual payment, WhatsApp ordering, admin dashboard, coupons and order tracking — for $49:</p>
          <a href="https://saleemcraft43.gumroad.com/l/jtplf" target="_blank" rel="noreferrer" className="block text-center bg-emerald-700 text-white rounded-lg py-3 mt-3">Get the full kit — $49 on Gumroad</a>
        </div>
      </div>
    </main>
  );
}
