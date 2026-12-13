/* =========================================================
   /admin/api/inventory — stock quantities and expiry dates
   GET  → { items: { key: { product, variant, qty, expiry } } }
   PUT  { rows: [{ product, variant, qty: number|null, expiry: "YYYY-MM-DD"|null }] }
        qty null = don't track stock (always available); both null = forget the row
   POST { action: "rename", from, to }   product link name changed
   POST { action: "delete", product }    product deleted
   POST { action: "check" }              run the stock/expiry email check now
   ========================================================= */
import { json, readJson, clean, ensureSchema, getCatalog, invKey, errorResponse } from "../../_lib/shop.js";

const DATE = /^\d{4}-\d{2}-\d{2}$/;

export async function onRequest(context) {
  const { request, env } = context;
  try {
    const db = env.DB; await ensureSchema(db);
    if (request.method === "GET") {
      const { results } = await db.prepare("SELECT key, product_id, variant_id, qty, expiry, updated_at FROM inventory").all();
      const items = {};
      for (const r of results || []) items[r.key] = { product: r.product_id, variant: r.variant_id || "", qty: r.qty, expiry: r.expiry || null, updated: r.updated_at };
      return json({ items });
    }
    if (request.method === "PUT") {
      const { rows } = await readJson(request, 400000);
      if (!Array.isArray(rows) || rows.length > 3000) return json({ error: "Bad request." }, 400);
      const now = new Date().toISOString(); const stmts = []; const rearm = [];
      const catalog = await getCatalog(context).catch(() => null);
      const threshold = Number(((catalog && catalog.settings.inventory) || {}).lowStock ?? 3);
      for (const r of rows) {
        const product = clean(r.product, 120), variant = clean(r.variant, 60);
        if (!product) return json({ error: "Bad request." }, 400);
        let qty = r.qty === null || r.qty === "" || r.qty === undefined ? null : Math.floor(Number(r.qty));
        if (qty !== null && !(qty >= 0 && qty <= 1000000)) return json({ error: `Stock must be a whole number of 0 or more (${product}).` }, 400);
        const expiry = r.expiry && DATE.test(r.expiry) ? r.expiry : null;
        const key = invKey(product, variant);
        if (qty === null && expiry === null) stmts.push(db.prepare("DELETE FROM inventory WHERE key = ?").bind(key));
        else stmts.push(db.prepare(`INSERT INTO inventory (key, product_id, variant_id, qty, expiry, updated_at) VALUES (?1, ?2, ?3, ?4, ?5, ?6)
          ON CONFLICT(key) DO UPDATE SET qty = excluded.qty, expiry = excluded.expiry, updated_at = excluded.updated_at`).bind(key, product, variant || null, qty, expiry, now));
        if (qty === null || qty > threshold) rearm.push(`low:${key}`, `out:${key}`); else if (qty > 0) rearm.push(`out:${key}`);
      }
      for (let i = 0; i < rearm.length; i += 50) {
        const part = rearm.slice(i, i + 50);
        stmts.push(db.prepare(`DELETE FROM alerts WHERE key IN (${part.map(() => "?").join(",")})`).bind(...part));
      }
      for (let i = 0; i < stmts.length; i += 400) await db.batch(stmts.slice(i, i + 400));
      return json({ ok: true, saved: rows.length });
    }
    if (request.method === "POST") {
      const b = await readJson(request, 4000);
      if (b.action === "rename") {
        const from = clean(b.from, 120), to = clean(b.to, 120);
        if (!from || !to) return json({ error: "Bad request." }, 400);
        await db.prepare("UPDATE inventory SET key = ?2 || substr(key, length(?1) + 1), product_id = ?2 WHERE product_id = ?1").bind(from, to).run();
        return json({ ok: true });
      }
      if (b.action === "delete") {
        await db.prepare("DELETE FROM inventory WHERE product_id = ?").bind(clean(b.product, 120)).run();
        return json({ ok: true });
      }
      if (b.action === "check") {
        if (!env.JOBS) return json({ error: "The email Worker isn't connected yet (service binding JOBS)." }, 503);
        const res = await env.JOBS.fetch("https://jobs.internal/check", { method: "POST" });
        const out = await res.json().catch(() => ({}));
        return json(out, res.ok ? 200 : 502);
      }
      return json({ error: "Unknown action." }, 400);
    }
    return json({ error: "Method not allowed." }, 405);
  } catch (e) { return errorResponse(e); }
}
