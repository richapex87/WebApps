/* ---------- How complete a page is (only in apps that show it) ----------
   One count for every place: the page headers, the main menu, the whole app, Hand Off and the Huddle Board all use scan() and tally(), in the app
   and in the builder's preview. A field counts when a person can fill it in and it is in the app right now. Hidden, calculated and read-only fields,
   record numbers, what a timer fills in, and rows nobody used don't count, the same as when Submit looks for what is missing. No and 0 are answers.
   One exception: a page with nothing else to fill in counts an unused list of rows as one empty row, so it starts at 0% and isn't left without a mark.
   cfg.prog = {k: the look, n: "all" | "req", menu, head, total: "" | "top" | "end" | "both", tap, warn, flow, skip: {field: 1}, bad: {field: [values]}, cf: {field: [band numbers]}}
   bar: {...} when somebody changed the bar for the whole app, drawn by rt_progbar.js (TABPBAR). alone: 1 when only the bar shows, with no mark on a page.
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
    none: KX + '<circle cx="12" cy="12" r="10" fill="#fff" stroke="#5B6470" stroke-width="2"/></svg>',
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
    if (o.k === "check" || o.k === "two") { if (!all && !(o.k === "two" && t.rd && t.rn >= t.rd)) return bad ? { h: ART.none + ART.warn, w: 60 } : { h: ART.none, w: 26, bare: 1 }; /* an empty circle from 0% on, so nobody looks for a mark that isn't there yet (Rich, Jan 1, 2027) */ x = bad ? ART.warn : all ? ART.done : ART.half; return { h: x, w: 26, bare: 1 }; }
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
    if (cfg.bar) return TABPBAR.place(V, cfg, L);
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
      var V = { el: I.el, cmds: I.A.form.cmds, page: n ? I.stack[n - 1] : null, paged: X.paged, bar: q(".ta-bar"), slim: q(".ta-slim"), body: b, acts: acts, end: !!acts, say: say, tap: cfg.tap && !I.ro }, R = draw(cfg.bar ? X.more(V) : V, cfg, X.L); if (cfg.bar && R) X.put(R);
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
      if (I.ro || !I.rec) return; p = p === "" || p === undefined || p === null ? null : +p; X.over = null; look(); var o = p === null ? { k: cfg.k, n: cfg.n } : confOf(cfg, I.A.form.cmds[p]) || { k: cfg.k, n: cfg.n }, what = o.k === "two" ? "all" : o.n, L = p === null && cfg.bar ? TABPBAR.next(X.L, cfg) : left(X.L, p, what), at = X.L.map(function (x) { return x.k; }).indexOf(X.last);
      if (!L.length) { if (p !== null && I.stack[I.stack.length - 1] !== p) { var any = X.L.filter(function (x) { return inPage(x, p); })[0]; I.stack = any ? any.path.slice(0, any.path.indexOf(p) + 1) : I.stack.concat(p); T.paint(I); } return; }
      var x = L.filter(function (y) { return X.L.indexOf(y) > at; })[0] || L[0]; X.last = x.k; var moved = I.stack.join() !== x.path.join(); I.stack = x.path.slice(); if (I.lt) I.lt.go({ n: x.ci, row: x.row ? x.row.an + "|" + x.row.i : "" }); X.hit = { x: x, till: Date.now() + 2600, at: x.path.join() }; T.paint(I);
      var e = point(); if (e) { if (I.fd) I.fd.show(e); if (e.scrollIntoView) e.scrollIntoView({ block: "center", behavior: moved ? "auto" : "smooth" }); setTimeout(function () { var h = X.hit; if (h && Date.now() > h.till) { X.hit = null; [].forEach.call(I.el.querySelectorAll(".ta-prhit"), function (y) { y.classList.remove("ta-prhit"); }); } }, 2700); } else if (moved) { var b = I.el.querySelector(".ta-body"); if (b) b.scrollTop = 0; if (W.scrollTo && !I.opts.test) W.scrollTo(0, 0); }
    };

    X.look = look; if (cfg.bar) TABPBAR.attach(I, T, X);

    /* ---------- Hand Off: how much is done, field by field over the whole app. The database keeps its own count of what this step can't see ---------- */
    X.map = function () {
      if (!cfg.flow || !I.flow || !I.rec) return null; var tree = T.tree((I.flow.full || I.A.form).cmds || []), G = T.ctx(I, null), it = T.interp(I, G, {}), out = {}, had = {}, req = cfg.n === "req" && cfg.k !== "two"; X.over = null;
      (function walk(kids, g) { kids.forEach(function (n) { var c = n.c, a = c.cmd === "dataGroupStart" ? g || c.arrayname || c.groupPath || ("Group" + n.ci) : g; if (counts(c, cfg) && (!req || c.required === "Y")) out[a || c.groupPath] = [0, 0]; walk(n.kids, a); }); })(tree.kids, "");
      scan(tree, env(it, G), cfg).forEach(function (x) { if (!x.on || had[x.k] || req && !x.req) return; had[x.k] = 1; var k = x.g || (x.row ? x.row.an : x.c.groupPath), m = out[k] || (out[k] = [0, 0]); m[1]++; if (x.done) m[0]++; }); return out;
    };
    return X;
  }
  return { scan: scan, tally: tally, branch: branch, pct: pct, blank: blank, counts: counts, left: left, inner: inner, tag: tag, line: line, said: said, draw: draw, put: put, kid: kid, att: att, conf: confOf, attach: attach, LOOKS: LOOKS, WORDS: WORDS, FAIL: FAIL, ART: ART };
})();

