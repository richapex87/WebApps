/* ---------- Rules: if, else if, else over a record's answers ----------
   One evaluator for the builder, the web app, the dashboard and the service helper. flow.sql holds the same one for the database (fl_test), and tests compare the two.
   A condition is null (always), {all:[...]}, {any:[...]} or one line:
     {f: field, op, v, v2, vs: [...], t: "text|num|date|multi|media", g: group, q: "any|all|none"}   an answer; g and q look at the rows of a repeating group
     {f: group, t: "rows", op: "gt|lt|is", v}   how many rows
     {k: "page", how: "req|all|any", fs: [[field, group]...], not: 1}   a page is filled in
     {k: "is", v: true|false}   already known
   x.today is the day as YYYY-MM-DD. */
var TABRULE = (function () {
  "use strict";
  function str(v) { return v === undefined || v === null || typeof v === "object" ? "" : String(v).replace(/^\s+|\s+$/g, ""); }
  function num(v) { var s = str(v).replace(/[,$%\s]/g, ""); return /^-?(\d+(\.\d*)?|\.\d+)$/.test(s) ? parseFloat(s) : null; }
  function dayNo(y, m, d) { if (m < 1 || m > 12 || d < 1 || d > 31 || y < 1000) return null; var t = new Date(Date.UTC(y, m - 1, d)); return t.getUTCMonth() === m - 1 ? Math.round(t.getTime() / 864e5) : null; }
  function day(v) { var s = str(v), m = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(s); if (m) return dayNo(+m[1], +m[2], +m[3]); m = /^(\d{1,2})\/(\d{1,2})\/(\d{4}|\d{2})($|\D)/.exec(s); return m ? dayNo(+m[3] < 100 ? 2000 + +m[3] : +m[3], +m[1], +m[2]) : null; }
  function has(v) { return Array.isArray(v) ? v.length > 0 : str(v) !== ""; }
  /* one answer against one line */
  function one(c, v, d, today) {
    var s = str(v).toLowerCase(), op = c.op, w = str(c.f2 ? d[c.f2] : c.v).toLowerCase(), a, b, L;
    if (op === "filled") return has(v); if (op === "blank") return !has(v);
    if (c.t === "num") {
      a = num(v); b = num(w); if (op === "not") return a === null || b === null ? s !== w : a !== b; if (op === "between") { L = num(c.v2); return a !== null && b !== null && L !== null && a >= Math.min(b, L) && a <= Math.max(b, L); }
      if (a === null || b === null) return false; return op === "is" ? a === b : op === "gt" ? a > b : op === "ge" ? a >= b : op === "lt" ? a < b : op === "le" ? a <= b : false;
    }
    if (c.t === "date") {
      a = day(v); if (a === null) return op === "not"; var t = day(today), n = num(w); if (op === "today") return a === t; if (op === "past") return a < t; if (op === "future") return a > t; if (op === "ago") return n !== null && t - a > n; if (op === "within") return n !== null && a >= t && a - t <= n;
      b = day(w); if (b === null) return false; return op === "is" ? a === b : op === "not" ? a !== b : op === "lt" ? a < b : op === "gt" ? a > b : false;
    }
    if (c.t === "multi") {
      L = s === "" ? [] : s.split(",").map(str); var W = (c.vs || [c.v]).map(function (x) { return str(x).toLowerCase(); }), hit = W.filter(function (x) { return L.indexOf(x) >= 0; }).length;
      return op === "has" || op === "is" || op === "in" ? hit > 0 : op === "hasall" ? hit === W.length : op === "nothas" || op === "not" || op === "notin" ? hit === 0 : false;
    }
    if (op === "in" || op === "notin") { L = (c.vs || []).map(function (x) { return str(x).toLowerCase(); }).indexOf(s) >= 0; return op === "in" ? L : !L; }
    if (op === "gt" || op === "lt" || op === "ge" || op === "le") { a = num(v); b = num(w); return a !== null && b !== null && (op === "gt" ? a > b : op === "ge" ? a >= b : op === "lt" ? a < b : a <= b); }
    return op === "is" ? s === w : op === "not" ? s !== w : op === "has" ? w !== "" && s.indexOf(w) >= 0 : op === "nothas" ? w === "" || s.indexOf(w) < 0 : op === "begins" ? w !== "" && s.indexOf(w) === 0 : false;
  }
  function rows(d, g) { return Array.isArray(d[g]) ? d[g].filter(function (r) { return r && typeof r === "object" && !Array.isArray(r); }) : []; }
  function test(c, d, x) {
    d = d || {}; if (!c) return true; var today = (x && x.today) || iso();
    if (Array.isArray(c.all)) return c.all.every(function (k) { return test(k, d, x); }); if (Array.isArray(c.any)) return !c.any.length || c.any.some(function (k) { return test(k, d, x); });
    if (c.k === "is") return c.v === true;
    if (c.k === "page") {
      var got = function (p) { return p[1] ? rows(d, p[1]).length > 0 && rows(d, p[1]).every(function (r) { return has(r[p[0]]); }) : has(d[p[0]]); }, any = function (p) { return p[1] ? rows(d, p[1]).some(function (r) { return has(r[p[0]]); }) : has(d[p[0]]); }, F = c.fs || [];
      var r = c.how === "any" ? F.some(any) : F.length > 0 && F.every(got); return c.not ? !r : r;
    }
    if (c.t === "rows") { var n = rows(d, c.f).length, w = num(c.v); return w !== null && (c.op === "gt" ? n > w : c.op === "lt" ? n < w : n === w); }
    if (c.g) { var R = rows(d, c.g), hits = R.filter(function (r2) { return one(c, r2[c.f], d, today); }).length; return c.q === "all" ? R.length > 0 && hits === R.length : c.q === "none" ? hits === 0 : hits > 0; }
    return one(c, d[c.f], d, today);
  }
  function iso(t) { var n = t || new Date(), p = function (k) { return (k < 10 ? "0" : "") + k; }; return n.getFullYear() + "-" + p(n.getMonth() + 1) + "-" + p(n.getDate()); }
  /* the first rule that holds: if, else if, else if... Nothing when none does */
  function first(L, d, x) { for (var i = 0; i < (L || []).length; i++) if (test(L[i].when, d, x)) return L[i]; return null; }
  /* {Field} takes that answer, [Word] takes a word of the message's own. Pictures and lists of rows stay out */
  function fill(t, d, w) {
    return String(t || "").replace(/\{([A-Za-z][A-Za-z0-9_]*)\}|\[([A-Z][a-z]+)\]/g, function (m, k, q) { if (q) return w && w[q] !== undefined ? String(w[q]) : m; var v = str((d || {})[k]); return /^data:/.test(v) ? "" : v.replace(/[\u0000-\u001f]+/g, " ").slice(0, 300); });
  }
  /* every field a condition looks at */
  function fields(c, out) { out = out || []; if (!c) return out; (c.all || c.any || []).forEach(function (k) { fields(k, out); }); if (c.k === "page") (c.fs || []).forEach(function (p) { if (out.indexOf(p[0]) < 0) out.push(p[0]); }); else if (c.f && out.indexOf(c.f) < 0) out.push(c.f); if (c.f2 && out.indexOf(c.f2) < 0) out.push(c.f2); return out; }

  /* ---------- in plain words ---------- */
  var OPS = {
    text: [["is", "is"], ["not", "is not"], ["has", "contains"], ["nothas", "doesn't contain"], ["begins", "starts with"], ["filled", "is filled in"], ["blank", "is empty"]],
    choice: [["is", "is"], ["not", "is not"], ["in", "is one of"], ["notin", "is none of"], ["filled", "is answered"], ["blank", "isn't answered"]],
    multi: [["has", "includes"], ["hasall", "includes all of"], ["nothas", "doesn't include"], ["filled", "is answered"], ["blank", "isn't answered"]],
    num: [["is", "is"], ["not", "is not"], ["gt", "is more than"], ["ge", "is at least"], ["lt", "is less than"], ["le", "is at most"], ["between", "is between"], ["filled", "is filled in"], ["blank", "is empty"]],
    date: [["is", "is"], ["lt", "is before"], ["gt", "is after"], ["today", "is today"], ["past", "is in the past"], ["future", "is in the future"], ["ago", "is more than this many days ago"], ["within", "is within the next days"], ["filled", "is filled in"], ["blank", "is empty"]],
    media: [["filled", "is there"], ["blank", "is missing"]],
    rows: [["gt", "has more rows than"], ["lt", "has fewer rows than"], ["is", "has exactly this many rows"]]
  };
  function noValue(op) { return /^(filled|blank|today|past|future)$/.test(op); }
  function kind(c) { return c.t === "text" && (c.vs || c.ch) ? "choice" : OPS[c.t] ? c.t : "text"; }
  /* F(field) answers {l: label, ch: [[value, words]...]} */
  function say(c, F, deep) {
    if (!c) return "always"; var L = c.all || c.any; if (L) { if (!L.length) return "always"; var t = L.map(function (k) { return say(k, F, 1); }).join(c.all ? " and " : " or "); return deep && L.length > 1 ? "(" + t + ")" : t; }
    if (c.k === "is") return c.v ? "yes" : "no";
    if (c.k === "page") return "page " + (c.n || "") + (c.how === "any" ? (c.not ? " hasn't been started" : " has been started") : (c.not ? " isn't finished" : c.how === "all" ? " has every answer" : " has its required answers"));
    var f = F(c.f) || { l: c.f || "(pick a field)" }, w = function (v) { var h = (f.ch || []).filter(function (y) { return String(y[0]) === String(v); })[0]; return h ? h[1] : v === undefined || v === "" ? "(empty)" : v; };
    var o = (OPS[kind(c)].concat(OPS.choice, OPS.text, OPS.num, OPS.date).filter(function (y) { return y[0] === c.op; })[0] || ["", c.op])[1], v = noValue(c.op) ? "" : c.f2 ? (F(c.f2) || { l: c.f2 }).l : c.vs ? c.vs.map(w).join(c.op === "hasall" ? " and " : " or ") : c.op === "between" ? w(c.v) + " and " + w(c.v2) : w(c.v);
    if (c.op === "ago") return f.l + " is more than " + v + " days ago"; if (c.op === "within") return f.l + " is within the next " + v + " days"; if (c.t === "rows" && c.op === "is") return f.l + " has exactly " + v + " rows"; if (c.t === "rows") return f.l + " has " + (c.op === "gt" ? "more" : "fewer") + " than " + v + " rows";
    return (c.g ? (c.q === "all" ? "in every row, " : c.q === "none" ? "in no row, " : "in any row, ") : "") + f.l + " " + o + (v === "" ? "" : " " + v);
  }
  /* the pages of an app: a key each (its plain title), where it starts and ends, and the answers directly on it. "" is what stands outside every page */
  function pages(cm, plain) {
    var out = [{ key: "", name: "", from: -1, to: cm.length, depth: 0, up: -1, f: [], g: [] }], st = [0], seen = {}, dg = [];
    cm.forEach(function (c, i) {
      if (!c) return; if (c.cmd === "pageStart") { var n = plain(c.text || "") || "Page", k = n; while (seen[k]) k = n + " (" + (++seen[n]) + ")"; seen[n] = seen[n] || 1; seen[k] = seen[k] || 1; out.push({ key: k, name: k, from: i, to: cm.length, depth: st.length, up: st[st.length - 1], f: [], g: [] }); st.push(out.length - 1); return; }
      if (c.cmd === "pageEnd") { if (st.length > 1) out[st.pop()].to = i; return; } var P = out[st[st.length - 1]];
      if (c.cmd === "dataGroupStart") { var an = c.arrayname || c.groupPath || ("Group" + i); if (!dg.length) P.g.push(an); dg.push(an); } else if (c.cmd === "dataGroupEnd") dg.pop(); else if (c.cmd === "field" && c.groupPath) P.f.push([c.groupPath, dg[0] || "", c.required === "Y", i]);
    }); return out;
  }
  function names(L, w) { L = (L || []).filter(Boolean); return L.length < 2 ? L[0] || "" : L.length === 2 ? L[0] + " " + w("and") + " " + L[1] : L[0] + " " + w("and") + " " + (L.length - 1) + " " + w("others"); }
  return { test: test, pages: pages, names: names, first: first, fill: fill, say: say, fields: fields, OPS: OPS, noValue: noValue, kind: kind, num: num, day: day, iso: iso, has: has };
})();

