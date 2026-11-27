import { useEffect, useState } from "react";
import { api } from "../lib/api.js";
import ProductCard from "../components/ProductCard.jsx";
export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [q, setQ] = useState(""); const [category, setCategory] = useState(""); const [sort, setSort] = useState("newest");
  const [error, setError] = useState("");
  const load = async () => {
    try {
      const params = new URLSearchParams({ sort, ...(q && { q }), ...(category && { category }) });
      const d = await api.products(`?${params}`);
      setProducts(d.products);
    } catch (e) { setError(e.message); }
  };
  useEffect(() => { api.categories().then((d) => setCategories(d.categories)).catch(() => {}); }, []);
  useEffect(() => { load(); }, [q, category, sort]);
  return (
    <main className="max-w-6xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold mb-1">Shop Pakistani products</h1>
      <p className="text-slate-600 mb-4 text-sm">Free delivery over Rs 5,000 · Prices in PKR · This is the FREE LITE version — checkout, COD and admin are in the full kit</p>
      <div className="flex gap-2 flex-wrap mb-6">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products…" className="border rounded-lg px-3 py-2 flex-1 min-w-40" />
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="border rounded-lg px-3 py-2"><option value="">All categories</option>{categories.map((c) => <option key={c} value={c}>{c}</option>)}</select>
        <select value={sort} onChange={(e) => setSort(e.target.value)} className="border rounded-lg px-3 py-2"><option value="newest">Newest</option><option value="priceAsc">Price: low to high</option><option value="priceDesc">Price: high to low</option><option value="name">Name A–Z</option></select>
      </div>
      {error && <p className="text-red-600 mb-4">Could not load products: {error} — is the API running? (see README)</p>}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {products.map((p) => <ProductCard key={p._id} product={p} />)}
      </div>
      {products.length === 0 && !error && <p className="text-slate-500 mt-6">No products found. Try clearing the search, or run the seed script.</p>}
    </main>
  );
}
