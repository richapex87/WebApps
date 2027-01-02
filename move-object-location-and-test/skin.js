/* ---------- The app theme: page, cards, boxes and text in the theme's colors, light and dark ----------
   Used by the web app and by the builder's preview. A theme (made in e119_themes.js) hands over a finished look:
     m "light" | "dark" | "auto" (the device's own setting), css its custom properties (.ks light, .ks.kd dark), P the same colors as data,
     hc the numbers of the form's header blocks, hd / ha / hh how a header and a heading are dressed, x switches (big text, glove buttons, calm, sharp).
   Three parts do the work:
     sheet()  reads the app's own style sheet and writes the same rules again with the theme's colors;
     paint()  goes over what was just drawn (apps and looks have their colors written in them) and moves each color into the theme;
     both keep every text at 4.5 to 1 or better against what is behind it, 7 to 1 for the high contrast themes. */
var TABSKIN = (function () {
  var W = typeof window !== "undefined" ? window : {}, NAMED = { white: "#FFFFFF", black: "#000000", red: "#FF0000", gray: "#808080", grey: "#808080", silver: "#C0C0C0", yellow: "#FFFF00", orange: "#FFA500", green: "#008000", blue: "#0000FF", navy: "#000080", gold: "#FFD700" };
  /* ----- colors: [r, g, b, a] ----- */
  function parse(s) {
    s = String(s || "").trim(); var m = /^#([0-9a-f]{3,8})$/i.exec(s), h, n;
    if (m) { h = m[1]; if (h.length === 3 || h.length === 4) h = h.replace(/./g, "$&$&"); if (h.length !== 6 && h.length !== 8) return null; n = parseInt(h.slice(0, 6), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255, h.length === 8 ? parseInt(h.slice(6), 16) / 255 : 1]; }
    m = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:[\s,\/]+([\d.]+)(%?))?\s*\)$/i.exec(s); if (m) return [+m[1], +m[2], +m[3], m[4] === undefined ? 1 : +m[4] / (m[5] ? 100 : 1)];
    s = s.toLowerCase(); return NAMED[s] ? parse(NAMED[s]) : null;
  }
  function hex(c) { return "#" + [0, 1, 2].map(function (i) { var x = Math.max(0, Math.min(255, Math.round(c[i]))); return (x < 16 ? "0" : "") + x.toString(16); }).join("").toUpperCase(); }
  function out(c) { return c[3] === undefined || c[3] >= 1 ? hex(c) : "rgba(" + Math.round(c[0]) + "," + Math.round(c[1]) + "," + Math.round(c[2]) + "," + +(+c[3]).toFixed(3) + ")"; }
  function arr(x) { return typeof x === "string" ? parse(x) || [0, 0, 0, 1] : x; }
  function lum(c) { c = arr(c); var f = function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); }
  function con(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
  function worst(c, L) { var w = 99, i; for (i = 0; i < L.length; i++) w = Math.min(w, con(c, L[i])); return w; }
  function mix(a, b, t) { a = arr(a); b = arr(b); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t, 1]; }
  function over(top, under) { return mix(under, top, top[3] === undefined ? 1 : top[3]); }
  function hsl(c) { c = arr(c); var r = c[0] / 255, g = c[1] / 255, b = c[2] / 255, x = Math.max(r, g, b), n = Math.min(r, g, b), l = (x + n) / 2, d = x - n, h = 0; if (d) { h = x === r ? ((g - b) / d) % 6 : x === g ? (b - r) / d + 2 : (r - g) / d + 4; h = (h * 60 + 360) % 360; } return [h, d ? d / (1 - Math.abs(2 * l - 1)) : 0, l]; }
  function unhsl(h, s, l) { s = Math.max(0, Math.min(1, s)); l = Math.max(0, Math.min(1, l)); var c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs((h / 60) % 2 - 1)), m = l - c / 2, i = Math.floor(h / 60) % 6, t = [[c, x, 0], [x, c, 0], [0, c, x], [0, x, c], [x, 0, c], [c, 0, x]][i]; return [(t[0] + m) * 255, (t[1] + m) * 255, (t[2] + m) * 255, 1]; }
  function chroma(c) { return Math.max(c[0], c[1], c[2]) - Math.min(c[0], c[1], c[2]); }
  function gray(c) { var k = chroma(c), l = lum(c); return k < 13 || (k < 36 && l > 0.012 && l < 0.75) || (k < 22 && l >= 0.75); }
  /* moves a color's lightness, a little at a time, until it stands out enough from everything in L */
  function reach(c, L, need, dir) {
    c = arr(c); if (!L.length || worst(c, L) >= need) return c.slice(0, 3).concat(1);
    var x = hsl(c), avg = 0, i, l, best = null, d, r; for (i = 0; i < L.length; i++) avg += lum(L[i]) / L.length;
    var go = dir ? [dir] : avg > 0.18 ? [-1, 1] : [1, -1];
    for (i = 0; i < go.length; i++) for (l = x[2], d = go[i]; l >= 0 && l <= 1; l += d * 0.02) { r = unhsl(x[0], x[1], l); if (worst(r, L) >= need) return r; if (!best || worst(r, L) > worst(best, L)) best = r; }
    return worst([255, 255, 255, 1], L) > worst([17, 17, 17, 1], L) ? [255, 255, 255, 1] : worst([17, 17, 17, 1], L) >= worst(best, L) ? [17, 17, 17, 1] : best;
  }
  function inkOn(c, need) { need = need || 4.5; return con("#FFFFFF", c) >= need ? "#FFFFFF" : con("#111111", c) >= con("#FFFFFF", c) ? "#111111" : "#FFFFFF"; }
  /* a filled button or band: it has to stand out from the page, and its words from it */
  function fill(c, bg, need, page) {
    c = arr(c).slice(0, 3).concat(1); var x = hsl(c), up = lum(bg) < 0.18, l, r, k;
    for (k = 0; k < 2; k++) for (l = x[2]; l >= 0 && l <= 1; l += (up ? 0.01 : -0.01)) { r = unhsl(x[0], x[1], l); if (con(r, bg) >= (page || 3) - k * 1.2 && Math.max(con("#FFFFFF", r), con("#111111", r)) >= need) return r; }
    return c;
  }

  /* ----- one color, moved into the theme. P: the theme's colors for this mode {d dark?, bg, sf, s2, ln, fl, ink, mut, r the ratio} ----- */
  /* a background: whites and grays become the theme's page and card colors, a pale tint becomes a dark tint, strong colors stay */
  function back(c, P) {
    var a = c[3] === undefined ? 1 : c[3], L = lum(c), t, r;
    if (a <= 0) return c;
    if (gray(c)) {
      if (L > 0.97) t = P.sf; else if (L > 0.86) t = P.s2; else if (L > 0.42) t = mix(P.s2, P.ink, 0.1 + (0.86 - L) * 0.35); else return a < 1 || !P.d ? c : lum(c) < lum(P.bg) + 0.012 && L < 0.05 ? withA(P.s3, a) : c;
      return withA(t, a);
    }
    if (P.d && L > 0.62 && chroma(c) < 110) { r = hsl(c); return withA(mix(P.sf, unhsl(r[0], Math.min(0.85, r[1]), 0.5), 0.2 + Math.min(0.12, chroma(c) / 900)), a); }
    if (P.d && L < 0.16 && a >= 1 && chroma(c) > 40) return fill(c, P.bg, P.r, 2.4);
    return c;
  }
  function withA(c, a) { c = arr(c); return [c[0], c[1], c[2], a]; }
  /* words: B is what is behind them now, O what was behind them before */
  function words(c, B, O, P) {
    if (c[3] !== undefined && c[3] < 0.35) return c; var a = c[3] === undefined ? 1 : c[3], same = B.length === O.length && B.every(function (x, i) { return con(x, O[i]) < 1.06; }), dk = B.reduce(function (s, x) { return s + lum(x); }, 0) / B.length < 0.18, base = c, w = worst(c, O);
    if (gray(c) && !(same && lum(c) > 0.9)) { if (dk) base = w > 9 ? withA(P.d ? P.ink : "#FFFFFF", 1) : w < 3.2 && P.d ? withA(P.mut, 1) : lum(c) > 0.55 ? c : withA(P.d ? P.mut : "#D5DAE0", 1); else base = lum(c) > 0.55 ? c : lum(c) < 0.03 ? withA(P.d ? "#111111" : P.ink, 1) : P.d ? c : withA(P.mut, 1); }
    var r = reach(base, B, a < 1 ? P.r / Math.max(0.6, a) : P.r); return a < 1 ? withA(r, Math.max(a, 0.86)) : r;
  }
  /* a line or edge */
  function line(c, B, P, strong) {
    var a = c[3] === undefined ? 1 : c[3], L = lum(c); if (a <= 0.02) return c;
    if (a < 1) return gray(c) && L < 0.3 && P.d ? withA("#FFFFFF", a) : gray(c) && L > 0.7 && P.d && lum(B[0]) < 0.1 ? withA(P.ink, a * 0.4) : c;
    if (gray(c)) return L > 0.32 ? arr(strong ? P.fl : P.ln) : L < 0.05 ? P.d ? mix(P.bg, P.ink, 0.72) : arr(P.ink) : P.d ? arr(P.fl) : c;
    return worst(c, B) >= 1.7 ? c : reach(c, B, strong ? 3 : 1.7);
  }
  function shade(c, B, P) {
    var a = c[3] === undefined ? 1 : c[3], L = lum(c); if (!P.d) return a < 1 || !gray(c) ? c : L > 0.97 ? mix(P.bg, "#FFFFFF", 0.7) : L > 0.42 ? mix(P.bg, P.ink, 0.2) : c;
    if (a < 1) return gray(c) && L < 0.1 ? withA([0, 0, 0], Math.min(0.75, a * 2.2)) : gray(c) ? withA(c, a * 0.18) : c;
    return gray(c) ? L > 0.9 ? mix(P.bg, "#FFFFFF", 0.09) : L > 0.3 ? mix(P.bg, "#000000", 0.6) : mix(P.bg, P.ink, 0.72) : c;
  }
  /* a drawing: light and dark change places, other colors stay clear of the page */
  function draw(c, B, P, line) {
    if (!P.d) return c; var a = c[3] === undefined ? 1 : c[3], L = lum(c);
    if (L > 0.6 && gray(c) && B && worst(c, B) >= 3 && (line || con(B[0], P.sf) > 1.6)) return c; /* a light line, or a light sign on a colored band, is right as it is */
    if (gray(c)) return withA(L > 0.97 ? P.sf : L > 0.8 ? P.s2 : mix(P.ink, P.s3, Math.min(0.75, Math.sqrt(L) * 0.8)), a);
    return withA(L < 0.14 ? reach(c, [P.bg], 3) : L > 0.6 && chroma(c) < 90 ? back(c, P) : c, a);
  }

  /* ----- CSS text ----- */
  var CRE = /#[0-9a-f]{3,8}\b|rgba?\([^()]*\)|\b(?:white|black|red|gr[ae]y|silver|yellow|orange|green|blue|navy|gold)\b/gi;
  function split(css) { var L = [], s = "", d = 0, q = "", i, ch; css = String(css || ""); for (i = 0; i < css.length; i++) { ch = css[i]; if (q) { if (ch === q) q = ""; } else if (ch === '"' || ch === "'") q = ch; else if (ch === "(") d++; else if (ch === ")") d--; if (ch === ";" && !q && d <= 0) { L.push(s); s = ""; } else s += ch; } if (s.trim()) L.push(s); return L.map(function (x) { var k = x.indexOf(":"); return k < 0 ? null : [x.slice(0, k).trim().toLowerCase(), x.slice(k + 1).trim()]; }).filter(Boolean); }
  function swap(v, f) { var keep = []; v = v.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)|var\([^()]*(?:\([^()]*\))?[^()]*\)/g, function (m) { keep.push(m); return "\u0001" + (keep.length - 1) + "\u0001"; }); v = v.replace(CRE, function (m) { var c = parse(m); return c ? out(f(c)) : m; }); return v.replace(/\u0001(\d+)\u0001/g, function (m, i) { return keep[+i]; }); }
  function known(v, P) { return String(v).replace(/var\((--[\w-]+)(?:,([^()]*(?:\([^()]*\))?[^()]*))?\)/g, function (m, k, d) { return P.v && P.v[k] || (d || "").trim() || "transparent"; }); }
  /* the colors a background really shows, over what is under it */
  function stops(v, under) {
    v = v.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/g, ""); var lay = [], s = "", d = 0, i, ch; for (i = 0; i < v.length; i++) { ch = v[i]; if (ch === "(") d++; if (ch === ")") d--; if (ch === "," && !d) { lay.push(s); s = ""; } else s += ch; } lay.push(s);
    var U = under.slice(0, 2);
    lay.reverse().forEach(function (l) { var C = (l.match(CRE) || []).map(parse).filter(Boolean), clear = /\btransparent\b|rgba\([^()]*,\s*0?(?:\.0+)?\)/.test(l), N = []; if (!C.length) return; if (/repeating|radial/.test(l) && clear) return; if (C.some(function (c) { return c[3] <= 0.02; })) clear = true; C = C.filter(function (c) { return c[3] > 0.02; }); if (!C.length) return;
      U.forEach(function (u) { C.forEach(function (c) { N.push(over(c, u)); }); }); if (clear) N = N.concat(U); N.sort(function (a, b) { return lum(a) - lum(b); }); U = N.length > 3 ? [N[0], N[N.length >> 1], N[N.length - 1]] : N; });
    return U;
  }

  /* ----- what a page has just drawn ----- */
  var MEMO = {}, MEMON = 0;
  function key(L) { return L.map(hex).join(); }
  function restyle(css, cx, P) {
    var k = (P.d ? "d" : "l") + P.k + "|" + key(cx.n) + "|" + key(cx.o) + "|" + hex(cx.c) + "|" + hex(cx.oc) + "|" + css, hit = MEMO[k]; if (hit) return hit;
    var D = split(css), n = { n: cx.n, o: cx.o, c: cx.c, oc: cx.oc }, bg = "", own = /var\(--k/.test(css), fg = null;
    D.forEach(function (d) { if (d[0] === "background" || d[0] === "background-color" || d[0] === "background-image") bg = bg ? d[1] + "," + bg : d[1]; if (d[0] === "color") fg = d; });
    if (bg && !/^(none|transparent|inherit)$/.test(bg.trim())) { var real = known(bg, P); n.o = stops(real, cx.o); n.n = own && /var\(--k/.test(bg) ? stops(real, cx.n) : stops(swap(bg, function (c) { return back(c, P); }), cx.n); }
    var fc = fg && !/^(inherit|currentcolor)$/i.test(fg[1]) ? parse(known(fg[1].replace(/\s*!important/, ""), P)) : null, oc = fc || cx.oc, nc;
    if (fc && /var\(--k/.test(fg[1])) nc = fc; else if (fc || n.n !== cx.n) nc = words(oc, n.n, n.o, P); else nc = cx.c;
    /* no text color reaches every part of a two-color band: the band gives way a little */
    if ((fc || n.n !== cx.n) && worst(nc, n.n) < P.r - 0.05 && bg && !/var\(--k/.test(bg)) [1, 0.5, 0.25, 0.1, 0].some(function (q) {
      /* a shine over a color gets fainter, a step at a time, until the words read on all of it */
      var base = stops(swap(bg, function (c) { return c[3] < 1 ? withA(c, c[3] * q) : back(c, P); }), cx.n), pole = worst("#FFFFFF", base) >= worst("#111111", base) ? "#FFFFFF" : "#111111", fit = function (c) { c = back(c, P); return c[3] < 1 ? withA(c, c[3] * q) : con(pole, c) < P.r ? reach(c, [pole], P.r + 0.05) : c; };
      nc = arr(pole); n.n = stops(swap(bg, fit), cx.n); if (worst(nc, n.n) < P.r && q) return false; if (worst(nc, n.n) < P.r) nc = reach(nc, n.n, P.r); D.forEach(function (d) { if (/^background/.test(d[0])) d[2] = swap(d[1], fit); }); return true;
    });
    var txt = D.map(function (d) {
      var p = d[0], v = d[1];
      if (p === "color") return fc && !/var\(--k/.test(v) ? "color:" + out(nc) : p + ":" + v;
      if (/var\(--k/.test(v)) return p + ":" + v;
      if (/^background/.test(p)) return p + ":" + (d[2] || swap(v, function (c) { return back(c, P); }));
      if (/^(border|outline)/.test(p)) return p + ":" + swap(v, function (c) { return line(c, cx.n, P, chroma(c) > 40); });
      if (p === "box-shadow") return p + ":" + (/\binset\b/.test(v) && P.d ? swap(v, function (c) { return c[3] >= 1 && gray(c) ? lum(c) < 0.05 ? n.n[0] : back(c, P) : shade(c, cx.n, P); }) : swap(v, function (c) { return shade(c, cx.n, P); }));
      if (p === "opacity" && +v < 0.86 && +v > 0.4 && fc) return "opacity:.92";
      if (p === "fill" || p === "stroke") return p + ":" + swap(v, function (c) { return draw(c, n.n, P); });
      return p + ":" + v;
    }).join(";");
    if (!fc && n.n !== cx.n && hex(nc) !== hex(cx.c)) txt += ";color:" + out(nc);
    n.c = nc; n.oc = oc; if (MEMON++ > 6000) { MEMO = {}; MEMON = 0; } return (MEMO[k] = { css: txt, cx: n });
  }
  var NOPE = /^(IMG|VIDEO|CANVAS|IFRAME|AUDIO|SCRIPT|STYLE|BR|HR|LINK|TEMPLATE)$/;
  function flagLike(e) { return e.getAttribute("viewBox") === "0 0 30 20" || e.getAttribute("shape-rendering") === "crispEdges"; }
  /* a drawing people tap (rt_zone.js): its one color stands out from the card it is on, white is the card itself, and words and ticks on a filled mark read on that mark */
  function zone(e, cx, P) {
    var need = Math.max(4.5, P.r || 0), ink = null, on, wh = function (c) { return c[0] > 250 && c[1] > 250 && c[2] > 250; };
    if (e.__ka === undefined) e.__ka = [].slice.call(e.querySelectorAll("*")).filter(function (x) { return !x.hasAttribute("data-h"); }).map(function (x) { return ["fill", "stroke"].map(function (a) { var v = x.getAttribute(a); return v && parse(v) ? [x, a, v] : null; }).filter(Boolean); }).reduce(function (a, b) { return a.concat(b); }, []);
    e.__ka.some(function (t) { var c = parse(t[2]); return /\bta-z[dc]\b/.test(t[0].getAttribute("class") || "") && !wh(c) && (ink = reach(c, cx.n, need)); }); on = arr(inkOn(ink || P.ink));
    e.__ka.forEach(function (t) { var c = parse(t[2]), a = c[3] === undefined ? 1 : c[3], w = wh(c), mark = w && (t[1] === "fill" && /^text$/i.test(t[0].tagName) || /\bta-zt\b/.test(t[0].getAttribute("class") || "")); t[0].setAttribute(t[1], out(withA(mark ? on : w ? cx.n[0] : reach(c, cx.n, need), a))); });
    if (W.TABZONE && W.TABZONE.tint) W.TABZONE.tint(e, cx.n[0]); /* a picked spot: a color of its own, see there */
  }
  function svg(e, cx, P) {
    if (/\bta-zsvg\b/.test(e.getAttribute("class") || "")) { zone(e, cx, P); return; }
    if (!P.d || flagLike(e)) return; if (e.__ka === undefined) e.__ka = [].slice.call(e.querySelectorAll("*")).concat(e).map(function (x) { return ["fill", "stroke", "stop-color", "style"].map(function (a) { var v = x.getAttribute(a); return v ? [x, a, v] : null; }).filter(Boolean); }).reduce(function (a, b) { return a.concat(b); }, []);
    e.__ka.forEach(function (t) { if (t[1] === "style" ? t[0] === e : /^(none|currentColor|inherit|url)/i.test(t[2])) return; t[0].setAttribute(t[1], t[1] === "style" ? swap(t[2], function (c) { return draw(c, cx.n, P); }) : /^text|^tspan/i.test(t[0].tagName) && t[1] === "fill" ? out(words(parse(t[2]) || [0, 0, 0, 1], cx.n, cx.o, P)) : swap(t[2], function (c) { return draw(c, cx.n, P, t[1] === "stroke"); })); });
  }
  function unsvg(e) { if (e.__ka) { e.__ka.forEach(function (t) { t[0].setAttribute(t[1], t[2]); }); if (e.querySelector("[data-h]") && W.TABZONE && W.TABZONE.tint) W.TABZONE.tint(e); } }
  function root(P) { var L = [P.bg].concat([P.b2, P.b3].filter(function (x) { return x && x !== P.bg; })); return { n: L.map(arr), o: L.map(function () { return [244, 246, 248, 1]; }), c: arr(P.ink), oc: [30, 35, 40, 1] }; }
  function clsCx(e, cx, P) {
    /* an element whose class gives it a background of its own */
    if (!P.cs || !e.className || typeof e.className !== "string") return cx; var v = P.cs(e); if (!v) return cx; var c = parse(v[0]), t = v[1] && parse(v[1]);
    if (c && c[3] > 0.02) { var N = cx.n.map(function (u) { return over(c, u); }); return { n: N, o: [[255, 255, 255, 1]], c: t || cx.c, oc: t && lum(N[0]) < 0.18 && !P.d ? t : [30, 35, 40, 1] }; } return t ? { n: cx.n, o: cx.o, c: t, oc: cx.oc } : cx;
  }
  function walk(e, cx, P) {
    var t = e.tagName; if (NOPE.test(t) || e.hasAttribute("data-kx") || /\bleaflet-|^ta-wm/.test(e.getAttribute("class") || "")) return;
    var now = e.getAttribute("style"), was = e.__ks !== undefined && e.__kw === now ? e.__ks : now;
    if (/^svg$/i.test(t)) { if (was && /color|background/.test(was)) { var rs = restyle(was, cx, P); put(e, was, rs.css); cx = rs.cx; } unsvg(e); svg(e, cx, P); return; }
    cx = clsCx(e, cx, P); if (was) { if (/#|rgb|color|background|var\(|opacity|\b(white|black|red|gray)\b/i.test(was)) { var r = restyle(was, cx, P); put(e, was, r.css); cx = r.cx; } }
    for (var k = e.firstElementChild; k; k = k.nextElementSibling) walk(k, cx, P);
  }
  function put(e, was, css) { e.__ks = was; e.__kw = css; if (e.getAttribute("style") !== css) { e.setAttribute("style", css); e.__kw = e.getAttribute("style"); } }
  /* the app's own header block, dressed the theme's way */
  function dress(cell, K, P) {
    var b = cell.firstElementChild; if (!b || !K.hd || b.tagName !== "DIV" || b.__kh) return; var s = b.getAttribute("style") || "", bad = false;
    if (!/background/.test(s)) bad = true; [].forEach.call(b.querySelectorAll("[style]"), function (x) { if (/background/.test(x.getAttribute("style")) && x.textContent.replace(/[\s\u00A0]/g, "") && x !== b) bad = true; if (/position:\s*absolute/.test(x.getAttribute("style"))) bad = true; });
    /* a header made of parts keeps its own shape; its title still gets the theme's lettering */
    if (bad) { [].some.call(b.querySelectorAll("[style]"), function (x) { var z = /font-size:\s*(\d+)px/.exec(x.getAttribute("style")); if (!z || +z[1] < 17 || !x.textContent.trim() || x.querySelector("svg")) return false; b.__kh = 1; x.setAttribute("style", split(x.getAttribute("style")).filter(function (d) { return !/^(font-family|letter-spacing|font-weight)$/.test(d[0]); }).map(function (d) { return d[0] + ":" + (K.hz && d[0] === "font-size" && +z[1] > 22 ? Math.round(+z[1] * K.hz) + "px" : d[1]); }).concat(K.hf || K.ht || "").join(";")); return true; }); return; }
    b.__kh = 1; b.setAttribute("style", split(s).filter(function (d) { return !/^(background|border|box-shadow|border-radius)/.test(d[0]); }).map(function (d) { return d[0] + ":" + d[1]; }).concat(K.hd).join(";"));
    var first = true; [].forEach.call(b.querySelectorAll("div,span"), function (x) { var st = x.getAttribute("style") || "", D = split(st), z, hc = false; if (!st) return;
      if (/background/.test(st) && /height:\s*[3-6]px/.test(st)) { x.setAttribute("style", D.map(function (d) { return /^background/.test(d[0]) ? "background-color:" + K.ha : d[0] + ":" + d[1]; }).join(";")); return; }
      D = D.map(function (d) { if (d[0] === "color") { hc = true; return ["color", K.hi]; } return d; }).filter(function (d) { return d[0] !== "opacity" && d[0] !== "font-family"; }); z = /font-size:\s*(\d+)px/.exec(st); if (!hc) return;
      if (z && first && +z[1] >= 17) { first = false; if (K.ht) D = D.filter(function (d) { return !/^(letter-spacing|font-weight)$/.test(d[0]); }).concat(split(K.ht)); if (K.hz && +z[1] > 22) D = D.map(function (d) { return d[0] === "font-size" ? [d[0], Math.round(+z[1] * K.hz) + "px"] : d; }); }
      x.setAttribute("style", D.map(function (d) { return d[0] + ":" + d[1]; }).join(";")); });
  }

  /* ----- the app's own style sheet, again in the theme's colors ----- */
  function rules(css, f, wrap) {
    css = css.replace(/\/\*[\s\S]*?\*\//g, ""); var i = 0, o = "", n = css.length;
    while (i < n) { var a = css.indexOf("{", i); if (a < 0) break; var sel = css.slice(i, a).trim(), d = 1, j = a + 1; while (j < n && d) { if (css[j] === "{") d++; else if (css[j] === "}") d--; j++; } var body = css.slice(a + 1, j - 1); i = j;
      if (sel.indexOf(";") >= 0) sel = sel.slice(sel.lastIndexOf(";") + 1).trim();
      if (sel[0] === "@") { if (/^@(media|supports)/.test(sel) && !/print/.test(sel)) { var x = rules(body, f); if (x) o += sel + "{" + x + "}"; } } else o += f(sel, body); }
    return o;
  }
  var FIELD = /\.(inp|ta-in|ta-di|stepb|b|tilebtn|ta-rec|ta-slimback)\b|\.ta-btns button|input|select|textarea/;
  function sheet(css, P, pre) {
    return rules(css, function (sel, body) {
      if (/leaflet|\.ks\b|data-kx|ta-goog|\.sp-|ta-vid/.test(sel)) return ""; var D = split(body), bg = "", R = [], O = [[255, 255, 255, 1], [244, 246, 248, 1]], N = [arr(P.sf), arr(P.bg)];
      D.forEach(function (d) { if (/^background(-color|-image)?$/.test(d[0])) bg = d[1]; }); var real = bg && known(bg, P); if (real && CRE.test(real)) { CRE.lastIndex = 0; O = stops(real, [[255, 255, 255, 1]]); N = stops(/var\(/.test(bg) ? real : swap(real, function (c) { return back(c, P); }), [arr(P.sf)]); } CRE.lastIndex = 0;
      D.forEach(function (d) { var p = d[0], v = d[1], w = v; if (/^--/.test(p)) return; var imp = /!important/.test(v) ? " !important" : ""; v = v.replace(/\s*!important/, "");
        if (/^background/.test(p)) w = swap(v, function (c) { return back(c, P); }); else if (p === "color") w = swap(v, function (c) { return words(c, N, O, P); }); else if (/^(border|outline)/.test(p)) w = swap(v, function (c) { return line(c, N, P, FIELD.test(sel)); }); else if (p === "box-shadow") w = swap(v, function (c) { return shade(c, N, P); }); else if (p === "fill" || p === "stroke") w = swap(v, function (c) { return draw(c, N, P); }); else if (p === "color-scheme") w = P.d ? "dark" : "light"; else return;
        /* every color, border and shadow goes in, changed or not: this copy outranks the app's own sheet, and a rule left out would lose to a plainer one that is in */
        if (w !== v || !/^(border|outline)(-[a-z]+)*-(radius|collapse|spacing|offset|image)$/.test(p)) R.push(p + ":" + w + imp); });
      if (!R.length) return ""; return sel.split(",").map(function (s) { s = s.trim(); return /^(html|:root)$/.test(s) ? pre : /^html\b/.test(s) ? s.replace(/^html/, pre) : /^body\b/.test(s) ? pre + " " + s : pre + " " + s; }).join(",") + "{" + R.join(";") + "}";
    });
  }

  /* ----- running in the app ----- */
  var K = null, ON = false, OBS = null, MQ = null, PRN = false, LAST = "";
  function dark() { return !PRN && !!K && (K.m === "dark" || (K.m === "auto" && !!MQ && MQ.matches)); }
  function P() { return K && (dark() ? K.P.d : K.P.l); }
  function tag(id) { var s = document.getElementById(id); if (!s) { s = document.createElement("style"); s.id = id; document.head.appendChild(s); } return s; }
  function ownCss() { var t = ""; [].forEach.call(document.styleSheets || [], function (s) { var e = s.ownerNode; if (e && (/^ks/.test(e.id || "") || e.hasAttribute && e.hasAttribute("data-kx"))) return; if (e && e.tagName === "STYLE") { t += e.textContent + "\n"; return; } try { [].forEach.call(s.cssRules || [], function (r) { t += r.cssText + "\n"; }); } catch (x) { } }); return t; }
  function computed(e) { if (!e.className || !W.getComputedStyle) return null; var s = e.getAttribute("style"); if (s && /background/.test(s)) return null; var c = W.getComputedStyle(e); return [c.backgroundColor, c.color]; }
  function redraw(all) {
    var r = document.documentElement, q = P(); if (!r) return;
    if (!K || !q) { if (ON) { r.classList.remove("ks", "kd", "ksx"); ["ksv", "kss"].forEach(function (i) { var s = document.getElementById(i); if (s) s.textContent = ""; }); ON = false; LAST = ""; back0(document.body); } return; }
    var was = q.d ? "d" : "l", css = ownCss(), k = was + q.k + css.length; ON = true; r.classList.add("ks"); r.classList.toggle("kd", !!q.d); ["big", "tap", "calm"].forEach(function (x) { r.classList.toggle("k" + x, !!(K.x && K.x[x])); });
    tag("kss"); tag("ksv").textContent = K.css; if (k !== LAST) { LAST = k; tag("kss").textContent = sheet(css, q, "html.ks"); }
    if (q.d || !q.cs) q.cs = computed; q.cs = computed; paint(document.body, true);
    var m = document.querySelector('meta[name="theme-color"]'); if (m) { if (!m.__k) m.__k = m.content; m.content = q.bar || m.__k; }
  }
  function back0(b) { if (b) [].forEach.call(b.querySelectorAll("*"), function (e) { if (e.__ks !== undefined) { if (e.getAttribute("style") === e.__kw) e.setAttribute("style", e.__ks); delete e.__ks; delete e.__kw; } if (e.__ka) unsvg(e); }); }
  /* paints a part of the page; what it stands on is worked out from the parts above it */
  function paint(e) {
    var q = P(), up = [], x = e, cx; if (!q || !e) return; if (e === document.body) { K.hc && K.hc.forEach(function (ci) { [].forEach.call(document.querySelectorAll('.cell[data-ci="' + ci + '"]'), function (c) { dress(c, K, q); }); }); for (x = e.firstElementChild; x; x = x.nextElementSibling) walk(x, root(q), q); return; }
    if (K.hc) { var S = [].slice.call(e.querySelectorAll ? e.querySelectorAll(".cell[data-ci]") : []); if (e.matches && e.matches(".cell[data-ci]")) S.push(e); S.forEach(function (c) { if (K.hc.indexOf(+c.getAttribute("data-ci")) >= 0) dress(c, K, q); }); }
    while ((x = x.parentElement) && x !== document.body) up.unshift(x); cx = root(q); if (up.some(function (u) { return u.hasAttribute("data-kx") || /\bleaflet-/.test(u.getAttribute("class") || ""); })) return;
    up.forEach(function (u) { cx = clsCx(u, cx, q); var s = u.__ks !== undefined ? u.__ks : u.getAttribute("style"); if (s && /color|background/.test(s)) cx = restyle(s, cx, q).cx; }); walk(e, cx, q);
  }
  function seen(L) { var T = [], css = false; L.forEach(function (m) { [].forEach.call(m.addedNodes, function (n) { if (n.nodeType !== 1) return; if (n.tagName === "STYLE" && !/^ks/.test(n.id)) css = true; else if (document.body && document.body.contains(n)) T.push(n); }); }); if (css) { redraw(); return; } T = T.filter(function (n, i) { return T.indexOf(n) === i && !T.some(function (o) { return o !== n && o.contains(n); }); }); T.forEach(function (n) { if (n.isConnected !== false) paint(n); }); if (OBS) OBS.takeRecords(); }
  function set(k) {
    K = k && k.P ? k : null; MEMO = {}; MEMON = 0; LAST = "";
    if (K && !MQ && W.matchMedia) try { MQ = W.matchMedia("(prefers-color-scheme: dark)"); var f = function () { if (K && K.m === "auto") redraw(); }; if (MQ.addEventListener) MQ.addEventListener("change", f); else if (MQ.addListener) MQ.addListener(f); } catch (e) { }
    if (K && !OBS && W.MutationObserver) { OBS = new W.MutationObserver(seen); OBS.observe(document.documentElement, { childList: true, subtree: true }); if (W.addEventListener) { W.addEventListener("beforeprint", function () { PRN = true; redraw(); }); W.addEventListener("afterprint", function () { PRN = false; redraw(); }); } }
    redraw();
  }
  /* the builder's preview: one element holds the page, and everything stays inside it */
  function onto(box, k, isDark, css) {
    var q = k.P[isDark ? "d" : "l"], cs = q.cs; box.classList.add("ks"); box.classList.toggle("kd", !!isDark); ["big", "tap", "calm"].forEach(function (x) { box.classList.toggle("k" + x, !!(k.x && k.x[x])); }); K = K || null;
    (k.hc || []).forEach(function (ci) { [].forEach.call(box.querySelectorAll('.cell[data-ci="' + ci + '"]'), function (c) { dress(c, k, q); }); }); q.cs = css || cs; for (var x = box.firstElementChild; x; x = x.nextElementSibling) walk(x, root(q), q); q.cs = cs;
  }
  return { set: set, redraw: redraw, paint: paint, onto: onto, sheet: sheet, isDark: dark, now: function () { return K; }, col: { parse: parse, hex: hex, out: out, lum: lum, con: con, worst: worst, mix: mix, hsl: hsl, unhsl: unhsl, reach: reach, inkOn: inkOn, fill: fill, chroma: chroma, gray: gray, back: back, words: words, over: over } };
})();
