import express from "express";
import crypto from "crypto";
import { body, validationResult } from "express-validator";
import User from "../models/User.js";
import { signAccess, signRefresh, verifyRefresh } from "../utils/jwt.js";
import { makeToken, hashToken } from "../utils/tokens.js";
import { sendEmail, verificationEmailLink, resetEmailLink } from "../utils/email.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();
const check = (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) { res.status(400).json({ message: "Invalid input", errors: errors.array() }); return true; }
  return false;
};
// Cookies: http-only, SameSite, Secure in production. Refresh token lives 7 days.
function setAuthCookies(res, user) {
  const isProd = process.env.NODE_ENV === "production";
  res.cookie("accessToken", signAccess(user), { httpOnly: true, sameSite: "lax", secure: isProd, maxAge: 15 * 60 * 1000 });
  const refresh = signRefresh(user);
  res.cookie("refreshToken", refresh, { httpOnly: true, sameSite: "lax", secure: isProd, maxAge: 7 * 24 * 60 * 60 * 1000, path: "/api/auth" });
  return refresh;
}
async function storeRefresh(user, refresh) {
  user.refreshTokens.push(crypto.createHash("sha256").update(refresh).digest("hex"));
  if (user.refreshTokens.length > 5) user.refreshTokens = user.refreshTokens.slice(-5);
  await user.save();
}

router.post("/register",
  body("name").trim().notEmpty(), body("email").isEmail().normalizeEmail(),
  body("password").isLength({ min: 8 }),
  async (req, res) => {
    if (check(req, res)) return;
    const { name, email, password, phone, city } = req.body;
    if (await User.findOne({ email })) return res.status(400).json({ message: "Email already registered" });
    const user = await User.create({ name, email, password, phone, city });
    const { raw, hash } = makeToken();
    user.emailVerifyToken = hash;
    user.emailVerifyExpires = new Date(Date.now() + 24 * 60 * 60 * 1000);
    await user.save();
    await sendEmail({ to: email, subject: "Verify your email", text: `Verify your account: ${verificationEmailLink(raw)}`, html: `<p>Verify your account: <a href="${verificationEmailLink(raw)}">Verify email</a></p>` });
    res.status(201).json({ message: "Registered. Check your email to verify your account." });
  });

router.get("/verify-email", async (req, res) => {
  const user = await User.findOne({ emailVerifyToken: hashToken(req.query.token || ""), emailVerifyExpires: { $gt: new Date() } });
  if (!user) return res.status(400).json({ message: "Verification link is invalid or expired" });
  user.isVerified = true; user.emailVerifyToken = undefined; user.emailVerifyExpires = undefined;
  await user.save();
  res.json({ message: "Email verified — you can now log in." });
});

router.post("/login",
  body("email").isEmail(), body("password").notEmpty(),
  async (req, res) => {
    if (check(req, res)) return;
    const user = await User.findOne({ email: req.body.email }).select("+password");
    if (!user || !(await user.comparePassword(req.body.password))) {
      return res.status(401).json({ message: "Invalid email or password" });
    }
    const refresh = setAuthCookies(res, user);
    await storeRefresh(user, refresh);
    res.json({ user: { id: user._id, name: user.name, email: user.email, role: user.role, isVerified: user.isVerified } });
  });

router.post("/refresh", async (req, res) => {
  const token = req.cookies?.refreshToken;
  if (!token) return res.status(401).json({ message: "No refresh token" });
  try {
    const decoded = verifyRefresh(token);
    const user = await User.findById(decoded.id);
    const hashed = crypto.createHash("sha256").update(token).digest("hex");
    if (!user || !user.refreshTokens.includes(hashed)) return res.status(401).json({ message: "Invalid refresh token" });
    // Rotate: remove the old token, issue a new pair.
    user.refreshTokens = user.refreshTokens.filter((t) => t !== hashed);
    const refresh = setAuthCookies(res, user);
    await storeRefresh(user, refresh);
    res.json({ ok: true });
  } catch { return res.status(401).json({ message: "Refresh token expired" }); }
});

router.post("/logout", protect, async (req, res) => {
  const token = req.cookies?.refreshToken;
  if (token) {
    const hashed = crypto.createHash("sha256").update(token).digest("hex");
    req.user.refreshTokens = req.user.refreshTokens.filter((t) => t !== hashed);
    await req.user.save();
  }
  res.clearCookie("accessToken"); res.clearCookie("refreshToken", { path: "/api/auth" });
  res.json({ message: "Logged out" });
});

router.post("/forgot-password", body("email").isEmail(), async (req, res) => {
  if (check(req, res)) return;
  const user = await User.findOne({ email: req.body.email });
  // Always reply the same way — do not reveal whether the email exists.
  if (user) {
    const { raw, hash } = makeToken();
    user.passwordResetToken = hash;
    user.passwordResetExpires = new Date(Date.now() + 60 * 60 * 1000); // 1 hour
    await user.save();
    await sendEmail({ to: user.email, subject: "Reset your password", text: `Reset link (valid 1 hour): ${resetEmailLink(raw)}`, html: `<p>Reset link (valid 1 hour): <a href="${resetEmailLink(raw)}">Reset password</a></p>` });
  }
  res.json({ message: "If that email is registered, a reset link has been sent." });
});

router.post("/reset-password", body("password").isLength({ min: 8 }), async (req, res) => {
  if (check(req, res)) return;
  const user = await User.findOne({ passwordResetToken: hashToken(req.query.token || ""), passwordResetExpires: { $gt: new Date() } });
  if (!user) return res.status(400).json({ message: "Reset link is invalid or expired" });
  user.password = req.body.password; // hashed by pre-save hook
  user.passwordResetToken = undefined; user.passwordResetExpires = undefined;
  user.refreshTokens = []; // log out everywhere after a reset
  await user.save();
  res.json({ message: "Password reset — please log in." });
});

router.get("/me", protect, (req, res) => {
  res.json({ user: { id: req.user._id, name: req.user.name, email: req.user.email, role: req.user.role, isVerified: req.user.isVerified } });
});
export default router;
