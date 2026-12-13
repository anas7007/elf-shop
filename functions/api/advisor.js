/* =========================================================
   POST /api/advisor — the AI skincare & product advisor
   { lang: "ar"|"en"|"ko", messages: [{ role: "user"|"assistant", content }],
     profile: { skin, concerns: [], type } }      (from the quick quiz, optional)
   → { reply, products: ["<product id>", …], source: "ai" | "basic" }
   ---------------------------------------------------------
   Only products that are visible and in stock right now are ever suggested.
   Products are first ranked by skin-concern keywords (Arabic + English);
   the best matches go to Workers AI, which picks and explains. If the AI is
   unavailable or the daily free allowance is used up, the keyword ranking
   answers on its own, so the advisor always works.
   ========================================================= */
import { json, readJson, clean, ensureSchema, getCatalog, loadInventory, availability, hasVariants, nameOf, clientKey, rateLimit, cairoToday, errorResponse } from "../_lib/shop.js";

const MODELS = ["@cf/meta/llama-3.3-70b-instruct-fp8-fast", "@cf/mistralai/mistral-small-3.1-24b-instruct", "@cf/google/gemma-3-12b-it"];
const AI_PER_DAY = 120;      // AI answers per day for the whole store (the rest use the keyword ranking)
const PER_VISITOR_HOUR = 20; // questions per visitor per hour

export const CONCERNS = {
  acne: ["acne", "pimple", "blemish", "breakout", "trouble", "salicylic", "bha", "tea tree", "spot", "calming gel", "حب الشباب", "حبوب", "بثور", "شباب"],
  dryness: ["dry", "hydrat", "moistur", "aqua", "water", "hyaluron", "ceramide", "cera", "dewy", "nourish", "جاف", "ترطيب", "مرطب", "جفاف"],
  brightening: ["bright", "whiten", "glow", "vitamin c", "vita c", "niacin", "tone", "radian", "dull", "تفتيح", "نضارة", "إشراق", "اشراق"],
  dark_spots: ["dark spot", "melan", "pigment", "spot", "blemish", "بقع", "تصبغ", "كلف"],
  anti_aging: ["anti-aging", "anti aging", "wrinkle", "firm", "collagen", "retinol", "retinoid", "peptide", "lifting", "pdrn", "exosome", "egf", "elastic", "تجاعيد", "شد", "كولاجين", "ريتينول"],
  pores: ["pore", "blackhead", "sebum", "nose", "clay", "peel", "مسام", "رؤوس سوداء", "الرؤوس"],
  sensitive: ["sensitive", "calm", "sooth", "cica", "centella", "aloe", "redness", "حساس", "تهدئة", "تهيج", "احمرار"],
  oily: ["oil", "sebum", "matte", "pore", "control", "دهني", "دهون", "لمعان"],
  sun: ["sun", "spf", "uv", "واقي", "شمس"],
  lips: ["lip", "شفاه", "شفايف", "tint"],
  body: ["body", "hand", "جسم", "يد", "ايد"]
};
const TYPES = {
  cleanser: ["cleans", "foam", "wash", "balm", "cleanser", "غسول", "منظف"],
  toner: ["toner", "water", "تونر"],
  serum: ["serum", "ampoule", "essence", "booster", "shot", "سيروم", "أمبول", "امبول", "إيسنس", "ايسنس"],
  cream: ["cream", "lotion", "emulsion", "moistur", "كريم", "لوشن"],
  sunscreen: ["sun", "spf", "واقي"],
  mask: ["mask", "pack", "patch", "ماسك", "قناع"],
  makeup: ["tint", "cushion", "blush", "foun", "lip", "تنت", "كوشن"]
};
const SKIN_CATS = ["skincare", "sheetmask"];

const textOf = p => [nameOf(p.name, "en"), nameOf(p.name, "ar"), nameOf(p.desc, "en"), nameOf(p.desc, "ar"), p.size].join(" ").toLowerCase();

