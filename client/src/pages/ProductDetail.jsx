import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../lib/api.js";
import { pkr } from "../lib/money.js";
import { useCart } from "../context/CartContext.jsx";
export default function ProductDetail() {
  const { slug } = useParams();
  const [p, setP] = useState(null); const [error, setError] = useState("");
  const { add } = useCart();
  useEffect(() => { api.product(slug).then((d) => setP(d.product)).catch((e) => setError(e.message)); }, [slug]);
  if (error) return <p className="p-6 text-red-600">{error}</p>;
  if (!p) return <p className="p-6">Loading…</p>;
  return (
    <main className="max-w-4xl mx-auto px-4 py-6 grid md:grid-cols-2 gap-6">
      <img src={p.image} alt={p.name} className="w-full rounded-xl object-cover" />
      <div>
        <span className="text-sm text-emerald-700 font-semibold">{p.category}</span>
        <h1 className="text-2xl font-bold mt-1">{p.name}</h1>
        <p className="text-2xl font-bold mt-3">{pkr(p.price)} {p.compareAtPrice && <span className="text-base text-slate-400 line-through">{pkr(p.compareAtPrice)}</span>}</p>
        <p className="text-slate-600 mt-3">{p.description}</p>
        <p className="text-sm mt-3">{p.stock > 0 ? `${p.stock} in stock` : "Out of stock"}</p>
        <button disabled={p.stock === 0} onClick={() => add(p)} className="mt-4 bg-emerald-700 text-white rounded-lg px-6 py-3 disabled:opacity-40">Add to Cart</button>
        <p className="text-xs text-slate-500 mt-4">Delivery across Pakistan · Prices in PKR · Checkout is in the full kit</p>
      </div>
    </main>
  );
}
