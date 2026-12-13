/* GET /api/stock → { today, items: { "<product>" | "<product>::<option>": { qty, expiry } } }
   Only products whose stock or expiry is tracked are listed; anything else is available. */
import { json, loadInventory, cairoToday, errorResponse } from "../_lib/shop.js";

export async function onRequest({ request, env }) {
  if (request.method !== "GET") return json({ error: "Use GET." }, 405);
  try {
    const inv = await loadInventory(env.DB);
    const items = {};
    for (const [k, r] of Object.entries(inv)) items[k] = { qty: r.qty, expiry: r.expiry || null };
    return json({ today: cairoToday(), items }, 200, { "Cache-Control": "public, max-age=15" });
  } catch (e) { return errorResponse(e); }
}
