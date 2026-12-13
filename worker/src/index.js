/* =========================================================
   elf-shop-jobs — the store's background Worker
   ---------------------------------------------------------
   • POST /email  (only reachable from the elf-shop Pages project through the
     JOBS service binding — this Worker has no public address)
     { subject, html, text, replyTo } → emails the store owner.
   • Every day at 06:00 UTC (08:00 Cairo) and on POST /check:
     emails a stock & expiry report when something new needs attention —
     products that are sold out, low on stock, close to their expiry date
     or already expired. Each problem is reported once (tracked in the
     "alerts" table) and re-arms when the stock is topped up.
   Sending uses Cloudflare Email Routing (send_email binding): the
   destination address must be verified in Email Routing.
   ========================================================= */
import { EmailMessage } from "cloudflare:email";

const FROM_NAME = "The Elf Shop";

/* ---------- email (MIME, UTF-8, Arabic-safe) ---------- */
function b64(str) {
  const bytes = new TextEncoder().encode(str); let bin = "";
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  return btoa(bin);
}
const word = s => `=?UTF-8?B?${b64(s)}?=`;
const wrap = s => s.replace(/.{1,76}/g, "$&\r\n");
export function buildMime({ from, to, subject, html, text, replyTo }) {
  const boundary = "elf-" + crypto.randomUUID();
  const head = [
    `From: ${word(FROM_NAME)} <${from}>`, `To: <${to}>`, `Subject: ${word(subject)}`,
    `Message-ID: <${crypto.randomUUID()}@${from.split("@")[1]}>`, `Date: ${new Date().toUTCString()}`, "MIME-Version: 1.0"
  ];
  if (replyTo && /^[^\s<>@]+@[^\s<>@]+\.[^\s<>@]+$/.test(replyTo)) head.push(`Reply-To: <${replyTo}>`);
  head.push(`Content-Type: multipart/alternative; boundary="${boundary}"`);
  return [...head, "",
    `--${boundary}`, "Content-Type: text/plain; charset=UTF-8", "Content-Transfer-Encoding: base64", "", wrap(b64(text || "")),
    `--${boundary}`, "Content-Type: text/html; charset=UTF-8", "Content-Transfer-Encoding: base64", "", wrap(b64(html || `<pre>${text || ""}</pre>`)),
    `--${boundary}--`, ""].join("\r\n");
}
async function send(env, msg) {
  const from = env.FROM_ADDRESS || "orders@elfshop.net";
  const to = env.ADMIN_EMAIL || "tes.korea2013@gmail.com";
  const raw = buildMime(Object.assign({ from, to }, msg));
  await env.EMAIL.send(new EmailMessage(from, to, raw));
}

/* ---------- daily stock & expiry report ---------- */
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const cairoToday = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Cairo", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
const daysUntil = (ymd, today) => Math.round((Date.parse(ymd + "T00:00:00Z") - Date.parse(today + "T00:00:00Z")) / 86400000);

async function loadCatalog(env) {
  const site = (env.SITE_URL || "https://elfshop.net").replace(/\/$/, "");
  const txt = await (await fetch(`${site}/assets/js/data.js?nc=${Date.now()}`)).text();
  const from = txt.indexOf("{", Math.max(0, txt.indexOf("window.ELF_DATA")));
  return JSON.parse(txt.slice(from, txt.lastIndexOf("}") + 1));
}

