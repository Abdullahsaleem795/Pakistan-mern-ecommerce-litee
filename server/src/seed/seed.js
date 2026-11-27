/**
 * Seed the database with Pakistani demo products + demo customer account.
 * LITE version — no orders, no coupons, no admin account (paid kit only).
 *   npm run seed
 * WARNING: clears products and the demo customer first.
 */
import "dotenv/config";
import mongoose from "mongoose";
import User from "../models/User.js";
import Product from "../models/Product.js";
import { connectDB } from "../config/db.js";

const PRODUCTS = [
  { name: "Men's Embroidered Kurta — White", slug: "mens-embroidered-kurta-white", description: "Breathable cotton kurta with subtle chest embroidery. Perfect for Eid and weddings.", price: 3499, compareAtPrice: 4499, category: "Men's Fashion", stock: 24, image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=800&q=80" },
  { name: "Women's 3-Piece Lawn Suit — Floral", slug: "womens-3pc-lawn-floral", description: "Premium lawn 3-piece with printed dupatta. Sizes S–XL.", price: 4999, compareAtPrice: 6499, category: "Women's Fashion", stock: 18, image: "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=800&q=80" },
  { name: "Handmade Peshawari Chappal", slug: "peshawari-chappal", description: "Genuine leather Peshawari chappal, hand-stitched in Charsadda.", price: 5999, compareAtPrice: 7499, category: "Footwear", stock: 4, image: "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=800&q=80" },
  { name: "Ajrak Shawl — Sindhi Block Print", slug: "ajrak-shawl", description: "Traditional Ajrak block-print shawl, soft cotton. A gift that always lands.", price: 2499, category: "Accessories", stock: 30, image: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=800&q=80" },
  { name: "Cricket Bat — Kashmir Willow", slug: "cricket-bat-kashmir-willow", description: "Full-size Kashmir willow bat, knocked in and ready to play. Short handle.", price: 8999, compareAtPrice: 10999, category: "Sports", stock: 12, image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=800&q=80" },
  { name: "Blue Pottery Tea Set — Multan", slug: "blue-pottery-tea-set-multan", description: "Hand-painted Multani blue pottery tea set for 6. Each piece is unique.", price: 12999, category: "Home & Living", stock: 6, image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=800&q=80" },
  { name: "Wireless Earbuds Pro", slug: "wireless-earbuds-pro", description: "Bluetooth 5.3 earbuds with charging case, 24h total playtime. 7-day checking warranty.", price: 4499, compareAtPrice: 5999, category: "Electronics", stock: 40, image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80" },
  { name: "Himalayan Pink Salt Lamp", slug: "himalayan-pink-salt-lamp", description: "Natural Khewra pink salt lamp with wooden base and dimmer.", price: 2999, category: "Home & Living", stock: 3, image: "https://images.unsplash.com/photo-1512413914633-b5043f4041ea?w=800&q=80" },
  { name: "Men's Leather Wallet — Handmade", slug: "mens-leather-wallet", description: "Full-grain leather bifold wallet, 8 cards + 2 notes slots.", price: 1999, compareAtPrice: 2799, category: "Accessories", stock: 50, image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=800&q=80" },
  { name: "Kids' Shalwar Kameez Set", slug: "kids-shalwar-kameez-set", description: "Soft cotton shalwar kameez for ages 4–10. Machine washable.", price: 1799, category: "Kids", stock: 22, image: "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=800&q=80" },
];

async function seed() {
  await connectDB();
  await Promise.all([Product.deleteMany(), User.deleteMany({ email: "customer@shop.pk" })]);
  await Product.insertMany(PRODUCTS);
  await User.create([
    { name: "Demo Customer", email: "customer@shop.pk", password: "Customer123!", role: "customer", isVerified: true, city: "Karachi" },
  ]);
  console.log("Seeded 10 products, 1 demo account.");
  console.log("  Customer: customer@shop.pk / Customer123!");
  await mongoose.disconnect();
}
seed().catch((e) => { console.error(e); process.exit(1); });
