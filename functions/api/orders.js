/* =========================================================
   POST /api/orders — place an order
   { items: [{ id, v, qty }], customer: { name, phone, whatsapp, email, gov, city, address, notes },
     pay: "cod" | "instapay", lang, attribution }
   → { ok, orderId, subtotal, shipping, total, createdAt }
   → 409 { error, unavailable: [{ id, v, available }] } when something sold out
   ---------------------------------------------------------
   Prices and shipping are recalculated here from the published catalog,
   stock is deducted in the same database transaction that saves the order,
   and the store owner gets an email with the full order.
   ========================================================= */
import {
  json, readJson, clean, esc, money, ensureSchema, getCatalog, loadInventory, availability, variantOf, hasVariants, invKey,
  shippingFee, cairoToday, cairoTime, clientKey, rateLimit, sendEmail, stockAlerts, nameOf, errorResponse
} from "../_lib/shop.js";

const CODE = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
function newOrderId() {
  const d = cairoToday().replace(/-/g, "").slice(2);
  const r = crypto.getRandomValues(new Uint8Array(4));
  return `ELF-${d}-${[...r].map(b => CODE[b % CODE.length]).join("")}`;
}

function orderEmail(o) {
  const pay = o.payment === "instapay" ? "InstaPay (waiting for the transfer screenshot)" : "Cash on Delivery";
  const ship = o.shipping == null ? "To confirm" : o.shipping === 0 ? "Free" : money(o.shipping);
  const rows = o.items.map(i => `<tr>
      <td style="border:1px solid #ddd">${esc(i.name.en || i.name.ar)}${i.name.ar && i.name.en ? `<br><span dir="rtl" style="color:#555">${esc(i.name.ar)}</span>` : ""}</td>
      <td style="border:1px solid #ddd">${i.variant ? esc(i.variant.en || i.variant.ar) : "—"}</td>
      <td style="border:1px solid #ddd;text-align:center">${i.qty}</td>
      <td style="border:1px solid #ddd;text-align:right">${money(i.price)}</td>
      <td style="border:1px solid #ddd;text-align:right"><b>${money(i.price * i.qty)}</b></td></tr>`).join("");
  const field = (k, v) => v ? `<tr><td style="border:1px solid #ddd;color:#555">${k}</td><td style="border:1px solid #ddd"${/[؀-ۿ]/.test(v) ? ' dir="rtl"' : ""}>${esc(v).replace(/\n/g, "<br>")}</td></tr>` : "";
  const html = `<div style="font-family:Arial,sans-serif;font-size:14px;color:#111;max-width:680px">
    <h2 style="margin:0 0 4px">🛍️ New order ${esc(o.id)}</h2>
    <p style="margin:0 0 16px;color:#555">${esc(cairoTime(o.created_at))} (Cairo) · ${esc(pay)}</p>
    <table cellpadding="7" style="border-collapse:collapse;width:100%"><thead><tr style="background:#f3f4fb">
      <th align="left" style="border:1px solid #ddd">Product</th><th align="left" style="border:1px solid #ddd">Option</th><th style="border:1px solid #ddd">Qty</th><th align="right" style="border:1px solid #ddd">Price</th><th align="right" style="border:1px solid #ddd">Total</th></tr></thead>
      <tbody>${rows}</tbody>
      <tfoot>
        <tr><td colspan="4" align="right" style="border:1px solid #ddd">Subtotal</td><td align="right" style="border:1px solid #ddd">${money(o.subtotal)}</td></tr>
        <tr><td colspan="4" align="right" style="border:1px solid #ddd">Shipping (${esc(o.gov)})</td><td align="right" style="border:1px solid #ddd">${esc(ship)}</td></tr>
        <tr><td colspan="4" align="right" style="border:1px solid #ddd"><b>Grand total</b></td><td align="right" style="border:1px solid #ddd"><b>${money(o.total)}</b></td></tr>
      </tfoot></table>
    <h3 style="margin:22px 0 6px">Customer</h3>
    <table cellpadding="7" style="border-collapse:collapse;width:100%">
      ${field("Name", o.name)}${field("Phone", o.phone)}${field("WhatsApp", o.whatsapp)}${field("Email", o.email)}
      ${field("Governorate", o.gov)}${field("City / area", o.city)}${field("Address", o.address)}${field("Notes", o.notes)}
    </table>
    ${o.phone ? `<p style="margin-top:16px"><a href="https://wa.me/${esc(o.phone.replace(/\D/g, "").replace(/^0/, "20"))}" style="background:#25D366;color:#fff;padding:9px 16px;border-radius:999px;text-decoration:none;font-weight:bold">Message the customer on WhatsApp</a></p>` : ""}
    ${o.attribution ? `<p style="color:#777;font-size:12px">Came from: ${esc(o.attribution)}</p>` : ""}
    <p style="color:#777;font-size:12px">Manage this order in the admin panel → Orders.</p></div>`;
  const text = [
    `New order ${o.id} — ${cairoTime(o.created_at)} (Cairo)`, `Payment: ${pay}`, "",
    ...o.items.map(i => `• ${i.name.en || i.name.ar}${i.variant ? ` (${i.variant.en || i.variant.ar})` : ""} × ${i.qty} = ${money(i.price * i.qty)}`),
    "", `Subtotal: ${money(o.subtotal)}`, `Shipping (${o.gov}): ${ship}`, `Grand total: ${money(o.total)}`, "",
    `Name: ${o.name}`, `Phone: ${o.phone}`, o.whatsapp ? `WhatsApp: ${o.whatsapp}` : "", o.email ? `Email: ${o.email}` : "",
    `Governorate: ${o.gov}`, `City / area: ${o.city}`, `Address: ${o.address}`, o.notes ? `Notes: ${o.notes}` : ""
  ].filter(x => x !== "").join("\n");
  return { subject: `🛍️ New order ${o.id} — ${money(o.total)} (${o.payment === "instapay" ? "InstaPay" : "COD"}) — ${o.gov}`, html, text, replyTo: o.email || undefined };
}