/* keyword ranking — used to shortlist for the AI, and on its own as the fallback */
export function rank(products, { query = "", concerns = [], type = "", skin = "" } = {}) {
  const q = query.toLowerCase();
  const wanted = new Set(concerns);
  for (const [k, words] of Object.entries(CONCERNS)) if (words.some(w => q.includes(w))) wanted.add(k);
  if (skin === "oily") wanted.add("oily"); if (skin === "dry") wanted.add("dryness"); if (skin === "sensitive") wanted.add("sensitive");
  let wantType = TYPES[type] ? type : "";
  if (!wantType) for (const [k, words] of Object.entries(TYPES)) if (words.some(w => q.includes(w))) { wantType = k; break; }
  const qWords = q.split(/[^\p{L}\p{N}]+/u).filter(w => w.length > 2);
  const skinTalk = wanted.size > 0 || !!wantType || /skin|بشرة|face|وجه/.test(q);
  return products.map(p => {
    const t = textOf(p); let score = 0;
    for (const c of wanted) for (const w of CONCERNS[c] || []) if (t.includes(w)) { score += 3; break; }
    if (wantType && (TYPES[wantType] || []).some(w => t.includes(w))) score += 4;
    for (const w of qWords) if (t.includes(w)) score += 1;
    if (skinTalk && SKIN_CATS.includes(p.cat)) score += 2;
    if (skinTalk && !SKIN_CATS.includes(p.cat)) score -= 4;
    if ((p.tags || []).includes("best")) score += 0.5;
    return { p, score };
  }).sort((a, b) => b.score - a.score);
}

const T = {
  ar: { intro: "دي أنسب منتجات عندنا متوفرة دلوقتي لطلبك:", none: "مش لاقي منتج متوفر يناسب طلبك بالظبط. ممكن توصف بشرتك أو المشكلة بتفاصيل أكتر؟" },
  en: { intro: "Here are the best matches we have in stock right now:", none: "I couldn't find an in-stock product that matches that exactly. Could you tell me a bit more about your skin or what you're looking for?" },
  ko: { intro: "지금 재고가 있는 제품 중 가장 잘 맞는 제품이에요:", none: "딱 맞는 재고 제품을 찾지 못했어요. 피부 타입이나 원하는 제품을 조금 더 알려주시겠어요?" }
};

function systemPrompt(lang, list, store) {
  const L = { ar: "Egyptian Arabic (friendly, simple, Arabic script)", en: "English", ko: "Korean" }[lang] || "English";
  return `You are the friendly skincare and product advisor of "${store}", an online shop in Egypt selling authentic Korean skincare, sheet masks, Korean food, K-pop and culture products.
Answer in ${L}. Keep it short: 2–4 sentences, then the products.
Recommend 1–4 products ONLY from the catalog below, using their exact id. Never invent products, prices or ingredients that aren't in the catalog text. Prefer products that clearly match the customer's skin type and concerns.
If the request is unclear, ask ONE short question and still suggest up to 2 safe options if any fit.
You are not a doctor: for severe acne, allergies, pregnancy or medication questions, suggest seeing a dermatologist and recommend only gentle products.
Reply with ONLY a JSON object: {"reply": "<your message>", "products": ["<id>", ...]}

Catalog (in stock now) — id | name | price EGP | category | details:
${list}`;
}

function parseReply(out, ids) {
  let v = out && (out.response !== undefined ? out.response : out);
  if (typeof v === "string") {
    const a = v.indexOf("{"), b = v.lastIndexOf("}");
    if (a < 0 || b < a) return null;
    try { v = JSON.parse(v.slice(a, b + 1)); } catch (e) { return null; }
  }
  if (!v || typeof v.reply !== "string") return null;
  const products = (Array.isArray(v.products) ? v.products : []).map(String).filter(id => ids.has(id));
  return { reply: v.reply.trim().slice(0, 1200), products: [...new Set(products)].slice(0, 4) };
}

