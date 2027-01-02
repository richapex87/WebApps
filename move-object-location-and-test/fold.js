/* Long parts fold (Rich, Jan 1, 2027): a triangle on long sections and on the records of a repeating group, so a person sees the part they're in.
   It works on the page after it was drawn, the same in finished apps, in Test mode and in the template preview, so nothing that draws has to know of it.
   What folds: a section with a title, a heading of a part with everything under it up to the next one, and each record of a repeating group.
     cfg.fold = {m: "auto" | "always" | "never", n: more fields than this, one: 0 when the others stay open}
     c._fd on a section, a heading or a group: "on" or "off"; nothing = as the app
   What is open is kept while the app is open, never in the record. What is folded stays on the page, only hidden, so jumps, timers and printing find it.
   X is who asks: cmds, cfg, st (what is open, {o:{}}), id (of the record), tr, val(c,row), show(c,row), rowAt(c,ci,i), rowOf(cell), problems(), unused(row), ro, need (after a try to send) */
var TABFOLD = (function () {
  "use strict";
  var LV = { group: 1, section: 2, sectionnospacer: 2 }, N = 6, seq = 0;
  var ES = { "Open all": "Abrir todo", "Close all": "Cerrar todo", "Not started": "Sin empezar", "{n} required left": "Faltan {n} obligatorios", "1 required left": "Falta 1 obligatorio", "{n} to fix": "{n} por corregir", "1 to fix": "1 por corregir", "Done": "Listo", "{n} of {d}": "{n} de {d}", "Needs a look": "Revisar", "Part": "Parte" };
  var FR = { "Open all": "Tout ouvrir", "Close all": "Tout fermer", "Not started": "Pas commenc\u00e9", "{n} required left": "{n} obligatoires restants", "1 required left": "1 obligatoire restant", "{n} to fix": "{n} \u00e0 corriger", "1 to fix": "1 \u00e0 corriger", "Done": "Termin\u00e9", "{n} of {d}": "{n} sur {d}", "Needs a look": "\u00c0 v\u00e9rifier", "Part": "Partie" };
  var CSS = ".fd-h{display:none!important}.fd-t{display:flex;align-items:center;gap:8px;width:100%;min-height:44px;margin:0;padding:4px 2px;border:0;background:none;color:inherit;font:inherit;text-align:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}.fd-t:focus-visible{outline:3px solid #1F63D6;outline-offset:2px;border-radius:6px}" +
    ".fd-i{flex:0 0 auto;width:22px;height:22px;transition:transform .15s}.fd-t[aria-expanded=true] .fd-i{transform:rotate(90deg)}@media (prefers-reduced-motion:reduce){.fd-i{transition:none}}.fd-n{flex:1 1 auto;min-width:0;overflow-wrap:anywhere}.fd-v{display:block;font-size:14px;font-weight:600;color:#1E2328;overflow-wrap:anywhere}.fd-t[aria-expanded=true] .fd-v{display:none}" +
    ".fd-s{flex:0 0 auto;display:inline-flex;align-items:center;gap:4px;max-width:46%;font-size:12.5px;font-weight:600;color:#4A525C;text-align:right;line-height:1.25}.fd-s.ok{color:#1E7A3C}.fd-s.bad{color:#B3261E}.fd-s.look{color:#8A4B00}.fd-s svg{flex:0 0 auto}" +
    ".dgbox .fd-r{margin-bottom:0}.fd-r .fd-t{flex:1 1 auto;width:auto}.fd-r .ta-rm{min-height:44px;padding:0 2px 0 10px}.fd-c .ta-rm{display:none}.dgbox>.fd-w{display:flex;align-items:center;justify-content:space-between;gap:10px}.fd-w button{min-height:36px;padding:4px 2px}.fd-all{grid-column:1/-1;display:flex;justify-content:flex-end}.fd-all button{min-height:36px;padding:4px 2px}@media print{.fd-h{display:revert!important}.fd-h.g{display:grid!important}.fd-all,.fd-i{display:none!important}}";
  function level(c) { return c && c.cmd === "heading" ? LV[c.type] || 0 : 0; }
  function table(c) { return !!c && c.cmd === "dataGroupStart" && !!c._lt && !c._lt.off; } /* a group that shows as a table (rt_lines.js) doesn't fold, and counts as one field */
  function can(c) { return !!c && !table(c) && (c.cmd === "sectionStart" || c.cmd === "dataGroupStart" || level(c) > 0); }
  /* a section without a title only sets columns: the parts under headings run through it */
  function plainBox(c) { return !!c && c.cmd === "sectionStart" && !c.text && c._fd !== "on"; }
  /* how many fields a part can hold, from the list alone: for what goes into an app, and for the settings. {place: {n, sub}} */
  function plan(cmds) {
    var D = {}, open = [], E = { sectionEnd: "sectionStart", dataGroupEnd: "dataGroupStart", pageEnd: "pageStart", endif: "if" };
    function box(k, ci) { return { k: k, ci: ci, h: {} }; } var S = [box("", -1)];
    (cmds || []).forEach(function (c, ci) {
      if (!c || !c.cmd) return; var k = c.cmd, t;
      if (E[k]) { for (var j = S.length - 1; j > 0; j--) if (S[j].k === E[k]) { S.length = j; break; } return; }
      t = S[S.length - 1]; if (k === "if") { S.push({ k: "if", ci: ci, h: t.h }); return; }
      var lv = level(c);
      if (lv) { if (lv === 1) delete t.h[1]; else if (t.h[1] !== undefined) D[t.h[1]].sub = 1; delete t.h[2]; D[ci] = { n: 0, sub: 0 }; t.h[lv] = ci; return; }
      if (k === "pageStart" || k === "goTo" || k === "changeStatus") { delete t.h[1]; delete t.h[2]; }
      if (k === "sectionStart" && c.text) { delete t.h[2]; if (t.h[1] !== undefined) D[t.h[1]].sub = 1; }
      if (k === "sectionStart" || k === "dataGroupStart" && !table(c)) D[ci] = { n: 0, sub: 0 }; if (table(c)) { one(); S.push({ k: k, ci: ci, h: {}, t: 1 }); return; }
      if (k === "sectionStart" || k === "dataGroupStart" || k === "pageStart") { var b0 = box(k, ci); if (plainBox(c)) b0.h = t.h; S.push(b0); return; }
      if (k === "field" && !c._ih && !S.some(function (b) { return b.t; })) one();
    });
    function one() { var seen = {}; S.forEach(function (b) { if (b.ci >= 0 && D[b.ci] && !seen[b.ci]) { seen[b.ci] = 1; D[b.ci].n++; } [1, 2].forEach(function (q) { var x = b.h[q]; if (x !== undefined && !seen[x]) { seen[x] = 1; D[x].n++; } }); }); }
    return D;
  }
  function most(cfg) { return cfg && cfg.n >= 1 ? +cfg.n : N; }
  function will(cfg, c, n, sub) { var o = c._fd, m = cfg && cfg.m || "auto"; if (!can(c) || o === "off" || n < 1) return false; if (o === "on") return true; if (m === "never" || sub || c.cmd === "sectionStart" && !c.text) return false; return m === "always" || n > most(cfg); }
  /* does this app need it at all? */
  function any(cmds, cfg) { var D = plan(cmds); return Object.keys(D).some(function (k) { return will(cfg, cmds[k], D[k].n, D[k].sub); }); }
  function blank(v) { return v === undefined || v === null || String(v).trim() === ""; }
  function kid(e, sel) { for (var i = 0; i < e.children.length; i++) if (e.children[i].matches(sel)) return e.children[i]; return null; }
  /* the values that tell one record from another: what it is, then how many */
  function sum(L, r, show) {
    var F = L.filter(function (c) { return c && c.cmd === "field" && !c._ih && !/^(photo|signature|audio|video|location|stopwatch)$/.test(c.type || "") && !blank(r[c.groupPath]) && !/^data:/.test(String(r[c.groupPath])); }), num = function (c) { return /^(number|integer|currency|signed)$/.test(c.type || ""); };
    var a = F.filter(function (c) { return !num(c) && !/^(date|datetime|time|timenow)$/.test(c.type || "") && !(c.settings || {}).multiline; })[0] || F[0], q, out = []; if (!a) return "";
    q = F.filter(function (c) { return c !== a && num(c) && /qty|quantity|count|hours|units|pieces|cantidad|quantite/i.test(c.groupPath + " " + c.text); })[0] || F.filter(function (c) { return c !== a && (c.type === "list" || c.type === "buttonlist" || num(c)); })[0];
    [a, q].forEach(function (c, i) { var s = c ? String(show(c, r) || "").trim() : ""; if (!s) return; if (s.length > 48) s = s.slice(0, 46).replace(/\s+\S*$/, "") + "..."; out.push(num(c) ? show.label(c) + " " + s : s); }); return out.join(", ");
  }
  var TRI = '<svg class="fd-i" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 5.500v13l9-6.500z" fill="currentColor"/></svg>', OK = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.500 12.500l5 5 10-11"/></svg>', WARN = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M12 3.500L22 20.500H2zM12 10v4.500M12 17.400v.2"/></svg>';
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

  /* ----- the page as it was just drawn: which parts fold, and what each holds ----- */
  function collect(root, X) {
    var P = [], cells = root.querySelectorAll(".cell[data-ci]"), info = function (e) { return e.getAttribute && e.classList.contains("cell") && X.cmds[+e.getAttribute("data-ci")] || null; };
    function inner(e) { var d = info(e), s = d && plainBox(d) && kid(e, ".sec"); return s ? kid(s, ".g") : null; }
    function holder(e) { var s = e.parentNode && e.parentNode.parentNode, h = s && s.classList && s.classList.contains("sec") ? s.parentNode : null; return h && inner(h) === e.parentNode ? h : null; }
    function after(e) { while (e && !e.nextElementSibling) e = holder(e); return e ? e.nextElementSibling : null; }
    function ends(e, lv) { var d = info(e), g = inner(e); return !!d && (level(d) > 0 && level(d) <= lv || lv === 2 && d.cmd === "sectionStart" && !!d.text || /^(pageStart|goTo|changeStatus)$/.test(d.cmd)) || !!g && [].some.call(g.children, function (x) { return ends(x, lv); }); }
    function less(e) { var d = info(e), g = inner(e); return !!d && (level(d) > 0 || d.cmd === "sectionStart" && !!d.text) || !!g && [].some.call(g.children, less); }
    [].forEach.call(cells, function (cell) {
      var ci = +cell.getAttribute("data-ci"), c = X.cmds[ci], row, at, key; if (!can(c) || c._fd === "off") return; row = X.rowOf(cell); at = row ? "@" + row.id : "";
      if (c.cmd === "sectionStart") { var sec = kid(cell, ".sec"), g = sec && kid(sec, ".g"); if (g) P.push({ key: "s" + ci + at, c: c, ci: ci, cell: cell, hd: kid(sec, ".hd"), box: sec, body: [g], sc: (function (e, h) { while ((h = holder(e))) e = h; return e.parentNode; })(cell), row: row }); return; }
      if (c.cmd === "heading") {
        var lv = level(c), B = [], sub = 0, x = after(cell), g1, sc = cell, up1, hd = kid(cell, ".hd"); if (!hd) return;
        while (x) { if (ends(x, lv)) { g1 = inner(x); if (!g1 || !g1.firstElementChild) break; x = g1.firstElementChild; continue; } if (less(x)) sub = 1; B.push(x); x = after(x); }
        while ((up1 = holder(sc))) sc = up1;
        if (B.length) P.push({ key: "h" + ci + at, c: c, ci: ci, cell: cell, hd: hd, body: B, sc: sc.parentNode, sub: sub, row: row }); return;
      }
      var dg = kid(cell, ".dgbox"), L = dg ? [].filter.call(dg.children, function (e) { return e.classList.contains("ta-row"); }) : []; if (!L.length) return;
      L.forEach(function (e, i) { var r = X.rowAt(c, ci, i), g2 = kid(e, ".g"), h2 = kid(e, ".dgh"); if (r && g2 && h2) P.push({ key: "r" + ci + "#" + r.id, c: c, ci: ci, cell: cell, hd: h2, body: [g2], sc: dg, row: r, rec: 1 }); });
    });
    return P;
  }
  function up(el, root, fn) { for (var e = el; e && e !== root; e = e.parentNode) if (e.__fd) e.__fd.forEach(fn); }
  function place(root, X) {
    var st = X.st, P, by = {}, G = new Map(), cells = {}, W = window; if (!root) return null; if (st.id !== X.id) { st.id = X.id; st.o = {}; st.seen = {}; } P = collect(root, X); if (!P.length) return { P: [] };
    P.forEach(function (p) { p.v = p.n = p.d = p.left = p.fix = 0; p.body.forEach(function (b) { (b.__fd = b.__fd || []).push(p); }); });
    [].forEach.call(root.querySelectorAll(".cell[data-ci]"), function (cell) {
      var c = X.cmds[+cell.getAttribute("data-ci")], row; if (!c || c.cmd !== "field") return; cells[cell.getAttribute("data-ci") + "|" + (cell.getAttribute("data-row") || "")] = cell; var ed = c.readonly !== "Y", full = -1;
      var tb = cell.classList.contains("lt-c") ? cell.closest(".lt") : null, more = tb && tb.querySelector("td.lt-c") !== cell; up(cell, root, function (p) { if (!more) p.v++; if (!ed) return; if (full < 0) { row = X.rowOf(cell); full = blank(X.val(c, row)) ? 0 : 1; } p.d++; p.n += full; });
    });
    /* records of one group fold alike, by the longest of them */
    P.forEach(function (p) { if (p.rec) { var q = p.sc.__fv = Math.max(p.sc.__fv || 0, p.v); p.q = q; } });
    P = P.filter(function (p) { p.on = will(X.cfg, p.c, p.rec ? p.sc.__fv : p.v, p.sub) || st.seen[p.key]; if (!p.on) return false; st.seen[p.key] = 1; by[p.key] = p; if (!G.has(p.sc)) G.set(p.sc, []); G.get(p.sc).push(p); return true; });
    if (!P.length) return { P: [] };
    (X.problems ? X.problems() : []).forEach(function (q) { var cell = cells[q.n + "|" + (q.row || "")]; if (cell) up(cell, root, function (p) { if (q.left) p.left++; else p.fix++; }); });
    G.forEach(function (L, sc) {
      var known = L.some(function (p) { return st.o[p.key] !== undefined; }), i;
      if (X.ro || X.still) { if (!known) L.forEach(function (p) { st.o[p.key] = 1; }); }
      else if (!known) { i = L.findIndex(function (p) { return p.left || p.fix; }); if (i < 0) i = L.findIndex(function (p) { return p.n < p.d && !p.rec; }); if (i < 0) i = 0; L.forEach(function (p, j) { st.o[p.key] = j === i ? 1 : 0; }); }
      /* a part that gets long while somebody fills it in stays open. A record that wasn't there before is folded, but for the one that was just added */
      else L.forEach(function (p) { if (st.o[p.key] === undefined) st.o[p.key] = p.rec ? 0 : 1; });
      if (st.fresh && L[0].rec && X.nameOf(L[0].c, L[0].ci) === st.fresh) { var f = L[L.length - 1]; st.fresh = ""; set(f, 1, L, X); st.go = f.key; }
      if (st.fix) L.forEach(function (p) { if (p.left || p.fix) st.o[p.key] = 1; });
      head(L, sc, X);
    });
    st.fix = 0; P.forEach(function (p) { dress(p, X); show(p, X); }); var F = { P: P, by: by, G: G, X: X, root: root };
    G.forEach(function (L) { all(L, X); });
    if (st.at && by[st.at]) { try { by[st.at].b.focus({ preventScroll: true }); } catch (e) { } } st.at = "";
    if (st.go) { var y = by[st.go]; st.go = ""; if (y) setTimeout(function () { if (!y.b.isConnected) return; into(y.b); try { y.b.focus({ preventScroll: true }); } catch (e) { } }, 0); }
    return F;
  }
  /* it comes into view under the bar when it isn't */
  function into(b) { var r = b.getBoundingClientRect(), h = window.innerHeight; if ((r.top < 64 || r.top > h * 0.6) && b.scrollIntoView) { b.style.scrollMarginTop = "72px"; b.scrollIntoView({ block: "start" }); } }
  function set(p, v, L, X) { X.st.o[p.key] = v; if (v && !(X.cfg && X.cfg.one === 0)) L.forEach(function (q) { if (q !== p) X.st.o[q.key] = 0; }); }
  /* the head of each part becomes a button. What was in it goes along, a Remove link stays beside it */
  function dress(p, X) {
    var h = p.hd, b = document.createElement("button"), n = document.createElement("span"), L; if (!h) { h = p.hd = document.createElement("div"); h.className = "hd"; h.textContent = X.tr("Part"); p.box.insertBefore(h, p.box.firstChild); }
    b.type = "button"; b.className = "fd-t"; b.setAttribute("data-fd", p.key); n.className = "fd-n"; L = [].filter.call(h.childNodes, function (x) { return !(x.nodeType === 1 && (x.tagName === "BUTTON" || x.classList.contains("fd-k"))); }); L.forEach(function (x) { n.appendChild(x); });
    b.innerHTML = TRI; b.appendChild(n); if (p.rec) { h.classList.add("fd-r"); var t = sum(X.fields(p.c, p.ci), p.row.r, X.show); if (t) { var v = document.createElement("span"); v.className = "fd-v"; v.textContent = t; n.appendChild(v); } }
    p.s = document.createElement("span"); p.s.className = "fd-s"; b.appendChild(p.s); p.b = b; h.insertBefore(b, h.firstChild); if (!p.rec) { h.setAttribute("role", "heading"); h.setAttribute("aria-level", p.c.cmd === "heading" && level(p.c) === 2 || p.c.cmd === "sectionStart" ? "3" : "2"); }
    p.body.forEach(function (e) { if (!e.id) e.id = "fd" + (++seq); }); b.setAttribute("aria-controls", p.body.map(function (e) { return e.id; }).join(" "));
  }
  function show(p, X) {
    var o = !!X.st.o[p.key], t = X.tr, s = "", k = "", f = function (w, n, d) { return t(w).replace("{n}", n).replace("{d}", d); }; p.b.setAttribute("aria-expanded", o ? "true" : "false"); if (p.rec) p.hd.classList.toggle("fd-c", !o);
    if (!X.still && !X.ro) {
      if (p.rec && X.unused(p.row)) { s = esc(t("Not started")); }
      else if (p.fix) { s = WARN + "<span>" + esc(p.fix === 1 ? t("1 to fix") : f("{n} to fix", p.fix)) + "</span>"; k = "bad"; }
      else if (p.left) { s = (X.need ? WARN : "") + "<span>" + esc(p.left === 1 ? t("1 required left") : f("{n} required left", p.left)) + "</span>"; k = X.need ? "bad" : ""; }
      else if (p.body.some(loud)) { s = WARN + "<span>" + esc(t("Needs a look")) + "</span>"; k = "look"; }
      else if (p.d && (p.n === p.d || p.n && need(p, X))) { s = OK + '<span class="fd-k" style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)">' + esc(t("Done")) + "</span>"; k = "ok"; }
      else if (p.n) s = esc(f("{n} of {d}", p.n, p.d));
    }
    p.s.className = "fd-s" + (k ? " " + k : ""); p.s.innerHTML = s; p.s.hidden = !s;
    p.body.forEach(function (e) { e.classList.toggle("fd-h", (e.__fd || []).some(function (q) { return q.b && !X.st.o[q.key]; })); });
  }
  /* a part with required fields is done when none of them is left */
  function need(p, X) { return p.body.some(function (b) { return [].some.call(b.querySelectorAll(".cell[data-ci]"), q) || b.matches(".cell[data-ci]") && q(b); }); function q(e) { var c = X.cmds[+e.getAttribute("data-ci")]; return !!c && c.cmd === "field" && c.required === "Y"; } }
  var LOUD = "[role=alert],.ta-vl:not(.ok):not(.info),.ta-rcl";
  function loud(e) { return e.matches(LOUD) || !!e.querySelector(LOUD); }
  /* Open all, where there are several */
  function head(L, sc, X) { if (L.length < 2 || X.still) return; var d = document.createElement("div"), p = L[0]; d.className = "fd-all"; d.innerHTML = '<button type="button" class="ta-link" data-fdall="' + esc(p.key) + '"></button>'; if (p.rec) { var r = p.hd.parentNode, t = r.parentNode.firstElementChild; if (t !== r && t.classList.contains("dgh")) { t.classList.add("fd-w"); t.appendChild(d.firstChild); L.all = t.lastChild; return; } r.parentNode.insertBefore(d, r); } else p.cell.parentNode.insertBefore(d, p.cell); L.all = d.firstChild; }
  function all(L, X) { if (L.all) L.all.textContent = X.tr(L.some(function (p) { return !X.st.o[p.key]; }) ? "Open all" : "Close all"); }
  function again(F) { F.P.forEach(function (p) { show(p, F.X); }); F.G.forEach(function (L) { all(L, F.X); }); }
  /* what was tapped stays where it is, also when something above it folds */
  function hold(b, root, fn) { var y = b.getBoundingClientRect().top, d; fn(); d = b.getBoundingClientRect().top - y; if (Math.abs(d) < 1) return; var s = b.parentNode; for (; s && s.nodeType === 1; s = s.parentNode) { var o = s === document.documentElement || s === document.body ? "" : getComputedStyle(s).overflowY; if (/auto|scroll/.test(o) && s.scrollHeight > s.clientHeight) { s.scrollTop += d; break; } } d = b.getBoundingClientRect().top - y; if (Math.abs(d) >= 1 && window.scrollBy && !/jsdom/i.test(navigator.userAgent)) window.scrollBy(0, d); }
  function click(F, e) {
    var b = e.target.closest && e.target.closest("[data-fd],[data-fdall]"), p, L, k; if (!b || !F || !F.by) return false; k = b.getAttribute("data-fd"); p = F.by[k || b.getAttribute("data-fdall")]; if (!p) return !!b; L = F.G.get(p.sc);
    hold(b, F.root, function () { if (k) set(p, F.X.st.o[k] ? 0 : 1, L, F.X); else { var v = L.some(function (q) { return !F.X.st.o[q.key]; }) ? 1 : 0; L.forEach(function (q) { F.X.st.o[q.key] = v; }); } again(F); }); return true;
  }
  /* something on the page is looked for: whatever holds it opens */
  function reveal(F, el) { var n = 0; if (!F || !F.by || !el) return false; up(el, F.root, function (p) { if (p.b && !F.X.st.o[p.key]) { set(p, 1, F.G.get(p.sc), F.X); n = 1; } }); if (n) again(F); return !!n; }

  /* ----- a running app ----- */
  function attach(I, K) {
    [["es", ES], ["fr", FR]].forEach(function (x) { Object.keys(x[1]).forEach(function (k) { if (K.words[x[0]] && !K.words[x[0]][k]) K.words[x[0]][k] = x[1][k]; }); });
    var F = null, st = { o: {}, seen: {} }, ids = new WeakMap(), n = 0, id = function (r) { if (!ids.has(r)) ids.set(r, ++n); return ids.get(r); }, mine = {}, cmds = I.A.form.cmds;
    function row(w) { return w ? { an: w.an, i: w.i, r: w.r, id: id(w.r) } : null; }
    function fields(c, ci) { var k = mine[ci], g; if (!k) { g = I.groups[name(c, ci)]; k = mine[ci] = []; (function walk(L) { L.forEach(function (x) { if (x.c.cmd === "field") k.push(x.c); if (x.c.cmd !== "dataGroupStart") walk(x.kids); }); })(g ? g.kids : []); } return k; }
    function name(c, ci) { return c.arrayname || c.groupPath || "Group" + ci; }
    var showV = function (c, r) { return K.show(c, r); }; showV.label = function (c) { return K.plain(c.text || c.groupPath, I.lang); };
    I.fd = {
      placed: function () {
        F = null; if (I.view !== "form" || !I.rec) return; if (cmds !== I.A.form.cmds) { cmds = I.A.form.cmds; mine = {}; }
        F = place(I.el.querySelector(".ta-body"), { cmds: cmds, cfg: I.A.cfg.fold, st: st, id: I.rec.id, tr: function (s) { return K.tr(I, s); }, ro: !!I.ro, need: !!I.showReq, fields: fields, show: showV, nameOf: name, rowOf: function (cell) { return row(K.rowFor(I, cell)); },
          rowAt: function (c, ci, i) { var an = name(c, ci), r = (I.rec.data[an] || [])[i]; return r ? row({ an: an, i: i, r: r }) : null; }, val: function (c, w) { return w ? w.r[c.groupPath] : I.rec.data[c.groupPath]; }, unused: function (w) { return K.unused(I, w.an, w.r); },
          problems: function () { return I.ro ? [] : K.problems(I).map(function (p) { var w = null, k = p.row || "", j; if (k) { j = k.lastIndexOf("|"); w = (I.rec.data[k.slice(0, j)] || [])[+k.slice(j + 1)]; } return { n: p.n, row: k, left: !!p.c && blank(w ? w[p.c.groupPath] : I.rec.data[p.c.groupPath]) }; }); } });
      },
      at: function () { var a = document.activeElement; st.at = a && I.el.contains(a) && a.getAttribute("data-fd") || ""; },
      click: function (e) { return click(F, e); }, show: function (el) { return reveal(F, el); }, fresh: function (an) { st.fresh = an; }, fix: function () { st.fix = 1; }, st: st, now: function () { return F; }
    };
  }
  return { attach: attach, place: place, click: click, reveal: reveal, plan: plan, can: can, will: will, any: any, level: level, sum: sum, css: CSS, N: N, es: ES, fr: FR };
})();