export async function runChecks(env, { force = false } = {}) {
  const db = env.DB;
  await db.batch([
    db.prepare("CREATE TABLE IF NOT EXISTS inventory (key TEXT PRIMARY KEY, product_id TEXT NOT NULL, variant_id TEXT, qty INTEGER CHECK (qty IS NULL OR qty >= 0), expiry TEXT, updated_at TEXT)"),
    db.prepare("CREATE TABLE IF NOT EXISTS alerts (key TEXT PRIMARY KEY, sent_at TEXT)")
  ]);
  const catalog = await loadCatalog(env);
  const set = catalog.settings.inventory || {};
  const low = Number(set.lowStock ?? 3), days = Number(set.expiryDays ?? 30);
  const today = cairoToday();
  const { results } = await db.prepare("SELECT key, product_id, variant_id, qty, expiry FROM inventory").all();
  const sent = new Set(((await db.prepare("SELECT key FROM alerts").all()).results || []).map(r => r.key));
  const name = (o, l = "en") => (o && (o[l] || o.en || o.ar)) || "";
  const groups = { expired: [], expiring: [], out: [], low: [] }; const fresh = []; const rearm = [];
  for (const r of results || []) {
    const p = catalog.products.find(x => x.id === r.product_id);
    if (!p || p.hidden) continue;
    const v = r.variant_id ? ((p.variants && p.variants.options) || []).find(o => o.id === r.variant_id) : null;
    if (r.variant_id && !v) continue;
    const item = { key: r.key, label: name(p.name) + (v ? " — " + name(v.name) : ""), ar: name(p.name, "ar"), qty: r.qty, expiry: r.expiry };
    const add = (group, akey, extra) => { groups[group].push(Object.assign(item, extra || {}, { isNew: !sent.has(akey) })); if (!sent.has(akey)) fresh.push(akey); };
    if (r.qty === 0) add("out", `out:${r.key}`);
    else if (r.qty != null && r.qty <= low) add("low", `low:${r.key}`);
    else if (r.qty != null) rearm.push(`low:${r.key}`, `out:${r.key}`);
    if (r.expiry && /^\d{4}-\d{2}-\d{2}$/.test(r.expiry)) {
      const d = daysUntil(r.expiry, today);
      if (d < 0) add("expired", `expired:${r.key}:${r.expiry}`, { days: d });
      else if (d <= days) add("expiring", `exp:${r.key}:${r.expiry}`, { days: d });
    }
  }
  for (let i = 0; i < rearm.length; i += 50) { const part = rearm.slice(i, i + 50); await db.prepare(`DELETE FROM alerts WHERE key IN (${part.map(() => "?").join(",")})`).bind(...part).run(); }
  const counts = Object.fromEntries(Object.entries(groups).map(([k, v]) => [k, v.length]));
  if (!fresh.length && !force) return { sent: false, counts };

  groups.expiring.sort((a, b) => a.days - b.days);
  const titles = { expired: "Expired — remove from sale", expiring: `Expiring within ${days} days`, out: "Sold out", low: `Low stock (${low} or fewer)` };
  const section = k => !groups[k].length ? "" : `<h3 style="margin:18px 0 6px">${titles[k]} (${groups[k].length})</h3>
    <table cellpadding="6" style="border-collapse:collapse;width:100%">${groups[k].map(i => `<tr>
      <td style="border:1px solid #ddd">${i.isNew ? "🆕 " : ""}${esc(i.label)}${i.ar ? `<br><span dir="rtl" style="color:#666">${esc(i.ar)}</span>` : ""}</td>
      <td style="border:1px solid #ddd;white-space:nowrap">${i.qty == null ? "—" : i.qty + " left"}</td>
      <td style="border:1px solid #ddd;white-space:nowrap">${i.expiry ? esc(i.expiry) + (i.days != null ? ` (${i.days < 0 ? -i.days + " days ago" : i.days === 0 ? "today" : "in " + i.days + " days"})` : "") : "—"}</td></tr>`).join("")}</table>`;
  const html = `<div style="font-family:Arial,sans-serif;font-size:14px;max-width:680px"><h2 style="margin:0 0 6px">Stock &amp; expiry report — ${today}</h2>
    <p style="color:#555;margin:0">🆕 = new since the last report. Expired and sold-out items are shown as “Sold out” on the website automatically.</p>
    ${["expired", "expiring", "out", "low"].map(section).join("")}
    <p style="color:#777;font-size:12px;margin-top:18px">Update stock and expiry dates in the admin panel → Products. Change the low-stock level and the expiry warning period in Store settings → Inventory.</p></div>`;
  const text = ["expired", "expiring", "out", "low"].filter(k => groups[k].length).map(k =>
    `${titles[k]}:\n` + groups[k].map(i => `• ${i.label} — ${i.qty == null ? "" : i.qty + " left"} ${i.expiry || ""}`).join("\n")).join("\n\n");
  const bits = [];
  if (groups.expired.length) bits.push(`${groups.expired.length} expired`);
  if (groups.expiring.length) bits.push(`${groups.expiring.length} expiring soon`);
  if (groups.out.length) bits.push(`${groups.out.length} sold out`);
  if (groups.low.length) bits.push(`${groups.low.length} low`);
  if (!bits.length) return { sent: false, counts };
  await send(env, { subject: `📦 Stock & expiry alert: ${bits.join(", ")}`, html, text });
  const now = new Date().toISOString();
  for (let i = 0; i < fresh.length; i += 50) {
    await db.batch(fresh.slice(i, i + 50).map(k => db.prepare("INSERT OR IGNORE INTO alerts (key, sent_at) VALUES (?, ?)").bind(k, now)));
  }
  return { sent: true, counts };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    try {
      if (request.method === "POST" && url.pathname === "/email") {
        const msg = await request.json();
        if (!msg || !msg.subject) return new Response("subject required", { status: 400 });
        await send(env, { subject: String(msg.subject).slice(0, 200), html: msg.html, text: msg.text, replyTo: msg.replyTo });
        return Response.json({ ok: true });
      }
      if (request.method === "POST" && url.pathname === "/check") return Response.json(await runChecks(env, { force: true }));
      return new Response("Not found", { status: 404 });
    } catch (e) {
      console.log("jobs error", e && e.stack || e);
      return Response.json({ error: String(e && e.message || e) }, { status: 500 });
    }
  },
  async scheduled(event, env, ctx) {
    ctx.waitUntil(runChecks(env).catch(e => console.log("daily check failed", e && e.stack || e)));
  }
};
