/* GET /admin/api/stats → dashboard numbers: orders by status, sales, subscribers, stock warnings */
import { json, ensureSchema, getCatalog, loadInventory, cairoToday, daysUntil, nameOf, variantOf, errorResponse } from "../../_lib/shop.js";

export async function onRequest(context) {
  const { request, env } = context;
  if (request.method !== "GET") return json({ error: "Use GET." }, 405);
  try {
    const db = env.DB; await ensureSchema(db);
    const [byStatus, today, subs, inv, catalog] = await Promise.all([
      db.prepare("SELECT status, COUNT(*) AS n, COALESCE(SUM(total), 0) AS total FROM orders GROUP BY status").all(),
      db.prepare("SELECT COUNT(*) AS n FROM orders WHERE created_at >= ?").bind(new Date(Date.now() - 86400000).toISOString()).first(),
      db.prepare("SELECT COUNT(*) AS n FROM subscribers").first(),
      loadInventory(db),
      getCatalog(context)
    ]);
    const orders = { total: 0, pending: 0, confirmed: 0, delivered: 0, cancelled: 0, sales: 0, last24h: (today && today.n) || 0 };
    for (const r of byStatus.results || []) { orders[r.status] = r.n; orders.total += r.n; if (r.status !== "cancelled") orders.sales += r.total; }
    const set = catalog.settings.inventory || {}; const low = Number(set.lowStock ?? 3), days = Number(set.expiryDays ?? 30);
    const t = cairoToday(); const warn = { out: [], low: [], expiring: [], expired: [] };
    for (const r of Object.values(inv)) {
      const p = catalog.products.find(x => x.id === r.product_id); if (!p || p.hidden) continue;
      const v = r.variant_id ? variantOf(p, r.variant_id) : null; if (r.variant_id && !v) continue;
      const item = { key: r.key, id: p.id, name: nameOf(p.name) + (v ? " — " + nameOf(v.name) : ""), qty: r.qty, expiry: r.expiry };
      if (r.qty === 0) warn.out.push(item); else if (r.qty != null && r.qty <= low) warn.low.push(item);
      if (r.expiry) { const d = daysUntil(r.expiry, t); if (d < 0) warn.expired.push(item); else if (d <= days) warn.expiring.push(Object.assign(item, { days: d })); }
    }
    warn.expiring.sort((a, b) => a.days - b.days);
    return json({ orders, subscribers: (subs && subs.n) || 0, stock: warn, settings: { lowStock: low, expiryDays: days } });
  } catch (e) { return errorResponse(e); }
}
