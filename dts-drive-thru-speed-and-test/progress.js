/* ---------- How complete a page is (only in apps that show it) ----------
   One count for every place: the page headers, the main menu, the whole app, Hand Off and the Huddle Board all use scan() and tally(), in the app
   and in the builder's preview. A field counts when a person can fill it in and it is in the app right now. Hidden, calculated and read-only fields,
   record numbers, what a timer fills in, and rows nobody used don't count, the same as when Submit looks for what is missing. No and 0 are answers.
   One exception: a page with nothing else to fill in counts an unused list of rows as one empty row, so it starts at 0% and isn't left without a mark.
   cfg.prog = {k: the look, n: "all" | "req", menu, head, total: "" | "top" | "end" | "both", tap, warn, flow, skip: {field: 1}, bad: {field: [values]}, cf: {field: [band numbers]}}
   A page may differ: _pr on its pageStart is "off" or {k, n}. How it all works: gen/progress/README.md */
var TABPROG = (function () {
  "use strict";
  var W = typeof window !== "undefined" ? window : globalThis;
  var WORDS = {
    es: { "%n of %d": "%n de %d", "%n of %d filled in": "%n de %d campos llenos", "%n of %d required fields filled in": "%n de %d campos obligatorios llenos", "Everything is filled in": "Todo est\u00e1 lleno", "Every required field is filled in": "Todos los campos obligatorios est\u00e1n llenos", "Required fields done, optional ones left": "Obligatorios listos, faltan opcionales", "An answer needs a look": "Una respuesta necesita revisi\u00f3n", "Go to the next empty field": "Ir al siguiente campo vac\u00edo", "Go to that answer": "Ir a esa respuesta", "Whole app": "Toda la app", "Whole app, required fields": "Toda la app, campos obligatorios", "Filled in so far": "Llenado hasta ahora", "filled in": "lleno" },
    fr: { "%n of %d": "%n sur %d", "%n of %d filled in": "%n champs remplis sur %d", "%n of %d required fields filled in": "%n champs obligatoires remplis sur %d", "Everything is filled in": "Tout est rempli", "Every required field is filled in": "Tous les champs obligatoires sont remplis", "Required fields done, optional ones left": "Obligatoires remplis, il reste des champs facultatifs", "An answer needs a look": "Une r\u00e9ponse est \u00e0 v\u00e9rifier", "Go to the next empty field": "Aller au prochain champ vide", "Go to that answer": "Aller \u00e0 cette r\u00e9ponse", "Whole app": "Appli enti\u00e8re", "Whole app, required fields": "Appli enti\u00e8re, champs obligatoires", "Filled in so far": "Rempli jusqu'ici", "filled in": "rempli" }
  };
  var LOOKS = ["check", "two", "pct", "count", "bar", "ring"];
  /* what an app's own script writes when a result is no good: "Fail", "Out of range (4 to 8)", "Over the limit of 5" */
  var FAIL = /^(fail(s|ed|ure)?|out of (range|spec|specification|limits?|tolerance)|(over|under|above|below) the (limit|minimum|maximum)|reject(ed)?|not ok|unsafe|no-?go|unacceptable|too (long|short|high|low|hot|cold|many|few))(?![a-z])/i;

  /* ---------- the count ---------- */
  function blank(v, multi) {
    if (v === undefined || v === null) return true;
    if (typeof v === "string") return v.length < 400 && (multi ? /^[\s,]*$/.test(v) : v.trim() === "");
    if (Array.isArray(v)) return !v.some(function (x) { return !blank(x); });
    return typeof v === "object" && Object.prototype.toString.call(v) === "[object Object]" && !Object.keys(v).length;
  }
  /* can a person fill this in at all? */
  function counts(c, cfg) { return c.cmd === "field" && !!c.groupPath && !c._ih && c.readonly !== "Y" && !c._tmr && !(c._tm && c._tm.k === "rep") && !(cfg && cfg.skip && cfg.skip[c.groupPath]); }
  /* everything in the app right now, in the app's order. E tells how to look at it: branch(node, row), rows(node), skip(c, row), val(c, row), bad(c, v, row) */
  function scan(root, E, cfg) {
    var out = [], seen = {}, bare = [];
    (function walk(kids, path, row, cond) {
      kids.forEach(function (n) {
        var c = n.c, k, v;
        if (c.cmd === "else" || c.cmd === "elseif") return;
        if (c.cmd === "if") { var b = E.branch(n, row); if (b) walk(b.kids, path, row, true); return; }
        if (c.cmd === "dataGroupStart") { if (!c._hide) { var R = E.rows(n); if (!R.length && !c._ro) bare.push({ n: n, path: path, at: out.length }); R.forEach(function (r) { walk(n.kids, path, r, cond); }); } return; }
        if (c.cmd === "pageStart") { walk(n.kids, path.concat(n.ci), row, cond); return; }
        if (c.cmd === "setError" && cond) { out.push({ c: c, ci: n.ci, k: "!" + n.ci + (row ? "|" + row.an + "|" + row.i : ""), path: path, row: row, bad: true }); return; }
        if (c.cmd === "field" && c.groupPath && !c._ih) {
          k = (row ? row.an + "|" + row.i + "|" : "") + c.groupPath; v = E.val(c, row); var on = counts(c, cfg) && !E.skip(c, row);
          var x = { c: c, ci: n.ci, k: k, path: path, row: row, on: on, done: on && !blank(v, c.settings && c.settings.multi), req: c.required === "Y", bad: !blank(v) && !!E.bad(c, v, row) };
          if (seen[k]) x.twin = seen[k]; else seen[k] = x; if (on || x.bad) out.push(x);
        }
        if (n.kids.length) walk(n.kids, path, row, cond);
      });
    })(root.kids, [], null, false);
    /* from the last one back, so that the places in the list stay right */
    bare.filter(function (b) { var p = b.path.length ? b.path[b.path.length - 1] : null; return !out.some(function (x) { return x.on && inPage(x, p); }); }).reverse().forEach(function (b) { out.splice.apply(out, [b.at, 0].concat(firstRow(b, E, cfg))); });
    return out;
  }
  /* what the first row of an unused list would ask for. g: the list. A tap goes to the list itself, where the button for a new row is */
  function firstRow(b, E, cfg) {
    var c0 = b.n.c, an = c0.arrayname || c0.groupPath || ("Group" + b.n.ci), L = [], take = function (kids, ifs) { kids.forEach(function (n) { var c = n.c; if (c.cmd === "else" || c.cmd === "elseif") return; if (c.cmd === "if") { if (ifs) take(n.kids, ifs); return; } if (c.cmd === "field" && counts(c, cfg) && !E.skip(c, null)) L.push({ c: c, ci: b.n.ci, k: an + "|first|" + c.groupPath, path: b.path, row: null, g: an, on: true, done: false, req: c.required === "Y", bad: false }); take(n.kids, ifs); }); };
    take(b.n.kids, false); if (!L.length) take(b.n.kids, true); return L;
  }
  /* which part of an if stands right now, by the app's own tests */
  function branch(it, n) {
    var br = [{ c: n.c, kids: [] }], i; n.kids.forEach(function (k) { if (k.c.cmd === "else" || k.c.cmd === "elseif") br.push({ c: k.c, kids: [] }); else br[br.length - 1].kids.push(k); });
    for (i = 0; i < br.length; i++) { if (br[i].c.cmd === "else") return br[i]; try { if (it.expr(br[i].c.test, {})) return br[i]; } catch (e) { } } return null;
  }
  function inPage(x, p) { return p === null || p === undefined || x.path.indexOf(p) >= 0; }
  /* one page (its own fields and the pages inside it), or with p null the whole app. A field that stands in two places counts once */
  function tally(L, p) {
    var t = { n: 0, d: 0, rn: 0, rd: 0, bad: 0 }, had = {};
    L.forEach(function (x) { if (!inPage(x, p) || had[x.k]) return; had[x.k] = 1; if (x.bad) t.bad++; if (!x.on) return; t.d++; if (x.done) t.n++; if (x.req) { t.rd++; if (x.done) t.rn++; } });
    return t;
  }
  function pct(n, d) { return !d ? 0 : n >= d ? 100 : n > 0 ? Math.max(1, Math.floor(n * 100 / d)) : 0; }
  /* fields still open in a page, or answers that need a look when none is */
  function left(L, p, what) { var had = {}, a = L.filter(function (x) { if (!inPage(x, p) || !x.on || x.done || had[x.k] || what === "req" && !x.req) return false; had[x.k] = 1; return true; }); return a.length ? a : L.filter(function (x) { return x.bad && inPage(x, p); }); }

  /* ---------- the looks ---------- */
  var SV = '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">', TICK = "M7 12.4l3.3 3.3L17.2 9";
  /* these three keep their own colors in every theme (data-kx): each reads on white and on black */
  var KX = SV.replace(">", ' data-kx="1">');
  var ART = {
    done: KX + '<circle cx="12" cy="12" r="11" fill="#1B7F3B"/><path d="' + TICK + '" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    half: KX + '<circle cx="12" cy="12" r="10" fill="#fff" stroke="#5B6470" stroke-width="2" stroke-dasharray="3.4 2.4"/><path d="' + TICK + '" fill="none" stroke="#5B6470" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    warn: KX + '<path d="M12 2.2L23 21.4H1z" fill="#F7B500" stroke="#6B4300" stroke-width="1.6" stroke-linejoin="round"/><path d="M12 9v6" stroke="#2B1B00" stroke-width="2.6" stroke-linecap="round"/><circle cx="12" cy="18.2" r="1.5" fill="#2B1B00"/></svg>'
  };
  function ringArt(q) { var c = 2 * Math.PI * 9; return SV + '<circle cx="12" cy="12" r="9" fill="#fff" stroke="#C3CAD3" stroke-width="5"/>' + (q > 0 ? '<circle cx="12" cy="12" r="9" fill="none" stroke="var(--ta-ml,#0B3A63)" stroke-width="5" stroke-dasharray="' + (c * q / 100).toFixed(1) + " " + c.toFixed(1) + '" transform="rotate(-90 12 12)"/>' : "") + "</svg>"; }
  function barArt(q) { return '<i class="ta-prb"><u style="width:' + q + '%"></u></i>'; }
  function att(s) { return String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function fill(s, n, d) { return s.replace("%n", n).replace("%d", d); }
  /* what a mark says, in words. o: {k, n, warn, say} */
  function said(t, o) {
    var req = o.n === "req" && o.k !== "two", n = req ? t.rn : t.n, d = req ? t.rd : t.d, s = o.say;
    var a = d && n >= d ? s(req ? "Every required field is filled in" : "Everything is filled in") : o.k === "two" && t.rd && t.rn >= t.rd ? s("Required fields done, optional ones left") : fill(s(req ? "%n of %d required fields filled in" : "%n of %d filled in"), n, d);
    return a + (o.warn && t.bad ? ". " + s("An answer needs a look") : "");
  }
  /* what is inside a mark, "" when there is nothing to show, and how wide it is */
  function inner(t, o) {
    var req = o.n === "req" && o.k !== "two", n = req ? t.rn : t.n, d = req ? t.rd : t.d, q = pct(n, d), all = d > 0 && n >= d, bad = o.warn && t.bad > 0, x = "", w = 26; if (!d) return bad ? { h: ART.warn, w: 26, bare: 1 } : null;
    if (o.k === "check" || o.k === "two") { x = all ? bad ? ART.warn : ART.done : o.k === "two" && t.rd && t.rn >= t.rd ? bad ? ART.warn : ART.half : ""; return x ? { h: x, w: 26, bare: 1 } : null; }
    var end = bad ? ART.warn : all ? ART.done : "";
    if (o.k === "ring") return end && (all || bad) ? all ? { h: end, w: 26, bare: 1 } : { h: ringArt(q) + end, w: 60 } : { h: ringArt(q), w: 26, bare: 1 };
    if (o.k === "bar") { x = barArt(q); w = 70; }
    else { x = "<b>" + (o.k === "count" ? fill(o.say("%n of %d"), n, d) : q + "%") + "</b>"; w = o.k === "count" ? 22 + 8 * fill(o.say("%n of %d"), n, d).length : 54; }
    return { h: x + end, w: w + (end ? 22 : 0) };
  }
  function tag(t, o, p) {
    var m = inner(t, o); if (!m) return null; var s = said(t, o), go = o.tap && !(o.n === "req" && o.k !== "two" ? t.rn >= t.rd : t.n >= t.d) ? o.say("Go to the next empty field") : o.tap && o.warn && t.bad ? o.say("Go to that answer") : "";
    if (m.bare) m.bare = m.h === ART.warn ? " bare amb" : " bare"; m.h = go ? '<button type="button" class="ta-pr' + (m.bare || "") + '" data-a="prgo" data-p="' + (p === null ? "" : p) + '" title="' + att(s + ". " + go) + '" aria-label="' + att(s + ". " + go) + '">' + m.h + "</button>" : '<span class="ta-pr' + (m.bare || "") + '" role="img" title="' + att(s) + '" aria-label="' + att(s) + '">' + m.h + "</span>";
    return m;
  }
  /* the whole app in one line */
  function line(t, o) {
    var req = o.n === "req" && o.k !== "two", n = req ? t.rn : t.n, d = req ? t.rd : t.d, q = pct(n, d), all = n >= d, bad = o.warn && t.bad > 0; if (!d) return "";
    var s = said(t, o), go = o.tap && (!all || bad) ? o.say(all ? "Go to that answer" : "Go to the next empty field") : "", l = o.say(req ? "Whole app, required fields" : "Whole app"), h = '<span class="l">' + att(l) + "</span>" + barArt(q) + "<b>" + (o.k === "count" ? fill(o.say("%n of %d"), n, d) : q + "%") + "</b>" + (bad ? ART.warn : all ? ART.done : "");
    return go ? '<button type="button" class="ta-prt" data-a="prgo" data-p="" aria-label="' + att(l + ": " + s + ". " + go) + '" title="' + att(go) + '">' + h + "</button>" : '<div class="ta-prt" role="img" aria-label="' + att(l + ": " + s) + '">' + h + "</div>";
  }
  function confOf(cfg, c) { var o = c && c._pr; if (o === "off") return null; var k = o && LOOKS.indexOf(o.k) >= 0 ? o.k : cfg.k; return !k ? null : { k: k, n: o && /^(all|req)$/.test(o.n || "") ? o.n : cfg.n }; }

  /* ---------- putting the marks on the screen ----------
     Only the marks change, never the page around them, so a box someone types in keeps its cursor.
     V: {el, cmds, page: the open page or null, paged: the app has pages, bar, slim, body, acts: what the last line goes in front of, end: it has an end, say, tap} */
  function put(el, h, where, ref) {
    var old = ref; if ((old ? old._pr : "") === h) return old; var a = old && document.activeElement === old; if (!h) { if (old) old.remove(); return null; }
    var d = document.createElement("div"); d.innerHTML = h; var x = d.firstChild; x._pr = h; if (old) old.replaceWith(x); else where(x); if (a && x.focus) x.focus({ preventScroll: true }); return x;
  }
  function kid(el, cls) { return el ? [].filter.call(el.children, function (x) { return x.classList.contains(cls); })[0] || null : null; }
  function draw(V, cfg, L) {
    var of = function (c) { var o = confOf(cfg, c); return o && Object.assign(o, { warn: cfg.warn, tap: V.tap, say: V.say }); }, one = function (p, c) { var o = of(c); return o && tag(tally(L, p), o, p); }, self = { warn: cfg.warn, tap: V.tap, say: V.say, k: cfg.k, n: cfg.n };
    if (cfg.menu !== 0) [].forEach.call(V.el.querySelectorAll(".cell.tile[data-go]"), function (e) {
      var p = +e.getAttribute("data-go"), m = one(p, V.cmds[p]); put(e, m ? m.h : "", function (x) { e.appendChild(x); }, kid(e, "ta-pr")); e.classList.toggle("ta-prc", !!m); if (m) e.style.setProperty("--prw", m.w + "px"); else e.style.removeProperty("--prw");
    });
    var host = V.bar || V.slim, at = cfg.head === 0 ? null : V.page !== null ? one(V.page, V.cmds[V.page]) : !V.paged && cfg.k ? tag(tally(L, null), self, null) : null;
    if (host) put(host, at ? at.h : "", function (x) { var t = host.querySelector(".t") || host.querySelector(".ta-slimback,#pvBack"); if (t) t.insertAdjacentElement("afterend", x); else host.insertBefore(x, host.firstChild); }, kid(host, "ta-pr"));
    if (!V.body || V.page !== null) return; var t0 = cfg.total || "", all = t0 ? line(tally(L, null), self) : "", T = [].filter.call(V.body.children, function (x) { return x.classList.contains("ta-prt"); });
    put(V.body, /top|both/.test(t0) && !(host && at) ? all : "", function (x) { V.body.insertBefore(x, kid(V.body, "g")); }, T.filter(function (x) { return !x._end; })[0] || null);
    var end = put(V.body, /end|both/.test(t0) && V.end ? all : "", function (x) { V.body.insertBefore(x, V.acts || null); }, T.filter(function (x) { return x._end; })[0] || null); if (end) end._end = 1;
  }

  /* ---------- in the finished app ---------- */
  function attach(I, T) {
    var cfg = I.A.cfg.prog, X = { cfg: cfg, L: [], last: "", hit: null }; I.pr = X;
    ["es", "fr"].forEach(function (l) { Object.keys(WORDS[l]).forEach(function (k) { T.words[l][k] = WORDS[l][k]; }); });
    var say = function (s) { return T.tr(I, s); };
    /* how the count looks at this record. over: the box someone is typing in, before it is saved */
    function env(it, G) {
      var o = X.over, swap = function (row, fn) { if (!row) return fn(); var RG = Object.assign({}, G); Object.keys(row.r).forEach(function (k) { RG[k] = row.r[k]; }); it.G = RG; try { return fn(); } finally { it.G = G; } };
      return {
        branch: function (n, row) { return swap(row, function () { return branch(it, n); }); },
        rows: function (n) { var an = n.c.arrayname || n.c.groupPath || ("Group" + n.ci), L = I.rec.data[an], out = []; (Array.isArray(L) ? L : []).forEach(function (r, i) { if ((o && o.an === an && o.i === i && !blank(o.v)) || !T.unused(I, an, r) && !(I.tm && I.tm.skip(an, r))) out.push({ an: an, i: i, r: r || {} }); }); return out; },
        skip: function (c) { return !!(I.num && W.TABNUM.has(I, c.groupPath)) || !!(I.acHide && I.acHide[c.groupPath]); },
        val: function (c, row) { if (o && o.f === c.groupPath && o.an === (row ? row.an : "") && o.i === (row ? row.i : -1)) return o.v; return row ? row.r[c.groupPath] : I.rec.data[c.groupPath]; },
        bad: function (c, v, row) { var f = c.groupPath, b = cfg.bad && cfg.bad[f], w = cfg.cf && cfg.cf[f], s = I.tm && I.tm.f[f];
          if (b && String(v).split(c.settings && c.settings.multi ? "," : "\u0001").some(function (x) { return b.indexOf(x) >= 0; })) return true;
          if (w) { var h = T.band(c, v); if (h && w.indexOf(h.i) >= 0) return true; }
          if (s && s.t === "sw" && s.k && /^Too /.test(String((row ? row.r : I.rec.data)[s.k.range] || ""))) return true;
          return c.readonly === "Y" && !c._lk && (!c.type || c.type === "text") && typeof v === "string" && FAIL.test(v); }
      };
    }
    function look(it, G) { if (it) X.it = it; else { G = T.ctx(I, null); if (!X.it) X.it = T.interp(I, G, {}); it = X.it; it.G = G; it.t0 = Date.now(); it.steps = 0; } X.L = scan(I.root, env(it, G), cfg); }
    function show() {
      var q = function (s) { return I.el.querySelector(s); }, b = q(".ta-body"), n = I.stack.length, acts = b && kid(b, "ta-acts");
      draw({ el: I.el, cmds: I.A.form.cmds, page: n ? I.stack[n - 1] : null, paged: X.paged, bar: q(".ta-bar"), slim: q(".ta-slim"), body: b, acts: acts, end: !!acts, say: say, tap: cfg.tap && !I.ro }, cfg, X.L);
    }
    /* called each time a page was drawn */
    X.placed = function (it, G) { if (I.view !== "form" || !I.rec) return; X.over = null; X.paged = I.A.form.cmds.some(function (c) { return c && c.cmd === "pageStart"; }); try { look(it, G); show(); } catch (e) { if (W.console) W.console.error(e); } if (X.hit) point(); };
    /* while someone types: the marks follow as soon as a box goes from empty to filled, or back */
    function live(e) {
      if (I.view !== "form" || !I.rec || I.ro || !I.edit || !(I.edit.el === e.target || I.edit.el.contains(e.target))) return; var cell = e.target.closest && e.target.closest(".cell[data-ci]"), c = cell && I.A.form.cmds[+cell.dataset.ci]; if (!c || c.cmd !== "field") return;
      var row = T.rowFor(I, cell), v = I.edit.el.matches(".ta-choices") ? I.edit.el.querySelector("input:checked") ? "x" : "" : e.target.type === "checkbox" ? undefined : e.target.value; if (v === undefined) return;
      var was = X.over; X.over = { f: c.groupPath, an: row ? row.an : "", i: row ? row.i : -1, v: v }; if (was && was.f === c.groupPath && blank(was.v) === blank(v) && !(cfg.cf && cfg.cf[c.groupPath])) return; look(); show();
    }
    I.el.addEventListener("input", live); I.el.addEventListener("change", live);

    /* ---------- a tap goes to the next empty field ---------- */
    function cellAt(x) { return [].filter.call(I.el.querySelectorAll('.cell[data-ci="' + x.ci + '"]'), function (e) { return (e.getAttribute("data-row") || "") === (x.row ? x.row.an + "|" + x.row.i : ""); })[0] || null; }
    function point() { var h = X.hit; if (!h || Date.now() > h.till || I.stack.join() !== h.at) { X.hit = null; return; } var e = cellAt(h.x); if (!e) return; e.classList.add("ta-prhit"); if (!e.hasAttribute("tabindex")) e.setAttribute("tabindex", "-1"); if (!I.edit && e.focus) e.focus({ preventScroll: true }); return e; }
    X.go = function (p) {
      if (I.ro || !I.rec) return; p = p === "" || p === undefined || p === null ? null : +p; X.over = null; look(); var o = p === null ? { k: cfg.k, n: cfg.n } : confOf(cfg, I.A.form.cmds[p]) || { k: cfg.k, n: cfg.n }, what = o.k === "two" ? "all" : o.n, L = left(X.L, p, what), at = X.L.map(function (x) { return x.k; }).indexOf(X.last);
      if (!L.length) { if (p !== null && I.stack[I.stack.length - 1] !== p) { var any = X.L.filter(function (x) { return inPage(x, p); })[0]; I.stack = any ? any.path.slice(0, any.path.indexOf(p) + 1) : I.stack.concat(p); T.paint(I); } return; }
      var x = L.filter(function (y) { return X.L.indexOf(y) > at; })[0] || L[0]; X.last = x.k; var moved = I.stack.join() !== x.path.join(); I.stack = x.path.slice(); if (I.lt) I.lt.go({ n: x.ci, row: x.row ? x.row.an + "|" + x.row.i : "" }); X.hit = { x: x, till: Date.now() + 2600, at: x.path.join() }; T.paint(I);
      var e = point(); if (e) { if (I.fd) I.fd.show(e); if (e.scrollIntoView) e.scrollIntoView({ block: "center", behavior: moved ? "auto" : "smooth" }); setTimeout(function () { var h = X.hit; if (h && Date.now() > h.till) { X.hit = null; [].forEach.call(I.el.querySelectorAll(".ta-prhit"), function (y) { y.classList.remove("ta-prhit"); }); } }, 2700); } else if (moved) { var b = I.el.querySelector(".ta-body"); if (b) b.scrollTop = 0; if (W.scrollTo && !I.opts.test) W.scrollTo(0, 0); }
    };

    /* ---------- Hand Off: how much is done, field by field over the whole app. The database keeps its own count of what this step can't see ---------- */
    X.map = function () {
      if (!cfg.flow || !I.flow || !I.rec) return null; var tree = T.tree((I.flow.full || I.A.form).cmds || []), G = T.ctx(I, null), it = T.interp(I, G, {}), out = {}, had = {}, req = cfg.n === "req" && cfg.k !== "two"; X.over = null;
      (function walk(kids, g) { kids.forEach(function (n) { var c = n.c, a = c.cmd === "dataGroupStart" ? g || c.arrayname || c.groupPath || ("Group" + n.ci) : g; if (counts(c, cfg) && (!req || c.required === "Y")) out[a || c.groupPath] = [0, 0]; walk(n.kids, a); }); })(tree.kids, "");
      scan(tree, env(it, G), cfg).forEach(function (x) { if (!x.on || had[x.k] || req && !x.req) return; had[x.k] = 1; var k = x.g || (x.row ? x.row.an : x.c.groupPath), m = out[k] || (out[k] = [0, 0]); m[1]++; if (x.done) m[0]++; }); return out;
    };
    return X;
  }
  return { scan: scan, tally: tally, branch: branch, pct: pct, blank: blank, counts: counts, left: left, inner: inner, tag: tag, line: line, said: said, draw: draw, conf: confOf, attach: attach, LOOKS: LOOKS, WORDS: WORDS, FAIL: FAIL, ART: ART };
})();
