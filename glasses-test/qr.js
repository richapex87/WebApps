/* ---------- QR codes, made on this device with no outside service (ISO/IEC 18004, byte mode, versions 1 to 40) ----------
   TABQR.make(text, "L|M|Q|H") answers {n: modules on a side, at(x, y), ver, ec}. svg() and draw() add the quiet zone of four modules. */
var TABQR = (function () {
  "use strict";
  /* error correction bytes in each block, and how many blocks, by version (from the standard's table 9) */
  var PER = { L: [7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30], M: [10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28], Q: [13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30], H: [17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30] };
  var BLK = { L: [1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25], M: [1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49], Q: [1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68], H: [1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81] };
  var ECB = { L: 1, M: 0, Q: 3, H: 2 };
  function bytes(s) { s = unescape(encodeURIComponent(s)); var a = []; for (var i = 0; i < s.length; i++) a.push(s.charCodeAt(i)); return a; }
  function aligns(v) { if (v === 1) return []; var n = Math.floor(v / 7) + 2, st = v === 32 ? 26 : Math.ceil((v * 4 + 4) / (n * 2 - 2)) * 2, r = [6]; for (var p = v * 4 + 10; r.length < n; p -= st) r.splice(1, 0, p); return r; }
  function raw(v) { var r = (16 * v + 128) * v + 64; if (v >= 2) { var a = Math.floor(v / 7) + 2; r -= (25 * a - 10) * a - 55; if (v >= 7) r -= 36; } return r; }
  function room(v, ec) { return Math.floor(raw(v) / 8) - PER[ec][v - 1] * BLK[ec][v - 1]; }
  function mul(a, b) { var z = 0; for (var i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11D); z ^= ((b >>> i) & 1) * a; } return z; }
  function divisor(d) { var r = []; for (var i = 0; i < d - 1; i++) r.push(0); r.push(1); var root = 1; for (i = 0; i < d; i++) { for (var j = 0; j < d; j++) { r[j] = mul(r[j], root); if (j + 1 < d) r[j] ^= r[j + 1]; } root = mul(root, 2); } return r; }
  function rest(data, div) { var r = div.map(function () { return 0; }); data.forEach(function (b) { var f = b ^ r.shift(); r.push(0); div.forEach(function (c, i) { r[i] ^= mul(c, f); }); }); return r; }
  function make(text, ec, minv) {
    ec = PER[ec] ? ec : "M"; var d = bytes(String(text)), v = Math.max(1, minv || 1);
    while (v <= 40 && 4 + (v < 10 ? 8 : 16) + d.length * 8 > room(v, ec) * 8) v++; if (v > 40) return null;
    var bits = [], put = function (x, n) { for (var i = n - 1; i >= 0; i--) bits.push((x >>> i) & 1); }; put(4, 4); put(d.length, v < 10 ? 8 : 16); d.forEach(function (b) { put(b, 8); });
    var cap = room(v, ec) * 8; put(0, Math.min(4, cap - bits.length)); put(0, (8 - bits.length % 8) % 8); for (var p = 0xEC; bits.length < cap; p ^= 0xEC ^ 0x11) put(p, 8);
    var cw = []; for (var i = 0; i < bits.length; i += 8) { var b = 0; for (var j = 0; j < 8; j++) b = (b << 1) | bits[i + j]; cw.push(b); }
    /* blocks, their correction bytes, and the two woven together */
    var nb = BLK[ec][v - 1], el = PER[ec][v - 1], tot = Math.floor(raw(v) / 8), ns = nb - tot % nb, sl = Math.floor(tot / nb), blocks = [], dv = divisor(el), k = 0;
    for (i = 0; i < nb; i++) { var dat = cw.slice(k, k + sl - el + (i < ns ? 0 : 1)); k += dat.length; var e = rest(dat, dv); if (i < ns) dat.push(-1); blocks.push(dat.concat(e)); }
    var out = []; for (i = 0; i < blocks[0].length; i++) blocks.forEach(function (bl) { if (bl[i] !== -1) out.push(bl[i]); });
    /* the picture: the fixed parts first */
    var n = v * 4 + 17, M = [], F = []; for (i = 0; i < n; i++) { M.push(new Uint8Array(n)); F.push(new Uint8Array(n)); }
    function set(x, y, on) { M[y][x] = on ? 1 : 0; F[y][x] = 1; }
    for (i = 0; i < n; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
    [[3, 3], [n - 4, 3], [3, n - 4]].forEach(function (c) { for (var dy = -4; dy <= 4; dy++) for (var dx = -4; dx <= 4; dx++) { var q = Math.max(Math.abs(dx), Math.abs(dy)), x = c[0] + dx, y = c[1] + dy; if (x >= 0 && x < n && y >= 0 && y < n) set(x, y, q !== 2 && q !== 4); } });
    var al = aligns(v), na = al.length; al.forEach(function (ay, a) { al.forEach(function (ax, b2) { if ((a === 0 && b2 === 0) || (a === 0 && b2 === na - 1) || (a === na - 1 && b2 === 0)) return; for (var dy = -2; dy <= 2; dy++) for (var dx = -2; dx <= 2; dx++) set(ax + dx, ay + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1); }); });
    function format(mask) { var x = ECB[ec] << 3 | mask, r = x, t; for (t = 0; t < 10; t++) r = (r << 1) ^ ((r >>> 9) * 0x537); var f = (x << 10 | r) ^ 0x5412, g = function (z) { return (f >>> z) & 1; };
      for (t = 0; t <= 5; t++) set(8, t, g(t)); set(8, 7, g(6)); set(8, 8, g(7)); set(7, 8, g(8)); for (t = 9; t < 15; t++) set(14 - t, 8, g(t)); for (t = 0; t < 8; t++) set(n - 1 - t, 8, g(t)); for (t = 8; t < 15; t++) set(8, n - 15 + t, g(t)); set(8, n - 8, 1); }
    format(0);
    if (v >= 7) { var r = v; for (i = 0; i < 12; i++) r = (r << 1) ^ ((r >>> 11) * 0x1F25); var vb = v << 12 | r; for (i = 0; i < 18; i++) { var on = (vb >>> i) & 1, a1 = n - 11 + i % 3, b1 = Math.floor(i / 3); set(a1, b1, on); set(b1, a1, on); } }
    /* the data, up and down in pairs of columns */
    var q = 0; for (var right = n - 1; right >= 1; right -= 2) { if (right === 6) right = 5; for (var vert = 0; vert < n; vert++) for (j = 0; j < 2; j++) { var x = right - j, up = ((right + 1) & 2) === 0, y = up ? n - 1 - vert : vert; if (!F[y][x] && q < out.length * 8) { M[y][x] = (out[q >>> 3] >>> (7 - (q & 7))) & 1; q++; } } }
    var MASK = [function (x, y) { return (x + y) % 2; }, function (x, y) { return y % 2; }, function (x) { return x % 3; }, function (x, y) { return (x + y) % 3; }, function (x, y) { return (Math.floor(x / 3) + Math.floor(y / 2)) % 2; }, function (x, y) { return x * y % 2 + x * y % 3; }, function (x, y) { return (x * y % 2 + x * y % 3) % 2; }, function (x, y) { return ((x + y) % 2 + x * y % 3) % 2; }];
    function flip(m) { for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) if (!F[y][x] && MASK[m](x, y) === 0) M[y][x] ^= 1; }
    function score() {
      var s = 0, x, y, dark = 0;
      function line(get) { var run = 0, last = -1, h = []; for (var z = 0; z < n; z++) { var c = get(z); if (c === last) { run++; if (run === 5) s += 3; else if (run > 5) s++; } else { run = 1; last = c; } h.push(c); } var t = "0000" + h.join("") + "0000", w = 0; while ((w = t.indexOf("1011101", w)) >= 0) { if (t.substr(w - 4, 4) === "0000" || t.substr(w + 7, 4) === "0000") s += 40; w++; } }
      for (y = 0; y < n; y++) line(function (z) { return M[y][z]; }); for (x = 0; x < n; x++) line(function (z) { return M[z][x]; });
      for (y = 0; y < n; y++) for (x = 0; x < n; x++) { dark += M[y][x]; if (x < n - 1 && y < n - 1) { var c = M[y][x]; if (c === M[y][x + 1] && c === M[y + 1][x] && c === M[y + 1][x + 1]) s += 3; } }
      return s + Math.floor(Math.abs(dark * 20 - n * n * 10) / (n * n)) * 10;
    }
    var best = 0, low = Infinity; for (i = 0; i < 8; i++) { flip(i); format(i); var sc = score(); if (sc < low) { low = sc; best = i; } flip(i); } flip(best); format(best);
    return { n: n, ver: v, ec: ec, mask: best, at: function (x, y) { return M[y][x]; } };
  }
  /* how light a color is, and how far two are apart (WCAG contrast). A code is dark on light, at least 4.5 to 1 */
  function lum(c) { var m = /^#?([0-9a-f]{6})$/i.exec(c || ""); if (!m) return 0; var v = parseInt(m[1], 16); return [v >> 16, v >> 8 & 255, v & 255].map(function (x) { x /= 255; return x <= .03928 ? x / 12.92 : Math.pow((x + .055) / 1.055, 2.4); }).reduce(function (s, x, i) { return s + x * [.2126, .7152, .0722][i]; }, 0); }
  function contrast(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); }
  function safe(c) { return /^#[0-9a-f]{6}$/i.test(c || "") && contrast(c, "#ffffff") >= 7 ? c : "#000000"; }
  /* with a logo the code uses the strongest correction, and the logo covers less than a twentieth of it */
  function code(text, o) { o = o || {}; return make(text, o.logo ? "H" : o.ec || "M", o.logo ? 3 : 1); }
  function logoBox(q) { var w = Math.max(5, Math.floor(q.n * .2)); if (w % 2 === 0) w--; return w; }
  function svg(text, o) {
    o = o || {}; var q = code(text, o); if (!q) return ""; var t = q.n + 8, p = "", c = safe(o.color), w = o.logo ? logoBox(q) : 0, a = 4 + (q.n - w) / 2;
    for (var y = 0; y < q.n; y++) for (var x = 0; x < q.n; x++) if (q.at(x, y)) { var x0 = x; while (x + 1 < q.n && q.at(x + 1, y)) x++; p += "M" + (x0 + 4) + " " + (y + 4) + "h" + (x - x0 + 1) + "v1h-" + (x - x0 + 1) + "z"; }
    return '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ' + t + " " + t + '" role="img" aria-label="QR code"' + (o.size ? ' width="' + o.size + '" height="' + o.size + '"' : "") + ' shape-rendering="crispEdges"><rect width="' + t + '" height="' + t + '" fill="#ffffff"/><path fill="' + c + '" d="' + p + '"/>' +
      (w ? '<rect x="' + a + '" y="' + a + '" width="' + w + '" height="' + w + '" fill="#ffffff"/><image x="' + (a + .5) + '" y="' + (a + .5) + '" width="' + (w - 1) + '" height="' + (w - 1) + '" preserveAspectRatio="xMidYMid meet" href="' + o.logo + '" xlink:href="' + o.logo + '"/>' : "") + "</svg>";
  }
  /* on a canvas: whole pixels for every module, so the edges stay sharp. pic is a loaded picture, or nothing */
  function draw(g, text, x, y, size, o, pic) {
    o = o || {}; var q = code(text, { logo: !!pic, ec: o.ec }); if (!q) return null; var t = q.n + 8, m = Math.max(1, Math.floor(size / t)), off = Math.floor((size - m * t) / 2); g.fillStyle = "#ffffff"; g.fillRect(x, y, size, size); g.fillStyle = safe(o.color);
    for (var j = 0; j < q.n; j++) for (var i = 0; i < q.n; i++) if (q.at(i, j)) g.fillRect(x + off + (i + 4) * m, y + off + (j + 4) * m, m, m);
    if (pic) { var w = logoBox(q) * m, a = x + off + (4 + (q.n - logoBox(q)) / 2) * m, b = y + off + (4 + (q.n - logoBox(q)) / 2) * m, k = Math.min((w - m) / pic.width, (w - m) / pic.height); g.fillStyle = "#ffffff"; g.fillRect(a, b, w, w); g.drawImage(pic, a + (w - pic.width * k) / 2, b + (w - pic.height * k) / 2, pic.width * k, pic.height * k); }
    return q;
  }
  /* the smallest side in millimeters that a phone reads easily: 0.5 mm for each module, and never under 20 mm */
  function least(text, logo) { var q = code(text, { logo: logo }); return q ? Math.max(20, Math.ceil((q.n + 8) * .5)) : 0; }
  return { make: make, svg: svg, draw: draw, contrast: contrast, safe: safe, least: least };
})();
if (typeof module !== "undefined") module.exports = TABQR;
