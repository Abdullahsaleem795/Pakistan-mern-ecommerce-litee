import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/auth.js";
import productRoutes from "./routes/products.js";
import { errorHandler, notFound } from "./middleware/errorHandler.js";

export const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173", credentials: true }));
app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());

app.get("/api/health", (_req, res) => res.json({ ok: true, shop: process.env.SHOP_NAME || "Pakistan Shop", time: new Date().toISOString() }));
app.get("/api/config", (_req, res) => res.json({
  shopName: process.env.SHOP_NAME || "My Pakistan Shop",
}));
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
// Only start the listener when run directly (so tests can import `app`).
if (process.env.NODE_ENV !== "test") {
  connectDB()
    .then(() => app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`)))
    .catch((err) => { console.error("Failed to start:", err.message); process.exit(1); });
}
