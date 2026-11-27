import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";
import { AuthProvider } from "./context/AuthContext.jsx";
import { CartProvider } from "./context/CartContext.jsx";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import ProductDetail from "./pages/ProductDetail.jsx";
import Cart from "./pages/Cart.jsx";
import { Login, Register } from "./pages/Auth.jsx";
import { api } from "./lib/api.js";
export default function App() {
  const [shopName, setShopName] = useState("Pakistan Shop");
  useEffect(() => { api.config().then((c) => setShopName(c.shopName)).catch(() => {}); }, []);
  return (
    <AuthProvider><CartProvider>
      <BrowserRouter>
        <Navbar shopName={shopName} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:slug" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<p className="p-6">Page not found — <a href="/" className="underline">go home</a></p>} />
        </Routes>
        <footer className="text-center text-xs text-slate-400 py-6">FREE LITE version — storefront, catalogue, cart and auth only. Full kit (checkout, COD, JazzCash/Easypaisa, WhatsApp orders, admin dashboard): saleemcraft43.gumroad.com/l/jtplf</footer>
      </BrowserRouter>
    </CartProvider></AuthProvider>
  );
}
