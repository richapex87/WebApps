/* ---------- Office messages: when one shows, and how its time is said. The app, the dashboard and the stand-in of a test use the same lines as msgs.sql ---------- */
var TABMSG = (function () {
  "use strict";
  var FM = {}, DAY = 864e5;
  function fmt(tz) { var k = tz || ""; if (!FM[k]) { var o = { hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric" }; if (tz) o.timeZone = tz; try { FM[k] = new Intl.DateTimeFormat("en-US", o); } catch (e) { delete o.timeZone; FM[k] = new Intl.DateTimeFormat("en-US", o); } } return FM[k]; }
  /* the clock on the wall in a time zone */
  function parts(ms, tz) { var o = {}; fmt(tz).formatToParts(new Date(ms)).forEach(function (p) { o[p.type] = +p.value; }); return o; }
  function off(ms, tz) { var p = parts(ms, tz); return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - Math.floor(ms / 1000) * 1000; }
  /* and back. An hour that comes twice in the fall is the later one, one that is skipped in spring moves on, the same as in the database */
  function at(y, mo, d, h, mi, tz) { var w = Date.UTC(y, mo - 1, d, h, mi), a = off(w - DAY, tz), b = off(w + DAY, tz); if (a === b) return w - a; var x = w - Math.min(a, b); return off(x, tz) === Math.min(a, b) ? x : off(w - Math.max(a, b), tz) === Math.max(a, b) ? w - Math.max(a, b) : w - Math.min(a, b); }
  function here() { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC"; } catch (e) { return "UTC"; } }
  function two(n) { return ("0" + n).slice(-2); }
  function key(d) { return d.getUTCFullYear() + two(d.getUTCMonth() + 1) + two(d.getUTCDate()); }
  function T(v) { return v === null || v === undefined || v === "" ? null : typeof v === "number" ? v : new Date(v).getTime(); }
  /* m: {starts, ends, rule, tz, rev, off, skip}. Every showing that touches the time from a to b */
  function occ(m, a, b) {
    var out = [], r = m.rule, o = T(m.off), s, e, rv = "r" + (m.rev || 1); if (!r) { s = T(m.starts); e = T(m.ends); if (o !== null) e = Math.min(e, o); if (e > a && s < b && e > s) out.push({ occ: rv, s: s, e: e }); return out; }
    var q = parts(a, m.tz), z = parts(b, m.tz), f = parts(T(m.starts), m.tz), d = Math.max(Date.UTC(q.year, q.month - 1, q.day) - 2 * DAY, Date.UTC(f.year, f.month - 1, f.day)), end = Date.UTC(z.year, z.month - 1, z.day) + DAY, u = /^(\d+)-(\d+)-(\d+)$/.exec(r.until || ""), hm = r.time.split(":"), sk = m.skip || []; if (u) end = Math.min(end, Date.UTC(+u[1], u[2] - 1, +u[3]));
    for (; d <= end; d += DAY) {
      var D = new Date(d), wd = D.getUTCDay() || 7, last = new Date(Date.UTC(D.getUTCFullYear(), D.getUTCMonth() + 1, 0)).getUTCDate(), hit = r.every === "day" || (r.every === "week" ? (r.days || []).indexOf(wd) >= 0 : D.getUTCDate() === Math.min(+r.dom || 1, last)); if (!hit) continue;
      s = at(D.getUTCFullYear(), D.getUTCMonth() + 1, D.getUTCDate(), +hm[0], +hm[1], m.tz); e = s + r.mins * 6e4; if (o !== null) e = Math.min(e, o); if (e > a && s < b && e > s && s >= T(m.starts) && sk.indexOf(key(D)) < 0) out.push({ occ: key(D) + rv, s: s, e: e });
    } return out;
  }
  function match(to, k, gs) { return !to || to.k === "all" ? true : to.k === "group" ? to.ids.some(function (i) { return gs.indexOf(i) >= 0; }) : to.k === "person" ? to.ids.indexOf(k) >= 0 : false; }
  function loc(ms, lang, o, tz) { if (tz) o.timeZone = tz; try { return new Date(ms).toLocaleString(lang || [], o); } catch (e) { delete o.timeZone; return new Date(ms).toLocaleString([], o); } }
  function clock(ms, lang, tz) { var p = parts(ms, tz), o = { hour: "numeric", minute: "2-digit" }; if (!p.minute && !/^(es|fr)/.test(lang || "en")) delete o.minute; return loc(ms, lang, o, tz).replace(/\u202f/g, " "); }
  function dayNo(ms, tz) { var p = parts(ms, tz); return Date.UTC(p.year, p.month - 1, p.day) / DAY; }
  /* does this moment read differently on that zone's clock? */
  function same(ms, tz) { return !tz || off(ms, tz) === off(ms, ""); }
  function zone(tz, ms, long) { try { var p = new Intl.DateTimeFormat("en-US", { timeZone: tz || here(), timeZoneName: long ? "longGeneric" : "short" }).formatToParts(new Date(ms || Date.now())).filter(function (x) { return x.type === "timeZoneName"; })[0]; return p ? p.value : tz; } catch (e) { return tz; } }
  /* "3 PM", "tomorrow, 3 PM", "Fri, Jan 1, 3 PM". Midnight belongs to the day that ends */
  function when(ms, now, lang, tz, word) {
    var p = parts(ms, tz), mid = !p.hour && !p.minute, d = dayNo(mid ? ms - 1 : ms, tz) - dayNo(now, tz), c = mid ? word("the end of the day") : clock(ms, lang, tz); if (d === 0) return c; if (d === 1) return word("tomorrow") + ", " + c; if (d === -1) return word("yesterday") + ", " + c;
    var o = { weekday: "short", month: "short", day: "numeric" }; if (Math.abs(d) > 300) o.year = "numeric"; return loc(mid ? ms - 1 : ms, lang, o, tz) + ", " + c;
  }
  return { parts: parts, at: at, off: off, here: here, occ: occ, match: match, clock: clock, when: when, same: same, zone: zone, dayNo: dayNo, two: two, T: T };
})();

/* ---------- Office messages in a test: this phone answers for the database (msgs.sql), with the same rules ----------
   Kept with the rest of the test, so the test app and the test dashboard in the same browser see the same messages. Nothing leaves it. */
(function (T, M) {
  "use strict"; if (!T || !T.F) return; var F = T.F, DAY = 864e5, A = {};
  function box() { var s = T.kept(); if (!s.msg) s.msg = { msgs: [], phones: [], reads: [], groups: [], n: 0 }; return s.msg; }
  function no(w) { return { ok: 0, why: w }; } function iso(v) { return new Date(v).toISOString(); } function txt(v, n) { return String(v === undefined || v === null ? "" : v).replace(/[\u0000-\u001f\s]+/g, " ").trim().slice(0, n); }
  function groups() { var L = ((T.c.msg || {}).groups || []).slice(); box().groups.forEach(function (g) { if (!L.some(function (x) { return x.id === g.id || x.name.toLowerCase() === g.name.toLowerCase(); })) L.push(g); }); return L.map(function (g) { return { id: g.id, name: g.name, role: g.role || "" }; }).sort(function (a, b) { return a.name.toLowerCase() < b.name.toLowerCase() ? -1 : 1; }); }
  function pid(p) { return String(p).slice(0, 20); } function phone(p) { return box().phones.filter(function (h) { return h.id === pid(p); })[0]; }
  function gsOf(h) { return h && h.grp ? [h.grp] : []; } function people() { return box().phones.filter(function (h) { return h.name; }).map(function (h) { return { k: "p:" + h.id, name: h.name, email: "", gs: gsOf(h), push: false }; }).sort(function (a, b) { return a.name.toLowerCase() < b.name.toLowerCase() ? -1 : 1; }); }
  function good(p) { return /^[A-Za-z0-9]{20,64}$/.test(p.phone || ""); } function last(m) { return m.off ? M.T(m.off) : m.rule ? m.rule.until ? new Date(m.rule.until + "T00:00:00Z").getTime() + 3 * DAY : Infinity : M.T(m.ends); }
  F.om_look = function (p) {
    if (!good(p)) return no("bad"); var t = Date.now(), h = phone(p.phone), k = "p:" + pid(p.phone), gs = gsOf(h), L = [], o; box().msgs.forEach(function (m) { if (last(m) <= t || !M.match(m.to, k, gs)) return; M.occ(m, t, t + 12 * 36e5).forEach(function (x) { L.push({ id: m.id, occ: x.occ, say: m.say, lvl: m.lvl, s: iso(x.s), e: iso(x.e), by: m.by, tz: m.tz, got: box().reads.some(function (r) { return r.mid === m.id && r.occ === x.occ && r.who === k; }) }); }); });
    L.sort(function (a, b) { return a.s < b.s ? -1 : a.s > b.s ? 1 : a.id < b.id ? -1 : 1; }); o = { msgs: L.slice(0, 60), me: { name: h ? h.name : "", grp: h ? h.grp : "" }, groups: groups().map(function (g) { return { id: g.id, name: g.name }; }) }; var s = JSON.stringify(o), n = 5381; for (var i = 0; i < s.length; i++) n = (n * 33 ^ s.charCodeAt(i)) >>> 0; n = "t" + n.toString(36) + s.length; return p.have === n ? { ok: 1, same: 1, h: n, now: iso(t) } : Object.assign(o, { ok: 1, h: n, now: iso(t) });
  };
  F.om_got = function (p) {
    if (!good(p)) return no("bad"); var k = "p:" + pid(p.phone), h = phone(p.phone), n = 0; (p.list || []).slice(0, 60).forEach(function (q) { var m = box().msgs.filter(function (x) { return x.id === q.id; })[0]; if (!m || !M.match(m.to, k, gsOf(h))) return; var at = Math.min(Date.now(), M.T(q.at) || Date.now()), x = M.occ(Object.assign({}, m, { off: null, skip: [] }), at - 2 * DAY, Date.now() + 12e4).filter(function (y) { return y.occ === q.occ; })[0]; if (!x) return; if (!box().reads.some(function (r) { return r.mid === m.id && r.occ === q.occ && r.who === k; })) box().reads.push({ mid: m.id, occ: q.occ, who: k, name: txt(p.name, 80) || (h ? h.name : ""), at: iso(Math.max(at, x.s)) }); n++; }); return { ok: 1, n: n };
  };
  F.om_me = function (p) { if (!good(p)) return no("bad"); var h = phone(p.phone), g = groups().some(function (x) { return x.id === p.grp; }) ? p.grp : ""; if (p.drop) return { ok: 1 }; if (!h) { h = { id: pid(p.phone), name: "", grp: "" }; box().phones.push(h); } if (p.name !== undefined) h.name = txt(p.name, 80); if (p.grp !== undefined) h.grp = g; return { ok: 1, grp: g }; };
  F.om_admin = function (p) { var f = A[p.do]; return f ? f(p) : no("bad"); };
  A.home = function () {
    var t = Date.now(), J = function (x) { return x ? { occ: x.occ, s: iso(x.s), e: iso(x.e) } : null; }; return { ok: 1, role: "manager", name: "You (testing)", me: "", mode: "open", signed: false, live: true, people: people(), groups: groups(), push: 0, timer: false, now: iso(t), msgs: box().msgs.filter(function (m) { return last(m) > t - 30 * DAY; }).slice().reverse().map(function (m) { var got = {}, P = M.occ(m, Math.max(M.T(m.starts), t - 63 * DAY), t).filter(function (x) { return x.e <= t; }), N = M.occ(m, t, t + 63 * DAY).filter(function (x) { return x.s > t; }); box().reads.forEach(function (r) { if (r.mid === m.id) got[r.occ] = (got[r.occ] || 0) + 1; }); return { id: m.id, say: m.say, lvl: m.lvl, to: m.to, tz: m.tz, rev: m.rev, skip: m.skip, rule: m.rule, starts: m.starts, ends: m.ends, by: m.by, by_mail: "", made: m.made, off: m.off, last: null, cur: J(M.occ(m, t, t + 1)[0]), next: J(N[0]), prev: J(P[P.length - 1]), got: got }; }) };
  };
  A.who = function (p) { var m = box().msgs.filter(function (x) { return x.id === p.id; })[0]; if (!m) return no("gone"); var R = box().reads.filter(function (r) { return r.mid === m.id && r.occ === p.occ; }); return { ok: 1, signed: false, got: R.map(function (r) { return { name: r.name, at: r.at }; }), not: people().filter(function (q) { return M.match(m.to, q.k, q.gs) && !R.some(function (r) { return r.who === q.k; }); }).map(function (q) { return q.name; }) }; };
  A.save = function (p) {
    var q = p.msg || {}, say = txt(q.say, 999), t = Date.now(), s = M.T(q.starts) || t, e = M.T(q.ends), to = q.to || {}, ids, r = null, was = q.id ? box().msgs.filter(function (m) { return m.id === q.id; })[0] : null, m; if (!say) return no("empty"); if (say.length > 240) return no("long"); if (!/^(note|important|urgent)$/.test(q.lvl)) return no("bad"); if (s < t) s = t; if (s > t + 366 * DAY) return no("far");
    if (to.k === "group" || to.k === "person") { ids = (to.k === "group" ? groups().map(function (g) { return g.id; }) : people().map(function (x) { return x.k; })).filter(function (i) { return (to.ids || []).indexOf(i) >= 0; }); if (!ids.length) return no("nobody"); to = { k: to.k, ids: ids }; } else to = { k: "all" };
    if (q.rule) { r = { every: q.rule.every, time: q.rule.time, mins: +q.rule.mins, until: q.rule.until || "" }; if (!(r.mins >= 1 && r.mins <= 1440)) return no("day"); if (r.every === "week") { r.days = (q.rule.days || []).map(Number); if (!r.days.length) return no("days"); } if (r.every === "month") r.dom = +q.rule.dom || 1; e = s + 6e4; } else { if (!e) return no("noend"); if (e <= t || e <= s) return no("past"); if (e > s + 92 * DAY) return no("days92"); }
    if (q.id && (!was || last(was) <= t)) return no("gone"); m = { say: say, lvl: q.lvl, to: to, starts: iso(s), ends: iso(e), rule: r, tz: q.tz || M.here(), rev: 1, skip: [], off: null }; if (r && !M.occ(m, t, t + 62 * DAY).length) return no("never");
    if (was) { if (M.T(was.starts) <= t && s <= t + 6e4) m.starts = was.starts; m.rev = was.rev + (was.say !== say || was.lvl !== q.lvl && q.lvl !== "note" ? 1 : 0); m.skip = was.skip; Object.assign(was, m); return { ok: 1, id: was.id }; }
    if (box().msgs.filter(function (x) { return last(x) > t; }).length >= 100) return no("many"); m.id = "t" + t.toString(36) + "x" + (++box().n); m.by = "You (testing)"; m.made = iso(t); box().msgs.push(m); if (box().msgs.length > 150) box().msgs.shift(); return { ok: 1, id: m.id };
  };
  A.off = function (p) { var t = Date.now(), m = box().msgs.filter(function (x) { return x.id === p.id; })[0]; if (!m || last(m) <= t) return no("gone"); if (/^\d{8}r/.test(p.occ || "") && m.rule) { m.skip.push(p.occ.slice(0, 8)); return { ok: 1 }; } if (M.T(m.starts) > t) box().msgs = box().msgs.filter(function (x) { return x !== m; }); else m.off = iso(t); return { ok: 1 }; };
  A.group_save = function (p) { var g = p.group || {}, n = txt(g.name, 60), L = groups(), w = L.filter(function (x) { return x.id === g.id; })[0]; if (!n) return no("name"); if (w && w.role) return no("role_"); if (L.some(function (x) { return x.name.toLowerCase() === n.toLowerCase() && x !== w; })) return no("same"); var own = box().groups.filter(function (x) { return x.id === g.id; })[0]; if (own) own.name = n; else if (w) T.c.msg.groups.filter(function (x) { return x.id === w.id; })[0].name = n; else box().groups.push({ id: "g" + Date.now().toString(36) + (++box().n), name: n }); return { ok: 1 }; };
  A.group_del = function (p) { var t = Date.now(); if (box().msgs.some(function (m) { return last(m) > t && m.to.k === "group" && m.to.ids.indexOf(p.id) >= 0; })) return no("used"); if (!box().groups.some(function (g) { return g.id === p.id; })) return { ok: 0, why: "say", say: "In a test this group comes from the builder. Remove it there: Web app tab, Messages from the office." }; box().groups = box().groups.filter(function (g) { return g.id !== p.id; }); box().phones.forEach(function (h) { if (h.grp === p.id) h.grp = ""; }); return { ok: 1 }; };
  A.forget = function (p) { box().phones = box().phones.filter(function (h) { return "p:" + h.id !== p.k; }); return { ok: 1 }; };
  A.test_clear = function () { var n = box().msgs.length; T.kept().msg = null; return { ok: 1, n: n }; };
  T.peek = Object.assign(T.peek || {}, { om_look: 1 });
})(window.TABTRY, TABMSG);

/* ---------- Messages from the office, in the app (only in apps that have them) ----------
   The dashboard posts, the app shows: a note scrolls on the main menu, an important one stays pinned at the top, an urgent one covers the screen until "Got it".
   It starts with the app and changes nothing in the app's engine. cfg.msg = {app, url, key, list (people sign in), test, away: {helper, token, form}, fast}.
   Words from the office are always shown as text. A phone keeps what it got with its times, so a message ends on time without a signal too. */
(function () {
  "use strict";
  var W = window, D = document, boot = TABRT.boot, M = TABMSG;
  var ES = { "Messages from the office": "Mensajes de la oficina", "Message from the office": "Mensaje de la oficina", "Messages": "Mensajes", "Urgent message": "Mensaje urgente", "Tap to read": "Toque para leer", "Important": "Importante", "Note": "Nota", "Urgent": "Urgente", "Got it": "Entendido", "You tapped Got it": "Usted toc\u00f3 Entendido", "From {x}": "De {x}", "until {x}": "hasta: {x}", "tomorrow": "ma\u00f1ana", "yesterday": "ayer", "the end of the day": "el final del d\u00eda", "Pause": "Pausar", "Play": "Seguir", "Read": "Leer", "Close": "Cerrar", "No messages right now.": "No hay mensajes ahora.", "New messages show up here within about {n} minutes while the app is open, and whenever you open it.": "Los mensajes nuevos aparecen en unos {n} minutos con la app abierta, y cada vez que la abre.", "No signal since {x}. New messages come when it's back.": "Sin se\u00f1al desde {x}. Los mensajes nuevos llegan cuando vuelva.", "Which group are you in?": "\u00bfEn qu\u00e9 grupo est\u00e1?", "Your group": "Su grupo", "The office can then send you what is meant for your group.": "As\u00ed la oficina puede enviarle lo que es para su grupo.", "None of these": "Ninguno de estos", "Pick one": "Elija uno", "Your name, so the office knows who read it": "Su nombre, para que la oficina sepa qui\u00e9n lo ley\u00f3", "Urgent messages while this phone is locked": "Mensajes urgentes con el tel\u00e9fono bloqueado", "On": "Activado", "Off": "Desactivado", "Turn on": "Activar", "Turn off": "Desactivar", "The words of the message show on the locked screen.": "El texto del mensaje se ve en la pantalla bloqueada.", "On an iPhone, first add this app to the home screen (Share, Add to Home Screen) and open it from there.": "En un iPhone, primero agregue esta app a la pantalla de inicio (Compartir, Agregar a inicio) y \u00e1brala desde ah\u00ed.", "This browser can't show notifications.": "Este navegador no puede mostrar notificaciones.", "This browser blocks notifications for the app. Allow them in the phone's settings.": "Este navegador bloquea las notificaciones de la app. Perm\u00edtalas en los ajustes del tel\u00e9fono.", "Notifications couldn't be turned on.": "No se pudieron activar las notificaciones.", "{n} of {m}": "{n} de {m}", "This goes out when there's a signal.": "Esto se env\u00eda cuando haya se\u00f1al." };
  var FR = { "Messages from the office": "Messages du bureau", "Message from the office": "Message du bureau", "Messages": "Messages", "Urgent message": "Message urgent", "Tap to read": "Touchez pour lire", "Important": "Important", "Note": "Note", "Urgent": "Urgent", "Got it": "Compris", "You tapped Got it": "Vous avez touch\u00e9 Compris", "From {x}": "De {x}", "until {x}": "fin\u00a0: {x}", "tomorrow": "demain", "yesterday": "hier", "the end of the day": "la fin de la journ\u00e9e", "Pause": "Pause", "Play": "Reprendre", "Read": "Lire", "Close": "Fermer", "No messages right now.": "Aucun message pour le moment.", "New messages show up here within about {n} minutes while the app is open, and whenever you open it.": "Les nouveaux messages arrivent en {n} minutes environ quand l'app est ouverte, et \u00e0 chaque ouverture.", "No signal since {x}. New messages come when it's back.": "Pas de r\u00e9seau depuis {x}. Les nouveaux messages arrivent \u00e0 son retour.", "Which group are you in?": "Dans quel groupe \u00eates-vous\u00a0?", "Your group": "Votre groupe", "The office can then send you what is meant for your group.": "Le bureau peut ainsi vous envoyer ce qui concerne votre groupe.", "None of these": "Aucun de ceux-ci", "Pick one": "Choisissez", "Your name, so the office knows who read it": "Votre nom, pour que le bureau sache qui l'a lu", "Urgent messages while this phone is locked": "Messages urgents quand le t\u00e9l\u00e9phone est verrouill\u00e9", "On": "Activ\u00e9", "Off": "D\u00e9sactiv\u00e9", "Turn on": "Activer", "Turn off": "D\u00e9sactiver", "The words of the message show on the locked screen.": "Le texte du message s'affiche sur l'\u00e9cran verrouill\u00e9.", "On an iPhone, first add this app to the home screen (Share, Add to Home Screen) and open it from there.": "Sur iPhone, ajoutez d'abord l'app \u00e0 l'\u00e9cran d'accueil (Partager, Sur l'\u00e9cran d'accueil) et ouvrez-la de l\u00e0.", "This browser can't show notifications.": "Ce navigateur ne peut pas afficher de notifications.", "This browser blocks notifications for the app. Allow them in the phone's settings.": "Ce navigateur bloque les notifications de l'app. Autorisez-les dans les r\u00e9glages du t\u00e9l\u00e9phone.", "Notifications couldn't be turned on.": "Impossible d'activer les notifications.", "{n} of {m}": "{n} sur {m}", "This goes out when there's a signal.": "Envoy\u00e9 d\u00e8s qu'il y a du r\u00e9seau." };
  var IC = { horn: '<path d="M3 10v4a1 1 0 0 0 1 1h2l1 4h2.6L8.8 15H10l8 4V5l-8 4H4a1 1 0 0 0-1 1z" fill="currentColor"/><path d="M20.5 9.5a4 4 0 0 1 0 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>', pause: '<path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor"/>', play: '<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>', pin: '<path d="M12 2 1.8 20.5h20.4z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M12 9v5.5M12 17.2v.3" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>', ok: '<path d="M4.5 12.5l5 5 10-11" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' };
  function ic(k, n) { return '<svg viewBox="0 0 24 24" width="' + (n || 20) + '" height="' + (n || 20) + '" aria-hidden="true">' + IC[k] + "</svg>"; }
  function esc(s) { return String(s === undefined || s === null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function rid(n) { var c = "abcdefghjkmnpqrstuvwxyz23456789", s = "", a = new Uint8Array(n); W.crypto.getRandomValues(a); for (var i = 0; i < n; i++) s += c[a[i] % c.length]; return s; }
  var RANK = { urgent: 0, important: 1, note: 2 }, OTHER = ".ta-dlg,.tt-dlg,.tm-al,.ta-lotw,.ta-acp,[role=dialog],[role=alertdialog],dialog[open]";

  function start(a, c) {
    var I = a.I, X = { c: c, urg: null, sheet: null, t0: 0, last: 0, bad: 0, front: 0, paused: false }, LS = "tabapp-" + I.ns + "-msg", EVERY = c.fast ? 8000 : 120000, MINS = 2;
    var S = { L: [], got: {}, q: [], off: 0 }, tim = 0, box = { p: null, n: null, g: null, f: null };
    function read() { try { var o = JSON.parse(W.localStorage.getItem(LS) || "null"); if (o && Array.isArray(o.L) && o.got && Array.isArray(o.q)) S = o; } catch (e) { } }
    function keep() { try { W.localStorage.setItem(LS, JSON.stringify(S)); } catch (e) { } }
    read(); if (!/^[a-z0-9]{24,64}$/.test(S.phone || "")) { S.phone = rid(32); keep(); }
    function lang() { return I.lang || "en"; }
    function w(s, x) { var l = String(lang()).slice(0, 2), d = l === "es" ? ES : l === "fr" ? FR : null, t = d && d[s] || s; return x ? t.replace(/\{(\w)\}/g, function (m, k) { return x[k] === undefined ? m : x[k]; }) : t; }
    function now() { return Date.now() + (+S.off || 0); }
    function online() { return !(W.navigator && W.navigator.onLine === false); }
    /* someone at an event, a one-time link and the sign-in page get none */
    function solo() { return !!(I.inv || I.acc && I.acc.guest || I.view === "invite" || I.view === "door" || c.list && !token()); }
    function token() { return c.list ? (I.acc && I.acc.me && I.acc.me.token) || "" : ""; }
    function nameNow() { return c.list || c.anon ? "" : String(I.user || "").trim().slice(0, 80); }
    function base() { return c.list ? { token: token() } : { phone: S.phone }; }
    function rpc(fn, b) {
      var ctl = W.AbortController ? new W.AbortController() : null, t = setTimeout(function () { if (ctl) ctl.abort(); }, 20000), h = { "Content-Type": "application/json", apikey: c.key }; if (!/^sb_/.test(c.key || "")) h.Authorization = "Bearer " + c.key; var o = { method: "POST", headers: h, body: JSON.stringify({ p: Object.assign({ app: c.app }, c.test ? { test: true } : {}, b) }) }; if (ctl) o.signal = ctl.signal;
      return W.fetch(String(c.url || "").replace(/\/+$/, "") + "/rest/v1/rpc/" + fn, o).then(function (r) { return r.json().catch(function () { return null; }).then(function (j) { clearTimeout(t); return j && (j.ok === 1 || j.ok === 0) ? j : { ok: 0, why: r.status >= 500 || r.status === 429 || !r.status ? "net" : "setup" }; }); }, function () { clearTimeout(t); return { ok: 0, why: "net" }; });
    }

    /* ---------- asking ---------- */
    function who() { return c.list ? (I.acc && I.acc.me && I.acc.me.email) || "" : "phone"; }
    /* another person signed in here, or nobody is: what was for the last one goes */
    function mine() { var k = who(); if (S.who === k) return; if (c.list && !k) { if (S.L.length) { S.L = []; S.h = ""; keep(); } if (S.sub && online() && !X.dropping) { X.dropping = 1; rpc("om_me", { phone: S.phone, drop: true }).then(function (j) { X.dropping = 0; if (j.ok) { S.sub = ""; keep(); } }); } return; } S.who = k; S.L = []; S.h = ""; S.got = {}; S.q = []; keep(); }
    function look(force) {
      mine(); if (solo() || X.stop || !online()) return Promise.resolve(false); if (X.asking) { if (force) X.again = 1; return Promise.resolve(false); } if (!force && Date.now() - X.last < EVERY * Math.min(8, Math.pow(2, X.bad))) return Promise.resolve(false); X.asking = true; X.last = Date.now(); var k = S.who;
      return send().then(function () { return hello(); }).then(function () { return rpc("om_look", Object.assign(base(), S.h ? { have: S.h } : {})); }).then(function (j) {
        X.asking = false; if (k !== who()) return false; if (!j.ok) { X.bad++; if (/^(setup|app|guests|bad)$/.test(j.why)) { X.stop = j.why; if (W.console) W.console.warn("Office messages: " + (j.why === "setup" ? "the setup SQL in the database is older than this app" : j.why)); } if (j.why === "signin" || j.why === "removed") { S.L = []; S.h = ""; keep(); } draw(); return false; }
        X.bad = 0; S.at = Date.now(); if (j.now) S.off = Math.abs(M.T(j.now) - Date.now()) > 1500 ? M.T(j.now) - Date.now() : 0; if (j.same) { keep(); draw(); return true; }
        var had = S.L.map(key); S.h = j.h; S.L = j.msgs.map(function (m) { return { id: m.id, occ: m.occ, say: String(m.say || ""), lvl: m.lvl, s: M.T(m.s), e: M.T(m.e), by: m.by, tz: m.tz, got: !!m.got }; }); S.groups = j.groups || []; if (j.me && !c.list && S.grp !== undefined && (j.me.grp || "") !== S.grp && !X.pick) S.grp = j.me.grp || (S.grp ? undefined : "");
        var ks = {}; S.L.forEach(function (m) { ks[key(m)] = 1; }); Object.keys(S.got).forEach(function (x) { if (!ks[x] && now() - S.got[x] > 3 * 864e5) delete S.got[x]; }); keep(); draw(); if (X.sheet && S.L.map(key).join() !== had.join()) sheet(); return true;
      }).catch(function () { X.asking = false; X.bad++; return false; }).then(function (r) { if (!X.again) return r; X.again = 0; return look(true); });
    }
    /* the marks go out before the next question, so the answer has them */
    function send() { var k = S.who; if (!S.q.length || !online() || solo()) return Promise.resolve(); var L = S.q.slice(0, 60); return rpc("om_got", Object.assign(base(), { name: nameNow(), list: L })).then(function (j) { if (!j.ok || k !== S.who) return; S.q = S.q.filter(function (x) { return !L.some(function (y) { return y.id === x.id && y.occ === x.occ; }); }); keep(); }); }
    /* an app without a sign-in: who uses this phone, as typed and picked here. Only when it changed */
    function hello() { if (c.list) return Promise.resolve(); var n = nameNow(), g = S.grp || "", k = n + "|" + g + "|" + lang().slice(0, 2); if (S.said === k || !n && !g && !S.said) return Promise.resolve(); return rpc("om_me", { phone: S.phone, name: n, grp: g, lang: lang(), url: here() }).then(function (j) { if (j.ok) { S.said = k; keep(); } }); }
    function here() { return String(W.location.href).replace(/[?#].*$/, ""); }

    /* ---------- what shows now ---------- */
    function key(m) { return m.id + "|" + m.occ; }
    function read1(m) { return m.got || S.got[key(m)]; }
    function live() { var t = now(); return S.L.filter(function (m) { return m.s <= t && m.e > t; }).sort(function (x, y) { return RANK[x.lvl] - RANK[y.lvl] || y.s - x.s; }); }
    function until(m) { var s = M.same(m.e, m.tz); return w("until {x}", { x: M.when(m.e, now(), lang(), s ? "" : m.tz, w) + (s ? "" : " (" + M.zone(m.tz, m.e) + ")") }); }
    function sub(m) { return (m.by ? w("From {x}", { x: m.by }) + ", " : "") + until(m); }
    function got(m) { if (read1(m)) return; S.got[key(m)] = now(); S.q.push({ id: m.id, occ: m.occ, at: new Date(now()).toISOString() }); keep(); send(); }
    function home() { return I.view === "home" || I.A.cfg.home === false && (I.view === "done" || I.view === "form" && !(I.stack && I.stack.length)); }
    function calm() { return !!(W.matchMedia && W.matchMedia("(prefers-reduced-motion: reduce)").matches) || D.documentElement.classList.contains("kcalm"); }
    function put(k, cls, html, body, label) {
      var n = box[k]; if (!html) { if (n && n.parentNode) n.remove(); box[k] = null; return null; } var ref = ["p", "n", "g"].slice(["p", "n", "g"].indexOf(k) + 1).map(function (x) { return box[x]; }).filter(function (x) { return x && x.parentNode === I.el; })[0] || body; if (n && n.__h === html) { if (n.parentNode !== I.el) I.el.insertBefore(n, ref); return n; }
      var foc = n && n.contains(D.activeElement) ? D.activeElement.getAttribute("data-om") : ""; if (n) n.remove(); n = D.createElement("div"); n.className = cls; n.setAttribute("role", "region"); n.setAttribute("aria-label", label); n.innerHTML = html; n.__h = html; I.el.insertBefore(n, ref); box[k] = n; if (foc) { var b = n.querySelector('[data-om="' + foc + '"]'); if (b) b.focus({ preventScroll: true }); } return n;
    }
    function draw() {
      clearTimeout(tim); var body = I.el.querySelector(".ta-body"); if (!body || body.parentNode !== I.el) return; var no = solo(), hm = home(), L = no ? [] : live(), U = L.filter(function (m) { return m.lvl === "urgent" && !read1(m); }), P = L.filter(function (m) { return m.lvl === "important" || m.lvl === "urgent" && read1(m); }), N = hm ? L.filter(function (m) { return m.lvl === "note" && !read1(m); }) : [];
      if (X.watch) X.watch.disconnect(); if (X.urg && !L.some(function (m) { return key(m) === X.urg.__k; })) { X.urg.remove(); X.urg = null; } /* taken down, or its time is over */
      var h = U.length && !X.urg ? '<button type="button" class="om-u" data-om="urg">' + ic("pin", 22) + "<b>" + esc(w("Urgent message")) + "</b><span>" + esc(w("Tap to read")) + "</span></button>" : "";
      h += P.map(function (m) { var r = read1(m), i = esc(key(m)); return hm && !r ? '<div class="om-c">' + ic("pin", 22) + "<div><p>" + esc(m.say) + "</p><small>" + esc(sub(m)) + '</small></div><button type="button" class="om-b" data-om="got" data-k="' + i + '">' + esc(w("Got it")) + "</button></div>" : '<button type="button" class="om-c om-1" data-om="list">' + ic(r ? "ok" : "pin", 18) + "<span>" + esc(m.say) + "</span></button>"; }).join("");
      var p = put("p", "om-p", h, body, w("Important")); if (p) { var b = I.el.querySelector(".ta-bar"), t = I.el.querySelector(".tm-strip:not(.tm-bot):not(.tm-pill)"); p.style.top = ((b && b.offsetHeight || 0) + (t && t.offsetHeight || 0)) + "px"; }
      tick(N, body); group(no || !hm, body); foot(no); if (X.watch) X.watch.observe(I.el, { childList: true });
      if (U.length && !X.urg) { if (free()) urgent(U[0], U.length); else if (!X.buzz || X.buzz !== key(U[0])) { X.buzz = key(U[0]); buzz(); } } tim = setTimeout(beat, X.urg || !U.length ? 10000 : 1200);
    }
    function buzz() { try { if (W.navigator.vibrate) W.navigator.vibrate([300, 120, 300]); } catch (e) { } }
    /* the scrolling line. It can be paused, stands still where less motion is asked for, and is read out once as plain text */
    function tick(N, body) {
      var still = calm() || X.paused, all = N.map(function (m) { return [m.say, until(m)]; });
      var h = N.length ? '<span class="om-i">' + ic("horn", 22) + '</span><button type="button" class="om-w' + (still ? " om-st" : "") + '" data-om="list"><span class="om-m" aria-hidden="true">' + all.map(function (x) { return "<span><b>" + esc(x[0]) + "</b> <i>" + esc(x[1]) + "</i></span>"; }).join("") + '</span><span class="om-sr">' + all.map(function (x) { return esc(x[0]) + ", " + esc(x[1]) + "."; }).join(" ") + "</span></button>" + (calm() ? "" : '<button type="button" class="om-z" data-om="pause" aria-label="' + esc(w(X.paused ? "Play" : "Pause")) + '">' + ic(X.paused ? "play" : "pause", 20) + "</button>") : "";
      var was = box.n, at = was && was.parentNode === I.el && was.isConnected, n = put("n", "om-n", h, body, w("Messages from the office")); if (!n || still || n === was && at && n.__a) return; var wr = n.querySelector(".om-w"), m = n.querySelector(".om-m"); if (!m.animate) return; var full = wr.clientWidth, len = m.scrollWidth; if (!full || !len) return;
      if (n.__a) try { n.__a.cancel(); } catch (e) { } var ms = (full + len) / 62 * 1000; if (!X.t0) X.t0 = Date.now() - full * .72 / 62 * 1000; n.__a = m.animate([{ transform: "translateX(" + full + "px)" }, { transform: "translateX(-" + len + "px)" }], { duration: ms, iterations: Infinity }); n.__a.currentTime = Math.max(0, (Date.now() - X.t0) % ms);
    }
    function groupSel(id) { return '<select id="' + id + '" data-omg="1"><option value="?"' + (S.grp === undefined ? " selected" : "") + " disabled>" + esc(w("Pick one")) + "</option>" + (S.groups || []).map(function (g) { return '<option value="' + esc(g.id) + '"' + (S.grp === g.id ? " selected" : "") + ">" + esc(g.name) + "</option>"; }).join("") + '<option value=""' + (S.grp === "" ? " selected" : "") + ">" + esc(w("None of these")) + "</option></select>"; }
    function group(no, body) { put("g", "om-g", !no && !c.list && (S.groups || []).length && S.grp === undefined ? '<label for="omG"><b>' + esc(w("Which group are you in?")) + "</b> " + esc(w("The office can then send you what is meant for your group.")) + "</label>" + groupSel("omG") : "", body, w("Your group")); }
    /* one small way in, also when there is no message */
    function foot(no) { var h = I.view === "home" && I.el.querySelector(".ta-home"), f = h && h.querySelector(".om-f"); if (!h || no) { if (f) f.remove(); return; } if (f) return; f = D.createElement("div"); f.className = "ta-foot om-f"; f.innerHTML = '<button type="button" class="ta-link" data-om="list">' + esc(w("Messages from the office")) + "</button>"; h.appendChild(f); }

    /* ---------- urgent: over the whole screen, but never in the middle of something ---------- */
    function free() {
      if (I.busy || I.edit || Date.now() - X.front < 2500 || Date.now() - (X.touch || 0) < 1200 || D.hidden) return false; var e = D.activeElement; if (e && I.el.contains(e) && /^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName) && !/^(checkbox|radio|button)$/.test(e.type || "")) return false;
      return ![].some.call(D.querySelectorAll(OTHER), function (d) { return !d.classList.contains("om-dlg") && !d.closest(".om-dlg,[hidden]") && !(W.getComputedStyle && W.getComputedStyle(d).display === "none"); });
    }
    function trap(d) { d.addEventListener("keydown", function (e) { if (e.key !== "Tab") return; var L = [].filter.call(d.querySelectorAll("button,input,select,a[href]"), function (x) { return !x.disabled; }); if (!L.length) return; var i = L.indexOf(D.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); L[L.length - 1].focus(); } else if (!e.shiftKey && i === L.length - 1) { e.preventDefault(); L[0].focus(); } }); }
    function urgent(m, n) {
      if (X.urg) return; if (X.sheet) X.sheet.shut(); var was = D.activeElement, d = D.createElement("div"), ask = !c.list && !c.anon && !nameNow(), tot = Math.max(X.of || 0, n); X.of = tot; d.className = "om-dlg om-al"; X.urg = d; d.__k = key(m);
      d.innerHTML = '<div class="om-ab" role="alertdialog" aria-modal="true" aria-labelledby="omUh" aria-describedby="omUt"><h2 id="omUh">' + ic("pin", 28) + esc(w("Urgent message")) + (tot > 1 ? " <small>" + esc(w("{n} of {m}", { n: tot - n + 1, m: tot })) + "</small>" : "") + '</h2><p id="omUt">' + esc(m.say) + "</p><small>" + esc(sub(m)) + "</small>" + (ask ? '<label for="omN">' + esc(w("Your name, so the office knows who read it")) + '</label><input id="omN" class="ta-in" maxlength="80" autocomplete="name">' : "") + '<button type="button" class="om-b om-big" data-om="ok">' + esc(w("Got it")) + "</button></div>";
      d.addEventListener("click", function (e) {
        if (!e.target.closest('[data-om="ok"]')) return; e.stopPropagation(); var i = d.querySelector("#omN"), v = i && i.value.trim(); if (v) { I.user = v; try { W.localStorage.setItem("tabapp-" + I.ns + "-user", v); } catch (x) { } }
        d.remove(); X.urg = null; got(m); if (v) { look(true); if (I.view === "home") a.home(); } if (was && was.isConnected && was.focus) try { was.focus({ preventScroll: true }); } catch (x) { } if (!live().some(function (q) { return q.lvl === "urgent" && !read1(q); })) X.of = 0; X.touch = 0; draw();
      });
      trap(d); D.body.appendChild(d); d.querySelector("button").focus({ preventScroll: true }); buzz(); X.buzz = key(m); if (box.p) draw();
    }

    /* ---------- all messages, to read in peace ---------- */
    function sheet() {
      var old = X.sheet, was = old ? old.was : D.activeElement; if (old) old.remove(); var d = D.createElement("div"), L = live(), away = awayHtml(); d.className = "ta-dlg om-dlg"; d.was = was; X.sheet = d;
      d.innerHTML = '<div class="ta-box" role="dialog" aria-modal="true" aria-labelledby="omSh"><h3 id="omSh">' + esc(w("Messages from the office")) + "</h3>" + (L.length ? '<ul class="om-l">' + L.map(function (m) { var r = read1(m); return '<li class="om-' + m.lvl + '"><b>' + esc(w(m.lvl === "urgent" ? "Urgent" : m.lvl === "important" ? "Important" : "Note")) + "</b><p>" + esc(m.say) + "</p><small>" + esc(sub(m)) + "</small>" + (r ? '<span class="om-ok">' + ic("ok", 16) + esc(w("You tapped Got it")) + (S.q.some(function (q) { return q.id === m.id && q.occ === m.occ; }) && !online() ? ". " + esc(w("This goes out when there's a signal.")) : "") + "</span>" : '<button type="button" class="om-b" data-om="got" data-k="' + esc(key(m)) + '">' + esc(w("Got it")) + "</button>") + "</li>"; }).join("") + "</ul>" : '<p class="om-no">' + esc(w("No messages right now.")) + "</p>") +
        (!c.list && (S.groups || []).length ? '<div class="om-s"><label for="omG2"><b>' + esc(w("Your group")) + "</b></label>" + groupSel("omG2") + "</div>" : "") + away + '<p class="om-h">' + esc(online() || !S.at ? w("New messages show up here within about {n} minutes while the app is open, and whenever you open it.", { n: MINS }) : w("No signal since {x}. New messages come when it's back.", { x: M.when(S.at, Date.now(), lang(), "", w) })) + '</p><div class="ta-btns"><button type="button" class="pri" data-om="shut">' + esc(w("Close")) + "</button></div></div>";
      d.shut = function () { d.remove(); X.sheet = null; if (was && was.isConnected && was.focus) try { was.focus({ preventScroll: true }); } catch (e) { } }; d.addEventListener("click", function (e) { if (e.target === d) d.shut(); }); d.addEventListener("keydown", function (e) { if (e.key === "Escape") { e.stopPropagation(); d.shut(); } }); trap(d); D.body.appendChild(d); d.querySelector('[data-om="shut"]').focus({ preventScroll: true }); if (!old) look(true); return d;
    }

    /* ---------- a locked phone: the client's own Supabase sends the alert ---------- */
    function iphone() { var n = W.navigator || {}; return /iPhone|iPad|iPod/.test(n.userAgent || "") || n.platform === "MacIntel" && n.maxTouchPoints > 1; }
    function atHome() { return !!(W.navigator.standalone || W.matchMedia && W.matchMedia("(display-mode: standalone)").matches); }
    function awayHtml(err) {
      if (!c.away) return ""; var can = W.navigator && "serviceWorker" in W.navigator && "PushManager" in W && "Notification" in W, no = W.Notification && Notification.permission === "denied", why = !can ? (iphone() && !atHome() ? "On an iPhone, first add this app to the home screen (Share, Add to Home Screen) and open it from there." : "This browser can't show notifications.") : no ? "This browser blocks notifications for the app. Allow them in the phone's settings." : "";
      return '<div class="om-s"><b>' + esc(w("Urgent messages while this phone is locked")) + "</b><span>" + esc(w(S.sub ? "On" : "Off")) + "</span>" + (why ? '<p class="om-h">' + esc(w(why)) + "</p>" : '<button type="button" class="om-b" data-om="away">' + esc(w(S.sub ? "Turn off" : "Turn on")) + '</button><p class="om-h">' + esc(w("The words of the message show on the locked screen.")) + "</p>") + '<p class="om-e" role="alert">' + (err ? esc(w(err)) : "") + "</p></div>";
    }
    function reg() { return W.navigator.serviceWorker.ready; }
    function tellSub(s) { return rpc("om_me", Object.assign(base(), { phone: S.phone, sub: s, lang: lang(), url: here() }, c.list ? {} : { name: nameNow(), grp: S.grp || "" })).then(function (j) { if (!j.ok) throw new Error(j.why); S.sub = s.endpoint; keep(); }); }
    function subOn() {
      return Promise.resolve(Notification.requestPermission()).then(function (p) { if (p !== "granted") throw new Error("no"); return W.fetch(c.away.helper, { method: "POST", headers: { "Content-Type": "text/plain" }, body: JSON.stringify({ action: "msgkey", token: c.away.token, form: c.away.form }) }); }).then(function (r) { return r.json(); }).then(function (j) {
        if (!j || !j.ok || !j.key) throw new Error("no key"); var s = W.atob(j.key.replace(/-/g, "+").replace(/_/g, "/")), k = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) k[i] = s.charCodeAt(i); return reg().then(function (r) { return r.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: k }); }); }).then(function (s) { return tellSub(JSON.parse(JSON.stringify(s))); });
    }
    /* the address may be in use by the timers too, so it stays: only the office's messages stop */
    function subOff() { return rpc("om_me", { phone: S.phone, drop: true }).then(function (j) { if (!j.ok) throw new Error(j.why); S.sub = ""; S.said = ""; keep(); if (!(I.A.cfg.timers && I.A.cfg.timers.away)) return reg().then(function (r) { return r.pushManager.getSubscription(); }).then(function (s) { return s ? s.unsubscribe() : 0; }).catch(function () { }); }); }
    if (c.away && W.navigator && W.navigator.serviceWorker) try {
      W.navigator.serviceWorker.addEventListener("message", function (e) { if (/^om/.test(String(e && e.data && e.data.tm || ""))) { X.front = 0; look(true); } });
      if (S.sub) reg().then(function (r) { return r.pushManager.getSubscription(); }).then(function (q) { if (q && q.endpoint === S.sub) return; if (q) return tellSub(JSON.parse(JSON.stringify(q))); return rpc("om_me", { phone: S.phone, drop: true }).then(function () { S.sub = ""; keep(); }); }).catch(function () { });
    } catch (e) { }

    /* ---------- taps ---------- */
    D.addEventListener("click", function (e) {
      var b = e.target.closest && e.target.closest("[data-om]"); if (!b || b.dataset.om === "ok") return; var k = b.dataset.om; if (I.el.contains(b)) { e.stopPropagation(); e.preventDefault(); if (I.edit && k !== "pause") try { I.edit.end(); } catch (x) { } }
      if (k === "list") sheet(); else if (k === "shut") { if (X.sheet) X.sheet.shut(); } else if (k === "pause") { X.paused = !X.paused; if (!X.paused) X.t0 = 0; draw(); } else if (k === "urg") { var U = live().filter(function (m) { return m.lvl === "urgent" && !read1(m); }); if (U.length) urgent(U[0], U.length); }
      else if (k === "got") { var m = S.L.filter(function (x) { return key(x) === b.dataset.k; })[0]; if (m) got(m); if (X.sheet) sheet(); draw(); }
      else if (k === "away") { b.disabled = true; (S.sub ? subOff() : subOn()).then(function () { if (X.sheet) sheet(); }, function () { var s = b.closest(".om-s"); if (s) s.outerHTML = awayHtml("Notifications couldn't be turned on."); }); }
    }, true);
    D.addEventListener("change", function (e) { var t = e.target; if (!t || !t.dataset || !t.dataset.omg) return; e.stopPropagation(); S.grp = t.value; S.h = ""; keep(); X.pick = 1; draw(); look(true).then(function () { X.pick = 0; if (X.sheet) sheet(); }); }, true);
    ["pointerdown", "keydown"].forEach(function (k) { D.addEventListener(k, function (e) { if (!(e.target.closest && e.target.closest(".om-dlg"))) X.touch = Date.now(); }, true); });
    /* when: at the start, when the app comes to the front or gets a signal, and every two minutes while it is on the screen */
    function beat() { clearTimeout(tim); if (!D.hidden) { var n = nameNow(), f = X.nm !== undefined && X.nm !== n; X.nm = n; look(f); } draw(); }
    D.addEventListener("visibilitychange", function () { if (D.hidden) return; X.front = Date.now(); draw(); look(Date.now() - X.last > 5000); }); W.addEventListener("focus", function () { X.front = Date.now(); }); W.addEventListener("online", function () { X.bad = 0; look(true); });
    if (!c.fast) W.addEventListener("storage", function (e) { if (e.key !== LS || !e.newValue) return; read(); draw(); });
    if (typeof W.MutationObserver === "function") { X.watch = new W.MutationObserver(function () { draw(); }); X.watch.observe(I.el, { childList: true }); }
    var hs = String(W.location.hash || ""); if (/^#tm=om/.test(hs)) try { W.history.replaceState(null, "", W.location.pathname + W.location.search); } catch (e) { }
    mine(); draw(); setTimeout(function () { look(true); }, c.fast ? 50 : 900);
    X.look = look; X.draw = draw; X.live = live; X.got = got; X.open = sheet; X.send = send; X.state = function () { return S; }; X.now = now; X.free = free; I.om = X; a.messages = X; return X;
  }
  TABRT.boot = function (APP, el, opts) { var a = boot.apply(TABRT, arguments), c = APP && APP.cfg && APP.cfg.msg; if (c && !(opts && (opts.test || opts.memory))) try { start(a, c); } catch (e) { if (W.console) W.console.warn("Office messages", e); } return a; };
})();
