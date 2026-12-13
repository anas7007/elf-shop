/* GET /admin/api/subscribers → { subscribers: [{ email, name, phone, source, lang, created_at }] }
   DELETE /admin/api/subscribers?email=…  removes one address */
import { json, ensureSchema, errorResponse } from "../../_lib/shop.js";

export async function onRequest({ request, env }) {
  try {
    const db = env.DB; await ensureSchema(db);
    if (request.method === "GET") {
      const { results } = await db.prepare("SELECT email, name, phone, source, lang, created_at FROM subscribers ORDER BY created_at DESC LIMIT 20000").all();
      return json({ subscribers: results || [] });
    }
    if (request.method === "DELETE") {
      const email = (new URL(request.url).searchParams.get("email") || "").toLowerCase().trim();
      if (!email) return json({ error: "Bad request." }, 400);
      await db.prepare("DELETE FROM subscribers WHERE email = ?").bind(email).run();
      return json({ ok: true });
    }
    return json({ error: "Method not allowed." }, 405);
  } catch (e) { return errorResponse(e); }
}