async function unavailableNow(db, catalog, items) {
  const inv = await loadInventory(db); const out = [];
  for (const i of items) {
    const p = catalog.products.find(x => x.id === i.id);
    const av = availability(p, i.v || null, inv);
    if (!av.ok || (av.tracked && av.qty < i.qty)) out.push({ id: i.id, v: i.v, available: av.ok ? av.qty : 0 });
  }
  return out;
}

export async function onRequest(context) {
  const { request, env } = context;
  if (request.method !== "POST") return json({ error: "Use POST." }, 405);
  try {
    const body = await readJson(request, 40000);
    const db = env.DB; await ensureSchema(db);
    if (body._honey) return json({ error: "Bad request." }, 400);
    if (!(await rateLimit(db, "order:" + await clientKey(request), 8, 3600))) return json({ error: "Too many orders from this connection. Please contact us on WhatsApp." }, 429);
    let catalog = await getCatalog(context);

    const c = body.customer || {};
    const cust = { name: clean(c.name, 120), phone: clean(c.phone, 30), whatsapp: clean(c.whatsapp, 30), email: clean(c.email, 160),
      gov: clean(c.gov, 60), city: clean(c.city, 120), address: clean(c.address, 800), notes: clean(c.notes, 800) };
    if (!cust.name || !cust.phone || !cust.gov || !cust.city || !cust.address) return json({ error: "Please fill in the required fields.", code: "required" }, 400);
    if (!/^\+?[0-9\s-]{10,15}$/.test(cust.phone)) return json({ error: "Please enter a valid mobile number.", code: "phone" }, 400);
    if (cust.email && !/^\S+@\S+\.\S+$/.test(cust.email)) cust.email = "";
    const pay = body.pay === "instapay" ? "instapay" : "cod";
    const lang = ["ar", "en", "ko"].includes(body.lang) ? body.lang : "ar";

    // merge duplicate lines, validate quantities
    const lines = [];
    for (const it of (Array.isArray(body.items) ? body.items : []).slice(0, 60)) {
      const id = clean(it && it.id, 120), v = clean(it && it.v, 60), qty = Math.floor(Number(it && it.qty));
      if (!id || !(qty >= 1 && qty <= 99)) return json({ error: "Bad request." }, 400);
      const ex = lines.find(l => l.id === id && l.v === v);
      if (ex) ex.qty = Math.min(99, ex.qty + qty); else lines.push({ id, v, qty });
    }
    if (!lines.length) return json({ error: "Your cart is empty.", code: "empty" }, 400);
    // just published? a product or option the cached list doesn't know yet → read the latest list
    const known = cat => lines.every(l => { const p = cat.products.find(x => x.id === l.id); return p && (l.v ? !!variantOf(p, l.v) : !hasVariants(p)); });
    if (!known(catalog)) catalog = await getCatalog(context, true);

    const inv = await loadInventory(db); const today = cairoToday();
    const unavailable = []; const items = [];
    for (const l of lines) {
      const p = catalog.products.find(x => x.id === l.id && catalog.categories.some(cat => cat.id === x.cat));
      const av = availability(p, l.v || null, inv, today);
      if (!av.ok || (av.tracked && av.qty < l.qty)) { unavailable.push({ id: l.id, v: l.v, available: av.ok ? av.qty : 0 }); continue; }
      const variant = l.v ? variantOf(p, l.v) : null;
      items.push({ id: p.id, v: l.v, qty: l.qty, price: Number(p.price) || 0, tracked: !!av.tracked,
        name: { ar: nameOf(p.name, "ar"), en: nameOf(p.name, "en") }, variant: variant ? { ar: nameOf(variant.name, "ar"), en: nameOf(variant.name, "en") } : null });
    }
    if (unavailable.length) return json({ error: "Some items are no longer available.", code: "unavailable", unavailable }, 409);

    const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
    const shipping = shippingFee(catalog.settings, cust.gov, subtotal);
    const total = subtotal + (shipping || 0);
    const createdAt = new Date().toISOString();
    const attribution = body.attribution && typeof body.attribution === "object"
      ? Object.entries(body.attribution).slice(0, 10).map(([k, v]) => `${clean(k, 30)}=${clean(v, 120)}`).join(" · ") : "";

    for (let attempt = 0; attempt < 3; attempt++) {
      const id = newOrderId();
      // stock goes down in the same transaction as the order is saved; the CHECK (qty >= 0) on the
      // inventory table makes the whole batch fail if someone else bought the last piece meanwhile
      const stmts = items.filter(i => i.tracked).map(i =>
        db.prepare("UPDATE inventory SET qty = qty - ?1, updated_at = ?2 WHERE key = ?3 AND qty IS NOT NULL").bind(i.qty, createdAt, invKey(i.id, i.v)));
      stmts.push(db.prepare(`INSERT INTO orders (id, created_at, status, name, phone, whatsapp, email, gov, city, address, notes, payment, items, subtotal, shipping, total, lang, attribution, updated_at)
        VALUES (?1, ?2, 'pending', ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13, ?14, ?15, ?16, ?17, ?2)`)
        .bind(id, createdAt, cust.name, cust.phone, cust.whatsapp, cust.email, cust.gov, cust.city, cust.address, cust.notes, pay,
          JSON.stringify(items), subtotal, shipping, total, lang, attribution));
      try {
        await db.batch(stmts);
      } catch (e) {
        const msg = String(e && e.message || e);
        if (/UNIQUE|PRIMARY KEY/i.test(msg)) continue; // order ID clash — try another
        if (/CHECK/i.test(msg)) return json({ error: "Some items are no longer available.", code: "unavailable", unavailable: await unavailableNow(db, catalog, items) }, 409);
        throw e;
      }
      const order = Object.assign({ id, created_at: createdAt, payment: pay, items, subtotal, shipping, total, attribution }, cust);
      const after = Promise.all([
        sendEmail(env, orderEmail(order), request),
        stockAlerts(context, catalog, items.filter(i => i.tracked).map(i => invKey(i.id, i.v))).catch(e => console.log("alert error", String(e)))
      ]);
      if (context.waitUntil) context.waitUntil(after); else await after;
      return json({ ok: true, orderId: id, subtotal, shipping, total, createdAt });
    }
    return json({ error: "Please try again." }, 503);
  } catch (e) { return errorResponse(e); }
}
