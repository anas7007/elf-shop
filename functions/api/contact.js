/* POST /api/contact — contact form → email to the store owner. { name, email, phone, subject, message } */
import { json, readJson, clean, esc, ensureSchema, clientKey, rateLimit, sendEmail, errorResponse } from "../_lib/shop.js";

export async function onRequest({ request, env }) {
  if (request.method !== "POST") return json({ error: "Use POST." }, 405);
  try {
    const b = await readJson(request, 8000);
    if (b._honey) return json({ ok: true });
    const f = { name: clean(b.name, 120), email: clean(b.email, 160), phone: clean(b.phone, 30), subject: clean(b.subject, 160), message: clean(b.message, 3000) };
    if (!f.name || !f.message || (!f.email && !f.phone)) return json({ error: "Please fill in the required fields." }, 400);
    await ensureSchema(env.DB);
    if (!(await rateLimit(env.DB, "contact:" + await clientKey(request), 5, 3600))) return json({ error: "Too many messages. Please try again later." }, 429);
    const rows = [["Name", f.name], ["Email", f.email], ["Phone", f.phone], ["Subject", f.subject], ["Message", f.message]].filter(r => r[1]);
    const ok = await sendEmail(env, {
      subject: `✉️ Website inquiry — ${f.subject || f.name}`,
      replyTo: /^\S+@\S+\.\S+$/.test(f.email) ? f.email : undefined,
      text: rows.map(r => `${r[0]}: ${r[1]}`).join("\n"),
      html: `<table cellpadding="7" style="border-collapse:collapse;font-family:Arial,sans-serif">${rows.map(r => `<tr><td style="border:1px solid #ddd;color:#555">${r[0]}</td><td style="border:1px solid #ddd">${esc(r[1]).replace(/\n/g, "<br>")}</td></tr>`).join("")}</table>`
    }, request);
    return ok ? json({ ok: true }) : json({ error: "Email isn't available right now." }, 502);
  } catch (e) { return errorResponse(e); }
}
