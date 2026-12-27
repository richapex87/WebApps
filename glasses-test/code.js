/* The results code: what worked, squeezed into 20 letters and numbers that can be read aloud from a headset and typed in on a computer.
   No I, L, O or U, so nothing gets mistaken for a 1 or a 0. The last 7 bits check the rest. */
var GTC = (function () {
  "use strict";
  var AL = "0123456789ABCDEFGHJKMNPQRSTVWXYZ", N = 16,
    WORDS = { A: "Alpha", B: "Bravo", C: "Charlie", D: "Delta", E: "Echo", F: "Foxtrot", G: "Golf", H: "Hotel", J: "Juliet", K: "Kilo", M: "Mike", N: "November", P: "Papa", Q: "Quebec", R: "Romeo", S: "Sierra", T: "Tango", V: "Victor", W: "Whiskey", X: "X-ray", Y: "Yankee", Z: "Zulu" };
  /* name, bits, step */
  var F = [["ver", 3, 1], ["dev", 2, 1]]; for (var i = 0; i < N; i++) F.push(["c" + i, 3, 1]);
  F = F.concat([["br", 3, 1], ["maj", 8, 1], ["os", 5, 1], ["w", 8, 8], ["h", 8, 8], ["bd", 2, 1], ["rl", 2, 1], ["rd", 2, 1], ["off", 2, 1]]);
  function check(bits) { var c = 0x5B; for (var i = 0; i < bits.length; i++) { var t = (c >> 6 & 1) ^ bits[i]; c = (c << 1) & 127; if (t) c ^= 0x09; } return c; }
  function make(o) {
    var bits = [], put = function (v, n) { v = Math.max(0, Math.min(Math.pow(2, n) - 1, Math.round(+v || 0))); for (var k = n - 1; k >= 0; k--) bits.push(v >> k & 1); };
    F.forEach(function (f) { put((+o[f[0]] || 0) / f[2], f[1]); }); put(check(bits), 7);
    var s = ""; for (var i = 0; i < 100; i += 5) s += AL[bits[i] * 16 + bits[i + 1] * 8 + bits[i + 2] * 4 + bits[i + 3] * 2 + bits[i + 4]];
    return s;
  }
  function tidy(s) { return String(s || "").toUpperCase().replace(/[IL]/g, "1").replace(/O/g, "0").replace(/[^0-9A-Z]/g, ""); }
  function read(s) {
    s = tidy(s); if (s.length !== 20) return { why: "len", n: s.length }; var bits = [];
    for (var i = 0; i < 20; i++) { var v = AL.indexOf(s[i]); if (v < 0) return { why: "bad" }; for (var k = 4; k >= 0; k--) bits.push(v >> k & 1); }
    var c = 0; bits.slice(93).forEach(function (b) { c = c * 2 + b; }); if (c !== check(bits.slice(0, 93))) return { why: "bad" };
    var o = {}, p = 0; F.forEach(function (f) { var v = 0; for (var k = 0; k < f[1]; k++) v = v * 2 + bits[p++]; o[f[0]] = v * f[2]; }); return { o: o };
  }
  function groups(s) { return s.match(/.{4}/g); }
  function spell(g) { return g.split("").map(function (c) { return WORDS[c] || c; }).join(" "); }
  return { make: make, read: read, groups: groups, spell: spell, bits: F.reduce(function (a, f) { return a + f[1]; }, 0), N: N };
})();
if (typeof module !== "undefined") module.exports = GTC;
