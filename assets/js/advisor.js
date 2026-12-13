/* =========================================================
   THE ELF SHOP — AI SKINCARE ADVISOR (floating widget)
   ---------------------------------------------------------
   A quick quiz (skin type, concerns, product type) and a chat.
   Answers come from /api/advisor, which only suggests products that
   are in stock right now; each suggestion has a link and Add to cart.
   Open it with the ✨ button or any element with data-open-advisor.
   ========================================================= */
(function () {
  const E = window.ELF; if (!E) return;
  const { t, L, esc, money, icon } = E;
  const SKINS = ["oily", "dry", "combination", "normal", "sensitive", "unsure"];
  const CONCERNS = ["acne", "dryness", "brightening", "dark_spots", "anti_aging", "pores", "sensitive", "oily", "sun", "lips"];
  const TYPES = ["any", "cleanser", "toner", "serum", "cream", "sunscreen", "mask"];
  const st = { open: false, tab: "quiz", skin: "", concerns: new Set(), type: "any", msgs: [], busy: false, quizErr: false };

  const fab = document.createElement("button");
  fab.type = "button"; fab.className = "adv-fab"; fab.dataset.openAdvisor = "";
  const panel = document.createElement("section");
  panel.className = "adv-panel"; panel.setAttribute("role", "dialog"); panel.setAttribute("aria-hidden", "true");
  document.body.append(fab, panel);

  const sparkle = '<svg class="ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l1.9 5.6 5.6 1.9-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.9zM19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z"/></svg>';

  function productMini(id) {
    const p = E.getProduct(id); if (!p) return "";
    const url = E.productUrl(p); const out = E.isSoldOut(p);
    const action = E.hasVariants(p)
      ? `<a class="btn btn-dark sm" href="${url}">${icon("bag")}<span>${esc(t("p.choose"))}</span></a>`
      : `<button type="button" class="btn btn-dark sm" data-adv-add="${esc(p.id)}" ${out ? "disabled" : ""}>${icon("bag")}<span>${esc(t(out ? "badge.soldout" : "p.add"))}</span></button>`;
    return `<div class="adv-prod">
      <a class="adv-pm" href="${url}">${E.media(p)}</a>
      <div class="adv-pi"><a class="adv-pn" href="${url}">${esc(L(p.name))}</a>
        <span class="adv-pp">${money(p.price)}${p.oldPrice ? ` <s>${money(p.oldPrice)}</s>` : ""}</span>
        <div class="adv-pa">${action}<a class="adv-link" href="${url}">${esc(t("adv.view"))}</a></div></div></div>`;
  }
  const chip = (attr, val, label, on) => `<button type="button" class="adv-chip ${on ? "on" : ""}" ${attr}="${val}" aria-pressed="${on}">${esc(label)}</button>`;

  function quizHtml() {
    return `<div class="adv-quiz">
      <h4>${esc(t("adv.skin"))}</h4><div class="adv-chips">${SKINS.map(s => chip("data-adv-skin", s, t("adv.skin." + s), st.skin === s)).join("")}</div>
      <h4>${esc(t("adv.concerns"))}</h4><div class="adv-chips">${CONCERNS.map(c => chip("data-adv-concern", c, t("adv.c." + c), st.concerns.has(c))).join("")}</div>
      <h4>${esc(t("adv.type"))}</h4><div class="adv-chips">${TYPES.map(x => chip("data-adv-type", x, t("adv.t." + x), st.type === x)).join("")}</div>
      ${st.quizErr ? `<p class="adv-err">${esc(t("adv.pick"))}</p>` : ""}
      <button type="button" class="btn btn-gold block" data-adv-go ${st.busy ? "disabled" : ""}>${sparkle}<span>${esc(t("adv.go"))}</span></button>
    </div>`;
  }
  function chatHtml() {
    const msgs = [{ role: "assistant", content: t("adv.hello") }].concat(st.msgs);
    return `<div class="adv-msgs" aria-live="polite">${msgs.map(m => `
        <div class="adv-msg ${m.role}${m.error ? " error" : ""}"><div class="adv-bubble">${esc(m.content).replace(/\n/g, "<br>")}</div>
        ${(m.products || []).length ? `<div class="adv-prods">${m.products.map(productMini).join("")}</div>` : ""}</div>`).join("")}
        ${st.busy ? `<div class="adv-msg assistant"><div class="adv-bubble adv-typing"><i></i><i></i><i></i><span class="sr">${esc(t("adv.thinking"))}</span></div></div>` : ""}
      </div>
      <form class="adv-form" data-adv-form>
        <textarea name="q" rows="1" maxlength="600" placeholder="${esc(t("adv.ph"))}" ${st.busy ? "disabled" : ""}></textarea>
        <button type="submit" class="icon-btn adv-send" aria-label="${esc(t("adv.send"))}" ${st.busy ? "disabled" : ""}>${icon("arrow", "flip")}</button>
      </form>`;
  }
  function render() {
    fab.innerHTML = `${sparkle}<span>${esc(t("adv.btn"))}</span>`;
    fab.setAttribute("aria-label", t("adv.btn"));
    panel.setAttribute("aria-label", t("adv.title"));
    if (!st.open) return;
    const scroll = panel.querySelector(".adv-msgs");
    panel.innerHTML = `
      <header class="adv-head"><div><h3>${esc(t("adv.title"))}</h3><p>${esc(t("adv.sub"))}</p></div>
        <button type="button" class="icon-btn ghost" data-adv-close aria-label="close">${icon("close")}</button></header>
      <div class="adv-tabs" role="tablist">
        <button type="button" role="tab" data-adv-tab="quiz" aria-selected="${st.tab === "quiz"}" class="${st.tab === "quiz" ? "on" : ""}">${esc(t("adv.quiz"))}</button>
        <button type="button" role="tab" data-adv-tab="chat" aria-selected="${st.tab === "chat"}" class="${st.tab === "chat" ? "on" : ""}">${esc(t("adv.chat"))}${st.msgs.length ? ` <b>${st.msgs.filter(m => m.role === "assistant").length}</b>` : ""}</button>
        ${st.msgs.length ? `<button type="button" class="adv-restart" data-adv-restart>${esc(t("adv.restart"))}</button>` : ""}
      </div>
      <div class="adv-body">${st.tab === "quiz" ? quizHtml() : chatHtml()}</div>
      <p class="adv-note">${esc(t("adv.note"))}</p>`;
    const box = panel.querySelector(".adv-msgs");
    if (box) box.scrollTop = scroll && !st.busy ? scroll.scrollTop : box.scrollHeight;
  }
  function open(tab) {
    st.open = true; if (tab) st.tab = tab;
    panel.classList.add("open"); panel.setAttribute("aria-hidden", "false"); fab.classList.add("hide");
    render();
    const f = panel.querySelector(st.tab === "chat" ? "textarea" : ".adv-chip"); if (f) f.focus();
    E.track("ViewContent", { content_name: "skin_advisor" });
  }
  function close() { st.open = false; panel.classList.remove("open"); panel.setAttribute("aria-hidden", "true"); fab.classList.remove("hide"); fab.focus(); }

  async function ask(text, profile) {
    if (text) st.msgs.push({ role: "user", content: text });
    st.busy = true; st.tab = "chat"; render();
    const res = await E.postJson("/api/advisor", {
      lang: E.lang, profile,
      messages: st.msgs.filter(m => !m.error).slice(-6).map(m => ({ role: m.role, content: m.content + ((m.products || []).length ? "\n[suggested: " + m.products.join(", ") + "]" : "") }))
    });
    st.busy = false;
    if (res.ok && res.data.reply) st.msgs.push({ role: "assistant", content: res.data.reply, products: (res.data.products || []).filter(id => E.getProduct(id)) });
    else st.msgs.push({ role: "assistant", error: true, content: (res.status === 429 && res.data.error) || t("adv.err") });
    render();
    const ta = panel.querySelector("textarea"); if (ta) ta.focus();
  }

  document.addEventListener("click", e => {
    const o = e.target.closest("[data-open-advisor]");
    if (o) { e.preventDefault(); return st.open ? close() : open(o.dataset.openAdvisor || ""); }
    if (!panel.contains(e.target)) return;
    const el = e.target.closest("[data-adv-close],[data-adv-tab],[data-adv-skin],[data-adv-concern],[data-adv-type],[data-adv-go],[data-adv-add],[data-adv-restart]");
    if (!el) return;
    if (el.hasAttribute("data-adv-close")) close();
    else if (el.dataset.advTab) { st.tab = el.dataset.advTab; render(); }
    else if (el.dataset.advSkin) { st.skin = st.skin === el.dataset.advSkin ? "" : el.dataset.advSkin; st.quizErr = false; render(); }
    else if (el.dataset.advConcern) { const c = el.dataset.advConcern; st.concerns.has(c) ? st.concerns.delete(c) : st.concerns.add(c); st.quizErr = false; render(); }
    else if (el.dataset.advType) { st.type = el.dataset.advType; render(); }
    else if (el.hasAttribute("data-adv-restart")) { st.msgs = []; st.tab = "quiz"; render(); }
    else if (el.hasAttribute("data-adv-go")) {
      if (!st.skin && !st.concerns.size && st.type === "any") { st.quizErr = true; render(); return; }
      const parts = [];
      if (st.skin) parts.push(`${t("adv.skin")}: ${t("adv.skin." + st.skin)}`);
      if (st.concerns.size) parts.push([...st.concerns].map(c => t("adv.c." + c)).join(E.lang === "ar" ? "، " : ", "));
      if (st.type !== "any") parts.push(t("adv.t." + st.type));
      ask(parts.join(" · "), { skin: st.skin === "unsure" ? "" : st.skin, concerns: [...st.concerns], type: st.type === "any" ? "" : st.type });
    } else if (el.dataset.advAdd) { E.Cart.add(el.dataset.advAdd); render(); }
  });
  document.addEventListener("submit", e => {
    const f = e.target.closest("[data-adv-form]"); if (!f) return;
    e.preventDefault();
    const q = f.q.value.trim(); if (!q || st.busy) return;
    ask(q, null);
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && st.open) close();
    if (e.key === "Enter" && !e.shiftKey && e.target.matches && e.target.matches(".adv-form textarea")) { e.preventDefault(); e.target.form.requestSubmit(); }
  });
  ["elf:lang", "elf:stock", "elf:cart"].forEach(ev => document.addEventListener(ev, render));
  render();
})();
