import mongoose from "mongoose";
const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    description: { type: String, default: "" },
    // Price in PKR (whole rupees).
    price: { type: Number, required: true, min: 0 },
    compareAtPrice: { type: Number, min: 0 },
    category: { type: String, required: true, trim: true },
    image: { type: String, default: "" }, // URL or /images/… path
    stock: { type: Number, required: true, min: 0, default: 0 },
    lowStockAt: { type: Number, default: 5 },
    isActive: { type: Boolean, default: true },
    rating: { type: Number, default: 0, min: 0, max: 5 },
  },
  { timestamps: true }
);
productSchema.index({ name: "text", description: "text", category: "text" });
export default mongoose.model("Product", productSchema);
