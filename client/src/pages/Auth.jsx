import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
export function Login() {
  const [email, setEmail] = useState(""); const [password, setPassword] = useState(""); const [error, setError] = useState("");
  const { login } = useAuth(); const navigate = useNavigate();
  const submit = async (e) => { e.preventDefault(); try { await login(email, password); navigate("/"); } catch (err) { setError(err.message); } };
  return (
    <main className="max-w-sm mx-auto px-4 py-10">
      <h1 className="text-xl font-bold mb-4">Login</h1>
      {error && <p className="text-red-600 mb-2">{error}</p>}
      <form onSubmit={submit} className="bg-white rounded-xl p-4 space-y-3">
        <input type="email" required placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border rounded-lg px-3 py-2" />
        <input type="password" required placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full border rounded-lg px-3 py-2" />
        <button className="w-full bg-emerald-700 text-white rounded-lg py-2">Login</button>
      </form>
      <p className="text-sm mt-3">No account? <Link to="/register" className="text-emerald-700 underline">Register</Link></p>
      <p className="text-xs text-slate-500 mt-2">Demo: customer@shop.pk / Customer123! (after seeding)</p>
    </main>
  );
}
export function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "", phone: "", city: "" });
  const [msg, setMsg] = useState(""); const [error, setError] = useState("");
  const { register } = useAuth();
  const submit = async (e) => { e.preventDefault(); try { const d = await register(form); setMsg(d.message); } catch (err) { setError(err.message); } };
  return (
    <main className="max-w-sm mx-auto px-4 py-10">
      <h1 className="text-xl font-bold mb-4">Create Account</h1>
      {msg && <p className="text-emerald-700 mb-2">{msg}</p>}{error && <p className="text-red-600 mb-2">{error}</p>}
      <form onSubmit={submit} className="bg-white rounded-xl p-4 space-y-3">
        <input required placeholder="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
        <input type="email" required placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
        <input type="password" required minLength={8} placeholder="Password (8+ characters)" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
        <input placeholder="Phone (e.g. 03001234567)" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
        <input placeholder="City" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
        <button className="w-full bg-emerald-700 text-white rounded-lg py-2">Register</button>
      </form>
      <p className="text-sm mt-3">Already have an account? <Link to="/login" className="text-emerald-700 underline">Login</Link></p>
    </main>
  );
}