export async function onRequest(context) {
  const { request, env } = context;
  if (request.method !== "POST") return json({ error: "Use POST." }, 405);
  try {
    const b = await readJson(request, 12000);
    const lang = ["ar", "en", "ko"].includes(b.lang) ? b.lang : "ar";
    const messages = (Array.isArray(b.messages) ? b.messages : []).slice(-6)
      .map(m => ({ role: m && m.role === "assistant" ? "assistant" : "user", content: clean(m && m.content, 600) })).filter(m => m.content);
    const pf = b.profile && typeof b.profile === "object" ? b.profile : {};
    const profile = { skin: clean(pf.skin, 20), type: clean(pf.type, 20), concerns: (Array.isArray(pf.concerns) ? pf.concerns : []).map(c => clean(c, 20)).filter(c => CONCERNS[c]).slice(0, 6) };
    const lastUser = [...messages].reverse().find(m => m.role === "user");
    if (!lastUser && !profile.concerns.length && !profile.skin && !profile.type) return json({ error: "Tell me what you're looking for." }, 400);

    const db = env.DB; await ensureSchema(db);
    if (!(await rateLimit(db, "adv:" + await clientKey(request), PER_VISITOR_HOUR, 3600))) return json({ error: "You've asked a lot of questions — please try again in a little while.", code: "rate" }, 429);

    const catalog = await getCatalog(context);
    const inv = await loadInventory(db); const today = cairoToday();
    const visibleCats = new Set(catalog.categories.map(c => c.id));
    const available = catalog.products.filter(p => visibleCats.has(p.cat) && !p.hidden && (hasVariants(p)
      ? p.variants.options.some(o => availability(p, o.id, inv, today).ok)
      : availability(p, null, inv, today).ok));
    const query = messages.filter(m => m.role === "user").map(m => m.content).join(" \n ");
    const ranked = rank(available, Object.assign({ query }, profile));
    const shortlist = ranked.slice(0, 35).map(r => r.p);
    const ids = new Set(shortlist.map(p => p.id));
    const catName = id => { const c = catalog.categories.find(x => x.id === id); return c ? nameOf(c.name, "en") : id; };
    const basic = () => {
      const top = ranked.filter(r => r.score > 1).slice(0, 4).map(r => r.p.id);
      return { reply: top.length ? T[lang].intro : T[lang].none, products: top, source: "basic" };
    };

    // AI answer (limited per day for the whole store, so the free allowance isn't used up)
    let useAi = !!env.AI && shortlist.length > 0;
    if (useAi) useAi = await rateLimit(db, "adv-ai:" + today, AI_PER_DAY, 86400);
    if (!useAi) return json(basic());

    const list = shortlist.map(p => {
      const d = (nameOf(p.desc, "en") || nameOf(p.desc, "ar")).replace(/\s+/g, " ").slice(0, 110);
      return `${p.id} | ${nameOf(p.name, "en")}${p.name && p.name.ar ? " / " + p.name.ar : ""} | ${p.price} | ${catName(p.cat)}${p.size ? " | " + p.size : ""}${d ? " | " + d : ""}`;
    }).join("\n");
    const profileText = profile.skin || profile.concerns.length || profile.type
      ? `My skin type: ${profile.skin || "not sure"}. Concerns: ${profile.concerns.join(", ").replace(/_/g, " ") || "none"}. Product type: ${profile.type || "any"}.` : "";
    const chat = [{ role: "system", content: systemPrompt(lang, list, catalog.settings.storeName || "The Elf Shop") }];
    if (profileText) chat.push({ role: "user", content: profileText });
    for (const m of messages) chat.push(m);
    if (chat[chat.length - 1].role !== "user") chat.push({ role: "user", content: "Please recommend products for me." });

    for (const model of [env.ADVISOR_MODEL, ...MODELS].filter(Boolean)) {
      try {
        const out = await env.AI.run(model, { messages: chat, temperature: 0.3, max_tokens: 500 });
        const r = parseReply(out, ids);
        if (r) {
          if (!r.products.length && ranked[0] && ranked[0].score > 3) r.products = ranked.filter(x => x.score > 3).slice(0, 2).map(x => x.p.id);
          return json(Object.assign(r, { source: "ai" }));
        }
      } catch (e) {
        if (/limit|quota|neuron|capacity|429/i.test(String(e && e.message))) break;
      }
    }
    return json(basic());
  } catch (e) { return errorResponse(e); }
}
