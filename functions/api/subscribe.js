/* POST /api/subscribe — newsletter / lead forms → saved in the database (Admin → Subscribers)
   { email, name, phone, source, lang } */
import { json, readJson, clean, ensureSchema, clientKey, rateLimit, errorResponse } from "../_lib/shop.js";

export async function onRequest({ request, env }) {
  if (request.method !== "POST") return json({ error: "Use POST." }, 405);
  try {
    const b = await readJson(request, 4000);
    if (b._honey) return json({ ok: true });
    const email = clean(b.email, 160).toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: "Please enter a valid email." }, 400);
    const db = env.DB; await ensureSchema(db);
    if (!(await rateLimit(db, "sub:" + await clientKey(request), 10, 3600))) return json({ error: "Too many sign-ups. Please try again later." }, 429);
    await db.prepare(`INSERT INTO subscribers (email, name, phone, source, lang, created_at) VALUES (?1, ?2, ?3, ?4, ?5, ?6)
      ON CONFLICT(email) DO UPDATE SET name = COALESCE(NULLIF(excluded.name, ''), name), phone = COALESCE(NULLIF(excluded.phone, ''), phone)`)
      .bind(email, clean(b.name, 120), clean(b.phone, 30), clean(b.source, 40), ["ar", "en", "ko"].includes(b.lang) ? b.lang : "", new Date().toISOString()).run();
    return json({ ok: true });
  } catch (e) { return errorResponse(e); }
}