/* ---------- The bar for the whole app: its label, its look, its place, Submit beside it (Rich, Jan 1, 2027) ----------
   cfg.prog.bar is there only when somebody changed the bar; without it the plain line of rt_prog.js is drawn, as in apps from before.
   bar = {t: one of LABELS, "-" for none or "own", text: the person's own words, s: a style, v: pct | count | left | none, z: s | l, r: "sq", f: 0 no frame,
          c: "prog" or a color, n: all | req | pages, w: stack | side (together with Submit), lock: 1 Submit waits}
   cfg.prog.total says where: top | end | both | page (every page) | fixed (bottom of the screen).
   The count is TABPROG's. What Submit waits for is never more than what a person can fill in: no hidden, calculated or read-only field, and no list that nobody started.
   How it all works: gen/progress/bar/README.md */
var TABPBAR = (function () {
  "use strict";
  var W = typeof window !== "undefined" ? window : globalThis, P = TABPROG, RED = "#B3261E", AMB = "#B45F06", GRN = "#1B7F3B";
  var STYLES = ["bar", "under", "ring", "seg", "steps", "words"];
  var LABELS = { "": "Whole app", prog: "Progress", your: "Your progress", done: "Completed", far: "Filled in so far", req: "Required fields", ready: "Ready to send?" };
  var WORDS = {
    es: { "Whole app": "Toda la app", "Progress": "Progreso", "Your progress": "Su progreso", "Completed": "Completado", "Filled in so far": "Llenado hasta ahora", "Required fields": "Campos obligatorios", "Ready to send?": "\u00bfListo para enviar?", "%n of %d pages": "%n de %d p\u00e1ginas", "%n of %d fields": "%n de %d campos", "%n left": "Faltan %n", "1 left": "Falta 1", "%n of %d pages finished": "%n de %d p\u00e1ginas terminadas", "Every page is finished": "Todas las p\u00e1ginas est\u00e1n terminadas", "%n left before you can submit": "Faltan %n antes de enviar", "1 left before you can submit": "Falta 1 antes de enviar", "Everything needed is filled in. You can submit now.": "Todo lo necesario est\u00e1 lleno. Ya puede enviar.", "Done": "Listo" },
    fr: { "Whole app": "Appli enti\u00e8re", "Progress": "Progression", "Your progress": "Votre progression", "Completed": "Termin\u00e9", "Filled in so far": "Rempli jusqu'ici", "Required fields": "Champs obligatoires", "Ready to send?": "Pr\u00eat \u00e0 envoyer ?", "%n of %d pages": "%n pages sur %d", "%n of %d fields": "%n champs sur %d", "%n left": "Encore %n", "1 left": "Encore 1", "%n of %d pages finished": "%n pages termin\u00e9es sur %d", "Every page is finished": "Toutes les pages sont termin\u00e9es", "%n left before you can submit": "Encore %n avant de pouvoir envoyer", "1 left before you can submit": "Encore 1 avant de pouvoir envoyer", "Everything needed is filled in. You can submit now.": "Tout le n\u00e9cessaire est rempli. Vous pouvez envoyer.", "Done": "Termin\u00e9" }
  };

  /* ---------- the count ---------- */
  function modeOf(cfg) { var b = cfg.bar || {}; return /^(all|req|pages)$/.test(b.n || "") ? b.n : cfg.n === "req" && cfg.k !== "two" ? "req" : "all"; }
  function info(L, cfg, nameOf) {
    var b = cfg.bar || {}, mode = modeOf(cfg), M = b.lock ? L.filter(function (x) { return !x.g; }) : L, t = P.tally(M, null), seen = {}, pg = [], R = { bad: t.bad };
    M.forEach(function (x) { var p = x.path[0]; if (p === undefined || !x.on || seen[p]) return; seen[p] = 1; var y = P.tally(M, p); pg.push({ ci: p, t: nameOf ? nameOf(p) : "", n: y.n, d: y.d, rn: y.rn, rd: y.rd }); });
    if (mode === "pages" && !pg.length) mode = t.rd ? "req" : "all";
    /* a page where nothing is required is left out, unless no page asks for anything */
    var some = pg.some(function (x) { return x.rd; }); if (mode !== "all" && some) pg = pg.filter(function (x) { return x.rd; });
    pg.forEach(function (x) { var r = mode !== "all" && some; x.a = r ? x.rn : x.n; x.b = r ? x.rd : x.d; x.done = x.b > 0 && x.a >= x.b; });
    R.mode = mode; R.pages = pg; R.left = mode === "all" ? t.d - t.n : t.rd - t.rn; R.n = mode === "pages" ? pg.filter(function (x) { return x.done; }).length : mode === "req" ? t.rn : t.n; R.d = mode === "pages" ? pg.length : mode === "req" ? t.rd : t.d;
    R.q = P.pct(R.n, R.d); R.all = R.d > 0 && R.n >= R.d && !(mode === "pages" && R.left > 0); if (R.q === 100 && !R.all) R.q = 99; return R;
  }

  /* ---------- how it looks ---------- */
  function many(say, s, n) { return n === 1 ? say("1" + s.slice(2)) : say(s).replace("%n", n); }
  function two(say, s, n, d) { return say(s).replace("%n", n).replace("%d", d); }
  function label(cfg, o) { var b = cfg.bar || {}; if (b.t === "-") return ""; if (b.t === "own") return String(o.own ? o.own(b.text || "") : b.text || "").trim(); return o.say(LABELS[b.t] || LABELS[""]); }
  function value(R, cfg, o) {
    var b = cfg.bar || {}, v = b.v || (b.s === "words" ? "count" : R.mode === "pages" || cfg.k === "count" ? "count" : "pct"); if (v === "none") return b.s === "words" ? value(R, { bar: { s: "words" } }, o) : "";
    if (v === "pct") return R.q + "%"; if (v === "left") return R.all ? o.say("Done") : many(o.say, "%n left", Math.max(1, R.left)); return two(o.say, R.mode === "pages" && R.d > 1 ? "%n of %d pages" : b.s === "words" ? "%n of %d fields" : "%n of %d", R.n, R.d);
  }
  function said(R, cfg, o) { var s = R.mode === "pages" ? R.all ? o.say("Every page is finished") : two(o.say, "%n of %d pages finished", R.n, R.d) : R.all ? o.say(R.mode === "req" ? "Every required field is filled in" : "Everything is filled in") : two(o.say, R.mode === "req" ? "%n of %d required fields filled in" : "%n of %d filled in", R.n, R.d); return s + (o.warn && R.bad ? ". " + o.say("An answer needs a look") : ""); }
  /* the color of what is filled: nothing for the theme's own (the style sheet has it), otherwise a color that reads on the white it lies on. The number, the length and the check mark say the same */
  function hue(b, q) { return b.c === "prog" ? q >= 100 ? GRN : q >= 50 ? AMB : RED : /^#[0-9a-f]{6}$/i.test(b.c || "") ? b.c : ""; }
  function track(cls, q, h) { return "<i class=\"" + cls + "\"" + (h ? ' data-kx="1" style="background:#fff;border-color:#6B7480"' : "") + '><u style="width:' + q + "%" + (h ? ";background:" + h : "") + '"></u></i>'; }
  function ring(q, h, z) { var c = 2 * Math.PI * 9; return '<svg class="ta-pbr" viewBox="0 0 24 24" width="' + z + '" height="' + z + '" style="width:' + z + "px;height:" + z + 'px" aria-hidden="true" focusable="false"' + (h ? ' data-kx="1"' : "") + '><circle cx="12" cy="12" r="9" fill="#fff" stroke="#C3CAD3" stroke-width="5"/>' + (h ? '<circle cx="12" cy="12" r="11.6" fill="none" stroke="#6B7480" stroke-width=".7"/>' : "") + (q > 0 ? '<circle cx="12" cy="12" r="9" fill="none" stroke="' + (h || "var(--ta-ml,#0B3A63)") + '" stroke-width="5" stroke-dasharray="' + (c * q / 100).toFixed(1) + " " + c.toFixed(1) + '" transform="rotate(-90 12 12)"/>' : "") + "</svg>"; }
  function html(R, cfg, o) {
    if (!R.d) return ""; var b = cfg.bar || {}, E = P.att, s = STYLES.indexOf(b.s) >= 0 ? b.s : "bar", bad = o.warn && R.bad > 0, l = label(cfg, o), v = value(R, cfg, o), h = hue(b, R.q), ic = bad ? P.ART.warn : R.all ? P.ART.done : "", go = o.tap && (!R.all || bad) ? o.say(R.all ? "Go to that answer" : "Go to the next empty field") : "", x;
    if ((s === "seg" || s === "steps") && (R.pages.length < 2 || R.pages.length > 40)) s = "under"; if (o.side && s === "bar") s = "under";
    var L = l ? '<span class="l">' + E(l) + "</span>" : "", V = (v ? "<b>" + E(v) + "</b>" : "") + ic, row = L || V ? '<span class="ta-pbh">' + L + (V ? '<span class="ta-pbv">' + V + "</span>" : "") + "</span>" : "";
    if (s === "bar") x = L + track("ta-prb", R.q, h) + V;
    else if (s === "under") x = row + track("ta-prb", R.q, h);
    else if (s === "ring") x = ring(R.q, h, b.z === "s" ? 30 : b.z === "l" ? 56 : 42) + '<span class="ta-pbx">' + L + (V ? '<span class="ta-pbv">' + V + "</span>" : "") + "</span>";
    else if (s === "words") x = L + '<span class="ta-pbv">' + (b.c === "prog" ? '<svg viewBox="0 0 24 24" width="14" height="14" style="width:14px;height:14px" aria-hidden="true" data-kx="1"><circle cx="12" cy="12" r="10" fill="' + h + '" stroke="#fff" stroke-width="2"/></svg>' : "") + V + "</span>";
    else if (s === "seg") x = row + '<span class="ta-pbs' + (R.pages.length > 14 ? " many" : "") + '">' + R.pages.map(function (p) { var q = P.pct(p.a, p.b); return track("ta-prb", q, hue(b, p.done ? 100 : q ? 50 : 0)); }).join("") + "</span>";
    else x = row + '<span class="ta-pbp">' + R.pages.map(function (p, i) { var q = P.pct(p.a, p.b), t = (p.t || String(i + 1)) + ": " + two(o.say, "%n of %d filled in", p.a, p.b), k = p.done ? P.ART.done : ring(q, hue(b, q ? 50 : 0), 32) + "<em>" + (i + 1) + "</em>", a = ' class="ta-pbn' + (p.done ? " ok" : "") + '" title="' + E(t) + '" aria-label="' + E(t) + '"'; return o.tap ? '<button type="button" data-a="prgo" data-p="' + p.ci + '"' + a + ">" + k + "</button>" : '<span role="img"' + a + ">" + k + "</span>"; }).join("") + "</span>";
    var c = "ta-prt ta-pb ta-pb-" + s + (b.z === "s" || b.z === "l" ? " z" + b.z : "") + (b.r === "sq" ? " sq" : "") + (b.f === 0 ? " nf" : ""), w = E((l ? l + ": " : "") + said(R, cfg, o));
    return s === "steps" ? '<div class="' + c + '" role="group" aria-label="' + w + '">' + x + "</div>" : go ? '<button type="button" class="' + c + '" data-a="prgo" data-p="" aria-label="' + w + ". " + E(go) + '" title="' + E(go) + '">' + x + "</button>" : '<div class="' + c + '" role="img" aria-label="' + w + '">' + x + "</div>";
  }

  /* ---------- putting it on the screen ----------
     V is what draw() in rt_prog.js gets, and: own (the person's words in the right language), name (a page's name), sub (what Submit says), live (somebody can fill it in), miss (would Submit itself stop?), ghost (the studio's preview has no Submit of the app's own) */
  var LOCK = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7.500a4 4 0 0 1 8 0V11"/></svg>';
  function subBtn(V) { var d = document.createElement("div"); d.innerHTML = '<button type="button" class="ta-pri" data-a="submit">' + P.att(V.sub ? V.sub() : V.say("Submit")) + "</button>"; return d.firstChild; }
  function waits(R, cfg, V) { return !!(cfg.bar && cfg.bar.lock && R.left > 0 && V.live !== false && (R.mode === "all" || !V.miss || V.miss())); }
  function put(box, h, at, was) { return P.put(null, h, at, was && was.parentNode === box ? was : null); }
  function place(V, cfg, L) {
    var b = cfg.bar || {}, R = info(L, cfg, V.name), t0 = cfg.total || "", o = { say: V.say, tap: V.tap, warn: cfg.warn, own: V.own }, menu = V.page === null, all = t0 ? html(R, cfg, o) : "", K = V.el._pb || (V.el._pb = {}), B = V.body, w = b.w === "stack" || b.w === "side" ? b.w : "", hold = waits(R, cfg, V), e, sub;
    if (!B) return R; var beside = all && w === "side" ? html(R, cfg, Object.assign({ side: 1 }, o)) : all;
    K.top = put(B, (menu ? /^(top|both|page)$/ : /^page$/).test(t0) ? all : "", function (x) { B.insertBefore(x, P.kid(B, "g") || B.firstChild); }, K.top);
    /* above Submit at the end of the main menu, or in one box with it */
    var end = menu && /^(end|both)$/.test(t0) && V.end ? all : "", box = P.kid(B, "ta-pbbox");
    if (end && w) {
      if (!box) { box = document.createElement("div"); box.className = "ta-acts ta-pbbox " + w + (b.f === 0 ? " nf" : "") + (V.acts && V.acts.classList.contains("ta-acth") ? " ta-acth" : ""); sub = V.acts ? V.acts.querySelector('[data-a="submit"]') : V.ghost ? subBtn(V) : null; if (sub) { box.appendChild(sub); B.insertBefore(box, V.acts || null); if (V.acts && !V.acts.children.length) V.acts.style.display = "none"; } else box = null; }
      if (box) { K.end = put(box, beside, function (x) { box.insertBefore(x, box.firstChild); }, K.end); end = ""; }
    }
    if (!box) K.end = put(B, end, function (x) { B.insertBefore(x, V.acts || null); }, K.end);
    /* on a page with a Submit of its own. Several of them: one bar above the first */
    var own = [].filter.call(V.el.querySelectorAll(".cell[data-ci]"), function (c) { var q = V.cmds[+c.getAttribute("data-ci")]; return q && q.cmd === "changeStatus"; });
    if (own.length && w && !menu && /^(end|both)$/.test(t0) && V.live !== false && all) {
      e = own[0]; sub = e.parentNode.classList.contains("ta-pbown") ? e.parentNode : null;
      if (!sub) { sub = document.createElement("div"); sub.className = "ta-pbown " + (own.length > 1 ? "stack" : w) + (b.f === 0 ? " nf" : ""); e.parentNode.insertBefore(sub, e); if (own.length === 1) sub.appendChild(e); }
      K.own = put(sub, own.length > 1 ? all : beside, function (x) { sub.insertBefore(x, sub.firstChild); }, K.own);
    }
    /* at the bottom of the screen on every page */
    var fix = P.kid(V.el, "ta-pbfix"); if (t0 === "fixed" && all && V.live !== false) {
      if (!fix) { fix = document.createElement("div"); fix.className = "ta-pbfix" + (w ? " ta-acts " + w : ""); if (w) fix.appendChild(subBtn(V)); V.el.appendChild(fix); } K.fix = put(fix, w ? beside : all, function (x) { fix.insertBefore(x, fix.firstChild); }, K.fix);
      if (w && V.acts) { sub = V.acts.querySelector('[data-a="submit"]'); if (sub) { sub.style.display = "none"; if (V.acts.children.length < 2) V.acts.style.display = "none"; } }
    } else if (fix) fix.remove();
    /* Submit says what is left until it's all there */
    [].forEach.call(V.el.querySelectorAll('[data-a="submit"]'), function (x) { locked(x, hold ? R.left : 0, V); });
    own.forEach(function (c) { var n = [].filter.call(c.children, function (y) { return y.classList.contains("ta-pblc"); })[0], h = hold ? LOCK + "<span>" + P.att(many(V.say, "%n left", R.left)) + "</span>" : ""; c.classList.toggle("ta-pbwait", !!hold); if (hold) c.setAttribute("aria-disabled", "true"); else c.removeAttribute("aria-disabled"); if (!hold) { if (n) n.remove(); return; } if (!n) { n = document.createElement("span"); n.className = "ta-pblc"; c.appendChild(n); } if (n._h !== h) { n._h = h; n.innerHTML = h; } });
    return R;
  }
  function locked(x, n, V) {
    var s = x.querySelector(".ta-pbl"); x.classList.toggle("ta-pbwait", n > 0); if (!n) { if (s) s.remove(); if (x._al !== undefined) { if (x._al === null) x.removeAttribute("aria-label"); else x.setAttribute("aria-label", x._al); x.removeAttribute("aria-disabled"); delete x._al; } return; }
    var t = many(V.say, "%n left", n); if (x._al === undefined) { x._al = x.getAttribute("aria-label"); x._w = x._al || x.textContent; } x.setAttribute("aria-disabled", "true"); x.setAttribute("aria-label", x._w + ". " + many(V.say, "%n left before you can submit", n)); if (!s) { s = document.createElement("span"); s.className = "ta-pbl"; x.appendChild(s); } if (s._h !== t) { s._h = t; s.innerHTML = LOCK + "<span>" + P.att(t) + "</span>"; }
  }

  /* ---------- in the finished app. X is TABPROG's part of it ---------- */
  function attach(I, T, X) {
    var cfg = X.cfg, b = cfg.bar || {}, tell, was = 0, DE = document.documentElement;
    ["es", "fr"].forEach(function (l) { Object.keys(WORDS[l]).forEach(function (k) { if (T.words[l][k] === undefined) T.words[l][k] = WORDS[l][k]; }); }); var say = function (s) { return T.tr(I, s); };
    X.more = function (V) { V.own = function (t) { return T.plain ? T.plain(t, I.lang) : t; }; V.name = function (ci) { return T.plain ? T.plain(I.A.form.cmds[ci].text || "", I.lang) : ""; }; V.live = !I.ro; V.miss = function () { return !T.problems || T.problems(I).length > 0; }; V.sub = function () { var r = I.flow && I.flow.rule && I.flow.rule(); return r ? I.flow.words(r) : say("Submit"); }; return V; };
    X.put = function (R) {
      var f = P.kid(I.el, "ta-pbfix"); DE.classList.toggle("pb-hasb", !!f); if (f) DE.style.setProperty("--pbb", (f.offsetHeight || 0) + "px"); else DE.style.removeProperty("--pbb"); if (!b.lock) return;
      if (!tell || !tell.isConnected) { tell = document.createElement("div"); tell.className = "ta-pbsay"; tell.setAttribute("role", "status"); document.body.appendChild(tell); } if (was && !R.left) tell.textContent = say("Everything needed is filled in. You can submit now."); else if (R.left) tell.textContent = ""; was = R.left;
    };
    /* Submit was pressed: does it have to wait? Then the next thing to fill in opens */
    X.held = function () { if (!b.lock || I.ro || !I.rec || !cfg.total) return false; X.over = null; X.look(); var R = info(X.L, cfg); if (!waits(R, cfg, X.more({}))) return false; if (T.toast) T.toast(I, many(say, "%n left before you can submit", R.left)); X.last = ""; X.go(""); return true; };
    /* a box that opens under the bar at the bottom moves above it */
    if (cfg.total === "fixed") I.el.addEventListener("focusin", function (e) { var t = e.target; setTimeout(function () { var f = P.kid(I.el, "ta-pbfix"), r, q; if (!f || f.contains(t) || !t.isConnected || !t.getBoundingClientRect) return; r = t.getBoundingClientRect(); q = f.getBoundingClientRect(); if (q.height && r.bottom > q.top - 8 && r.top < q.bottom && W.scrollBy) W.scrollBy(0, Math.min(r.bottom - q.top + 12, Math.max(0, r.top - 80))); }, 60); });
  }
  /* what a tap goes to: a required field first, then the others when they count too */
  function next(L, cfg) { var M = cfg.bar && cfg.bar.lock ? L.filter(function (x) { return !x.g; }) : L, r = P.left(M, null, "req").filter(function (x) { return x.on && !x.done; }); return r.length ? r : P.left(M, null, modeOf(cfg) === "all" ? "all" : "req"); }
  return { STYLES: STYLES, LABELS: LABELS, WORDS: WORDS, mode: modeOf, info: info, html: html, place: place, waits: waits, attach: attach, next: next, label: label, value: value, hue: hue, many: many };
})();
