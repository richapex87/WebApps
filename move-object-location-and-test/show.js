/* ---------- Answers look good by themselves (Rich, Jan 1, 2027: "the data should be visually appealing with no extra effort from the end user") ----------
   One place that says how a saved value is shown: in finished apps (rt_app.js), in the studio's preview and Test mode (e214_show.js) and in dashboards (dash_show.js). What is saved never changes.
   A kind is [kind, settings]:
     tel, mail, url                a number to call, an address to write to, a page to open. The round button does it, a tap on the value still edits it
     cur, num {u unit | y a year | i a number that names something}, day {due}, dt {due}, note
     yn                            Yes and No in the app's own color: neither of them is good or bad by itself
     pick {c: [good | warn | bad | na | p]}  a grade or a status, one color for each choice          bars {d: 1 up, -1 down, h: 1 green to red}
     who, code, vin, plate, track, zip, st, tag
   cfg.sh = {f: {field: [kind, settings]} the fields whose name or choices say more than their type, x: {field: 1} fields that somebody keeps plain, P: phone rules}. All other fields go by their type: kind().
   Each kind looks at the value once more: what doesn't read as a phone number, a name or a code is shown as it is. gen/showdefault/README.md */
var TABSHOW = (function () {
  "use strict";
  function str(v) { return v === undefined || v === null ? "" : String(v); }
  function esc(s) { return str(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function two(n) { return (n < 10 ? "0" : "") + n; }
  var ES = { "Call {t}": "Llamar a {t}", "Write to {t}": "Escribir a {t}", "Open {t}": "Abrir {t}" }, FR = { "Call {t}": "Appeler {t}", "Write to {t}": "\u00c9crire \u00e0 {t}", "Open {t}": "Ouvrir {t}" };
  /* E: {lang, cty: the app's country unless it is the US, P: phone rules, df: the theme's date format, h24, now, tr} */
  function loc(E) { return (/^[a-z]{2}$/.test(E.lang || "") ? E.lang : "en") + "-" + (E.cty && E.cty.c || "US"); }
  function intl(E, o) { try { return new Intl.DateTimeFormat(loc(E), Object.assign({ timeZone: "UTC", calendar: "gregory", numberingSystem: "latn" }, o)); } catch (e) { return new Intl.DateTimeFormat("en-US", Object.assign({ timeZone: "UTC" }, o)); } }

  /* ----- numbers ----- */
  var NUM = /^-?(\d+\.?\d*|\.\d+)$/;
  function swap(t, E) { return E.cty && typeof TABFMT !== "undefined" ? TABFMT.swap(t, E.cty) : t; }
  function unit(u, n, E) {
    if (u.charAt(0) !== "~") return u; var k = u.slice(1), L; try { L = new Intl.NumberFormat(E.lang || "en", { style: "unit", unit: k, unitDisplay: "long" }).formatToParts(Math.abs(n)).filter(function (p) { return p.type === "unit"; }); if (L[0]) return L[0].value.trim(); } catch (e) { } return k + (Math.abs(n) === 1 ? "" : "s");
  }
  /* commas and the decimals as they were typed. Years, numbers that name something, and what starts with a zero stay as they are */
  function num(v, o, E) {
    v = str(v).trim(); if (!NUM.test(v) || v.length > 18) return null; var m = /^(-?)(\d*)(\.\d*)?$/.exec(v), n = +v, t = m[2] || "0", year = o.y && /^[12]\d{3}$/.test(v);
    if (year || o.i || /^0\d/.test(t)) return { t: v, u: "", n: n }; t = m[1] + t.replace(/\B(?=(\d{3})+(?!\d))/g, ",") + (m[3] === "." ? "" : m[3] || ""); return { t: swap(t, E), u: o.u && !o.y ? unit(o.u, n, E) : "", n: n };
  }
  function cash(v, E) {
    v = str(v).trim(); if (!NUM.test(v)) return null; var n = +v, H = E.cty, t, d; if (H && typeof TABFMT !== "undefined") { d = /^(JPY|KRW|VND|CLP|ISK|PYG|UGX|XAF|XOF|RWF)$/.test(H.cur) ? 0 : 2; t = TABFMT.money(Math.abs(n), H, d, H.sym); }
    else { t = Math.abs(n).toFixed(2); t = "$" + (/e/.test(t) ? t : t.replace(/\B(?=(\d{3})+(?!\d)\.)/g, ",").replace(/\B(?=(\d{3})+\.)/g, ",")); } return (n < 0 ? "-" : "") + t;
  }

  /* ----- phone numbers ----- */
  function tel(v, E) {
    v = str(v).trim(); var d = v.replace(/\D/g, ""), x = /(?:\s*(?:x|ext\.?|#)\s*(\d{1,6}))$/i.exec(v), b = x ? v.slice(0, x.index) : v, n = b.replace(/\D/g, ""), e = x ? " x" + x[1] : "", home = E.cty && E.cty.c || "US", plus = /^(\+|00|011)/.test(b), r, t, nanp = !E.cty || /^(US|CA|PR|DO|JM|BS|TT|BB)$/.test(home);
    if (!d || /[a-z]{2,}/i.test(b) || !/^[\d\s()+.\/-]+$/.test(b) || n.length < 7 || n.length > 17) return null;
    if (!plus && nanp) { if (n.length === 7) return { t: n.slice(0, 3) + "-" + n.slice(3) + e, h: "tel:" + n }; if (n.length === 11 && n.charAt(0) === "1") n = n.slice(1); if (n.length !== 10) return { t: v, h: "tel:" + n }; return { t: "(" + n.slice(0, 3) + ") " + n.slice(3, 6) + "-" + n.slice(6) + e, h: "tel:+1" + n + (x ? "," + x[1] : "") }; }
    t = v; if (typeof TABENTRY !== "undefined" && E.P) { r = TABENTRY.phone(v, home, 1, E.P, true); if (r.r && !r.bad) t = r.t; else if (/^\+?\d+$/.test(b)) t = b + e; } return { t: t, h: "tel:" + (plus ? "+" + n.replace(/^(00|011)/, "") : n) + (x ? "," + x[1] : "") };
  }
  /* what is typed so far, written as a number. null: leave it alone */
  function telType(v, E) { if (!v || /[a-z]{2,}/i.test(v.replace(/\s*(x|ext\.?)\s*\d*$/i, "")) || typeof TABENTRY === "undefined") return null; var r, n = v.replace(/\D/g, ""); if (/(x|ext?\.?|#)\s*$/i.test(v) || n.length < 4) return null; r = TABENTRY.phone(v, E.cty && E.cty.c || "US", 1, E.P || {}, false); return r.t && !r.bad && r.t !== v ? r.t : null; }
  /* what goes into the record: the digits, as it was typed before this look came */
  function telKeep(v) { v = str(v).trim(); var x = /(?:\s*(?:x|ext\.?|#)\s*(\d{1,6}))$/i.exec(v), b = x ? v.slice(0, x.index) : v; if (!/^[\d\s()+.\/-]+$/.test(b) || b.replace(/\D/g, "").length < 7) return v; return (/^\s*\+/.test(b) ? "+" : "") + b.replace(/\D/g, "") + (x ? " x" + x[1] : ""); }

  /* ----- addresses to open ----- */
  var MAIL = /^[^\s@<>"',;:()\[\]\\]+@[^\s@<>"',;:()\[\]\\]+\.[a-z]{2,24}$/i, TLD = /\.(com|org|net|gov|edu|mil|info|biz|io|co|us|ca|mx|uk|ie|fr|de|es|it|nl|be|ch|at|se|no|dk|fi|pl|pt|eu|au|nz|in|jp|cn|br|app|dev|ai|tv|me|shop|store|online|site|club|news)$/i;
  function link(v) { v = str(v).trim(); var m = /^(https?:\/\/)?((?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,24})(:\d{1,5})?([\/?#][^\s<>"]*)?$/i.exec(v); if (!m || !m[1] && !/^www\./i.test(m[2]) && !TLD.test(m[2])) return null; return { t: m[2].replace(/^www\./i, "") + (m[3] || "") + (m[4] && m[4] !== "/" ? m[4] : ""), h: (m[1] ? m[1].toLowerCase() : "https://") + m[2] + (m[3] || "") + (m[4] || "") }; }
  function mail(v) { v = str(v).trim(); return MAIL.test(v) ? { t: v, h: "mailto:" + encodeURIComponent(v).replace(/%40/g, "@").replace(/%2B/gi, "+") } : null; }

  /* ----- days ----- */
  function day(v) {
    v = str(v).trim(); var m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:[ ,]+(.+))?$/.exec(v), y, mo, d, r, t; if (m) { mo = +m[1]; d = +m[2]; y = +m[3]; r = m[4]; } else if ((m = /^(\d{4})-(\d\d)-(\d\d)(?:[T ](.+))?$/.exec(v))) { y = +m[1]; mo = +m[2]; d = +m[3]; r = m[4]; } else return null;
    t = new Date(Date.UTC(y, mo - 1, d)); if (t.getUTCMonth() !== mo - 1 || t.getUTCDate() !== d) return null; var o = { y: y, m: mo, d: d, u: t.getTime() }; if (r) { m = /^(\d{1,2}):(\d\d)(?::\d\d(?:\.\d+)?)?\s*(am|pm)?\s*$/i.exec(r); if (!m) return null; o.h = +m[1] % (m[3] ? 12 : 24) + (/pm/i.test(m[3] || "") ? 12 : 0); o.mi = +m[2]; if (o.mi > 59) return null; } return o;
  }
  function dayText(D, E) {
    var F = E.df || "", w = intl(E, { weekday: "short" }).format(D.u), a = two(D.m), b = two(D.d); if (F === "ISO" || F === "DOT" || F === "USS" || F === "EU" && !E.cty) return w + " " + (F === "ISO" ? D.y + "-" + a + "-" + b : F === "DOT" ? b + "." + a + "." + D.y : F === "EU" ? b + "/" + a + "/" + D.y : a + "/" + b + "/" + two(D.y % 100));
    return intl(E, { weekday: "short", month: F === "LONG" ? "long" : "short", day: "numeric", year: "numeric" }).format(D.u);
  }
  function hour(D, E) { var u = Date.UTC(D.y, D.m - 1, D.d, D.h, D.mi); if (E.h24 || E.cty && E.cty.h24) return two(D.h) + ":" + two(D.mi); return intl(E, { hour: "numeric", minute: "2-digit", hour12: true }).format(u).replace(/[\u202f\u00a0]/g, " "); }
  function when(D, E) { var F = E.df || "", n = E.now || new Date(), s = /^(ISO|DOT|USS)$/.test(F) || F === "EU" && !E.cty ? dayText(D, E) : intl(E, D.y === n.getFullYear() ? { month: "short", day: "numeric" } : { month: "short", day: "numeric", year: "numeric" }).format(D.u); return s + ", " + hour(D, E); }
  /* "in 3 days", near enough to matter */
  function near(D, E) { var n = E.now || new Date(), k = Math.round((D.u - Date.UTC(n.getFullYear(), n.getMonth(), n.getDate())) / 864e5); if (k > 90 || k < -30) return ""; try { return new Intl.RelativeTimeFormat(E.lang || "en", { numeric: "auto" }).format(k, "day"); } catch (e) { return ""; } }

  /* ----- people, codes, places ----- */
  var NOBODY = /^(none|nobody|no one|unknown|same|self|me|n\/?a|na|yes|no|not .*|all|everyone|various|tbd|other|staff|manager|supervisor|office|shop|guest|customer|owner|walk[- ]?in)$/i, FIRM = /\b(inc|llc|ltd|corp|co|company|gmbh|dept|department|team|crew|shop|hospital|clinic|office|city|county|state|services?|supply|school|university|church|bank|store|center|centre|group|industries|foods|farms?|sons|brothers|partners|associates|systems|solutions|logistics|construction|electric|plumbing|roofing|security|police|fire|lab|labs|laboratory|warehouse|dock|line|desk|station|truck|unit|room|building|floor|shift|management|engineering|maintenance|quality|production|shipping|receiving|front|main)\b\.?/i;
  function person(v) { v = str(v).trim().replace(/\s+/g, " "); var W = v.split(" "); if (!v || v.length > 40 || W.length > 4 || /[\d,;:\/&@()+]/.test(v) || NOBODY.test(v) || FIRM.test(v)) return ""; if (!W.every(function (w, i) { return /^(de|del|de la|la|van|von|der|den|di|da|dos|du|bin|al|el|y|ter|ten|jr\.?|sr\.?|ii|iii)$/i.test(w) && i || /^[A-Z\u00c0-\u00de\u0100-\u024f][A-Za-z\u00c0-\u024f.'\u2019-]*$/.test(w); })) return ""; if (W.length === 1 && v.length < 4 && v === v.toUpperCase()) return ""; W = W.filter(function (w, i) { return !i || !/^(jr|sr|ii|iii)\.?$/i.test(w); }); return (W[0].charAt(0) + (W.length > 1 ? W[W.length - 1].charAt(0) : "")).toUpperCase(); }
  /* the pieces of a code: long rows of digits in fours, so they can be read out. Copying it gives the code without the gaps */
  function parts(v, k) {
    v = str(v).trim(); if (k === "vin") return v.length === 17 ? [v.slice(0, 3), v.slice(3, 9), v.slice(9)] : [v]; var L = []; if (k === "track") { var b = v.replace(/\s+/g, ""); if (/^1Z[0-9A-Z]{16}$/i.test(b)) return [b.slice(0, 2), b.slice(2, 5), b.slice(5, 8), b.slice(8, 10), b.slice(10, 14), b.slice(14)]; if (b.length > 8 && b.length < 36) return b.match(/.{1,4}/g); return [v]; }
    v.split(/(\d{7,})/).forEach(function (x) { if (!x) return; if (!/^\d{7,}$/.test(x)) { L.push(x); return; } var n = x.length, s = n % 3 === 0 && n < 10 ? 3 : 4, i = 0; while (i < n) { var q = n - i; if (q > s && q - s === 1) { L.push(x.slice(i, i + s - 1)); i += s - 1; } else { L.push(x.slice(i, i + s)); i += s; } } }); for (var j = L.length - 1; j > 0; j--) if (/[-\/#_.]$/.test(L[j - 1])) L.splice(j - 1, 2, L[j - 1] + L[j]); return L;
  }
  function isCode(v) { v = str(v).trim(); return !!v && v.length < 41 && /\d/.test(v) && v.split(/\s+/).length < 5 && !/\b[a-z]{3,}\b/.test(v); }
  var STATES = "AL=Alabama,AK=Alaska,AZ=Arizona,AR=Arkansas,CA=California,CO=Colorado,CT=Connecticut,DE=Delaware,DC=District of Columbia,FL=Florida,GA=Georgia,HI=Hawaii,ID=Idaho,IL=Illinois,IN=Indiana,IA=Iowa,KS=Kansas,KY=Kentucky,LA=Louisiana,ME=Maine,MD=Maryland,MA=Massachusetts,MI=Michigan,MN=Minnesota,MS=Mississippi,MO=Missouri,MT=Montana,NE=Nebraska,NV=Nevada,NH=New Hampshire,NJ=New Jersey,NM=New Mexico,NY=New York,NC=North Carolina,ND=North Dakota,OH=Ohio,OK=Oklahoma,OR=Oregon,PA=Pennsylvania,RI=Rhode Island,SC=South Carolina,SD=South Dakota,TN=Tennessee,TX=Texas,UT=Utah,VT=Vermont,VA=Virginia,WA=Washington,WV=West Virginia,WI=Wisconsin,WY=Wyoming";
  function state(v) { var m = /^[a-z]{2}$/i.test(str(v).trim()) && new RegExp("(?:^|,)" + str(v).trim().toUpperCase() + "=([^,]+)").exec(STATES); return m ? m[1] : ""; }
  function zip(v, E) { v = str(v).trim(); if (/^\d{9}$/.test(v) && !E.cty) return v.slice(0, 5) + "-" + v.slice(5); if (/^[a-z]\d[a-z]\d[a-z]\d$/i.test(v)) return (v.slice(0, 3) + " " + v.slice(3)).toUpperCase(); return v; }

  /* ---------- the value as words, for lists, printed pages, mails and dashboards. null: as it is ---------- */
  function text(s, v, E) {
    v = str(v); if (!s || v.trim() === "") return null; E = E || {}; var k = s[0], o = s[1] || {}, r, D;
    if (k === "auto") k = MAIL.test(v.trim()) ? "mail" : ""; if (k === "tel") return (r = tel(v, E)) && r.t; if (k === "num") return (r = num(v, o, E)) && r.t + (r.u ? " " + r.u : ""); if (k === "cur") return cash(v, E);
    if (k === "day" && (D = day(v))) return D.h === undefined ? dayText(D, E) : when(D, E); if (k === "dt" && (D = day(v))) return D.h === undefined ? dayText(D, E) : when(D, E); if (k === "zip") return zip(v, E); return null;
  }

  /* ---------- what a field is by its type alone, when it wears no look or the studio's own ---------- */
  function kind(c, sp) {
    if (!c || c.cmd && c.cmd !== "field") return null; var s = c.settings || {}, rf = s.renderfunction || "", t = c.type || "text", bare = !str(s.extra).replace(/^\{\s*\}$/, ""); if (s.multi || s.countdownduration || s.password || c._tmr || c._cx) return null; if (sp) return sp; if (!bare && rf) return null;
    if (t === "phone") return /^(|@atPhone|@atContact)$/.test(rf) ? ["tel"] : null; if (t === "currency") return rf ? null : ["cur"]; if (t === "number" || t === "integer") return /^(|@atNumber)$/.test(rf) ? ["num"] : null; if (t === "signed") return rf ? null : ["num"];
    if (t === "date") return /^(|@atDate)$/.test(rf) ? ["day"] : null; if (t === "datetime") return /^(|@atDateTime)$/.test(rf) ? ["dt"] : null; if (t === "timenow") return rf ? null : ["dt"];
    if (t === "text") return s.multiline ? (rf ? null : ["note"]) : /^(|@atChip|@atContact)$/.test(rf) ? ["auto"] : null; return null;
  }

  /* ---------- drawn ---------- */
  var PIC = { call: '<path d="M22 16.920v3a2 2 0 0 1-2.180 2 19.790 19.790 0 0 1-8.630-3.070 19.500 19.500 0 0 1-6-6 19.790 19.790 0 0 1-3.070-8.670A2 2 0 0 1 4.110 2h3a2 2 0 0 1 2 1.720c.13.960.36 1.900.7 2.810a2 2 0 0 1-.45 2.110L8.090 9.910a16 16 0 0 0 6 6l1.270-1.270a2 2 0 0 1 2.110-.45c.91.340 1.850.570 2.810.7A2 2 0 0 1 22 16.920z"/>', mail: '<rect x="2.500" y="5" width="19" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>', open: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>', day: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>' };
  function pic(k, c, z) { return '<svg width="' + z + '" height="' + z + '" viewBox="0 0 24 24" fill="none" stroke="' + c + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:0 0 auto">' + PIC[k] + "</svg>"; }
  function tint(c, a) { return "linear-gradient(rgba(255,255,255," + a + "),rgba(255,255,255," + a + "))," + c; }
  /* the app's own color, corners and buttons, from its theme */
  function kit(run) {
    function ask(f, a, d) { var r; try { r = run(f, a); } catch (e) { } r = typeof r === "string" ? r : ""; return r && r.length < 60 ? r : d; }
    var K = { p: ask("@thmColor", ["p"], "#0B558E"), good: ask("@thmColor", ["good"], "#198038"), bad: ask("@thmColor", ["bad"], "#DA1E28"), warn: "#A15C00", na: "#5F6B78", r: ask("@thmRadius", ["btn"], "8px"), rs: ask("@thmRadius", ["small"], "4px"), df: ask("@thmTheme", ["date"], ""), h24: ask("@thmTheme", ["time"], "") === "24" }; if (!/^#[0-9a-f]{6}$/i.test(K.p)) K.p = "#0B558E"; if (K.rs === "50%") K.rs = "8px"; if (/^(US|)$/.test(K.df)) K.df = "";
    K.btn = function (h, st, c, css) { var r; try { r = run("@thmBtn", [h, st, c, css]); } catch (e) { } return typeof r === "string" && /^<div/.test(r) ? r : null; }; return K;
  }
  /* A cell of a table is bare: dates without the day's name and numbers without the unit, since the column says it.
     X: {K kit, E how to write it, im: 1 the studio's preview, where nothing is called or opened, tx(choice) a choice's words, bare: 1 nothing but the value (a cell of a table), ro} */
  function go(k, r, X) { var say = (X.E.tr || function (s) { return s; })({ call: "Call {t}", mail: "Write to {t}", open: "Open {t}" }[k]).replace("{t}", r.t), a = ' class="sh-go" title="' + esc(say) + '" aria-label="' + esc(say) + '" style="color:' + X.K.p + ";background:" + tint(X.K.p, "0.88") + '">' + pic(k, X.K.p, 18); return X.im ? "<span" + a + "</span>" : '<a href="' + esc(r.h) + '"' + (k === "open" ? ' target="_blank" rel="noopener noreferrer"' : "") + a + "</a>"; }
  /* look: the value stands by itself, in the app's color. Otherwise it stands in the field's box */
  function wrap(h, look, X, goes, css) {
    if (X.bare) return (goes || "") + '<span style="' + (css || "") + '">' + h + "</span>"; if (look) return '<div class="sh-r">' + (goes || "") + '<div data-ed="1" class="rfed" style="flex:1;min-width:0">' + h + "</div></div>";
    return goes ? '<div class="sh-r"><div class="inp" data-ed="1" style="flex:1;min-width:0">' + h + "</div>" + goes + "</div>" : '<div class="inp" data-ed="1"' + (css ? ' style="' + css + '"' : "") + ">" + h + "</div>";
  }
  var STEP = ["-10", "-1", "+1", "+10"];
  function choices(s, c, v, X) {
    var k = s[0], o = s[1] || {}, L = c.list || [], K = X.K, cur = -1, n = L.length, out, lib = !!((c.settings || {}).renderfunction), req = ""; L.forEach(function (x, i) { if (v !== "" && String(x.value) === v) cur = i; });
    if (v !== "" && cur < 0) return null; if (lib && v === "") try { req = str(X.run("@thmReq", [X.set, v])); } catch (e) { }
    if (k === "bars") {
      var box = 16 + (n - 1) * 9, heat = ["#198038", "#C77700", "#E0600B", "#DA1E28"]; return '<div style="display:flex;flex-flow:row nowrap;' + esc(req) + '">' + L.map(function (x, i) { var q = o.d < 0 ? n - 1 - i : i, cq = o.d < 0 ? n - 1 - cur : cur, col = o.h ? heat[n < 2 ? 0 : Math.round(q * 3 / (n - 1))] : K.p, on = cur >= 0 && q <= cq; return '<div class="bl" data-bi="' + i + '" style="flex:1 1 0;min-width:0;cursor:pointer"><div style="padding:4px 2px;text-align:center"><div style="height:' + box + 'px;display:flex;align-items:flex-end;justify-content:center"><div class="sh-bar" style="width:70%;height:' + (16 + q * 9) + "px;background:" + (on ? o.h ? heat[Math.round(cq * 3 / (n - 1))] : K.p : "#E1E5EA") + ";border-radius:" + K.rs + " " + K.rs + ' 0 0"></div></div><div style="font-size:12.500px;margin-top:5px;overflow-wrap:break-word;color:' + (i === cur ? "#1E2328" : "#5F6B78") + ";font-weight:" + (i === cur ? 800 : 500) + '">' + X.tx(x) + "</div></div></div>"; }).join("") + "</div>";
    }
    /* amber with dark words where the theme fills the button, a darker amber where it only draws it */
    function face(t, st, q) { var css = "display:flex;align-items:center;justify-content:center;", b; if (q === "warn" && st === "on") { b = K.btn(t, st, "#F5B301", css); if (b && /color:#FFFFFF/i.test(b)) return b.replace(/color:#FFFFFF/gi, "color:#1E2328"); } return K.btn(t, st, K[q] || K.p, css); }
    out = L.map(function (x, i) { var q = k === "pick" ? (o.c || [])[i] || "p" : "p", col = K[q] || K.p, st = i === cur ? "on" : v !== "" ? "dim" : "off", b = lib ? face("<span>" + X.tx(x) + "</span>", st, v === "" ? "p" : q) : null; return b === null ? null : '<div class="bl" data-bi="' + i + '" style="flex:1">' + b + "</div>"; });
    if (out.every(Boolean)) return '<div style="display:flex;flex-flow:row wrap;' + esc(req) + '">' + out.join("") + "</div>"; if (lib) return null;
    return '<div class="blst">' + L.map(function (x, i) { var q = k === "pick" ? (o.c || [])[i] || "p" : "p", col = K[q] || K.p; return '<div class="b' + (i === cur ? " on" : "") + '" data-bi="' + i + '"' + (i === cur && q !== "p" ? ' style="background:' + (q === "warn" ? "#F5B301" : col) + ";border-color:" + (q === "warn" ? "#F5B301" : col) + ";color:" + (q === "warn" ? "#1E2328" : "#FFFFFF") + '"' : "") + ">" + X.tx(x) + "</div>"; }).join("") + "</div>";
  }
  function tag(t, col, K, dot) { return '<span style="display:inline-flex;align-items:center;gap:7px;padding:4px 12px;border-radius:' + K.r + ";background:" + tint(col, "0.88") + ";color:" + col + ';font-weight:700;font-size:15px">' + (dot ? '<span aria-hidden="true" style="flex:0 0 auto;width:9px;height:9px;border-radius:50%;background:' + col + '"></span>' : "") + t + "</span>"; }
  /* the whole answer. null: it is drawn as before */
  function html(s, c, v, X) {
    v = str(v); if (!s) return null; var k = s[0], o = s[1] || {}, K = X.K, E = X.E, rf = (c.settings || {}).renderfunction || "", look = !!rf, t = c.type || "text", r, h, D, L, g, col, mono = "font-family:ui-monospace,SFMono-Regular,Consolas,Menlo,monospace;";
    if (t === "buttonlist" && /^(yn|pick|bars)$/.test(k) && !X.bare) return (c.list || []).length ? choices(s, c, v, X) : null; if (v.trim() === "") return null;
    if (k === "auto") { k = MAIL.test(v.trim()) ? "mail" : link(v) ? "url" : ""; if (!k) return null; }
    if (k === "tel" || k === "mail" || k === "url") {
      r = k === "tel" ? tel(v, E) : k === "mail" ? mail(v) : link(v) || mail(v); if (!r) return null; if (k === "url" && /^mailto/.test(r.h)) k = "mail"; g = go(k === "tel" ? "call" : k === "mail" ? "mail" : "open", r, X);
      h = k === "tel" ? '<span style="white-space:nowrap' + (look ? ";font-size:18px;font-weight:700;color:#1E2328" : "") + '">' + esc(r.t) + "</span>" : '<span class="sh-cut" style="' + (look ? "font-size:16px;font-weight:700;color:#1E2328" : "") + '">' + esc(r.t) + "</span>"; return wrap(h, look, X, X.bare ? "" : g);
    }
    if (X.bare && /^(who|note|st|track|plate)$/.test(k)) return null; /* a column has its name above it and little room: words, no pictures */
    if (k === "num") {
      r = num(v, X.bare ? Object.assign({}, o, { u: "" }) : o, E); if (!r) return null; if (look && !X.bare) return '<div data-ed="1" class="rfed"><span style="display:inline-flex;align-items:baseline;gap:6px;padding:4px 12px;border-radius:' + K.r + ";background:" + tint(K.p, "0.90") + '"><span style="font-size:20px;font-weight:800;color:' + K.p + '">' + esc(r.t) + "</span>" + (r.u ? '<span style="font-size:14px;color:#5F6B78">' + esc(r.u) + "</span>" : "") + "</span></div>";
      h = esc(r.t) + (r.u ? ' <span style="color:#5F6B78">' + esc(r.u) + "</span>" : ""); if (X.bare) return h; if (t === "integer") return '<div style="display:flex;gap:4px;align-items:center"><div class="inp" data-ed="1" style="flex:1">' + h + "</div>" + STEP.map(function (d) { return '<span class="stepb" data-step="' + d + '">' + d + "</span>"; }).join("") + "</div>"; if (t === "signed") return '<div style="display:flex;gap:4px"><div class="inp" data-ed="1" style="flex:1">' + h + '</div><span class="stepb" data-step="neg">+/-</span></div>'; return wrap(h, 0, X);
    }
    if (k === "cur") { r = cash(v, E); return r === null ? null : wrap(esc(r), 0, X, "", "font-variant-numeric:tabular-nums"); }
    if (k === "day" || k === "dt") { D = day(v); if (!D) return null; if (X.bare) return esc(D.h === undefined ? dayText(D, E).replace(/^\S+,? /, "") : when(D, E)); r = D.h === undefined ? dayText(D, E) : when(D, E); g = o.due && !X.ro ? near(D, E) : ""; h = (look || !X.bare ? pic("day", look ? K.p : "#5F6B78", look ? 20 : 17) : "") + '<span>' + esc(r) + "</span>" + (g ? '<span style="font-weight:500;color:#5F6B78">' + esc(g) + "</span>" : ""); return wrap('<span style="display:inline-flex;align-items:center;flex-wrap:wrap;gap:2px 8px' + (look ? ";font-size:16px;font-weight:700;color:#1E2328" : "") + '">' + h + "</span>", look, X); }
    if (k === "note") return X.bare ? null : wrap(esc(v), 0, X, "", "min-height:64px;white-space:pre-wrap;line-height:1.45;border-left:4px solid " + K.p + ";background:" + tint(K.p, "0.93"));
    if (k === "who") { r = person(v); if (!r) return null; var z = X.bare || !look ? 26 : 36; return wrap('<span style="display:flex;align-items:center;gap:9px"><span aria-hidden="true" style="flex:0 0 auto;width:' + z + "px;height:" + z + 'px;border-radius:50%;background:' + K.p + ";color:#FFFFFF;display:inline-flex;align-items:center;justify-content:center;font-weight:800;font-size:" + (z > 30 ? 14 : 11) + 'px">' + esc(r) + '</span><span style="min-width:0;overflow-wrap:anywhere' + (look ? ";font-size:16px;font-weight:700;color:#1E2328" : "") + '">' + esc(v) + "</span></span>", look, X); }
    if (k === "code" || k === "vin" || k === "track" || k === "plate") {
      if (!isCode(v) && !(k === "plate" && v.length < 12)) return null; if (k === "plate") h = '<span style="display:inline-block;padding:3px 12px;border:2px solid #5F6B78;border-radius:6px;background:#FFFFFF;color:#1E2328;' + mono + 'font-weight:800;letter-spacing:.08em;white-space:nowrap">' + esc(v) + "</span>";
      else { L = parts(v, k); h = '<span class="sh-code" style="' + mono + "font-weight:700;color:#1E2328" + (look ? ";font-size:16px;padding:5px 10px;border-radius:" + K.rs + ";background:" + tint(K.p, "0.90") : "") + '">' + L.map(function (x) { return "<span>" + esc(x) + "</span>"; }).join("") + "</span>"; } return wrap(h, look, X);
    }
    if (k === "zip") { r = zip(v, E); return r === v && look ? null : wrap('<span style="letter-spacing:.04em' + (look ? ";font-size:18px;font-weight:700;color:#1E2328" : "") + '">' + esc(r) + "</span>", look, X); }
    if (k === "st") { r = state(v); /* the look with the map writes IL twice, so it gets the name */ if (r && /^@atState$/.test(rf) && !X.bare) { h = X.run(rf, [r, X.set]); return h && h.html ? wrap(h.html, look, X) : null; } return r && !/^@atState$/.test(rf) ? wrap('<span style="display:inline-flex;align-items:center;gap:8px"><span style="font-size:13px;font-weight:800;letter-spacing:.05em;padding:2px 8px;border-radius:999px;border:1px solid ' + K.p + ";background:" + tint(K.p, "0.90") + ";color:" + K.p + '">' + esc(v.trim().toUpperCase()) + "</span><span" + (look ? ' style="font-size:16px;font-weight:700;color:#1E2328"' : "") + ">" + esc(r) + "</span></span>", look, X) : null; }
    if (k === "tag" || k === "pick" || k === "yn") { var i = -1; (c.list || []).forEach(function (x, n) { if (String(x.value) === v) i = n; }); if (i < 0 && (c.list || []).length || v.length > 40) return null; col = K[k === "pick" ? (o.c || [])[i] || "p" : "p"] || K.p; h = tag(i < 0 ? esc(v) : X.tx(c.list[i]), col, K, 1); if (X.bare) return h.replace("padding:4px 12px", "padding:1px 9px").replace("font-size:15px", "font-size:13.500px"); return wrap(h, look, X, "", look ? "" : "padding-top:5px;padding-bottom:5px"); }
    if (k === "bars") { var q = -1, n = (c.list || []).length, H = ["#198038", "#A15C00", "#C2410C", "#DA1E28"]; (c.list || []).forEach(function (x, j) { if (String(x.value) === v) q = o.d < 0 ? n - 1 - j : j; }); if (q < 0) return null; col = o.h ? H[Math.round(q * 3 / (n - 1))] : K.p; h = '<span style="display:inline-flex;align-items:center;gap:9px"><span aria-hidden="true" style="display:inline-flex;align-items:flex-end;gap:2px;height:18px">' + (c.list || []).map(function (x, j) { return '<span style="width:5px;height:' + (7 + Math.round(j * 11 / (n - 1))) + "px;border-radius:1px;background:" + (j <= q ? col : "#D5DAE0") + '"></span>'; }).join("") + '</span><span style="font-weight:700;color:#1E2328">' + X.tx(c.list[o.d < 0 ? n - 1 - q : q]) + "</span></span>"; return wrap(h, look, X); }
    return null;
  }

  /* ---------- a finished app. T: {tr, words, resolve, settings} ---------- */
  function attach(I, T) {
    var C = I.A.cfg.sh || {}, F = C.f || {}, N = C.x || {}, K = null, KF = "", last = {}; [["es", ES], ["fr", FR]].forEach(function (x) { if (T.words[x[0]]) Object.keys(x[1]).forEach(function (k) { if (!T.words[x[0]][k]) T.words[x[0]][k] = x[1][k]; }); });
    function en(c) { return c._en ? c._en.k === "phone" && /^(|@atPhone)$/.test((c.settings || {}).renderfunction || "") ? ["tel"] : null : undefined; }
    function spec(c) { var f = c.groupPath, e; if (!f || f === "UserLanguage" || N[f] || C.only && !F[f]) return null; e = en(c); return e !== undefined ? e : kind(c, F[f]); }
    /* money that wears the studio's own look is drawn by it; where only words go, it is written here */
    function word(c) { var s = spec(c), q = c.settings || {}; return s || (c.type === "currency" && q.renderfunction === "@atCurrency" && !str(q.extra).replace(/^\{\s*\}$/, "") && !C.only ? ["cur"] : null); }
    function E() { var z = I.A.cfg.cty; return { lang: I.lang, cty: z && z.c !== "US" ? z : null, P: C.P || (I.A.cfg.entry || {}).P || {}, df: K ? K.df : "", h24: K ? K.h24 : 0, tr: function (s) { return T.tr(I, s); } }; }
    function need(it) { var k = I.lang + "|" + (I.rec && I.rec.data.UserLanguage || ""); if (!K || KF !== k) { K = kit(function (f, a) { return it.run(f, a); }); KF = k; } return K; }
    var X = I.sh = {
      spec: spec, E: E,
      body: function (c, v, G, it) { var s = spec(c); if (!s) return null; try { need(it); return html(s, c, v, { K: K, E: E(), ro: I.ro, tx: function (x) { return T.resolve(x.text === undefined || x.text === "" ? x.value : x.text, G, it); }, run: function (f, a) { return it.run(f, a); }, set: T.settings(c, v, G) }); } catch (e) { return null; } },
      /* one cell of a table: the same look without the field's box */
      cell: function (c, v, G, it) { var s = word(c); if (!s) return null; try { need(it); return html(s, c, v, { K: K, E: E(), ro: 1, bare: 1, tx: function (x) { return T.resolve(x.text === undefined || x.text === "" ? x.value : x.text, G, it); } }); } catch (e) { return null; } },
      text: function (c, v) { try { return c ? text(word(c), v, E()) : null; } catch (e) { return null; } },
      edit: function (c, ctl) { var s = spec(c); if (s) box(s, c, ctl, E()); },
      keep: function (c, nv, was) { var s = spec(c); return s && s[0] === "tel" ? kept(nv, was, E()) : nv; }
    }; return X;
  }
  /* the box while somebody types: the right keyboard, and a phone number gets its spaces and signs as it grows */
  function box(s, c, ctl, E) {
    if (!ctl || ctl.tagName !== "INPUT") return; var k = s[0], t = ctl.type, was; if (k === "mail" && t === "text") { ctl.inputMode = "email"; ctl.setAttribute("autocapitalize", "none"); ctl.setAttribute("autocorrect", "off"); ctl.spellcheck = false; } if (k === "url" && t === "text") { ctl.inputMode = "url"; ctl.setAttribute("autocapitalize", "none"); ctl.setAttribute("autocorrect", "off"); ctl.spellcheck = false; }
    if (k === "who" && t === "text") { ctl.setAttribute("autocapitalize", "words"); ctl.spellcheck = false; } if (/^(code|vin|plate|track)$/.test(k) && t === "text") { ctl.spellcheck = false; ctl.setAttribute("autocorrect", "off"); } if (k !== "tel") return;
    if (ctl.type === "text") ctl.type = "tel"; ctl.setAttribute("autocomplete", "off"); ctl.spellcheck = false; var r = tel(ctl.value, E); if (r) ctl.value = r.t; was = ctl.value;
    ctl.addEventListener("input", function () { var v = ctl.value, at = ctl.selectionStart, n; if (v.length > was.length && (at === null || at === v.length)) { n = telType(v, E); if (n !== null) ctl.value = n; } was = ctl.value; });
  }
  function kept(nv, was, E) { var r = tel(was, E); return str(nv).trim() === (r ? r.t : str(was)).trim() ? was : telKeep(nv); }
  var css = ".sh-r{display:flex;align-items:center;gap:10px;min-width:0}.sh-go{position:relative;flex:0 0 36px;width:36px;height:36px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;text-decoration:none;-webkit-tap-highlight-color:transparent}.sh-go:after{content:\"\";position:absolute;inset:-4px}.sh-go:focus-visible{outline:3px solid currentColor;outline-offset:2px}.sh-cut{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.sh-code{display:inline-block;max-width:100%;box-sizing:border-box;overflow-wrap:anywhere}.sh-code>span+span{margin-left:.4em}@media print{.sh-go{display:none}}";
  return { css: css, es: ES, fr: FR, text: text, html: html, kind: kind, kit: kit, attach: attach, box: box, kept: kept, tel: tel, telType: telType, telKeep: telKeep, num: num, cash: cash, day: day, dayText: dayText, when: when, near: near, person: person, parts: parts, isCode: isCode, link: link, mail: mail, state: state };
})();
