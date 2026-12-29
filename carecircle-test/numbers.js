/* ---------- Record numbers in the web app (only in apps that have one) ----------
   A number comes from the customer's counter and from nowhere else (rn_take and rn_reserve in Supabase, or the same two in the Sheets script).
   Online, a new record asks for the next one. For times with no signal the phone sets a few aside beforehand; those belong to this phone alone.
   When a record goes out, the counter confirms its number first. If a copied phone used the same one, the counter gives a new number and the app says so.
   With no counter set up the app is in test numbering: TEST-0001, TEST-0002, counted on this phone.
   rec.num[field].s: test, wait (pending), held (set aside, not confirmed yet), done, late (sent without one, the store fills it in) */
var TABNUM = (function (W) {
  "use strict";
  var ES = { "Number pending": "Numero pendiente", "Getting the next number...": "Obteniendo el numero...", "The number comes when there is a signal.": "El numero llega cuando haya conexion.", "The number is given when you send.": "El numero se asigna al enviar.", "Set aside for this phone. Confirmed when it is sent.": "Reservado para este telefono. Se confirma al enviar.", "Real numbers start once the counter is set up.": "Los numeros reales empiezan al configurar el contador.", "The counter isn't set up right, so there is no number yet. Your record is safe.": "El contador no esta bien configurado, por eso aun no hay numero. Su registro esta a salvo.", "Record number changed": "Cambio el numero de registro", "Waiting for its record number": "Esperando su numero de registro", "Was": "Era", "that number already belongs to another record": "ese numero ya es de otro registro", "is now": "ahora es" };
  var FR = { "Number pending": "Numero en attente", "Getting the next number...": "Obtention du numero...", "The number comes when there is a signal.": "Le numero arrive avec le reseau.", "The number is given when you send.": "Le numero est donne a l'envoi.", "Set aside for this phone. Confirmed when it is sent.": "Reserve pour ce telephone. Confirme a l'envoi.", "Real numbers start once the counter is set up.": "Les vrais numeros commencent quand le compteur est regle.", "The counter isn't set up right, so there is no number yet. Your record is safe.": "Le compteur n'est pas bien regle, donc pas encore de numero. Votre fiche est gardee.", "Record number changed": "Le numero a change", "Waiting for its record number": "Attend son numero", "Was": "Etait", "that number already belongs to another record": "ce numero est deja celui d'une autre fiche", "is now": "est maintenant" };
  function pad(n, d) { n = String(n); while (n.length < d) n = "0" + n; return n; }
  function rid() { var c = "abcdefghjkmnpqrstuvwxyz23456789", s = "", a = new Uint8Array(24); (W.crypto || crypto).getRandomValues(a); for (var i = 0; i < a.length; i++) s += c[a[i] % c.length]; return "d" + s; }
  function online() { return !(W.navigator && W.navigator.onLine === false); }

  /* ---------- what the phone keeps: its own ID and the numbers set aside. One number is taken out in one step, so two open tabs never get the same ---------- */
  function Kept(ns, memory) {
    var db = null, MEM = {}, LS = "tabapp-" + ns + "-num", ready;
    if (!memory && typeof indexedDB !== "undefined") ready = new Promise(function (res) { try { var r = indexedDB.open(LS, 1); r.onupgradeneeded = function () { r.result.createObjectStore("kv", { keyPath: "k" }); }; r.onsuccess = function () { db = r.result; res(); }; r.onerror = r.onblocked = function () { res(); }; } catch (e) { res(); } }); else ready = Promise.resolve();
    function lsAll() { try { return JSON.parse(localStorage.getItem(LS) || "{}"); } catch (e) { return {}; } }
    function plain(k, fn) { /* with no database: the browser's lock keeps the tabs apart */
      var go = function () { var o = memory ? MEM : lsAll(), v = o[k] === undefined ? null : JSON.parse(JSON.stringify(o[k])), r = fn(v); if (r.put !== undefined) { o[k] = r.put; if (!memory) try { localStorage.setItem(LS, JSON.stringify(o)); } catch (e) { return null; } } return r.out; };
      return !memory && W.navigator && W.navigator.locks ? W.navigator.locks.request(LS, function () { return go(); }) : Promise.resolve(go());
    }
    /* fn(value) answers {put, out}; the read and the write are one step */
    return { step: function (k, fn) { return ready.then(function () { if (!db) return plain(k, fn); return new Promise(function (res, rej) { var t = db.transaction("kv", "readwrite"), s = t.objectStore("kv"), g = s.get(k), out; g.onsuccess = function () { var r = fn(g.result ? g.result.v : null); out = r.out; if (r.put !== undefined) s.put({ k: k, v: r.put }); }; t.oncomplete = function () { res(out); }; t.onerror = t.onabort = function () { rej(t.error); }; }); }); } };
  }

  function attach(I, T) {
    var cfg = I.A.cfg.nums, N = { T: T, by: {}, list: cfg.list || [], st: cfg.store || { kind: "none" }, busy: {}, kept: Kept(I.ns, !!I.opts.memory), topAt: 0 };
    N.list.forEach(function (x) { N.by[x.f] = x; }); N.on = !I.opts.test && (N.st.kind === "supabase" || N.st.kind === "sheets") && /^https:\/\//.test(N.st.url || ""); if (I.opts.numlive) N.on = true;
    I.num = N; [["es", ES], ["fr", FR]].forEach(function (x) { Object.keys(x[1]).forEach(function (k) { T.words[x[0]][k] = x[1][k]; }); });
    if (N.on && !I.opts.numlive) setTimeout(function () { topUp(I); }, 1200);
  }
  function device(I) { return I.num.dev ? Promise.resolve(I.num.dev) : I.num.kept.step("device", function (v) { v = v || rid(); return { put: v, out: v }; }).then(function (v) { I.num.dev = v; return v; }); }
  function ask(I, fn, x, more) {
    var s = I.num.st, b = Object.assign({ p_counter: x.counter, p_prefix: x.prefix || "", p_digits: x.digits, p_start: x.start, p_yearly: !!x.yearly, p_tz: x.tz || "UTC", p_form: String(I.A.form.formid || ""), p_field: x.f }, more), h = { "Content-Type": "application/json" }, u = s.url.replace(/\/+$/, "");
    if (s.kind === "supabase") { u += "/rest/v1/rpc/rn_" + fn; h.apikey = s.key; if (!/^sb_/.test(s.key || "")) h.Authorization = "Bearer " + s.key; } else { b.action = "num_" + fn; if (s.key) b.token = s.key; h["Content-Type"] = "text/plain;charset=utf-8"; }
    return I.num.T.call("POST", u, 12000, JSON.stringify(b), h).then(function (r) {
      var j = null; try { j = JSON.parse(r.responseText); } catch (e) { } if (j && j.ok === 1) return j;
      var st = +r.status || 0; if (j && (j.why === "busy") || !st || st === 429 || st >= 500 || (st === 200 && !j)) return { net: 1 }; return { bad: 1, why: j && (j.why || j.code || j.error || j.message) || "status " + st };
    }, function () { return { net: 1 }; });
  }
  /* ---------- numbers set aside for no signal ---------- */
  function blockKey(x) { return ["block", x.counter.toLowerCase(), x.prefix || "", x.digits, x.yearly ? 1 : 0].join("|"); }
  function topUp(I) {
    var N = I.num; if (!N || !N.on || N.guest || !online() || N.topping || Date.now() < N.topAt) return Promise.resolve(); N.topping = true;
    return device(I).then(function (d) { var seen = {}; return N.list.reduce(function (p, x) { return p.then(function () {
      var k = blockKey(x), want = x.block === undefined ? 5 : +x.block; if (!want || seen[k]) return; seen[k] = 1;
      return N.kept.step(k, function (v) { return { out: v && v.free ? v.free.length : 0 }; }).then(function (n) {
        if (n > want / 2) return; return ask(I, "reserve", x, { p_device: d, p_count: Math.min(25, want - n) }).then(function (r) {
          if (!r.numbers) { N.topAt = Date.now() + 60000; return; }
          return N.kept.step(k, function (v) { var old = v && v.free && v.yr === r.yr ? v.free : []; return { put: { yr: r.yr || 0, free: old.concat(r.numbers) } }; });
        });
      });
    }); }, Promise.resolve()); }).then(function () { N.topping = false; }, function () { N.topping = false; N.topAt = Date.now() + 60000; });
  }
  function fromBlock(I, x) { var y = new Date().getFullYear(); return I.num.kept.step(blockKey(x), function (v) { if (!v || !v.free || !v.free.length || (x.yearly && v.yr !== y)) return { out: "" }; var n = v.free.shift(); return { put: v, out: n }; }); }

  /* ---------- a record's number ---------- */
  function put(I, rec, f, val, st) { rec.num = rec.num || {}; var o = rec.num[f] || {}; if (o.s === "off") { if (val) { st.n = val; o.keep = st; } return; } if (o.n && val && o.n !== val) st.was = o.n; else if (o.was) st.was = o.was; if (val) st.n = val; rec.num[f] = st; rec.data[f] = val; if (rec.numAsk) { delete rec.numAsk[f]; if (!Object.keys(rec.numAsk).length) delete rec.numAsk; } rec.title = I.num.T.title(I, rec); }
  /* writes it to the open record, and to the kept copy when there is one */
  function apply(I, rec, f, val, st) {
    var live = I.rec && I.rec.id === rec.id ? I.rec : null; put(I, rec, f, val, JSON.parse(JSON.stringify(st))); if (live && live !== rec) put(I, live, f, val, JSON.parse(JSON.stringify(st)));
    var ch = function (k) { put(I, k, f, val, JSON.parse(JSON.stringify(st))); }; return (I.store.edit ? I.store.edit(rec.id, ch) : I.store.get(rec.id).then(function (k) { if (k) { ch(k); return I.store.put(k); } })).then(function () { if (live) I.num.T.paint(I); });
  }
  function tell(I, was, now) { var t = I.num.T, w = function (s) { return t.tr(I, s); }; I.msgs.push([w("Record number changed"), was + " " + w("is now") + " " + now + ": " + w("that number already belongs to another record") + "."]); t.say(I); /* sending goes on while the person reads it */ }
  function take(I, rec, x) {
    var N = I.num, o = (rec.num || {})[x.f] || {}, have = o.s === "held" ? rec.data[x.f] : "";
    return device(I).then(function (d) { return ask(I, "take", x, { p_record: rec.id, p_device: d, p_have: have || "" }); }).then(function (r) {
      if (!r.number) return r; return apply(I, rec, x.f, r.number, { s: "done" }).then(function () { if (have && r.number !== have) tell(I, have, r.number); return r; });
    });
  }
  /* one ask at a time for each record and field */
  function once(I, rec, x, fn) { var B = I.num.busy, k = rec.id + "|" + x.f; if (B[k]) return B[k]; return (B[k] = fn().then(function (r) { delete B[k]; return r; }, function (e) { delete B[k]; throw e; })); }
  function give(I, rec, x) {
    return once(I, rec, x, function () {
      return (online() ? take(I, rec, x) : Promise.resolve({ net: 1 })).then(function (r) {
        if (r.number) { topUp(I); return r; } if (r.bad) { return apply(I, rec, x.f, "", { s: "wait", bad: String(r.why).slice(0, 120) }).then(function () { return r; }); }
        return fromBlock(I, x).then(function (n) { return apply(I, rec, x.f, n || "", n ? { s: "held" } : { s: "wait" }).then(function () { return r; }); });
      });
    });
  }
  function testNo(I) { var k = "tabapp-" + I.ns + "-testno", n = 0; try { n = +localStorage.getItem(k) || 0; localStorage.setItem(k, String(n + 1)); } catch (e) { n = I.num.t = (I.num.t || 0); I.num.t++; } return "TEST-" + pad(n + 1, 4); }
  /* a new record, also one copied from another: it never keeps the other one's number */
  function fresh(I) {
    var N = I.num, rec = I.rec; rec.num = {}; delete rec.numAsk;
    N.list.forEach(function (x) { rec.data[x.f] = ""; if (x.k) rec.data[x.k] = rec.id; if (!N.T.seen(I, x.f)) { rec.num[x.f] = { s: "off" }; if (x.k) rec.data[x.k] = "hidden"; } else if (!N.on) { var t = testNo(I); rec.data[x.f] = t; rec.num[x.f] = { s: "test", n: t }; } else rec.num[x.f] = { s: "wait" }; });
    if (N.on) return Promise.all(N.list.filter(function (x) { return x.when !== "send" && !N.guest && rec.num[x.f].s === "wait"; }).map(function (x) { return give(I, rec, x); })).catch(function () { }); return Promise.resolve();
  }
  /* a show rule hid the box, or brought it back: a hidden one has no number. Its own number waits for it, so switching back and forth uses up only one */
  function look(I) {
    var N = I.num, r = I.rec; if (!r || !r.num || I.ro || r.state !== "draft") return;
    N.list.forEach(function (x) {
      var o = r.num[x.f]; if (!o) return; var on = N.T.seen(I, x.f); if (on === (o.s !== "off")) return;
      if (!on) { r.num[x.f] = { s: "off", keep: r.data[x.f] ? o : null }; r.data[x.f] = ""; if (x.k) r.data[x.k] = "hidden"; return; }
      if (x.k) r.data[x.k] = r.id; if (o.keep && o.keep.n) { r.num[x.f] = o.keep; r.data[x.f] = o.keep.n; return; }
      if (!N.on) { var t = testNo(I); r.data[x.f] = t; r.num[x.f] = { s: "test", n: t }; return; } r.num[x.f] = { s: "wait" }; if (x.when !== "send" && !N.guest) give(I, r, x);
    });
  }
  /* a draft opened again: still pending ones ask again. A record from before the app had numbers has no rec.num, and is left alone */
  function open(I) { var N = I.num, r = I.rec; if (!N.on || N.guest || !r || !r.num) return; N.list.forEach(function (x) { var o = r.num[x.f]; if (o && o.s === "wait" && x.when !== "send" && r.state === "draft") give(I, r, x); }); }
  /* with a signal again: every kept record that waits for its number, or whose number isn't confirmed yet, in the order they were made */
  function catchUp(I) {
    var N = I.num; if (!N.on || N.guest || !online()) return Promise.resolve(); var stop = false;
    return I.store.all().then(function (L) {
      return L.filter(function (r) { return r.num; }).sort(function (a, b) { return a.created < b.created ? -1 : 1; }).reduce(function (p, r) { return N.list.reduce(function (p2, x) { return p2.then(function () {
        var o = r.num[x.f]; if (stop || !o || !/^(wait|held|late)$/.test(o.s) || (o.s === "wait" && (x.when === "send" || r.state === "outbox"))) return;
        return once(I, r, x, function () { return take(I, r, x); }).then(function (a) { if (a.net) stop = true; });
      }); }, p); }, Promise.resolve());
    }).then(function () { return topUp(I); });
  }
  /* before a record goes out. Answers true to send it now, or false to keep it waiting for the counter */
  function before(I, r) {
    var N = I.num, go = true; if (!r.num) return Promise.resolve(true);
    /* a guest never asks the counter. The record says which boxes need a number, and gets them in the same step that takes it in */
    if (r.guest && N.on && N.st.same) { N.list.forEach(function (x) { var o = r.num[x.f]; if (o && (o.s === "wait" || o.s === "held")) { r.data[x.f] = ""; r.num[x.f] = { s: "wait" }; r.numAsk = r.numAsk || {}; r.numAsk[x.f] = { counter: x.counter }; } }); return Promise.resolve(true); }
    return N.list.reduce(function (p, x) { return p.then(function () {
      var o = r.num[x.f]; if (!go || !o || o.s === "done" || o.s === "test" || o.s === "late" || o.s === "off") return;
      if (!N.on) { return; }
      return (N.busy[r.id + "|" + x.f] || Promise.resolve()).then(function () { return I.store.get(r.id); }).then(function (k) { if (k && k.num && k.num[x.f]) { r.num = k.num; r.data[x.f] = k.data[x.f]; } o = r.num[x.f]; if (o.s === "done") return; if (!online()) { go = false; return; }
        return once(I, r, x, function () { return take(I, r, x); }).then(function (a) {
          /* the table that takes the record can number it on arrival only when the counter is beside it. Otherwise the record waits longer, safe on the phone */
          if (a.number) return; if ((r.numTries = (r.numTries || 0) + 1) < (!N.st.same ? 40 : a.net ? 8 : 1)) { go = false; return; }
          /* the counter isn't set up right: the record goes out all the same, with a note that lets the store number it */
          r.numAsk = r.numAsk || {}; r.numAsk[x.f] = { counter: x.counter, prefix: x.prefix || "", digits: x.digits, start: x.start, yearly: !!x.yearly, tz: x.tz || "UTC" }; r.data[x.f] = ""; r.num[x.f] = { s: "late", bad: String(a.why || "no answer").slice(0, 120) };
        }); });
    }); }, Promise.resolve()).then(function () { if (!go) r.error = N.T.tr(I, "Waiting for its record number"); return go; });
  }
  /* the line under the field */
  function note(I, c) {
    var N = I.num, x = N.by[c.groupPath], r = I.rec, o = r && r.num && r.num[c.groupPath], w = function (s) { return N.T.tr(I, s); }, s = ""; if (!x || !o) return "";
    if (o.s === "test") s = w("Real numbers start once the counter is set up."); else if (o.s === "held") s = w("Set aside for this phone. Confirmed when it is sent."); else if (o.bad) s = w("The counter isn't set up right, so there is no number yet. Your record is safe.") + " (" + o.bad + ")";
    else if (o.s === "wait") s = x.when === "send" || N.guest ? w("The number is given when you send.") : N.busy[r.id + "|" + x.f] && online() ? w("Getting the next number...") : w("The number comes when there is a signal.");
    if (o.was) s = w("Was") + " " + o.was + ": " + w("that number already belongs to another record") + "."; return s ? '<div class="hp ta-numnote" role="status">' + N.T.esc(s) + "</div>" : "";
  }
  /* what headings and the record list show while it is pending */
  function shown(I, r) { if (!r.num) return r.data; var d = null; I.num.list.forEach(function (x) { if (r.num[x.f] && r.num[x.f].s !== "off" && !r.data[x.f]) { d = d || Object.assign({}, r.data); d[x.f] = I.num.T.tr(I, "Number pending"); } }); return d || r.data; }
  /* the button on the form, for a number that is still pending */
  function askNow(I) { var N = I.num, r = I.rec; if (!N.on || N.guest || !r || !r.num) return; N.list.forEach(function (x) { var o = r.num[x.f]; if (o && o.s === "wait") give(I, r, x); }); N.T.paint(I); }
  return { look: look, askNow: askNow, attach: attach, fresh: fresh, open: open, catchUp: catchUp, before: before, note: note, shown: shown, topUp: topUp, has: function (I, f) { return !!(I.num && I.num.by[f]); } };
})(typeof window !== "undefined" ? window : globalThis);
if (typeof module !== "undefined") module.exports = TABNUM;
