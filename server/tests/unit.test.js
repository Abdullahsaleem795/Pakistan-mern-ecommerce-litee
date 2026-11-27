/** Unit tests — no database needed. Run: npm test (in server/) */
import test from "node:test";
import assert from "node:assert/strict";
import { cartTotals, formatPKR } from "../src/utils/money.js";
import { makeToken, hashToken } from "../src/utils/tokens.js";
import bcrypt from "bcryptjs";

// --- Cart totals (LITE: no coupons) ---
test("cart totals: subtotal, free delivery over Rs 5,000", () => {
  const t = cartTotals([{ price: 3000, qty: 2 }]);
  assert.deepEqual(t, { subtotal: 6000, discount: 0, delivery: 0, total: 6000 });
});
test("cart totals: small order pays Rs 200 delivery", () => {
  const t = cartTotals([{ price: 1000, qty: 1 }]);
  assert.deepEqual(t, { subtotal: 1000, discount: 0, delivery: 200, total: 1200 });
});
test("cart totals: empty cart", () => {
  assert.deepEqual(cartTotals([]), { subtotal: 0, discount: 0, delivery: 0, total: 0 });
});
test("PKR formatting", () => {
  assert.match(formatPKR(4999), /4,999/);
});

// --- Auth helpers ---
test("password hashing: bcrypt round-trip", async () => {
  const hash = await bcrypt.hash("Customer123!", 12);
  assert.equal(await bcrypt.compare("Customer123!", hash), true);
  assert.equal(await bcrypt.compare("wrong-password", hash), false);
});
test("one-time tokens: raw token hashes, wrong token fails", () => {
  const { raw, hash } = makeToken();
  assert.equal(hashToken(raw), hash);
  assert.notEqual(hashToken("something-else"), hash);
  assert.equal(raw.length, 64); // 32 random bytes, hex
});
