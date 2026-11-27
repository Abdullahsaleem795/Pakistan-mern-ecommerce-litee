import express from "express";
import Product from "../models/Product.js";
const router = express.Router();

// Public: catalogue with search / filter / sort / pagination.
router.get("/", async (req, res) => {
  const { q, category, min, max, sort = "newest", page = 1, limit = 12 } = req.query;
  const filter = { isActive: true };
  if (category) filter.category = category;
  if (min || max) filter.price = { ...(min ? { $gte: +min } : {}), ...(max ? { $lte: +max } : {}) };
  if (q) filter.$text = { $search: q };
  const sortMap = { newest: { createdAt: -1 }, priceAsc: { price: 1 }, priceDesc: { price: -1 }, name: { name: 1 } };
  const [products, total] = await Promise.all([
    Product.find(filter).sort(sortMap[sort] || sortMap.newest).skip((+page - 1) * +limit).limit(+limit),
    Product.countDocuments(filter),
  ]);
  res.json({ products, total, page: +page, pages: Math.ceil(total / +limit) });
});
router.get("/categories", async (_req, res) => {
  res.json({ categories: await Product.distinct("category", { isActive: true }) });
});
router.get("/:slug", async (req, res) => {
  const p = await Product.findOne({ slug: req.params.slug, isActive: true });
  if (!p) return res.status(404).json({ message: "Product not found" });
  res.json({ product: p });
});
export default router;
