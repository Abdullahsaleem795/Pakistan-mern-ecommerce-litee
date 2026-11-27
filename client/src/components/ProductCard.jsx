import { Link } from "react-router-dom";
import { pkr } from "../lib/money.js";
import { useCart } from "../context/CartContext.jsx";
export default function ProductCard({ product }) {
  const { add } = useCart();
  return (
    <div className="bg-white rounded-xl shadow overflow-hidden flex flex-col">
      <Link to={`/product/${product.slug}`}>
        <img src={product.image || "https://via.placeholder.com/600x400?text=Product"} alt={product.name} className="w-full h-44 object-cover" loading="lazy" />
      </Link>
      <div className="p-4 flex flex-col gap-2 flex-1">
        <span className="text-xs text-emerald-700 font-semibold">{product.category}</span>
        <Link to={`/product/${product.slug}`} className="font-semibold leading-snug">{product.name}</Link>
        <div className="flex gap-2 items-baseline">
          <span className="font-bold">{pkr(product.price)}</span>
          {product.compareAtPrice && <span className="text-sm text-slate-400 line-through">{pkr(product.compareAtPrice)}</span>}
        </div>
        <p className="text-xs text-slate-500">{product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}</p>
        <button disabled={product.stock === 0} onClick={() => add(product)} className="mt-auto bg-emerald-700 text-white rounded-lg py-2 disabled:opacity-40">Add to Cart</button>
      </div>
    </div>
  );
}
