/* =========================================================
   THE ELF SHOP — ADMIN PANEL
   ---------------------------------------------------------
   Edits a draft of assets/js/data.js in this browser, lets you
   preview it on the real site, then publishes it to GitHub.
   ========================================================= */
(function () {
  "use strict";

  const LANGS = [["ar", "Arabic"], ["en", "English"], ["ko", "Korean"]];
  const LS = { draft: "elf_admin_draft", dbase: "elf_admin_draft_base", base: "elf_admin_base", gh: "elf_admin_gh", token: "elf_admin_token", preview: "elf_admin_preview" };
  const ART_TYPES = ["bottle", "tube", "jar", "pouch", "ramen", "snack", "drink", "album", "lightstick", "photocard", "fan", "chopsticks", "clip", "keychain"];
  const DEFAULT_THEME = { blue: "#2230D9", navy: "#0A0F5C", gold: "#C9A44C" };
  const TEXTS = window.ELF_I18N;

  /* ---------- utils ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const clone = o => JSON.parse(JSON.stringify(o));
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const slugify = s => String(s || "").toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);
  const ls = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set(k, v) { localStorage.setItem(k, JSON.stringify(v)); },
    del(k) { try { localStorage.removeItem(k); } catch (e) {} }
  };
  const getPath = (o, path) => path.split(".").reduce((a, k) => (a == null ? a : a[k]), o);
  function setPath(o, path, v) {
    const ks = path.split("."); const last = ks.pop();
    const target = ks.reduce((a, k) => (a[k] == null ? (a[k] = {}) : a[k]), o);
    target[last] = v;
  }
  function toast(msg, err) {
    const el = $("#toast"); el.textContent = msg; el.className = "toast show" + (err ? " err" : "");
    clearTimeout(el._t); el._t = setTimeout(() => (el.className = "toast"), err ? 5000 : 2600);
  }

  /* ---------- data: published baseline + working draft ---------- */
  function normalize(d) {
    d.settings = d.settings || {};
    const s = d.settings;
    s.social = s.social || {};
    // shipping v2: a fee per governorate (EGP) + free shipping above a subtotal. Older files get the store's standard rates.
    if (!s.shipping || s.shipping.v !== 2) s.shipping = { v: 2, defaultFee: 90, rates: { Cairo: 75, Alexandria: 75 }, freeAbove: 2000 };
    s.shipping.rates = s.shipping.rates || {};
    s.leadPopup = s.leadPopup || { enabled: true, delaySeconds: 25 };
    s.currency = s.currency || { ar: "ج.م", en: "EGP", ko: "EGP" };
    s.heroProducts = s.heroProducts || [];
    s.inventory = Object.assign({ lowStock: 3, expiryDays: 30 }, s.inventory || {});
    d.theme = d.theme || {}; d.categories = d.categories || []; d.products = d.products || []; d.reviews = d.reviews || [];
    d.texts = d.texts || {}; LANGS.forEach(([l]) => (d.texts[l] = d.texts[l] || {}));
    const tri3 = o => Object.assign({ ar: "", en: "", ko: "" }, o || {});
    d.products.forEach(p => {
      p.images = p.images || []; p.tags = p.tags || []; p.art = p.art || { type: "bottle", c1: "#EEF0FF", c2: "#2B35D8", label: "" };
      p.name = tri3(p.name); p.desc = tri3(p.desc); p.usage = tri3(p.usage);
      if (p.variants && !(Array.isArray(p.variants.options) && p.variants.options.length)) delete p.variants;
      if (p.variants) { p.variants.name = tri3(p.variants.name); p.variants.type = p.variants.type || "color"; p.variants.options.forEach(o => { o.name = tri3(o.name); }); }
    });
    d.reviews.forEach(r => { r.city = tri3(r.city); r.text = tri3(r.text); });
    return d;
  }
  let base = window.ELF_DATA;
  const savedBase = ls.get(LS.base);            // what this browser last published (the live file may lag a minute behind)
  if (savedBase && savedBase.updatedAt > base.updatedAt) base = savedBase; else ls.del(LS.base);
  base = normalize(clone(base));
  let data = normalize(ls.get(LS.draft) || clone(base));

  const fingerprint = d => JSON.stringify(Object.assign({}, d, { updatedAt: 0 }));
  const isDirty = () => fingerprint(data) !== fingerprint(base);
  let saveTimer;
  function save(now) {
    clearTimeout(saveTimer);
    const run = () => {
      try { ls.set(LS.draft, data); if (!ls.get(LS.dbase)) ls.set(LS.dbase, base.updatedAt); }
      catch (e) { toast("This browser's storage is full. Publish your changes to free space (photos are moved to the site when you publish).", true); }
      refreshChrome();
    };
    if (now) run(); else saveTimer = setTimeout(run, 250);
  }

  /* ---------- small render helpers ---------- */
  const uploaded = {}; // just-published photo path → local copy, shown until the live site has the file
  const show = src => uploaded[src] || (/^(data:|https?:|\/)/i.test(src || "") ? src : "/" + src); // absolute, so /admin/orders works too
  const thumb = p => (p.images && p.images.length ? `<img src="${esc(show(p.images[0]))}" alt="">` : window.elfArt(p.art, 0));
  const catName = id => { const c = data.categories.find(c => c.id === id); return c ? (c.name.en || c.id) : id; };
  const field = (label, path, o = {}) => {
    const v = getPath(data, path);
    return `<label class="f"><span>${label}</span><input data-path="${path}" ${o.kind ? `data-kind="${o.kind}"` : ""} type="${o.type || "text"}" value="${esc(v == null ? "" : v)}" placeholder="${esc(o.ph || "")}" ${o.attrs || ""}>${o.hint ? `<small>${o.hint}</small>` : ""}</label>`;
  };
  // fields whose Arabic ↔ English text is translated automatically
  const TR_PATHS = /^(products\.\d+\.(name|desc|usage|variants\.name|variants\.options\.\d+\.name)|categories\.\d+\.(name|desc)|reviews\.\d+\.(text|city))$/;
  const autoTranslated = new Set(); // "path.lang" filled by the translator in this session (highlighted until edited)
  const tri = (label, path, rows) => {
    const tr = TR_PATHS.test(path);
    return `<div class="tri"><span class="lbl">${label}${tr ? `<span class="tr-acts"><button type="button" class="tr-btn" data-act="tr" data-path="${path}" data-from="ar" data-to="en" title="Translate the Arabic text into English">AR → EN</button><button type="button" class="tr-btn" data-act="tr" data-path="${path}" data-from="en" data-to="ar" title="Translate the English text into Arabic">EN → AR</button></span>` : ""}</span><div class="tri-row">${LANGS.map(([l]) => {
      const v = esc(getPath(data, path + "." + l) || ""); const dir = l === "ar" ? 'dir="rtl"' : "";
      const auto = autoTranslated.has(`${path}.${l}`) ? ' class="tr-auto" title="Translated automatically — check it and edit if needed"' : "";
      return `<div class="tri-f"><span class="tag">${l.toUpperCase()}</span>${rows ? `<textarea data-path="${path}.${l}" rows="${rows}" ${dir}${auto}>${v}</textarea>` : `<input data-path="${path}.${l}" value="${v}" ${dir}${auto}>`}</div>`;
    }).join("")}</div>${tr ? `<small class="tr-note">Write in Arabic or English — the other language is filled in automatically and stays editable.</small>` : ""}</div>`;
  };

  /* ---------- auto-translation (Cloudflare Workers AI via /admin/api/translate) ---------- */
  const LNAME = { ar: "Arabic", en: "English", ko: "Korean" };
  const hasArabic = s => /[؀-ۿ]/.test(String(s || ""));
  async function translate(texts, from, to) {
    const out = [];
    for (let i = 0; i < texts.length; i += 20) {
      let res;
      try {
        res = await fetch("/admin/api/translate", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ from, to, texts: texts.slice(i, i + 20) }) });
      } catch (e) { throw new Error("Auto-translate couldn't be reached. Your admin sign-in may have expired — reload the page and sign in again."); }
      const j = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (!j.error && [404, 405, 501].includes(res.status)) throw new Error("Auto-translate only works on the live site (elfshop.net/admin), not on this copy.");
        throw new Error(j.error || `Auto-translate failed (error ${res.status}).`);
      }
      out.push(...(j.translations || []));
    }
    return out;
  }
  async function translateField(path, from, to, auto) {
    const src = String(getPath(data, `${path}.${from}`) || "").trim();
    if (!src) { if (!auto) toast(`Write the ${LNAME[from]} text first.`, true); return; }
    const target = document.querySelector(`[data-path="${path}.${to}"]`);
    if (target) target.classList.add("tr-busy");
    try {
      const [out] = await translate([src], from, to);
      if (!out) throw new Error("The translator returned nothing — please type it yourself.");
      if (auto && String(getPath(data, `${path}.${to}`) || "").trim()) return; // typed by hand meanwhile — keep theirs
      setPath(data, `${path}.${to}`, out); autoTranslated.add(`${path}.${to}`); save();
      const el = document.querySelector(`[data-path="${path}.${to}"]`);
      if (el) { el.value = out; el.classList.add("tr-auto"); el.title = "Translated automatically — check it and edit if needed"; }
      if (live) live();
      nameProductFromEnglish(path);
    } catch (e) { toast(e.message, true); }
    finally { const el = document.querySelector(`[data-path="${path}.${to}"]`); if (el) el.classList.remove("tr-busy"); }
  }
  const check = (label, path) => `<label class="check"><input type="checkbox" data-path="${path}" ${getPath(data, path) ? "checked" : ""}>${label}</label>`;
  const artEditor = path => {
    const a = getPath(data, path) || {};
    return `<div class="grid2" style="grid-template-columns:repeat(4,1fr)">
      <label class="f"><span>Illustration</span><select data-path="${path}.type">${ART_TYPES.map(t => `<option ${a.type === t ? "selected" : ""}>${t}</option>`).join("")}</select></label>
      <label class="f"><span>Background</span><input type="color" data-path="${path}.c1" value="${esc(a.c1 || "#EEF0FF")}"></label>
      <label class="f"><span>Main color</span><input type="color" data-path="${path}.c2" value="${esc(a.c2 || "#2B35D8")}"></label>
      <label class="f"><span>Label text</span><input data-path="${path}.label" value="${esc(a.label || "")}" maxlength="10"></label>
    </div>`;
  };

  /* ---------- shipping summary (settings + dashboard) ---------- */
  function shippingSummary() {
    const s = data.settings.shipping; const groups = {};
    Object.keys(s.rates).forEach(g => { const f = s.rates[g]; if (f != null && f !== s.defaultFee) (groups[f] = groups[f] || []).push(g); });
    const parts = Object.keys(groups).sort((a, b) => a - b).map(f => `${groups[f].join(" & ")}: ${f} EGP`);
    if (s.defaultFee != null) parts.push(`${parts.length ? "Other governorates" : "All governorates"}: ${s.defaultFee} EGP`);
    parts.push(s.freeAbove != null ? `Free shipping above ${Number(s.freeAbove).toLocaleString("en-US")} EGP` : "No free shipping");
    return parts.join(" · ");
  }
  const govCountText = () => { const n = Object.values(data.settings.shipping.rates).filter(v => v != null).length; return n ? `(${n} set)` : "(none — every governorate uses the standard fee)"; };

  /* =======================================================
     LIVE DATA — orders, stock & expiry, subscribers (store database, /admin/api/*)
     ======================================================= */
  const API = { inv: { loaded: false, items: {}, error: "Loading stock…" }, stats: null, statsErr: "", statsAt: 0, orders: null, ordersErr: "", ordersAt: 0, subs: null, subsErr: "", subsAt: 0 };
  async function api(path, opts = {}) {
    let res;
    try {
      res = await fetch("/admin/api/" + path, { method: opts.method || "GET", credentials: "same-origin",
        headers: opts.body ? { "Content-Type": "application/json" } : {}, body: opts.body ? JSON.stringify(opts.body) : undefined });
    } catch (e) { throw new Error("Couldn't reach the store's server. Your admin sign-in may have expired — reload the page."); }
    const j = await res.json().catch(() => ({}));
    if (!res.ok) {
      if (!j.error && [404, 405, 501].includes(res.status)) throw new Error("Orders, stock and subscribers only work on the live site (elfshop.net/admin).");
      throw Object.assign(new Error(j.error || `Error ${res.status}`), { status: res.status });
    }
    return j;
  }
  const invKey = (pid, vid) => (vid ? pid + "::" + vid : pid);
  const invRow = (pid, vid) => API.inv.items[invKey(pid, vid)] || null;
  async function loadInventory() {
    try { const j = await api("inventory"); API.inv = { loaded: true, items: j.items || {}, error: "" }; }
    catch (e) { API.inv = { loaded: false, items: {}, error: e.message }; }
    if (["product", "products", "dashboard"].includes(route().name)) render();
  }
  let invTimer = null, invQueue = {};
  function setInvStatus(t) { document.querySelectorAll("[data-inv-status]").forEach(el => { el.textContent = t; }); }
  function queueInv(pid, vid, patch) {
    const key = invKey(pid, vid);
    const cur = Object.assign({ product: pid, variant: vid || "", qty: null, expiry: null }, API.inv.items[key] || {}, invQueue[key] || {}, patch);
    invQueue[key] = cur;
    if (cur.qty == null && !cur.expiry) delete API.inv.items[key]; else API.inv.items[key] = cur;
    setInvStatus("Saving…"); clearTimeout(invTimer); invTimer = setTimeout(flushInv, 700);
  }
  async function flushInv() {
    clearTimeout(invTimer);
    const rows = Object.values(invQueue).map(r => ({ product: r.product, variant: r.variant || "", qty: r.qty, expiry: r.expiry || null })); invQueue = {};
    if (!rows.length) return true;
    try { await api("inventory", { method: "PUT", body: { rows } }); setInvStatus("✓ Saved"); API.statsAt = 0; return true; }
    catch (e) { setInvStatus(""); toast("Stock wasn't saved: " + e.message, true); return false; }
  }
  window.addEventListener("beforeunload", () => { if (Object.keys(invQueue).length) flushInv(); });
  const todayYmd = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Cairo", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
  const daysTo = ymd => Math.round((Date.parse(ymd + "T00:00:00Z") - Date.parse(todayYmd() + "T00:00:00Z")) / 86400000);
  function expiryHint(ymd) {
    if (!ymd) return "Optional. After this date the product shows “Sold out”.";
    const d = daysTo(ymd);
    return d < 0 ? `<b style="color:var(--bad)">Expired ${-d} day(s) ago — shown as sold out.</b>` : d <= data.settings.inventory.expiryDays ? `<b style="color:#8a6100">Expires in ${d} day(s).</b>` : `Expires in ${d} days.`;
  }
  // chips for the product list: stock, low, out, expiry
  function stockChips(p) {
    if (!API.inv.loaded) return "";
    const low = Number(data.settings.inventory.lowStock); const out = [];
    const base = invRow(p.id);
    if (p.variants) {
      const qs = p.variants.options.map(o => (invRow(p.id, o.id) || {}).qty).filter(q => q != null);
      if (qs.length) {
        const total = qs.reduce((a, b) => a + b, 0), none = qs.filter(q => q === 0).length;
        out.push(`<span class="chip ${none === p.variants.options.length ? "red" : none ? "gold" : ""}">Stock ${total}${none ? ` · ${none} option(s) out` : ""}</span>`);
      }
    } else if (base && base.qty != null) out.push(`<span class="chip ${base.qty === 0 ? "red" : base.qty <= low ? "gold" : ""}">${base.qty === 0 ? "Out of stock" : "Stock " + base.qty}</span>`);
    if (base && base.expiry) { const d = daysTo(base.expiry); if (d < 0) out.push('<span class="chip red">Expired</span>'); else if (d <= data.settings.inventory.expiryDays) out.push(`<span class="chip gold">Expires in ${d}d</span>`); }
    return out.join("");
  }
  async function loadStats(force) {
    if (!force && (API.statsLoading || Date.now() - API.statsAt < 30000)) return;
    API.statsLoading = true;
    try { API.stats = await api("stats"); API.statsErr = ""; } catch (e) { API.statsErr = e.message; }
    API.statsLoading = false; API.statsAt = Date.now();
    if (route().name === "dashboard") render(); else refreshChrome();
  }
  async function loadOrders(force) {
    if (!force && (API.ordersLoading || Date.now() - API.ordersAt < 20000)) return;
    API.ordersLoading = true;
    try { const j = await api("orders?limit=1000"); API.orders = j; API.ordersErr = ""; } catch (e) { API.ordersErr = e.message; }
    API.ordersLoading = false; API.ordersAt = Date.now();
    if (route().name === "orders") render();
  }
  async function loadSubs(force) {
    if (!force && (API.subsLoading || Date.now() - API.subsAt < 20000)) return;
    API.subsLoading = true;
    try { API.subs = (await api("subscribers")).subscribers; API.subsErr = ""; } catch (e) { API.subsErr = e.message; }
    API.subsLoading = false; API.subsAt = Date.now();
    if (route().name === "subscribers") render();
  }
  function downloadCsv(name, rows) {
    const csv = "\uFEFF" + rows.map(r => r.map(c => { c = c == null ? "" : String(c); return /[",\n\r]/.test(c) ? `"${c.replace(/"/g, '""')}"` : c; }).join(",")).join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }
  const fmtDate = iso => { try { return new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Cairo", dateStyle: "medium", timeStyle: "short" }).format(new Date(iso)); } catch (e) { return iso; } };
  const egp = n => (n == null ? "—" : Number(n).toLocaleString("en-US") + " EGP");
  const STATUS = { pending: "Pending", confirmed: "Confirmed", delivered: "Delivered", cancelled: "Cancelled" };

  /* ---------- navigation ---------- */
  const ICON = {
    dashboard: '<path d="M4 13h6V4H4zM14 20h6v-9h-6zM4 20h6v-4H4zM14 4v4h6V4z"/>',
    products: '<path d="M6 7h12l1 13H5L6 7z"/><path d="M9 7a3 3 0 0 1 6 0"/>',
    categories: '<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/>',
    reviews: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
    texts: '<path d="M5 6h14M5 12h14M5 18h9"/>',
    appearance: '<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor"/>',
    publish: '<path d="M12 16V4M7 9l5-5 5 5M5 20h14"/>',
    orders: '<path d="M5 4h14v16H5z"/><path d="M9 9h6M9 13h6M9 17h3"/>',
    subscribers: '<path d="M4 6h16v12H4z"/><path d="m4 7 8 6 8-6"/>'
  };
  const NAV = [["dashboard", "Dashboard"], ["orders", "Orders"], ["products", "Products"], ["categories", "Categories"], ["reviews", "Reviews"], ["subscribers", "Subscribers"], ["settings", "Store settings"], ["texts", "Site texts"], ["appearance", "Colors"], ["publish", "Publish"]];
  const state = { q: "", cat: "", tgroup: "hero", tq: "", busy: "" };
  const route = () => {
    let h = location.hash.slice(1);
    if (!h) { const m = /^\/admin\/([a-z]+)/.exec(location.pathname); h = m ? m[1] : "dashboard"; }
    const [name, arg] = h.split("/"); return { name, arg: arg ? decodeURIComponent(arg) : "" };
  };

  function refreshChrome() {
    const r = route(); const active = r.name === "product" || r.name === "import" ? "products" : r.name;
    const counts = { products: data.products.length, categories: data.categories.length, reviews: data.reviews.length, orders: API.stats && API.stats.orders.pending ? API.stats.orders.pending : null, subscribers: API.stats ? API.stats.subscribers : null };
    $("#nav").innerHTML = NAV.map(([id, label]) => `<a href="#${id}" class="${active === id ? "active" : ""}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICON[id]}</svg>${label}${counts[id] != null ? `<span class="n">${counts[id]}</span>` : ""}</a>`).join("");
    const d = isDirty(); const st = $("#status");
    st.className = "status " + (d ? "dirty" : "clean");
    st.textContent = d ? "Unpublished changes — customers don't see them yet" : "Everything is published";
  }

  /* =======================================================
     VIEWS
     ======================================================= */
  const views = {};
  let live = null; // optional function a view sets to update itself after each edit (without re-rendering inputs)

  /* ---------- Dashboard ---------- */
  function liveCards() {
    onShow = () => loadStats();
    if (!API.stats) return `<div class="card">${API.statsErr ? `<div class="note">${esc(API.statsErr)}</div>` : '<p class="sub">Loading orders…</p>'}</div>`;
    const o = API.stats.orders; const w = API.stats.stock;
    const card = (n, label, href, cls = "") => `<a class="stat link ${cls}" href="${href}"><b>${n}</b><span>${label}</span></a>`;
    const list = (items, fmt) => items.slice(0, 8).map(i => `<li><a href="#product/${encodeURIComponent(i.id)}">${esc(i.name)}</a> <small>${fmt(i)}</small></li>`).join("") + (items.length > 8 ? `<li><small>…and ${items.length - 8} more</small></li>` : "");
    const warn = [
      [w.expired, "Expired — shown as sold out", i => esc(i.expiry)],
      [w.out, "Out of stock", () => "0 left"],
      [w.expiring, `Expiring within ${API.stats.settings.expiryDays} days`, i => `${esc(i.expiry)} · ${i.days === 0 ? "today" : "in " + i.days + " days"}`],
      [w.low, `Low stock (${API.stats.settings.lowStock} or fewer)`, i => `${i.qty} left`]
    ].filter(x => x[0].length);
    return `
      <div class="stats">
        ${card(o.total, "Total orders", "#orders", "strong")}
        ${card(o.pending, "Pending", "#orders/pending", o.pending ? "warn" : "")}
        ${card(o.confirmed, "Confirmed", "#orders/confirmed")}
        ${card(o.delivered, "Delivered", "#orders/delivered")}
        ${card(o.cancelled, "Cancelled", "#orders/cancelled")}
        ${card(egp(o.sales), "Sales (not cancelled)", "#orders")}
        ${card(API.stats.subscribers, "Subscribers", "#subscribers")}
      </div>
      ${warn.length ? `<div class="card"><h2>Stock and expiry alerts</h2><p class="sub">These products also get an email alert. Expired and out-of-stock products show “Sold out” on the site automatically.</p>
        <div class="warn-grid">${warn.map(([items, title, fmt]) => `<div><h3>${title} <span class="chip">${items.length}</span></h3><ul class="warn-list">${list(items, fmt)}</ul></div>`).join("")}</div></div>` : ""}`;
  }

  /* ---------- Orders (/admin/orders) ---------- */
  function orderCard(o) {
    const wa = (o.whatsapp || o.phone || "").replace(/\D/g, "").replace(/^0/, "20");
    const line = (k, v, html) => v ? `<div class="kv"><span>${k}</span><b ${/[\u0600-\u06FF]/.test(v) ? 'dir="rtl"' : ""}>${html || esc(v).replace(/\n/g, "<br>")}</b></div>` : "";
    return `<details class="order st-${o.status}" ${state.openOrder === o.id ? "open" : ""} data-order="${esc(o.id)}">
      <summary>
        <span class="oid">${esc(o.id)}</span><span class="odate">${esc(fmtDate(o.created_at))}</span>
        <b class="oname" dir="auto">${esc(o.name)}</b><span class="ogov">${esc(o.gov)}</span>
        <b class="ototal">${egp(o.total)}</b><span class="chip ost ${o.status}">${STATUS[o.status] || o.status}</span>
      </summary>
      <div class="obody">
        <div class="ocols">
          <div>
            <h4>Items</h4>
            <table class="tbl small"><thead><tr><th>Product</th><th>Option</th><th class="num">Qty</th><th class="num">Price</th><th class="num">Total</th></tr></thead><tbody>
              ${o.items.map(i => `<tr><td><a href="#product/${encodeURIComponent(i.id)}">${esc(i.name.en || i.name.ar)}</a>${i.name.ar && i.name.en ? `<br><small dir="rtl">${esc(i.name.ar)}</small>` : ""}</td><td>${i.variant ? esc(i.variant.en || i.variant.ar) : "—"}</td><td class="num">${i.qty}</td><td class="num">${egp(i.price)}</td><td class="num"><b>${egp(i.price * i.qty)}</b></td></tr>`).join("")}
            </tbody></table>
            <div class="totals"><div><span>Subtotal</span><b>${egp(o.subtotal)}</b></div><div><span>Shipping (${esc(o.gov)})</span><b>${o.shipping == null ? "to confirm" : o.shipping === 0 ? "Free" : egp(o.shipping)}</b></div><div class="grand"><span>Grand total</span><b>${egp(o.total)}</b></div></div>
          </div>
          <div>
            <h4>Customer</h4>
            ${line("Name", o.name)}
            ${line("Phone", o.phone, `<a href="tel:${esc(o.phone)}">${esc(o.phone)}</a>${wa ? ` · <a href="https://wa.me/${esc(wa)}" target="_blank" rel="noopener">WhatsApp</a>` : ""}`)}
            ${line("WhatsApp", o.whatsapp)}${line("Email", o.email, o.email ? `<a href="mailto:${esc(o.email)}">${esc(o.email)}</a>` : "")}
            ${line("Governorate", o.gov)}${line("City / area", o.city)}${line("Address", o.address)}${line("Notes", o.notes)}
            ${line("Payment", o.payment === "instapay" ? "InstaPay" : "Cash on Delivery")}${line("Came from", o.attribution)}
            <label class="f" style="margin-top:12px"><span>Status</span><select data-order-status="${esc(o.id)}">${Object.entries(STATUS).map(([k, v]) => `<option value="${k}" ${o.status === k ? "selected" : ""}>${v}</option>`).join("")}</select>
              <small>Cancelling puts the items back in stock.</small></label>
          </div>
        </div>
      </div>
    </details>`;
  }
  function orderRows(status) {
    const q = (state.oq || "").trim().toLowerCase();
    const list = ((API.orders && API.orders.orders) || []).filter(o => (!status || o.status === status) &&
      (!q || [o.id, o.name, o.phone, o.whatsapp, o.email, o.gov, o.city, o.address].join(" ").toLowerCase().includes(q)));
    return list.length ? list.map(orderCard).join("") : `<div class="card empty">${API.orders ? "No orders here yet." : "Loading orders…"}</div>`;
  }
  views.orders = arg => {
    onShow = () => loadOrders();
    const status = STATUS[arg] ? arg : "";
    const c = (API.orders && API.orders.counts) || {};
    const total = Object.values(c).reduce((a, b) => a + b, 0);
    return `
      <div class="head"><div><h1>Orders</h1><p>Every order placed on the website. New orders are also emailed to you. Change the status as you confirm, ship and deliver them.</p></div>
        <div class="links"><button class="btn" data-act="orders-refresh">↻ Refresh</button><button class="btn" data-act="orders-csv" ${API.orders ? "" : "disabled"}>Export CSV</button></div></div>
      ${API.ordersErr ? `<div class="note">${esc(API.ordersErr)}</div>` : ""}
      <div class="tabs-row">
        <a href="#orders" class="${!status ? "on" : ""}">All <span>${total}</span></a>
        ${Object.entries(STATUS).map(([k, v]) => `<a href="#orders/${k}" class="${status === k ? "on" : ""}">${v} <span>${c[k] || 0}</span></a>`).join("")}
        <input type="search" placeholder="Search name, phone, order ID…" data-filter="oq" value="${esc(state.oq || "")}">
      </div>
      <div id="orows">${orderRows(status)}</div>`;
  };

  /* ---------- Subscribers (/admin/subscribers) ---------- */
  function subRows() {
    const q = (state.sq || "").trim().toLowerCase();
    const list = (API.subs || []).filter(s => !q || [s.email, s.name, s.phone, s.source].join(" ").toLowerCase().includes(q));
    if (!list.length) return `<tr><td colspan="6" class="empty">${API.subs ? "No subscribers yet." : "Loading…"}</td></tr>`;
    return list.map(s => `<tr><td><a href="mailto:${esc(s.email)}">${esc(s.email)}</a></td><td dir="auto">${esc(s.name || "")}</td><td dir="ltr">${esc(s.phone || "")}</td><td>${esc(s.source || "")}</td><td>${esc(fmtDate(s.created_at))}</td>
      <td class="acts"><button class="btn sm danger" data-act="sub-del" data-email="${esc(s.email)}">Remove</button></td></tr>`).join("");
  }
  views.subscribers = () => {
    onShow = () => loadSubs();
    return `
      <div class="head"><div><h1>Subscribers</h1><p>Everyone who signed up through the newsletter forms and pop-up. Export the list to import it into Brevo, Mailchimp or Excel.</p></div>
        <div class="links"><button class="btn" data-act="subs-refresh">↻ Refresh</button><button class="btn primary" data-act="subs-csv" ${API.subs && API.subs.length ? "" : "disabled"}>Export CSV (Excel)</button></div></div>
      ${API.subsErr ? `<div class="note">${esc(API.subsErr)}</div>` : ""}
      <div class="card">
        <div class="bar"><input type="search" placeholder="Search…" data-filter="sq" value="${esc(state.sq || "")}"><span class="hint">${API.subs ? API.subs.length + " subscriber(s)" : ""}</span></div>
        <div class="table-wrap"><table class="tbl"><thead><tr><th>Email</th><th>Name</th><th>Phone</th><th>Signed up via</th><th>Date</th><th></th></tr></thead><tbody id="srows">${subRows()}</tbody></table></div>
      </div>`;
  };

  views.dashboard = () => {
    const P = data.products; const visible = P.filter(p => !p.hidden);
    const noPhoto = visible.filter(p => !p.images.length).length;
    const placeholderReviews = data.reviews.filter(r => /^customer name$/i.test((r.name || "").trim())).length;
    const s = data.settings; const connected = !!ghCfg().token;
    const chk = (ok, title, sub, link, linkText) => `<li class="${ok ? "done" : "todo"}"><span class="dot">${ok ? "✓" : "!"}</span><span><b>${title}</b><small>${sub}</small></span>${link ? `<a class="btn sm" href="${link}">${linkText}</a>` : ""}</li>`;
    return `
      <div class="head"><div><h1>Dashboard</h1><p>An overview of your store. Changes you make here are saved as a draft in this browser until you publish.</p></div>
        <button class="btn" data-act="stats-refresh">↻ Refresh</button></div>
      ${liveCards()}
      <div class="stats">
        <div class="stat"><b>${visible.length}</b><span>Products on the site</span></div>
        <div class="stat"><b>${P.length - visible.length}</b><span>Hidden products</span></div>
        <div class="stat"><b>${visible.filter(p => p.oldPrice).length}</b><span>On sale</span></div>
        <div class="stat"><b>${visible.filter(p => p.soldOut).length}</b><span>Sold out</span></div>
        <div class="stat"><b>${data.categories.length}</b><span>Categories</span></div>
        <div class="stat"><b>${data.reviews.length}</b><span>Reviews</span></div>
      </div>
      <div class="card"><h2>Launch checklist</h2><p class="sub">Things to finish before sending customers to the site.</p>
        <ul class="checks">
          ${chk(noPhoto === 0, "Product photos", noPhoto ? `${noPhoto} of ${visible.length} visible products still use an illustration instead of a real photo.` : "Every visible product has a photo.", "#products", "Products")}
          ${chk(placeholderReviews === 0, "Real customer reviews", placeholderReviews ? `${placeholderReviews} review(s) are still placeholders. Replace them with reviews from your Facebook page.` : "No placeholder reviews left.", "#reviews", "Reviews")}
          ${chk(!!s.metaPixelId, "Facebook (Meta) Pixel", s.metaPixelId ? "Pixel ID is set — ad tracking is active." : "No Pixel ID yet. Add it to track ads and build audiences.", "#settings", "Settings")}
          ${chk(s.shipping.defaultFee != null, "Shipping fees", s.shipping.defaultFee != null ? shippingSummary() : 'No standard fee — checkout shows "confirmed on WhatsApp" for most governorates.', "#settings", "Settings")}
          ${chk(connected, "Publishing connection", connected ? "Connected to GitHub — you can publish from this browser." : "Connect to GitHub once so the Publish button can update the live site.", "#publish", "Publish")}
        </ul>
      </div>
      <div class="card"><h2>Orders and customers</h2>
        <p class="sub">The site has no database: every order, newsletter sign-up and contact message is emailed to <b>${esc(s.email)}</b>, and orders are also sent to WhatsApp. Open them here:</p>
        <div class="links">
          <a class="btn" target="_blank" rel="noopener" href="https://mail.google.com/mail/u/0/#search/${encodeURIComponent('subject:"New order"')}">Orders in Gmail ↗</a>
          <a class="btn" target="_blank" rel="noopener" href="https://mail.google.com/mail/u/0/#search/${encodeURIComponent('subject:"New subscriber"')}">Subscribers in Gmail ↗</a>
          <a class="btn" target="_blank" rel="noopener" href="https://mail.google.com/mail/u/0/#search/${encodeURIComponent('subject:"Website inquiry"')}">Inquiries in Gmail ↗</a>
          <a class="btn" target="_blank" rel="noopener" href="https://web.whatsapp.com/">WhatsApp Web ↗</a>
        </div>
      </div>`;
  };

  /* ---------- Products list ---------- */
  function productRows() {
    const q = state.q.trim().toLowerCase();
    const filtered = !!(q || state.cat);
    const list = data.products.map((p, i) => ({ p, i })).filter(({ p }) =>
      (!state.cat || p.cat === state.cat) && (!q || [p.id, p.name.ar, p.name.en, p.name.ko].join(" ").toLowerCase().includes(q)));
    if (!list.length) return `<tr><td colspan="5" class="empty">No products found.</td></tr>`;
    return list.map(({ p, i }) => `
      <tr>
        <td><a class="pname" href="#product/${encodeURIComponent(p.id)}"><span class="thumb">${thumb(p)}</span><span><b>${esc(p.name.en || p.name.ar || p.id)}</b><small dir="auto">${esc(p.name.ar || "")}</small></span></a></td>
        <td>${esc(catName(p.cat))}</td>
        <td class="num"><b>${Number(p.price || 0).toLocaleString("en-US")}</b> EGP${p.oldPrice ? `<br><small><s>${Number(p.oldPrice).toLocaleString("en-US")}</s></small>` : ""}</td>
        <td>${p.hidden ? '<span class="chip grey">Hidden</span>' : ""}${p.soldOut ? '<span class="chip dark">Sold out</span>' : ""}${p.oldPrice ? '<span class="chip red">Sale</span>' : ""}${p.tags.includes("best") ? '<span class="chip gold">Best seller</span>' : ""}${p.tags.includes("new") ? '<span class="chip">New</span>' : ""}${p.images.length ? "" : '<span class="chip grey">No photo</span>'}${p.variants ? `<span class="chip">${p.variants.options.length} options</span>` : ""}${stockChips(p)}</td>
        <td class="acts">
          ${filtered ? "" : `<button class="btn sm icon" data-act="p-move" data-i="${i}" data-d="-1" title="Move up" ${i === 0 ? "disabled" : ""}>↑</button><button class="btn sm icon" data-act="p-move" data-i="${i}" data-d="1" title="Move down" ${i === data.products.length - 1 ? "disabled" : ""}>↓</button>`}
          <a class="btn sm" href="#product/${encodeURIComponent(p.id)}">Edit</a>
          <button class="btn sm" data-act="p-dup" data-i="${i}">Duplicate</button>
          <button class="btn sm danger" data-act="p-del" data-i="${i}">Delete</button>
        </td>
      </tr>`).join("");
  }
  views.products = () => `
    <div class="head"><div><h1>Products</h1><p>Add, edit, hide or delete products. The order here is the order customers see in the shop.</p></div>
      <div class="links"><a class="btn" href="#import">⇪ Import from Excel / CSV</a><button class="btn primary" data-act="p-add">+ Add product</button></div></div>
    ${state.impResult ? `<div class="note ok-note">${state.impResult} <a href="#" data-act="imp-dismiss">Dismiss</a></div>` : ""}
    <div class="card">
      <div class="bar">
        <input type="search" placeholder="Search products…" data-filter="q" value="${esc(state.q)}">
        <select data-filter="cat"><option value="">All categories</option>${data.categories.map(c => `<option value="${esc(c.id)}" ${state.cat === c.id ? "selected" : ""}>${esc(c.name.en || c.id)}</option>`).join("")}</select>
      </div>
      <div class="table-wrap"><table class="tbl"><thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Status</th><th></th></tr></thead><tbody id="rows">${productRows()}</tbody></table></div>
    </div>`;

  /* ---------- Product editor ---------- */
  views.product = id => {
    const i = data.products.findIndex(p => p.id === id);
    if (i < 0) return `<div class="card empty">Product not found. <a href="#products">Back to products</a></div>`;
    const p = data.products[i]; const P = `products.${i}`;
    live = () => {
      const pv = $("#pv"); if (!pv) return;
      pv.innerHTML = `<div class="pv-card"><div class="pv-media">${thumb(p)}</div><div class="pv-body"><small>${esc(catName(p.cat))}</small><b>${esc(p.name.en || "—")}</b><b dir="rtl" style="font-weight:600">${esc(p.name.ar || "")}</b><div class="pr">${Number(p.price || 0).toLocaleString("en-US")} EGP${p.oldPrice ? `<s>${Number(p.oldPrice).toLocaleString("en-US")}</s>` : ""}</div></div></div>`;
      const ap = $("#art-pv"); if (ap) ap.innerHTML = window.elfArt(p.art, 0);
    };
    return `
      <div class="head"><div><a href="#products">← All products</a><h1 style="margin-top:6px">${esc(p.name.en || p.name.ar || "New product")}</h1></div>
        <div class="links"><button class="btn" data-act="preview" data-url="/product.html?id=${encodeURIComponent(p.id)}">👁 Preview on site</button><button class="btn danger" data-act="p-del" data-i="${i}">Delete</button></div></div>
      ${p.hidden ? `<div class="note">This product is <b>hidden</b> — customers can't see it. Untick “Hidden” below when it's ready.</div>` : ""}
      <div class="cols">
        <div>
          <div class="card"><h2>Name and description</h2><p class="sub">Fill in all three languages. If Korean or English is left empty, the English text is shown.</p>
            ${tri("Product name", P + ".name")}
            ${tri("Description", P + ".desc", 4)}
            ${tri("How to use", P + ".usage", 3)}
          </div>
          <div class="card"><h2>Price and details</h2>
            <div class="grid3" style="margin-bottom:14px">
              ${field("Price (EGP)", P + ".price", { type: "number", kind: "num", attrs: 'min="0" step="1"' })}
              ${field("Old price (optional)", P + ".oldPrice", { type: "number", kind: "num", attrs: 'min="0" step="1"', hint: "Fill this to show a Sale badge and discount %." })}
              ${field("Size / weight", P + ".size", { ph: "e.g. 100 ml" })}
            </div>
            <div class="grid2" style="margin-bottom:14px">
              <label class="f"><span>Category</span><select data-path="${P}.cat">${data.categories.map(c => `<option value="${esc(c.id)}" ${p.cat === c.id ? "selected" : ""}>${esc(c.name.en || c.id)}</option>`).join("")}</select></label>
              <label class="f"><span>Link name (ID)</span><input data-rename="product" data-i="${i}" value="${esc(p.id)}"><small>Used in the product's web address. Lowercase letters, numbers and dashes.</small></label>
            </div>
            <div class="checkrow">
              <label class="check"><input type="checkbox" data-tag="${i}|best" ${p.tags.includes("best") ? "checked" : ""}>Best seller (homepage)</label>
              <label class="check"><input type="checkbox" data-tag="${i}|new" ${p.tags.includes("new") ? "checked" : ""}>New badge</label>
              ${check("Sold out", P + ".soldOut")}
              <label class="check"><input type="checkbox" data-path="${P}.hidden" data-rerender ${p.hidden ? "checked" : ""}>Hidden</label>
            </div>
          </div>
          ${stockCard(p)}
          ${variantsCard(p, i)}
          <div class="card"><h2>Photos</h2><p class="sub">Square photos look best. They are resized automatically. The first photo is the main one.</p>
            <div class="imgs">
              ${p.images.map((src, n) => `<div class="img"><img src="${esc(show(src))}" alt="">${n === 0 ? '<span class="main-tag">MAIN</span>' : ""}<div class="img-acts">${n ? `<button data-act="img-main" data-i="${i}" data-n="${n}">Make main</button>` : ""}<button data-act="img-del" data-i="${i}" data-n="${n}">Remove</button></div></div>`).join("")}
              <label class="upload"><input type="file" accept="image/*" multiple data-upload="${i}"><span>+ Add photos</span></label>
            </div>
          </div>
          ${p.images.length ? "" : `<div class="card"><h2>Illustration (used until you add a photo)</h2>
            <div style="display:grid;grid-template-columns:120px 1fr;gap:16px;align-items:center"><div class="thumb" id="art-pv" style="width:120px;height:120px">${window.elfArt(p.art, 0)}</div>${artEditor(P + ".art")}</div></div>`}
        </div>
        <aside class="pv"><div class="lbl" style="margin-bottom:8px">How it looks in the shop</div><div id="pv"></div></aside>
      </div>`;
  };

  /* ---------- Stock & expiry + options (variants) in the product editor ---------- */
  // a product whose link name changed but isn't published yet keeps its stock under the old name
  const renames = () => ls.get("elf_admin_renames") || {}; // { newId: oldIdOnTheLiveSite }
  const invId = p => renames()[p.id] || p.id;
  function stockCard(p) {
    const off = !API.inv.loaded; const id = invId(p); const b = invRow(id) || {};
    return `<div class="card"><h2>Stock and expiry</h2>
      <p class="sub">Saved instantly — no need to Publish. Each order takes its pieces off the stock; at 0, or after the expiry date, the product shows “Sold out” and can't be added to the cart. Leave the stock empty to sell without counting.</p>
      ${off ? `<div class="note">${esc(API.inv.error)}</div>` : ""}
      <div class="grid3">
        ${p.variants ? `<div class="f"><span>Stock</span><small style="margin-top:6px">Set per option in “Options” below.</small></div>`
          : `<label class="f"><span>Stock quantity</span><input type="number" min="0" step="1" data-inv="${esc(id)}|" data-inv-field="qty" value="${b.qty == null ? "" : b.qty}" placeholder="not counted" ${off ? "disabled" : ""}></label>`}
        <label class="f"><span>Expiry date</span><input type="date" data-inv="${esc(id)}|" data-inv-field="expiry" value="${esc(b.expiry || "")}" ${off ? "disabled" : ""}><small data-exp-hint>${expiryHint(b.expiry)}</small></label>
        <div class="f"><span>&nbsp;</span><span class="hint" data-inv-status></span></div>
      </div></div>`;
  }
  function variantsCard(p, i) {
    const P = `products.${i}`;
    const head = `<h2>Options — colors, shades, styles, sizes</h2>`;
    if (!p.variants) return `<div class="card">${head}<p class="sub">Use this when one product comes in several versions (e.g. lip tint shades, pendant gold/silver, pot sizes). Customers must choose one before adding to cart, and each option can have its own photo and stock.</p>
      <button class="btn" data-act="v-enable" data-i="${i}">+ Add options</button></div>`;
    const V = p.variants; const type = V.type || "color"; const id = invId(p); const off = !API.inv.loaded;
    return `<div class="card">${head}
      <p class="sub">Customers must choose one before adding to cart. Stock is saved instantly; names, colors and photos go live when you Publish.</p>
      <div class="grid2" style="grid-template-columns:2fr 1fr;align-items:start">
        ${tri("What customers choose (e.g. Color, Shade, Style, Size)", P + ".variants.name")}
        <label class="f"><span>Show options as</span><select data-path="${P}.variants.type" data-rerender>${[["color", "Color swatches"], ["text", "Text buttons"], ["image", "Photos"]].map(([v, l]) => `<option value="${v}" ${type === v ? "selected" : ""}>${l}</option>`).join("")}</select></label>
      </div>
      <div class="vhead"><span>${type === "color" ? "Color" : ""}</span><span>Photo</span><span>Name (Arabic)</span><span>Name (English)</span><span>Stock</span><span></span></div>
      <div class="vlist">${V.options.map((o, j) => { const O = `${P}.variants.options.${j}`; const r = invRow(id, o.id) || {}; return `
        <div class="vrow">
          <span>${type === "color" ? `<input type="color" class="vsw" data-path="${O}.swatch" value="${esc(/^#[0-9a-f]{6}$/i.test(o.swatch || "") ? o.swatch : "#cccccc")}" title="Color">` : ""}</span>
          <div class="vimg">${o.image ? `<img src="${esc(show(o.image))}" alt=""><button type="button" data-act="v-img-del" data-i="${i}" data-j="${j}" title="Remove photo">×</button>` : `<label title="Add a photo for this option">+ Photo<input type="file" accept="image/*" data-vupload="${i}|${j}" hidden></label>`}</div>
          <input data-path="${O}.name.ar" value="${esc(o.name.ar)}" dir="rtl" placeholder="مثلاً: وردي">
          <input data-path="${O}.name.en" value="${esc(o.name.en)}" placeholder="e.g. Pink">
          <input type="number" min="0" step="1" class="vqty" data-inv="${esc(id)}|${esc(o.id)}" data-inv-field="qty" value="${r.qty == null ? "" : r.qty}" placeholder="—" title="Stock — leave empty to sell without counting" ${off ? "disabled" : ""}>
          <span class="vacts"><button class="btn sm icon" data-act="v-move" data-i="${i}" data-j="${j}" data-d="-1" ${j === 0 ? "disabled" : ""} title="Move up">↑</button><button class="btn sm icon" data-act="v-move" data-i="${i}" data-j="${j}" data-d="1" ${j === V.options.length - 1 ? "disabled" : ""} title="Move down">↓</button><button class="btn sm danger" data-act="v-del" data-i="${i}" data-j="${j}">Delete</button></span>
        </div>`; }).join("")}</div>
      <div class="bar" style="margin-top:12px"><button class="btn" data-act="v-add" data-i="${i}">+ Add option</button><button class="btn danger" data-act="v-off" data-i="${i}">Remove all options</button><span class="hint" data-inv-status></span></div>
    </div>`;
  }
  const newOption = () => ({ id: "o" + Math.random().toString(36).slice(2, 7), name: { ar: "", en: "", ko: "" }, swatch: "#e48aa6", image: "" });

  /* ---------- Bulk import (Excel / CSV) ---------- */
  const IMP_COLS = [
    // [key, label, header pattern] — first match wins, so specific columns come before general ones
    ["nameAr", "Name (Arabic)", /((name|title|product)\s*\(?\s*(ar|arabic)\b)|((arabic|عرب).*(name|اسم))|((اسم|الاسم).*(عرب|بالعربي))/i],
    ["nameEn", "Name (English)", /((name|title|product)\s*\(?\s*(en|english)\b)|((english|انجليز|إنجليز).*(name|اسم))|((اسم|الاسم).*(انجليز|إنجليز|english))/i],
    ["stock", "Stock", /(stock|qty|quantity|inventory|الكمية|المخزون|كمية|العدد)/i],
    ["expiry", "Expiry date", /(expir|best before|use by|صلاحية|الصلاحية|انتهاء)/i],
    ["oldPrice", "Old price", /((old|before|compare|original|regular).*price)|(price.*(before|old))|(السعر\s*(القديم|قبل))|(قبل\s*الخصم)/i],
    ["name", "Product name", /(name|product|item|title|اسم|المنتج|الصنف)/i],
    ["price", "Price", /(price|cost|سعر|ثمن)/i],
    ["cat", "Category", /(categ|catalog|type|collection|section|قسم|فئة|تصنيف|نوع|كتالوج)/i],
    ["desc", "Description", /(desc|details|وصف|تفاصيل)/i],
    ["size", "Size", /(size|weight|volume|حجم|وزن|مقاس)/i],
    ["image", "Image URL", /(image|photo|picture|صورة|صور)/i]
  ];
  const toNumber = v => {
    if (typeof v === "number") return v;
    let s = String(v || "").replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/[۰-۹]/g, d => "۰۱۲۳۴۵۶۷۸۹".indexOf(d))
      .replace(/٫/g, ".").replace(/٬/g, ",").replace(/[^\d.,]/g, "");
    // "1.250,50" or "12,5" → European decimal comma; "1,250" / "1,250.50" → thousands comma
    if (/^\d{1,3}(\.\d{3})+,\d{1,2}$/.test(s) || /^\d+,\d{1,2}$/.test(s)) s = s.replace(/\./g, "").replace(",", ".");
    else s = s.replace(/,/g, "");
    return s && !isNaN(s) ? Math.round(Number(s) * 100) / 100 : NaN;
  };
  const norm = s => String(s == null ? "" : s).trim().toLowerCase().replace(/\s+/g, " ");
  // expiry dates: Excel date cells, 2027-05-31, 31/05/2027 (day first), 05/2027 (end of that month)
  function toDate(v) {
    if (v === "" || v == null) return null;
    const ok = (y, m, d) => { y = +y; m = +m; d = +d; if (!(m >= 1 && m <= 12 && d >= 1 && d <= 31 && y > 1990 && y < 2200)) return undefined; return `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`; };
    if (typeof v === "number") return v > 20000 && v < 120000 ? new Date(Date.UTC(1899, 11, 30) + Math.round(v) * 86400000).toISOString().slice(0, 10) : undefined;
    const s = String(v).trim().replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d)); let m;
    if ((m = /^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})/.exec(s))) return ok(m[1], m[2], m[3]);
    if ((m = /^(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})$/.exec(s))) return ok(m[3], m[2], m[1]);
    if ((m = /^(\d{1,2})[-/.](\d{4})$/.exec(s))) return ok(m[2], m[1], new Date(Date.UTC(+m[2], +m[1], 0)).getUTCDate());
    if (/^\d{5}$/.test(s)) return toDate(Number(s));
    return undefined;
  }
  function findCategory(label) {
    const n = norm(label); if (!n) return null;
    return data.categories.find(c => [c.id, c.name.en, c.name.ar, c.name.ko].some(x => norm(x) === n) || slugify(c.name.en) === slugify(label)) || null;
  }
  function findProduct(names) {
    const ns = names.map(norm).filter(Boolean);
    return data.products.find(p => [p.name.en, p.name.ar].some(x => x && ns.includes(norm(x)))) || null;
  }
  async function loadSheet(file) {
    if (!file) return;
    state.imp = null; state.impError = "";
    try {
      const rows = (await window.ELF_SHEET.read(file)).filter(r => r.some(c => String(c).trim() !== ""));
      if (!rows.length) throw new Error("The file is empty.");
      // find the column for each field from the header row
      const header = rows[0].map(h => String(h).trim());
      const map = {};
      header.forEach((h, i) => {
        if (!h) return;
        const hit = IMP_COLS.find(([key, , re]) => map[key] == null && re.test(h));
        if (hit) map[hit[0]] = i;
      });
      let body = rows.slice(1);
      if (map.name == null && map.nameAr == null && map.nameEn == null) {
        // no recognisable header: assume the columns are Name, Price, Category
        if (isNaN(toNumber(rows[0][1]))) throw new Error("Couldn't find a “Product Name” column. The first row must be the column titles: Product Name, Price, Category.");
        Object.assign(map, { name: 0, price: 1, cat: 2 }); body = rows;
      }
      state.imp = { file: file.name, header, map, rows: body, opts: { update: true, visible: true, translate: true } };
    } catch (e) { state.impError = e.message || "Couldn't read this file."; }
    render();
  }
  // turn the sheet rows into a list of actions (create / update / skip) without changing anything yet
  function importPlan() {
    const { map, rows, opts } = state.imp; const cell = (r, k) => (map[k] == null ? "" : r[map[k]]);
    const newCats = {}; const seen = new Set();
    const plan = rows.map((r, n) => {
      const name = String(cell(r, "name") || "").trim();
      const ar = String(cell(r, "nameAr") || "").trim() || (hasArabic(name) ? name : "");
      const en = String(cell(r, "nameEn") || "").trim() || (name && !hasArabic(name) ? name : "");
      const price = toNumber(cell(r, "price"));
      const oldRaw = cell(r, "oldPrice"); const oldPrice = String(oldRaw).trim() === "" ? null : toNumber(oldRaw);
      const catLabel = String(cell(r, "cat") || "").trim();
      const desc = String(cell(r, "desc") || "").trim(); const size = String(cell(r, "size") || "").trim();
      const images = String(cell(r, "image") || "").split(/[|;\s]+/).filter(u => /^https?:\/\//i.test(u));
      const stockRaw = cell(r, "stock"), expRaw = cell(r, "expiry");
      let stock = String(stockRaw).trim() === "" ? null : toNumber(stockRaw);
      const notes = [];
      if (stock != null && !(Number.isInteger(stock) && stock >= 0)) { notes.push(`stock “${stockRaw}” ignored`); stock = null; }
      let expiry = toDate(expRaw);
      if (expiry === undefined) { notes.push(`expiry “${expRaw}” not understood`); expiry = null; }
      const item = { row: r.n || n + 2, ar, en, price, oldPrice, catLabel, desc, size, images, stock, expiry, notes };
      if (!ar && !en) return Object.assign(item, { action: "skip", why: "No product name" });
      if (isNaN(price) || price < 0) return Object.assign(item, { action: "skip", why: `Price “${cell(r, "price")}” is not a number` });
      if (oldPrice != null && (isNaN(oldPrice) || oldPrice <= price)) item.oldPrice = null;
      const key = norm(ar || en);
      if (seen.has(key)) return Object.assign(item, { action: "skip", why: "Same name as an earlier row" });
      seen.add(key);
      const cat = catLabel ? findCategory(catLabel) : (data.categories[0] || null);
      if (cat) item.cat = cat.id;
      else { item.newCat = catLabel; newCats[norm(catLabel)] = catLabel; }
      const existing = findProduct([ar, en]);
      if (existing) return Object.assign(item, opts.update ? { action: "update", product: existing } : { action: "skip", why: "Already in the shop (updating is turned off)" });
      return Object.assign(item, { action: "create" });
    });
    plan.newCats = Object.values(newCats);
    return plan;
  }
  views.import = () => {
    const imp = state.imp;
    let preview = "";
    if (imp) {
      const plan = importPlan();
      const c = k => plan.filter(x => x.action === k).length;
      const colInfo = IMP_COLS.filter(([k]) => imp.map[k] != null).map(([k, label]) => `${label} → <b>${esc(imp.header[imp.map[k]] || "column " + (imp.map[k] + 1))}</b>`).join(" · ");
      preview = `
      <div class="card"><h2>2. Check before importing</h2>
        <p class="sub">File <b>${esc(imp.file)}</b> · ${imp.rows.length} row(s). Columns found: ${colInfo}</p>
        <div class="links" style="margin-bottom:14px"><span class="chip">${c("create")} new</span><span class="chip gold">${c("update")} update</span>${plan.newCats.length ? `<span class="chip">${plan.newCats.length} new categor${plan.newCats.length === 1 ? "y" : "ies"}: ${esc(plan.newCats.join(", "))}</span>` : ""}${c("skip") ? `<span class="chip red">${c("skip")} skipped</span>` : ""}</div>
        <div class="checkrow" style="margin-bottom:14px">
          <label class="check"><input type="checkbox" data-imp-opt="update" ${imp.opts.update ? "checked" : ""}>Update products that already exist (same name): price, category, description</label>
          <label class="check"><input type="checkbox" data-imp-opt="visible" ${imp.opts.visible ? "checked" : ""}>Show new products on the site right away</label>
          <label class="check"><input type="checkbox" data-imp-opt="translate" ${imp.opts.translate ? "checked" : ""}>Translate names and descriptions into the other language</label>
        </div>
        <div class="table-wrap"><table class="tbl"><thead><tr><th>Row</th><th>Name</th><th>Price</th><th>Category</th><th>Stock</th><th>Expiry</th><th>Result</th></tr></thead><tbody>
          ${plan.map(x => `<tr class="${x.action === "skip" ? "muted-row" : ""}"><td class="num">${x.row}</td><td><b>${esc(x.en || "")}</b><small dir="rtl" style="display:block">${esc(x.ar || "")}</small></td>
            <td class="num">${isNaN(x.price) ? "—" : x.price.toLocaleString("en-US") + " EGP"}${x.oldPrice ? `<br><small><s>${x.oldPrice.toLocaleString("en-US")}</s></small>` : ""}</td>
            <td>${x.cat ? esc(catName(x.cat)) : x.newCat ? `${esc(x.newCat)} <span class="chip">new</span>` : "—"}</td>
            <td class="num">${x.stock == null ? "—" : x.stock}</td><td>${x.expiry ? esc(x.expiry) : "—"}${(x.notes || []).length ? `<br><small style="color:var(--bad)">${esc(x.notes.join("; "))}</small>` : ""}</td>
            <td>${x.action === "create" ? '<span class="chip">New product</span>' : x.action === "update" ? `<span class="chip gold">Update</span> <small>${esc(x.product.name.en || x.product.name.ar)}</small>` : `<span class="chip red">Skipped</span> <small>${esc(x.why)}</small>`}</td></tr>`).join("")}
        </tbody></table></div>
        <div class="bar" style="margin-top:16px"><button class="btn primary lg" data-act="imp-run" ${c("create") + c("update") ? "" : "disabled"}>Import ${c("create") + c("update")} product(s)</button><button class="btn" data-act="imp-clear">Cancel</button><span class="progress" id="imp-progress">${esc(state.busy)}</span></div>
        <p class="hint" style="margin-top:10px">Nothing goes live until you <b>Publish</b>. New products get an illustration until you add photos.</p>
      </div>`;
    }
    return `
      <div class="head"><div><a href="#products">← All products</a><h1 style="margin-top:6px">Import products from Excel or CSV</h1>
        <p>Create many products at once from a spreadsheet, then add photos and details to each one.</p></div></div>
      <div class="card"><h2>1. Choose your file</h2>
        <p class="sub">One product per row. The first row holds the column titles: <b>Product Name</b>, <b>Price</b>, <b>Category</b>. Optional: <b>Stock Quantity</b>, <b>Expiry Date</b>, <b>Description</b>, <b>Old Price</b>, <b>Size</b>, <b>Image URL</b>, or separate <b>Name (Arabic)</b> / <b>Name (English)</b> columns. Titles can be in Arabic too (اسم المنتج، السعر، القسم). Write names in Arabic or English — the other language is filled in automatically. Categories are matched by name; unknown ones are created.</p>
        <div class="bar"><label class="btn primary">Choose an .xlsx or .csv file…<input type="file" accept=".xlsx,.csv,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" data-sheet hidden></label>
          <button class="btn" data-act="imp-template">Download a template</button></div>
        ${state.impError ? `<div class="note" style="margin-top:14px">${esc(state.impError)}</div>` : ""}
      </div>
      ${preview}`;
  };

  // apply the plan: create categories + products, translate, then show the result
  async function runImport() {
    const plan = importPlan(); const { opts } = state.imp;
    const step = t => { state.busy = t; const el = $("#imp-progress"); if (el) el.textContent = t; };
    // 1. new categories (named in the language they were written in)
    const catIds = {};
    plan.newCats.forEach(label => {
      const lang = hasArabic(label) ? "ar" : "en";
      const id = uniqueId(slugify(lang === "en" ? label : "") || "category", data.categories);
      const base = findCategory(label) || data.categories[0];
      data.categories.push({ id, art: Object.assign(clone((base && base.art) || { type: "jar", c1: "#EEF0FF", c2: "#2B35D8" }), { label: "" }), name: { ar: lang === "ar" ? label : "", en: lang === "en" ? label : "", ko: "" }, desc: { ar: "", en: "", ko: "" } });
      catIds[norm(label)] = id;
    });
    // 2. products
    const touched = []; let created = 0, updated = 0;
    plan.forEach(x => {
      if (x.action === "skip") return;
      const cat = x.cat || catIds[norm(x.newCat)];
      if (x.action === "update") {
        const p = x.product; p.price = x.price; p.cat = cat;
        if (x.oldPrice != null) p.oldPrice = x.oldPrice;
        if (x.ar) p.name.ar = x.ar; if (x.en) p.name.en = x.en;
        if (x.desc) p.desc[hasArabic(x.desc) ? "ar" : "en"] = x.desc;
        if (x.size) p.size = x.size;
        x.images.forEach(u => { if (!p.images.includes(u)) p.images.push(u); });
        touched.push(p); updated++;
      } else {
        const catObj = data.categories.find(c => c.id === cat) || {};
        const art = clone(catObj.art || { type: "bottle", c1: "#EEF0FF", c2: "#2B35D8", label: "" });
        art.label = String(x.en || "").split(/\s+/)[0].toUpperCase().slice(0, 10);
        const id = uniqueId(slugify(x.en) || "product", data.products);
        const p = { id, cat, price: x.price, oldPrice: x.oldPrice, tags: ["new"], size: x.size, hidden: !opts.visible, images: x.images.slice(), art,
          name: { ar: x.ar, en: x.en, ko: "" }, desc: { ar: "", en: "", ko: "" }, usage: { ar: "", en: "", ko: "" } };
        if (x.desc) p.desc[hasArabic(x.desc) ? "ar" : "en"] = x.desc;
        data.products.push(p); touched.push(p); created++;
      }
    });
    save(true);
    // 3. fill the missing language (Arabic ↔ English)
    let trNote = "";
    if (opts.translate) {
      const jobs = []; // [object, key, from, to]
      const want = (obj, key) => { if (obj[key].ar && !obj[key].en) jobs.push([obj, key, "ar", "en"]); else if (obj[key].en && !obj[key].ar) jobs.push([obj, key, "en", "ar"]); };
      Object.values(catIds).forEach(id => want(data.categories.find(c => c.id === id), "name"));
      touched.forEach(p => { want(p, "name"); want(p, "desc"); });
      let done = 0;
      try {
        for (const [from, to] of [["ar", "en"], ["en", "ar"]]) {
          const group = jobs.filter(j => j[2] === from);
          for (let i = 0; i < group.length; i += 20) {
            step(`Translating ${done + 1}–${Math.min(done + 20, jobs.length)} of ${jobs.length}…`);
            const slice = group.slice(i, i + 20);
            const out = await translate(slice.map(([o, k]) => o[k][from]), from, to);
            slice.forEach(([o, k], n) => { if (out[n] && !o[k][to]) o[k][to] = out[n]; });
            done += slice.length; save(true);
          }
        }
      } catch (e) { trNote = ` Translation stopped after ${done} of ${jobs.length} text(s): ${esc(e.message)} You can fill the missing language in each product, or use the AR → EN / EN → AR buttons there.`; }
      // brand-new products named only in Arabic get a readable link name once the English name is known
      touched.forEach(p => {
        if (/^product(-\d+)?$/.test(p.id) && slugify(p.name.en)) changeProductId(p, uniqueId(slugify(p.name.en), data.products, p));
        if (!p.images.length && !p.art.label && p.name.en) p.art.label = p.name.en.split(/\s+/)[0].toUpperCase().slice(0, 10);
      });
      Object.values(catIds).forEach(id => {
        const c = data.categories.find(c => c.id === id);
        if (c && /^category(-\d+)?$/.test(c.id) && slugify(c.name.en)) { const nid = uniqueId(slugify(c.name.en), data.categories, c); data.products.forEach(p => { if (p.cat === c.id) p.cat = nid; }); c.id = nid; }
      });
      save(true);
    }
    // 4. stock and expiry dates from the sheet (saved straight to the store database)
    let invNote = "";
    const invRows = [];
    plan.forEach(x => {
      if (x.action === "skip" || (x.stock == null && !x.expiry)) return;
      const p = x.product || touched.find(t => (x.ar && t.name.ar === x.ar) || (x.en && t.name.en === x.en)); if (!p) return;
      if (p.variants) { if (x.expiry) invRows.push({ product: invId(p), variant: "", qty: null, expiry: x.expiry }); return; } // option stock is set per option
      const cur = invRow(invId(p)) || {};
      invRows.push({ product: invId(p), variant: "", qty: x.stock != null ? x.stock : (cur.qty ?? null), expiry: x.expiry || cur.expiry || null });
    });
    if (invRows.length) {
      step(`Saving stock for ${invRows.length} product(s)…`);
      try { await api("inventory", { method: "PUT", body: { rows: invRows } }); invNote = ` Stock/expiry saved for ${invRows.length} product(s).`; loadInventory(); }
      catch (e) { invNote = ` <b>Stock and expiry weren't saved:</b> ${esc(e.message)}`; }
    }
    step("");
    state.imp = null;
    state.impResult = `<b>Import finished:</b> ${created} new product(s)${opts.visible || !created ? "" : " (hidden until you untick “Hidden”)"}, ${updated} updated${plan.newCats.length ? `, ${plan.newCats.length} new categor${plan.newCats.length === 1 ? "y" : "ies"}` : ""}. Add photos to each product, then <b>Publish</b>.${invNote}${trNote}`;
    location.hash = "#products";
    if (route().name === "products") render();
  }
  function downloadTemplate() {
    const cats = data.categories.slice(0, 2);
    const rows = [["Product Name", "Price", "Category", "Stock Quantity", "Expiry Date", "Description", "Old Price", "Size"],
      ["Snail Mucin Essence 100ml", "650", (cats[0] && cats[0].name.en) || "Skin Care", "12", "2027-06-30", "Lightweight hydrating essence", "780", "100 ml"],
      ["رامن كوري حار", "75", (cats[1] && cats[1].name.ar) || "المطبخ الكوري", "40", "31/03/2027", "", "", ""]];
    const csv = "﻿" + rows.map(r => r.map(c => /[",\n]/.test(c) ? `"${c.replace(/"/g, '""')}"` : c).join(",")).join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    a.download = "elf-shop-products-template.csv"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }

  /* ---------- Categories ---------- */
  views.categories = () => {
    live = () => data.categories.forEach((c, i) => { const el = $(`#cart-${i}`); if (el) el.innerHTML = window.elfArt(c.art, 2); });
    return `
    <div class="head"><div><h1>Categories</h1><p>The sections of your shop. They appear on the homepage, in the shop filter and in the menus, in this order.</p></div>
      <button class="btn primary" data-act="c-add">+ Add category</button></div>
    ${data.categories.map((c, i) => {
      const n = data.products.filter(p => p.cat === c.id).length; const C = `categories.${i}`;
      return `<div class="item">
        <div class="item-head"><div class="thumb" id="cart-${i}">${window.elfArt(c.art, 2)}</div><h3>${esc(c.name.en || c.id)} <span class="chip">${n} product${n === 1 ? "" : "s"}</span></h3>
          <button class="btn sm icon" data-act="c-move" data-i="${i}" data-d="-1" ${i === 0 ? "disabled" : ""}>↑</button>
          <button class="btn sm icon" data-act="c-move" data-i="${i}" data-d="1" ${i === data.categories.length - 1 ? "disabled" : ""}>↓</button>
          <button class="btn sm danger" data-act="c-del" data-i="${i}" ${n ? 'disabled title="Move or delete its products first"' : ""}>Delete</button></div>
        ${tri("Name", C + ".name")}
        ${tri("Short description", C + ".desc")}
        <div class="grid2" style="grid-template-columns:200px 1fr;align-items:end">
          <label class="f"><span>Link name (ID)</span><input data-rename="category" data-i="${i}" value="${esc(c.id)}"></label>
          ${artEditor(C + ".art")}
        </div>
      </div>`;
    }).join("")}`;
  };

  /* ---------- Reviews ---------- */
  const isPlaceholder = r => /^customer name$/i.test((r.name || "").trim());
  function fbListHtml() {
    const fb = state.fb; if (!fb) return "";
    if (fb.error) return `<div class="note" style="margin-top:14px">${esc(fb.error)}${fb.setup ? " See “One-time setup” below." : ""}</div>`;
    if (!fb.items.length) return `<div class="note" style="margin-top:14px">Facebook returned no reviews for this page yet.</div>`;
    const have = new Set(data.reviews.map(r => r.fbId).filter(Boolean));
    return `<div class="table-wrap" style="margin-top:14px"><table class="tbl"><thead><tr><th></th><th>Customer</th><th>Review</th><th>Date</th></tr></thead><tbody>
      ${fb.items.map((r, i) => `<tr class="${have.has(r.id) ? "muted-row" : ""}">
        <td><input type="checkbox" data-fb-sel="${i}" ${fb.sel.has(i) ? "checked" : ""} ${have.has(r.id) ? "disabled" : ""}></td>
        <td><b>${esc(r.name || "Facebook user")}</b><br>${r.rating ? `<small>${"★".repeat(r.rating)}${"☆".repeat(5 - r.rating)}</small>` : r.recommend === false ? '<span class="chip red">Doesn\'t recommend</span>' : '<span class="chip">Recommends</span>'}</td>
        <td dir="auto">${esc(r.text || "(no text)")}${have.has(r.id) ? ' <span class="chip grey">Already on the site</span>' : ""}</td>
        <td class="num"><small>${esc((r.date || "").slice(0, 10))}</small></td></tr>`).join("")}
      </tbody></table></div>
      ${data.reviews.some(isPlaceholder) ? `<label class="check" style="margin-top:12px"><input type="checkbox" id="fb-drop-ph" checked>Remove the placeholder reviews (“Customer name”)</label>` : ""}
      <div class="bar" style="margin-top:12px"><button class="btn primary" data-act="fb-import" id="fb-import-btn">Add ${fb.sel.size} selected review(s)</button><span class="hint">They're translated automatically and saved as a draft — Publish to show them.</span></div>`;
  }
  function refreshFbButton() { const b = $("#fb-import-btn"); if (b) { b.textContent = `Add ${state.fb.sel.size} selected review(s)`; b.disabled = !state.fb.sel.size; } }
  async function fetchFacebookReviews() {
    const st = $("#fb-status"); if (st) st.textContent = "Fetching…";
    try {
      let res;
      try { res = await fetch("/admin/api/facebook-reviews", { credentials: "same-origin" }); }
      catch (e) { throw Object.assign(new Error("Couldn't reach the site. Your admin sign-in may have expired — reload the page and sign in again."), {}); }
      const j = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (!j.error && [404, 405, 501].includes(res.status)) throw new Error("Fetching from Facebook only works on the live site (elfshop.net/admin), not on this copy.");
        throw Object.assign(new Error(j.error || `Facebook fetch failed (error ${res.status}).`), { setup: !!j.setup });
      }
      const have = new Set(data.reviews.map(r => r.fbId).filter(Boolean));
      const items = j.reviews || [];
      // pre-select positive reviews with text that aren't on the site yet
      state.fb = { items, sel: new Set(items.map((r, i) => (r.text && r.recommend !== false && !(r.rating && r.rating < 4) && !have.has(r.id) ? i : -1)).filter(i => i >= 0)) };
    } catch (e) { state.fb = { error: e.message, setup: e.setup, items: [], sel: new Set() }; }
    render();
  }
  async function importFacebookReviews() {
    const fb = state.fb; const picked = [...fb.sel].sort((a, b) => a - b).map(i => fb.items[i]).filter(Boolean);
    if (!picked.length) return;
    const dropPh = $("#fb-drop-ph") ? $("#fb-drop-ph").checked : false;
    const added = picked.map(r => {
      const lang = hasArabic(r.text) ? "ar" : "en";
      return { name: r.name || "Facebook user", source: "facebook", fbId: r.id, url: r.url || data.settings.social.facebook || "", date: (r.date || "").slice(0, 10), rating: r.rating || null, product: "",
        city: { ar: "", en: "", ko: "" }, text: { ar: lang === "ar" ? r.text : "", en: lang === "en" ? r.text : "", ko: "" } };
    });
    let note = "";
    for (const [from, to] of [["ar", "en"], ["en", "ar"]]) {
      const group = added.filter(r => r.text[from] && !r.text[to]);
      if (!group.length) continue;
      try { const out = await translate(group.map(r => r.text[from]), from, to); group.forEach((r, n) => { r.text[to] = out[n] || ""; }); }
      catch (e) { note = " Some reviews couldn't be translated: " + e.message; }
    }
    if (dropPh) data.reviews = data.reviews.filter(r => !isPlaceholder(r));
    data.reviews = added.concat(data.reviews);
    state.fb = null; save(true); render();
    toast(`${added.length} review(s) added as a draft. Publish to show them on the site.${note}`, !!note);
  }
  views.reviews = () => {
    const vis = data.products.filter(p => !p.hidden);
    return `
    <div class="head"><div><h1>Customer reviews</h1><p>Shown on the homepage and on product pages. Only publish reviews customers actually wrote.</p></div>
      <button class="btn primary" data-act="r-add">+ Add review by hand</button></div>
    <div class="card"><h2>Import reviews from your Facebook page</h2>
      <p class="sub">Fetches the recommendations people left on your Facebook page. You choose which ones appear on the site; they're translated into Arabic/English automatically and link back to Facebook.</p>
      <div class="bar"><button class="btn primary" data-act="fb-fetch">Fetch reviews from Facebook</button><span class="hint" id="fb-status"></span></div>
      ${fbListHtml()}
      <details style="margin-top:14px"><summary><b>One-time setup: connect your Facebook page</b></summary>
        <ol class="steps" style="margin-top:10px">
          <li>Go to <a href="https://developers.facebook.com/apps" target="_blank" rel="noopener">developers.facebook.com/apps</a> → <b>Create app</b> (type “Other” → “Business”). You must be an admin of the Facebook page.</li>
          <li>Open <a href="https://developers.facebook.com/tools/explorer/" target="_blank" rel="noopener">Graph API Explorer</a>, pick your app, then <b>Get Page Access Token</b> and allow <b>pages_show_list</b> and <b>pages_read_user_content</b> for your page.</li>
          <li>Make the token long-lived with the <a href="https://developers.facebook.com/tools/debug/accesstoken/" target="_blank" rel="noopener">Access Token Debugger</a> (“Extend Access Token”), then request the page token again in the Explorer — a page token made from a long-lived user token doesn't expire.</li>
          <li>Find your page ID: in the Explorer run <code>me/accounts</code> — copy the <code>id</code> of your page.</li>
          <li>In Cloudflare → <b>Workers &amp; Pages → elf-shop → Settings → Variables and Secrets</b>, add two <b>Secrets</b> for Production: <code>FB_PAGE_ID</code> and <code>FB_PAGE_TOKEN</code>. Then redeploy (Deployments → ⋯ → Retry deployment).</li>
        </ol>
        <p class="hint">The token stays on Cloudflare's servers. It's never sent to visitors' browsers or written into the website.</p>
      </details>
    </div>
    ${data.reviews.some(isPlaceholder) ? `<div class="note">Some reviews below are still <b>placeholders</b>. Replace or delete them before launch.</div>` : ""}
    ${data.reviews.length ? "" : `<div class="card empty">No reviews yet — the reviews section is hidden on the site.</div>`}
    ${data.reviews.map((r, i) => `<div class="item">
      <div class="item-head"><h3>${r.source === "facebook" ? "Facebook review" : "Review"} ${i + 1}${r.name && !isPlaceholder(r) ? ` — ${esc(r.name)}` : ""}</h3><button class="btn sm danger" data-act="r-del" data-i="${i}">Delete</button></div>
      <div class="grid3" style="margin-bottom:14px">
        ${field("Customer name", `reviews.${i}.name`)}
        <label class="f"><span>Where it was posted</span><select data-path="reviews.${i}.source" data-rerender><option value="facebook" ${r.source === "facebook" ? "selected" : ""}>Facebook</option><option value="" ${r.source !== "facebook" ? "selected" : ""}>Other (WhatsApp, in person…)</option></select></label>
        ${field("Date", `reviews.${i}.date`, { type: "date" })}
        ${r.source === "facebook" ? field("Link to the review on Facebook (optional)", `reviews.${i}.url`, { type: "url", ph: "https://www.facebook.com/…" }) : ""}
        <label class="f"><span>Stars</span><select data-path="reviews.${i}.rating" data-kind="num"><option value="" ${!r.rating ? "selected" : ""}>${r.source === "facebook" ? "None — show “Recommends”" : "None — show 5 stars"}</option>${[5, 4, 3, 2, 1].map(n => `<option value="${n}" ${Number(r.rating) === n ? "selected" : ""}>${"★".repeat(n)} (${n})</option>`).join("")}</select></label>
        <label class="f"><span>About a product (optional)</span><select data-path="reviews.${i}.product"><option value="">The whole store</option>${vis.map(p => `<option value="${esc(p.id)}" ${r.product === p.id ? "selected" : ""}>${esc(p.name.en || p.name.ar || p.id)}</option>`).join("")}</select><small>Shown first on that product's page.</small></label>
      </div>
      ${tri("City", `reviews.${i}.city`)}
      ${tri("Review text", `reviews.${i}.text`, 3)}
    </div>`).join("")}`;
  };

  /* ---------- Settings ---------- */
  views.settings = () => {
    live = () => { const s = $("#ship-sum"); if (s) s.textContent = shippingSummary(); const g = $("#gov-count"); if (g) g.textContent = govCountText(); };
    const vis = data.products.filter(p => !p.hidden);
    const heroSel = n => `<label class="f"><span>Featured product ${n + 1}</span><select data-path="settings.heroProducts.${n}"><option value="">(automatic)</option>${vis.map(p => `<option value="${esc(p.id)}" ${data.settings.heroProducts[n] === p.id ? "selected" : ""}>${esc(p.name.en || p.id)}</option>`).join("")}</select></label>`;
    return `
    <div class="head"><div><h1>Store settings</h1><p>Contact numbers, payment, shipping, Facebook tracking and email.</p></div></div>
    <div class="card"><h2>Ordering and payment</h2><p class="sub">Numbers without + or spaces, starting with the country code (e.g. 2011…).</p>
      <div class="grid2">
        ${field("WhatsApp number for orders", "settings.whatsappOrders", { ph: "201144246362" })}
        ${field("…as shown to customers", "settings.whatsappOrdersDisplay", { ph: "+20 114 424 6362" })}
        ${field("WhatsApp number for payment screenshots", "settings.whatsappPayments", { ph: "201015044457" })}
        ${field("…as shown to customers", "settings.whatsappPaymentsDisplay", { ph: "+20 101 504 4457" })}
        ${field("InstaPay number", "settings.instapayNumber", { ph: "01015044457" })}
        ${field("Store email", "settings.email", { type: "email" })}
      </div>
    </div>
    <div class="card"><h2>Shipping (Egypt)</h2><p class="sub">The fee depends on the governorate the customer picks at checkout. Customers see a bar in their cart showing how much more to add for free shipping.</p>
      <div class="grid2" style="margin-bottom:14px">
        ${field("Standard fee — all governorates (EGP)", "settings.shipping.defaultFee", { type: "number", kind: "num", attrs: 'min="0"', hint: "Used for every governorate without a special fee below. Leave empty to show “confirmed on WhatsApp” instead." })}
        ${field("Free shipping when the subtotal is above (EGP)", "settings.shipping.freeAbove", { type: "number", kind: "num", attrs: 'min="0"', hint: "Orders above this amount ship free to any governorate. Leave empty for no free shipping." })}
      </div>
      <details class="gov-fees" ${Object.values(data.settings.shipping.rates).some(v => v != null) ? "open" : ""}>
        <summary><b>Special fee per governorate</b> <span class="hint" id="gov-count">${govCountText()}</span></summary>
        <div class="grid3" style="margin-top:12px">${(window.ELF_GOVERNORATES || []).map(([ar, en]) => field(`${esc(en)} · <span dir="rtl">${esc(ar)}</span>`, `settings.shipping.rates.${en}`, { type: "number", kind: "num", attrs: 'min="0"', ph: data.settings.shipping.defaultFee == null ? "standard" : `${data.settings.shipping.defaultFee} (standard)` })).join("")}</div>
      </details>
      <p class="hint" id="ship-sum" style="margin-top:12px">${esc(shippingSummary())}</p>
    </div>
    <div class="card"><h2>Social media</h2>
      <div class="grid3">${field("Facebook page link", "settings.social.facebook", { type: "url" })}${field("Instagram link", "settings.social.instagram", { type: "url" })}${field("TikTok link", "settings.social.tiktok", { type: "url" })}</div>
    </div>
    <div class="card"><h2>Facebook ads (Meta Pixel)</h2><p class="sub">Paste your Pixel ID from Meta Events Manager. The site then reports page views, add-to-cart, purchases and sign-ups to Facebook.</p>
      <div class="grid2">${field("Meta Pixel ID", "settings.metaPixelId", { ph: "123456789012345" })}</div>
    </div>
    <div class="card"><h2>Email delivery and newsletter</h2>
      <div class="grid2" style="margin-bottom:14px">
        ${field("Form delivery address (FormSubmit)", "settings.formEndpoint", { type: "url", hint: "Where orders and sign-ups are sent. Change only if you change the store email or get a FormSubmit alias." })}
        ${field("Show newsletter pop-up after (seconds)", "settings.leadPopup.delaySeconds", { type: "number", kind: "num", attrs: 'min="3"' })}
      </div>
      ${check("Show the newsletter pop-up to new visitors", "settings.leadPopup.enabled")}
    </div>
    <div class="card"><h2>Stock alerts</h2><p class="sub">You get an email when a product is sold out or at/below the low-stock level (right after the order), and a daily report at 8:00 for products close to their expiry date. Publish after changing these.</p>
      <div class="grid3" style="margin-bottom:14px">
        ${field("Low-stock level (pieces)", "settings.inventory.lowStock", { type: "number", kind: "num", attrs: 'min="0"', hint: "Alert when stock drops to this number or below." })}
        ${field("Warn about expiry (days before)", "settings.inventory.expiryDays", { type: "number", kind: "num", attrs: 'min="1"', hint: "Products expiring within this many days are reported." })}
      </div>
      <button class="btn" data-act="inv-check">Email me a stock &amp; expiry report now</button>
    </div>
    <div class="card"><h2>Homepage</h2><p class="sub">The three products floating in the big banner at the top of the homepage.</p>
      <div class="grid3" style="margin-bottom:14px">${heroSel(0)}${heroSel(1)}${heroSel(2)}</div>
      <div class="grid3">${field("Store opened in (year)", "settings.since", { type: "number", kind: "num" })}</div>
    </div>`;
  };

  /* ---------- Site texts ---------- */
  const TEXT_GROUPS = [
    ["hero", "Homepage — main banner", ["hero"]], ["announce", "Top announcement bar", ["announce"]], ["marquee", "Scrolling band", ["marquee"]],
    ["home", "Homepage — sections", ["cats", "best", "offer", "why", "reviews", "social"]], ["news", "Newsletter and pop-up", ["news", "popup"]],
    ["shop", "Shop page", ["shop", "sort", "badge", "cat"]], ["p", "Product page", ["p"]], ["cart", "Cart", ["cart"]],
    ["co", "Checkout", ["co"]], ["ok", "Order confirmation", ["ok"]], ["about", "About us page", ["about", "loc"]],
    ["contact", "Contact page", ["contact"]], ["footer", "Footer", ["footer"]], ["nav", "Menu and header", ["nav", "brand", "wa", "lang"]]
  ];
  const ALL_KEYS = Object.keys(TEXTS.en).filter(k => k !== "meta.dir");
  function textRows() {
    const q = state.tq.trim().toLowerCase();
    const prefixes = (TEXT_GROUPS.find(g => g[0] === state.tgroup) || TEXT_GROUPS[0])[2];
    const keys = ALL_KEYS.filter(k => q
      ? LANGS.some(([l]) => String(data.texts[l][k] || TEXTS[l][k] || "").toLowerCase().includes(q)) || k.includes(q)
      : prefixes.includes(k.split(".")[0]));
    if (!keys.length) return `<div class="empty">No texts match.</div>`;
    return keys.map(k => `<div class="trow"><div class="k"><b>${esc(k)}</b>${esc(TEXTS.en[k])}</div>${LANGS.map(([l]) => {
      const over = data.texts[l][k]; const val = over || TEXTS[l][k] || "";
      return `<textarea rows="${val.length > 70 ? 3 : 1}" data-text="${l}|${esc(k)}" class="${over ? "changed" : ""}" ${l === "ar" ? 'dir="rtl"' : ""}>${esc(val)}</textarea>`;
    }).join("")}</div>`).join("");
  }
  views.texts = () => `
    <div class="head"><div><h1>Site texts</h1><p>Change any wording on the site in Arabic, English and Korean. Edited texts are highlighted; clear a box to go back to the original.</p></div></div>
    <div class="card">
      <div class="bar">
        <select data-filter="tgroup">${TEXT_GROUPS.map(g => `<option value="${g[0]}" ${state.tgroup === g[0] ? "selected" : ""}>${g[1]}</option>`).join("")}</select>
        <input type="search" placeholder="…or search all texts" data-filter="tq" value="${esc(state.tq)}">
      </div>
      <div class="trow" style="border-bottom:1.5px solid var(--line);padding-top:0"><div class="lbl">Text</div><div class="lbl">Arabic</div><div class="lbl">English</div><div class="lbl">Korean</div></div>
      <div id="trows">${textRows()}</div>
    </div>`;

  /* ---------- Colors ---------- */
  views.appearance = () => {
    const col = k => (/^#[0-9a-f]{6}$/i.test(data.theme[k] || "") ? data.theme[k] : DEFAULT_THEME[k]);
    live = () => {
      const s = $("#sample"); if (!s) return;
      s.querySelector(".s-hero").style.background = `linear-gradient(120deg, ${col("navy")}, ${col("blue")})`;
      s.querySelector(".gold").style.background = col("gold"); s.querySelector(".blue").style.background = col("blue");
      s.querySelector(".lnk").style.color = col("blue");
    };
    return `
    <div class="head"><div><h1>Colors</h1><p>The three brand colors. Lighter and darker shades across the site are calculated from them automatically.</p></div>
      <button class="btn" data-act="theme-reset">Reset to original colors</button></div>
    <div class="card">
      <div class="swatches">
        ${[["blue", "Main color (royal blue)"], ["navy", "Dark color (navy)"], ["gold", "Accent color (gold)"]].map(([k, label]) => `<label class="swatch"><input type="color" data-path="theme.${k}" value="${col(k)}"><span><b>${label}</b><br><small class="hint">${col(k).toUpperCase()}</small></span></label>`).join("")}
      </div>
      <div class="lbl" style="margin-bottom:8px">Sample</div>
      <div class="sample" id="sample"><div class="s-hero"><b>Bringing Korea to your hands</b>Banners, footer and buttons use these colors.</div>
        <div class="s-body"><span class="s-btn gold" style="color:#111">Shop Now</span><span class="s-btn blue" style="color:#fff">Add to cart</span><b class="lnk">Link text</b></div></div>
      <p class="hint" style="margin-top:14px">Use “Preview my changes” at the top to see the colors on the real site.</p>
    </div>`;
  };

  /* ---------- Publish ---------- */
  function ghCfg() {
    const saved = ls.get(LS.gh) || {};
    let owner = saved.owner, repo = saved.repo;
    if (!owner && /\.github\.io$/.test(location.hostname)) { owner = location.hostname.split(".")[0]; repo = location.pathname.split("/")[1] || `${owner}.github.io`; }
    let token = ""; try { token = sessionStorage.getItem(LS.token) || localStorage.getItem(LS.token) || ""; } catch (e) {}
    return { owner: owner || "anas7007", repo: repo || "elf-shop", branch: saved.branch || "main", remember: saved.remember !== false, token };
  }
  function saveGh(part) {
    const g = Object.assign(ghCfg(), part);
    ls.set(LS.gh, { owner: g.owner.trim(), repo: g.repo.trim(), branch: g.branch.trim(), remember: g.remember });
    try {
      sessionStorage.removeItem(LS.token); localStorage.removeItem(LS.token);
      if (g.token) (g.remember ? localStorage : sessionStorage).setItem(LS.token, g.token.trim());
    } catch (e) {}
  }
  views.publish = () => {
    const g = ghCfg(); const d = isDirty();
    const pending = data.products.reduce((n, p) => n + p.images.filter(s => s.startsWith("data:")).length, 0);
    return `
    <div class="head"><div><h1>Publish</h1><p>Send your changes to the live site. Until you publish, only you can see them (with “Preview my changes”).</p></div></div>
    <div class="card">
      <h2>${d ? "You have unpublished changes" : "Nothing new to publish"}</h2>
      <p class="sub">${d ? `Publishing updates the store for all customers within 1–2 minutes${pending ? ` and uploads ${pending} new photo${pending === 1 ? "" : "s"}` : ""}.` : "The live site matches what you see here."}</p>
      <div class="bar"><input id="pub-msg" placeholder="What did you change? (optional note)" style="max-width:420px"><button class="btn gold lg" data-act="publish" ${d && g.token ? "" : "disabled"}>Publish to live site</button>
        ${d ? `<button class="btn danger" data-act="discard">Discard my changes</button>` : ""}</div>
      ${g.token ? "" : `<div class="note">Connect to GitHub below first — it only needs to be done once on this device.</div>`}
      <div class="progress" id="pub-progress">${esc(state.busy)}</div>
    </div>
    <div class="card"><h2>GitHub connection</h2><p class="sub">The site's files live in your GitHub repository. The panel needs an access token to save changes there. The token is kept only in this browser — it is never written into the website.</p>
      <div class="grid3" style="margin-bottom:14px">
        <label class="f"><span>GitHub username / organisation</span><input id="gh-owner" value="${esc(g.owner)}"></label>
        <label class="f"><span>Repository</span><input id="gh-repo" value="${esc(g.repo)}"></label>
        <label class="f"><span>Branch the site is published from</span><input id="gh-branch" value="${esc(g.branch)}"></label>
      </div>
      <div class="grid2" style="margin-bottom:14px">
        <label class="f"><span>Access token</span><input id="gh-token" type="password" autocomplete="off" value="${esc(g.token)}" placeholder="github_pat_…"></label>
        <label class="check" style="align-self:end"><input type="checkbox" id="gh-remember" ${g.remember ? "checked" : ""}>Remember on this device</label>
      </div>
      <div class="bar"><button class="btn primary" data-act="gh-save">Save and test connection</button>${g.token ? `<button class="btn danger" data-act="gh-forget">Disconnect</button>` : ""}<span id="gh-result"></span></div>
      <details><summary><b>How do I get an access token?</b></summary>
        <ol class="steps" style="margin-top:10px">
          <li>Sign in to GitHub and open <a target="_blank" rel="noopener" href="https://github.com/settings/personal-access-tokens/new">Settings → Developer settings → Fine-grained tokens → Generate new token</a>.</li>
          <li>Name it “Elf Shop admin” and choose an expiry date.</li>
          <li>Under <b>Repository access</b> choose <b>Only select repositories</b> and pick <code>${esc(g.repo)}</code>.</li>
          <li>Under <b>Permissions → Repository permissions</b> set <b>Contents</b> to <b>Read and write</b>.</li>
          <li>Click <b>Generate token</b>, copy it, and paste it above.</li>
        </ol>
        <p class="hint" style="margin-top:10px">Treat the token like a password: anyone who has it can change the site. Don't use this panel on a shared computer with “Remember” ticked.</p>
      </details>
    </div>
    <div class="card"><h2>Backup and manual update</h2><p class="sub">Without GitHub you can download the data file and replace <code>assets/js/data.js</code> in the site's files yourself. You can also load a backup.</p>
      <div class="bar"><button class="btn" data-act="download">Download data.js</button><label class="btn">Load a backup file…<input type="file" accept=".js,.json" data-import hidden></label></div>
    </div>`;
  };

  /* =======================================================
     RENDER + EVENTS
     ======================================================= */
  let onShow = null; // optional function a view sets to fetch live data after it is drawn
  function render() {
    const r = route(); live = null; onShow = null;
    const fn = views[r.name] || views.dashboard;
    $("#view").innerHTML = fn(r.arg);
    refreshChrome();
    if (live) live();
    if (onShow) onShow();
  }
  window.addEventListener("hashchange", () => { flushInv(); render(); window.scrollTo(0, 0); });

  document.addEventListener("input", e => {
    const el = e.target;
    if (el.dataset.path) {
      if (autoTranslated.delete(el.dataset.path)) { el.classList.remove("tr-auto"); el.removeAttribute("title"); }
      let v = el.type === "checkbox" ? el.checked : el.value;
      if (el.dataset.kind === "num") v = el.value === "" ? null : Number(el.value);
      setPath(data, el.dataset.path, v);
      if (el.dataset.path.startsWith("settings.heroProducts")) data.settings.heroProducts = [0, 1, 2].map(n => data.settings.heroProducts[n] || "");
      save(); if (live) live();
    } else if (el.dataset.text) {
      const [l, k] = el.dataset.text.split("|"); const v = el.value;
      if (!v.trim() || v === TEXTS[l][k]) { delete data.texts[l][k]; el.classList.remove("changed"); }
      else { data.texts[l][k] = v; el.classList.add("changed"); }
      save();
    } else if (el.dataset.tag) {
      const [i, tag] = el.dataset.tag.split("|"); const p = data.products[i];
      p.tags = p.tags.filter(t => t !== tag); if (el.checked) p.tags.push(tag);
      save();
    } else if (el.dataset.inv !== undefined) {
      const [pid, vid] = el.dataset.inv.split("|"); const f = el.dataset.invField;
      let v = el.value;
      if (f === "qty") { v = v === "" ? null : Math.max(0, Math.floor(Number(v))); if (Number.isNaN(v)) return; }
      else v = /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : null;
      queueInv(pid, vid || "", { [f]: v });
      if (f === "expiry") { const h = el.parentNode.querySelector("[data-exp-hint]"); if (h) h.innerHTML = expiryHint(v); }
    } else if (el.dataset.filter) {
      state[el.dataset.filter] = el.value;
      if ($("#orows")) $("#orows").innerHTML = orderRows(STATUS[route().arg] ? route().arg : "");
      if ($("#srows")) $("#srows").innerHTML = subRows();
      if ($("#rows")) $("#rows").innerHTML = productRows();
      if ($("#trows")) $("#trows").innerHTML = textRows();
    }
  });

  document.addEventListener("change", async e => {
    const el = e.target;
    if (el.dataset.rerender !== undefined) { save(true); render(); }
    else if (el.dataset.rename) rename(el);
    else if (el.dataset.upload !== undefined) { await addPhotos(Number(el.dataset.upload), el.files); }
    else if (el.dataset.import !== undefined) importFile(el.files[0]);
    else if (el.dataset.sheet !== undefined) { await loadSheet(el.files[0]); el.value = ""; }
    else if (el.dataset.orderStatus) { await setOrderStatus(el); }
    else if (el.dataset.vupload !== undefined) {
      const [i, j] = el.dataset.vupload.split("|").map(Number);
      try { data.products[i].variants.options[j].image = await resizeImage(el.files[0]); save(true); render(); }
      catch (err) { toast("That file couldn't be read as an image.", true); }
    }
    else if (el.dataset.impOpt && state.imp) { state.imp.opts[el.dataset.impOpt] = el.checked; render(); }
    else if (el.dataset.fbSel !== undefined && state.fb) { const i = Number(el.dataset.fbSel); if (el.checked) state.fb.sel.add(i); else state.fb.sel.delete(i); refreshFbButton(); }
    else if (el.dataset.path) {
      const m = /^(.*)\.(ar|en)$/.exec(el.dataset.path);
      if (m && TR_PATHS.test(m[1]) && el.value.trim()) {
        // typed Arabic → fill empty English (and the other way round)
        const other = m[2] === "ar" ? "en" : "ar";
        if (!String(getPath(data, `${m[1]}.${other}`) || "").trim()) translateField(m[1], m[2], other, true);
      }
      nameProductFromEnglish(m ? m[1] : "");
    }
  });
  // remember which order is open while the list re-renders
  document.addEventListener("toggle", e => {
    const d = e.target; if (!d.matches || !d.matches("details.order")) return;
    if (d.open) state.openOrder = d.dataset.order; else if (state.openOrder === d.dataset.order) state.openOrder = "";
  }, true);
  async function setOrderStatus(el) {
    const id = el.dataset.orderStatus, status = el.value;
    const o = ((API.orders && API.orders.orders) || []).find(x => x.id === id); if (!o) return;
    const prev = o.status;
    if (status === "cancelled" && !confirm(`Cancel order ${id}? Its items go back into stock.`)) { el.value = prev; return; }
    el.disabled = true;
    try {
      const j = await api("orders/" + encodeURIComponent(id), { method: "PATCH", body: { status } });
      Object.assign(o, j.order);
      const c = API.orders.counts; if (c) { c[prev] = Math.max(0, (c[prev] || 0) - 1); c[status] = (c[status] || 0) + 1; }
      API.statsAt = 0; state.openOrder = id; toast(`Order ${id}: ${STATUS[status]}`); render(); loadInventory();
    } catch (e) { el.value = prev; el.disabled = false; toast(e.message, true); }
  }
  // give brand-new products a readable link name (ID) based on their English name
  function nameProductFromEnglish(path) {
    const m = /^products\.(\d+)\.name$/.exec(path || ""); if (!m) return;
    const p = data.products[Number(m[1])]; if (!p || !/^new-product/.test(p.id) || !slugify(p.name.en)) return;
    changeProductId(p, uniqueId(slugify(p.name.en), data.products, p)); save(true);
    if (route().name === "product") { history.replaceState(null, "", "#product/" + encodeURIComponent(p.id)); render(); }
  }

  const uniqueId = (wanted, list, self) => { let id = wanted, n = 2; while (list.some(x => x !== self && x.id === id)) id = `${wanted}-${n++}`; return id; };
  function changeProductId(p, id) {
    const old = p.id; const map = renames(); const liveId = map[old] || old;
    if (old !== id) {
      if (base.products.some(x => x.id === liveId)) { delete map[old]; if (liveId !== id) map[id] = liveId; ls.set("elf_admin_renames", map); }
      else if (API.inv.loaded && Object.values(API.inv.items).some(r => r.product === old)) {
        api("inventory", { method: "POST", body: { action: "rename", from: old, to: id } }).then(loadInventory).catch(e => toast("Stock couldn't follow the new link name: " + e.message, true));
      }
    }
    data.settings.heroProducts = data.settings.heroProducts.map(h => (h === p.id ? id : h));
    p.id = id;
  }
  function rename(el) {
    const isProduct = el.dataset.rename === "product";
    const list = isProduct ? data.products : data.categories; const item = list[Number(el.dataset.i)];
    const id = slugify(el.value);
    if (!id) { el.value = item.id; return toast("Use letters, numbers and dashes only.", true); }
    if (list.some(x => x !== item && x.id === id)) { el.value = item.id; return toast("That link name is already used.", true); }
    if (isProduct) { changeProductId(item, id); history.replaceState(null, "", "#product/" + encodeURIComponent(id)); }
    else { data.products.forEach(p => { if (p.cat === item.id) p.cat = id; }); item.id = id; }
    save(true); render();
  }

  const actions = {
    preview(el) { save(true); ls.set(LS.preview, true); window.open(el.dataset.url || "/", "_blank"); },
    "p-add"() {
      const id = uniqueId("new-product", data.products);
      data.products.unshift({ id, cat: state.cat || (data.categories[0] || {}).id || "", price: 0, oldPrice: null, tags: ["new"], size: "", hidden: true, images: [],
        art: { type: "bottle", c1: "#EEF0FF", c2: "#2B35D8", label: "" }, name: { ar: "", en: "", ko: "" }, desc: { ar: "", en: "", ko: "" }, usage: { ar: "", en: "", ko: "" } });
      save(true); location.hash = "#product/" + id;
    },
    "p-dup"(el) {
      const src = data.products[el.dataset.i]; const copy = clone(src);
      copy.id = uniqueId(src.id + "-copy", data.products); copy.hidden = true;
      data.products.splice(Number(el.dataset.i) + 1, 0, copy); save(true); location.hash = "#product/" + copy.id;
    },
    "p-del"(el) {
      const p = data.products[el.dataset.i];
      if (!confirm(`Delete “${p.name.en || p.name.ar || p.id}”? This removes it from the shop when you publish.`)) return;
      data.products.splice(el.dataset.i, 1); data.settings.heroProducts = data.settings.heroProducts.map(h => (h === p.id ? "" : h));
      save(true); if (route().name === "product") location.hash = "#products"; else render();
    },
    "p-move"(el) { move(data.products, el); },
    "img-del"(el) { data.products[el.dataset.i].images.splice(el.dataset.n, 1); save(true); render(); },
    "img-main"(el) { const im = data.products[el.dataset.i].images; im.unshift(im.splice(el.dataset.n, 1)[0]); save(true); render(); },
    "c-add"() {
      const id = uniqueId("new-category", data.categories);
      data.categories.push({ id, art: { type: "jar", c1: "#EEF0FF", c2: "#2B35D8", label: "" }, name: { ar: "قسم جديد", en: "New category", ko: "새 카테고리" }, desc: { ar: "", en: "", ko: "" } });
      save(true); render(); window.scrollTo(0, document.body.scrollHeight);
    },
    "c-del"(el) { if (confirm("Delete this category?")) { data.categories.splice(el.dataset.i, 1); save(true); render(); } },
    "c-move"(el) { move(data.categories, el); },
    "r-add"() { data.reviews.push({ name: "", source: "facebook", url: "", date: "", rating: null, product: "", city: { ar: "", en: "", ko: "" }, text: { ar: "", en: "", ko: "" } }); save(true); render(); window.scrollTo(0, document.body.scrollHeight); },
    tr(el) {
      const { path, from, to } = el.dataset;
      const cur = String(getPath(data, `${path}.${to}`) || "").trim();
      if (cur && !autoTranslated.has(`${path}.${to}`) && !confirm(`Replace the ${LNAME[to]} text with a new translation of the ${LNAME[from]} text?`)) return;
      translateField(path, from, to, false);
    },
    "imp-template"() { downloadTemplate(); },
    "imp-clear"() { state.imp = null; state.impError = ""; render(); },
    "imp-dismiss"() { state.impResult = ""; render(); },
    async "imp-run"(el) {
      el.disabled = true;
      try { await runImport(); toast("Products imported as a draft. Add photos, then Publish."); }
      catch (e) { state.busy = ""; toast("Import failed: " + e.message, true); render(); }
    },
    async "fb-fetch"(el) { el.disabled = true; await fetchFacebookReviews(); },
    async "fb-import"(el) { el.disabled = true; await importFacebookReviews(); },
    "r-del"(el) { if (confirm("Delete this review?")) { data.reviews.splice(el.dataset.i, 1); save(true); render(); } },
    "stats-refresh"() { loadStats(true); },
    "orders-refresh"() { loadOrders(true); },
    "subs-refresh"() { loadSubs(true); },
    "orders-csv"() {
      const rows = [["Order ID", "Date (Cairo)", "Status", "Name", "Phone", "WhatsApp", "Email", "Governorate", "City / area", "Address", "Notes", "Payment", "Items", "Subtotal", "Shipping", "Total"]];
      (API.orders.orders || []).forEach(o => rows.push([o.id, fmtDate(o.created_at), STATUS[o.status] || o.status, o.name, o.phone, o.whatsapp, o.email, o.gov, o.city, o.address, o.notes,
        o.payment === "instapay" ? "InstaPay" : "Cash on Delivery", o.items.map(i => `${i.name.en || i.name.ar}${i.variant ? " (" + (i.variant.en || i.variant.ar) + ")" : ""} x${i.qty}`).join("; "), o.subtotal, o.shipping == null ? "" : o.shipping, o.total]));
      downloadCsv(`elf-shop-orders-${todayYmd()}.csv`, rows);
    },
    "subs-csv"() {
      const rows = [["Email", "Name", "Phone", "Signed up via", "Language", "Date"]];
      (API.subs || []).forEach(s => rows.push([s.email, s.name, s.phone, s.source, s.lang, fmtDate(s.created_at)]));
      downloadCsv(`elf-shop-subscribers-${todayYmd()}.csv`, rows);
    },
    async "sub-del"(el) {
      const email = el.dataset.email;
      if (!confirm(`Remove ${email} from the subscribers?`)) return;
      try { await api("subscribers?email=" + encodeURIComponent(email), { method: "DELETE" }); API.subs = API.subs.filter(s => s.email !== email); render(); }
      catch (e) { toast(e.message, true); }
    },
    async "inv-check"(el) {
      el.disabled = true;
      try { const r = await api("inventory", { method: "POST", body: { action: "check" } }); const c = r.counts || {};
        toast(r.sent ? `Report emailed: ${c.expired || 0} expired, ${c.expiring || 0} expiring, ${c.out || 0} sold out, ${c.low || 0} low.` : "Nothing to report — no product is low, sold out or close to expiry."); }
      catch (e) { toast(e.message, true); }
      el.disabled = false;
    },
    "v-enable"(el) { data.products[el.dataset.i].variants = { name: { ar: "اللون", en: "Color", ko: "색상" }, type: "color", options: [newOption(), newOption()] }; save(true); render(); },
    "v-add"(el) { data.products[el.dataset.i].variants.options.push(newOption()); save(true); render(); },
    "v-del"(el) {
      const V = data.products[el.dataset.i].variants; const o = V.options[el.dataset.j];
      if (!confirm(`Delete the option “${o.name.en || o.name.ar || "(no name)"}”?`)) return;
      V.options.splice(el.dataset.j, 1); if (!V.options.length) delete data.products[el.dataset.i].variants; save(true); render();
    },
    "v-move"(el) { const opts = data.products[el.dataset.i].variants.options; const j = Number(el.dataset.j), k = j + Number(el.dataset.d); if (k < 0 || k >= opts.length) return; [opts[j], opts[k]] = [opts[k], opts[j]]; save(true); render(); },
    "v-off"(el) { if (!confirm("Remove all options from this product? Customers will buy it without choosing.")) return; delete data.products[el.dataset.i].variants; save(true); render(); },
    "v-img-del"(el) { data.products[el.dataset.i].variants.options[el.dataset.j].image = ""; save(true); render(); },
    "theme-reset"() { data.theme = {}; save(true); render(); },
    discard() {
      if (!confirm("Discard all unpublished changes and go back to the live version?")) return;
      data = normalize(clone(base)); clearTimeout(saveTimer); ls.del(LS.draft); ls.del(LS.dbase); ls.del("elf_admin_renames"); ls.set(LS.preview, false); render(); toast("Changes discarded.");
    },
    download() {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([serialize(Object.assign(clone(data), { updatedAt: new Date().toISOString() }))], { type: "text/javascript" }));
      a.download = "data.js"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    },
    async "gh-save"() {
      saveGh({ owner: $("#gh-owner").value, repo: $("#gh-repo").value, branch: $("#gh-branch").value || "main", token: $("#gh-token").value, remember: $("#gh-remember").checked });
      const out = $("#gh-result"); out.textContent = "Testing…";
      try {
        const repo = await gh("");
        if (repo.permissions && !repo.permissions.push) throw new Error("The token can read this repository but cannot write to it. Set Contents to “Read and write”.");
        await gh(`/git/ref/heads/${ghCfg().branch}`).catch(() => { throw new Error(`Branch “${ghCfg().branch}” was not found. The repository's main branch is “${repo.default_branch}”.`); });
        render(); $("#gh-result").innerHTML = `<span class="chip" style="background:var(--ok-bg);color:var(--ok)">✓ Connected to ${esc(repo.full_name)}</span>`;
      } catch (err) { out.innerHTML = `<span class="chip red">${esc(explain(err))}</span>`; }
    },
    "gh-forget"() { saveGh({ token: "" }); render(); toast("Disconnected. The token was removed from this browser."); },
    async publish(el) {
      el.disabled = true;
      try { await publish(($("#pub-msg").value || "").trim()); toast("Published! The live site updates in 1–2 minutes."); }
      catch (err) { state.busy = ""; toast("Publishing failed: " + explain(err), true); }
      render();
    }
  };
  function move(list, el) {
    const i = Number(el.dataset.i), j = i + Number(el.dataset.d);
    if (j < 0 || j >= list.length) return;
    [list[i], list[j]] = [list[j], list[i]]; save(true); render();
  }
  document.addEventListener("click", e => {
    const el = e.target.closest("[data-act]");
    if (el && actions[el.dataset.act]) { e.preventDefault(); actions[el.dataset.act](el); }
  });

  /* ---------- photos ---------- */
  function resizeImage(file, max = 900, quality = 0.82) {
    return new Promise((resolve, reject) => {
      const img = new Image(); const url = URL.createObjectURL(file);
      img.onload = () => {
        const k = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement("canvas"); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
        const ctx = c.getContext("2d"); ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, c.width, c.height); ctx.drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url); resolve(c.toDataURL("image/jpeg", quality));
      };
      img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("not an image")); };
      img.src = url;
    });
  }
  async function addPhotos(i, files) {
    let bad = 0;
    for (const f of Array.from(files || [])) { try { data.products[i].images.push(await resizeImage(f)); } catch (e) { bad++; } }
    save(true); render();
    if (bad) toast(`${bad} file(s) could not be read as images.`, true);
  }

  /* ---------- import / export ---------- */
  const HEADER = `/* =========================================================
   THE ELF SHOP — STORE DATA
   ---------------------------------------------------------
   This file holds everything the admin panel manages:
   settings, colors, categories, products, reviews and
   text changes. Edit it from  /admin.html  (recommended).
   ========================================================= */
`;
  const serialize = d => `${HEADER}window.ELF_DATA = ${JSON.stringify(d, null, 2)};\n`;
  function importFile(file) {
    if (!file) return;
    const fr = new FileReader();
    fr.onload = () => {
      try {
        const txt = String(fr.result); const from = txt.indexOf("{", Math.max(0, txt.indexOf("window.ELF_DATA")));
        const d = JSON.parse(txt.slice(from, txt.lastIndexOf("}") + 1));
        if (!d.settings || !Array.isArray(d.products)) throw new Error("bad");
        if (!confirm(`Load this backup (${d.products.length} products)? It replaces your current draft.`)) return;
        data = normalize(d); save(true); render(); toast("Backup loaded as a draft. Publish to make it live.");
      } catch (e) { toast("That file is not a valid Elf Shop data file.", true); }
    };
    fr.readAsText(file);
  }

  /* ---------- GitHub ---------- */
  async function gh(path, opts = {}) {
    const g = ghCfg();
    if (!g.token) throw new Error("Not connected to GitHub.");
    const res = await fetch(`https://api.github.com/repos/${encodeURIComponent(g.owner)}/${encodeURIComponent(g.repo)}${path}`, {
      method: opts.method || "GET",
      headers: Object.assign({ Accept: opts.raw ? "application/vnd.github.raw+json" : "application/vnd.github+json", Authorization: `Bearer ${g.token}`, "X-GitHub-Api-Version": "2022-11-28" }, opts.body ? { "Content-Type": "application/json" } : {}),
      body: opts.body ? JSON.stringify(opts.body) : undefined
    });
    if (!res.ok) { const j = await res.json().catch(() => ({})); const err = new Error(j.message || res.statusText); err.status = res.status; throw err; }
    return opts.raw ? res.text() : res.json();
  }
  const explain = err => err.status === 401 ? "GitHub rejected the token (wrong or expired)."
    : err.status === 403 ? "The token is not allowed to do this. Check that Contents is set to “Read and write” for this repository."
    : err.status === 404 ? "Repository or branch not found — check the names, and that the token has access to this repository."
    : err.status === 409 || err.status === 422 ? "The site changed on GitHub while publishing. Please try again."
    : err.message || "Unknown error";
  function utf8ToB64(str) {
    const bytes = new TextEncoder().encode(str); let bin = "";
    for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(bin);
  }
  async function publish(note) {
    const g = ghCfg(); const step = t => { state.busy = t; const el = $("#pub-progress"); if (el) el.textContent = t; };
    save(true);
    step("Checking the live site…");
    const ref = await gh(`/git/ref/heads/${g.branch}`);
    // don't silently overwrite changes published from another device
    const remote = await gh(`/contents/assets/js/data.js?ref=${encodeURIComponent(g.branch)}`, { raw: true }).catch(() => "");
    const m = /"updatedAt":\s*"([^"]+)"/.exec(remote);
    if (m && m[1] > (ls.get(LS.dbase) || base.updatedAt) && !confirm("The live site was updated from another device after you started editing. Publishing now will replace those changes with yours. Continue?")) { step(""); throw new Error("cancelled"); }

    const out = clone(data); const files = []; const stamp = Date.now().toString(36);
    out.products.forEach(p => {
      p.images = p.images.map((src, n) => {
        const d = /^data:image\/(\w+);base64,(.+)$/.exec(src); if (!d) return src;
        const path = `assets/products/${p.id}-${stamp}${n}.${d[1] === "jpeg" ? "jpg" : d[1]}`;
        files.push({ path, b64: d[2] }); uploaded[path] = src; return path;
      });
      ((p.variants && p.variants.options) || []).forEach(o => {
        const d = /^data:image\/(\w+);base64,(.+)$/.exec(o.image || ""); if (!d) return;
        const path = `assets/products/${p.id}-${o.id}-${stamp}.${d[1] === "jpeg" ? "jpg" : d[1]}`;
        files.push({ path, b64: d[2] }); uploaded[path] = o.image; o.image = path;
      });
    });
    out.updatedAt = new Date().toISOString();
    files.push({ path: "assets/js/data.js", b64: utf8ToB64(serialize(out)) });

    const commit = await gh(`/git/commits/${ref.object.sha}`);
    const tree = [];
    for (let i = 0; i < files.length; i++) {
      step(`Uploading ${i + 1} of ${files.length}…`);
      const blob = await gh("/git/blobs", { method: "POST", body: { content: files[i].b64, encoding: "base64" } });
      tree.push({ path: files[i].path, mode: "100644", type: "blob", sha: blob.sha });
    }
    step("Saving…");
    const newTree = await gh("/git/trees", { method: "POST", body: { base_tree: commit.tree.sha, tree } });
    const newCommit = await gh("/git/commits", { method: "POST", body: { message: "Update store from admin panel" + (note ? ": " + note : ""), tree: newTree.sha, parents: [ref.object.sha] } });
    await gh(`/git/refs/heads/${g.branch}`, { method: "PATCH", body: { sha: newCommit.sha } });

    data = normalize(out); base = clone(data);
    // stock follows products whose link name changed, now that the new name is live
    const rn = renames(); ls.del("elf_admin_renames");
    for (const [to, from] of Object.entries(rn)) {
      try { await api("inventory", { method: "POST", body: { action: "rename", from, to } }); }
      catch (e) { toast(`Stock for “${to}” couldn't be moved: ${e.message}`, true); }
    }
    if (Object.keys(rn).length) loadInventory();
    ls.set(LS.base, base); ls.del(LS.draft); ls.del(LS.dbase); ls.set(LS.preview, false);
    step("");
  }

  /* ---------- boot ---------- */
  window.addEventListener("beforeunload", () => { clearTimeout(saveTimer); try { if (isDirty()) ls.set(LS.draft, data); } catch (e) {} });
  render();
  loadInventory();
  loadStats();
})();