/* ---------- A test version on its own: what a live app gets from other services, played on this phone ----------
   Only a testing copy made while the builder is set to Just testing carries this part (APP.cfg.trial). It answers, on this phone, the
   questions a live app asks its helper and its database:
     - an email, text, alert or hand off is kept here and shown as what would have gone out. Nothing is sent
     - Hand Off, Assign and the Huddle Board run by the same rules as the database, with names only
     - AI is asked for real, straight from the phone, with a Claude or Gemini key the tester types here. The key is kept in this
       phone's own storage or in memory only. It is never put in a record, a message, a log or an error
   Everything else on the web is left alone. T.host is an address that doesn't exist, so nothing meant for this part can ever leave. */
var TABTRY = (function (W) {
  "use strict";
  var HOST = "https://phone.test.invalid", T = { host: HOST, on: false, c: null, mem: false, main: null, dash: false }, net = null, keyMem = null, keyBad = "", asking = null, st = null, line = Promise.resolve(), D = W.document;
  function esc(s) { return String(s === undefined || s === null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function cp(o) { return JSON.parse(JSON.stringify(o)); }
  function now() { return new Date().toISOString(); }
  function str(v) { return v === undefined || v === null || typeof v === "object" ? "" : String(v); }
  function rnd(n) { var s = "", a = new Uint8Array(n); W.crypto.getRandomValues(a); for (var i = 0; i < n; i++) s += "ABCDEFGHJKMNPQRSTUVWXYZ23456789"[a[i] % 31]; return s; }

  /* ---------- what this part keeps on the phone ---------- */
  function fresh() { return { v: 1, jobs: [], out: [], notes: [], huddles: [], nid: 1, extra: [] }; }
  function open(name, store) { return new Promise(function (res) { try { if (!W.indexedDB) return res(null); var r = W.indexedDB.open(name, 1); r.onupgradeneeded = function () { if (!r.result.objectStoreNames.contains(store)) r.result.createObjectStore(store, { keyPath: "id" }); }; r.onsuccess = function () { res(r.result); }; r.onerror = r.onblocked = function () { res(null); }; } catch (e) { res(null); } }); }
  function box(mode, name, store, fn) { return open(name, store).then(function (db) { if (!db) return { none: 1 }; return new Promise(function (res) { try { var t = db.transaction(store, mode), q = fn(t.objectStore(store)); t.oncomplete = function () { db.close(); res({ v: q && q.result }); }; t.onerror = t.onabort = function () { db.close(); res({ none: 1 }); }; } catch (e) { try { db.close(); } catch (x) { } res({ none: 1 }); } }); }); }
  var LS = function () { return "tabtry-" + T.c.id; };
  function load() {
    if (T.mem) { st = st || fresh(); return Promise.resolve(st); }
    return box("readonly", LS(), "s", function (s) { return s.get("state"); }).then(function (r) { var v = r.v && r.v.s; if (r.none) { try { v = JSON.parse(W.localStorage.getItem(LS()) || "null"); } catch (e) { v = st; } } st = v && v.v === 1 ? v : r.none && st ? st : fresh(); return st; });
  }
  function save() { if (T.mem) return Promise.resolve(); var s = cp(st); return box("readwrite", LS(), "s", function (b) { return b.put({ id: "state", s: s }); }).then(function (r) { if (r.none) try { W.localStorage.setItem(LS(), JSON.stringify(s)); } catch (e) { } }); }
  /* one thing at a time, always from what is kept now: the app and the test dashboard may both be open */
  function turn(fn) { var p = line.then(load).then(function () { var n = st.out.length, r = fn(); return save().then(function () { if (st.out.length > n) seen(st.out.slice(n)); return r; }); }); line = p.catch(function () { }); return p; }

  /* ---------- messages that would have gone out ---------- */
  function put(m) { m.n = (st.out.length ? st.out[st.out.length - 1].n : 0) + 1; m.at = now(); m.subject = str(m.subject).slice(0, 300); m.body = str(m.body).slice(0, 6000); st.out.push(m); if (st.out.length > 200) st.out.splice(0, st.out.length - 200); }
  function alerts(ev, d, x) {
    var f = T.c.alerts, hit = false, n = 0, nob = 0, box = 0; if (!f) return 0; d = d || {}; var lab = (f.wall || []).map(function (k) { return str(d[k]).slice(0, 60); }).filter(String).slice(0, 4).join(" / ") || (x.id ? "Record " + String(x.id).slice(-4).toUpperCase() : "");
    (x.only ? [x.only] : f.rules.filter(function (r) { return !EARLY.test(r.ev || ""); })).forEach(function (r) {
      if (r.link !== "elif" && r.link !== "else") hit = false; if (!x.only && (hit || (r.ev || "submit") !== "both" && (r.ev || "submit") !== ev)) return; if (!x.only && r.link !== "else" && !TABRULE.test(r.when, d, { today: TABRULE.iso() })) return; hit = true; if (r.off) return;
      var w = { Form: f.title || T.c.name, Record: lab, Sender: x.user || "", What: x.what || "" }, to = []; if (x.words) Object.keys(x.words).forEach(function (k) { w[k] = str(x.words[k]); }); var add = function (k, who) { who = str(who).trim(); if (who && !to.some(function (y) { return y[0] === k && y[1] === who; })) to.push([k, who]); };
      r.to.forEach(function (t) { if (t.names) t.names.forEach(function (p) { if (t.email) add("email", p); if (t.sms) add("sms", p); }); else if (t.field) { if (t.kind === "sms" && r.ok && !okText(r.ok, d)) { box = 1; return; } add(t.kind, d[t.field]); } else add(t.kind, t.fixed); });
      if (!to.length && x.only) { nob = 1; return; } if (!to.length) { put({ kind: "none", name: "nobody", from: r.name || "Alert", subject: TABRULE.fill(r.subj, d, w), body: "This alert came up, but there was nobody to send it to: the field was empty, or no person is picked." }); n++; }
      to.forEach(function (t) { n++; put({ kind: t[0], name: t[1], from: r.name || "Alert", subject: t[0] === "sms" ? "" : TABRULE.fill(r.subj, d, w), body: TABRULE.fill(t[0] === "sms" ? r.sms || r.subj : r.body, d, w) + (r.ack ? "\n\n(A \"Got it\" button goes with this one.)" : "") }); });
    }); return x.only ? { n: n, why: n ? "" : box ? "ok" : "nobody" } : n;
  }
  /* alerts that go out while a record is open, or at a set time, by the same marks as the helper keeps: one for each alert and record */
  var EARLY = /^(field|button|page|time|recall)$/;
  function okText(q, d) { var v = str(d[q.f]).trim().toLowerCase(); return v !== "" && (q.no || []).indexOf(v) < 0; }
  function early(b) {
    var E = st.early = st.early || {}, k = str(b.id) + "|" + str(b.rule), o = E[k], see = function (x) { return x ? { v: x.v, s: x.s, at: x.at, sig: x.sig, due: x.due || 0 } : null; }, R = (T.c.alerts ? T.c.alerts.rules : []).filter(function (r) { return EARLY.test(r.ev || "") && !r.off; }), r = R.filter(function (x) { return x.id === b.rule; })[0], v = Math.max(1, +b.v || 1), free = !o || v > o.v || o.s === "failed" && v >= o.v || o.s === "plan";
    if (b.do === "marks") { var M = {}; R.forEach(function (x) { var y = E[str(b.id) + "|" + x.id]; if (y) M[x.id] = see(y); }); return { ok: true, marks: M, now: Date.now() }; }
    if (b.do === "drop") { if (o && o.s === "plan") E[k] = { v: o.v - 1, s: "off", at: Date.now(), sig: "" }; return { ok: true, mark: o && o.s !== "plan" && o.s !== "off" ? see(o) : null }; } if (!r) return { ok: false, why: "rule" }; if (!free) return { ok: true, again: true, mark: see(o), timer: true };
    var ks = Object.keys(E); if (ks.length > 400) ks.slice(0, 100).forEach(function (q) { if (E[q].s !== "plan") delete E[q]; }); var w = { v: v, s: "plan", at: Date.now(), sig: str(b.sig), id: str(b.id), rule: r.id, data: b.data || {}, user: str(b.user), what: str((b.words || {}).What) }; E[k] = w;
    if (b.do === "plan") { w.due = Date.now() + Math.max(0, Math.round(+b.secs || 0)) * 1000; soon(); return { ok: true, due: w.due, timer: true }; } var a = go(w, r); return { ok: true, sent: a.n, state: w.s, why: a.why, at: w.at };
  }
  function go(w, r) { var a = alerts("early", w.data, { only: r, id: w.id, user: w.user, what: w.what }) || { n: 0, why: "setup" }; w.s = a.n ? "sent" : "failed"; w.at = Date.now(); delete w.data; return a; }
  /* what was planned for a time goes when it comes, as long as the test app is open, or the next time it is */
  var tick = 0; function soon() { if (!tick && !T.dash && T.c.alerts && T.c.alerts.rules.some(function (r) { return r.ev === "time"; })) tick = setInterval(due, 20000); }
  function due() { return load().then(function () { var E = st.early || {}; if (!Object.keys(E).some(function (k) { return E[k].s === "plan" && E[k].due <= Date.now(); })) return; return turn(function () { var L = st.early || {}; Object.keys(L).forEach(function (k) { var w = L[k], r; if (w.s !== "plan" || w.due > Date.now()) return; r = T.c.alerts.rules.filter(function (x) { return x.id === w.rule && !x.off; })[0]; if (r) go(w, r); else w.s = "off"; }); }); }); }
  T.due = due;

  /* ---------- Hand Off, Assign and the Huddle Board: the database's part (flow.sql), over what is kept here ---------- */
  var F = {}, A = {};
  function DEF() { return T.c.flow.def; } function PUB() { return T.c.flow.pub; } function has(v) { return TABRULE.has(v); }
  function people() { return (T.c.flow ? T.c.flow.people : []).concat(st.extra); }
  function per(i) { return people().filter(function (p) { return p.id === i; })[0]; }
  function made(name, role) { name = str(name).trim().slice(0, 80); var p = people().filter(function (x) { return x.name.toLowerCase() === name.toLowerCase(); })[0]; if (p) return p; p = { id: "x" + rnd(8), name: name, roles: role ? [role] : [], made: 1 }; st.extra.push(p); return p; }
  function title(d) { return TABRULE.fill(DEF().title, d, {}).replace(/\s+/g, " ").replace(/^[ \/]+|[ \/]+$/g, "") || DEF().name; }
  function names(L) { return TABRULE.names(L.map(function (p) { return p.name; }), function (x) { return x; }); }
  /* nobody in the list yet is no reason to stop a test: a made-up person takes the work */
  function find(w, d, j) {
    if (!w) return []; if (w.k === "person") { var L = (w.ids || []).map(per).filter(Boolean); return L.length ? L : [made("Alex (made up)")]; }
    if (w.k === "role") { var R = people().filter(function (p) { return p.roles.indexOf(w.id) >= 0; }), rn = (T.c.flow.roles || []).filter(function (r) { return r.id === w.id; })[0]; return R.length ? R : [made((rn ? rn.name : "Sam") + " (made up)", w.id)]; }
    if (w.k === "field") { var v = str(d[w.f]).trim(); return v ? [made(v)] : []; } return j && j.path.length ? [j.path[0].w] : [];
  }
  /* how much is filled in, when the app counts that. A field that a step can't see keeps the count it had */
  function pct(p) { var n = 0, t = 0; Object.keys(p || {}).forEach(function (k) { n += +p[k][0] || 0; t += +p[k][1] || 0; }); return !t ? null : n >= t ? 100 : n > 0 ? Math.max(1, Math.floor(n * 100 / t)) : 0; }
  function prog(j, p, start) { var hide = start ? [] : DEF().steps[j.step].hide || [], was = j.prog || {}, o = Object.assign({}, was); if (p && typeof p === "object") Object.keys(p).forEach(function (k) { if (hide.indexOf(k) < 0 && Array.isArray(p[k])) o[k] = p[k]; }); j.prog = o; }
  function log(j, who, act, note, ch) { j.log.push({ at: now(), who: who, act: act, step: (DEF().steps[j.step] || {}).n || "", note: note || "", ch: ch || {}, pct: pct(j.prog) }); }
  function small(v) { return typeof v === "string" && v.length > 300 ? (/^data:/.test(v) ? "(attached)" : v.slice(0, 300)) : v; }
  function diff(a, b) { var o = {}; Object.keys(b).forEach(function (k) { if (JSON.stringify(a[k]) !== JSON.stringify(b[k]) && (has(a[k]) || has(b[k]))) o[k] = [typeof a[k] === "object" ? "" : small(a[k] === undefined ? "" : a[k]), typeof b[k] === "object" ? "(rows)" : small(b[k])]; }); return o; }
  function mail(j, m, s, from, note) { var W2 = { Link: "(the link: here you tap Open as)", Sender: from, Recipient: s.p.name.split(" ")[0], Form: DEF().name, Record: j.title, Step: DEF().steps[j.step].n, Due: j.due ? new Date(j.due).toLocaleString([], { weekday: "short", month: "short", day: "numeric", hour: "numeric" }) : "", Note: note || "" }; (m.via && m.via.length ? m.via : ["email"]).forEach(function (k) { put({ kind: k, name: s.p.name, from: "Hand Off", subject: k === "sms" ? "" : TABRULE.fill(m.subj, j.data, W2), body: TABRULE.fill(noDue(k === "sms" ? m.sms : m.body, j), j.data, W2).replace(/\n{3,}/g, "\n\n").trim(), code: s.code, job: j.id }); }); }
  /* due by a time of day, as fl_by has it */
  function byDue(s) { var h = s.hm.split(":"), t = new Date(); t.setDate(t.getDate() + (+s.n || 0)); t.setHours(+h[0], +h[1], 0, 0); if (t <= new Date()) t.setDate(t.getDate() + 1); return t.toISOString(); }
  function noDue(t, j) { return j.due ? t : String(t || "").replace(/Due:? \[Due\]\.?( |\n)?/g, ""); }
  function give(j, m, step, L, from, note, due) { j.step = step; j.hop++; j.state = L.length > 1 || m.acc ? "offered" : "open"; j.note = note || ""; j.moved = now(); j.due = due === "none" ? null : due || (m.due && m.due.hm ? byDue(m.due) : m.due ? new Date(Date.now() + m.due.n * { h: 36e5, d: 864e5, w: 6048e5 }[m.due.u || "d"]).toISOString() : null); j.who = { n: names(L), l: L }; j.seats = L.map(function (p) { var c = rnd(32); j.all[c] = { hop: j.hop }; return { code: c, p: p, state: "sent", opened: "" }; }); j.msg = m; j.seats.forEach(function (s) { mail(j, m, s, from, note); }); }
  function look(code) { for (var i = 0; i < st.jobs.length; i++) { var j = st.jobs[i], x = j.all[code]; if (!x) { var q = plParts(j).filter(function (y) { return y.code === code; })[0]; if (q) return j.state === "done" || j.state === "cancelled" ? { why: j.state } : q.state === "done" ? { why: "partdone" } : q.state === "off" ? { why: "partoff" } : { part: q, j: j }; continue; } if (j.state === "cancelled") return { why: "cancelled" }; if (j.state === "done") return { why: "done" }; if (x.hop !== j.hop) return { why: "moved", by: j.who.n, step: DEF().steps[j.step].n, mine: x.did ? 1 : 0 }; var s = j.seats.filter(function (y) { return y.code === code; })[0]; if (!s || s.state === "off") return { why: "taken", by: j.who.n }; return { j: j, s: s, x: x }; } return { why: "unknown" }; }
  function no(x) { return Object.assign({ ok: 0 }, x); }
  /* ---- the plan: moving a job or a part, splitting, and taking the last change back, as fl_plan and fl_part have it ---- */
  function plParts(j) { return j.parts || []; } function plLive(j) { return plParts(j).filter(function (q) { return q.state !== "off"; }); }
  function plRow(j) { return plLive(j).map(function (q) { var d = q.lead ? j.due : q.due, s = q.lead ? (j.state === "done" ? "done" : "open") : q.state; return { id: q.id, lead: !!q.lead, say: q.say, pid: q.lead ? (j.who.l[0] || {}).id || "" : q.p.id, name: q.lead ? j.who.n : q.p.name, hrs: q.hrs, due: d, state: s, ended: q.lead ? j.ended : q.ended || null, note: q.note || "", late: !!d && new Date(d) < new Date() && s === "open" }; }); }
  function plLeft(j) { return plLive(j).filter(function (q) { return !q.lead && q.state === "open"; }).map(function (q) { return q.p.name + (q.say ? ": " + q.say : ""); }); }
  function plTell(j, q) { q.code = rnd(32); q.opened = ""; var due = q.due ? "\nDue: " + new Date(q.due).toLocaleString([], { weekday: "short", month: "short", day: "numeric", hour: "numeric" }) : ""; put({ kind: "email", name: q.p.name, from: "Hand Off", subject: "Your part of " + j.title, body: "Hi " + q.p.name.split(" ")[0] + ",\n\n" + BOSS + " gave you a part of " + j.title + ".\n" + (q.say ? "\nYour part: " + q.say : "") + (q.hrs ? "\nHours: " + q.hrs : "") + due + "\n\nOpen it here, and say there when your part is done:\n(the link: here you tap Open as)", code: q.code, job: j.id }); }
  function plEnd(j, q, who, note) { q.state = "done"; q.ended = now(); q.note = str(note).slice(0, 1000); log(j, who, "partdone", (who !== q.p.name ? q.p.name + ": " : "") + (q.say || "") + (q.note ? (q.say ? ". " : "") + q.note : "")); if (!plLeft(j).length && j.state === "open") j.seats.forEach(function (s) { if (s.state !== "off") put({ kind: "email", name: s.p.name, from: "Hand Off", subject: "The other parts of " + j.title + " are done", body: "Hi " + s.p.name.split(" ")[0] + ",\n\nEvery other part of " + j.title + " is done. You can finish it now, with the link you already have.", code: s.code, job: j.id }); }); return plLeft(j).length; }
  function plKeep(j, fn) { var was = cp({ state: j.state, step: j.step, who: j.who, note: j.note, due: j.due, moved: j.moved, seats: j.seats, parts: j.parts || [], hop: j.hop, all: j.all, msg: j.msg }), r = fn(); if (r && r.ok && !r.same) { j.undo = { at: Date.now(), hop: j.hop, was: was }; r.undo = 600; r.job = row(j); } return r; }
  function plView(j, q) { q.opened = q.opened || now(); var sp = DEF().steps[j.step], d = {}; Object.keys(j.data).forEach(function (k) { if (sp.hide.indexOf(k) < 0) d[k] = j.data[k]; }); return { ok: 1, id: j.id, rev: j.rev, step: j.step, title: j.title, ask: false, me: q.p.name, from: BOSS, due: q.due, note: "", made: j.made, data: d, fresh: false, back: null, flow: { step: Object.assign({ id: j.step }, PUB().steps[j.step], { edit: [], calc: [] }), rules: [] }, log: [], part: { say: q.say, hrs: q.hrs, of: plLive(j).length, lead: j.who.n } }; }
  function view(j, s) { var sp = DEF().steps[j.step], d = {}, b = j.path[j.path.length - 1]; Object.keys(j.data).forEach(function (k) { if (sp.hide.indexOf(k) < 0) d[k] = j.data[k]; }); return { ok: 1, id: j.id, rev: j.rev, step: j.step, title: j.title, ask: j.state === "offered", me: s.p.name, from: b ? b.w.name : j.starter, due: j.due, note: j.note, pct: pct(j.prog), made: j.made, data: d, fresh: !j.log.some(function (l) { return /^(saved|routed|back)$/.test(l.act); }), back: b && DEF().back !== false ? { n: b.w.name, s: DEF().steps[b.s].n } : null, parts: plRow(j).map(function (q) { return { lead: q.lead, n: q.name, say: q.say, hrs: q.hrs, state: q.state }; }), flow: { step: Object.assign({ id: j.step }, PUB().steps[j.step]), rules: PUB().rules.filter(function (r) { return r.from.indexOf(j.step) >= 0; }) }, log: DEF().hist === false ? [] : j.log.filter(function (l) { return !/^(opened|partdue|undone)$/.test(l.act); }).slice().reverse().map(function (l) { var ch = {}; Object.keys(l.ch).forEach(function (k) { if (sp.hide.indexOf(k) < 0) ch[k] = l.ch[k]; }); return Object.assign({}, l, { ch: ch }); }) }; }
  function mine(step, d) { var o = {}, s = DEF().steps[step]; Object.keys(d || {}).forEach(function (k) { if (s.edit.indexOf(k) >= 0 || s.calc.indexOf(k) >= 0) o[k] = d[k]; }); return o; }
  function lacks(step, d) { return DEF().steps[step].req.filter(function (q) { return !has(d[q[0]]); }).map(function (q) { return q[0]; }); }
  function rule(step, d) { return TABRULE.first(DEF().rules.filter(function (r) { return r.from.indexOf(step) >= 0; }), d, { today: TABRULE.iso() }); }
  function isOpen(j) { return j.state === "open" || j.state === "offered"; }
  function late(j) { return !!j.due && new Date(j.due) < new Date() && isOpen(j); }
  function row(j) { return { id: j.id, title: j.title, step: j.step, stepn: DEF().steps[j.step].n, state: j.state, who: { n: j.who.n, l: j.who.l.map(function (p) { return { id: p.id, name: p.name }; }) }, parts: plRow(j), from: j.path.length ? j.path[j.path.length - 1].w.name : j.starter, starter: j.starter, note: j.note, pct: pct(j.prog), due: j.due, late: late(j), made: j.made, moved: j.moved, ended: j.ended, seats: j.seats.map(function (s) { return { name: s.p.name, state: s.state, opened: s.opened }; }), wait: 0, failed: 0 }; }
  function begin(data, starter, step) { var j = { id: rnd(16), data: data, rev: 1, hop: 0, path: [], all: {}, seats: [], log: [], starter: starter, step: step, state: "open", made: now(), moved: now(), who: { n: "", l: [] }, note: "", due: null, ended: null }; j.title = title(data); st.jobs.unshift(j); if (st.jobs.length > 150) st.jobs.length = 150; return j; }
  F.fl_start = function (p) {
    var r = p.rec, s = DEF().first, d = mine(s, r.data), q = rule(s, d), me = { id: "", name: r.user || "You", roles: [] }; if (!q) return no({ why: "norule" }); var m = q.need === false ? [] : lacks(s, d); if (m.length) return no({ why: "need", fields: m }); var L = find(q.who, d); if (!L.length) return no({ why: "nobody" });
    var old = st.jobs.filter(function (x) { return x.id === r.id; })[0]; if (old) return { ok: 1, to: old.who.n, nums: {} };
    var j = begin(d, me.name, s); j.id = r.id; prog(j, r.prog, true); log(j, j.starter, "started", "", diff({}, d)); j.path.push({ s: s, w: me }); give(j, q, q.to, L, j.starter); log(j, j.starter, "routed", j.who.n); alerts("handoff", d, { id: j.id, user: me.name }); return { ok: 1, to: j.who.n, nums: {} };
  };
  F.fl_open = function (p) { var x = look(p.link); if (x.why) return no(x); if (x.part) return plView(x.j, x.part); if (x.s.state === "sent") { x.s.state = "opened"; x.s.opened = now(); log(x.j, x.s.p.name, "opened"); } return view(x.j, x.s); };
  F.fl_take = function (p) { var x = look(p.link); if (x.why || x.part) return no({ why: x.why || "unknown" }); var j = x.j; if (p.yes) { j.state = "open"; j.seats.forEach(function (s) { if (s !== x.s) s.state = "off"; }); x.s.state = "taken"; j.who = { n: x.s.p.name, l: [x.s.p] }; log(j, x.s.p.name, "accepted"); return view(j, x.s); } x.s.state = "off"; log(j, x.s.p.name, "declined", p.note); if (!j.seats.some(function (s) { return s.state !== "off"; })) { j.state = "declined"; j.who = { n: "", l: [] }; } return { ok: 1 }; };
  F.fl_save = function (p) {
    var x = look(p.link); if (x.why) return no(x); if (x.part) return p.do === "part" ? { ok: 1, done: 1, left: plEnd(x.j, x.part, x.part.p.name, p.note) } : no({ why: "bad" }); var j = x.j, was = j.data, d = Object.assign({}, was, mine(j.step, p.data)), me = x.s.p; if (p.rev !== j.rev) return Object.assign(view(j, x.s), { ok: 0, why: "stale" }); prog(j, p.prog);
    if (p.do === "draft") { j.data = d; j.rev++; j.title = title(d); log(j, me.name, "saved", "", diff(was, d)); return { ok: 1, rev: j.rev }; }
    var q = rule(j.step, d); if ((q ? q.id : "") !== (p.rule || "")) { j.data = d; j.rev++; return Object.assign(view(j, x.s), { ok: 0, why: "rule" }); } var m = q && q.need === false ? [] : lacks(j.step, d); if (m.length) return no({ why: "need", fields: m });
    if (q) { var L = find(q.who, d, j); if (!L.length) return no({ why: "nobody" }); j.data = d; j.rev++; j.title = title(d); x.x.did = 1; j.path.push({ s: j.step, w: me }); var ch = diff(was, d); give(j, q, q.to, L, me.name); log(j, me.name, "routed", j.who.n, ch); alerts("handoff", d, { id: j.id, user: me.name }); return { ok: 1, to: j.who.n }; }
    if (plLeft(j).length) return no({ why: "parts", names: plLeft(j) });
    j.data = d; j.rev++; j.title = title(d); log(j, me.name, "finished", "", diff(was, d)); j.state = "done"; j.ended = now(); alerts("submit", d, { id: j.id, user: me.name }); return { ok: 1, done: 1, nums: {} };
  };
  function back(j, who, note, d) { var b = j.path.pop(); if (!b) return no({ why: "noback" }); if (!str(note).trim()) { j.path.push(b); return no({ why: "note" }); } j.data = Object.assign({}, j.data, d || {}); j.rev++; give(j, Object.assign({}, DEF().bmsg, { acc: false }), b.s, [b.w], who, note); log(j, who, "back", note); return { ok: 1, to: b.w.name, job: row(j) }; }
  F.fl_back = function (p) { var x = look(p.link); if (x.why || x.part) return no({ why: x.why || "unknown" }); prog(x.j, p.prog); return back(x.j, x.s.p.name, p.note, mine(x.j.step, p.data)); };
  F.fl_again = function () { return { ok: 1 }; };
  var BOSS = "You (testing)", LIVE = "This one starts when the app is live.";
  A.home = function () { return { ok: 1, by: 1, plan: 1, name: BOSS, role: "manager", on: true, open: st.jobs.filter(isOpen).length, wait: 0, helper: now() }; };
  A.people = function () { return { ok: 1, people: people().map(function (p) { return Object.assign({ active: true, email: "", phone: "", open: st.jobs.filter(function (j) { return isOpen(j) && j.who.l.some(function (x) { return x.id === p.id; }); }).length }, p); }) }; };
  A.board = function (p) { return { ok: 1, more: false, jobs: st.jobs.filter(function (j) { var e = j.state === "done" || j.state === "cancelled"; return (p.what === "all" || (p.what === "done") === e) && (!p.step || j.step === p.step) && (!p.pid || j.who.l.some(function (x) { return x.id === p.pid; }) || plLive(j).some(function (x) { return !x.lead && x.p.id === p.pid; })) && (!p.q || (j.title + j.who.n).toLowerCase().indexOf(p.q.toLowerCase()) >= 0); }).map(row) }; };
  A.job = function (p, j) { return { ok: 1, job: row(j), data: j.data, log: j.log, sent: st.out.filter(function (m) { return m.job === j.id; }).map(function (m) { return { at: m.at, kind: m.kind, name: m.name, to: "not sent, this is a test", state: "sent", err: "" }; }) }; };
  A.give = function (p, j) { var L = p.role ? find({ k: "role", id: p.role }) : (p.ids || []).map(per).filter(Boolean), m = Object.assign({}, j.msg || DEF().disp, { via: p.via, due: null }); if (!L.length) return no({ why: "nobody" }); give(j, m, p.step || j.step, L, BOSS, p.note, p.due || j.due); j.ended = null; log(j, BOSS, "given", j.who.n); return { ok: 1, job: row(j) }; };
  A.back = function (p, j) { return back(j, BOSS, p.note); };
  A.resend = function (p, j) { var n = 0; j.seats.forEach(function (s) { if (s.state !== "off") { n++; mail(j, j.msg, s, BOSS, j.note); } }); log(j, BOSS, "resent", j.who.n); return { ok: 1, n: n }; };
  A.due = function (p, j) { j.due = p.due || null; j.undo = null; log(j, BOSS, "due", p.due ? new Date(p.due).toLocaleString() : "none"); return { ok: 1 }; };
  A.cancel = function (p, j) { j.state = "cancelled"; j.ended = now(); log(j, BOSS, "cancelled", p.note); return { ok: 1 }; };
  /* the same checks as in the database: a page that is behind has to look first, and nothing goes into the past */
  function plOne(j, id) { return plLive(j).filter(function (q) { return !q.lead && String(q.id) === String(id); })[0]; }
  function plSame(a, b) { return (a ? +new Date(a) : 0) === (b ? +new Date(b) : 0); }
  A.move = function (p, j) {
    if (j.state === "done" || j.state === "cancelled") return no({ why: j.state === "done" ? "done" : "state" }); var q = p.part ? plOne(j, p.part) : null; if (p.part && !q) return no({ why: "gone" }); var w = p.was || {}, old = q ? q.due : j.due, cur = q ? q.p.id : (j.who.l[0] || {}).id || ""; if (!plSame(w.due, old) || str(w.pid) !== cur) return no({ why: "stale" });
    var due = p.due === "none" ? null : p.due || old, to = p.pid && (p.pid !== cur || !q && (j.who.l.length > 1 || j.state === "declined")) ? per(p.pid) : null; if (p.due && p.due !== "none" && new Date(p.due) < new Date()) return no({ why: "past" }); if (p.pid && p.pid !== cur && !to) return no({ why: "nobody" }); if (!to && plSame(due, old)) return { ok: 1, same: 1, job: row(j) }; if (q && q.state !== "open") return no({ why: "partdone" });
    return plKeep(j, function () {
      if (q) { q.due = due; if (to) { q.p = to; plTell(j, q); log(j, BOSS, "partgiven", to.name + (q.say ? ": " + q.say : "")); } else log(j, BOSS, "partdue", q.p.name + ": " + (due ? new Date(due).toLocaleString() : "-")); return { ok: 1 }; }
      if (to) { give(j, Object.assign({}, j.msg || DEF().disp || DEF().bmsg, { due: null }), j.step, [to], BOSS, j.note, due || "none"); log(j, BOSS, "given", j.who.n); } else j.due = due; if (!plSame(due, old)) log(j, BOSS, "due", due ? new Date(due).toLocaleString() : "none"); return { ok: 1 };
    });
  };
  A.split = function (p, j) {
    if (j.state === "done" || j.state === "cancelled") return no({ why: j.state === "done" ? "done" : "state" }); var L = p.parts || [], H = plLive(j), bad = ""; if (L.length === 1 || L.length > 20) return no({ why: "parts2" }); if (L.length && L.filter(function (q) { return q.lead; }).length !== 1) return no({ why: "bad" }); if (H.length !== (+p.had || 0)) return no({ why: "stale" });
    L.forEach(function (q) { var x = q.id && H.filter(function (y) { return y.id === q.id; })[0]; if (q.lead || x && x.state === "done") return; if (!per(q.pid)) bad = bad || "nobody"; if (+q.hrs < 0 || +q.hrs > 10000) bad = bad || "hours"; if (q.due && new Date(q.due) < new Date() && !plSame(q.due, x && x.due)) bad = bad || "past"; }); if (!bad && L.length) H.forEach(function (x) { if (!x.lead && x.state === "done" && !L.some(function (q) { return q.id === x.id; })) bad = "partdone"; }); if (bad) return no({ why: bad });
    return plKeep(j, function () {
      var K = L.map(function (q) { var x = H.filter(function (y) { return q.lead ? y.lead : q.id && y.id === q.id; })[0]; if (x && x.state === "done") return x; if (!x) { x = { id: st.nid++, lead: !!q.lead, state: "open" }; j.parts = plParts(j).concat([x]); } x.say = str(q.say).slice(0, 300); x.hrs = q.hrs === "" || q.hrs === undefined || q.hrs === null ? null : +q.hrs; if (!q.lead) { x.due = q.due || null; if (!x.p || x.p.id !== q.pid) { x.p = per(q.pid); plTell(j, x); } } return x; });
      H.forEach(function (x) { if (K.indexOf(x) < 0) x.state = "off"; }); log(j, BOSS, L.length ? "split" : "unsplit", L.length ? L.length + ": " + plRow(j).map(function (q) { return q.name; }).join(", ") : ""); return { ok: 1 };
    });
  };
  A.parttell = function (p, j) { var q = plOne(j, p.part); if (!q) return no({ why: "gone" }); if (q.state !== "open") return no({ why: "partdone" }); plTell(j, q); log(j, BOSS, "resent", q.p.name); return { ok: 1, n: 1 }; };
  A.partdone = function (p, j) { var q = plOne(j, p.part); if (!q) return no({ why: "gone" }); if (q.state !== "open") return no({ why: "partdone" }); return plKeep(j, function () { plEnd(j, q, BOSS, ""); return { ok: 1 }; }); };
  A.unplan = function (p, j) {
    var u = j.undo; if (!u || Date.now() - u.at > 6e5 || j.state === "done" || j.state === "cancelled") return no({ why: "noundo" }); if (j.hop !== u.hop || j.hop !== u.was.hop && j.seats.some(function (s) { return s.opened || s.state !== "sent"; }) || plParts(j).some(function (q) { return q.opened && +new Date(q.opened) > u.at || q.ended && +new Date(q.ended) > u.at + 50; })) return no({ why: "opened" });
    var all = Object.assign({}, j.all), w = u.was; Object.assign(j, { state: w.state, step: w.step, who: w.who, note: w.note, due: w.due, moved: w.moved, seats: w.seats, msg: w.msg }); if (j.hop !== w.hop) { j.hop++; w.seats.forEach(function (s) { all[s.code] = { hop: j.hop }; }); j.all = all; }
    j.parts = plParts(j).map(function (q) { return w.parts.filter(function (x) { return x.id === q.id; })[0] || Object.assign(q, { state: "off" }); }); j.undo = null; log(j, BOSS, "undone"); return { ok: 1, job: row(j) };
  };
  A.assign = function (p) { if (!DEF().disp) return no({ why: "nodisp" }); var n = 0, L = (p.list || []).map(function (q) { var who = q.role ? find({ k: "role", id: q.role }) : q.ids && q.ids.length ? q.ids.map(per).filter(Boolean) : q.who ? [made(q.who)] : []; if (!who.length) return { ok: 0, why: "nobody" }; n++; if (p.dry) return { ok: 1, to: names(who), title: title(q.data || {}) }; var j = begin(q.data || {}, BOSS, DEF().disp.step); give(j, Object.assign({}, DEF().disp, { via: q.via && q.via.length ? q.via : DEF().disp.via }), DEF().disp.step, who, BOSS, q.note, q.due); log(j, BOSS, "sent", j.who.n); return { ok: 1, to: j.who.n, title: j.title, id: j.id }; }); return { ok: 1, n: n, list: L }; };
  A.huddled = function () { st.huddles.push(now()); if (st.huddles.length > 20) st.huddles.shift(); return { ok: 1 }; };
  A.note_save = function (p) { var q = p.note, x = st.notes.filter(function (n) { return n.id === q.id; })[0]; if (!x) { x = { id: st.nid++, made: now(), by: BOSS, job: null }; st.notes.push(x); } Object.assign(x, { say: q.say, pid: q.pid || "", name: (per(q.pid) || {}).name || "", due: q.due || null, done: q.done ? now() : null }); return { ok: 1, note: x }; };
  A.note_del = function (p) { st.notes = st.notes.filter(function (n) { return n.id !== p.nid; }); return { ok: 1 }; };
  A.note_job = function (p) { var n = st.notes.filter(function (x) { return x.id === p.nid; })[0]; if (!n) return no({ why: "gone" }); var r = A.assign({ list: [{ ids: [n.pid], data: {}, note: n.say, via: ["email"], due: "" }] }); if (!r.ok) return r; if (r.list[0].ok) n.job = r.list[0].id; return r.list[0]; };
  A.plans = function () { return { ok: 1, plans: [] }; }; A.plan_save = function () { return no({ why: "say", say: "Work that is assigned by a schedule starts when the app is live." }); };
  A.person_save = A.person_del = function () { return no({ why: "say", say: "In a test the people come from the builder. Change them there, under Workflows." }); };
  A.huddle = function (p) {
    var d0 = new Date(); d0.setHours(0, 0, 0, 0); var hl = st.huddles[st.huddles.length - 1] || null, a = p.from || hl || d0.toISOString(), z = p.to || now(), J = st.jobs, O = J.filter(function (j) { return j.state !== "done" && j.state !== "cancelled"; }), Dn = J.filter(function (j) { return j.state === "done" && j.ended >= a && j.ended <= z; }), lab = function (j) { return DEF().hud.show.map(function (k) { return str(j.data[k]).slice(0, 60); }).filter(String).join(" \u00b7 ") || "Job " + j.id.slice(-4); };
    var sum = function (f, t) { var s = { new: 0, moved: 0, done: 0, back: 0, late: 0, no: 0 }; J.forEach(function (j) { if (j.due && j.due >= f && j.due < t && (j.ended || now()) > j.due) s.late++; j.log.forEach(function (l) { if (l.at < f || l.at >= t) return; var k = { started: "new", sent: "new", routed: "moved", finished: "done", back: "back", declined: "no" }[l.act]; if (k) s[k]++; }); }); return s; };
    return { ok: 1, now: now(), tz: Intl.DateTimeFormat().resolvedOptions().timeZone, last: hl, from: a, to: z, from0: p.from0 || a, to0: p.to0 || a, shifts: DEF().hud.shifts || [], steps: [], done: Dn.map(function (j) { return { id: j.id, t: lab(j), by: j.who.n, at: j.ended, late: !!j.due && j.ended > j.due }; }), open: O.map(function (j) { return { id: j.id, t: lab(j), step: DEF().steps[j.step].n, who: j.who.n, state: j.state, pct: pct(j.prog), parts: plLive(j).length ? [plRow(j).filter(function (q) { return q.state === "done"; }).length, plLive(j).length] : null, due: j.due, late: late(j), today: !!j.due && new Date(j.due).toDateString() === new Date().toDateString(), moved: j.moved, seen: j.seats.some(function (s) { return s.opened; }), bad: false }; }),
      people: people().map(function (q) { var L = O.filter(function (j) { return isOpen(j) && j.who.l.some(function (x) { return x.id === q.id; }); }); return { name: q.name, open: L.length, late: L.filter(late).length, ask: 0, parts: O.reduce(function (a, j) { return a + plLive(j).filter(function (x) { return !x.lead && x.state === "open" && x.p.id === q.id; }).length; }, 0), oldest: null }; }).filter(function (q) { return q.open || q.parts; }), stages: Object.keys(DEF().steps).map(function (k) { var L = O.filter(function (j) { return j.step === k; }); return { id: k, n: DEF().steps[k].n, open: L.length, late: L.filter(late).length, oldest: L.length ? L.map(function (j) { return j.moved; }).sort()[0] : null, hours: null, hours0: null }; }), sum: sum(a, z), sum0: p.from0 ? sum(p.from0, p.to0 || a) : { late: 0, done: 0 }, sent: { n: st.out.filter(function (m) { return m.at >= a && m.job; }).length, bad: 0, wait: 0 }, quiet: 0, notes: st.notes };
  };
  F.fl_admin = function (p) { var f = A[p.do], j = p.id ? st.jobs.filter(function (x) { return x.id === p.id; })[0] : null; if (!f) return no({ why: "say", say: LIVE }); if (p.id && !j) return no({ why: "gone" }); return f(p, j); };
  F.wa_enter = function () { return { ok: 1, token: "test", role: "manager", email: BOSS }; };
  /* the records this app keeps in this same browser, and the work that was handed on and finished */
  function kept() { return box("readonly", "tabapp-" + T.c.id, "recs", function (s) { return s.getAll(); }).then(function (r) { var L = r.v || []; if (r.none) try { var o = JSON.parse(W.localStorage.getItem("tabapp-" + T.c.id + "-recs") || "{}"); L = Object.keys(o).map(function (k) { return o[k]; }); } catch (e) { } return L.filter(function (x) { return (x.state === "sent" || x.state === "outbox") && !x.hand; }).map(function (x) { return { id: x.id, sent: x.sent || x.updated, created: x.created, user_name: x.user || "", title: x.title || "", status: x.status || "", data: x.data }; }); }); }
  function done() { return st.jobs.filter(function (j) { return j.state === "done"; }).map(function (j) { return { id: j.id, sent: j.ended, created: j.made, user_name: j.starter, title: j.title, status: "", data: j.data }; }); }
  T.F = F; T.kept = function () { return st; }; /* another part may answer for the database too: rt_trymsg.js */
  T.count = function () { return load().then(kept).then(function (L) { return L.length + st.jobs.length; }); };

  function db(url, body) {
    var m = /\/rpc\/([a-z_]+)$/.exec(url.split(/[?#]/)[0]), p = {}; if (!m) return Promise.resolve([201, null]); try { p = JSON.parse(body || "{}").p || {}; } catch (e) { }
    if (m[1] === "wa_records") return load().then(kept).then(function (L) { var ids = {}, J = done(); J.forEach(function (x) { ids[x.id] = 1; }); L = J.concat(L.filter(function (x) { return !ids[x.id]; })).sort(function (a, b) { return a.sent < b.sent ? 1 : -1; }); return [200, { ok: 1, more: false, rows: cp(p.size ? L.slice(0, Math.max(+p.size, 5000)) : L) }]; });
    if (m[1] === "wa_counts") return Promise.resolve([200, { ok: 1, counts: [], events: [] }]); if (!F[m[1]]) return Promise.resolve([200, { ok: 1 }]); if (/^fl_/.test(m[1]) && !T.c.flow) return Promise.resolve([200, no({ why: "setup" })]);
    if (T.peek && T.peek[m[1]]) return line.then(load).then(function () { return [200, cp(F[m[1]](p))]; }); /* only looks: nothing to save */
    return turn(function () { return cp(F[m[1]](p)); }).then(function (j) { return [200, j]; });
  }

  /* ---------- the services helper's part ---------- */
  var H = {}, SAMPLE = "Sample answer: the live app asks the real service.";
  function money(b) { return (Array.isArray(b.rows) ? b.rows : []).slice(0, 200).map(function (r) { return str(r.label) + ": " + (/^data:/.test(str(r.value)) ? "(attached)" : str(r.value).slice(0, 400)); }).join("\n"); }
  H.mail = function (b) { var to = str(b.to).split(/[,;\s]+/).filter(String); if (!to.length) return { error: "There is no address to send to." }; return turn(function () { to.slice(0, 10).forEach(function (a) { put({ kind: "email", name: a, from: "Email button", subject: b.subject || b.form || T.c.name, body: (b.intro ? str(b.intro) + "\n\n" : "") + money(b) }); }); return { ok: true, sent: 0, test: 1 }; }); };
  H.notify = function (b) { return turn(function () { var n = alerts(b.event === "handoff" ? "handoff" : "submit", b.data, { id: b.id, user: b.user }); return { ok: true, sent: 0, would: n, test: 1 }; }); };
  H.early = function (b) { return turn(function () { return early(b); }); };
  H.recall = function (b) { return turn(function () { if (b.do === "told") (T.c.alerts ? T.c.alerts.rules : []).forEach(function (r) { if (r.ev === "recall" && !r.off) alerts("recall", {}, { only: r, id: "", words: b.words || {} }); }); return { ok: true }; }); };
  /* a link to another system: the lists hold examples, and a record is shown the way it would arrive there */
  H.sys = function (b) {
    var c = (W.APP && W.APP.cfg && W.APP.cfg.sys) || {}, L = c.demo || [], S = W.TABSYS; if (b.do === "find") {
      var f = (c.F || []).filter(function (x) { return x.id === b.find; })[0]; if (!f) return { ok: false, why: "gone" }; var one = str(f.l || "record"), q = str(b.q).toLowerCase(), cap = one.charAt(0).toUpperCase() + one.slice(1); return { ok: true, rows: ["A", "B", "C", "D"].map(function (x, i) { var o = {}; Object.keys(f.fill || {}).forEach(function (k, j) { o[k] = (j ? k.split(".").pop() + " " : cap + " ") + x + (j ? "" : " (example)"); }); return { id: "example-" + (i + 1), t: cap + " " + x + " (example)", s: "A real one comes from " + f.n + " when the app is live", c: o }; }).filter(function (r) { return !q || r.t.toLowerCase().indexOf(q) >= 0 || !/example|^.{0,2}$/.test(q) && q.length < 3; }) };
    }
    if (b.do === "state") return { ok: true, links: [] }; if (b.do !== "send" || !S) return { ok: true, links: [] };
    return turn(function () { return { ok: true, links: L.map(function (y) { var r = { id: b.id, when: b.when, user: b.user, data: b.data || {}, look: b.look || {} }; if (!S.due(y.link, r.data)) return null; var g = S.build(y.sys, y.link, r); put({ kind: "sys", name: y.sys.n, from: "Link", subject: g.r.ref, body: (g.bad.length ? "It would be refused, because:\n" + g.bad.join("\n") + "\n\n" : "") + g.line.map(function (x) { return x[0] + ": " + x[1]; }).join("\n") }); return null; }).filter(Boolean) }; });
  };
  H.flow = H.tm_set = H.tm_clear = function () { return { ok: true }; };
  H.settings_get = function () { return { error: "The built-in settings are used in a test." }; };
  H.track = function (b) { var d = new Date(Date.now() + 2 * 864e5).toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }); return { ok: true, status: "In transit (sample)", delivered: false, deliveredOn: "", eta: d + " (sample)", location: "Sample location", updated: new Date().toLocaleString() + " (sample)", carrier: b.carrier || "", number: b.number || "" }; };
  H.route = function () { return { ok: true, miles: "12.4", minutes: "24", steps: "1. " + SAMPLE + "\n2. Head north on Main Street, 3 mi\n3. Turn right, 9.4 mi\n4. Arrive at the job site", eta: new Date(Date.now() + 24 * 6e4).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) + " (sample)", svg: '<svg viewBox="0 0 200 90" width="100%"><path d="M12 76 C50 10 110 90 188 14" fill="none" stroke="#0b57d0" stroke-width="5"/><circle cx="12" cy="76" r="6" fill="#0b7a3b"/><circle cx="188" cy="14" r="6" fill="#b3261e"/><text x="100" y="86" font-size="11" text-anchor="middle" fill="#444">Sample route</text></svg>', round: "24.8", forecast: "Partly cloudy, 62 F (sample)", gust: "14", warn: "" }; };
  H.status = function (b) { var to = [["email", b.email], ["sms", b.phone], ["email", b.office]].filter(function (x) { return str(x[1]).trim(); }), say = (b.company ? str(b.company) + ": " : "") + str(b.tech || "The technician") + " is now " + str(b.status || "on the way") + (b.job ? " for job " + str(b.job) : "") + "."; return turn(function () { to.forEach(function (x) { put({ kind: x[0], name: str(x[1]), from: "Trip status", subject: x[0] === "sms" ? "" : "Trip status: " + str(b.status), body: say }); }); return { ok: true, eta: new Date(Date.now() + 24 * 6e4).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) + " (sample)", weather: "Partly cloudy, 62 F (sample)", onsite: "", sent: to.length ? "Not sent: this is a test" : "" }; }); };
  H.address = H.geo = function () { return { error: "This address check starts when the app is live." }; };

  /* ---------- AI, with a key that is kept on this phone only ---------- */
  var NAME = { anthropic: "Claude", gemini: "Gemini" };
  function KEY() { return "tabtry-" + T.c.id + "-key"; }
  function kindOf(k) { return /^sk-ant-[\w-]{20,}$/.test(k) ? "anthropic" : /^(AIza[\w-]{20,}|AQ\.[\w.-]{16,})$/.test(k) ? "gemini" : ""; }
  T.keyNow = function () { if (keyMem) return { svc: keyMem.svc, k: keyMem.k, kept: false }; if (T.mem) return null; try { var o = JSON.parse(W.localStorage.getItem(KEY()) || "null"); return o && NAME[o.svc] && o.k ? { svc: o.svc, k: o.k, kept: true } : null; } catch (e) { return null; } };
  T.keyOff = function () { keyMem = null; keyBad = ""; try { W.localStorage.removeItem(KEY()); } catch (e) { } };
  T.keySet = function (k, keep) { k = str(k).trim(); var s = kindOf(k); if (!s) return /^sk-/.test(k) ? "That looks like an OpenAI key. A test takes a Claude or Gemini key. OpenAI works when the app is live." : "That isn't a whole Claude or Gemini key. Copy it again with the copy button beside it."; T.keyOff(); if (keep && !T.mem) { try { W.localStorage.setItem(KEY(), JSON.stringify({ svc: s, k: k })); if (T.keyNow()) return ""; } catch (e) { } } keyMem = { svc: s, k: k }; return ""; };
  function askKey(why) {
    if (asking) return asking; if (!D || !D.body) return Promise.resolve(null);
    asking = new Promise(function (res) {
      var d = D.createElement("div"); d.className = "ta-dlg tst-dlg"; d.innerHTML = '<div class="ta-box" role="dialog" aria-modal="true" aria-labelledby="tstKh"><h3 id="tstKh">AI key for this test</h3><p class="tst-p">' + esc(why || "To try the AI, paste a Claude or Gemini key. Use a key made just for testing, with a spending limit on it.") + '</p><label class="tst-l" for="tstK">Claude or Gemini key</label><input id="tstK" class="ta-in" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="400"><p class="tst-e" role="alert"></p><p class="tst-s">The key stays on this phone and goes only to that AI service. It is never put in the app\'s files, a record or a message. If you keep it, other apps at the same web address could read it.</p><div class="ta-btns tst-b"><button type="button" class="pri" data-k="mem">Use until I close the app</button>' + (T.mem ? "" : '<button type="button" data-k="keep">Keep on this phone</button>') + '<button type="button" data-k="no">Not now</button></div></div>';
      var end = function (v) { d.querySelector("input").value = ""; d.remove(); asking = null; res(v); }, i;
      d.addEventListener("click", function (e) { var b = e.target.closest("[data-k]"); if (!b) return; if (b.dataset.k === "no") return end(null); var bad = T.keySet(i.value, b.dataset.k === "keep"); if (bad) { d.querySelector(".tst-e").textContent = bad; i.focus(); return; } keyBad = ""; end(T.keyNow()); });
      d.addEventListener("keydown", function (e) { if (e.key === "Escape") { e.stopPropagation(); end(null); } }); D.body.appendChild(d); css(); i = d.querySelector("input"); i.focus();
    }); return asking;
  }
  T.askKey = askKey;
  function scrub(t, k) { t = str(t); if (k) t = t.split(k).join("(key)"); return t.replace(/\b(sk-[\w-]{12,}|AIza[\w-]{12,}|AQ\.[\w.-]{12,})/g, "(key)").slice(0, 200); }
  function call(url, body, head, ms) { var ctl = W.AbortController ? new W.AbortController() : null, t = setTimeout(function () { if (ctl) ctl.abort(); }, ms || 90000), o = { method: "POST", headers: Object.assign({ "content-type": "application/json" }, head), body: JSON.stringify(body) }; if (ctl) o.signal = ctl.signal; return net(url, o).then(function (r) { return r.text().then(function (x) { clearTimeout(t); return [r.status, x]; }); }, function (e) { clearTimeout(t); return [0, e && e.name === "AbortError" ? "time" : "net"]; }); }
  function asked(b, again) {
    if (W.navigator && W.navigator.onLine === false) return Promise.resolve({ error: "There's no signal. The AI needs a connection." });
    var q = T.keyNow(); return (q && !keyBad ? Promise.resolve(q) : askKey(keyBad)).then(function (q) {
      if (!q) return { error: "The AI wasn't asked, because this test has no AI key. Tap the button again to add one." };
      var md = (T.c.ai && T.c.ai[q.svc]) || "", P = str(b.prompt), json = b.json === "json" || b.json === true, pics = [], max = Math.min(8000, Math.max(16, +b.max || 2048)), k = q.k; if (b.image) pics.push([str(b.mime) || "image/jpeg", str(b.image)]); if (b.image2) pics.push([str(b.mime2) || "image/jpeg", str(b.image2)]);
      var clip = q.svc === "gemini" && Array.isArray(b.clip) ? b.clip : null, stills = Array.isArray(b.pics) ? b.pics.slice(0, 12) : [], hear = Array.isArray(b.hear) ? b.hear : null;
      if (hear) { if (q.svc !== "gemini") return { error: "Claude can't listen to sound. To write out speech in this test, tap Test version at the top and use a Gemini key." }; pics = [hear]; } else if (b.clip || b.pics) { if (!clip && !stills.length) return { error: NAME[q.svc] + " takes still pictures only, and none could be made from this clip." }; if (!clip && b.prompt2) P = str(b.prompt2); pics = clip ? [clip] : stills; }
      var c; if (q.svc === "gemini") { var body = { contents: [{ parts: [{ text: P }].concat(pics.map(function (p) { return { inline_data: { mime_type: p[0], data: p[1] } }; })) }] }; if (json) body.generationConfig = { responseMimeType: "application/json" }; c = call("https://generativelanguage.googleapis.com/v1beta/models/" + encodeURIComponent(md) + ":generateContent", body, { "x-goog-api-key": k }); }
      else c = call("https://api.anthropic.com/v1/messages", { model: md, max_tokens: max, messages: [{ role: "user", content: pics.map(function (p) { return { type: "image", source: { type: "base64", media_type: p[0], data: p[1] } }; }).concat([{ type: "text", text: P + (json ? " Answer with JSON only." : "") }]) }] }, { "x-api-key": k, "anthropic-version": "2023-06-01", "anthropic-dangerous-direct-browser-access": "true" });
      return c.then(function (r) {
        var n = NAME[q.svc], j = null, m = ""; try { j = JSON.parse(r[1]); } catch (e) { } m = scrub(j && j.error && (j.error.message || j.error.type) || "", k);
        if (r[0] >= 200 && r[0] < 300) { var t = q.svc === "gemini" ? ((j && j.candidates && j.candidates[0] && j.candidates[0].content && j.candidates[0].content.parts) || []).map(function (p) { return p.text || ""; }).join("") : ((j && j.content) || []).map(function (p) { return p.text || ""; }).join(""); return t ? { ok: true, images: b.image2 ? 2 : 1, saw: clip ? "clip" : stills.length ? "pics" : undefined, heard: hear ? 1 : undefined, text: t } : { error: n + " sent no answer. Try again." }; }
        if (r[0] === 401 || r[0] === 403 || r[0] === 400 && /api.?key/i.test(m)) { keyBad = n + " didn't take that key. Paste another one."; return again ? { error: keyBad } : asked(b, true); }
        if (!r[0]) return { error: r[1] === "time" ? n + " took too long. Try again." : n + " couldn't be reached. Check the connection and try again." };
        if (r[0] === 429) return { error: n + " says this key has reached its limit for now. Wait a minute, or use another key." }; return { error: n + " answered with an error (" + r[0] + ")." + (m ? " It said: " + m : "") };
      });
    });
  }
  H.ai = function (b) { return asked(b); };
  /* live translation: {lang, labels} gives {labels} */
  function translate(b) {
    var lang = str(b.lang).slice(0, 40), src = b.labels || {}, ks = Object.keys(src).slice(0, 1500), out = {}, i = 0;
    return (function next() {
      if (i >= ks.length) return Promise.resolve({ labels: out }); var part = {}; ks.slice(i, i + 100).forEach(function (k) { part[k] = str(src[k]).slice(0, 1500); }); i += 100;
      return asked({ json: "json", max: 8000, prompt: "Translate every value in this JSON object to " + lang + ". They are short labels in a mobile inspection app for field workers. Use plain everyday words, about as short as the original, and keep numbers, units and codes. Reply with one JSON object with the same keys and nothing else.\n" + JSON.stringify(part) }).then(function (a) { if (a.error) return a; var g; try { g = JSON.parse(a.text.slice(a.text.indexOf("{"), a.text.lastIndexOf("}") + 1)); } catch (e) { return { error: "The AI sent a translation that could not be read. Try again." }; } if (g.labels && typeof g.labels === "object") g = g.labels; Object.keys(part).forEach(function (k) { if (typeof g[k] === "string") out[k] = g[k]; }); return next(); });
    })();
  }
  function helper(body, url, o) {
    var b = {}; try { b = JSON.parse(body || "{}") || {}; } catch (e) { } var real = url.indexOf(HOST) !== 0, a = str(b.action);
    /* a helper that is set up already does what costs or reaches nobody. Messages stay on this phone all the same */
    if (real && !/^(mail|notify|early|status|flow|tm_set)$/.test(a)) return null;
    var r; if (!a && b.labels) r = translate(b); else if (H[a]) r = H[a](b); else r = { error: LIVE }; return Promise.resolve(r).then(function (j) { return [200, j]; });
  }
  /* code that calls an AI service itself, with the key left out: the phone's key goes in, on the way out and nowhere else */
  function direct(url, o) {
    var svc = /^https:\/\/generativelanguage\.googleapis\.com\//.test(url) ? "gemini" : /^https:\/\/api\.anthropic\.com\//.test(url) ? "anthropic" : ""; if (!svc) return null; var hd = {}, h = (o && o.headers) || {}, rx = /PASTE_[A-Z0-9_]+/g; Object.keys(h).forEach(function (k) { hd[k] = str(h[k]); });
    if (!rx.test(url + JSON.stringify(hd)) && !/[?&]key=(&|$)/.test(url)) return null; var got = T.keyNow(); return (got && !keyBad ? Promise.resolve(got) : askKey(keyBad)).then(function (q) {
      if (!q || q.svc !== svc) { var w = q ? "This button asks " + NAME[svc] + " itself, and the key on this phone is for " + NAME[q.svc] + "." : "The AI wasn't asked, because this test has no AI key."; return [401, { error: { message: w } }]; }
      Object.keys(hd).forEach(function (k) { hd[k] = hd[k].replace(/PASTE_[A-Z0-9_]+/g, function () { return q.k; }); if (/^(x-goog-api-key|x-api-key)$/i.test(k)) delete hd[k]; }); if (svc === "gemini") { url = url.replace(/([?&])key=[^&]*&?/, "$1").replace(/[?&]$/, ""); hd["x-goog-api-key"] = q.k; } else { hd["x-api-key"] = q.k; hd["anthropic-dangerous-direct-browser-access"] = "true"; if (!hd["anthropic-version"]) hd["anthropic-version"] = "2023-06-01"; }
      return net(url, Object.assign({}, o, { headers: hd })).then(function (r) { return r.text().then(function (x) { if (r.status === 401 || r.status === 403) keyBad = NAME[svc] + " didn't take that key. Paste another one."; return [r.status, x.split(q.k).join("(key)"), 1]; }); });
    });
  }
  function reply(p) { return Promise.resolve(p).then(function (r) { var t = r[2] ? r[1] : r[1] === null ? "" : JSON.stringify(r[1]); return { ok: r[0] >= 200 && r[0] < 300, status: r[0], statusText: "", headers: { get: function () { return null; } }, text: function () { return Promise.resolve(t); }, json: function () { return Promise.resolve().then(function () { return JSON.parse(t); }); } }; }); }
  function mineIs(url) { return url === HOST || url.indexOf(HOST + "/") === 0; }
  function catchAll() {
    if (net) return; net = W.fetch ? W.fetch.bind(W) : function () { return Promise.reject(new Error("offline")); };
    W.fetch = function (u, o) {
      var url = str(u && u.url ? u.url : u), body = o && typeof o.body === "string" ? o.body : "", p = null; if (!T.on) return net.apply(null, arguments);
      if (mineIs(url)) p = /\/rest\/v1\//.test(url) ? db(url, body) : /\/auth\/v1\//.test(url) ? Promise.resolve([200, {}]) : helper(body, url, o); else if ((T.c.real || []).indexOf(url) >= 0) p = helper(body, url, o); else p = direct(url, o);
      return p ? reply(p) : net.apply(null, arguments);
    };
  }

  /* ---------- what the tester sees ---------- */
  var CSS = "button.ta-test{border:0;font-family:inherit;cursor:pointer;min-height:26px;padding:3px 10px}button.ta-test::after{content:'';position:absolute;inset:-9px}button.ta-test{position:relative}.ta-slim button.ta-test{position:absolute;pointer-events:auto}.tst-p{margin:0 0 12px;line-height:1.45}.tst-l{display:block;font-weight:600;margin:0 0 4px}.tst-dlg .ta-in{width:100%;box-sizing:border-box;min-height:44px}.tst-s{font-size:13px;color:#4A5560;line-height:1.4;margin:8px 0 14px}.tst-e{color:#B3261E;font-weight:600;margin:6px 0 0;min-height:0}.tst-e:empty{display:none}.ta-dlg.tst-dlg{z-index:72;color:#1E2328}.tst-b{justify-content:stretch}.tst-b button{flex:1 1 100%;min-height:44px}" +
    ".tst-box h4{margin:18px 0 6px;font-size:15px}.tst-m{border:1px solid #CBD3DB;border-radius:10px;margin:0 0 8px;background:#fff}.tst-m summary{padding:10px 12px;cursor:pointer;line-height:1.35;overflow-wrap:anywhere}.tst-m summary small{display:block;color:#4A5560}.tst-m pre{margin:0;padding:0 12px 12px;white-space:pre-wrap;overflow-wrap:anywhere;font:inherit;font-size:14px}.tst-go{margin:0 12px 12px;min-height:44px;padding:8px 14px;border:0;border-radius:8px;background:#1E2328;color:#fff;font:inherit;font-weight:600;cursor:pointer}.tst-li{margin:0;padding-left:18px;line-height:1.5}.tst-x{min-height:44px;padding:8px 14px;border:1px solid #6B7680;border-radius:8px;background:#fff;color:#1E2328;font:inherit;font-weight:600;cursor:pointer;margin:0 8px 0 0}.tst-red{color:#B3261E;border-color:#B3261E}" +
    ".tst-card{position:fixed;left:10px;right:10px;bottom:calc(10px + env(safe-area-inset-bottom,0px));max-width:480px;margin:0 auto;z-index:70;background:#1E2328;color:#fff;border-radius:12px;padding:12px 14px;box-shadow:0 8px 30px rgba(0,0,0,.35);font-size:14px;line-height:1.4}.tst-card b{display:block;margin-bottom:2px}.tst-card div{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}.tst-card button{min-height:40px;border:1px solid #fff;border-radius:8px;background:transparent;color:#fff;font:inherit;font-weight:600;padding:6px 12px;cursor:pointer}.tst-card button.pri{background:#FFB000;border-color:#FFB000;color:#1E2328}" +
    ".tst-as{position:fixed;inset:0;z-index:40;background:#F4F6F8;overflow:auto;-webkit-overflow-scrolling:touch}.tst-ash{display:flex;align-items:center;gap:10px;justify-content:space-between;background:#FFB000;color:#1E2328;padding:8px 14px;padding-top:calc(8px + env(safe-area-inset-top,0px));font-weight:600}.tst-ash button{min-height:40px;border:0;border-radius:8px;background:#1E2328;color:#fff;font:inherit;font-weight:600;padding:6px 14px;cursor:pointer;flex:none}";
  function css() { if (!D || D.getElementById("tstCss")) return; var s = D.createElement("style"); s.id = "tstCss"; s.textContent = CSS; (D.head || D.documentElement).appendChild(s); }
  function live(m) { if (!m.code) return null; var x = look(m.code); return x.why ? null : x; }
  function what(m) { return m.kind === "sys" ? "A record for " + m.name : m.kind === "none" ? "Alert with nobody to send it to" : (m.kind === "sms" ? "Text to " : "Email to ") + m.name; }
  var card = null;
  function seen(L) {
    if (!D || !D.body || !L.length) return; css(); if (card) card.remove(); var m = L[L.length - 1], g = L.filter(live).pop(); card = D.createElement("div"); card.className = "tst-card"; card.setAttribute("role", "status");
    card.innerHTML = "<b>Not sent, this is a test</b>" + esc(L.length > 1 ? L.length + " messages would go out: " + L.slice(0, 3).map(what).join(", ") + (L.length > 3 ? " and more" : "") : what(m) + (m.subject ? ": " + m.subject : "")) + '<div>' + (g ? '<button type="button" class="pri" data-tst="as" data-c="' + esc(g.code) + '">Open as ' + esc(g.name) + "</button>" : "") + '<button type="button" data-tst="panel">See it</button><button type="button" data-tst="shut">Close</button></div>';
    var me = card; D.body.appendChild(card); setTimeout(function () { if (me.parentNode && !me.matches(":hover") && !me.contains(D.activeElement)) me.remove(); }, 15000);
  }
  T.panel = function () {
    return load().then(function () {
      css(); var old = D.querySelector(".tst-panel"); if (old) old.remove(); if (card) card.remove(); var q = T.keyNow(), L = st.out.slice(-40).reverse(), d = D.createElement("div"); d.className = "ta-dlg tst-dlg tst-panel";
      d.innerHTML = '<div class="ta-box tst-box" role="dialog" aria-modal="true" aria-labelledby="tstPh"><h3 id="tstPh">This is a test version</h3><p class="tst-p">' + (T.dash ? "It shows the records and work kept by the test app in this same browser." : "Records stay on this phone, and no email or text goes out. It isn't for real work.") + "</p>" + (T.c.ai ? '<h4>AI key</h4><p class="tst-p">' + (q ? "A " + NAME[q.svc] + " key is " + (q.kept ? "kept on this phone." : "in use until you close the app.") : "No key yet. The app asks for one when you use the AI.") + '</p><button type="button" class="tst-x" data-tst="key">' + (q ? "Change the key" : "Add a key") + "</button>" + (q ? '<button type="button" class="tst-x" data-tst="nokey">Remove the key</button>' : "") : "") +
        (T.c.alerts || T.c.flow || T.c.mail || L.length ? "<h4>Messages that would go out</h4>" + (L.length ? L.map(function (m) { return '<details class="tst-m"><summary><b>' + esc(what(m)) + "</b><small>" + esc((m.subject ? m.subject + ", " : "") + new Date(m.at).toLocaleString([], { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })) + "</small></summary><pre>" + esc(m.body) + "</pre>" + (live(m) ? '<button type="button" class="tst-go" data-tst="as" data-c="' + esc(m.code) + '">Open as ' + esc(m.name) + "</button>" : "") + "</details>"; }).join("") : '<p class="tst-p">None yet.</p>') : "") +
        (T.c.later && T.c.later.length ? '<h4>Waits until the app is live</h4><ul class="tst-li">' + T.c.later.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : "") + '<h4>Start over</h4><p class="tst-p">Erases this test from this phone, so you can begin again.</p><button type="button" class="tst-x tst-red" data-tst="wipe">Start over...</button><div class="ta-btns" style="margin-top:16px"><button type="button" class="pri" data-tst="shut">Close</button></div></div>';
      d.addEventListener("click", function (e) { if (e.target === d) d.remove(); }); d.addEventListener("keydown", function (e) { if (e.key === "Escape") d.remove(); }); D.body.appendChild(d); d.querySelector("[data-tst=shut]").focus(); return d;
    });
  };
  /* says what goes, and asks first */
  T.askWipe = function () {
    return load().then(function () { return box("readonly", "tabapp-" + T.c.id, "recs", function (s) { return s.count(); }); }).then(function (r) {
      var L = [(r.v ? r.v + " " : "all ") + (r.v === 1 ? "record or draft" : "records and drafts") + " in this test app", st.out.length + (st.out.length === 1 ? " message" : " messages") + " shown here", st.jobs.length + (st.jobs.length === 1 ? " record" : " records") + " being handed on or assigned", "the AI key, if there is one"], d = D.createElement("div"); d.className = "ta-dlg tst-dlg"; css();
      d.innerHTML = '<div class="ta-box" role="alertdialog" aria-modal="true" aria-labelledby="tstWh"><h3 id="tstWh">Start this test over?</h3><p class="tst-p">This erases from this phone, for good:</p><ul class="tst-li">' + L.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + '</ul><p class="tst-s">Other apps and the live app are not touched.</p><div class="ta-btns tst-b"><button type="button" class="tst-red" data-w="1">Erase and start over</button><button type="button" class="pri" data-w="0">Keep everything</button></div></div>'; D.body.appendChild(d); d.querySelector('[data-w="0"]').focus();
      return new Promise(function (res) { d.addEventListener("click", function (e) { var b = e.target.closest("[data-w]"); if (!b) return; d.remove(); res(b.dataset.w === "1" ? T.wipe().then(function () { return true; }) : false); }); });
    });
  };
  T.wipe = function () {
    T.keyOff(); return (line = line.then(function () { st = fresh(); return save(); })).then(function () { var I = T.main && T.main.I; if (T.mem || !I) return I && I.store ? I.store.all().then(function (L) { return Promise.all(L.map(function (r) { return I.store.del(r.id); })); }) : null; I.rec = null; return I.store.all().then(function (L) { return Promise.all(L.map(function (r) { return I.store.del(r.id); })); }); }).then(function () {
      if (!T.mem) try { var p = "tabapp-" + T.c.id + "-", ks = []; for (var i = 0; i < W.localStorage.length; i++) { var k = W.localStorage.key(i); if (k && k.indexOf(p) === 0) ks.push(k); } ks.forEach(function (k) { W.localStorage.removeItem(k); }); } catch (e) { }
      if (T.leave) T.leave(); if (T.main) T.main.home(); else if (T.dash) W.location.reload();
    });
  };
  /* the same app, opened the way the link in a message would open it for that person */
  T.openAs = function (code) {
    if (T.dash) { W.open("./#j=" + code, "_blank"); return Promise.resolve(); }
    return load().then(function () {
      var x = look(code), p = D.querySelector(".tst-panel"); if (p) p.remove(); if (card) card.remove(); if (T.leave) T.leave(); css(); var d = D.createElement("div"), y = W.scrollY || 0; d.className = "tst-as"; d.innerHTML = '<div class="tst-ash"><span>You are ' + esc(x.s ? x.s.p.name : "the next person") + ' in this test</span><button type="button" data-tst="back">Back to me</button></div><div class="tst-app"></div>'; D.body.appendChild(d);
      var a = T.boot(T.app, d.querySelector(".tst-app"), { memory: true, user: x.s ? x.s.p.name : "", job: code });
      T.leave = function () { T.leave = null; try { clearInterval(a.I.timer); } catch (e) { } d.remove(); try { W.scrollTo(0, y); } catch (e) { } if (T.main) { if (T.main.I.view === "home") T.main.home(); else T.main.paint(); } }; d.querySelector("[data-tst=back]").focus(); return a;
    });
  };
  function clicks() {
    D.addEventListener("click", function (e) {
      var b = e.target.closest && e.target.closest("[data-try],[data-tst]"); if (!b) return; e.preventDefault(); e.stopPropagation(); if (b.hasAttribute("data-try")) { T.panel(); return; } var a = b.dataset.tst, d = b.closest(".ta-dlg,.tst-card");
      if (a === "shut") { if (d) d.remove(); } else if (a === "panel") T.panel(); else if (a === "as") T.openAs(b.dataset.c); else if (a === "back") { if (T.leave) T.leave(); } else if (a === "nokey") { T.keyOff(); T.panel(); } else if (a === "key") askKey("Paste a Claude or Gemini key. Use a key made just for testing, with a spending limit on it.").then(function () { if (D.querySelector(".tst-panel")) T.panel(); }); else if (a === "wipe") T.askWipe().then(function (y) { if (y && D.querySelector(".tst-panel")) D.querySelector(".tst-panel").remove(); });
    }, true);
  }
  T.start = function (trial, o) { if (T.on || !trial) return T; T.c = trial; T.mem = !!(o && o.memory); T.dash = !!(o && o.dash); T.on = true; catchAll(); if (D) { clicks(); css(); } if (!T.mem) { soon(); if (tick) setTimeout(due, 1500); } return T; };
  T.state = function () { return load(); };
  T.idle = function () { return line; };
  if (W.TABRT) { T.boot = W.TABRT.boot; W.TABRT.boot = function (APP, el, opts) { var tr = APP && APP.cfg && APP.cfg.trial; if (tr && !(opts && opts.test)) { T.start(tr, opts); T.app = APP; } var a = T.boot(APP, el, opts); if (tr && !T.main) T.main = a; return a; }; }
  return T;
})(typeof window !== "undefined" ? window : globalThis);
