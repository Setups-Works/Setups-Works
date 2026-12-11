// Email notifications, sent only when SMTP_HOST, SMTP_USER and SMTP_PASS are set. Failure is never fatal.
import nodemailer from "nodemailer";

export const mailReady = () => Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function notify(opts: {
  to: string; subject: string; rows: [string, string][]; replyTo?: { name: string; email: string };
  attachments?: { filename: string; content: Buffer }[];
}) {
  const { SMTP_HOST, SMTP_USER, SMTP_PASS, SMTP_PORT, SMTP_FROM } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return false;
  const port = Number(SMTP_PORT) || 465;
  const shown = opts.rows.filter(([, v]) => v);
  try {
    await nodemailer.createTransport({ host: SMTP_HOST, port, secure: port === 465, auth: { user: SMTP_USER, pass: SMTP_PASS } }).sendMail({
      from: SMTP_FROM || `"Setups Works" <${SMTP_USER}>`,
      to: opts.to,
      replyTo: opts.replyTo && `"${opts.replyTo.name.replace(/"/g, "")}" <${opts.replyTo.email}>`,
      subject: opts.subject,
      text: shown.map(([k, v]) => `${k}: ${v}`).join("\n\n"),
      html: `<table cellpadding="8" style="font-family:system-ui,sans-serif;font-size:14px;border-collapse:collapse">${shown.map(([k, v]) => `<tr><td style="vertical-align:top;color:#666;white-space:nowrap">${esc(k)}</td><td style="white-space:pre-wrap">${esc(v)}</td></tr>`).join("")}</table>`,
      attachments: opts.attachments,
    });
    return true;
  } catch (err) {
    console.error("notify: could not send", err);
    return false;
  }
}
