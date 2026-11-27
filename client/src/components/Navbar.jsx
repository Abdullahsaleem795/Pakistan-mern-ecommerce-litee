import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { useCart } from "../context/CartContext.jsx";
export default function Navbar({ shopName }) {
  const { user, logout } = useAuth();
  const { count } = useCart();
  return (
    <header className="bg-emerald-900 text-white sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-4 flex-wrap">
        <Link to="/" className="font-bold text-lg">{shopName || "Pakistan Shop"}</Link>
        <nav className="flex gap-4 text-sm flex-1">
          <Link to="/">Shop</Link>
        </nav>
        <Link to="/cart" className="text-sm">Cart ({count})</Link>
        {user ? (<><span className="text-sm hidden sm:inline">{user.name}</span><button onClick={logout} className="text-sm underline">Logout</button></>) : (<Link to="/login" className="text-sm underline">Login</Link>)}
      </div>
    </header>
  );
}
