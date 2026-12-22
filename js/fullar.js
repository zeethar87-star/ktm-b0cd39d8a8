// وضع «عربي كامل» لمادة العلوم (طلب بابا 22 ديسمبر): السؤال والاختيارات والإجابة الصح والشرح بالعربي.
// القيمة اللي بتتحسب إجابة بتفضل الإنجليزي (data-value)، والتغيير في العرض بس، فمفيش حاجة في التسجيل والنجوم بتتأثر.
// البيانات: window.TRF[رقم السؤال] = { p: السؤال بالعربي، c: الاختيارات بالعربي بنفس ترتيب الإنجليزي } من data/trf/aslam-science.js
// والشرح العربي من window.TRX. الزرار «🌐 عربي كامل» جوه app.js (langButton) بيبدّل بين التلات أوضاع.
(function () {
  "use strict";
  const norm = (s) => String(s == null ? "" : s).replace(/\s+/g, " ").trim();
  const mode = () => { try { return localStorage.getItem("langMode") || "ar-en"; } catch (e) { return "ar-en"; } };
  let PMAP = null, QBY = null;

  function build() {
    if (PMAP) return true;
    const bank = (window.BANKS || {})["aslam-science"];
    if (!bank || !window.TRF) return false;
    PMAP = {}; QBY = {};
    for (const q of bank.questions) {
      if (!window.TRF[q.id]) continue;
      QBY[q.id] = q;
      const k = norm(q.prompt);
      (PMAP[k] = PMAP[k] || []).push(q.id);
    }
    return true;
  }

  const textNode = (el) => { for (let i = el.childNodes.length - 1; i >= 0; i--) if (el.childNodes[i].nodeType === 3) return el.childNodes[i]; return null; };
  function put(el, txt) {
    let n = textNode(el);
    if (!n) { n = document.createTextNode(""); el.append(n); }
    if (el.dataset.faOrig === undefined) { el.dataset.faOrig = n.nodeValue; el.dataset.faDir = el.getAttribute("dir") || ""; }
    n.nodeValue = txt;
    el.setAttribute("dir", "rtl");
  }
  function undo(el) {
    const n = textNode(el);
    if (n && el.dataset.faOrig !== undefined) n.nodeValue = el.dataset.faOrig;
    if (el.dataset.faDir) el.setAttribute("dir", el.dataset.faDir); else el.removeAttribute("dir");
    delete el.dataset.faOrig; delete el.dataset.faDir; delete el.dataset.faId; delete el.dataset.faDone;
  }
  function restoreAll() {
    document.querySelectorAll("[data-fa-orig]").forEach(undo);
    document.querySelectorAll(".fa-done").forEach((c) => c.classList.remove("fa-done"));
  }

  function resolveId(el, container) {
    const ids = PMAP[norm(el.textContent)];
    if (!ids || !ids.length) return null;
    if (ids.length === 1) return ids[0];
    const vals = new Set([...container.querySelectorAll(".choice, .tile")].map((b) => b.dataset.value).filter((v) => v !== undefined));
    for (const id of ids) {
      const opts = QBY[id].choices || QBY[id].tiles || [];
      if (opts.length === vals.size && opts.every((o) => vals.has(o))) return id;
    }
    return ids[0];
  }

  let busy = false;
  function apply() {
    if (busy) return;
    busy = true;
    try {
      if (mode() !== "ar") { restoreAll(); return; }
      if (!build()) return;
      const cands = document.querySelectorAll(".prompt, div[style*='font-weight']");
      cands.forEach((el) => {
        if (el.children.length) return;
        const container = el.closest(".card") || el.parentElement;
        if (!container) return;
        let id = el.dataset.faId;
        if (!id) {
          id = resolveId(el, container);
          if (!id) return;
          put(el, window.TRF[id].p);
          el.dataset.faId = id;
        }
        const q = QBY[id], t = window.TRF[id];
        const opts = q.choices || q.tiles || [];
        container.classList.add("fa-done");
        container.querySelectorAll(".choice, .tile").forEach((b) => {
          if (b.dataset.faDone || b.dataset.value === undefined) return;
          const i = opts.indexOf(b.dataset.value);
          if (i >= 0 && t.c[i]) { put(b, t.c[i]); b.dataset.faDone = "1"; }
        });
        container.querySelectorAll("b").forEach((b) => {
          if (b.dataset.faDone || b.children.length) return;
          const i = opts.findIndex((o) => norm(o) === norm(b.textContent));
          if (i >= 0 && t.c[i]) { put(b, t.c[i]); b.dataset.faDone = "1"; }
        });
        const ex = window.TRX && window.TRX[id];
        if (ex) container.querySelectorAll("div").forEach((d) => {
          if (d.dataset.faDone || d.children.length) return;
          if (norm(d.textContent) === norm(q.explain)) { put(d, ex); d.dataset.faDone = "1"; }
        });
      });
    } finally {
      busy = false;
    }
  }

  let timer = null;
  const schedule = () => { clearTimeout(timer); timer = setTimeout(() => { apply(); obs.takeRecords(); }, 30); };
  const obs = new MutationObserver((recs) => { if (!busy) schedule(); });
  const start = () => obs.observe(document.body, { childList: true, subtree: true });
  if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
  window.FullAr = { refresh: () => { apply(); obs.takeRecords(); }, available: () => build() };
})();
