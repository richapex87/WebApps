/* ---------- Text size, light or dark, and high contrast, for the people who use an app (Rich, Jan 1, 2027: "Provide a font size slider option as a UI we can add to apps, like the language selector buttons, a standard end user comfort feature") ----------
   An item on a page: an HTML block with c._ds, and its label as the block's own words. It is no data field: nothing of it is in the record, in page progress or in what has to be filled in.
     c._ds = {k: "size" or "disp" (the small button that opens all three), l: "abc" (three letters) or "step" (minus and plus), nothing = the slider, b: "icon" or "wide" for the button, al: "l", "c" or "r",
              at: "end" (at the bottom, under Submit, Save draft and Delete: how the button comes) or "here" (where it stands in the list: how the slider comes),
              mx: the largest size in percent, mn: the smallest, pc: 0 without the percent, nl: 1 without the label, dk: 0 without light and dark, hc: 0 without high contrast}
   What a person picks is kept on that phone for that app ("tabapp-<app>-disp"), {s: 1.3, m: "dark", h: 1}, and only what isn't as the app came.
   How text grows, all in this one file: every size is multiplied by --tz.
     sheet()  reads the style sheets of the page and writes the lines about letters again, with --tz in them;
     style()  does the same for sizes written in an element (labels and looks have theirs there); walk() goes over what was just drawn, an observer sees what comes later;
     fit()    gives a narrow answer more columns, lets a crowded row wrap, and as the last resort makes that one place a step smaller, down to how it was.
   Boxes, pictures, maps and diagrams keep their size, so taps and drags land where they did. Nothing is touched as long as the size is 100 percent. On paper everything is as at 100 percent.
   Light, dark and contrast are rt_skin.js with the looks that came along in cfg.dsp. README: gen/textsize */
