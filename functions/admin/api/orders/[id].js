/* PATCH /admin/api/orders/<id>  { status: "pending" | "confirmed" | "delivered" | "cancelled" }
   Cancelling puts the items back in stock; un-cancelling takes them out again
   (refused with 409 if there isn't enough stock any more). */
import { json, readJson, ensureSchema, getCatalog, invKey, errorResponse } from "../../../_lib/shop.js";
import { STATUSES, rowToOrder } from "./index.js";

export async function onRequest(context) {
  const { request, env, params } = context;
  if (request.method !== "PATCH") return json({ error: "Use PATCH." }, 405);
  try {
    const db = env.DB; await ensureSchema(db);
    const id = String(params.id || "");
    const { status } = await readJson(request, 2000);
    if (!STATUSES.includes(status)) return json({ error: "Unknown status." }, 400);
    const row = await db.prepare("SELECT * FROM orders WHERE id = ?").bind(id).first();
    if (!row) return json({ error: "Order not found." }, 404);
    const order = rowToOrder(row);
    if (order.status === status) return json({ order });
    const now = new Date().toISOString();
    const tracked = order.items.filter(i => i.tracked);
    const stmts = [];
    const wasCancelled = order.status === "cancelled", nowCancelled = status === "cancelled";
    if (!wasCancelled && nowCancelled) tracked.forEach(i => stmts.push(db.prepare("UPDATE inventory SET qty = qty + ?1, updated_at = ?2 WHERE key = ?3 AND qty IS NOT NULL").bind(i.qty, now, invKey(i.id, i.v))));
    if (wasCancelled && !nowCancelled) tracked.forEach(i => stmts.push(db.prepare("UPDATE inventory SET qty = qty - ?1, updated_at = ?2 WHERE key = ?3 AND qty IS NOT NULL").bind(i.qty, now, invKey(i.id, i.v))));
    stmts.push(db.prepare("UPDATE orders SET status = ?1, updated_at = ?2 WHERE id = ?3").bind(status, now, id));
    try { await db.batch(stmts); }
    catch (e) {
      if (/CHECK/i.test(String(e && e.message))) return json({ error: "Not enough stock left to restore this order. Add stock first, then try again." }, 409);
      throw e;
    }
    // stock went back up: allow fresh low-stock alerts for these items later
    if (!wasCancelled && nowCancelled && tracked.length) {
      const catalog = await getCatalog(context).catch(() => null);
      const threshold = Number(((catalog && catalog.settings.inventory) || {}).lowStock ?? 3);
      for (const i of tracked) {
        const k = invKey(i.id, i.v);
        const r = await db.prepare("SELECT qty FROM inventory WHERE key = ?").bind(k).first();
        if (r && r.qty != null && r.qty > threshold) await db.prepare("DELETE FROM alerts WHERE key IN (?1, ?2)").bind(`low:${k}`, `out:${k}`).run();
        else if (r && r.qty > 0) await db.prepare("DELETE FROM alerts WHERE key = ?").bind(`out:${k}`).run();
      }
    }
    return json({ order: Object.assign(order, { status, updated_at: now }) });
  } catch (e) { return errorResponse(e); }
}
