const BASE = import.meta.env.VITE_API_URL || "";
async function req(path, { method = "GET", body } = {}) {
  const res = await fetch(`${BASE}/api${path}`, {
    method,
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || `Request failed (${res.status})`);
  return data;
}
export const api = {
  get: (p) => req(p),
  post: (p, body) => req(p, { method: "POST", body }),
  config: () => req("/config"),
  products: (q = "") => req(`/products${q}`),
  product: (slug) => req(`/products/${slug}`),
  categories: () => req("/products/categories"),
};
