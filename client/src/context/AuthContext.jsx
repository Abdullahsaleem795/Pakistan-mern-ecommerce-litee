import { createContext, useContext, useEffect, useState } from "react";
import { api } from "../lib/api.js";
const Ctx = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    api.get("/auth/me").then((d) => setUser(d.user)).catch(() => setUser(null)).finally(() => setLoading(false));
  }, []);
  const login = async (email, password) => { const d = await api.post("/auth/login", { email, password }); setUser(d.user); return d; };
  const register = (data) => api.post("/auth/register", data);
  const logout = async () => { await api.post("/auth/logout", {}); setUser(null); };
  return <Ctx.Provider value={{ user, loading, login, register, logout }}>{children}</Ctx.Provider>;
}
export const useAuth = () => useContext(Ctx);
