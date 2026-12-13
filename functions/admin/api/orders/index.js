/* GET /admin/api/orders?status=pending&q=text&limit=300 → { orders: [...], counts: { pending, confirmed, delivered, cancelled } } */
import { json, ensureSchema, errorResponse } from "../../../_lib/shop.js";

export const STATUSES = ["pending", "confirmed", "delivered", "cancelled"];
export const rowToOrder = r => Object.assign({}, r, { items: (() => { try { return JSON.parse(r.items || "[]"); } catch (e) { return []; } })() });

export async function onRequest({ request, env }) {
  if (request.method !== "GET") return json({ error: "Use GET." }, 405);
  try {
    const db = env.DB; await ensureSchema(db);
    const u = new URL(request.url);
    const status = u.searchParams.get("status") || "";
    const q = (u.searchParams.get("q") || "").trim().slice(0, 80);
    const limit = Math.min(1000, Math.max(1, Number(u.searchParams.get("limit")) || 300));
    const where = []; const args = [];
    if (STATUSES.includes(status)) { where.push("status = ?"); args.push(status); }
    if (q) { where.push("(id LIKE ? OR name LIKE ? OR phone LIKE ? OR email LIKE ? OR gov LIKE ? OR city LIKE ?)"); for (let i = 0; i < 6; i++) args.push(`%${q}%`); }
    const sql = `SELECT * FROM orders ${where.length ? "WHERE " + where.join(" AND ") : ""} ORDER BY created_at DESC LIMIT ${limit}`;
    const [list, counts] = await Promise.all([
      db.prepare(sql).bind(...args).all(),
      db.prepare("SELECT status, COUNT(*) AS n, SUM(total) AS total FROM orders GROUP BY status").all()
    ]);
    const c = { pending: 0, confirmed: 0, delivered: 0, cancelled: 0 };
    for (const r of counts.results || []) c[r.status] = r.n;
    return json({ orders: (list.results || []).map(rowToOrder), counts: c });
  } catch (e) { return errorResponse(e); }
}
