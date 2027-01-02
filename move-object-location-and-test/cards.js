/* ---------- The lists on the home screen (Drafts, Waiting to send, Sent) as cards ----------
   Each card shows the answers picked in the builder: a title, a second line, up to three details, a small photo, a colored tag, how long ago
   it was started and how much is filled in. People can search, filter and sort. A card is worked out from the record's answers each time the
   list is drawn, so records made before a change show it too, and nothing in a record is changed here.
   cfg.cards = {t: [fields] (none: the record's own title), s: [fields], d: [fields], pic: field, tag: {f, c: {value: color}} or
     {r: [{f, op: "filled" | "empty" | "is", v, say, c}], el: {say, c}}, flt: [fields, "*day", "*tag"], srt: [fields], st: the order it starts with, find, so, age, prog}
   Used by the finished app and by the builder's preview (e131_cards.js). How it all works: gen/cards/README.md */
var TABCARDS = (function () {
  "use strict";
  var W = typeof window !== "undefined" ? window : globalThis, STEP = 30;
  var WORDS = {
    es: { "Search these records": "Buscar en estos registros", "Search": "Buscar", "Clear the search": "Borrar la b\u00fasqueda", "Sort by": "Ordenar por", "Last changed first": "Cambiados hace poco primero", "Newest first": "M\u00e1s nuevos primero", "Oldest first": "M\u00e1s antiguos primero", "A to Z": "De la A a la Z", "soonest first": "lo m\u00e1s pronto primero", "latest first": "lo m\u00e1s tarde primero", "lowest first": "de menor a mayor", "highest first": "de mayor a menor", "More filters": "M\u00e1s filtros", "Fewer filters": "Menos filtros", "Show everything": "Mostrar todo", "Nothing matches.": "Nada coincide.", "Showing %n of %d": "Se muestran %n de %d", "Not filled in": "Sin llenar", "Status": "Estado", "Started": "Iniciado", "Earlier": "Antes", "Today": "Hoy", "Tomorrow": "Ma\u00f1ana", "Yesterday": "Ayer", "Later": "Despu\u00e9s", "More": "M\u00e1s", "Fewer": "Menos", "Show %n more": "Mostrar %n m\u00e1s", "Started just now": "Iniciado ahora mismo", "Started %n min ago": "Iniciado hace %n min", "Started %n hr ago": "Iniciado hace %n h", "%n% filled in": "%n% lleno", "of": "de", "Number pending": "N\u00famero pendiente" },
    fr: { "Search these records": "Chercher dans ces fiches", "Search": "Chercher", "Clear the search": "Effacer la recherche", "Sort by": "Trier par", "Last changed first": "Modifi\u00e9es r\u00e9cemment d'abord", "Newest first": "Plus r\u00e9centes d'abord", "Oldest first": "Plus anciennes d'abord", "A to Z": "De A \u00e0 Z", "soonest first": "le plus t\u00f4t d'abord", "latest first": "le plus tard d'abord", "lowest first": "du plus petit au plus grand", "highest first": "du plus grand au plus petit", "More filters": "Plus de filtres", "Fewer filters": "Moins de filtres", "Show everything": "Tout afficher", "Nothing matches.": "Rien ne correspond.", "Showing %n of %d": "%n sur %d affich\u00e9es", "Not filled in": "Non rempli", "Status": "Statut", "Started": "Commenc\u00e9e", "Earlier": "Avant", "Today": "Aujourd'hui", "Tomorrow": "Demain", "Yesterday": "Hier", "Later": "Plus tard", "More": "Plus", "Fewer": "Moins", "Show %n more": "En afficher %n de plus", "Started just now": "Commenc\u00e9e \u00e0 l'instant", "Started %n min ago": "Commenc\u00e9e il y a %n min", "Started %n hr ago": "Commenc\u00e9e il y a %n h", "%n% filled in": "%n% rempli", "of": "sur", "Number pending": "Num\u00e9ro en attente" }
  };
  /* the tag's colors: background, words, edge. Each reads by itself, so they stay the same in every theme (data-kx) */
  var COLORS = { green: ["#D7F2DF", "#0B4A22", "#1B7F3B"], blue: ["#DCE9FC", "#0E3A75", "#1F63D6"], amber: ["#FFEBB8", "#573A00", "#A86E00"], red: ["#FBDDDC", "#7A1210", "#C62828"], purple: ["#E9DFFA", "#42207A", "#7A4BC2"], gray: ["#E6E9ED", "#30363D", "#6B7480"] };
  function esc(s) { return String(s === undefined || s === null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function one(s, n) { s = String(s).replace(/[\u0000-\u0020\u00a0]+/g, " ").trim(); return s.length > n ? s.slice(0, n - 1).trim() + "\u2026" : s; }
  function none(v) { return v === undefined || v === null || (typeof v === "object" ? !Array.isArray(v) || !v.length : String(v).trim() === ""); }

  /* ---------- times, on this phone's clock and in the way it writes them ---------- */
  function two(n) { return (n < 10 ? "0" : "") + n; }
  function dayNo(D) { return Math.round(Date.UTC(D.getFullYear(), D.getMonth(), D.getDate()) / 864e5); }
  function fmt(lang, o, D) { var loc = lang; try { if (typeof TABTIME !== "undefined") loc = TABTIME.locale(lang); return new Intl.DateTimeFormat(loc || [], o).format(D).replace(/[\u202f\u00a0]/g, " "); } catch (e) { return ""; } }
  function hour(D, lang) { return fmt(lang, { hour: "numeric", minute: "2-digit" }, D) || two(D.getHours()) + ":" + two(D.getMinutes()); }
  function date(D, lang) { var o = { month: "short", day: "numeric" }; if (D.getFullYear() !== new Date().getFullYear()) o.year = "numeric"; return fmt(lang, o, D) || D.getFullYear() + "-" + two(D.getMonth() + 1) + "-" + two(D.getDate()); }
  /* "Today, 3:52 PM", "Yesterday, 9:10 AM", "Dec 24, 3:52 PM" */
  function when(iso, lang, say) { var D = new Date(iso); if (!iso || isNaN(D)) return ""; var n = dayNo(new Date()) - dayNo(D); return (n === 0 ? say("Today") : n === 1 ? say("Yesterday") : date(D, lang)) + ", " + hour(D, lang); }
  function ago(iso, lang, say, now) { var D = new Date(iso), n = Math.floor(((now || Date.now()) - D) / 6e4); if (!iso || isNaN(D)) return ""; return n < 1 ? say("Started just now") : n < 60 ? say("Started %n min ago").replace("%n", n) : n < 1440 ? say("Started %n hr ago").replace("%n", Math.floor(n / 60)) : say("Started") + " " + when(iso, lang, say).replace(/^(Today|Yesterday|Hoy|Ayer|Hier|Aujourd)/, function (m) { return m.toLowerCase(); }); }

  /* ---------- one answer, as words, as a point in time, and as what a filter goes by ---------- */
  function kind(c) { var t = c && c.type || "text"; if (/^(photo|signature|audio|video|file|barcodeimage)$/.test(t)) return "media"; if (c && c.list && c.list.length) return "list"; if (t === "timenow") return c.settings && c.settings.countdownduration ? "text" : "time"; if (/^(datetime|datewithzone)$/.test(t)) return "time"; if (t === "date") return "date"; if (/^(number|integer|signed|decimal|currency|percent|stepper|slider|stopwatch)$/.test(t)) return "num"; return "text"; }
  function multi(c) { var m = c.settings && c.settings.multi; return m === true || m === "true" || m === 1 || m === "Y"; }
  function clock(v, base) { var D, m, s = String(v).trim(); if (/^\d{4}-\d\d-\d\dT\d\d:\d\d(:\d\d(\.\d+)?)?$/.test(s)) { D = new Date(s); return isNaN(D) ? null : D; } if (typeof TABTIME !== "undefined" && (m = TABTIME.read(s, base))) return new Date(m.y, m.mo - 1, m.d, m.h, m.mi); return null; }
  function calDay(v) { var s = String(v).trim(), m = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(s), D; if (m) D = new Date(+m[1], +m[2] - 1, +m[3], 12); else if ((m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})/.exec(s))) D = new Date(+m[3], +m[1] - 1, +m[2], 12); return D && !isNaN(D) ? D : null; }
  function parts(c, v) { var s = String(v); if (!multi(c) || (c.list || []).some(function (x) { return x && String(x.value) === s; })) return [s]; return s.split(",").map(function (x) { return x.trim(); }).filter(Boolean); }
  /* a choice's words for the value that was saved */
  function choice(c, v, E) { var L = c.list || [], i; for (i = 0; i < L.length; i++) if (L[i] && String(L[i].value) === v) return one(E.plain(L[i].text === undefined || L[i].text === "" ? v : L[i].text) || v, 80); return one(v, 80); }
  function text(c, v, E, base) {
    if (none(v) || typeof v === "object" || /^(data|blob):/.test(String(v))) return ""; var k = kind(c), D, n;
    if (k === "media") return ""; if (k === "list") return parts(c, v).map(function (x) { return choice(c, x, E); }).join(", ");
    if (k === "date" && (D = calDay(v))) { n = dayNo(D) - dayNo(new Date()); return n === 0 ? E.say("Today") : n === 1 ? E.say("Tomorrow") : n === -1 ? E.say("Yesterday") : date(D, E.lang); }
    if (k === "time" && (D = clock(v, base))) return dayNo(D) === dayNo(new Date()) ? hour(D, E.lang) : date(D, E.lang) + ", " + hour(D, E.lang);
    if (c.type === "currency" && /^-?[\d,]*\.?\d+$/.test(String(v).trim())) { n = parseFloat(String(v).replace(/,/g, "")); return (n < 0 ? "-$" : "$") + Math.abs(n).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
    if (E.show && (n = E.show(c, v)) !== null) return n; return one(v, 140);
  }
  /* every value a field has in a record: one, or one for each row of its repeating group */
  function vals(E, d, f) { var L = vals0(E, d, f), c = E.fields[f]; return E.zoneL && E.zoneL[f] ? L.map(function (v) { return TABZONE.tidy(c, v, E.plain); }) : L; } /* a spot on a diagram, saved with a number in front by an older app */
  function vals0(E, d, f) { var g = E.groupOf[f]; if (!g) return none(d[f]) || typeof d[f] === "object" ? [] : [d[f]]; return (Array.isArray(d[g]) ? d[g] : []).map(function (r) { return r && r[f]; }).filter(function (v) { return !none(v) && typeof v !== "object"; }); }
  function words(E, d, f, base) { var c = E.fields[f], seen = {}, L; if (!c) return ""; L = vals(E, d, f).map(function (v) { return text(c, v, E, base); }).filter(function (s) { if (!s || seen[s]) return false; seen[s] = 1; return true; }); return L.length > 2 ? L.slice(0, 2).join(", ") + " +" + (L.length - 2) : L.join(", "); }
  function label(E, f) { var c = E.fields[f]; return c ? one(E.plain(c.text || "") || f, 40).replace(/\s*[:*]+$/, "") : f; }

  /* ---------- the tag ---------- */
  function tagOf(cfg, E, d, draft) {
    var t = cfg.tag, i, r, v, c; if (!t) return null;
    if (t.f) { c = E.fields[t.f]; v = c ? vals(E, d, t.f) : []; if (!v.length) return null; v = c.list && c.list.length ? parts(c, v[0]) : [String(v[0])]; var s = words(E, d, t.f); return s ? { say: one(s, 32), c: (t.c || {})[v[0]] || "gray" } : null; }
    for (i = 0; i < (t.r || []).length; i++) { r = t.r[i]; c = E.fields[r.f]; if (!c) continue; var has = c.type === "photo" || kind(c) === "media" ? media(E, d, r.f) !== "" : vals(E, d, r.f).length > 0; if (r.op === "empty" ? !has : r.op === "is" ? vals(E, d, r.f).some(function (x) { return parts(c, x).some(function (y) { return y.toLowerCase() === String(r.v).toLowerCase(); }); }) : has) return r.say ? { say: one(E.plain(r.say), 32), c: r.c || "gray" } : null; }
    /* what is left over, like In progress, is only true of a draft */
    return draft && t.el && t.el.say ? { say: one(E.plain(t.el.say), 32), c: t.el.c || "gray" } : null;
  }
  function media(E, d, f) { var g = E.groupOf[f], L = g ? (Array.isArray(d[g]) ? d[g] : []).map(function (r) { return r && r[f]; }) : [d[f]]; return L.filter(function (v) { return typeof v === "string" && v.trim() !== ""; })[0] || ""; }

  /* ---------- one record as a card: words only, so a long list stays light ----------
     E: {fields, groupOf, lang, plain(text), say(word), title(rec), num(rec)} */
  function card(cfg, E, r) {
    if (!r.data) r = Object.assign({}, r, { data: {} }); var d = r.data, made = new Date(r.created || r.updated || 0), base = isNaN(made) ? undefined : made, join = function (L, sep) { return (L || []).map(function (f) { return words(E, d, f, base); }).filter(Boolean).join(sep); };
    var o = { id: r.id, st: r.state, up: r.updated || "", made: r.created || r.updated || "", sent: r.sent || "", status: r.status || "", err: r.error || "", sys: E.sys ? E.sys(r) : "", num: one(E.num(r) || "", 40), f: {}, k: {} };
    o.t = one((cfg.t || []).length ? join(cfg.t, ", ") : E.title(r), 120) || o.num || one(E.title(r), 120) || String(r.id);
    if (o.num && o.t.indexOf(o.num) >= 0) o.num = ""; o.s = one(join(cfg.s, " \u00b7 "), 160);
    o.d = (cfg.d || []).map(function (f) { return [label(E, f), words(E, d, f, base)]; }).filter(function (x) { return x[1]; });
    o.tag = tagOf(cfg, E, d, r.state === "draft"); o.pic = !!cfg.pic && /^data:image\//.test(media(E, d, cfg.pic));
    (cfg.flt || []).forEach(function (f) { o.f[f] = facet(E, d, f, o, base); });
    (cfg.srt || []).forEach(function (f) { o.k[f] = rank(E, d, f, base); });
    o.hay = [o.t, o.num, o.s, o.status, o.tag ? o.tag.say : ""].concat(o.d.map(function (x) { return x[1]; })).join(" \n ").toLowerCase(); return o;
  }
  /* what a filter can go by: [key, words]. Days fall into a few boxes, words that differ only in capitals are one */
  function facet(E, d, f, o, base) {
    if (f === "*tag") return o.tag ? [[o.tag.say.toLowerCase(), o.tag.say]] : [["", E.say("Not filled in")]];
    if (f === "*day") { var D = new Date(o.made); return isNaN(D) ? [] : [box(D, E)]; }
    var c = E.fields[f], k, L, seen = {}; if (!c) return []; k = kind(c); L = vals(E, d, f); if (!L.length) return [["", E.say("Not filled in")]]; var out = [];
    L.forEach(function (v) { (k === "list" ? parts(c, v) : [v]).forEach(function (x) { var D = k === "date" ? calDay(x) : k === "time" ? clock(x, base) : null, p = D ? box(D, E) : [String(x).trim().toLowerCase().slice(0, 80), k === "list" ? choice(c, x, E) : text(c, x, E, base)]; if (p[1] && !seen[p[0]]) { seen[p[0]] = 1; out.push(p); } }); }); return out;
  }
  function box(D, E) { var n = dayNo(D) - dayNo(new Date()); return n < 0 ? ["!1", E.say("Earlier")] : n === 0 ? ["!2", E.say("Today")] : n === 1 ? ["!3", E.say("Tomorrow")] : ["!4", E.say("Later")]; }
  function rank(E, d, f, base) {
    var c = E.fields[f], k, L; if (!c) return null; k = kind(c); L = vals(E, d, f).map(function (v) { var D; if (k === "date" || k === "time") { D = k === "date" ? calDay(v) : clock(v, base); return D ? +D : null; } if (k === "num") { D = parseFloat(String(v).replace(/[,$%\s]/g, "")); return isNaN(D) ? null : D; } if (k === "list") { D = (c.list || []).map(function (x) { return String(x && x.value); }).indexOf(parts(c, v)[0]); return D < 0 ? null : D; } return null; }).filter(function (x) { return x !== null; });
    return L.length ? Math.min.apply(null, L) : null;
  }

  /* ---------- search, filter, sort. st: {q, f: {field: [keys]}, s} ---------- */
  function hit(o, st, skip) {
    var q = String(st.q || "").toLowerCase().split(/\s+/).filter(Boolean); if (q.some(function (w) { return o.hay.indexOf(w) < 0; })) return false;
    return Object.keys(st.f || {}).every(function (f) { var on = st.f[f] || []; return f === skip || !on.length || (o.f[f] || []).some(function (p) { return on.indexOf(p[0]) >= 0; }); });
  }
  function order(L, s, lang) {
    var A = L.slice(), cmp = function (a, b) { return a < b ? -1 : a > b ? 1 : 0; }, late = function (a, b) { return cmp(b.up, a.up); }, m = /^([fd]):(.+)$/.exec(s || "");
    if (m) return A.sort(function (a, b) { var x = a.k[m[2]], y = b.k[m[2]]; if (x === undefined) x = null; if (y === undefined) y = null; if (x === null || y === null) return x === y ? late(a, b) : x === null ? 1 : -1; return (m[1] === "f" ? x - y : y - x) || late(a, b); });
    if (s === "new") return A.sort(function (a, b) { return cmp(b.made, a.made); }); if (s === "old") return A.sort(function (a, b) { return cmp(a.made, b.made); });
    if (s === "az") { var co = null; try { co = new Intl.Collator(lang, { numeric: true, sensitivity: "base" }); } catch (e) { } return A.sort(function (a, b) { return (co ? co.compare(a.t, b.t) : cmp(a.t.toLowerCase(), b.t.toLowerCase())) || late(a, b); }); }
    return A.sort(late);
  }
  function sorts(cfg, E) {
    var L = [["chg", E.say("Last changed first")], ["new", E.say("Newest first")], ["old", E.say("Oldest first")], ["az", E.say("A to Z")]];
    (cfg.srt || []).forEach(function (f) { var c = E.fields[f], k = c && kind(c), l; if (!c) return; l = label(E, f); if (k === "list") { L.push(["f:" + f, l]); return; } L.push(["f:" + f, l + ", " + E.say(k === "num" ? "lowest first" : "soonest first")], ["d:" + f, l + ", " + E.say(k === "num" ? "highest first" : "latest first")]); }); return L;
  }
  function known(cfg, E, s) { return sorts(cfg, E).some(function (x) { return x[0] === s; }) ? s : ""; }
  /* a filter's choices with how many records each would show, given the search and the other filters. One that is on stays, so it can be taken off */
  function choices(C, st, f, said) {
    var by = {}, on = (st.f || {})[f] || []; C.forEach(function (o) { (o.f[f] || []).forEach(function (p) { if (!by[p[0]]) by[p[0]] = { k: p[0], t: p[1], n: 0 }; if (hit(o, st, f)) by[p[0]].n++; }); });
    on.forEach(function (k) { if (!by[k]) by[k] = { k: k, t: said && said[f + "|" + k] || k.replace(/^!\d$/, "") || "\u2013", n: 0 }; });
    var L = Object.keys(by).map(function (k) { return by[k]; }); L.sort(function (a, b) { if (a.k === "" || b.k === "") return a.k === "" ? 1 : -1; if (a.k[0] === "!" && b.k[0] === "!") return a.k < b.k ? -1 : 1; return String(a.t).localeCompare(String(b.t), undefined, { numeric: true, sensitivity: "base" }); }); return L;
  }

  /* ---------- drawing ---------- */
  function pill(t) { var k = COLORS[t.c] || COLORS.gray; return '<span class="tc-tag" data-kx="1" style="background-color:' + k[0] + ";color:" + k[1] + ";border:1px solid " + k[2] + '">' + esc(t.say) + "</span>"; }
  function small(cfg, E, o, now) { var t = o.st === "draft" && cfg.age ? ago(o.made, E.lang, E.say, now) : when(o.st === "sent" && o.sent ? o.sent : o.up, E.lang, E.say); return '<span class="rd">' + (o.num ? "<b>" + esc(o.num) + "</b> &middot; " : "") + '<span class="tc-ago"' + (o.st === "draft" && cfg.age ? ' data-made="' + esc(o.made) + '" title="' + esc(when(o.made, E.lang, E.say)) + '"' : "") + ">" + esc(t) + "</span>" + (o.status ? " &middot; " + esc(o.status) : "") + (o.st === "outbox" && o.err ? '<br><span class="re">' + esc(o.err) + "</span>" : "") + "</span>" + (o.sys || ""); }
  function bar(p, E) { return '<span class="tc-prog" role="img" aria-label="' + esc(E.say("%n% filled in").replace("%n", p)) + '"><i><u style="width:' + p + '%"></u></i><b>' + p + "%</b></span>"; }
  /* o a card, x: {pics: the list has photos, pic: a small picture when it is ready, pct: how much is filled in, now} */
  function cardHtml(cfg, E, o, x) {
    x = x || {}; return '<button type="button" class="ta-rec tc" data-open="' + esc(o.id) + '">' + (x.pics ? '<span class="tc-ph' + (x.pic ? " on" : "") + '"' + (o.pic && !x.pic ? ' data-tcp="' + esc(o.id) + '"' : "") + ' aria-hidden="true">' + (x.pic ? '<img src="' + esc(x.pic) + '" alt="">' : esc((/[^\s"'(#.\-]/.exec(o.t) || [""])[0].toUpperCase())) + "</span>" : "") +
      '<span class="tc-m"><span class="tc-h"><span class="rt">' + esc(o.t) + "</span>" + (o.tag ? pill(o.tag) : "") + "</span>" + (o.s ? '<span class="tc-s">' + esc(o.s) + "</span>" : "") + (o.d.length ? '<span class="tc-d">' + o.d.map(function (p) { return "<span>" + esc(p[0]) + ": <b>" + esc(p[1]) + "</b></span>"; }).join("") + "</span>" : "") + small(cfg, E, o, x.now) +
      (cfg.prog && o.st === "draft" ? '<span class="tc-pr" data-tcq="' + esc(o.id) + '">' + (x.pct === undefined || x.pct === null ? "" : bar(x.pct, E)) + "</span>" : "") + "</span></button>";
  }
  function name(cfg, E, f) { return f === "*day" ? E.say("Started") : f === "*tag" ? cfg.tag && cfg.tag.f ? label(E, cfg.tag.f) : E.say("Status") : label(E, f); }
  function active(st) { return Object.keys(st.f || {}).reduce(function (n, f) { return n + (st.f[f] || []).length; }, 0); }
  function toolsHtml(cfg, E, C, st) {
    var h = "", L; if (cfg.find) h += '<div class="tc-find"><input type="text" class="ta-in tc-q" inputmode="search" enterkeyhint="search" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="' + esc(E.say("Search")) + '" aria-label="' + esc(E.say("Search these records")) + '" value="' + esc(st.q || "") + '"><button type="button" class="tc-x" data-tc="q" aria-label="' + esc(E.say("Clear the search")) + '"' + (st.q ? "" : " hidden") + ">&#10005;</button></div>";
    if (cfg.so) { L = sorts(cfg, E); h += '<label class="tc-sort"><span>' + esc(E.say("Sort by")) + '</span><select class="ta-in tc-o">' + L.map(function (x) { return '<option value="' + esc(x[0]) + '"' + (x[0] === st.s ? " selected" : "") + ">" + esc(x[1]) + "</option>"; }).join("") + "</select></label>"; }
    if ((cfg.flt || []).length) h += '<div class="tc-fl">' + filtersHtml(cfg, E, C, st) + "</div>"; return h;
  }
  function filtersHtml(cfg, E, C, st) {
    var rows = (cfg.flt || []).map(function (f) { if (f.charAt(0) !== "*" && !E.fields[f]) return ""; var L = choices(C, st, f, st.said), sel = (st.f || {})[f] || [], more = (st.more || {})[f], M = L; if (L.length < 2 && !sel.length) return "";
      if (L.length > 7 && !more) M = L.filter(function (x) { return sel.indexOf(x.k) >= 0; }).concat(L.filter(function (x) { return sel.indexOf(x.k) < 0; }).sort(function (a, b) { return b.n - a.n; })).slice(0, 6);
      return ['<div class="tc-row" role="group" aria-label="' + esc(name(cfg, E, f)) + '"><span class="tc-l">' + esc(name(cfg, E, f)) + '</span><span class="tc-cs">' + M.map(function (x) { var y = sel.indexOf(x.k) >= 0; return '<button type="button" class="tc-c' + (y ? " on" : "") + '" aria-pressed="' + y + '" data-tc="f" data-f="' + esc(f) + '" data-k="' + esc(x.k) + '">' + (y ? '<span aria-hidden="true">&#10003; </span>' : "") + esc(x.t) + " <small>" + x.n + "</small></button>"; }).join("") + (L.length > 7 ? '<button type="button" class="tc-c tc-mo" data-tc="more" data-f="' + esc(f) + '">' + esc(more ? E.say("Fewer") : E.say("More") + " (" + (L.length - M.length) + ")") + "</button>" : "") + "</span></div>", sel.length > 0]; }).filter(Boolean);
    /* the first filter is always up, and so is one that is in use. The others wait behind a button where there is little room */
    var show = rows.filter(function (r, i) { return !st.shut || !i || r[1]; }); if (!rows.length) return "";
    return show.map(function (r) { return r[0]; }).join("") + (rows.length > 1 && (!st.shut || show.length < rows.length) ? '<div class="tc-fh"><button type="button" class="tc-t" data-tc="open" aria-expanded="' + !st.shut + '">' + esc(E.say(st.shut ? "More filters" : "Fewer filters")) + (st.shut ? " (" + (rows.length - show.length) + ")" : "") + "</button></div>" : "");
  }

  /* ---------- in the finished app ----------
     T: {tr, words, plain, title, interp, ctx, unused} from rt_app.js */
  function attach(I, T) {
    var cfg = I.A.cfg.cards, X = { cfg: cfg, C: [], thumbs: {}, pct: {}, lim: {} }, E = null, ST = null, who = null, sig = "", KEY = "tabapp-" + I.ns + "-cards"; I.cards = X;
    ["es", "fr"].forEach(function (l) { Object.keys(WORDS[l]).forEach(function (k) { if (!T.words[l][k]) T.words[l][k] = WORDS[l][k]; }); });
    function say(s) { return T.tr(I, s); }
    (I.opts.recs || []).forEach(function (r) { I.store.put(r); }); /* made-up records, when the builder shows the lists */
    function env() { var lang = I.A.cfg.lang || "en", mem = {}; return { sys: function (r) { return I.sys && r.state === "sent" ? I.sys.line(r) : ""; }, show: function (c, v) { return I.sh ? I.sh.text(c, v) : null; }, fields: I.fields, groupOf: I.groupOf, zoneL: I.zoneL, lang: lang, say: say, plain: function (t) { t = String(t); return Object.prototype.hasOwnProperty.call(mem, t) ? mem[t] : (mem[t] = T.plain(t, lang)); }, title: function (r) { return T.title(I, Object.keys(I.zoneL || {}).length && r.data ? Object.assign({}, r, { data: TABZONE.record(r.data, I.zoneL, I.fields, I.groupOf, function (t) { return T.plain(t, "en"); }, true) }) : r); }, num: function (r) { if (!I.num) return ""; var x = I.num.list[0], v = x && W.TABNUM.shown(I, r)[x.f]; return none(v) || typeof v === "object" ? "" : String(v); } }; }

    /* what this person picked last, kept on this phone. The search isn't kept: words nobody remembers typing would hide records */
    function me() { return I.acc && I.acc.me ? I.acc.me.email : I.user || ""; }
    function all() { if (I.opts.memory || I.opts.test) return X.mem || {}; try { return JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { return X.mem || {}; } }
    function load() { var w = me(); if (ST && who === w) return; var o = all()["u:" + w] || {}, f = {}; who = w; (cfg.flt || []).forEach(function (k) { if (o.f && Array.isArray(o.f[k]) && o.f[k].length) f[k] = o.f[k].map(String); }); ST = { q: "", f: f, said: o.said || {}, s: known(cfg, E, o.s) || known(cfg, E, cfg.st) || "chg", shut: o.shut === undefined ? !((W.innerWidth || 0) >= 700) : !!o.shut, more: {} }; X.lim = {}; }
    function keep() { var o = all(); o["u:" + who] = { f: ST.f, s: ST.s === (known(cfg, E, cfg.st) || "chg") ? "" : ST.s, shut: ST.shut ? 1 : 0, said: ST.said }; X.mem = o; if (I.opts.memory || I.opts.test) return; try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) { } }
    X.state = function () { return ST; };

    function lists() {
      var D = [["draft", "Drafts"], ["outbox", "Waiting to send"], ["sent", "Sent"]], tot = 0, vis = 0, pics = X.C.some(function (o) { return o.pic; }), now = Date.now(), busy = !!(ST.q.trim() || active(ST));
      var h = D.map(function (s) {
        var A = X.C.filter(function (o) { return o.st === s[0]; }), L = order(A.filter(function (o) { return hit(o, ST); }), ST.s, E.lang), n = X.lim[s[0]] || STEP, more = L.length - n; tot += A.length; vis += L.length;
        return "<h4>" + esc(say(s[1])) + " (" + (busy && A.length ? L.length + " " + esc(say("of")) + " " : "") + A.length + ")" + (s[0] === "outbox" && A.length ? ' <button type="button" class="ta-link" data-a="flush">' + esc(say("Send now")) + "</button>" : "") + "</h4>" + (L.length ? L.slice(0, n).map(function (o) { return cardHtml(cfg, E, o, { pics: pics, pic: X.thumbs[o.id + "|" + o.up], pct: X.pct[o.id + "|" + o.up], now: now }); }).join("") : '<div class="ta-none">' + esc(say(A.length ? "Nothing matches." : "Nothing here yet.")) + "</div>") + (more > 0 ? '<button type="button" class="tc-more" data-tc="next" data-s="' + s[0] + '">' + esc(say("Show %n more").replace("%n", Math.min(STEP, more))) + "</button>" : "");
      }).join("");
      return { h: h, note: busy ? '<span role="status">' + esc((vis ? "" : say("Nothing matches.") + " ") + say("Showing %n of %d").replace("%n", vis).replace("%d", tot)) + '</span> <button type="button" class="tc-t" data-tc="all">' + esc(say("Show everything")) + "</button>" : "" };
    }
    function tools() { return X.C.length > 1 || active(ST) || ST.q ? toolsHtml(cfg, E, X.C, ST) : ""; }
    /* L: every record on this phone. Gives the page's middle part */
    X.html = function (L) { E = env(); load(); X.C = L.map(function (r) { try { return card(cfg, E, r); } catch (e) { return { id: r.id, st: r.state, up: r.updated || "", made: r.created || "", sent: r.sent || "", t: r.title || r.id, num: "", s: "", d: [], f: {}, k: {}, tag: null, pic: false, status: r.status || "", err: r.error || "", hay: String(r.title || "").toLowerCase() }; } }); var x = lists(), t = tools(); return (t ? '<div class="tc-bar">' + t + "</div>" : "") + '<div class="tc-note"' + (x.note ? "" : " hidden") + ">" + x.note + '</div><div class="tc-lists">' + x.h + "</div>"; };
    function q(s) { return I.el.querySelector(s); }
    function back(a) { if (!a || document.activeElement && document.activeElement !== document.body && I.el.contains(document.activeElement)) return; var b = [].filter.call(I.el.querySelectorAll("[data-tc]"), function (e) { return e.dataset.tc === a.tc && (e.dataset.f || "") === (a.f || "") && (e.dataset.k || "") === (a.k || ""); })[0]; if (b) b.focus({ preventScroll: true }); }
    /* draws the filters and the lists again. The search box is left alone, so the phone's keyboard stays open */
    function again() { var x = lists(), l = q(".tc-lists"), n = q(".tc-note"), f = q(".tc-fl"), c = q('[data-tc="q"]'), a = document.activeElement, d = a && a.dataset && a.dataset.tc && I.el.contains(a) ? { tc: a.dataset.tc, f: a.dataset.f, k: a.dataset.k } : null; if (!l) return; l.innerHTML = x.h; n.hidden = !x.note; n.innerHTML = x.note; if (f) f.innerHTML = filtersHtml(cfg, E, X.C, ST); if (c) c.hidden = !ST.q; back(d); after(); }
    /* the same page is up already, as when the app looks every half minute for something to send: only what changed is drawn */
    X.same = function (head, L) { if (I.view !== "home" || head !== sig || !q(".tc-lists")) return false; var t0 = !!tools(), w = who, had = X.C.map(key).join(); X.html(L); if (w === who && X.C.map(key).join() === had) return true; if (w !== who || !!tools() !== t0) return false; again(); return true; };
    function key(o) { return [o.id, o.st, o.up, o.status, o.err, o.num, o.t, o.sys].join("|"); }
    X.placed = function (head) { sig = head; after(); };

    /* ---------- after the page is up: small photos of the cards in view, and how much is filled in ---------- */
    var EYE = null, WAIT = [], going = false;
    function after() { look(); count(); }
    function look() {
      var L = [].slice.call(I.el.querySelectorAll("[data-tcp]")); WAIT = []; if (EYE) EYE.disconnect(); if (!L.length) return;
      if (typeof W.IntersectionObserver !== "function") { WAIT = L.slice(0, 12); go(); return; }
      EYE = new W.IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { EYE.unobserve(e.target); WAIT.push(e.target); } }); go(); }, { rootMargin: "200px" }); L.forEach(function (e) { EYE.observe(e); });
    }
    function go() { if (going) return; var e = WAIT.shift(); if (!e) return; if (!e.isConnected) return go(); going = true; var id = e.dataset.tcp; I.store.get(id).then(function (r) { return r ? tiny(media(E, r.data || {}, cfg.pic)).then(function (u) { if (!u) return; X.thumbs[id + "|" + (r.updated || "")] = u; if (e.isConnected && e.dataset.tcp === id) { e.removeAttribute("data-tcp"); e.classList.add("on"); e.innerHTML = '<img src="' + esc(u) + '" alt="">'; } }) : null; }).then(function () { going = false; go(); }, function () { going = false; go(); }); }
    function count() {
      if (!cfg.prog || !W.TABPROG) return; var L = [].filter.call(I.el.querySelectorAll("[data-tcq]"), function (e) { return !e.firstChild; }), run = X.run = (X.run || 0) + 1;
      (function next() { var e = L.shift(); if (!e || run !== X.run || I.view !== "home") return; var o = X.C.filter(function (c) { return c.id === e.dataset.tcq; })[0]; I.store.get(e.dataset.tcq).then(function (r) { if (r && o && I.view === "home" && !I.rec && e.isConnected) { var p = null; try { p = share(r); } catch (x) { } if (p !== null) { X.pct[o.id + "|" + o.up] = p; e.innerHTML = bar(p, E); } } setTimeout(next, 0); }, function () { setTimeout(next, 0); }); })();
    }
    /* the count is TABPROG's, the one the page headers use, over a record that isn't open. I.rec is set only while it counts */
    function share(r) {
      var was = I.rec, lang = I.lang, P = W.TABPROG, pc = I.A.cfg.prog || {}, req = pc.n === "req" && pc.k !== "two", t; r.H = r.H || {}; I.rec = r; I.lang = (r.data || {}).UserLanguage || I.A.cfg.lang || "en";
      try {
        var G = T.ctx(I, null), it = T.interp(I, G, {}), swap = function (row, fn) { if (!row) return fn(); it.G = Object.assign({}, G, row.r); try { return fn(); } finally { it.G = G; } };
        t = P.tally(P.scan(I.root, { branch: function (n, row) { return swap(row, function () { return P.branch(it, n); }); }, rows: function (n) { var an = n.c.arrayname || n.c.groupPath || ("Group" + n.ci), L = r.data[an], out = []; (Array.isArray(L) ? L : []).forEach(function (x, i) { if (!T.unused(I, an, x) && !(I.tm && I.tm.skip(an, x))) out.push({ an: an, i: i, r: x || {} }); }); return out; }, skip: function (c) { return !!(I.num && W.TABNUM.has(I, c.groupPath)) || !!(I.acHide && I.acHide[c.groupPath]); }, val: function (c, row) { return row ? row.r[c.groupPath] : r.data[c.groupPath]; }, bad: function () { return false; } }, pc), null);
      } finally { I.rec = was; I.lang = lang; }
      return (req ? t.rd : t.d) ? req ? P.pct(t.rn, t.rd) : P.pct(t.n, t.d) : null;
    }
    X.share = share;

    /* ---------- taps ---------- */
    I.el.addEventListener("click", function (e) {
      if (I.view !== "home") return; var b = e.target.closest && e.target.closest("[data-tc]"); if (!b) return; var a = b.dataset.tc, f = b.dataset.f, k = b.dataset.k, L, i;
      if (a === "q") { ST.q = ""; var x = q(".tc-q"); if (x) { x.value = ""; x.focus(); } }
      else if (a === "f") { L = (ST.f[f] || []).slice(); i = L.indexOf(k); if (i >= 0) L.splice(i, 1); else { L.push(k); ST.said[f + "|" + k] = (choices(X.C, ST, f, ST.said).filter(function (y) { return y.k === k; })[0] || {}).t; } if (L.length) ST.f[f] = L; else delete ST.f[f]; Object.keys(ST.said).forEach(function (s) { var p = s.indexOf("|"); if ((ST.f[s.slice(0, p)] || []).indexOf(s.slice(p + 1)) < 0) delete ST.said[s]; }); }
      else if (a === "more") ST.more[f] = !ST.more[f]; else if (a === "open") ST.shut = !ST.shut; else if (a === "all") { ST.f = {}; ST.said = {}; ST.q = ""; var y = q(".tc-q"); if (y) y.value = ""; }
      else if (a === "next") { X.lim[b.dataset.s] = (X.lim[b.dataset.s] || STEP) + STEP; }
      if (a !== "next" && a !== "more" && a !== "open") X.lim = {}; keep(); again();
    });
    I.el.addEventListener("input", function (e) { if (I.view !== "home" || !e.target.classList || !e.target.classList.contains("tc-q")) return; ST.q = e.target.value; X.lim = {}; clearTimeout(X.late); X.late = setTimeout(again, X.C.length > 150 ? 160 : 0); });
    I.el.addEventListener("change", function (e) { if (I.view !== "home" || !e.target.classList || !e.target.classList.contains("tc-o")) return; ST.s = e.target.value; X.lim = {}; keep(); again(); });
    /* "Started 40 min ago" goes on counting while the list is up */
    if (cfg.age && !I.opts.test) X.tick = setInterval(function () { if (I.view !== "home" || !E) return; [].forEach.call(I.el.querySelectorAll(".tc-ago[data-made]"), function (s) { var t = ago(s.dataset.made, E.lang, E.say); if (s.textContent !== t) s.textContent = t; }); }, 20000);
    return X;
  }
  /* a photo made small: 144 px, cut square. Kept in memory only */
  function tiny(u) {
    if (!/^data:image\//.test(u || "")) return Promise.resolve(""); return new Promise(function (res) { var im = new Image(), late = setTimeout(function () { res(""); }, 8000); im.onerror = function () { clearTimeout(late); res(""); };
      im.onload = function () { clearTimeout(late); try { var n = 144, c = document.createElement("canvas"), g, m = Math.min(im.naturalWidth || im.width, im.naturalHeight || im.height); c.width = c.height = n; g = c.getContext("2d"); if (!g || !m) return res(u.length < 60000 ? u : ""); g.fillStyle = "#fff"; g.fillRect(0, 0, n, n); g.drawImage(im, ((im.naturalWidth || im.width) - m) / 2, ((im.naturalHeight || im.height) - m) / 2, m, m, 0, 0, n, n); res(c.toDataURL("image/jpeg", 0.8)); } catch (e) { res(u.length < 60000 ? u : ""); } }; im.src = u; });
  }
  return { attach: attach, card: card, cardHtml: cardHtml, toolsHtml: toolsHtml, order: order, hit: hit, choices: choices, sorts: sorts, when: when, ago: ago, kind: kind, text: text, COLORS: COLORS, WORDS: WORDS };
})();
