import nodemailer from "nodemailer";
/**
 * Email via Nodemailer (free). If SMTP_* is not configured, emails are
 * logged to the console instead of sent — safe for local development.
 * Alternative: Resend — see README, "Email" section.
 */
let transporter = null;
function getTransporter() {
  if (transporter) return transporter;
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER) return null;
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });
  return transporter;
}
export async function sendEmail({ to, subject, html, text }) {
  const t = getTransporter();
  if (!t) {
    console.log(`[email:dev] To: ${to} | Subject: ${subject}\n${text || html}`);
    return { dev: true };
  }
  return t.sendMail({ from: process.env.EMAIL_FROM, to, subject, html, text });
}
export function verificationEmailLink(token) {
  return `${process.env.CLIENT_URL || "http://localhost:5173"}/verify-email?token=${token}`;
}
export function resetEmailLink(token) {
  return `${process.env.CLIENT_URL || "http://localhost:5173"}/reset-password?token=${token}`;
}
