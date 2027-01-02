/* ---------- Drawing on photos (Rich, Jan 1, 2027: "let the user select a pen on screen and markup the images they take", "Add all five") ----------
   People draw on a photo with a finger, a stylus or a mouse: pen, arrow, circle, box, typed words and an eraser, in six colors and four thicknesses, with zoom.
   In a record, for a photo field Photo:
     Photo        the picture as people see it, with the marks on it, so every list, page, mail and dashboard shows them without knowing about this
     PhotoClean   the photo as it was taken. Only there while there are marks
     PhotoMarks   the marks, so they can be changed later: "data:application/json;marks," and {v, k, L:[mark]}. It starts with data: so that everything that leaves files out of tables, mails and sheets leaves it out too
   k is a short check of the picture the marks belong to. When a script or a dashboard puts another picture in, the marks are about the one before, and are left alone.
   A mark: {t: pen|line|arrow|circle|box|text|rub, c: color, s: thickness, p: [x, y, ...], w: words}. Places and thickness are in thousandths of the photo's longer side, so they fit any size of it.
   cfg.pn = {field: {t: tool to start with, c: color, s: thickness, i: [colors]}}. The studio's Test mode and finished apps both use this file. README: gen/photopen */
var TABPEN = (function () {
  "use strict";
  var ES = { "Draw on it": "Dibujar encima", "New photo": "Otra foto", "Without the marks": "Sin las marcas", "With the marks": "Con las marcas", "Draw on the photo": "Dibuje sobre la foto", "Cancel": "Cancelar", "Done": "Listo", "Undo": "Deshacer", "Clear": "Borrar todo", "Pen": "L\u00e1piz", "Line": "L\u00ednea", "Arrow": "Flecha", "Circle": "C\u00edrculo", "Box": "Cuadro", "Words": "Texto", "Eraser": "Borrador", "Red": "Rojo", "Yellow": "Amarillo", "Green": "Verde", "Blue": "Azul", "White": "Blanco", "Black": "Negro", "Orange": "Naranja", "Purple": "Morado", "Pink": "Rosa", "Color": "Color", "Thickness": "Grosor", "Thin": "Fino", "Medium": "Medio", "Thick": "Grueso", "Extra thick": "Muy grueso", "Zoom in": "Acercar", "Zoom out": "Alejar", "Move": "Mover", "Tap the photo where the words go": "Toque la foto donde va el texto", "Type the words": "Escriba el texto", "Put them on": "Poner", "Remove": "Quitar", "Leave without keeping the new marks?": "\u00bfSalir sin guardar las marcas nuevas?", "Leave": "Salir", "Keep drawing": "Seguir dibujando", "This photo can't be drawn on. Take it again and try once more.": "No se puede dibujar en esta foto. T\u00f3mela otra vez e int\u00e9ntelo de nuevo.", "OK": "OK", "Opening the photo...": "Abriendo la foto..." };
  var FR = { "Draw on it": "Dessiner dessus", "New photo": "Autre photo", "Without the marks": "Sans les marques", "With the marks": "Avec les marques", "Draw on the photo": "Dessinez sur la photo", "Cancel": "Annuler", "Done": "Termin\u00e9", "Undo": "Annuler le trait", "Clear": "Tout effacer", "Pen": "Crayon", "Line": "Ligne", "Arrow": "Fl\u00e8che", "Circle": "Cercle", "Box": "Cadre", "Words": "Texte", "Eraser": "Gomme", "Red": "Rouge", "Yellow": "Jaune", "Green": "Vert", "Blue": "Bleu", "White": "Blanc", "Black": "Noir", "Orange": "Orange", "Purple": "Violet", "Pink": "Rose", "Color": "Couleur", "Thickness": "\u00c9paisseur", "Thin": "Fin", "Medium": "Moyen", "Thick": "\u00c9pais", "Extra thick": "Tr\u00e8s \u00e9pais", "Zoom in": "Agrandir", "Zoom out": "R\u00e9duire", "Move": "D\u00e9placer", "Tap the photo where the words go": "Touchez la photo \u00e0 l'endroit du texte", "Type the words": "\u00c9crivez le texte", "Put them on": "Placer", "Remove": "Enlever", "Leave without keeping the new marks?": "Quitter sans garder les nouvelles marques ?", "Leave": "Quitter", "Keep drawing": "Continuer", "This photo can't be drawn on. Take it again and try once more.": "Impossible de dessiner sur cette photo. Reprenez-la et r\u00e9essayez.", "OK": "OK", "Opening the photo...": "Ouverture de la photo..." };
  var INKS = [["#E5202B", "Red"], ["#FFD60A", "Yellow"], ["#12A150", "Green"], ["#1F6FEB", "Blue"], ["#FFFFFF", "White"], ["#111111", "Black"]], MORE = [["#FF7A00", "Orange"], ["#8E3CF7", "Purple"], ["#FF4FA3", "Pink"]];
  var SIZES = [[6, "Thin"], [12, "Medium"], [22, "Thick"], [38, "Extra thick"]];
  var TOOLS = [["pen", "Pen"], ["line", "Line"], ["arrow", "Arrow"], ["circle", "Circle"], ["box", "Box"], ["text", "Words"], ["rub", "Eraser"]];
  var HEAD = "data:application/json;marks,", MAXW = 140, BIG = 1280;
  function esc(s) { return String(s === undefined || s === null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function hex(c, d) { return /^#[0-9a-f]{6}$/i.test(c || "") ? c.toUpperCase() : d; }
  function light(c) { var L = [1, 3, 5].map(function (i) { var v = parseInt(c.substr(i, 2), 16) / 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * L[0] + 0.7152 * L[1] + 0.0722 * L[2]; }
  function inkName(c) { var h = INKS.concat(MORE).filter(function (x) { return x[0] === c; })[0]; return h ? h[1] : ""; }
  function ic(k, w) { return '<svg aria-hidden="true" width="' + (w || 24) + '" height="' + (w || 24) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + { pen: '<path d="M4 20l4-1 11-11-3-3L5 16z"/>', line: '<path d="M5 19L19 5"/>', arrow: '<path d="M5 19L18 6M10 5.500h8.500V14"/>', circle: '<ellipse cx="12" cy="12" rx="9" ry="7.500"/>', box: '<rect x="3.500" y="5" width="17" height="14" rx="1"/>', text: '<path d="M5 7V5h14v2M12 5v14M9 19h6"/>', rub: '<path d="M8 20h12M4.600 14.600l9-9a2 2 0 0 1 2.800 0l3 3a2 2 0 0 1 0 2.800L11 20H8l-3.400-3.400a1.400 1.400 0 0 1 0-2z"/><path d="M9.500 9.700l5.800 5.800"/>', undo: '<path d="M8 5L4 9l4 4"/><path d="M4 9h10a5.500 5.500 0 0 1 0 11h-3"/>', clear: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/>', plus: '<circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500L21 21M10.500 7.800v5.400M7.800 10.500h5.400"/>', minus: '<circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500L21 21M7.800 10.500h5.400"/>', move: '<path d="M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3"/>', camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.500"/>', eye: '<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="3"/>' }[k] + "</svg>"; }
  var CSS = ".ta-pnk{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}.ta-pnk button{display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:46px;padding:0 14px;border-radius:10px;border:1px solid #7B8794;background:#fff;color:#1E2328;font:inherit;font-size:15px;font-weight:600;white-space:nowrap;cursor:pointer}.ta-pnk button:focus-visible{outline:3px solid #1F63D6;outline-offset:2px}.ta-pnk [data-pen=see]{display:none}.cell.ro .ta-pnk [data-pen=see]{display:inline-flex}.cell.ro .ta-pnk [data-pen=draw],.cell.ro .ta-pnk [data-pen=new]{display:none}" +
    ".ta-pn{position:fixed;left:0;top:0;right:0;bottom:0;z-index:9000;box-sizing:border-box;display:flex;flex-direction:column;background:#15181C;color:#fff;font-size:15px;line-height:1.3;padding:env(safe-area-inset-top,0) env(safe-area-inset-right,0) env(safe-area-inset-bottom,0) env(safe-area-inset-left,0);-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}.ta-pn *{box-sizing:border-box}" +
    ".ta-pn button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-width:0;min-height:54px;padding:3px 4px;margin:0;border:1px solid #6B7682;border-radius:11px;background:#262C33;color:#fff;font:inherit;font-size:12.5px;font-weight:600;line-height:1.15;cursor:pointer;touch-action:manipulation}.ta-pn button:focus-visible{outline:3px solid #6CB0FF;outline-offset:2px}.ta-pn button[aria-pressed=true]{background:#fff;border-color:#fff;color:#111}.ta-pn button:disabled{opacity:.45;cursor:default}" +
    ".ta-pnt{display:flex;gap:7px;padding:8px 10px}.ta-pnt button{flex:1 1 0}.ta-pnt .w{font-size:15px}.ta-pnt .p{background:#1E7A3C;border-color:#7FD79B}" +
    ".ta-pns{position:relative;flex:1 1 auto;min-height:0;overflow:hidden;background:#0B0D0F}.ta-pns canvas{position:absolute;left:0;top:0;width:100%;height:100%;touch-action:none;cursor:crosshair}.ta-pns canvas.mv{cursor:grab}.ta-pnh{position:absolute;left:50%;top:10px;transform:translateX(-50%);max-width:92%;padding:8px 14px;border-radius:20px;background:rgba(0,0,0,.82);color:#fff;font-size:15px;text-align:center;pointer-events:none}.ta-pnh[hidden]{display:none}" +
    ".ta-pnb{display:flex;flex-direction:column;gap:7px;padding:8px 10px 10px}.ta-pnr{display:flex;gap:6px}.ta-pnr button{flex:1 1 0}.ta-pnc button{min-height:50px;max-width:96px;padding:4px}.ta-pnc i{position:relative;display:block;width:32px;height:32px;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 1.500px #15181C}.ta-pn .ta-pnc button[aria-pressed=true]{background:#262C33;border:3px solid #fff}.ta-pnc button[aria-pressed=true] i:after{content:\"\";position:absolute;left:10px;top:4px;width:6px;height:12px;border:solid currentColor;border-width:0 3px 3px 0;transform:rotate(45deg)}.ta-pnz button{min-height:50px}.ta-pnz s{display:block;width:70%;max-width:34px;border-radius:20px;background:currentColor;text-decoration:none}.ta-pnz .g{flex:0 0 1px;background:#6B7682;margin:4px 2px}" +
    ".ta-pnw{position:absolute;left:0;right:0;top:0;padding:10px;background:#15181C;border-bottom:1px solid #6B7682;z-index:2}.ta-pnw label{display:block;margin-bottom:6px;font-weight:600}.ta-pnw textarea{display:block;width:100%;min-height:58px;padding:9px 11px;border:2px solid #fff;border-radius:10px;background:#fff;color:#111;font:inherit;font-size:17px;resize:none;-webkit-user-select:text;user-select:text}.ta-pnw div{display:flex;gap:8px;margin-top:8px}.ta-pnw button{flex:1 1 0;font-size:15px}.ta-pnw .p{background:#1E7A3C;border-color:#7FD79B}" +
    ".ta-pnq{position:absolute;left:0;top:0;right:0;bottom:0;z-index:3;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(0,0,0,.72)}.ta-pnq>div{width:100%;max-width:380px;padding:18px;border-radius:14px;background:#fff;color:#1E2328}.ta-pnq p{margin:0 0 14px;font-size:17px;font-weight:600}.ta-pnq div div{display:flex;gap:8px}.ta-pnq button{flex:1 1 0;font-size:15px}.ta-pn .ta-pnq .p{background:#0B3A63}" +
    "@media (max-height:520px) and (orientation:landscape){.ta-pn{display:grid;grid-template-columns:1fr 322px;grid-template-rows:auto 1fr}.ta-pns{grid-column:1;grid-row:1/3}.ta-pnt{grid-column:2;grid-row:1;padding:6px 8px 3px}.ta-pnb{grid-column:2;grid-row:2;padding:3px 8px 6px;gap:5px;overflow:auto}.ta-pn button{min-height:46px}.ta-pnc button,.ta-pnz button{min-height:44px;padding:2px}.ta-pnc i{width:28px;height:28px}.ta-pnc button[aria-pressed=true] i:after{left:8px;top:3px}.ta-pnr{gap:4px}}@media (min-width:760px) and (min-height:521px){.ta-pnt,.ta-pnr{width:100%;max-width:720px;margin-left:auto;margin-right:auto}}" +
    ".tzon .ta-pnt,.tzon .ta-pnl{flex-wrap:wrap}.tzon .ta-pnt button{flex:1 0 4.4em}.tzon .ta-pnl button{flex:1 0 3.6em}"; /* larger text (rt_display.js): words that no longer fit side by side take a second row */

  /* ---------- the marks ---------- */
  function key(pic) { pic = String(pic || ""); return pic.length + ":" + pic.slice(-24); }
  function pack(L, pic) { return HEAD + JSON.stringify({ v: 1, k: key(pic), L: L }); }
  /* only marks that are whole, and that belong to this picture. Nothing when there are none */
  function read(s, pic) {
    var j, L; s = String(s || ""); if (s.slice(0, HEAD.length) !== HEAD) return null; try { j = JSON.parse(s.slice(HEAD.length)); } catch (e) { return null; } if (!j || !Array.isArray(j.L) || pic !== undefined && j.k !== key(pic)) return null;
    L = j.L.filter(function (m) { return m && TOOLS.some(function (t) { return t[0] === m.t; }) && Array.isArray(m.p) && m.p.length > 1 && m.p.every(function (n) { return typeof n === "number" && isFinite(n); }) && (!/^(line|arrow|circle|box)$/.test(m.t) || m.p.length > 3) && (m.t !== "text" || typeof m.w === "string" && m.w.trim()); }).map(function (m) { var o = { t: m.t, c: hex(m.c, "#E5202B"), s: Math.max(2, Math.min(80, +m.s || 12)), p: m.p }; if (m.t === "text") o.w = m.w.slice(0, MAXW); return o; });
    return L.length ? L : null;
  }
  /* fewer points for the same line (Douglas and Peucker), in whole thousandths */
  function thin(p) {
    var n = p.length / 2, keep = [], st = [[0, n - 1]], i, out = []; keep[0] = keep[n - 1] = 1;
    while (st.length) { var q = st.pop(), a = q[0], b = q[1], far = 0, at = -1, ax = p[2 * a], ay = p[2 * a + 1], dx = p[2 * b] - ax, dy = p[2 * b + 1] - ay, l = dx * dx + dy * dy; for (i = a + 1; i < b; i++) { var x = p[2 * i] - ax, y = p[2 * i + 1] - ay, t = l ? Math.max(0, Math.min(1, (x * dx + y * dy) / l)) : 0, d = Math.pow(x - t * dx, 2) + Math.pow(y - t * dy, 2); if (d > far) { far = d; at = i; } } if (far > 0.8) { keep[at] = 1; st.push([a, at], [at, b]); } }
    for (i = 0; i < n; i++) if (keep[i]) out.push(Math.round(p[2 * i]), Math.round(p[2 * i + 1])); return out;
  }
  /* ---------- drawing them. g: a canvas, k: its dots for one thousandth, Z: {w, h} of the photo in thousandths ---------- */
  function path(g, m, k) {
    var p = m.p, i; g.beginPath();
    if (m.t === "circle") { g.ellipse((p[0] + p[2]) / 2 * k, (p[1] + p[3]) / 2 * k, Math.max(1, Math.abs(p[2] - p[0]) / 2) * k, Math.max(1, Math.abs(p[3] - p[1]) / 2) * k, 0, 0, Math.PI * 2); return; }
    if (m.t === "box") { g.rect(Math.min(p[0], p[2]) * k, Math.min(p[1], p[3]) * k, Math.abs(p[2] - p[0]) * k, Math.abs(p[3] - p[1]) * k); return; }
    g.moveTo(p[0] * k, p[1] * k); if (p.length < 4) { g.lineTo(p[0] * k + 0.01, p[1] * k); return; }
    if (m.t === "line") { g.lineTo(p[2] * k, p[3] * k); return; }
    for (i = 2; i < p.length - 2; i += 2) g.quadraticCurveTo(p[i] * k, p[i + 1] * k, (p[i] + p[i + 2]) / 2 * k, (p[i + 1] + p[i + 3]) / 2 * k); g.lineTo(p[p.length - 2] * k, p[p.length - 1] * k);
  }
  function arrow(g, m, k) {
    var p = m.p, dx = p[2] - p[0], dy = p[3] - p[1], l = Math.sqrt(dx * dx + dy * dy) || 1, hd = Math.min(Math.max(m.s * 3, 34), Math.max(l * 0.75, m.s * 1.6)), ux = dx / l, uy = dy / l, bx = p[2] - ux * hd, by = p[3] - uy * hd, w = hd * 0.55;
    g.beginPath(); g.moveTo(p[0] * k, p[1] * k); g.lineTo((bx + ux * hd * 0.3) * k, (by + uy * hd * 0.3) * k); g.stroke(); g.beginPath(); g.moveTo(p[2] * k, p[3] * k); g.lineTo((bx - uy * w) * k, (by + ux * w) * k); g.lineTo((bx + uy * w) * k, (by - ux * w) * k); g.closePath();
  }
  function font(f) { return "700 " + Math.max(1, f) + "px Arial,Helvetica,sans-serif"; }
  /* where the words stand, in thousandths: always whole on the photo, in lines of up to three quarters of its width */
  function lay(g, m, k, Z) {
    var f = Math.min(20 + m.s * 1.4, Z.w / 7), pad = f * 0.32, max = Z.w * 0.75 - 2 * pad, L = [], w = 0, h; g.font = font(f * k); var wide = function (t) { return g.measureText(t).width / k; };
    String(m.w).split("\n").forEach(function (q) { var cur = ""; q.split(/\s+/).forEach(function (x) { while (wide(x) > max && x.length > 1) { var n = x.length; while (n > 1 && wide(x.slice(0, n)) > max) n--; if (cur) { L.push(cur); cur = ""; } L.push(x.slice(0, n)); x = x.slice(n); } if (cur && wide(cur + " " + x) > max) { L.push(cur); cur = x; } else cur = cur ? cur + " " + x : x; }); L.push(cur); });
    L.forEach(function (t) { w = Math.max(w, wide(t)); }); w += 2 * pad; h = L.length * f * 1.2 + 1.3 * pad; return { x: Math.max(0, Math.min(Z.w - w, m.p[0])), y: Math.max(0, Math.min(Z.h - h, m.p[1])), w: w, h: h, L: L, f: f, pad: pad };
  }
  function one(g, m, k, Z) {
    g.save(); g.lineCap = "round"; g.lineJoin = m.t === "box" ? "miter" : "round";
    if (m.t === "rub") { g.globalCompositeOperation = "destination-out"; g.lineWidth = Math.max(m.s * 2.6, 24) * k; g.strokeStyle = "#000"; path(g, m, k); g.stroke(); g.restore(); return; }
    var dark = light(m.c) > 0.3, halo = dark ? "#111111" : "#FFFFFF", rim = Math.max(2.5, m.s * 0.16);
    if (m.t === "text") { var b = lay(g, m, k, Z), r = b.f * 0.25; g.beginPath(); g.moveTo((b.x + r) * k, b.y * k); [[b.x + b.w, b.y, b.x + b.w, b.y + b.h], [b.x + b.w, b.y + b.h, b.x, b.y + b.h], [b.x, b.y + b.h, b.x, b.y], [b.x, b.y, b.x + b.w, b.y]].forEach(function (q) { g.arcTo(q[0] * k, q[1] * k, q[2] * k, q[3] * k, r * k); }); g.closePath(); g.fillStyle = m.c; g.fill(); g.lineWidth = 2.5 * k; g.strokeStyle = halo; g.stroke(); g.fillStyle = halo; g.font = font(b.f * k); g.textBaseline = "alphabetic"; g.textAlign = "left"; b.L.forEach(function (t, i) { g.fillText(t, (b.x + b.pad) * k, (b.y + b.pad * 0.65 + b.f * (0.95 + i * 1.2)) * k); }); g.restore(); return; }
    /* each line has a thin rim of the other kind, dark around light colors and light around dark ones, so it shows on any photo */
    [[halo, m.s + 2 * rim], [m.c, m.s]].forEach(function (q) { g.strokeStyle = g.fillStyle = q[0]; g.lineWidth = q[1] * k; if (m.t === "arrow" && m.p.length > 3) { arrow(g, m, k); g.lineJoin = "round"; g.lineWidth = Math.max(0.5, q[1] - m.s + 2) * k; g.fill(); g.stroke(); } else { path(g, m, k); g.stroke(); } }); g.restore();
  }
  function all(g, L, k, Z) { L.forEach(function (m) { one(g, m, k, Z); }); }
  function size(im) { var w = im.naturalWidth || im.width, h = im.naturalHeight || im.height, m = Math.max(w, h) || 1; return { w: w / m * 1000, h: h / m * 1000, px: m }; }
  /* the photo with its marks as one picture, at most 1280 dots, which keeps the record small, 2048 where the photo itself is kept larger than usual (1600), and 1024 in a record that is heavy already. The clean one keeps its own size */
  function flat(im, L, full) {
    var Z = size(im), k = Math.min(full ? 1024 : Z.px > 1700 ? 2048 : BIG, Z.px < 640 ? 640 : Z.px) / 1000, mk = function () { var c = document.createElement("canvas"); c.width = Math.max(1, Math.round(Z.w * k)); c.height = Math.max(1, Math.round(Z.h * k)); return c; }, a = mk(), b = mk(), g = a.getContext("2d"), u;
    g.fillStyle = "#fff"; g.fillRect(0, 0, a.width, a.height); g.drawImage(im, 0, 0, a.width, a.height); all(b.getContext("2d"), L, k, Z); g.drawImage(b, 0, 0); u = a.toDataURL("image/jpeg", full ? 0.7 : 0.82); a.width = a.height = b.width = b.height = 1; if (!/^data:image\/\w+;base64,.{20}/.test(u)) throw new Error("draw"); return u;
  }

  /* ---------- the drawing screen ----------
     x: {src the clean photo, L its marks, title, say, start {t, c, s}, inks, full the record is heavy already, done(marks, picture), end()} */
  function open(x) {
    var D = document, W = D.defaultView || window, say = x.say || function (s) { return s; }, st = x.start || {}, L = (x.L || []).slice(), first = L.slice(), H = [], back = D.activeElement, over = false;
    var inks = (x.inks || []).map(function (c) { return hex(c, ""); }).filter(Boolean); if (!inks.length) inks = INKS.map(function (i) { return i[0]; });
    var T = TOOLS.some(function (t) { return t[0] === st.t; }) ? st.t : "pen", C = hex(st.c, inks[0]), S = near(st.s), prev = T; if (inks.indexOf(C) < 0) C = inks[0];
    var V = { z: 1, x: 0, y: 0, f: 1 }, im = null, Z = null, P = {}, live = null, pinch = null, pan = null, grab = null, stale = true, due = false, pens = 0, hand = false, layer = D.createElement("canvas"), mix = D.createElement("canvas");
    var el = D.createElement("div"); el.className = "ta-pn"; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-label", x.title ? say("Draw on the photo") + ": " + x.title : say("Draw on the photo")); el.setAttribute("data-kx", "1");
    var B = function (a, v, h, more) { return '<button type="button" data-pn="' + a + '"' + (v === "" ? "" : ' data-v="' + esc(v) + '"') + (more || "") + ">" + h + "</button>"; }, lab = function (t) { return ' aria-label="' + esc(say(t)) + '" title="' + esc(say(t)) + '"'; };
    el.innerHTML = '<div class="ta-pnt">' + B("cancel", "", esc(say("Cancel")), ' class="w"') + B("undo", "", ic("undo") + esc(say("Undo"))) + B("clear", "", ic("clear") + esc(say("Clear"))) + B("done", "", esc(say("Done")), ' class="w p"') + "</div>" +
      '<div class="ta-pns"><canvas role="img" aria-label="' + esc(x.title || say("Draw on the photo")) + '"></canvas><div class="ta-pnh" role="status">' + esc(say("Opening the photo...")) + "</div></div>" +
      '<div class="ta-pnb"><div class="ta-pnr ta-pnl" role="group" aria-label="' + esc(say("Draw on the photo")) + '">' + TOOLS.filter(function (t) { return t[0] !== "line" || st.t === "line"; }).map(function (t) { return B("tool", t[0], ic(t[0]) + "<span>" + esc(say(t[1])) + "</span>"); }).join("") + "</div>" +
      '<div class="ta-pnr ta-pnc" role="group" aria-label="' + esc(say("Color")) + '">' + inks.map(function (c) { return B("ink", c, '<i style="background:' + c + ";color:" + (light(c) > 0.3 ? "#111" : "#fff") + '"></i>', lab(inkName(c) || c)); }).join("") + "</div>" +
      '<div class="ta-pnr ta-pnz"><div class="ta-pnr" role="group" aria-label="' + esc(say("Thickness")) + '" style="flex:4 1 0;min-width:0">' + SIZES.map(function (s, i) { return B("size", s[0], '<s style="height:' + [3, 6, 11, 18][i] + 'px"></s>', lab(s[1])); }).join("") + '</div><span class="g"></span><div class="ta-pnr" style="flex:3 1 0;min-width:0">' + B("out", "", ic("minus"), lab("Zoom out")) + B("move", "", ic("move"), lab("Move")) + B("in", "", ic("plus"), lab("Zoom in")) + "</div></div></div>";
    D.body.appendChild(el); var cv = el.querySelector("canvas"), g = cv.getContext && cv.getContext("2d"), box = el.querySelector(".ta-pns"), hint = el.querySelector(".ta-pnh"), q = function (s) { return el.querySelector(s); };
    function near(s) { s = +s || 12; return SIZES.map(function (q) { return q[0]; }).sort(function (a, b) { return Math.abs(a - s) - Math.abs(b - s); })[0]; }
    function tell(t) { hint.hidden = !t; hint.textContent = t || ""; }
    function look() {
      [].forEach.call(el.querySelectorAll("[data-pn=tool]"), function (b) { b.setAttribute("aria-pressed", String(!hand && b.getAttribute("data-v") === T)); }); [].forEach.call(el.querySelectorAll("[data-pn=ink]"), function (b) { b.setAttribute("aria-pressed", String(T !== "rub" && b.getAttribute("data-v") === C)); }); [].forEach.call(el.querySelectorAll("[data-pn=size]"), function (b) { b.setAttribute("aria-pressed", String(+b.getAttribute("data-v") === S)); });
      q("[data-pn=move]").setAttribute("aria-pressed", String(hand)); q("[data-pn=move]").disabled = q("[data-pn=out]").disabled = V.z <= 1.001; q("[data-pn=in]").disabled = V.z >= 5.99; q("[data-pn=undo]").disabled = !H.length && !L.length; q("[data-pn=clear]").disabled = !L.length; cv.className = hand ? "mv" : ""; if (im) tell(T === "text" && !hand && !grab ? say("Tap the photo where the words go") : "");
    }
    /* ----- the view: V.f dots on the screen for one thousandth when the whole photo shows, times the zoom ----- */
    function fit() { var r = box.getBoundingClientRect(), dp = Math.min(3, W.devicePixelRatio || 1), w = r.width || 360, h = r.height || 420; if (cv.width !== Math.round(w * dp) || cv.height !== Math.round(h * dp)) { [cv, layer, mix].forEach(function (c) { c.width = Math.round(w * dp); c.height = Math.round(h * dp); }); stale = true; } V.w = w; V.h = h; V.dp = dp; if (Z) { V.f = Math.min((w - 12) / Z.w, (h - 12) / Z.h); hold(); } }
    function hold() { var k = V.f * V.z, w = Z.w * k, h = Z.h * k; V.x = w <= V.w ? (V.w - w) / 2 : Math.max(V.w - w - 30, Math.min(30, V.x)); V.y = h <= V.h ? (V.h - h) / 2 : Math.max(V.h - h - 30, Math.min(30, V.y)); stale = true; }
    function zoom(z, cx, cy) { if (!Z) return; z = Math.max(1, Math.min(6, z)); var a = z / V.z; V.x = cx - (cx - V.x) * a; V.y = cy - (cy - V.y) * a; V.z = z; if (z <= 1.001) hand = false; hold(); look(); draw(); }
    function at(e) { var r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
    function spot(e) { var p = at(e), k = V.f * V.z; return [Math.max(0, Math.min(Z.w, (p[0] - V.x) / k)), Math.max(0, Math.min(Z.h, (p[1] - V.y) / k))]; }
    function put(c, fn) { c.setTransform(V.dp, 0, 0, V.dp, V.x * V.dp, V.y * V.dp); fn(c, V.f * V.z); c.setTransform(1, 0, 0, 1, 0, 0); }
    function paint() {
      due = false; if (over || !g || !im) return; var a = layer.getContext("2d"), b = mix.getContext("2d"), hid = grab && grab.on ? grab.m : null;
      if (stale) { stale = false; a.clearRect(0, 0, layer.width, layer.height); put(a, function (c, k) { all(c, L.filter(function (m) { return m !== hid; }), k, Z); }); }
      g.clearRect(0, 0, cv.width, cv.height); g.imageSmoothingQuality = "high"; put(g, function (c, k) { c.drawImage(im, 0, 0, Z.w * k, Z.h * k); });
      var src = layer; if (live || hid) { b.clearRect(0, 0, mix.width, mix.height); b.drawImage(layer, 0, 0); put(b, function (c, k) { one(c, live || { t: "text", c: hid.c, s: hid.s, w: hid.w, p: grab.p }, k, Z); }); src = mix; }
      g.save(); g.beginPath(); g.rect(V.x * V.dp, V.y * V.dp, Z.w * V.f * V.z * V.dp, Z.h * V.f * V.z * V.dp); g.clip(); g.drawImage(src, 0, 0); g.restore();
    }
    function draw() { if (due) return; due = true; (W.requestAnimationFrame || function (f) { setTimeout(f, 16); })(paint); }
    function set(N) { H.push(L); if (H.length > 200) H.shift(); L = N; stale = true; look(); draw(); }
    function words(m, p) {
      var w = D.createElement("div"), old = m ? m.w : ""; w.className = "ta-pnw"; w.innerHTML = "<label>" + esc(say("Type the words")) + '<textarea maxlength="' + MAXW + '" rows="2" style="margin-top:6px">' + esc(old) + "</textarea></label><div>" + B(m ? "wdel" : "wno", "", esc(say(m ? "Remove" : "Cancel"))) + B("wok", "", esc(say("Put them on")), ' class="p"') + "</div>"; box.appendChild(w); tell(""); var t = w.querySelector("textarea"); t.focus();
      var off = function () { w.remove(); look(); cv.focus && cv.focus(); }; w.onkeydown = function (e) { e.stopPropagation(); if (e.key === "Escape") off(); };
      w.onclick = function (e) { var b = e.target.closest("[data-pn]"), k = b && b.getAttribute("data-pn"), v = t.value.replace(/[ \t]+/g, " ").trim(), N; if (!b) return; e.stopPropagation(); off(); if (k === "wok" && v || k === "wdel" || k === "wok" && m) { N = L.filter(function (y) { return y !== m; }); if (v && k === "wok") { if (m && v === old) return; N.push({ t: "text", c: m ? m.c : C, s: m ? m.s : S, p: p.map(Math.round), w: v }); } else if (!m) return; set(N); } };
    }
    /* the words under a finger, the last ones first. A little room around them counts too */
    function wordsAt(p) { if (!g) return null; var k = V.f * V.z, room = 10 / k; for (var i = L.length - 1; i >= 0; i--) if (L[i].t === "text") { g.save(); var b = lay(g, L[i], k, Z); g.restore(); if (p[0] >= b.x - room && p[0] <= b.x + b.w + room && p[1] >= b.y - room && p[1] <= b.y + b.h + room) return { m: L[i], b: b }; } return null; }
    function ids() { return Object.keys(P); }
    function down(e) {
      if (!im || q(".ta-pnw") || q(".ta-pnq")) return; if (e.cancelable) e.preventDefault(); if (e.pointerType === "pen") pens++; else if (pens > 0 && e.pointerType === "touch") return; /* a palm beside the stylus */
      try { cv.setPointerCapture(e.pointerId); } catch (er) { } P[e.pointerId] = at(e); var n = ids().length, p;
      if (n === 2) { live = pan = grab = null; var a = P[ids()[0]], b = P[ids()[1]]; pinch = { d: Math.max(10, Math.hypot(a[0] - b[0], a[1] - b[1])), x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2 }; stale = true; draw(); return; } if (n > 2) return;
      if (hand || e.button === 1 || e.button === 2) { pan = at(e); return; } p = spot(e);
      if (T === "text") { var h = wordsAt(p); grab = { m: h && h.m, p: h ? [h.b.x, h.b.y] : p, from: p, was: h ? [h.b.x, h.b.y] : p, on: false }; return; }
      live = { t: T, c: C, s: S, p: /^(pen|rub)$/.test(T) ? [p[0], p[1]] : [p[0], p[1], p[0], p[1]] }; draw();
    }
    function move(e) {
      if (!P[e.pointerId]) return; if (e.cancelable) e.preventDefault(); P[e.pointerId] = at(e);
      if (pinch) { if (ids().length < 2) return; var a = P[ids()[0]], b = P[ids()[1]], d = Math.max(10, Math.hypot(a[0] - b[0], a[1] - b[1])), cx = (a[0] + b[0]) / 2, cy = (a[1] + b[1]) / 2; V.x += cx - pinch.x; V.y += cy - pinch.y; zoom(V.z * d / pinch.d, cx, cy); pinch = { d: d, x: cx, y: cy }; return; }
      if (pan) { var n = at(e); V.x += n[0] - pan[0]; V.y += n[1] - pan[1]; pan = n; hold(); draw(); return; }
      if (grab) { var q0 = spot(e), dx = q0[0] - grab.from[0], dy = q0[1] - grab.from[1]; if (grab.m && (grab.on || Math.hypot(dx, dy) * V.f * V.z > 8)) { if (!grab.on) { grab.on = true; stale = true; } grab.p = [grab.was[0] + dx, grab.was[1] + dy]; draw(); } return; }
      if (!live) return; if (/^(pen|rub)$/.test(live.t)) { var E = e.getCoalescedEvents ? e.getCoalescedEvents() : []; (E.length ? E : [e]).forEach(function (c) { var p = spot(c), m = live.p.length; if (Math.hypot(p[0] - live.p[m - 2], p[1] - live.p[m - 1]) * V.f * V.z > 1.2) live.p.push(p[0], p[1]); }); } else { var p = spot(e); live.p[2] = p[0]; live.p[3] = p[1]; } draw();
    }
    function up(e) {
      if (e.pointerType === "pen" && pens) pens--; if (!P[e.pointerId]) return; delete P[e.pointerId]; var gone = e.type === "pointercancel", m = live, r = grab, rest; if (pinch) { if (!ids().length) pinch = null; return; } if (pan) { pan = null; return; }
      if (r) { grab = null; if (r.on) { if (gone) { stale = true; draw(); return; } rest = L.filter(function (y) { return y !== r.m; }); rest.push({ t: "text", c: r.m.c, s: r.m.s, w: r.m.w, p: r.p.map(Math.round) }); set(rest); } else if (!gone) words(r.m, r.m ? r.was : r.from); return; }
      if (!m) return; live = null; if (gone) { draw(); return; } if (/^(pen|rub)$/.test(m.t)) m.p = thin(m.p); else { if (Math.hypot(m.p[2] - m.p[0], m.p[3] - m.p[1]) * V.f * V.z < 8) { draw(); return; } /* a tap is no shape */ m.p = m.p.map(Math.round); } if (m.t === "rub" && !L.length) { draw(); return; } set(L.concat([m]));
    }
    cv.addEventListener("pointerdown", down); cv.addEventListener("pointermove", move); cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up); cv.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    cv.addEventListener("wheel", function (e) { e.preventDefault(); var p = at(e); zoom(V.z * (e.deltaY < 0 ? 1.18 : 1 / 1.18), p[0], p[1]); }, { passive: false });
    function size0() { if (!over) { fit(); draw(); } } W.addEventListener("resize", size0); var RO = W.ResizeObserver ? new W.ResizeObserver(size0) : null; if (RO) RO.observe(box);
    function same() { return JSON.stringify(L) === JSON.stringify(first); }
    function close() { if (over) return; over = true; W.removeEventListener("resize", size0); D.removeEventListener("keydown", keys, true); if (RO) RO.disconnect(); el.remove(); layer.width = mix.width = 1; try { if (back && back.isConnected) back.focus({ preventScroll: true }); } catch (e) { } if (x.end) x.end(); }
    function ask(t, A, B2, fn) { var w = D.createElement("div"); w.className = "ta-pnq"; w.setAttribute("role", "alertdialog"); w.setAttribute("aria-label", say(t)); w.innerHTML = "<div><p>" + esc(say(t)) + "</p><div>" + (A ? B("no", "", esc(say(A))) : "") + B("yes", "", esc(say(B2)), ' class="p"') + "</div></div>"; el.appendChild(w); w.onclick = function (e) { var b = e.target.closest("[data-pn]"); if (!b) return; e.stopPropagation(); w.remove(); fn(b.getAttribute("data-pn") === "yes"); }; w.querySelector(".p").focus(); }
    function leave() { if (same()) close(); else ask("Leave without keeping the new marks?", "Leave", "Keep drawing", function (stay) { if (!stay) close(); }); }
    function cant() { ask("This photo can't be drawn on. Take it again and try once more.", "", "OK", close); }
    function finish() { if (!im) return; var u = ""; if (same()) return close(); if (L.length) { try { u = flat(im, L, x.full); } catch (e) { return cant(); } } var N = L.slice(); close(); x.done(N, u); }
    el.addEventListener("click", function (e) {
      e.stopPropagation(); var b = e.target.closest("[data-pn]"); if (!b || b.disabled || over) return; var a = b.getAttribute("data-pn"), v = b.getAttribute("data-v");
      if (a === "cancel") return leave(); if (q(".ta-pnw")) { if (a !== "done") return; q(".ta-pnw [data-pn=wok]").click(); } if (a === "done") return finish();
      if (a === "tool") { T = prev = v; hand = false; } if (a === "ink") { C = v; if (T === "rub") T = prev === "rub" ? "pen" : prev; hand = false; } if (a === "size") S = +v; if (a === "move") hand = !hand;
      if (a === "undo") { if (H.length) L = H.pop(); else L = L.slice(0, -1); stale = true; draw(); } if (a === "clear" && L.length) set([]); if (a === "in") zoom(V.z * 1.5, V.w / 2, V.h / 2); if (a === "out") zoom(V.z / 1.5, V.w / 2, V.h / 2); look();
    });
    /* Escape leaves, Ctrl+Z takes back, and Tab stays on this screen. No single letters */
    function keys(e) {
      if (over) return; if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); if (q(".ta-pnq")) q(".ta-pnq .p").click(); else if (q(".ta-pnw")) q(".ta-pnw").remove(), look(); else leave(); return; } if ((e.ctrlKey || e.metaKey) && !e.shiftKey && /^z$/i.test(e.key) && !/^(TEXTAREA|INPUT)$/.test((e.target || {}).tagName || "")) { e.preventDefault(); e.stopPropagation(); q("[data-pn=undo]").click(); return; }
      if (e.key === "Tab") { var A = [].filter.call((q(".ta-pnq") || el).querySelectorAll("button,textarea"), function (b) { return !b.disabled; }), i = A.indexOf(D.activeElement), to = i < 0 ? 0 : e.shiftKey ? (i || A.length) - 1 : (i + 1) % A.length; e.preventDefault(); e.stopPropagation(); if (A[to]) A[to].focus(); }
    }
    D.addEventListener("keydown", keys, true); look(); fit();
    var I2 = new W.Image(), late = setTimeout(function () { if (!im && !over) cant(); }, 30000); if (!/^(data|blob):/.test(x.src)) I2.crossOrigin = "anonymous"; I2.onload = function () { clearTimeout(late); if (over) return; im = I2; Z = size(im); if (!g || !Z.w || !Z.h) return cant(); fit(); look(); draw(); }; I2.onerror = function () { clearTimeout(late); if (!over) cant(); }; I2.src = x.src; (q("[data-pn=tool][aria-pressed=true]") || q("button")).focus({ preventScroll: true });
    return { el: el, close: close, get marks() { return L; }, get view() { return V; }, get ready() { return !!im; }, get tool() { return [hand ? "move" : T, C, S]; }, paint: paint };
  }

  /* ---------- in a finished app. K: what rt_app.js lends ---------- */
  function names(f) { return [f + "Clean", f + "Marks"]; }
  function pic(v) { return /^(data:image\/|blob:|https:\/\/)/.test(v || ""); }
  function buttons(say, marks) { return '<div class="ta-pnk">' + [["draw", "pen", "Draw on it"], ["new", "camera", "New photo"]].concat(marks ? [["see", "eye", "Without the marks"]] : []).map(function (b) { return '<button type="button" data-pen="' + b[0] + '"' + (b[0] === "see" ? ' aria-pressed="false"' : "") + ">" + ic(b[1], 20) + "<span>" + esc(say(b[2])) + "</span></button>"; }).join("") + "</div>"; }
  /* with the marks or without them, where nobody can draw. It only changes what this screen shows */
  function see(b, cell, v, clean, say) { var on = b.getAttribute("aria-pressed") !== "true", from = on ? v : clean, to = on ? clean : v; [].forEach.call(cell.querySelectorAll("img"), function (i) { if (i.getAttribute("src") === from) i.setAttribute("src", to); }); b.setAttribute("aria-pressed", String(on)); b.querySelector("span").textContent = say(on ? "With the marks" : "Without the marks"); }
  function attach(I, K) {
    Object.keys(ES).forEach(function (k) { if (!K.words.es[k]) K.words.es[k] = ES[k]; if (!K.words.fr[k]) K.words.fr[k] = FR[k]; }); var say = function (s) { return K.tr(I, s); }, F = I.A.cfg.pn, skip = "", now = null;
    function has(c) { return !!c && c.type === "photo" && !!c.groupPath && Object.prototype.hasOwnProperty.call(F, c.groupPath); }
    function str(v) { return v === undefined || v === null ? "" : String(v); }
    /* what belongs to the photo in this record or line: {v shown, clean, L marks} */
    function of(c, d) { var n = names(c.groupPath), v = str(d[c.groupPath]), L = read(d[n[1]], v), q = str(d[n[0]]); return L && pic(q) ? { v: v, clean: q, L: L } : { v: v, clean: v, L: null }; }
    /* an app takes records up to a size (recMost in photopen.py): a bit over half of that is heavy */
    function heavy(d) { var n = 0; (function go(o) { Object.keys(o || {}).forEach(function (k) { var v = o[k]; if (typeof v === "string") n += v.length; else if (v && typeof v === "object") go(v); }); })(d); return n > K.most(I) * 0.55; }
    function draw(c, row) {
      var rec = I.rec, d = row ? row.r : rec && rec.data, o = d && of(c, d), f = F[c.groupPath] || {}; if (!o || !pic(o.v) || now) return false;
      now = open({ src: o.clean, L: o.L, title: K.plain(c.text || "", I.lang), say: say, start: f, inks: f.i, full: heavy(rec.data), end: function () { now = null; }, done: function (L, u) {
        var n = names(c.groupPath); if (I.rec !== rec || I.ro || row && (rec.data[row.an] || []).indexOf(row.r) < 0) return;
        /* the marks change how the photo looks, not which photo it is: what the AI saw, when it was taken and the scripts that run for a new photo stay as they are */
        if (L.length) { d[n[0]] = o.clean; d[n[1]] = pack(L, u); d[c.groupPath] = u; } else { d[c.groupPath] = o.clean; delete d[n[0]]; delete d[n[1]]; } if (row && K.mark) K.mark(I, row.an, c.groupPath, d[c.groupPath]); rec.dirty = true; K.paint(I); K.keep(I);
      } }); return true;
    }
    I.pen = {
      has: has,
      more: function (c, G) { if (!has(c) || !pic(str(G[c.groupPath]))) return ""; return buttons(say, !!of(c, G).L); },
      /* a tap on the photo draws on it. New photo goes on to the camera */
      tap: function (c, row) { if (!has(c)) return false; if (skip === c.groupPath) { skip = ""; return false; } return draw(c, row); },
      click: function (e) {
        var b = e.target.closest && e.target.closest("[data-pen]"), cell = b && b.closest(".cell[data-ci]"), c = cell && I.A.form.cmds[+cell.getAttribute("data-ci")], row, d, o, a; if (!b) return false; if (!has(c) || !I.rec) return true; a = b.getAttribute("data-pen"); row = K.rowFor(I, cell); d = row ? row.r : I.rec.data;
        if (a === "see") { o = of(c, d); if (o.L) see(b, cell, o.v, o.clean, say); return true; } if (I.ro || cell.classList.contains("ro")) return true; if (a === "new") { skip = c.groupPath; K.open(I, c, row, cell); setTimeout(function () { skip = ""; }, 1500); return true; } draw(c, row); return true;
      },
      /* another photo, or none: the marks were on the one before */
      changed: function (c, row) { var d = row ? row.r : I.rec && I.rec.data; if (!has(c) || !d) return; names(c.groupPath).forEach(function (n) { delete d[n]; }); },
      /* the AI gets the photo as it was taken, never somebody's marks */
      clean: function (v) { var out = v; if (!/^data:image\//.test(v || "") || !I.rec) return v; var look = function (d) { Object.keys(F).forEach(function (f) { if (d && d[f] === v) { var o = of({ groupPath: f }, d); if (o.L) out = o.clean; } }); }; look(I.rec.data); Object.keys(I.rec.data).forEach(function (k) { if (Array.isArray(I.rec.data[k])) I.rec.data[k].forEach(look); }); return out; }
    };
  }
  return { css: CSS, inks: INKS, more: MORE, sizes: SIZES, tools: TOOLS, names: names, read: read, pack: pack, thin: thin, all: all, size: size, flat: flat, open: open, buttons: buttons, pic: pic, see: see, attach: attach, icon: ic, light: light };
})();
if (typeof window !== "undefined") window.TABPEN = TABPEN;
