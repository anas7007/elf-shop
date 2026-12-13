/* =========================================================
   Shared server code for the store's Pages Functions
   ---------------------------------------------------------
   Bindings used (Workers & Pages → elf-shop → Settings → Bindings):
     DB    D1 database — stock, expiry, orders, subscribers, alerts
     JOBS  service binding to the "elf-shop-jobs" Worker (sends email)
     AI    Workers AI (translation, skincare advisor)
     ASSETS (built in) — the site's own files, used to read data.js
   ========================================================= */

export const json = (body, status = 200, extra = {}) => new Response(JSON.stringify(body), {
  status,
  headers: Object.assign({ "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex" }, extra)
});

export async function readJson(request, maxBytes = 20000) {
  const text = await request.text();
  if (text.length > maxBytes) throw Object.assign(new Error("Request too large."), { status: 413 });
  try { return JSON.parse(text || "{}"); } catch (e) { throw Object.assign(new Error("Bad request."), { status: 400 }); }
}

export const clean = (v, max = 300) => String(v == null ? "" : v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, max);
export const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
export const money = n => `${Number(n || 0).toLocaleString("en-US")} EGP`;

/* ---------- database schema (created on first use) ---------- */
let schemaReady = null;
export function ensureSchema(db) {
  if (!db) throw Object.assign(new Error("The store database isn't connected yet (D1 binding DB)."), { status: 503 });
  if (!schemaReady) {
    schemaReady = db.batch([
      db.prepare("CREATE TABLE IF NOT EXISTS inventory (key TEXT PRIMARY KEY, product_id TEXT NOT NULL, variant_id TEXT, qty INTEGER CHECK (qty IS NULL OR qty >= 0), expiry TEXT, updated_at TEXT)"),
      db.prepare("CREATE TABLE IF NOT EXISTS orders (id TEXT PRIMARY KEY, created_at TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'pending', name TEXT, phone TEXT, whatsapp TEXT, email TEXT, gov TEXT, city TEXT, address TEXT, notes TEXT, payment TEXT, items TEXT, subtotal REAL, shipping REAL, total REAL, lang TEXT, attribution TEXT, updated_at TEXT)"),
      db.prepare("CREATE INDEX IF NOT EXISTS orders_created ON orders(created_at)"),
      db.prepare("CREATE TABLE IF NOT EXISTS subscribers (email TEXT PRIMARY KEY, name TEXT, phone TEXT, source TEXT, lang TEXT, created_at TEXT)"),
      db.prepare("CREATE TABLE IF NOT EXISTS alerts (key TEXT PRIMARY KEY, sent_at TEXT)"),
      db.prepare("CREATE TABLE IF NOT EXISTS ratelimit (key TEXT PRIMARY KEY, win INTEGER, count INTEGER)")
    ]).catch(e => { schemaReady = null; throw e; });
  }
  return schemaReady;
}

/* ---------- the published catalog (assets/js/data.js) ---------- */
let catalogCache = { at: 0, data: null };
export async function getCatalog(context, fresh = false) {
  if (!fresh && catalogCache.data && Date.now() - catalogCache.at < 60000) return catalogCache.data;
  const url = new URL("/assets/js/data.js", context.request.url);
  const res = context.env.ASSETS ? await context.env.ASSETS.fetch(new Request(url)) : await fetch(url);
  if (!res.ok) throw Object.assign(new Error("Couldn't load the product list."), { status: 502 });
  const txt = await res.text();
  const from = txt.indexOf("{", Math.max(0, txt.indexOf("window.ELF_DATA")));
  const data = JSON.parse(txt.slice(from, txt.lastIndexOf("}") + 1));
  catalogCache = { at: Date.now(), data };
  return data;
}
export const invKey = (productId, variantId) => (variantId ? `${productId}::${variantId}` : productId);
export function variantOf(product, variantId) {
  const opts = (product && product.variants && product.variants.options) || [];
  return opts.find(o => o.id === variantId) || null;
}
export const hasVariants = p => !!(p && p.variants && Array.isArray(p.variants.options) && p.variants.options.length);
export const nameOf = (obj, lang = "en") => (obj && (obj[lang] || obj.en || obj.ar)) || "";

/* ---------- dates (Cairo) ---------- */
export function cairoToday() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Cairo", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
}
export function cairoTime(iso) {
  return new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Cairo", dateStyle: "medium", timeStyle: "short" }).format(new Date(iso));
}
export const daysUntil = (ymd, today = cairoToday()) => Math.round((Date.parse(ymd + "T00:00:00Z") - Date.parse(today + "T00:00:00Z")) / 86400000);
export const isExpired = (ymd, today = cairoToday()) => !!ymd && /^\d{4}-\d{2}-\d{2}$/.test(ymd) && ymd < today;

/* ---------- inventory ---------- */
export async function loadInventory(db) {
  await ensureSchema(db);
  const { results } = await db.prepare("SELECT key, product_id, variant_id, qty, expiry FROM inventory").all();
  const map = {};
  for (const r of results || []) map[r.key] = r;
  return map;
}
/* Is this product / option available to buy right now? qty = null means "not tracked". */
export function availability(product, variantId, inv, today = cairoToday()) {
  if (!product || product.hidden) return { ok: false, why: "missing" };
  if (product.soldOut) return { ok: false, why: "soldout" };
  const base = inv[invKey(product.id)];
  if (base && isExpired(base.expiry, today)) return { ok: false, why: "expired" };
  if (hasVariants(product)) {
    if (!variantId || !variantOf(product, variantId)) return { ok: false, why: "variant" };
    const row = inv[invKey(product.id, variantId)];
    if (row && isExpired(row.expiry, today)) return { ok: false, why: "expired" };
    if (row && row.qty != null) return { ok: row.qty > 0, qty: row.qty, tracked: true, why: row.qty > 0 ? "" : "soldout" };
    return { ok: true, qty: null, tracked: false };
  }
  if (base && base.qty != null) return { ok: base.qty > 0, qty: base.qty, tracked: true, why: base.qty > 0 ? "" : "soldout" };
  return { ok: true, qty: null, tracked: false };
}

