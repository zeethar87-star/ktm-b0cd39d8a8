// على نسخة جيت هاب بس: لو اللابتوب شغّال في البيت ونفقه شغّال، نحوّل الولد لنسخة البيت (فيها الميمز وفيديوهات الأبطال).
// لو اللابتوب مقفول أو النفق واقع: يفضل على نسخة جيت هاب زي ما هو. ?stay=1 يمنع التحويل.
(function () {
  "use strict";
  try {
    if (!/\.github\.io$/.test(location.hostname)) return;
    const sp = new URLSearchParams(location.search);
    if (sp.has("stay")) return;
    let cfg = null;
    if (sp.get("cloud") && sp.get("token")) cfg = { url: sp.get("cloud"), token: sp.get("token") };
    else { const s = localStorage.getItem("cloudConfig"); if (s) cfg = JSON.parse(s); }
    if (!cfg || !cfg.url || !cfg.token) return;

    const timed = (url, opt, ms) => { const c = new AbortController(); const t = setTimeout(() => c.abort(), ms); return fetch(url, Object.assign({ signal: c.signal, cache: "no-store" }, opt)).finally(() => clearTimeout(t)); };
    const go = (base) => location.replace(base + "/?token=" + encodeURIComponent(cfg.token) + "&cloud=" + encodeURIComponent(cfg.url));
    const alive = (base) => timed(base + "/__ping", {}, 4000).then((r) => (r.ok ? r.text() : "")).then((x) => x === "ok").catch(() => false);

    const last = localStorage.getItem("homeTunnel");
    const ask = () => timed(cfg.url, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ token: cfg.token, action: "tunnel_get" }) }, 12000)
      .then((r) => r.json()).then((j) => {
        if (!j || !j.ok || !j.url || j.homeBeatAgeSec == null || j.homeBeatAgeSec > 600) { localStorage.removeItem("homeTunnel"); return; }
        localStorage.setItem("homeTunnel", j.url);
        return alive(j.url).then((ok) => { if (ok) go(j.url); });
      }).catch(() => {});
    if (last) alive(last).then((ok) => { if (ok) go(last); else ask(); });
    else ask();
  } catch (e) { /* مش مهم: نكمّل على نسخة جيت هاب */ }
})();