var TABDSP = (function () {
  "use strict";
  var W = typeof window !== "undefined" ? window : {}, LARGE = 24, WIDE = 200, OFF = "leaflet-|ta-zsvg|ta-wm";
  var ES = { "Text size": "Tama\u00f1o del texto", "Display": "Pantalla", "Smaller text": "Texto m\u00e1s peque\u00f1o", "Larger text": "Texto m\u00e1s grande", "Normal text": "Texto normal", "Large text": "Texto grande", "Largest text": "Texto muy grande", "{n} percent": "{n} por ciento", "Colors": "Colores", "Light": "Claro", "Dark": "Oscuro", "As the phone": "Como el tel\u00e9fono", "High contrast": "Alto contraste", "Back to normal": "Volver a lo normal", "Done": "Listo", "Only this app on this phone changes.": "Solo cambia esta aplicaci\u00f3n en este tel\u00e9fono." };
  var FR = { "Text size": "Taille du texte", "Display": "Affichage", "Smaller text": "Texte plus petit", "Larger text": "Texte plus grand", "Normal text": "Texte normal", "Large text": "Grand texte", "Largest text": "Tr\u00e8s grand texte", "{n} percent": "{n} pour cent", "Colors": "Couleurs", "Light": "Clair", "Dark": "Sombre", "As the phone": "Comme le t\u00e9l\u00e9phone", "High contrast": "Contraste \u00e9lev\u00e9", "Back to normal": "Revenir \u00e0 la normale", "Done": "Termin\u00e9", "Only this app on this phone changes.": "Seule cette application change, sur ce t\u00e9l\u00e9phone." };
  var CSS = ".ds-w{color:#1E2328}.ds-w .ds-l{display:flex;justify-content:space-between;align-items:baseline;gap:10px;font-size:13px;font-weight:600;color:#3A4048;margin-bottom:2px}.ds-l>span:first-child{min-width:0;overflow-wrap:anywhere}.ds-v{flex:0 0 auto;font-variant-numeric:tabular-nums}" +
    ".ds-s{display:flex;align-items:center;gap:6px}.ds-s input{flex:1 1 auto;min-width:60px;width:100%;height:44px;margin:0;accent-color:var(--ta-ml,#0B3A63);cursor:pointer}.ds-s input:focus-visible,.ds-w button:focus-visible{outline:3px solid #1F63D6;outline-offset:2px;border-radius:6px}" +
    ".ds-a{flex:0 0 auto;min-width:44px;min-height:44px;padding:0 6px;border:0;background:none;color:#1E2328;font-family:inherit;font-weight:700;line-height:1;cursor:pointer;-webkit-tap-highlight-color:transparent}.ds-a i,.ds-g i{font-style:normal}.ds-a[disabled]{opacity:.45;cursor:default}" +
    ".ds-g{display:flex;gap:8px}.ds-g button{flex:1 1 0;min-width:44px;min-height:52px;padding:4px 6px;border:1px solid #8A949F;border-radius:9px;background:#fff;color:#1E2328;font-family:inherit;font-weight:700;line-height:1.15;cursor:pointer}.ds-g button[aria-pressed=true]{background:var(--ta-m,#0B3A63);color:var(--ta-mi,#fff);border-color:var(--ta-ml,#0B3A63)}.ds-g.st{align-items:center}.ds-g.st button{flex:0 0 64px}.ds-g.st b{flex:1 1 auto;text-align:center;font-size:17px}" +
    ".ds-o{display:flex;justify-content:flex-end}.ds-o.l{justify-content:flex-start}.ds-o.c{justify-content:center}.ds-b{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;max-width:100%;padding:6px 14px;border:1px solid #8A949F;border-radius:22px;background:#fff;color:#1E2328;font-family:inherit;font-size:15px;font-weight:600;line-height:1.2;cursor:pointer;-webkit-tap-highlight-color:transparent}.ds-b svg{flex:0 0 auto}.ds-b span{min-width:0;overflow-wrap:break-word}.ds-o.wide .ds-b{width:100%;border-radius:9px}.ds-o.icon .ds-b{min-width:48px;padding:6px 12px}" +
    ".ds-dlg{align-items:flex-start!important;overflow:auto}.ds-box{margin-top:max(8px,env(safe-area-inset-top));max-height:none!important}.ds-box .ds-p{margin:0 0 16px}.ds-t{font-size:15px;font-weight:600;margin:0 0 6px;color:#1E2328}.ds-box .ds-l{font-size:15px;color:#1E2328}.ds-m{display:grid;grid-template-columns:repeat(auto-fit,minmax(92px,1fr));gap:8px}.ds-m button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;min-height:70px;padding:8px 6px;border:1px solid #8A949F;border-radius:10px;background:#fff;color:#1E2328;font-family:inherit;font-size:14px;font-weight:600;line-height:1.2;overflow-wrap:anywhere;cursor:pointer}.ds-m button[aria-pressed=true]{background:var(--ta-m,#0B3A63);color:var(--ta-mi,#fff);border-color:var(--ta-ml,#0B3A63)}" +
    ".ds-c{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;min-height:48px;padding:8px 2px;border:0;background:none;color:#1E2328;font-family:inherit;font-size:15px;font-weight:600;text-align:left;cursor:pointer}.ds-c>span:first-child{min-width:0;overflow-wrap:anywhere}.ds-sw{position:relative;flex:0 0 auto;width:50px;height:28px;border-radius:14px;border:2px solid #6B7480;background:#fff}.ds-sw::after{content:\"\";position:absolute;left:3px;top:3px;width:18px;height:18px;border-radius:50%;background:#6B7480}.ds-c[aria-checked=true] .ds-sw{background:var(--ta-m,#0B3A63);border-color:var(--ta-ml,#0B3A63)}.ds-c[aria-checked=true] .ds-sw::after{left:25px;background:var(--ta-mi,#fff)}.ds-n{margin:0 0 14px;font-size:13px;color:#4A525C}" +
    ".ds-end{margin-top:18px}html.rd-on.tzon .tabapp{padding-bottom:calc(52px*var(--tz,1) + env(safe-area-inset-bottom,0px))}.tzon .ta-acts,.tzon .ta-btns{flex-wrap:wrap}.tz-w *{min-width:0!important;max-width:100%!important;overflow-wrap:anywhere}.tz-w [style*=\"display:flex\"],.tz-w [style*=\"display: flex\"]{flex-wrap:wrap}@media print{html.tzon,html.tzon .tz-c{--tz:1!important;--tz2:1!important;--tznw:nowrap!important;--tzlc:initial!important}.ds-w{display:none!important}}";
  function esc(s) { return String(s === undefined || s === null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

  /* ----- the item's settings, and what a person picked ----- */
  function is(c) { return !!c && c.cmd === "html" && !!c._ds && /^(size|disp)$/.test(c._ds.k); }
  function num(v, a, b, d) { v = Math.round(+v / 10) * 10; return v >= a && v <= b ? v : d; }
  function cfgOf(d) { d = d || {}; var at = /^(end|here)$/.test(d.at) ? d.at : d.k === "disp" ? "end" : "here"; return { k: d.k === "disp" ? "disp" : "size", at: at, l: /^(abc|step)$/.test(d.l) ? d.l : "slide", b: /^(icon|wide)$/.test(d.b) ? d.b : "pill", al: /^[lcr]$/.test(d.al) ? d.al : at === "end" ? "c" : "r", mx: num(d.mx, 120, 200, 160), mn: num(d.mn, 80, 100, 90), pc: d.pc === 0 ? 0 : 1, nl: d.nl ? 1 : 0, dk: d.dk === 0 ? 0 : 1, hc: d.hc === 0 ? 0 : 1 }; }
  function clean(x) { var o = {}, s; if (!x || typeof x !== "object") return o; s = num(+x.s * 100, 80, 200, 100); if (s !== 100) o.s = s / 100; if (/^(light|dark|auto)$/.test(x.m)) o.m = x.m; if (x.h) o.h = 1; return o; }
  function size(st) { return st && st.s || 1; }

  /* ----- one size, with --tz in it. Large letters grow half as much: they are easy to read already, and a title has to stay a title ----- */
  function px(n, lim) { return "calc(" + n + "px*var(" + (+n >= (lim || LARGE) ? "--tz2" : "--tz") + ",1))"; }
  function atMost(n) { return "min(calc(" + n + "px*var(--tz,1)),100%)"; }
  function split(css) { var L = [], s = "", d = 0, q = "", i, ch; for (i = 0; i < css.length; i++) { ch = css[i]; if (q) { if (ch === q) q = ""; } else if (ch === '"' || ch === "'") q = ch; else if (ch === "(") d++; else if (ch === ")") d--; if (ch === ";" && !q && d <= 0) { L.push(s); s = ""; } else s += ch; } if (s.trim()) L.push(s); return L; }
  var ONE = /^\s*(-?[\d.]+)px\s*(!important)?\s*$/i;
  /* a declaration again, or null when nothing in it has to do with letters. o: t there are words in it, w and h its fixed box, css it is a line of a style sheet */
  function decl(p, v, o) {
    var m = ONE.exec(v), n = m ? +m[1] : NaN, bang = /!important/i.test(v) ? "!important" : "";
    if (p === "font-size") return m ? n >= 6 ? px(m[1]) + bang : null : null;
    if (p === "font") { var hit = false, w = v.replace(/(^|\s)([\d.]+)px(\s*\/\s*([\d.]+)px)?/, function (x, a, b, c, d) { if (+b < 6) return x; hit = true; return a + px(b) + (d ? "/" + px(d, +b >= LARGE ? 1 : 1e4) : ""); }); return hit ? w : null; }
    if (p === "line-height") return m && n >= 9 ? px(m[1], 30) + bang : null;
    if (p === "white-space") return /^\s*nowrap\b/i.test(v) ? "var(--tznw,nowrap)" + bang : null;
    if (p === "-webkit-line-clamp") return /^\s*\d+\s*$/.test(v) ? "var(--tzlc," + v.trim() + ")" : null;
    if (p === "grid-template-columns") { var g = v.replace(/\(([\d.]+)px - 100%\)/g, "($1px*var(--tz,1) - 100%)").replace(/minmax\(\s*([\d.]+)px/g, function (x, a) { return +a > 20 ? "minmax(" + atMost(a) : x; }); if (!/[()]/.test(v)) g = v.replace(/([\d.]+)px/g, function (x, a) { return +a > 20 && +a <= WIDE && o.t ? px(a, 1e4) : x; }); return g !== v ? g : null; }
    if (!o.t || !m || n < 12) return null; var round = o.w && o.h && o.w < 64 && o.w / o.h < 2.2 && o.h / o.w < 2.2;
    if (p === "height") return round ? px(m[1], 1e4) + bang : { h: px(m[1], 1e4) + bang };
    if (p === "max-height") return n < 400 ? px(m[1], 1e4) + bang : null; if (p === "min-height") return null;
    if (p === "width") return round ? px(m[1], 1e4) + bang : n <= WIDE ? atMost(m[1]) + bang : null;
    if (p === "min-width") return n <= WIDE ? (round || o.w ? px(m[1], 1e4) : atMost(m[1])) + bang : null;
    return null;
  }
  var ASK = /(font|line-height|height|width|flex|grid-template-columns)[^;]*?\dpx|nowrap|line-clamp/i;
  /* the sizes written in one element. words: is there text in it (asked only when it matters) */
  function style(css, words) {
    if (!css || !ASK.test(css) || css.indexOf("--tz") >= 0 && !ASK.test(css.replace(/calc\([^;]*?var\(--tz[^;]*/g, ""))) return css;
    var o = { w: 0, h: 0 }, L = split(css), t, hit = false, out = []; function has() { return t === undefined ? (t = !!words && !!words()) : t; }
    L.forEach(function (x) { var k = x.indexOf(":"), p = x.slice(0, k).trim().toLowerCase(), m = ONE.exec(x.slice(k + 1)); if (m && p === "width") o.w = +m[1]; if (m && p === "height") o.h = +m[1]; });
    L.forEach(function (x) {
      var k = x.indexOf(":"), p = x.slice(0, k).trim().toLowerCase(), v = x.slice(k + 1), r = null; if (k < 0 || v.indexOf("--tz") >= 0) { out.push(x); return; }
      if (/^(height|width|min-width|max-height|grid-template-columns)$/.test(p)) { o.t = /px/.test(v) && has(); r = decl(p, v, o); }
      else if (p === "flex" || p === "flex-basis") { var f = /(^|\s)([\d.]+)px\s*$/.exec(v); if (f && +f[2] >= 12 && +f[2] <= WIDE && has()) r = v.slice(0, f.index) + f[1] + px(f[2], 1e4); }
      else r = decl(p, v, o);
      if (r === null) { out.push(x); return; } hit = true; if (r.h) out.push("height:auto", "min-height:" + r.h); else out.push(x.slice(0, k) + ":" + r);
    });
    return hit ? out.join(";") : css;
  }
  /* ----- a style sheet's lines about letters, once more, for a page that holds pre ("html.tzon", or the phone in the studio's preview) ----- */
  function commas(s) { var L = [], d = 0, a = 0, i; for (i = 0; i < s.length; i++) { if (s[i] === "(" || s[i] === "[") d++; else if (s[i] === ")" || s[i] === "]") d--; else if (s[i] === "," && !d) { L.push(s.slice(a, i)); a = i + 1; } } L.push(s.slice(a)); return L; }
  function sheet(css, pre) {
    css = String(css || "").replace(/\/\*[\s\S]*?\*\//g, ""); var i = 0, o = "", n = css.length, top = pre.split(".")[1] || "";
    while (i < n) {
      var a = css.indexOf("{", i); if (a < 0) break; var sel = css.slice(i, a).trim(), d = 1, j = a + 1; while (j < n && d) { if (css[j] === "{") d++; else if (css[j] === "}") d--; j++; } var body = css.slice(a + 1, j - 1); i = j;
      if (sel.indexOf(";") >= 0) sel = sel.slice(sel.lastIndexOf(";") + 1).trim();
      if (sel[0] === "@") { if (/^@(media|supports|container|layer)/.test(sel) && !/print/.test(sel)) { var x = sheet(body, pre); if (x) o += sel + "{" + x + "}"; } continue; }
      if (/leaflet|\.tzon|\.tz-|\.ds-dlg/.test(sel)) continue;
      var D = split(body).map(function (y) { var k = y.indexOf(":"); return [y.slice(0, k).trim().toLowerCase(), y.slice(k + 1)]; }), q = { w: 0, h: 0, t: D.some(function (y) { return /^(font|font-size|line-height)$/.test(y[0]); }) }, R = [];
      D.forEach(function (y) { var m = ONE.exec(y[1]); if (m && y[0] === "width") q.w = +m[1]; if (m && y[0] === "height") q.h = +m[1]; });
      /* a line that stays the same goes in too: these lines outrank the page's own, and one left out would lose to a plainer one that is in */
      D.forEach(function (y) { var p = y[0], r; if (!/^(font(-size|-weight|-style|-family|-variant[\w-]*)?|line-height|white-space|-webkit-line-clamp|(min-|max-)?(height|width)|grid-template-columns)$/.test(p)) return; r = decl(p, y[1], q); if (r && r.h) R.push("height:auto", "min-height:" + r.h); else R.push(p + ":" + (r || y[1].trim())); });
      if (!R.length) continue; o += commas(sel).map(function (s) { s = s.trim(); return /^(html|:root)\b/.test(s) ? s.replace(/^(html|:root)/, pre) : top && s.indexOf("." + top) === 0 ? pre + s.slice(top.length + 1) : pre + " " + s; }).join(",") + "{" + R.join(";") + "}";
    }
    return o;
  }

  /* ----- what a page has just drawn ----- */
  function wordsIn(e) { return function () { return !/^(IMG|CANVAS|VIDEO|IFRAME|svg)$/i.test(e.tagName) && !!(e.textContent || "").trim(); }; }
  function put(e, css, was) { var skin = e.__kw !== undefined && e.__kw === was; e.setAttribute("style", css); if (skin) { e.__ks = style(e.__ks, wordsIn(e)); e.__kw = e.getAttribute("style"); } }
  function one(e) {
    var s = e.getAttribute("style"), r, w, h; if (/^svg$/i.test(e.tagName)) { w = e.getAttribute("width"); h = e.getAttribute("height"); if (!e.__dsv && /^[\d.]+$/.test(w || "") && /^[\d.]+$/.test(h || "") && +w <= 160 && e.querySelector("text") && !/width/.test(s || "")) { e.__dsv = 1; put(e, (s ? s.replace(/;?\s*$/, ";") : "") + "width:" + px(w, 1e4) + ";height:" + px(h, 1e4), s); } return; }
    if (!s) return; r = style(s, wordsIn(e)); if (r !== s) put(e, r, s);
  }
  /* maps, diagrams, the wallpaper, and a ribbon across a corner: that one only reads on one line */
  function still(e) { return !e.closest || !!e.closest('[class*="leaflet-"],.ta-zsvg,.ta-wm,[data-ds-still],[style*="rotate("]'); }
  function walk(root) { if (!root || root.nodeType !== 1 || still(root)) return; if (root.hasAttribute("style") || /^svg$/i.test(root.tagName)) one(root); [].forEach.call(root.querySelectorAll("[style],svg"), function (e) { if (e.closest("svg") !== null && !/^svg$/i.test(e.tagName)) return; if (!still(e)) one(e); }); }

  /* ----- room for it ----- */
  function undo(c) { if (c.__dg !== undefined) { c.style.gridColumn = ""; var k = c.getAttribute("style") || "", s = k.replace(/(^|;)\s*grid-column[^;:]*:[^;]*/g, "$1").replace(/;{2,}/g, ";").replace(/^;|;$/g, ""); c.setAttribute("style", (s ? s + ";" : "") + c.__dg); delete c.__dg; } ["--tz", "--tz2"].forEach(function (k) { c.style.removeProperty(k); }); c.classList.remove("tz-c", "tz-w"); }
  function keepCol(c) { if (c.__dg === undefined) c.__dg = (c.getAttribute("style") || "").split(";").filter(function (x) { return /^\s*grid-column/.test(x); }).join(";"); c.classList.add("tz-c"); }
  function seen(c) { return !c.hidden && !c.classList.contains("fd-h"); }
  /* a grid of answers: one that gets too narrow for its larger letters takes two, three or all columns, and the last of a row fills it up */
  function grid(g, s, w) {
    var n = +(/--c:\s*(\d+)/.exec(g.getAttribute("style") || "") || [0, 1])[1], K, L, any = false, left, row; if (n < 2) return; w = g.clientWidth || w; if (!w) return; function wide(k) { return (w - (n - 1) * 8) / n * k + (k - 1) * 8; }
    K = [].filter.call(g.children, function (c) { return c.classList.contains("cell") && seen(c); }); L = K.map(function (c) { var t = c.getAttribute("style") || "", m = /span\s+(\d+)/.exec(t), k = /grid-column:\s*1\s*\/\s*-1/.test(t) ? n : m ? Math.min(n, +m[1]) : 1, a = wide(k), need = Math.min(a, 150) * s / 1.12, to = k; while (to < n && wide(to) < need) to = Math.min(n, to + k); if (to !== k) any = true; return { c: c, k: k, to: to }; }); if (!any) return;
    left = n; row = []; function close(full) { if (full && left > 0 && left < n && row.length && row.some(function (x) { return x.to !== x.k; })) row[row.length - 1].to += left; left = n; row = []; }
    L.forEach(function (x) { if (x.to > left) close(true); row.push(x); left -= x.to; if (left <= 0) close(false); }); close(true);
    L.forEach(function (x) { keepCol(x.c); x.c.style.removeProperty("grid-column-start"); x.c.style.removeProperty("grid-column-end"); x.c.style.gridColumn = x.to >= n ? "1/-1" : "auto/span " + x.to; });
  }
  function over(c) { if (c.scrollWidth > c.clientWidth + 1) return true; return [].some.call(c.querySelectorAll('[style*="overflow"]'), function (e) { return /overflow(-[xy])?:\s*hidden/.test(e.getAttribute("style")) && (e.scrollHeight > e.clientHeight + 3 || e.scrollWidth > e.clientWidth + 2) && e.clientHeight > 0 && !!(e.textContent || "").trim(); }); }
  function half(s) { return Math.round((1 + (s - 1) * 0.5) * 1000) / 1000; }
  function fit(root, s, w) {
    if (!root || !root.querySelectorAll) return; [].forEach.call(root.querySelectorAll(".tz-c"), undo); if (!(s > 1.05)) return; [].forEach.call(root.querySelectorAll(".g"), function (g) { grid(g, s, w); });
    var L = [].filter.call(root.querySelectorAll(".cell,.ta-acts,.ta-rec,.ta-bar,.ta-box"), function (c) { return c.clientWidth > 0 && !c.querySelector(".cell") && !still(c) && over(c); });
    L.forEach(function (c) { var v; c.classList.add("tz-c", "tz-w"); if (!over(c)) return; for (v = Math.round(s * 10) - 1; v >= 10; v--) { c.style.setProperty("--tz", v / 10); c.style.setProperty("--tz2", half(v / 10)); if (!over(c)) return; } /* it was too wide before, too: that isn't the letters */ c.style.removeProperty("--tz"); c.style.removeProperty("--tz2"); });
  }
  function onto(box, s) { var S = box.style; if (s === 1) { box.classList.remove("tzon"); ["--tz", "--tz2", "--tznw", "--tzlc"].forEach(function (k) { S.removeProperty(k); }); return; } box.classList.add("tzon"); S.setProperty("--tz", s); S.setProperty("--tz2", half(s)); if (s > 1) { S.setProperty("--tznw", "normal"); S.setProperty("--tzlc", "none"); } else { S.removeProperty("--tznw"); S.removeProperty("--tzlc"); } }

  /* ----- the item and the window, the same in finished apps and in the studio. o: {say, label, st, mode (the app's own: light, dark or auto), no (nothing can be pressed)} ----- */
  function pct(s) { return Math.round(s * 100); }
  function word(t, say) { return ES[t] ? say(t) : t; }
  function steps(d) { var m = 100 + Math.round((d.mx - 100) / 20) * 10; return [100, m >= d.mx ? 110 : m, d.mx]; }
  function A(z) { return '<i aria-hidden="true" style="font-size:calc(' + z + 'px*1)">A</i>'; }
  function control(d, o, big) {
    var s = pct(size(o.st)), say = o.say, no = o.no ? ' tabindex="-1"' : "", name = esc(o.label || say("Text size"));
    if (d.l === "abc") { var N = steps(d), near = N.reduce(function (a, b) { return Math.abs(b - s) < Math.abs(a - s) ? b : a; }); return '<div class="ds-g" role="group" aria-label="' + name + '">' + N.map(function (v, i) { return '<button type="button" data-dsv="' + v + '" aria-pressed="' + (near === v) + '" aria-label="' + esc(say(["Normal text", "Large text", "Largest text"][i])) + '"' + no + ">" + A([16, 22, 29][i]) + "</button>"; }).join("") + "</div>"; }
    if (d.l === "step") return '<div class="ds-g st" role="group" aria-label="' + name + '"><button type="button" data-dsg="-10" aria-label="' + esc(say("Smaller text")) + '"' + (s <= d.mn ? " disabled" : "") + no + ">" + A(17) + '<i aria-hidden="true">&#8722;</i></button><b class="ds-v" aria-live="polite">' + s + '%</b><button type="button" data-dsg="10" aria-label="' + esc(say("Larger text")) + '"' + (s >= d.mx ? " disabled" : "") + no + ">" + A(23) + "<i aria-hidden=\"true\">+</i></button></div>";
    return '<div class="ds-s"><button type="button" class="ds-a" data-dsg="-10" aria-label="' + esc(say("Smaller text")) + '"' + (s <= d.mn ? " disabled" : "") + no + ">" + A(16) + '</button><input type="range" data-dsr="1" min="' + d.mn + '" max="' + d.mx + '" step="10" value="' + s + '" aria-label="' + name + '" aria-valuetext="' + esc(say("{n} percent").replace("{n}", s)) + '"' + no + '><button type="button" class="ds-a" data-dsg="10" aria-label="' + esc(say("Larger text")) + '"' + (s >= d.mx ? " disabled" : "") + no + ">" + A(27) + "</button></div>";
  }
  var EYE = '<svg width="24" height="20" viewBox="0 0 30 24" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 20L9 3l7 17M4.500 14.500h9"/><circle cx="23" cy="15.500" r="4.500"/><path d="M27.500 11v9"/></svg>';
  function label(d, o) { return d.nl ? "" : '<div class="ds-l"><span>' + esc(o.label || o.say("Text size")) + "</span>" + (d.pc && d.l === "slide" ? '<span class="ds-v" aria-hidden="true">' + pct(size(o.st)) + "%</span>" : "") + "</div>"; }
  function draw(c, o) {
    var d = cfgOf(c._ds); if (d.k === "size") return '<div class="ds-w" data-ds="size" data-dsl="' + d.l + '">' + label(d, o) + control(d, o) + "</div>";
    var plain = esc(o.label || o.say("Display")), t = plain; return '<div class="ds-w ds-o ' + d.b + " " + d.al + '" data-ds="disp"><button type="button" class="ds-b" data-dsx="open" aria-haspopup="dialog"' + (d.b === "icon" ? ' aria-label="' + plain + '" title="' + plain + '"' : "") + (o.no ? ' tabindex="-1"' : "") + ">" + EYE + (d.b === "icon" ? "" : "<span>" + t + "</span>") + "</button></div>";
  }
  function ic(p) { return '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + "</svg>"; }
  var MODES = [["light", "Light", ic('<circle cx="12" cy="12" r="4.200"/><path d="M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M5.300 18.700l1.400-1.400M17.300 6.700l1.400-1.400"/>')], ["dark", "Dark", ic('<path d="M20 14.500A8.500 8.500 0 1 1 9.500 4a7 7 0 0 0 10.500 10.500z"/>')], ["auto", "As the phone", ic('<rect x="6.500" y="2.500" width="11" height="19" rx="2.500"/><path d="M10.500 18.500h3"/>')]];
  function panel(c, o) {
    var d = cfgOf(c._ds), say = o.say, m = o.st.m || o.mode || "light", q = Object.assign({}, d, { nl: 0, pc: 1 }), none = !Object.keys(clean(o.st)).length;
    return '<div class="ta-box ds-box ds-w" role="dialog" aria-modal="true" aria-labelledby="dsH" data-ds="box" data-dsl="' + d.l + '"><h3 id="dsH">' + esc(o.label || say("Display")) + '</h3><div class="ds-p">' + label(q, { say: say, st: o.st }) + control(d, { say: say, st: o.st }) + "</div>" +
      (d.dk ? '<div class="ds-p"><div class="ds-t" id="dsM">' + esc(say("Colors")) + '</div><div class="ds-m" role="group" aria-labelledby="dsM">' + MODES.map(function (x) { return '<button type="button" data-dsm="' + x[0] + '" aria-pressed="' + (m === x[0]) + '">' + x[2] + "<span>" + esc(say(x[1])) + "</span></button>"; }).join("") + "</div></div>" : "") +
      (d.hc ? '<div class="ds-p"><button type="button" class="ds-c" role="switch" data-dsh="1" aria-checked="' + !!o.st.h + '"><span>' + esc(say("High contrast")) + '</span><span class="ds-sw" aria-hidden="true"></span></button></div>' : "") +
      '<p class="ds-n">' + esc(say("Only this app on this phone changes.")) + '</p><div class="ta-btns"><button type="button" data-dsx="reset"' + (none ? " disabled" : "") + ">" + esc(say("Back to normal")) + '</button><button type="button" class="pri" data-dsx="done">' + esc(say("Done")) + "</button></div></div>";
  }
  /* every control on the page says what holds now, without drawing anything again: the finger may still be on it */
  function sync(root, st, o) {
    var s = pct(size(st)); [].forEach.call(root.querySelectorAll("[data-ds]"), function (b) {
      var r = b.querySelector("[data-dsr]"), v = b.querySelector(".ds-v"), P = b.querySelectorAll("[data-dsv]"), near, lo = r ? +r.min : o.mn, hi = r ? +r.max : o.mx;
      if (r) { if (+r.value !== s) r.value = s; r.setAttribute("aria-valuetext", o.say("{n} percent").replace("{n}", s)); } if (v) v.textContent = s + "%";
      [].forEach.call(P, function (x) { if (near === undefined || Math.abs(+x.dataset.dsv - s) < Math.abs(near - s)) near = +x.dataset.dsv; }); [].forEach.call(P, function (x) { x.setAttribute("aria-pressed", String(+x.dataset.dsv === near)); });
      [].forEach.call(b.querySelectorAll("[data-dsg]"), function (x) { var end = +x.dataset.dsg < 0 ? s <= lo : s >= hi; if (end && x === x.ownerDocument.activeElement && r) r.focus(); x.disabled = end; });
      [].forEach.call(b.querySelectorAll("[data-dsm]"), function (x) { x.setAttribute("aria-pressed", String(x.dataset.dsm === (st.m || o.mode || "light"))); }); var h = b.querySelector("[data-dsh]"), z = b.querySelector('[data-dsx="reset"]'); if (h) h.setAttribute("aria-checked", String(!!st.h)); if (z) z.disabled = !Object.keys(st).length;
    });
  }
  /* listens on a page. X: {get, set(state, where, live), item(element): the item it belongs to, label(c), say, mode(), root, host} */
  function bind(root, X) {
    function go(p, e, live) { X.set(clean(Object.assign({}, X.get(), p)), e, live); }
    function hit(e, a) { var b = e.target && e.target.closest && e.target.closest("[" + a + "]"); return b && b.closest("[data-ds]") ? b : null; }
    function range(e, live) { var r = hit(e, "data-dsr"); if (!r) return; e.stopPropagation(); go({ s: r.value / 100 }, r, live); }
    root.addEventListener("input", function (e) { range(e, true); }); root.addEventListener("change", function (e) { range(e, false); });
    root.addEventListener("click", function (e) {
      var b, v; if ((b = hit(e, "data-dsv"))) go({ s: b.dataset.dsv / 100 }, b); else if ((b = hit(e, "data-dsg"))) { v = b.closest("[data-ds]"); var d = X.edge(v), n = Math.max(d.mn, Math.min(d.mx, pct(size(X.get())) + +b.dataset.dsg)); go({ s: n / 100 }, b); }
      else if ((b = hit(e, "data-dsm"))) go({ m: b.dataset.dsm === X.mode() ? "" : b.dataset.dsm }, b); else if ((b = hit(e, "data-dsh"))) go({ h: X.get().h ? 0 : 1 }, b); else if ((b = hit(e, "data-dsx"))) { if (b.dataset.dsx === "open") open(X, b); else if (b.dataset.dsx === "reset") X.set({}, b); else shut(X); } else if (e.target.classList && e.target.classList.contains("ds-dlg")) shut(X); else return; e.stopPropagation(); e.preventDefault();
    });
    root.addEventListener("keydown", function (e) { if (!X.dlg || !X.dlg.contains(e.target)) return; if (e.key === "Escape") { e.stopPropagation(); e.preventDefault(); shut(X); return; } if (e.key !== "Tab") return; var F = X.dlg.querySelectorAll("button:not([disabled]),input"), a = F[0], z = F[F.length - 1], at = X.dlg.ownerDocument.activeElement; if (e.shiftKey && at === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && at === z) { e.preventDefault(); a.focus(); } });
  }
  function open(X, b) { shut(X, true); var c = X.item(b), D = X.host().ownerDocument, d; if (!c) return; X.from = c; d = X.dlg = D.createElement("div"); d.className = "ta-dlg ds-dlg"; d.innerHTML = panel(c, { say: X.say, st: X.get(), mode: X.mode(), label: X.label(c) }); X.host().appendChild(d); if (X.opened) X.opened(d); (d.querySelector("input") || d.querySelector("button:not([disabled])")).focus(); }
  function shut(X, quiet) { var d = X.dlg; X.dlg = null; if (!d) return; d.remove(); if (!quiet && X.back) X.back(X.from); }

  /* ----- in a finished app ----- */
  function attach(I, K) {
    var D = W.document, cfg = I.A.cfg.dsp || {}, KEY = "tabapp-" + I.ns + "-disp", mem = !!I.opts.memory, FT = null, ST = {}, root = D.documentElement, OBS = null, due = 0, LAST = "", PRN = false, MQ = null, LIM = { mn: 100, mx: 100 }, X;
    ["es", "fr"].forEach(function (l) { var T = l === "es" ? ES : FR; Object.keys(T).forEach(function (k) { if (!K.words[l][k]) K.words[l][k] = T[k]; }); });
    (I.A.form.cmds || []).forEach(function (c) { if (is(c)) { var d = cfgOf(c._ds); LIM.mn = Math.min(LIM.mn, d.mn); LIM.mx = Math.max(LIM.mx, d.mx); } });
    if (!mem) try { ST = clean(JSON.parse(W.localStorage.getItem(KEY) || "{}")); } catch (e) { } if (ST.s) { ST.s = Math.max(LIM.mn, Math.min(LIM.mx, pct(ST.s))) / 100; ST = clean(ST); }
    function say(t) { return K.tr(I, t); }
    /* the label. The words it comes with are translated, somebody's own are as they wrote them */
    function nm(c) { return word(K.plain(c.text || "", I.lang), say); }
    function own() { var k = I.A.cfg.skin; return k && k.P ? k.m || "light" : "light"; }
    function keep() { if (mem) return; try { if (Object.keys(ST).length) W.localStorage.setItem(KEY, JSON.stringify(ST)); else W.localStorage.removeItem(KEY); } catch (e) { } }
    function pageCss() { var t = ""; [].forEach.call(D.styleSheets || [], function (s) { var e = s.ownerNode; if (e && (e.id === "dspTz" || e.id === "kss")) return; if (e && e.tagName === "STYLE") { t += e.textContent + "\n"; return; } try { [].forEach.call(s.cssRules || [], function (r) { t += r.cssText + "\n"; }); } catch (x) { } }); return t; }
    /* the style sheets, when the size isn't 100 percent; again when one came or changed */
    function sheets() { var t = pageCss(), e = D.getElementById("dspTz"); if (t.length + "|" + t.slice(-80) === LAST && e) return; LAST = t.length + "|" + t.slice(-80); if (!e) { e = D.createElement("style"); e.id = "dspTz"; e.setAttribute("data-kx", "1"); } e.textContent = sheet(t, "html.tzon"); D.head.appendChild(e); }
    function room() { due = 0; if (!PRN) fit(D.body, size(ST), W.innerWidth || 0); }
    function later() { if (due) return; due = (W.requestAnimationFrame || W.setTimeout)(room); }
    function saw(L) { var css = false, T = []; L.forEach(function (m) { if (m.type === "attributes") { if (m.target.nodeType === 1 && m.target !== root && !still(m.target) && !/^svg$/i.test(m.target.tagName) && !m.target.closest("svg")) one(m.target); return; } if (m.target.tagName === "STYLE" && m.target.id !== "dspTz" && m.target.id !== "kss") css = true; [].forEach.call(m.addedNodes, function (n) { if (n.nodeType !== 1) return; if (n.tagName === "STYLE" || n.tagName === "LINK") { if (n.id !== "dspTz" && n.id !== "kss") css = true; } else if (D.body && D.body.contains(n)) T.push(n); }); }); if (css) sheets(); T.filter(function (n) { return n.isConnected !== false && !T.some(function (o) { return o !== n && o.contains(n); }); }).forEach(walk); OBS.takeRecords(); if (T.length) later(); }
    function text() {
      var s = PRN ? 1 : size(ST); onto(root, s); if (s === 1) { if (OBS) { OBS.disconnect(); OBS = null; } if (!PRN && D.body) fit(D.body, 1); return; }
      sheets(); walk(D.body); if (!OBS && W.MutationObserver) { OBS = new W.MutationObserver(saw); OBS.observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ["style"] }); } room(); if (OBS) OBS.takeRecords();
    }
    /* light, dark and contrast: the app's own theme in the other mode, or the looks that came along for it */
    function dark() { return !!MQ && !!MQ.matches; }
    function colors() {
      var S = W.TABSKIN, base = I.A.cfg.skin && I.A.cfg.skin.P ? I.A.cfg.skin : null, m = ST.m || own(), k; if (!S) return; if (!MQ && W.matchMedia) try { MQ = W.matchMedia("(prefers-color-scheme: dark)"); var f = function () { if (!base && ST.m === "auto" && !ST.h) colors(); }; if (MQ.addEventListener) MQ.addEventListener("change", f); else if (MQ.addListener) MQ.addListener(f); } catch (e) { }
      if (ST.h && cfg.h) k = cfg.h; else k = base || cfg.k || null; if (!ST.h && !base && (m === "light" || m === "auto" && !dark())) k = null; if (!k && !S.now()) return; S.set(k ? Object.assign({}, k, { m: m }) : null);
    }
    X = { get: function () { return ST; }, say: say, mode: own, host: function () { return D.body; }, label: function (c) { return nm(c); },
      item: function (b) { var q = b.closest(".cell[data-ci]"), c = q && I.A.form.cmds[+q.dataset.ci]; return is(c) ? c : X.from; }, edge: function (b) { var c = b.closest(".ds-dlg") ? X.from : X.item(b); return cfgOf(c && c._ds); },
      back: function (c) { var i = I.A.form.cmds.indexOf(c), b = i >= 0 && I.el.querySelector('.cell[data-ci="' + i + '"] .ds-b'); if (b) b.focus(); },
      set: function (st, e, live) {
        var was = ST, box = e && e.closest && e.closest(".ds-box"), y = e && e.getBoundingClientRect ? e.getBoundingClientRect().top : 0, d; ST = st; if (ST.m === own()) delete ST.m;
        /* while the finger is on the slider the window it stands in keeps its size, and a page scrolls along, so the slider stays under the finger */
        if (box) { if (live) { if (!box.__hold) { box.__hold = 1; box.style.setProperty("--tz", size(was)); box.style.setProperty("--tz2", half(size(was))); } } else if (box.__hold) { delete box.__hold; box.style.removeProperty("--tz"); box.style.removeProperty("--tz2"); } }
        if (size(was) !== size(ST)) text(); if (was.m !== ST.m || was.h !== ST.h) colors(); sync(D.body, ST, { say: say, mode: own(), mn: LIM.mn, mx: LIM.mx }); keep();
        if (!box && e && e.isConnected && W.scrollBy && (d = e.getBoundingClientRect().top - y)) W.scrollBy(0, d);
      } };
    if (D.__dsp) { shut(D.__dsp, true); Object.assign(D.__dsp, X, { from: null }); X = D.__dsp; } else bind(D.body || root, D.__dsp = X); /* one listener, whichever app the page opens */
    if (W.addEventListener) { W.addEventListener("beforeprint", function () { PRN = true; if (size(ST) !== 1) { onto(root, 1); fit(D.body, 1); } }); W.addEventListener("afterprint", function () { PRN = false; text(); }); W.addEventListener("resize", function () { if (size(ST) > 1) later(); }); }
    /* an item that belongs at the bottom is held back while the page is drawn (on), and comes after the page's own buttons, before "Back to my records" (end). In a window of its own it stands where it is */
    I.ds = { cell: function (c, a) { var h = '<div class="cell"' + a + ">" + draw(c, { say: say, st: ST, label: nm(c), mode: own() }) + "</div>"; if (!FT || cfgOf(c._ds).at !== "end") return h; if (FT.indexOf(h) < 0) FT.push(h); return ""; },
      on: function () { FT = []; return ""; }, end: function (act) { var h = FT && FT.length ? '<div class="ds-end">' + FT.join("") + "</div>" : "", i = act.lastIndexOf('<div class="ta-foot"><button type="button" class="ta-link" data-a="back">'); FT = null; return !h ? act : i < 0 ? act + h : act.slice(0, i) + h + act.slice(i); }, get: X.get, set: X.set, open: function (b) { open(X, b); } };
    if (Object.keys(ST).length) { colors(); text(); }
  }
  return { attach: attach, is: is, of: cfgOf, clean: clean, size: size, draw: draw, panel: panel, sync: sync, bind: bind, open: open, shut: shut, onto: onto, walk: walk, fit: fit, sheet: sheet, style: style, css: CSS, es: ES, fr: FR, icon: EYE, word: word };
})();