/* ---------- shipping (same rules as the storefront) ---------- */
export function shippingFee(settings, gov, subtotal) {
  const s = settings && settings.shipping && settings.shipping.v === 2 ? settings.shipping : { defaultFee: 90, rates: { Cairo: 75, Alexandria: 75 }, freeAbove: 2000 };
  if (s.freeAbove != null && subtotal > s.freeAbove) return 0;
  if (!gov) return null;
  const rates = s.rates || {};
  const fee = rates[gov] != null ? rates[gov] : s.defaultFee;
  return fee == null ? null : Number(fee);
}

/* ---------- privacy-friendly rate limiting (hashed IP, fixed windows) ---------- */
export async function clientKey(request) {
  const ip = request.headers.get("CF-Connecting-IP") || request.headers.get("X-Forwarded-For") || "local";
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("elf-shop:" + ip));
  return [...new Uint8Array(buf).slice(0, 12)].map(b => b.toString(16).padStart(2, "0")).join("");
}
export async function rateLimit(db, key, limit, windowSec) {
  await ensureSchema(db);
  const win = Math.floor(Date.now() / 1000 / windowSec);
  const row = await db.prepare(
    "INSERT INTO ratelimit (key, win, count) VALUES (?1, ?2, 1) ON CONFLICT(key) DO UPDATE SET count = CASE WHEN win = ?2 THEN count + 1 ELSE 1 END, win = ?2 RETURNING count"
  ).bind(key, win).first();
  return (row && row.count) <= limit;
}

/* ---------- email to the store owner (via the elf-shop-jobs Worker) ---------- */
export async function sendEmail(env, msg, request) {
  if (!env.JOBS) { console.log("JOBS binding missing — email not sent:", msg.subject); return false; }
  const host = request ? new URL(request.url).hostname : "";
  const test = /\.pages\.dev$/.test(host) && host !== "elf-shop.pages.dev" || /^(localhost|127\.)/.test(host);
  try {
    const res = await env.JOBS.fetch("https://jobs.internal/email", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.assign({}, msg, { subject: (test ? "[TEST] " : "") + msg.subject }))
    });
    if (!res.ok) console.log("email failed", res.status, await res.text().catch(() => ""));
    return res.ok;
  } catch (e) { console.log("email error", String(e)); return false; }
}

/* ---------- immediate low / out-of-stock alerts after an order ---------- */
export async function stockAlerts(context, catalog, keys) {
  const { env } = context; const db = env.DB;
  if (!keys.length) return;
  const threshold = Number((catalog.settings.inventory || {}).lowStock ?? 3);
  const rows = await db.prepare(`SELECT key, product_id, variant_id, qty FROM inventory WHERE key IN (${keys.map(() => "?").join(",")})`).bind(...keys).all();
  const fresh = [];
  for (const r of rows.results || []) {
    if (r.qty == null || r.qty > threshold) continue;
    const kind = r.qty === 0 ? "out" : "low";
    const akey = `${kind}:${r.key}`;
    const ins = await db.prepare("INSERT OR IGNORE INTO alerts (key, sent_at) VALUES (?, ?)").bind(akey, new Date().toISOString()).run();
    if (ins.meta && ins.meta.changes) fresh.push({ ...r, kind });
  }
  if (!fresh.length) return;
  const label = r => { const p = catalog.products.find(x => x.id === r.product_id); const v = p && variantOf(p, r.variant_id); return `${nameOf(p && p.name) || r.product_id}${v ? " — " + nameOf(v.name) : ""}`; };
  const lines = fresh.map(r => `${r.kind === "out" ? "SOLD OUT" : "Low stock"}: ${label(r)} — ${r.qty} left`);
  const html = `<h2 style="font-family:sans-serif">Stock alert — The Elf Shop</h2><table cellpadding="6" style="border-collapse:collapse;font-family:sans-serif">${fresh.map(r =>
    `<tr><td style="border:1px solid #ddd;color:${r.kind === "out" ? "#c00" : "#a60"}"><b>${r.kind === "out" ? "SOLD OUT" : "Low stock"}</b></td><td style="border:1px solid #ddd">${esc(label(r))}</td><td style="border:1px solid #ddd">${r.qty} left</td></tr>`).join("")}</table>
    <p style="font-family:sans-serif">Low-stock level: ${threshold}. Update stock in the admin panel → Products.</p>`;
  await sendEmail(env, { subject: fresh.some(r => r.kind === "out") ? `⚠️ Sold out: ${label(fresh.find(r => r.kind === "out"))}` : `Low stock: ${label(fresh[0])}`, text: lines.join("\n"), html }, context.request);
}

export function errorResponse(e) {
  const status = (e && e.status) || 500;
  if (status >= 500) console.log("error", e && e.stack || e);
  return json({ error: status >= 500 && !e.status ? "Something went wrong. Please try again." : e.message }, status);
}
