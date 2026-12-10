import { NextResponse } from "next/server";
import { Resend } from "resend";
import { isDatabaseConfigured, saveMessage } from "@/lib/db";

export const runtime = "nodejs";

const TO_EMAIL = process.env.CONTACT_TO_EMAIL || "bahatipatrick87@gmail.com";
const FROM_EMAIL = process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

type Fields = { name: string; email: string; subject: string; message: string };

async function sendEmail(fields: Fields) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return { attempted: false, ok: false };

  const name = escapeHtml(fields.name) || "Someone";
  const email = escapeHtml(fields.email);
  const subject = escapeHtml(fields.subject) || "New message from your website";
  const replyHref = fields.email
    ? `mailto:${encodeURIComponent(fields.email)}?subject=${encodeURIComponent(`Re: ${fields.subject || "your message"}`)}`
    : "";

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: TO_EMAIL,
      replyTo: fields.email || undefined,
      subject: `[Portfolio] ${fields.subject || `New message from ${fields.name || "your website"}`}`,
      text: [
        `New message from your portfolio website`,
        ``,
        `Name: ${fields.name || "-"}`,
        `Email: ${fields.email || "-"}`,
        `Subject: ${fields.subject || "-"}`,
        ``,
        fields.message,
        ``,
        `Reply to this email to answer ${fields.name || "them"} directly.`,
      ].join("\n"),
      html: `
        <div style="font-family: -apple-system, Segoe UI, Roboto, sans-serif; background:#f6f8fc; padding:24px;">
          <div style="max-width:560px; margin:0 auto; background:#ffffff; border:1px solid #e2e8f0; border-radius:14px; overflow:hidden;">
            <div style="background:#13285b; color:#ffffff; padding:18px 24px;">
              <div style="font-size:12px; letter-spacing:2px; text-transform:uppercase; opacity:.8;">Portfolio website</div>
              <div style="font-size:18px; font-weight:700; margin-top:4px;">New message from ${name}</div>
            </div>
            <div style="padding:22px 24px; font-size:15px; line-height:1.6; color:#0f172a;">
              <p style="margin:0 0 4px;"><strong>Subject:</strong> ${subject}</p>
              <p style="margin:0 0 16px;"><strong>Email:</strong> ${email || "not provided"}</p>
              <div style="white-space:pre-wrap; background:#f1f4fa; border-radius:10px; padding:14px 16px;">${escapeHtml(fields.message)}</div>
              ${
                replyHref
                  ? `<p style="margin:20px 0 0;"><a href="${replyHref}" style="display:inline-block; background:#1e3a8a; color:#ffffff; text-decoration:none; padding:10px 18px; border-radius:999px; font-weight:600;">Reply to ${name}</a></p>`
                  : ""
              }
            </div>
          </div>
          <p style="text-align:center; font-size:12px; color:#64748b; margin:14px 0 0;">Also saved in your website inbox at /admin.</p>
        </div>
      `,
    });
    if (error) {
      console.error("Resend error:", error);
      return { attempted: true, ok: false };
    }
    return { attempted: true, ok: true };
  } catch (err) {
    console.error("Resend threw:", err);
    return { attempted: true, ok: false };
  }
}

/**
 * Optional instant phone alert through a Telegram bot (free).
 * Enabled only when TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID are set.
 */
async function sendTelegram(fields: Fields) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return { attempted: false, ok: false };

  const text = [
    `📬 New portfolio message`,
    `From: ${fields.name || "-"}${fields.email ? ` <${fields.email}>` : ""}`,
    fields.subject ? `Subject: ${fields.subject}` : "",
    ``,
    fields.message.length > 3000 ? `${fields.message.slice(0, 3000)}…` : fields.message,
  ]
    .filter((line, i) => line !== "" || i === 3)
    .join("\n");

  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text, disable_web_page_preview: true }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      console.error("Telegram error:", res.status, await res.text().catch(() => ""));
      return { attempted: true, ok: false };
    }
    return { attempted: true, ok: true };
  } catch (err) {
    console.error("Telegram threw:", err);
    return { attempted: true, ok: false };
  }
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  const { name, email, subject, message, hpField } = (body ?? {}) as Record<string, unknown>;

  // Honeypot: bots fill hidden fields, real visitors leave it blank.
  if (typeof hpField === "string" && hpField.trim() !== "") {
    console.warn("Contact form: honeypot field was filled, treating as bot submission.");
    return NextResponse.json({ ok: true });
  }

  const nameStr = typeof name === "string" ? name.trim().slice(0, 200) : "";
  const emailStr = typeof email === "string" ? email.trim().slice(0, 200) : "";
  const subjectStr = typeof subject === "string" ? subject.trim().slice(0, 200) : "";
  const messageStr = typeof message === "string" ? message.trim().slice(0, 5000) : "";

  if (!messageStr) {
    return NextResponse.json({ ok: false, error: "Message is required." }, { status: 400 });
  }
  if (emailStr && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailStr)) {
    return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
  }

  const hasTelegram = Boolean(process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID);
  if (!isDatabaseConfigured && !process.env.RESEND_API_KEY && !hasTelegram) {
    console.error("Contact form has no delivery method: no database and no RESEND_API_KEY configured.");
    return NextResponse.json(
      { ok: false, error: "The contact form isn't fully set up yet. Please email directly instead." },
      { status: 500 },
    );
  }

  const fields = { name: nameStr, email: emailStr, subject: subjectStr, message: messageStr };

  // Notify first (in parallel) so we know whether to mark the stored row as emailed.
  const [emailResult, telegramResult] = await Promise.all([sendEmail(fields), sendTelegram(fields)]);

  let saved = null;
  try {
    saved = await saveMessage({ ...fields, emailed: emailResult.ok });
  } catch (err) {
    // Never let a database hiccup hide a message that was already emailed —
    // but always log it loudly, since this is the one path where a visitor
    // sees "sent" while the message silently fails to reach the inbox.
    console.error(
      `Failed to save message to database (from ${fields.email || "unknown"}, emailed=${emailResult.ok}):`,
      err,
    );
  }

  // Success if the message was captured by at least one channel.
  if (saved || emailResult.ok || telegramResult.ok) {
    return NextResponse.json({
      ok: true,
      stored: Boolean(saved),
      emailed: emailResult.ok,
      phoneAlert: telegramResult.ok,
    });
  }

  return NextResponse.json(
    { ok: false, error: "Could not send your message. Please try again shortly, or email directly." },
    { status: 502 },
  );
}
