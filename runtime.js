/* ===== Units: every measurement keeps its unit; conversion tables by dimension ===== */
var WABU = (function () {
  // [id, label, dimension, factor to base, offset]  base units: temp K, mass g, length m, area m2, volume L, pressure kPa,
  // speed m/s, rpm, flow L/min, torque N.m, force N, power W, energy kWh
  var U = [
    ["F", "\u00b0F", "temp"], ["C", "\u00b0C", "temp"], ["K", "K", "temp"],
    ["lb", "lb", "mass", 453.59237], ["oz", "oz", "mass", 28.349523125], ["kg", "kg", "mass", 1000], ["g", "g", "mass", 1], ["mg", "mg", "mass", 0.001], ["ton", "ton", "mass", 907184.74], ["t", "tonne", "mass", 1e6],
    ["mm", "mm", "len", 0.001], ["cm", "cm", "len", 0.01], ["m", "m", "len", 1], ["km", "km", "len", 1000], ["in", "in", "len", 0.0254], ["ft", "ft", "len", 0.3048], ["yd", "yd", "len", 0.9144], ["mi", "mi", "len", 1609.344],
    ["um", "\u00b5m", "len", 1e-6], ["mil", "mil", "len", 0.0000254],
    ["sqft", "sq ft", "area", 0.09290304], ["sqm", "sq m", "area", 1], ["acre", "acre", "area", 4046.8564224], ["ha", "hectare", "area", 10000],
    ["mL", "mL", "vol", 0.001], ["L", "L", "vol", 1], ["floz", "fl oz", "vol", 0.0295735295625], ["cup", "cup", "vol", 0.2365882365], ["gal", "gal", "vol", 3.785411784], ["cuft", "cu ft", "vol", 28.316846592], ["cum", "cu m", "vol", 1000],
    ["psi", "psi", "pres", 6.894757293], ["bar", "bar", "pres", 100], ["kPa", "kPa", "pres", 1], ["inHg", "inHg", "pres", 3.386389], ["mmHg", "mmHg", "pres", 0.133322387415],
    ["mph", "mph", "speed", 0.44704], ["kmh", "km/h", "speed", 1 / 3.6], ["ms", "m/s", "speed", 1], ["fpm", "ft/min", "speed", 0.00508],
    ["rpm", "RPM", "rot", 1],
    ["gpm", "gal/min", "flow", 3.785411784], ["lpm", "L/min", "flow", 1], ["cfm", "cfm", "flow", 28.316846592],
    ["Nm", "N\u00b7m", "torque", 1], ["ftlb", "ft\u00b7lb", "torque", 1.3558179483], ["inlb", "in\u00b7lb", "torque", 0.112984829],
    ["N", "N", "force", 1], ["lbf", "lbf", "force", 4.4482216152605], ["kgf", "kgf", "force", 9.80665],
    ["V", "volts", "volt", 1], ["A", "amps", "amp", 1], ["ohm", "ohms", "ohm", 1], ["W", "watts", "power", 1],
    ["kW", "kW", "power", 1000], ["hp", "hp", "power", 745.69987158], ["BTU", "BTU/h", "power", 0.29307107], ["kWh", "kWh", "energy", 1],
    ["RH", "%RH", "rh", 1], ["pct", "%", "pct", 1], ["dB", "dB", "db", 1], ["lux", "lux", "light", 1], ["fc", "foot-candles", "light", 10.7639104],
    ["ppm", "ppm", "conc", 1], ["mgL", "mg/L", "conc", 1], ["ppb", "ppb", "conc", 0.001], ["pctc", "%", "conc", 10000],
    ["ppmCaCO3", "ppm as CaCO\u2083", "alk", 1], ["mgLCaCO3", "mg/L as CaCO\u2083", "alk", 1],
    ["uScm", "\u00b5S/cm", "cond", 1], ["mScm", "mS/cm", "cond", 1000],
    ["mgLDO", "mg/L", "do", 1], ["pctsat", "% saturation", "dosat", 1],
    ["ppt", "ppt", "sal", 1], ["pctsal", "%", "sal", 10],
    ["gpg", "gpg", "hard", 17.1185], ["ppmhard", "ppm", "hard", 1],
    ["Bx", "\u00b0Bx", "brix", 1], ["NTU", "NTU", "ntu", 1], ["ABV", "% ABV", "abv", 1], ["RLU", "RLU", "rlu", 1],
    ["usd", "USD", "money", 1]
  ];
  var BY = {}; U.forEach(function (u) { BY[u[0]] = { id: u[0], label: u[1], dim: u[2], f: u[3] || 1 }; });
  function toK(v, u) { return u === "F" ? (v - 32) * 5 / 9 + 273.15 : u === "C" ? v + 273.15 : v; }
  function fromK(v, u) { return u === "F" ? (v - 273.15) * 9 / 5 + 32 : u === "C" ? v - 273.15 : v; }
  function convert(v, from, to) {
    if (v === null || v === undefined || v === "" || isNaN(v)) return null;
    v = +v; if (from === to || !from || !to) return v;
    var a = BY[from], b = BY[to]; if (!a || !b || a.dim !== b.dim) return null;
    if (a.dim === "temp") return fromK(toK(v, from), to);
    return v * a.f / b.f;
  }
  function dim(u) { return BY[u] ? BY[u].dim : null; }
  function label(u) { return BY[u] ? BY[u].label : (u || ""); }
  function same(a, b) { return dim(a) && dim(a) === dim(b); }
  var DIMNAME = { temp: "a temperature", mass: "a weight", len: "a length", area: "an area", vol: "a volume", pres: "a pressure", speed: "a speed", rot: "a rotation speed", flow: "a flow rate", torque: "a torque", force: "a force", volt: "a voltage", amp: "a current", ohm: "a resistance", power: "a power", energy: "an energy", rh: "a humidity", pct: "a percentage", db: "a sound level", light: "a light level", conc: "a concentration", alk: "an alkalinity", cond: "a conductivity", "do": "a dissolved oxygen level", dosat: "an oxygen saturation", sal: "a salinity", hard: "a water hardness", brix: "a Brix reading", ntu: "a turbidity", abv: "an alcohol level", rlu: "an ATP reading", money: "an amount of money" };
  function dimName(u) { return DIMNAME[dim(u)] || "a measurement"; }
  function unitsOf(d) { return U.filter(function (u) { return u[2] === d; }).map(function (u) { return u[0]; }); }
  return { BY: BY, convert: convert, dim: dim, label: label, same: same, dimName: dimName, unitsOf: unitsOf };
})();

/* ===== Formula language: Excel-like, knows fields, units, dates, blanks and nested rows =====
   Values while working: null (blank), number, string, boolean, Date, {q: number, u: unitId} (a measurement), arrays (lists) */
var WABF = (function () {
  function FErr(msg, pos) { this.message = msg; this.pos = pos; }
  FErr.prototype = Object.create(Error.prototype);

  /* ---------- tokens ---------- */
  function lex(src) {
    var t = [], i = 0, n = src.length;
    while (i < n) {
      var c = src[i];
      if (/\s/.test(c)) { i++; continue; }
      var st = i;
      if (c === "[") {
        var j = src.indexOf("]", i); if (j < 0) throw new FErr("A field name is missing its closing ].", i);
        var raw = src.slice(i + 1, j); t.push({ k: "ref", v: raw.split(".").map(function (s) { return s.trim(); }), raw: raw, s: st, e: j + 1 }); i = j + 1; continue;
      }
      if (c === '"') {
        var s = "", k = i + 1;
        for (; k < n; k++) { if (src[k] === '"') { if (src[k + 1] === '"') { s += '"'; k++; continue; } break; } s += src[k]; }
        if (k >= n) throw new FErr("Some text is missing its closing quote mark.", i);
        t.push({ k: "str", v: s, s: st, e: k + 1 }); i = k + 1; continue;
      }
      var m = /^(\d+\.?\d*|\.\d+)(e[+-]?\d+)?(%)?/i.exec(src.slice(i));
      if (m) { var v = parseFloat(m[1] + (m[2] || "")); if (m[3]) v = v / 100; t.push({ k: "num", v: v, s: st, e: i + m[0].length }); i += m[0].length; continue; }
      m = /^[A-Za-z_][A-Za-z0-9_]*/.exec(src.slice(i));
      if (m) { t.push({ k: "id", v: m[0].toUpperCase(), raw: m[0], s: st, e: i + m[0].length }); i += m[0].length; continue; }
      m = /^(<=|>=|<>|!=|==|[-+*\/^&=<>(),])/.exec(src.slice(i));
      if (m) { var op = m[0] === "!=" ? "<>" : m[0] === "==" ? "=" : m[0]; t.push({ k: op === "(" || op === ")" || op === "," ? op : "op", v: op, s: st, e: i + m[0].length }); i += m[0].length; continue; }
      if (c === "\u00d7") { t.push({ k: "op", v: "*", s: st, e: i + 1 }); i++; continue; }
      if (c === "\u00f7") { t.push({ k: "op", v: "/", s: st, e: i + 1 }); i++; continue; }
      if (c === "\u2212") { t.push({ k: "op", v: "-", s: st, e: i + 1 }); i++; continue; }
      throw new FErr("The character " + c + " isn't part of the formula language.", i);
    }
    return t;
  }

  /* ---------- parser ---------- */
  function parse(src) {
    src = String(src || "").replace(/^\s*=/, "");
    var T = lex(src), p = 0;
    function peek() { return T[p]; }
    function eat(k, v) { var x = T[p]; if (x && x.k === k && (v === undefined || x.v === v)) { p++; return x; } return null; }
    function need(k, v, msg) { var x = eat(k, v); if (!x) throw new FErr(msg, T[p] ? T[p].s : src.length); return x; }
    function isOp(v) { var x = T[p]; return x && x.k === "op" && (Array.isArray(v) ? v.indexOf(x.v) >= 0 : x.v === v); }
    function bin(next, ops) {
      return function () {
        var a = next();
        while (isOp(ops) || (ops.indexOf("AND") >= 0 && peek() && peek().k === "id" && (peek().v === "AND" || peek().v === "OR"))) {
          var o = T[p++]; var b = next(); a = { t: "bin", op: o.v, a: a, b: b, s: a.s, e: b.e };
        }
        return a;
      };
    }
    var unary, power, mul, add, cat, cmp, logic;
    function primary() {
      var x = peek(); if (!x) throw new FErr("The formula ends too early.", src.length);
      if (eat("num")) return { t: "num", v: x.v, s: x.s, e: x.e };
      if (eat("str")) return { t: "str", v: x.v, s: x.s, e: x.e };
      if (eat("ref")) return { t: "ref", path: x.v, raw: x.raw, s: x.s, e: x.e };
      if (eat("(")) { var inner = logic(); var c = need(")", undefined, "A ( is missing its closing )."); inner = { t: "paren", a: inner, s: x.s, e: c.e }; return inner; }
      if (eat("id")) {
        if (x.v === "TRUE" || x.v === "FALSE") return { t: "bool", v: x.v === "TRUE", s: x.s, e: x.e };
        if (!eat("(")) throw new FErr(x.raw + " isn't a function or a field. Field names go in square brackets, like [" + x.raw + "].", x.s);
        var args = [];
        if (!eat(")")) {
          for (;;) { args.push(logic()); if (eat(")")) break; need(",", undefined, x.v + " needs a comma between its values, or a ) at the end."); }
        }
        return { t: "call", name: x.v, args: args, s: x.s, e: T[p - 1].e };
      }
      throw new FErr("Something is missing before " + (x.raw || x.v) + ".", x.s);
    }
    unary = function () { var x = peek(); if (x && x.k === "op" && (x.v === "-" || x.v === "+")) { p++; var a = unary(); return { t: "un", op: x.v, a: a, s: x.s, e: a.e }; } if (x && x.k === "id" && x.v === "NOT" && T[p + 1] && T[p + 1].k !== "(") { p++; var b = unary(); return { t: "un", op: "NOT", a: b, s: x.s, e: b.e }; } return power(); };
    power = function () { var a = primary(); if (isOp("^")) { p++; var b = unary(); return { t: "bin", op: "^", a: a, b: b, s: a.s, e: b.e }; } return a; };
    mul = bin(unary, ["*", "/"]); add = bin(mul, ["+", "-"]); cat = bin(add, ["&"]); cmp = bin(cat, ["=", "<>", "<", ">", "<=", ">="]);
    logic = bin(cmp, ["AND", "OR"]);
    if (!T.length) return null;
    var ast = logic();
    if (p < T.length) throw new FErr("There's something extra after the formula: " + (T[p].raw || T[p].v || T[p].k) + ".", T[p].s);
    return ast;
  }

  /* ---------- value helpers ---------- */
  function isQ(v) { return v && typeof v === "object" && !Array.isArray(v) && !(v instanceof Date) && "q" in v; }
  function isBlank(v) { return v === null || v === undefined || v === "" || (isQ(v) && (v.q === null || isNaN(v.q))) || (Array.isArray(v) && !v.length); }
  function flat(v, out) { out = out || []; if (Array.isArray(v)) v.forEach(function (x) { flat(x, out); }); else out.push(v); return out; }
  function num(v) {
    if (v === null || v === undefined || v === "") return null;
    if (typeof v === "number") return v; if (typeof v === "boolean") return v ? 1 : 0;
    if (isQ(v)) return v.q; if (v instanceof Date) return v.getTime() / 86400000;
    var n = parseFloat(String(v).replace(/[, $]/g, "")); return isNaN(n) ? null : n;
  }
  function str(v) {
    if (v === null || v === undefined) return "";
    if (isQ(v)) return fmtNum(v.q) + " " + WABU.label(v.u);
    if (v instanceof Date) return fmtDate(v, "mm/dd/yyyy");
    if (typeof v === "number") return fmtNum(v);
    if (typeof v === "boolean") return v ? "TRUE" : "FALSE";
    if (Array.isArray(v)) return flat(v).map(str).join(", ");
    return String(v);
  }
  function fmtNum(n) { if (n === null || isNaN(n)) return ""; return String(Math.round(n * 1e10) / 1e10); }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function fmtDate(d, f) {
    var M = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    var D = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    var h = d.getHours(), h12 = h % 12 || 12;
    return String(f).replace(/yyyy|yy|mmmm|mmm|mm|m|dddd|ddd|dd|d|hh|h|nn|ss|am\/pm|AM\/PM/g, function (k) {
      switch (k) {
        case "yyyy": return d.getFullYear(); case "yy": return pad(d.getFullYear() % 100);
        case "mmmm": return M[d.getMonth()]; case "mmm": return M[d.getMonth()].slice(0, 3); case "mm": return pad(d.getMonth() + 1); case "m": return d.getMonth() + 1;
        case "dddd": return D[d.getDay()]; case "ddd": return D[d.getDay()].slice(0, 3); case "dd": return pad(d.getDate()); case "d": return d.getDate();
        case "hh": return pad(/am\/pm/i.test(f) ? h12 : h); case "h": return /am\/pm/i.test(f) ? h12 : h; case "nn": return pad(d.getMinutes()); case "ss": return pad(d.getSeconds());
        default: return h < 12 ? "AM" : "PM";
      }
    });
  }
  function toDate(v) {
    if (v instanceof Date) return v; if (v === null || v === undefined || v === "") return null;
    if (typeof v === "number") return new Date(v * 86400000);
    var s = String(v), m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(s); if (m) return new Date(+m[1], +m[2] - 1, +m[3]);
    m = /^(\d{1,2}):(\d\d)(?::(\d\d))?$/.exec(s); if (m) { var d = new Date(); d.setHours(+m[1], +m[2], +(m[3] || 0), 0); return d; }
    var x = new Date(s); return isNaN(x) ? null : x;
  }
  function eqv(a, b) {
    if (isBlank(a) && isBlank(b)) return true; if (isBlank(a) || isBlank(b)) return false;
    if (typeof a === "string" || typeof b === "string") return str(a).toLowerCase() === str(b).toLowerCase();
    return cmpv(a, b) === 0;
  }
  function cmpv(a, b) {
    if (isQ(a) && isQ(b) && a.u !== b.u) { var c = WABU.convert(b.q, b.u, a.u); if (c !== null) b = { q: c, u: a.u }; }
    if (a instanceof Date || b instanceof Date) { a = toDate(a); b = toDate(b); if (!a || !b) return null; return a - b; }
    var x = num(a), y = num(b);
    if (x === null || y === null) { var s1 = str(a).toLowerCase(), s2 = str(b).toLowerCase(); return s1 < s2 ? -1 : s1 > s2 ? 1 : 0; }
    return x - y;
  }
  function sameUnits(list) {
    var u = null, out = [];
    list.forEach(function (v) {
      if (isBlank(v)) return;
      if (isQ(v)) { if (!u) u = v.u; var c = WABU.convert(v.q, v.u, u); if (c === null) throw new FErr("These values can't be combined: " + WABU.dimName(u) + " and " + WABU.dimName(v.u) + ".");
        out.push(c); } else { var n = num(v); if (n !== null) out.push(n); }
    });
    return { u: u, v: out };
  }
  function wrap(n, u) { return n === null || n === undefined || isNaN(n) ? null : u ? { q: n, u: u } : n; }

  /* broadcast a binary operation over lists, so FILTER and COUNTIF can line rows up */
  function bcast(a, b, f) {
    if (Array.isArray(a) && Array.isArray(b)) { var out = []; for (var i = 0; i < Math.max(a.length, b.length); i++) out.push(bcast(a[i], b[i], f)); return out; }
    if (Array.isArray(a)) return a.map(function (x) { return bcast(x, b, f); });
    if (Array.isArray(b)) return b.map(function (y) { return bcast(a, y, f); });
    return f(a, b);
  }
  function arith(op, a, b) {
    if (isBlank(a) || isBlank(b)) return null;
    var dA = a instanceof Date, dB = b instanceof Date;
    if (op === "-" && dA && dB) return (a - b) / 86400000;
    if ((op === "+" || op === "-") && dA && !dB) { var n = num(b); return n === null ? null : new Date(a.getTime() + (op === "+" ? 1 : -1) * n * 86400000); }
    if (op === "+" && dB && !dA) return arith("+", b, a);
    if (isQ(a) || isQ(b)) {
      if (op === "+" || op === "-") {
        if (isQ(a) && isQ(b)) { if (!WABU.same(a.u, b.u)) throw new FErr(cap(WABU.dimName(a.u)) + " can't be " + (op === "+" ? "added to " : "taken from ") + WABU.dimName(b.u) + ".");
          return { q: op === "+" ? a.q + WABU.convert(b.q, b.u, a.u) : a.q - WABU.convert(b.q, b.u, a.u), u: a.u }; }
        var q = isQ(a) ? a : b, o = isQ(a) ? num(b) : num(a); if (o === null) return null;
        return { q: op === "+" ? q.q + o : isQ(a) ? q.q - o : o - q.q, u: q.u };
      }
      if (op === "*") { if (isQ(a) && isQ(b)) return a.q * b.q; var qq = isQ(a) ? a : b, m = num(isQ(a) ? b : a); return m === null ? null : { q: qq.q * m, u: qq.u }; }
      if (op === "/") {
        if (isQ(a) && isQ(b)) { var cb = WABU.convert(b.q, b.u, a.u); if (cb === null) return a.q / b.q; return cb === 0 ? null : a.q / cb; }
        if (isQ(a)) { var d = num(b); return d ? { q: a.q / d, u: a.u } : null; }
        var d2 = num(a); return b.q ? d2 / b.q : null;
      }
      if (op === "^") return Math.pow(num(a), num(b));
    }
    var x = num(a), y = num(b); if (x === null || y === null) return null;
    switch (op) { case "+": return x + y; case "-": return x - y; case "*": return x * y; case "/": return y === 0 ? null : x / y; case "^": return Math.pow(x, y); }
  }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function truthy(v) { if (isBlank(v)) return false; if (typeof v === "string") return !/^(false|no|0|fail|n)$/i.test(v); var n = num(v); return n === null ? !!v : n !== 0; }
  function crit(c) {
    if (typeof c === "string") { var m = /^\s*(<=|>=|<>|<|>|=)\s*(.*)$/.exec(c); if (m) { var r = m[2], rn = parseFloat(r); var rv = isNaN(rn) || !/^[-+.\d]/.test(r) ? r : rn;
        return function (v) { if (isBlank(v)) return m[1] === "<>" && !isBlank(rv); var k = cmpv(v, rv); if (m[1] === "=") return eqv(v, rv); if (m[1] === "<>") return !eqv(v, rv); return m[1] === "<" ? k < 0 : m[1] === ">" ? k > 0 : m[1] === "<=" ? k <= 0 : k >= 0; }; }
      return function (v) { return eqv(v, c); }; }
    return function (v) { return eqv(v, c); };
  }
  var PASSY = /^(pass|passed|yes|y|ok|good|acc|accept|accepted|true|in|within range|compliant|1)$/i;

  /* ---------- functions ---------- */
  function agg(args) { return flat(args).filter(function (v) { return !isBlank(v); }); }
  var FN = {
    SUM: function (a) { var s = sameUnits(agg(a)); return s.v.length ? wrap(s.v.reduce(function (x, y) { return x + y; }, 0), s.u) : null; },
    AVERAGE: function (a) { var s = sameUnits(agg(a)); return s.v.length ? wrap(s.v.reduce(function (x, y) { return x + y; }, 0) / s.v.length, s.u) : null; },
    MIN: function (a) { var s = sameUnits(agg(a)); return s.v.length ? wrap(Math.min.apply(null, s.v), s.u) : null; },
    MAX: function (a) { var s = sameUnits(agg(a)); return s.v.length ? wrap(Math.max.apply(null, s.v), s.u) : null; },
    MEDIAN: function (a) { var s = sameUnits(agg(a)), v = s.v.slice().sort(function (x, y) { return x - y; }); if (!v.length) return null; var h = Math.floor(v.length / 2); return wrap(v.length % 2 ? v[h] : (v[h - 1] + v[h]) / 2, s.u); },
    STDEV: function (a) { var s = sameUnits(agg(a)), v = s.v; if (v.length < 2) return null; var m = v.reduce(function (x, y) { return x + y; }, 0) / v.length; return wrap(Math.sqrt(v.reduce(function (x, y) { return x + (y - m) * (y - m); }, 0) / (v.length - 1)), s.u); },
    COUNT: function (a) { return agg(a).length; },
    COUNTROWS: function (a) { var v = a[0]; return Array.isArray(v) ? v.length : isBlank(v) ? 0 : 1; },
    ROUND: function (a) { return rnd(a, Math.round); }, ROUNDUP: function (a) { return rnd(a, function (x) { return x < 0 ? -Math.ceil(-x) : Math.ceil(x); }); },
    ROUNDDOWN: function (a) { return rnd(a, function (x) { return x < 0 ? -Math.floor(-x) : Math.floor(x); }); },
    ABS: function (a) { var v = a[0]; if (isQ(v)) return { q: Math.abs(v.q), u: v.u }; var n = num(v); return n === null ? null : Math.abs(n); },
    IF: function (a) { if (a.length < 2) throw new FErr("IF needs a test and a value for when the test is true."); return truthy(a[0]) ? a[1] : a.length > 2 ? a[2] : null; },
    IFS: function (a) { for (var i = 0; i + 1 < a.length; i += 2) if (truthy(a[i])) return a[i + 1]; return null; },
    SWITCH: function (a) { for (var i = 1; i + 1 < a.length; i += 2) if (eqv(a[0], a[i])) return a[i + 1]; return a.length % 2 === 0 ? a[a.length - 1] : null; },
    AND: function (a) { return flat(a).every(truthy); }, OR: function (a) { return flat(a).some(truthy); }, NOT: function (a) { return !truthy(a[0]); },
    ISBLANK: function (a) { return isBlank(a[0]); },
    CONCAT: function (a) { return flat(a).map(str).join(""); },
    LEFT: function (a) { return str(a[0]).slice(0, a.length > 1 ? num(a[1]) : 1); }, RIGHT: function (a) { var s = str(a[0]), k = a.length > 1 ? num(a[1]) : 1; return k ? s.slice(-k) : ""; },
    MID: function (a) { return str(a[0]).substr(Math.max(0, num(a[1]) - 1), num(a[2])); },
    UPPER: function (a) { return str(a[0]).toUpperCase(); }, LOWER: function (a) { return str(a[0]).toLowerCase(); }, TRIM: function (a) { return str(a[0]).trim().replace(/\s+/g, " "); },
    LEN: function (a) { return str(a[0]).length; }, CONTAINS: function (a) { return str(a[0]).toLowerCase().indexOf(str(a[1]).toLowerCase()) >= 0; },
    TODAY: function () { var d = new Date(); d.setHours(0, 0, 0, 0); return d; }, NOW: function () { return new Date(); },
    DAYS: function (a) { var e = toDate(a[0]), s = toDate(a[1]); return e && s ? Math.round((e - s) / 864e5 * 1e6) / 1e6 : null; },
    HOURS: function (a) { var e = toDate(a[0]), s = toDate(a[1]); return e && s ? (e - s) / 36e5 : null; },
    MINUTES: function (a) { var e = toDate(a[0]), s = toDate(a[1]); return e && s ? (e - s) / 6e4 : null; },
    ADDDAYS: function (a) { var d = toDate(a[0]), n = num(a[1]); return d && n !== null ? new Date(d.getTime() + n * 864e5) : null; },
    WEEKDAY: function (a) { var d = toDate(a[0]); return d ? d.getDay() + 1 : null; },
    WORKDAYS: function (a) { var s = toDate(a[0]), e = toDate(a[1]); if (!s || !e) return null; var sign = 1; if (e < s) { var t = s; s = e; e = t; sign = -1; }
      var c = 0, d = new Date(s); d.setHours(0, 0, 0, 0); var end = new Date(e); end.setHours(0, 0, 0, 0); var hol = (a[2] && flat([a[2]]).map(function (x) { var z = toDate(x); return z ? z.toDateString() : ""; })) || [];
      while (d <= end) { var w = d.getDay(); if (w && w < 6 && hol.indexOf(d.toDateString()) < 0) c++; d.setDate(d.getDate() + 1); } return c * sign; },
    FORMAT: function (a) { var v = a[0], f = str(a[1] || ""); if (isBlank(v)) return ""; var d = v instanceof Date ? v : null; if (d) return fmtDate(d, f || "mm/dd/yyyy");
      var n = num(v); if (n === null) return str(v); var m = /0(?:\.(0+))?/.exec(f); var s = m ? n.toFixed(m[1] ? m[1].length : 0) : fmtNum(n); if (/,/.test(f)) s = s.replace(/\B(?=(\d{3})+(?!\d))/g, ","); return f.replace(/[#0,]+(\.0+)?/, s) || s; },
    COUNTIF: function (a) { var t = crit(a[1]); return flat([a[0]]).filter(t).length; },
    SUMIF: function (a) { var t = crit(a[1]), L = flat([a[0]]), S = a.length > 2 ? flat([a[2]]) : L, pick = []; L.forEach(function (v, i) { if (t(v)) pick.push(S[i]); }); return FN.SUM([pick]); },
    AVERAGEIF: function (a) { var t = crit(a[1]), L = flat([a[0]]), S = a.length > 2 ? flat([a[2]]) : L, pick = []; L.forEach(function (v, i) { if (t(v)) pick.push(S[i]); }); return FN.AVERAGE([pick]); },
    PASSRATE: function (a) { var v = agg(a); if (!v.length) return null; var n = v.filter(function (x) { return !/^(n\/?a|na)$/i.test(str(x)); }); if (!n.length) return null; return n.filter(function (x) { return x === true || PASSY.test(str(x)); }).length / n.length; },
    FIRST: function (a) { var v = agg(a); return v.length ? v[0] : null; }, LAST: function (a) { var v = agg(a); return v.length ? v[v.length - 1] : null; },
    INDEX: function (a) { var v = flat([a[0]]), i = num(a[1]); return i && v[i - 1] !== undefined ? v[i - 1] : null; },
    FILTER: function (a) { var v = flat([a[0]]), c = flat([a[1]]); return v.filter(function (x, i) { return truthy(c[i]); }); },
    CONVERT: function (a) { var v = a[0], u = str(a[1]); var to = WABU.BY[u] ? u : Object.keys(WABU.BY).filter(function (k) { return WABU.BY[k].label.toLowerCase() === u.toLowerCase(); })[0];
      if (!to) throw new FErr(u + " isn't a unit this app knows."); if (isBlank(v)) return null; if (!isQ(v)) return { q: num(v), u: to }; var c = WABU.convert(v.q, v.u, to); if (c === null) throw new FErr(cap(WABU.dimName(v.u)) + " can't be converted to " + WABU.label(to) + "."); return { q: c, u: to }; },
    WITHIN: function (a) { if (isBlank(a[0])) return null; var lo = cmpv(a[0], a[1]), hi = cmpv(a[0], a[2]); return lo >= 0 && hi <= 0; },
    VALUE: function (a) { return num(a[0]); }, TEXT: function (a) { return FN.FORMAT(a); },
    YEAR: function (a) { var d = toDate(a[0]); return d ? d.getFullYear() : null; }, MONTH: function (a) { var d = toDate(a[0]); return d ? d.getMonth() + 1 : null; }, DAY: function (a) { var d = toDate(a[0]); return d ? d.getDate() : null; },
    MOD: function (a) { var x = num(a[0]), y = num(a[1]); return x === null || !y ? null : x - y * Math.floor(x / y); },
    SQRT: function (a) { var x = num(a[0]); return x === null || x < 0 ? null : Math.sqrt(x); }, POWER: function (a) { return arith("^", a[0], a[1]); },
    BLANK: function () { return null; }
  };
  function rnd(a, f) { var v = a[0], d = a.length > 1 ? num(a[1]) || 0 : 0, k = Math.pow(10, d); if (isBlank(v)) return null;
    if (isQ(v)) return { q: f(v.q * k) / k, u: v.u }; var n = num(v); return n === null ? null : f(n * k + (n >= 0 ? 1e-9 : -1e-9)) / k; }
  // functions that look at the field itself, not only its value
  var REFFN = { TIER: 1, SCORE: 1, LOOKUP: 0 };
  var HELP = {
    SUM: ["Adds up values", "SUM([Weight 1], [Weight 2])"], AVERAGE: ["The average, skipping blanks", "AVERAGE([Temp 1], [Temp 2], [Temp 3])"], MIN: ["The smallest value", "MIN([Readings.Temp])"], MAX: ["The largest value", "MAX([Readings.Temp])"],
    MEDIAN: ["The middle value", "MEDIAN([Samples.Weight])"], COUNT: ["How many values are filled in", "COUNT([Pallets.Weight])"], ROUND: ["Rounds to a number of decimals", "ROUND([Net weight] / [Count], 2)"],
    ROUNDUP: ["Rounds up", "ROUNDUP([Hours], 0)"], ROUNDDOWN: ["Rounds down", "ROUNDDOWN([Hours], 0)"], ABS: ["Drops the minus sign", "ABS([Temp 1] - [Temp 2])"], STDEV: ["Standard deviation of a sample", "STDEV([Samples.Weight])"],
    IF: ["Picks one of two values by a test", 'IF([Result] = "Fail", "Hold", "Release")'], IFS: ["Checks tests in order and uses the first that is true", 'IFS([Temp] > 41, "Too hot", [Temp] < 33, "Too cold", TRUE, "OK")'],
    SWITCH: ["Matches a value against a list", 'SWITCH([Shift], "1st", 7, "2nd", 15, 23)'], AND: ["True when every test is true", "AND([Temp] >= 33, [Temp] <= 41)"], OR: ["True when any test is true", 'OR([Result] = "Fail", [Notes] <> "")'],
    NOT: ["Turns true into false", "NOT(ISBLANK([Lot]))"], ISBLANK: ["True when nothing is filled in", "ISBLANK([Notes])"], CONCAT: ["Joins text", 'CONCAT([Lot], "-", [Line])'],
    LEFT: ["The first letters of text", "LEFT([Lot], 3)"], RIGHT: ["The last letters of text", "RIGHT([Lot], 4)"], MID: ["Letters from the middle of text", "MID([Lot], 2, 3)"],
    UPPER: ["Text in capitals", "UPPER([Initials])"], LOWER: ["Text in small letters", "LOWER([Email])"], TRIM: ["Removes extra spaces", "TRIM([Name])"], LEN: ["How many letters", "LEN([Lot])"], CONTAINS: ["True when text holds other text", 'CONTAINS([Notes], "leak")'],
    TODAY: ["Today's date", "TODAY()"], NOW: ["The date and time right now", "NOW()"], DAYS: ["Days between two dates", "DAYS([Ship date], [Order date])"], HOURS: ["Hours between two times", "HOURS([End], [Start])"],
    MINUTES: ["Minutes between two times", "MINUTES([End], [Start])"], ADDDAYS: ["A date a number of days later", "ADDDAYS([Received], 7)"], WORKDAYS: ["Weekdays between two dates", "WORKDAYS([Start], [End])"],
    WEEKDAY: ["Day of the week, 1 for Sunday", "WEEKDAY([Date])"], FORMAT: ["Shows a date or number a set way", 'FORMAT([Date], "mmm d, yyyy")'],
    COUNTIF: ["Counts values that match", 'COUNTIF([Zones.Readings.Temp], ">41")'], SUMIF: ["Adds values whose rows match", 'SUMIF([Pallets.Result], "Pass", [Pallets.Weight])'],
    AVERAGEIF: ["Averages values whose rows match", 'AVERAGEIF([Pallets.Result], "Pass", [Pallets.Weight])'], PASSRATE: ["Share of answers that passed", "PASSRATE([Checks.Result])"],
    SCORE: ["Adds up the scores of the options picked", "SCORE([Audit])"], LOOKUP: ["Finds a value in a lookup table", 'LOOKUP([Product], "Products", "Shelf life")'],
    CONVERT: ["Converts to another unit", 'CONVERT([Weight], "kg")'], WITHIN: ["True when a value is in a range", "WITHIN([pH], 6.5, 7.5)"], TIER: ["The tier label a field is in now, such as Too hot", "TIER([Temp])"],
    FIRST: ["The first value in a list", "FIRST([Readings.Temp])"], LAST: ["The last value in a list", "LAST([Readings.Temp])"], INDEX: ["The nth value in a list", "INDEX([Readings.Temp], 2)"],
    COUNTROWS: ["How many rows a repeating group has", "COUNTROWS([Pallets])"], FILTER: ["Keeps the values whose test is true, row by row", 'SUM(FILTER([Pallets.Weight], [Pallets.Result] = "Pass"))'],
    MOD: ["The remainder after dividing", "MOD([Count], 12)"], SQRT: ["The square root", "SQRT([Area])"], YEAR: ["The year of a date", "YEAR([Date])"], MONTH: ["The month of a date", "MONTH([Date])"], DAY: ["The day of the month", "DAY([Date])"],
    VALUE: ["Turns text into a number", "VALUE([Code])"], POWER: ["Raises to a power", "POWER([Side], 2)"]
  };
  var GROUPS = [["Math", "SUM AVERAGE MIN MAX MEDIAN COUNT ROUND ROUNDUP ROUNDDOWN ABS STDEV MOD SQRT POWER"], ["Logic", "IF IFS SWITCH AND OR NOT ISBLANK"],
    ["Text", "CONCAT LEFT RIGHT MID UPPER LOWER TRIM LEN CONTAINS VALUE"], ["Date and time", "TODAY NOW DAYS HOURS MINUTES ADDDAYS WORKDAYS WEEKDAY FORMAT YEAR MONTH DAY"],
    ["Lists and rows", "COUNTIF SUMIF AVERAGEIF PASSRATE SCORE LOOKUP FIRST LAST INDEX COUNTROWS FILTER"], ["Units and quality", "CONVERT WITHIN TIER"]].map(function (g) { return [g[0], g[1].split(" ")]; });

  /* ---------- evaluate: ctx.ref(path, node) -> value; ctx.tier(path); ctx.score(path); ctx.lookup(v, table, col) ---------- */
  function evaluate(ast, ctx) {
    function ev(n) {
      switch (n.t) {
        case "num": return n.v; case "str": return n.v; case "bool": return n.v; case "paren": return ev(n.a);
        case "ref": return ctx.ref(n.path, n);
        case "un": var a = ev(n.a); if (n.op === "NOT") return bcast(a, null, function (x) { return !truthy(x); });
          return n.op === "-" ? bcast(a, null, function (x) { return isBlank(x) ? null : isQ(x) ? { q: -x.q, u: x.u } : -num(x); }) : a;
        case "bin":
          var A = ev(n.a), B = ev(n.b), o = n.op;
          if (o === "AND") return truthy(A) && truthy(B); if (o === "OR") return truthy(A) || truthy(B);
          if (o === "&") return bcast(A, B, function (x, y) { return str(x) + str(y); });
          if (o === "=" || o === "<>") return bcast(A, B, function (x, y) { var r = eqv(x, y); return o === "=" ? r : !r; });
          if (/[<>]/.test(o)) return bcast(A, B, function (x, y) { if (isBlank(x) || isBlank(y)) return null; var k = cmpv(x, y); if (k === null) return null; return o === "<" ? k < 0 : o === ">" ? k > 0 : o === "<=" ? k <= 0 : k >= 0; });
          return bcast(A, B, function (x, y) { return arith(o, x, y); });
        case "call":
          if (n.name in REFFN) {
            var r = n.args[0]; if (!r || r.t !== "ref") { if (n.name === "LOOKUP") return ctx.lookup ? ctx.lookup(ev(n.args[0]), n.args[1] ? ev(n.args[1]) : null, n.args[2] ? ev(n.args[2]) : null) : null; throw new FErr(n.name + " needs a field, like " + n.name + "([Temp])."); }
            if (n.name === "TIER") return ctx.tier ? ctx.tier(r.path, r) : null; if (n.name === "SCORE") return ctx.score ? ctx.score(r.path, r) : null;
            return ctx.lookup ? ctx.lookup(ev(n.args[0]), n.args[1] ? ev(n.args[1]) : null, n.args[2] ? ev(n.args[2]) : null) : null;
          }
          var f = FN[n.name]; if (!f) throw new FErr(n.name + " isn't a function this app knows." + suggest(n.name, Object.keys(FN).concat(Object.keys(REFFN))), n.s);
          return f(n.args.map(ev));
      }
    }
    return ev(ast);
  }
  function lev(a, b) { a = a.toLowerCase(); b = b.toLowerCase(); var d = []; for (var i = 0; i <= a.length; i++) { d[i] = [i]; } for (var j = 0; j <= b.length; j++) d[0][j] = j;
    for (i = 1; i <= a.length; i++) for (j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[a.length][b.length]; }
  function suggest(x, list) { var best = null, bd = 99; list.forEach(function (c) { var k = lev(x, c); if (k < bd) { bd = k; best = c; } }); return best && bd <= Math.max(2, Math.floor(x.length / 3)) ? " Did you mean " + best + "?" : ""; }

  /* ---------- reading a formula back in plain words ---------- */
  var SAY = { SUM: "the total of", AVERAGE: "the average of", MIN: "the smallest of", MAX: "the largest of", COUNT: "how many are filled in among", MEDIAN: "the middle value of", STDEV: "the spread of", COUNTROWS: "the number of rows in", FIRST: "the first of", LAST: "the last of", PASSRATE: "the share that passed of", CONCAT: "joined together", UPPER: "in capitals", LOWER: "in small letters", TRIM: "with extra spaces removed", LEN: "the number of letters in", ISBLANK: "whether nothing is filled in for" };
  function refWords(p) { if (p.length === 1) return p[0]; var last = p[p.length - 1]; return last + " in each " + p.slice(0, -1).reverse().map(function (x) { return x.replace(/s$/, "").toLowerCase(); }).join(" of each "); }
  function explain(ast) {
    function x(n) {
      switch (n.t) {
        case "num": return fmtNum(n.v); case "str": return '"' + n.v + '"'; case "bool": return n.v ? "true" : "false"; case "paren": return x(n.a); case "ref": return refWords(n.path);
        case "un": return n.op === "NOT" ? "not " + x(n.a) : "minus " + x(n.a);
        case "bin": var W = { "+": "plus", "-": "minus", "*": "times", "/": "divided by", "^": "to the power of", "&": "followed by", "=": "is", "<>": "is not", "<": "is less than", ">": "is more than", "<=": "is at most", ">=": "is at least", AND: "and", OR: "or" };
          return x(n.a) + " " + W[n.op] + " " + x(n.b);
        case "call": var A = n.args;
          if (n.name === "IF") return "if " + x(A[0]) + ", then " + (A[1] ? x(A[1]) : "blank") + ", otherwise " + (A[2] ? x(A[2]) : "blank");
          if (n.name === "ROUND") return x(A[0]) + ", rounded to " + (A[1] ? x(A[1]) : "0") + " decimal" + (A[1] && A[1].v === 1 ? "" : "s");
          if (n.name === "DAYS" || n.name === "HOURS" || n.name === "MINUTES") return "the " + n.name.toLowerCase() + " from " + x(A[1]) + " to " + x(A[0]);
          if (n.name === "COUNTIF") return "how many of " + x(A[0]) + " match " + x(A[1]);
          if (n.name === "CONVERT") return x(A[0]) + " in " + (A[1] ? x(A[1]).replace(/"/g, "") : "");
          if (n.name === "WITHIN") return "whether " + x(A[0]) + " is between " + x(A[1]) + " and " + x(A[2]);
          if (n.name === "FILTER") return x(A[0]) + " where " + x(A[1]);
          if (n.name === "TIER") return "the tier " + x(A[0]) + " is in";
          if (SAY[n.name]) return SAY[n.name] + " " + A.map(x).join(", ").replace(/, ([^,]*)$/, " and $1");
          return n.name.toLowerCase() + " of " + A.map(x).join(", ");
      }
    }
    var s = x(ast); return s.charAt(0).toUpperCase() + s.slice(1) + ".";
  }
  function refs(ast, out) { out = out || []; if (!ast) return out; if (ast.t === "ref") out.push(ast); ["a", "b"].forEach(function (k) { if (ast[k]) refs(ast[k], out); }); (ast.args || []).forEach(function (n) { refs(n, out); }); return out; }
  function toText(n) {
    switch (n.t) {
      case "num": return fmtNum(n.v); case "str": return '"' + n.v.replace(/"/g, '""') + '"'; case "bool": return n.v ? "TRUE" : "FALSE"; case "ref": return "[" + n.path.join(".") + "]";
      case "paren": return "(" + toText(n.a) + ")"; case "un": return (n.op === "NOT" ? "NOT " : n.op) + toText(n.a);
      case "bin": return toText(n.a) + " " + n.op + " " + toText(n.b); case "call": return n.name + "(" + n.args.map(toText).join(", ") + ")"; case "hole": return "?";
    }
    return "";
  }
  return { parse: parse, evaluate: evaluate, explain: explain, refs: refs, toText: toText, FN: FN, REFFN: REFFN, HELP: HELP, GROUPS: GROUPS, FErr: FErr,
    isQ: isQ, isBlank: isBlank, str: str, num: num, toDate: toDate, fmtDate: fmtDate, fmtNum: fmtNum, truthy: truthy, suggest: suggest, lev: lev, flat: flat, crit: crit, PASSY: PASSY };
})();

var WAB=(function(){'use strict';
/* ZXing barcode decoder, @zxing/library 0.21.3, Apache License 2.0 (src/ZXING_LICENSE.txt); unpacked only when the browser has no BarcodeDetector */
var ZX64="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";
/* ===== Runtime core: model walking, data, references, formulas, rules, tiers, checks ===== */
var VERSION = "@@VERSION@@";
var F = WABF, U = WABU;
function esc(s) { return String(s === null || s === undefined ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
function h(tag, a, kids) {
  var e = document.createElement(tag);
  if (a) for (var k in a) { var v = a[k]; if (v === null || v === undefined || v === false) continue;
    if (k === "class") e.className = v; else if (k === "text") e.textContent = v; else if (k === "html") e.innerHTML = v; else if (k === "style" && typeof v === "object") { for (var s in v) e.style.setProperty(s, v[s]); }
    else if (k.slice(0, 2) === "on") e.addEventListener(k.slice(2), v); else if (k in e && typeof v !== "string") e[k] = v; else e.setAttribute(k, v === true ? "" : v); }
  (kids || []).forEach(function (c) { if (c === null || c === undefined || c === false) return; e.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
  return e;
}
function uid() { var c = typeof crypto !== "undefined" && crypto.getRandomValues ? crypto.getRandomValues(new Uint8Array(16)) : null; var s = ""; for (var i = 0; i < 16; i++) { var b = c ? c[i] : Math.floor(Math.random() * 256); if (i === 6) b = b & 15 | 64; if (i === 8) b = b & 63 | 128; s += (b < 16 ? "0" : "") + b.toString(16); if (i === 3 || i === 5 || i === 7 || i === 9) s += "-"; } return s; }
function clone(o) { return o === undefined ? undefined : JSON.parse(JSON.stringify(o)); }
function pad2(n) { return (n < 10 ? "0" : "") + n; }
function isoDate(d) { return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate()); }
function hhmm(d) { return pad2(d.getHours()) + ":" + pad2(d.getMinutes()); }
function isoZ(d) { var o = -d.getTimezoneOffset(), s = o >= 0 ? "+" : "-"; o = Math.abs(o); return isoDate(d) + "T" + hhmm(d) + ":" + pad2(d.getSeconds()) + s + pad2(Math.floor(o / 60)) + ":" + pad2(o % 60); }
function parseD(s) { var m = /^(\d{4})-(\d\d)-(\d\d)/.exec(s || ""); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; }

var CONTAINERS = { page: 1, section: 1, group: 1, repeat: 1 };
var NESTS = { group: 1, repeat: 1 };
var LAYOUT = { heading: 1, instructions: 1, html: 1, image: 1, divider: 1, summary: 1, button: 1, banner: 1 };
function hasData(it) { return !CONTAINERS[it.base] && !LAYOUT[it.base] || NESTS[it.base]; }
function kids(it) { return it.items || []; }

/* name lookup for a container: fields directly inside, seeing through pages and sections */
var SMAP = typeof WeakMap !== "undefined" ? new WeakMap() : null;
function scopeMap(items) {
  if (SMAP && SMAP.has(items)) return SMAP.get(items);
  var m = {}; (function add(list) { list.forEach(function (it) { if (it.base === "page" || it.base === "section") add(kids(it)); else if (it.name && hasData(it)) m[it.name] = it; }); })(items);
  if (SMAP) SMAP.set(items, m); return m;
}
function findIn(map, name) { if (map[name]) return map[name]; var l = String(name).toLowerCase(); for (var k in map) if (k.toLowerCase() === l) return map[k]; return null; }
function allNames(chain) { var out = []; chain.forEach(function (fr) { Object.keys(scopeMap(fr.items)).forEach(function (k) { out.push(k); }); }); return out; }

/* stored value -> value a formula works with */
function fval(it, v) {
  if (v === undefined || v === null || v === "") return null;
  switch (it.base) {
    case "measure": case "ccp": return v && v.value !== null && v.value !== undefined && v.value !== "" ? (v.unit ? { q: +v.value, u: v.unit } : +v.value) : null;
    case "number": case "integer": case "count": case "percent": case "rating": case "slider": case "duration": return typeof v === "number" ? v : F.num(v);
    case "currency": return v && v.amount !== null && v.amount !== undefined && v.amount !== "" ? +v.amount : null;
    case "date": return parseD(v); case "datetime": case "timestamp": case "created": return F.toDate(v); case "time": return F.toDate(v);
    case "daterange": return v && v.start ? parseD(v.start) : null;
    case "list": if (Array.isArray(v)) return v.length ? v.slice() : null; if (v && typeof v === "object") return Object.keys(v).map(function (k) { return v[k]; }); return v;
    case "passfail": case "checkitem": return v && v.result ? v.result : null;
    case "ack": return v && v.agreed ? true : null;
    case "name": return v && (v.first || v.last) ? [v.first, v.last].filter(Boolean).join(" ") : (typeof v === "string" ? v : null);
    case "address": return v && typeof v === "object" ? [v.street, v.city, v.region, v.postal].filter(Boolean).join(", ") || null : v;
    case "photo": case "file": return Array.isArray(v) && v.length ? v.length : null;
    case "signature": case "sketch": case "video": case "audio": case "docscan": return v && v.file ? true : null;
    case "barcode": return v && v.text ? v.text : null;
    case "gps": case "mappin": return v && v.lat !== undefined ? v.lat + "," + v.lng : null;
    case "stopwatch": return v && v.seconds !== undefined ? v.seconds : null;
    case "countdown": return v && v.left !== undefined ? v.left : null;
    case "corrective": return v && v.action ? v.action : null;
    case "formula": var r = it.result || {}; if (r.base === "measure" && v && typeof v === "object") return v.value === null ? null : { q: +v.value, u: v.unit };
      if (r.base === "date") return parseD(v); return v;
    case "lookup": case "hidden": case "autoid": return v;
    default: return typeof v === "object" ? JSON.stringify(v) : v;
  }
}
/* plain words for a stored value, used by summaries, review and {Field} tokens */
var DF = "mmm d, yyyy", TF = "h:nn AM/PM";
function setFmt(st) { st = st || {}; DF = st.dateFmt || "mmm d, yyyy"; TF = st.clock === "24" ? "hh:nn" : "h:nn AM/PM"; }
function show(it, v, lang) {
  if (v === undefined || v === null || v === "") return "";
  var dec = it.props && it.props.decimals;
  function n(x, d) { if (x === null || x === undefined || x === "" || isNaN(x)) return ""; x = +x; return d !== undefined && d !== null ? x.toFixed(d) : String(Math.round(x * 1e6) / 1e6); }
  switch (it.base) {
    case "measure": case "ccp": return v.value === null || v.value === undefined || v.value === "" ? "" : n(v.value, dec) + (v.unit ? " " + U.label(v.unit) : "");
    case "currency": return v.amount === null || v.amount === undefined || v.amount === "" ? "" : (v.currency === "USD" || v.currency === "CAD" || !v.currency ? "$" : v.currency + " ") + (+v.amount).toFixed(2);
    case "percent": return n(v, dec) + "%";
    case "date": var d = parseD(v); return d ? F.fmtDate(d, DF) : "";
    case "datetime": case "timestamp": case "created": var dt = F.toDate(v); return dt ? F.fmtDate(dt, it.props && it.props.part === "time" ? TF : DF + " " + TF) : "";
    case "time": return it.props && it.props.clock === "24" || TF === "hh:nn" ? v : F.fmtDate(F.toDate(v), TF);
    case "daterange": return [v.start, v.end].map(function (x) { var q = parseD(x); return q ? F.fmtDate(q, "mmm d") : "?"; }).join(" to ");
    case "duration": case "stopwatch": var s = it.base === "stopwatch" ? v.seconds : v; return fmtDur(s, it.props && it.props.fmt === "hms");
    case "countdown": return v.finishedAt ? "Finished" : fmtDur(v.left, true) + " left";
    case "list": var o = optMap(it, lang); if (Array.isArray(v)) return v.map(function (x) { return o[x] || x; }).join(", ");
      if (typeof v === "object") return Object.keys(v).map(function (k) { return k + ": " + (o[v[k]] || v[k]); }).join("; "); return o[v] || v;
    case "passfail": case "checkitem": return ({ pass: "Pass", fail: "Fail", na: "N/A", done: "Done" })[v.result] || v.result || "";
    case "ack": return v.agreed ? "Agreed" : "";
    case "photo": case "file": return v.length ? v.length + (it.base === "photo" ? " photo" : " file") + (v.length > 1 ? "s" : "") : "";
    case "signature": return v.file ? "Signed" + (v.name ? " by " + v.name : "") : "";
    case "sketch": case "video": case "audio": case "docscan": return v.file ? "Captured" : "";
    case "barcode": return v.text || "";
    case "gps": case "mappin": return v.lat !== undefined ? (+v.lat).toFixed(5) + ", " + (+v.lng).toFixed(5) : "";
    case "corrective": return v.action ? v.action + (v.owner ? " (" + v.owner + ")" : "") : "";
    case "name": return fval(it, v) || "";
    case "address": return fval(it, v) || "";
    case "formula": var r = it.result || {}; if (r.base === "measure") return v && v.value !== null && v.value !== undefined ? n(v.value, r.decimals) + " " + U.label(v.unit) : "";
      if (r.base === "percent") return n(v * 100, r.decimals === undefined ? 1 : r.decimals) + "%"; if (r.base === "date") { var fd = parseD(v); return fd ? F.fmtDate(fd, DF) : ""; }
      if (r.base === "bool") return v ? "Yes" : "No"; if (typeof v === "number") return n(v, r.decimals); return String(v);
    case "group": case "repeat": return "";
    default: return typeof v === "object" ? JSON.stringify(v) : String(v);
  }
}
function fmtDur(s, withS) { if (s === null || s === undefined || isNaN(s)) return ""; s = Math.max(0, Math.round(s)); var hh = Math.floor(s / 3600), mm = Math.floor(s % 3600 / 60), ss = s % 60; return (hh ? hh + ":" + pad2(mm) : mm) + (withS || !hh ? ":" + pad2(ss) : ""); }
function optMap(it, lang) { var m = {}, tr = it.tr && lang && it.tr[lang] && it.tr[lang].opt || {}; (it.options || []).forEach(function (o) { m[o.value] = tr[o.value] || o.label; }); return m; }
function blankStored(it, v) {
  if (v === undefined || v === null || v === "") return true;
  if (Array.isArray(v)) return !v.length;
  if (typeof v === "object") {
    switch (it.base) {
      case "measure": case "ccp": return v.value === null || v.value === undefined || v.value === "";
      case "currency": return v.amount === null || v.amount === undefined || v.amount === "";
      case "passfail": case "checkitem": return !v.result; case "ack": return !v.agreed;
      case "name": return !v.first && !v.last; case "daterange": return !v.start || !v.end;
      case "signature": case "sketch": case "video": case "audio": case "docscan": return !v.file;
      case "barcode": return !v.text; case "gps": case "mappin": return v.lat === undefined || v.lat === null || v.lat === "";
      case "corrective": return !v.action; case "stopwatch": return !v.seconds && !v.startedAt; case "countdown": return !v.startedAt && !v.finishedAt && v.left === undefined;
      case "list": return !Object.keys(v).length;
      case "address": return !v.street && !v.city;
    }
    return !Object.keys(v).some(function (k) { return v[k] !== null && v[k] !== "" && v[k] !== undefined; });
  }
  return false;
}

/* ---------- references inside formulas and rules ---------- */
function resolve(segs, chain, leaf) {
  segs = segs.slice(); var fi = chain.length - 1, s0 = String(segs[0] || "").toLowerCase();
  if (s0 === "this") segs.shift();
  else if (s0 === "parent") { segs.shift(); fi = Math.max(0, chain.length - 2); }
  else if (s0 === "form") { segs.shift(); fi = 0; }
  else if (s0 === "previous") { segs.shift(); var top = chain[chain.length - 1]; if (!top.rows || !top.index) return leaf.blank; return walkV(top.rows[top.index - 1], top.items, segs, leaf); }
  else { for (fi = chain.length - 1; fi >= 0; fi--) if (findIn(scopeMap(chain[fi].items), segs[0])) break;
    if (fi < 0) throw new F.FErr(segs.join(".") + " isn't a field." + F.suggest(segs[0], allNames(chain)).replace("Did you mean ", "Did you mean ")); }
  return walkV(chain[fi].data, chain[fi].items, segs, leaf);
}
function walkV(data, items, segs, leaf) {
  if (!segs.length) return data;
  var it = findIn(scopeMap(items), segs[0]);
  if (!it) throw new F.FErr(segs[0] + " isn't a field here." + F.suggest(segs[0], Object.keys(scopeMap(items))));
  var v = data ? data[it.name] : undefined, rest = segs.slice(1);
  if (it.base === "group") return rest.length ? walkV(v || {}, kids(it), rest, leaf) : v;
  if (it.base === "repeat") { var rows = Array.isArray(v) ? v : []; if (!rest.length) return leaf.rows ? leaf.rows(it, rows) : rows; return rows.map(function (r) { return walkV(r, kids(it), rest, leaf); }); }
  if (rest.length) throw new F.FErr(it.name + " has no part called " + rest[0] + ".");
  return leaf.fn(it, v);
}
function fctx(I, chain) {
  return {
    ref: function (p) { return resolve(p, chain, { fn: fval, blank: null }); },
    tier: function (p) { return resolve(p, chain, { fn: function (it, v) { var t = tierFor(it, v); return t ? t.label : null; }, blank: null }); },
    score: function (p) { return resolve(p, chain, { fn: function (it, v) { var sc = {}; (it.options || []).forEach(function (o) { sc[o.value] = o.score; }); var vals = Array.isArray(v) ? v : v && typeof v === "object" ? Object.keys(v).map(function (k) { return v[k]; }) : [v];
      var s = 0, any = false; vals.forEach(function (x) { if (sc[x] !== null && sc[x] !== undefined && sc[x] !== "") { s += +sc[x]; any = true; } }); return any ? s : null; }, blank: null }); },
    lookup: function (val, table, col) { var t = I && I.def.lookups && I.def.lookups[F.str(table)]; if (!t || !t.rows) return null; var key = F.str(val).toLowerCase(), c = F.str(col);
      for (var i = 0; i < t.rows.length; i++) { var r = t.rows[i]; if (String(r[t.key || t.columns[0]]).toLowerCase() === key) return r[c] === undefined ? null : r[c]; } return null; }
  };
}
var ASTC = {};
function ast(src) { if (!src) return null; if (ASTC[src] !== undefined) return ASTC[src]; try { ASTC[src] = F.parse(src); } catch (e) { ASTC[src] = { err: e.message }; } return ASTC[src]; }
/* evaluate a formula field and turn the result into its stored shape */
function computeFormula(I, it, chain) {
  var a = ast(it.formula); if (!a) return null; if (a.err) { logErr(I, it, a.err); return null; }
  var r; try { r = F.evaluate(a, fctx(I, chain)); } catch (e) { logErr(I, it, e.message); return null; }
  return toStore(it.result || { base: "number" }, r, I, it);
}
function toStore(rt, r, I, it) {
  if (Array.isArray(r)) { logErr(I, it, (it.label || it.name) + " gives a list of values. Pick how to combine them: Sum, Average, Count, Min or Max."); return null; }
  if (F.isBlank(r)) return null;
  switch (rt.base) {
    case "measure": if (F.isQ(r)) { var c = rt.unit ? U.convert(r.q, r.u, rt.unit) : r.q; if (c === null) { logErr(I, it, "The result is " + U.dimName(r.u) + ", not " + U.dimName(rt.unit) + "."); return null; } return { value: rnd(c, rt.decimals), unit: rt.unit || r.u }; }
      var n = F.num(r); return n === null ? null : { value: rnd(n, rt.decimals), unit: rt.unit || "" };
    case "date": var d = F.toDate(r); return d ? isoDate(d) : null;
    case "text": return F.str(r);
    case "bool": return F.truthy(r);
    default: var x = F.isQ(r) ? r.q : F.num(r); if (x === null) return typeof r === "string" ? r : null; return rnd(x, rt.decimals);
  }
}
function rnd(x, d) { if (d === undefined || d === null || d === "") return Math.round(x * 1e9) / 1e9; var k = Math.pow(10, d); return Math.round(x * k) / k; }
function logErr(I, it, msg) { if (!I) return; I.ferr = I.ferr || {}; I.ferr[it.id] = msg; }

/* ---------- tiers ---------- */
function numIn(it, v) {
  if (v === null || v === undefined || v === "") return null;
  if (it.base === "measure" || it.base === "ccp") { if (!v || v.value === null || v.value === undefined || v.value === "") return null; return v.unit && it.unit && v.unit !== it.unit ? U.convert(+v.value, v.unit, it.unit) : +v.value; }
  if (it.base === "currency") return v.amount === "" || v.amount === null ? null : +v.amount;
  if (it.base === "formula") { if (v && typeof v === "object") return v.value === null ? null : +v.value; if (it.result && it.result.base === "percent") return +v * 100; return typeof v === "number" ? v : null; }
  var n = F.num(v); return n;
}
function tierFor(it, v) {
  var T = it.tiers;
  if (it.base === "ccp") { var p = it.props || {}; T = [];
    if (p.low !== null && p.low !== undefined && p.low !== "") { T.push({ label: "Below limit", max: +p.low, look: "alert", action: "ca" }); }
    if (p.high !== null && p.high !== undefined && p.high !== "") { T.push({ label: "Above limit", min: +p.high, look: "alert", action: "ca" }); }
    T.push({ label: "Within limit", min: p.low === "" || p.low === null || p.low === undefined ? null : +p.low, max: p.high === "" || p.high === null || p.high === undefined ? null : +p.high, look: "ok", action: "none" }); }
  if (!T || !T.length) return null;
  var x = numIn(it, v); if (x === null || isNaN(x)) return null;
  var hit = T.filter(function (t) { var lo = t.min === null || t.min === undefined || t.min === "" ? -Infinity : +t.min, hi = t.max === null || t.max === undefined || t.max === "" ? Infinity : +t.max; return x >= lo && x <= hi; });
  if (!hit.length) return null; var ok = hit.filter(function (t) { return t.look === "ok"; }); return ok.length && hit.length > 1 ? ok[0] : hit[0];
}
function tierWords(t, unit) {
  var u = unit ? " " + U.label(unit) : "", lo = t.min !== null && t.min !== undefined && t.min !== "", hi = t.max !== null && t.max !== undefined && t.max !== "";
  return lo && hi ? t.min + " to " + t.max + u : lo ? "above " + t.min + u : hi ? "below " + t.max + u : "any value";
}
var TIER_ICON = { ok: "\u2714", warn: "!", alert: "\u26d4", info: "i", bold: "\u2022", flash: "\u26a0" };

/* ---------- rules as sentences ---------- */
function ruleTrue(I, rule, chain, dflt) {
  if (!rule) return dflt;
  if (rule.formula) { var a = ast(rule.formula); if (!a || a.err) return dflt; try { return F.truthy(F.evaluate(a, fctx(I, chain))); } catch (e) { return dflt; } }
  var cs = (rule.conds || []).filter(function (c) { return c.field; }); if (!cs.length) return dflt;
  var res = cs.map(function (c) { return condTrue(I, c, chain); });
  return rule.any ? res.some(Boolean) : res.every(Boolean);
}
function condTrue(I, c, chain) {
  var v; try { v = resolve(String(c.field).split("."), chain, { fn: function (it, x) { return c.op === "tier" ? (tierFor(it, x) || {}).label || null : fval(it, x); }, blank: null }); } catch (e) { return false; }
  var vals = F.flat([v]), w = c.value, any = function (f) { return vals.some(f); };
  switch (c.op) {
    case "blank": return F.isBlank(v); case "notblank": return !F.isBlank(v);
    case "is": case "tier": return any(function (x) { return F.str(x).toLowerCase() === F.str(w).toLowerCase() || (typeof x === "boolean" && String(x) === String(w)); });
    case "isnot": return !any(function (x) { return F.str(x).toLowerCase() === F.str(w).toLowerCase(); });
    case "anyof": var L = Array.isArray(w) ? w : String(w || "").split(","); return any(function (x) { return L.some(function (y) { return F.str(x).toLowerCase() === String(y).trim().toLowerCase(); }); });
    case "contains": return any(function (x) { return F.str(x).toLowerCase().indexOf(String(w || "").toLowerCase()) >= 0; });
    case "gt": case "lt": case "gte": case "lte": case "between":
      return any(function (x) { var n = F.isQ(x) ? x.q : x instanceof Date ? x.getTime() : F.num(x), m = F.num(w), m2 = F.num(c.value2); if (x instanceof Date) { var dw = parseD(w); m = dw ? dw.getTime() : m; }
        if (n === null || m === null) return false; return c.op === "gt" ? n > m : c.op === "lt" ? n < m : c.op === "gte" ? n >= m : c.op === "lte" ? n <= m : n >= m && n <= m2; });
  }
  return false;
}
var OPS = [["is", "is"], ["isnot", "is not"], ["anyof", "is any of"], ["gt", "is more than"], ["lt", "is less than"], ["gte", "is at least"], ["lte", "is at most"], ["between", "is between"], ["contains", "contains"], ["blank", "is blank"], ["notblank", "is filled in"], ["tier", "is in tier"]];
function ruleWords(rule) {
  if (!rule) return ""; if (rule.formula) return "when " + rule.formula + " is true";
  var cs = (rule.conds || []).filter(function (c) { return c.field; }); if (!cs.length) return "";
  var O = {}; OPS.forEach(function (o) { O[o[0]] = o[1]; });
  return "when " + cs.map(function (c) { return c.field + " " + O[c.op] + (c.op === "blank" || c.op === "notblank" ? "" : " " + (c.op === "between" ? c.value + " and " + c.value2 : Array.isArray(c.value) ? c.value.join(", ") : c.value)); }).join(rule.any ? " or " : " and ");
}

/* ---------- walking the whole form with its data ---------- */
function visit(def, data, cb) {
  var root = [{ items: def.pages, data: data }];
  (function go(items, chain, path, ipath, hidden) {
    items.forEach(function (it) {
      var key = ipath + "/" + it.id;
      if (it.base === "page" || it.base === "section") { var r = cb(it, chain, path, key, hidden); go(kids(it), chain, path, key, hidden || r === false); return; }
      if (it.base === "group") { var fr = chain[chain.length - 1].data; if (!fr[it.name] || typeof fr[it.name] !== "object") fr[it.name] = {}; var r2 = cb(it, chain, path, key, hidden);
        go(kids(it), chain.concat([{ items: kids(it), data: fr[it.name], item: it }]), path.concat(it.name), key, hidden || r2 === false); return; }
      if (it.base === "repeat") { var d = chain[chain.length - 1].data; if (!Array.isArray(d[it.name])) d[it.name] = []; var rows = d[it.name], r3 = cb(it, chain, path, key, hidden);
        rows.forEach(function (row, i) { go(kids(it), chain.concat([{ items: kids(it), data: row, item: it, rows: rows, index: i }]), path.concat(it.name, i), key + "#" + i, hidden || r3 === false); }); return; }
      cb(it, chain, path, key, hidden);
    });
  })(def.pages, root, [], "", false);
}
function recalc(I) {
  I.ferr = {};
  for (var pass = 0; pass < 4; pass++) {
    var changed = false;
    visit(I.def, I.data, function (it, chain, path) {
      var d = chain[chain.length - 1].data, v;
      if (it.base === "formula") { v = computeFormula(I, it, chain); if (JSON.stringify(v) !== JSON.stringify(d[it.name] === undefined ? null : d[it.name])) { d[it.name] = v; changed = true; } }
      else if (it.base === "lookup" && it.props && it.props.source) { var src; try { src = resolve(String(it.props.source).split("."), chain, { fn: fval, blank: null }); } catch (e) { src = null; }
        v = fctx(I, chain).lookup(src, it.props.table, it.props.column); if (v !== (d[it.name] === undefined ? null : d[it.name])) { d[it.name] = v; changed = true; } }
      else if (it.base === "ccp") { var x = d[it.name]; if (x && x.value !== null && x.value !== undefined && x.value !== "") { var t = tierFor(it, x), inl = !!(t && t.look === "ok"); if (x.inLimit !== inl) { x.inLimit = inl; changed = true; } } }
    });
    if (!changed) break;
  }
  var st = {};
  visit(I.def, I.data, function (it, chain, path, key, hiddenUp) {
    var vis = !hiddenUp && ruleTrue(I, it.showWhen, chain, true);
    var d = chain[chain.length - 1].data, v = it.name ? d[it.name] : undefined;
    st[key] = { vis: vis, req: !!it.required || ruleTrue(I, it.requiredWhen, chain, false), ro: !!it.readOnly || ruleTrue(I, it.readOnlyWhen, chain, false), tier: hasData(it) ? tierFor(it, v) : null, chain: chain, path: path, item: it };
    return vis;
  });
  I.st = st;
  return st;
}
/* problems that stop or warn before sending */
var REX = { email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, url: /^(https?:\/\/)?[^\s.]+\.[^\s]{2,}$/i };
function patRx(p) { return new RegExp("^" + String(p).split("").map(function (c) { return c === "#" ? "\\d" : c === "A" ? "[A-Za-z]" : c === "*" ? "[A-Za-z0-9]" : c.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }).join("") + "$"); }
function patWords(p) { var out = [], i = 0, s = String(p); while (i < s.length) { var c = s[i], j = i; while (j < s.length && s[j] === c) j++; var n = j - i;
    out.push(c === "#" ? n + " digit" + (n > 1 ? "s" : "") : c === "A" ? n + " letter" + (n > 1 ? "s" : "") : c === "*" ? n + " letter" + (n > 1 ? "s or digits" : " or digit") : '"' + s.slice(i, j) + '"'); i = j; } return out.join(", then "); }
function checkField(I, it, v, key, x) {
  var p = it.props || {}, out = [];
  if (blankStored(it, v)) return out;
  var mk = maskOf(it); if (mk && typeof v === "string") { if (!mk.ok(v, p.maskPat)) out.push(["format", mk.bad]); return out; }
  switch (it.base) {
    case "email": if (!REX.email.test(v)) out.push(["format", "This doesn't look like an email address."]); break;
    case "url": if (!REX.url.test(v)) out.push(["format", "This doesn't look like a web address."]); break;
    case "phone": if (String(v).replace(/\D/g, "").length < 7) out.push(["format", "This phone number looks too short."]); break;
    case "code": if (p.pattern && !patRx(p.pattern).test(v)) out.push(["format", "Should be " + patWords(p.pattern) + "."]); break;
    case "initials": if (!/^[A-Za-z]{2,4}$/.test(v)) out.push(["format", "Use 2 to 4 letters."]); break;
    case "text": case "textarea": if (p.maxLength && String(v).length > p.maxLength) out.push(["format", "Keep it to " + p.maxLength + " characters."]); break;
    case "number": case "integer": case "percent": case "count": case "slider": case "currency": case "measure":
      var n = numIn(it, v); if (n !== null) { if (p.min !== undefined && p.min !== null && p.min !== "" && n < +p.min) out.push(["range", "The lowest allowed is " + p.min + "."]); if (p.max !== undefined && p.max !== null && p.max !== "" && n > +p.max) out.push(["range", "The highest allowed is " + p.max + "."]); } break;
    case "date": var d = parseD(v), today = new Date(); today.setHours(0, 0, 0, 0);
      if (d) { var why = dateBlocked(it, d, I); if (why) out.push(["range", why]); }
      if (d && p.after) { try { var other = resolve(String(p.after).split("."), I.st[key].chain, { fn: fval, blank: null }); if (other && d < other) out.push(["range", "Should be on or after " + p.after + "."]); } catch (e) { } } break;
    case "list": var cnt = Array.isArray(v) ? v.length : 0; if (it.mode === "multi") { if (p.minPick && cnt < p.minPick) out.push(["format", "Pick at least " + p.minPick + "."]); if (p.maxPick && cnt > p.maxPick) out.push(["format", "Pick no more than " + p.maxPick + "."]); } break;
  }
  return out;
}
function dateBlocked(it, d, I) {
  var p = it.props || {}, today = new Date(); today.setHours(0, 0, 0, 0);
  if (p.allow === "past" && d > today) return "A future date isn't allowed.";
  if (p.allow === "future" && d < today) return "A past date isn't allowed.";
  if (p.maxBack && (today - d) / 864e5 > +p.maxBack) return "No more than " + p.maxBack + " days back.";
  if (p.noWeekdays && p.noWeekdays.indexOf(d.getDay()) >= 0) return ["Sundays", "Mondays", "Tuesdays", "Wednesdays", "Thursdays", "Fridays", "Saturdays"][d.getDay()] + " aren't allowed.";
  var iso = isoDate(d);
  if (p.noDates && String(p.noDates).split(/[\s,]+/).indexOf(iso) >= 0) return "That date isn't allowed.";
  if (p.holidays && holidayName(d, p.holidays)) return holidayName(d, p.holidays) + " isn't allowed.";
  if (p.shutdowns) { var bad = String(p.shutdowns).split(/[\n;]+/).some(function (r) { var m = /(\d{4}-\d\d-\d\d)\s*(?:to|-)\s*(\d{4}-\d\d-\d\d)/.exec(r); return m && iso >= m[1] && iso <= m[2]; }); if (bad) return "That date falls in a shutdown period."; }
  return "";
}
function nthDow(y, m, dow, n) { var d = new Date(y, m, 1), c = 0; while (d.getMonth() === m) { if (d.getDay() === dow && ++c === n) return d.getDate(); d.setDate(d.getDate() + 1); } return 0; }
function lastDow(y, m, dow) { var d = new Date(y, m + 1, 0); while (d.getDay() !== dow) d.setDate(d.getDate() - 1); return d.getDate(); }
function observed(y, m, day) { var d = new Date(y, m, day); if (d.getDay() === 6) d.setDate(d.getDate() - 1); else if (d.getDay() === 0) d.setDate(d.getDate() + 1); return d; }
function holidayName(d, which) {
  var y = d.getFullYear(), m = d.getMonth(), dd = d.getDate(), L = [];
  function at(mo, day, n) { L.push([mo, day, n]); } function obs(mo, day, n) { var o = observed(y, mo, day); if (o.getFullYear() === y) L.push([o.getMonth(), o.getDate(), n]); }
  if (which === "us" || which === "both") { obs(0, 1, "New Year's Day"); at(0, nthDow(y, 0, 1, 3), "Martin Luther King Jr. Day"); at(1, nthDow(y, 1, 1, 3), "Presidents' Day"); at(4, lastDow(y, 4, 1), "Memorial Day"); obs(5, 19, "Juneteenth"); obs(6, 4, "Independence Day");
    at(8, nthDow(y, 8, 1, 1), "Labor Day"); obs(10, 11, "Veterans Day"); at(10, nthDow(y, 10, 4, 4), "Thanksgiving"); obs(11, 25, "Christmas Day"); }
  if (which === "ca" || which === "both") { obs(0, 1, "New Year's Day"); var e = easter(y); e.setDate(e.getDate() - 2); at(e.getMonth(), e.getDate(), "Good Friday"); var v = new Date(y, 4, 24); while (v.getDay() !== 1) v.setDate(v.getDate() - 1); at(4, v.getDate(), "Victoria Day");
    obs(6, 1, "Canada Day"); at(8, nthDow(y, 8, 1, 1), "Labour Day"); obs(8, 30, "Truth and Reconciliation Day"); at(9, nthDow(y, 9, 1, 2), "Thanksgiving"); obs(10, 11, "Remembrance Day"); obs(11, 25, "Christmas Day"); obs(11, 26, "Boxing Day"); }
  for (var i = 0; i < L.length; i++) if (L[i][0] === m && L[i][1] === dd) return L[i][2]; return "";
}
function easter(y) { var a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), hh = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - hh - k) % 7, m = Math.floor((a + 11 * hh + 22 * l) / 451), mo = Math.floor((hh + l - 7 * m + 114) / 31), da = (hh + l - 7 * m + 114) % 31 + 1; return new Date(y, mo - 1, da); }
function problems(I) {
  recalc(I); var out = [], X = I.data._x || {};
  Object.keys(I.st).forEach(function (key) {
    var s = I.st[key], it = s.item; if (!s.vis || !hasData(it) || NESTS[it.base]) return;
    var d = s.chain[s.chain.length - 1].data, v = d[it.name], lab = label(I, it) || it.name, pk = s.path.concat(it.name).join(".");
    if (s.req && blankStored(it, v)) out.push({ key: key, item: it, kind: "missing", msg: lab + " is required." });
    checkField(I, it, v, key).forEach(function (p) { out.push({ key: key, item: it, kind: p[0], msg: lab + ": " + p[1] }); });
    var x = X[pk] || {}, need = followNeeds(it, v, s.tier);
    if (need.note && !x.note) out.push({ key: key, item: it, kind: "missing", msg: lab + " needs a note." });
    if (need.photo && !(x.photo && x.photo.length)) out.push({ key: key, item: it, kind: "missing", msg: lab + " needs a photo." });
    if (need.ca && !x.ca) out.push({ key: key, item: it, kind: "missing", msg: lab + " needs a corrective action." });
    if (need.block) out.push({ key: key, item: it, kind: "block", msg: lab + " is " + (s.tier ? s.tier.label : "out of range") + ", so this can't be sent." });
    if (s.tier && s.tier.look !== "ok" && !need.block) out.push({ key: key, item: it, kind: "range", msg: lab + " is " + s.tier.label + " (" + show(it, v, I.lang) + ")." });
  });
  return out;
}
/* what a tier or a picked option asks for */
function followNeeds(it, v, tier) {
  var n = {}; function act(a) { if (!a || a === "none") return; if (a === "note") n.note = 1; else if (a === "photo") n.photo = 1; else if (a === "ca") n.ca = 1; else if (a === "block") n.block = 1; else if (a === "notify" || a === "webhook") n.alert = a; }
  if (tier) { act(tier.action); (tier.also || []).forEach(act); }
  if (it.base === "list" && it.options) { var vals = Array.isArray(v) ? v : v && typeof v === "object" ? Object.keys(v).map(function (k) { return v[k]; }) : [v]; it.options.forEach(function (o) { if (o.action && vals.indexOf(o.value) >= 0) act(o.action); }); }
  return n;
}
function label(I, it) { var l = I && I.lang, t = it.tr && l && it.tr[l]; return t && t.label || it.label || ""; }
function helpText(I, it) { var l = I && I.lang, t = it.tr && l && it.tr[l]; return t && t.help || it.help || ""; }
/* {Field} tokens in text and HTML blocks */
function fillTokens(I, text, chain, asHtml) {
  return String(text || "").replace(/\{([^{}]+)\}/g, function (m, name) {
    try { var s = resolve(name.trim().split("."), chain, { fn: function (it, v) { return show(it, v, I.lang); }, blank: "" }); s = Array.isArray(s) ? F.flat(s).filter(Boolean).join(", ") : s; return asHtml ? esc(s === undefined || s === null ? "" : s) : s === undefined || s === null ? "" : s; }
    catch (e) { return m; }
  });
}
function sanitize(html, allowScripts) {
  var t = document.createElement("template"); t.innerHTML = String(html || "");
  if (!allowScripts) {
    Array.prototype.forEach.call(t.content.querySelectorAll("script,iframe,frame,frameset,object,embed,applet,link,meta,base,form,style,portal"), function (e) { e.remove(); });
    Array.prototype.forEach.call(t.content.querySelectorAll("*"), function (e) {
      Array.prototype.slice.call(e.attributes).forEach(function (a) { var n = a.name.toLowerCase(), v = a.value.replace(/\s/g, "").toLowerCase();
        if (n.slice(0, 2) === "on" || n === "srcdoc" || n === "formaction" || (n === "style" && /expression\(|javascript:|url\(\s*["']?\s*(?!data:image\/|https?:)/i.test(a.value)) || ((n === "href" || n === "src" || n === "xlink:href" || n === "action" || n === "formaction") && (v.indexOf("javascript:") === 0 || v.indexOf("vbscript:") === 0 || (v.indexOf("data:") === 0 && v.indexOf("data:image/") !== 0 && v.indexOf("data:video/") !== 0)))) e.removeAttribute(a.name); });
      if (e.tagName === "A") { e.setAttribute("target", "_blank"); e.setAttribute("rel", "noopener noreferrer"); }
    });
  }
  return t.innerHTML;
}
/* option icons: an emoji, "ic:name" for a line icon whose drawing is kept in def.icons, or an image address */
var SVG_OPEN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
function iconSvg(def, v) { var mk = v && String(v).slice(0, 3) === "ic:" && def && def.icons ? def.icons[String(v).slice(3)] : null; return mk ? sanitize(SVG_OPEN + mk + "</svg>") : ""; }
function iconNode(def, v, cls) {
  if (!v) return null; v = String(v);
  if (/^(data:|https?:)/.test(v)) return h("img", { src: v, alt: "", class: cls || null });
  if (v.slice(0, 3) === "ic:") { var sv = iconSvg(def, v); return sv ? h("span", { class: "wab-em wab-ic" + (cls ? " " + cls : ""), html: sv }) : null; }
  return h("span", { class: "wab-em" + (cls ? " " + cls : ""), text: v });
}
function iconText(v) { return v && !/^(ic:|data:|https?:)/.test(String(v)) ? String(v) : ""; }
function getAt(o, p) { for (var i = 0; i < p.length; i++) { if (o === null || o === undefined) return undefined; o = o[p[i]]; } return o; }
function setAt(o, p, v) { for (var i = 0; i < p.length - 1; i++) { if (o[p[i]] === null || typeof o[p[i]] !== "object") o[p[i]] = typeof p[i + 1] === "number" ? [] : {}; o = o[p[i]]; } o[p[p.length - 1]] = v; }
/* ---------- languages: code, English name, own name, right-to-left ---------- */
var LANG_LIST = [["en", "English", "English"], ["es", "Spanish", "Espa\u00f1ol"], ["fr", "French", "Fran\u00e7ais"], ["de", "German", "Deutsch"], ["pt", "Portuguese", "Portugu\u00eas"], ["it", "Italian", "Italiano"],
  ["nl", "Dutch", "Nederlands"], ["pl", "Polish", "Polski"], ["ro", "Romanian", "Rom\u00e2n\u0103"], ["cs", "Czech", "\u010ce\u0161tina"], ["sk", "Slovak", "Sloven\u010dina"], ["hu", "Hungarian", "Magyar"],
  ["sv", "Swedish", "Svenska"], ["no", "Norwegian", "Norsk"], ["da", "Danish", "Dansk"], ["fi", "Finnish", "Suomi"], ["is", "Icelandic", "\u00cdslenska"], ["el", "Greek", "\u0395\u03bb\u03bb\u03b7\u03bd\u03b9\u03ba\u03ac"],
  ["tr", "Turkish", "T\u00fcrk\u00e7e"], ["ru", "Russian", "\u0420\u0443\u0441\u0441\u043a\u0438\u0439"], ["uk", "Ukrainian", "\u0423\u043a\u0440\u0430\u0457\u043d\u0441\u044c\u043a\u0430"], ["bg", "Bulgarian", "\u0411\u044a\u043b\u0433\u0430\u0440\u0441\u043a\u0438"], ["sr", "Serbian", "\u0421\u0440\u043f\u0441\u043a\u0438"], ["hr", "Croatian", "Hrvatski"],
  ["bs", "Bosnian", "Bosanski"], ["sl", "Slovenian", "Sloven\u0161\u010dina"], ["mk", "Macedonian", "\u041c\u0430\u043a\u0435\u0434\u043e\u043d\u0441\u043a\u0438"], ["sq", "Albanian", "Shqip"], ["lt", "Lithuanian", "Lietuvi\u0173"], ["lv", "Latvian", "Latvie\u0161u"],
  ["et", "Estonian", "Eesti"], ["ga", "Irish", "Gaeilge"], ["cy", "Welsh", "Cymraeg"], ["ca", "Catalan", "Catal\u00e0"], ["eu", "Basque", "Euskara"], ["gl", "Galician", "Galego"],
  ["ar", "Arabic", "\u0627\u0644\u0639\u0631\u0628\u064a\u0629", 1], ["he", "Hebrew", "\u05e2\u05d1\u05e8\u05d9\u05ea", 1], ["fa", "Persian (Farsi)", "\u0641\u0627\u0631\u0633\u06cc", 1], ["ur", "Urdu", "\u0627\u0631\u062f\u0648", 1], ["ps", "Pashto", "\u067e\u069a\u062a\u0648", 1], ["ku", "Kurdish", "Kurd\u00ee"],
  ["hi", "Hindi", "\u0939\u093f\u0928\u094d\u0926\u0940"], ["bn", "Bengali", "\u09ac\u09be\u0982\u09b2\u09be"], ["pa", "Punjabi", "\u0a2a\u0a70\u0a1c\u0a3e\u0a2c\u0a40"], ["gu", "Gujarati", "\u0a97\u0ac1\u0a9c\u0ab0\u0abe\u0aa4\u0ac0"], ["mr", "Marathi", "\u092e\u0930\u093e\u0920\u0940"], ["ta", "Tamil", "\u0ba4\u0bae\u0bbf\u0bb4\u0bcd"],
  ["te", "Telugu", "\u0c24\u0c46\u0c32\u0c41\u0c17\u0c41"], ["kn", "Kannada", "\u0c95\u0ca8\u0ccd\u0ca8\u0ca1"], ["ml", "Malayalam", "\u0d2e\u0d32\u0d2f\u0d3e\u0d33\u0d02"], ["ne", "Nepali", "\u0928\u0947\u092a\u093e\u0932\u0940"], ["si", "Sinhala", "\u0dc3\u0dd2\u0d82\u0dc4\u0dbd"],
  ["zh", "Chinese (Simplified)", "\u7b80\u4f53\u4e2d\u6587"], ["zh-TW", "Chinese (Traditional)", "\u7e41\u9ad4\u4e2d\u6587"], ["ja", "Japanese", "\u65e5\u672c\u8a9e"], ["ko", "Korean", "\ud55c\uad6d\uc5b4"], ["vi", "Vietnamese", "Ti\u1ebfng Vi\u1ec7t"],
  ["th", "Thai", "\u0e44\u0e17\u0e22"], ["lo", "Lao", "\u0ea5\u0eb2\u0ea7"], ["km", "Khmer", "\u1781\u17d2\u1798\u17c2\u179a"], ["my", "Burmese", "\u1019\u103c\u1014\u103a\u1019\u102c"], ["id", "Indonesian", "Bahasa Indonesia"], ["ms", "Malay", "Bahasa Melayu"],
  ["tl", "Tagalog (Filipino)", "Tagalog"], ["hmn", "Hmong", "Hmoob"], ["mn", "Mongolian", "\u041c\u043e\u043d\u0433\u043e\u043b"], ["kk", "Kazakh", "\u049a\u0430\u0437\u0430\u049b"], ["uz", "Uzbek", "O\u02bbzbek"], ["az", "Azerbaijani", "Az\u0259rbaycan"],
  ["ka", "Georgian", "\u10e5\u10d0\u10e0\u10d7\u10e3\u10da\u10d8"], ["hy", "Armenian", "\u0540\u0561\u0575\u0565\u0580\u0565\u0576"], ["sw", "Swahili", "Kiswahili"], ["am", "Amharic", "\u12a0\u121b\u122d\u129b"], ["ti", "Tigrinya", "\u1275\u130d\u122d\u129b"], ["so", "Somali", "Soomaali"],
  ["yo", "Yoruba", "Yor\u00f9b\u00e1"], ["ig", "Igbo", "Igbo"], ["ha", "Hausa", "Hausa"], ["zu", "Zulu", "isiZulu"], ["xh", "Xhosa", "isiXhosa"], ["af", "Afrikaans", "Afrikaans"],
  ["ht", "Haitian Creole", "Krey\u00f2l ayisyen"], ["mt", "Maltese", "Malti"], ["la", "Latin", "Latina"]];
var LANG_BY = {}; LANG_LIST.forEach(function (l) { LANG_BY[l[0]] = l; });
function langName(code, own) { var l = LANG_BY[code] || LANG_BY[String(code || "").slice(0, 2)]; return l ? l[own ? 2 : 1] : String(code || "").toUpperCase(); }
function langRtl(code) { var l = LANG_BY[code]; return !!(l && l[3]); }

/* ===== Number formats: Excel's format codes (Format Cells), many national currencies, and typing masks =====
   xlFormat("#,##0.00;[Red](#,##0.00)", -1234.5) gives { text: "(1,234.50)", color: "#C00000" }. */
var XL = (function () {
  var MON = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var DAY = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var COLORS = { black: "#000000", white: "#FFFFFF", red: "#C00000", green: "#00A040", blue: "#1A56DB", yellow: "#B58100", magenta: "#C026D3", cyan: "#0891B2" };
  var CN = ["#000000", "#FFFFFF", "#FF0000", "#00FF00", "#0000FF", "#FFFF00", "#FF00FF", "#00FFFF", "#800000", "#008000", "#000080", "#808000", "#800080", "#008080", "#C0C0C0", "#808080"];
  var cache = {};
  /* ---- read a code into sections of tokens ---- */
  function splitSecs(code) { var out = [], cur = "", q = false, b = false; for (var i = 0; i < code.length; i++) { var c = code.charAt(i);
    if (c === '"' && !b) q = !q; else if (!q && c === "[") b = true; else if (!q && c === "]") b = false;
    if (c === "\\" && !q && i + 1 < code.length) { cur += c + code.charAt(++i); continue; }
    if (c === ";" && !q && !b) { out.push(cur); cur = ""; } else cur += c; } out.push(cur); return out; }
  function tokens(sec) {
    var T = [], i = 0, s = sec, info = { color: "", cond: null, date: false, fill: false };
    function lit(t) { if (T.length && T[T.length - 1].t === "lit") T[T.length - 1].v += t; else T.push({ t: "lit", v: t }); }
    while (i < s.length) {
      var c = s.charAt(i), lc = c.toLowerCase(), rest = s.slice(i);
      if (c === '"') { var j = s.indexOf('"', i + 1); if (j < 0) j = s.length; lit(s.slice(i + 1, j)); i = j + 1; continue; }
      if (c === "\\") { lit(s.charAt(i + 1)); i += 2; continue; }
      if (c === "_") { lit(" "); i += 2; continue; }
      if (c === "*") { info.fill = true; lit(" "); i += 2; continue; }
      if (c === "[") { var k = s.indexOf("]", i); if (k < 0) k = s.length; var b = s.slice(i + 1, k); i = k + 1;
        if (/^(h+|m+|s+)$/i.test(b)) { T.push({ t: "el", v: b.toLowerCase() }); info.date = true; }
        else if (/^\$/.test(b)) lit(b.slice(1).split("-")[0]);
        else if (COLORS[b.toLowerCase()]) info.color = COLORS[b.toLowerCase()];
        else if (/^color\s*\d+$/i.test(b)) info.color = CN[(+b.replace(/\D/g, "") - 1) % CN.length] || "";
        else { var m = b.match(/^(<=|>=|<>|<|>|=)\s*(-?[\d.]+(?:e[+-]?\d+)?)$/i); if (m) info.cond = [m[1], +m[2]]; }
        continue; }
      if (/^general/i.test(rest)) { T.push({ t: "gen" }); i += 7; continue; }
      if (/^am\/pm/i.test(rest)) { T.push({ t: "ap", v: rest.slice(0, 5) }); info.date = true; i += 5; continue; }
      if (/^a\/p/i.test(rest)) { T.push({ t: "ap", v: rest.slice(0, 3) }); info.date = true; i += 3; continue; }
      if (c === "0" || c === "#" || c === "?") { T.push({ t: "dig", v: c }); i++; continue; }
      if (c === ".") { T.push({ t: "dot" }); i++; continue; }
      if (c === ",") { T.push({ t: "comma" }); i++; continue; }
      if (c === "%") { T.push({ t: "pct" }); i++; continue; }
      if ((c === "E" || c === "e") && (s.charAt(i + 1) === "+" || s.charAt(i + 1) === "-")) { T.push({ t: "exp", v: s.charAt(i + 1) }); i += 2; continue; }
      if (c === "/") { T.push({ t: "slash" }); i++; continue; }
      if (c === "@") { T.push({ t: "at" }); i++; continue; }
      if (/[ymdhs]/.test(lc) || (lc === "e" && /^e+/i.test(rest) && info.date)) { var r = 1; while (s.charAt(i + r).toLowerCase() === lc) r++; T.push({ t: "dt", v: lc.repeat(r) }); info.date = true; i += r; continue; }
      if (/[bg]/.test(lc) && /\d/.test(s.charAt(i + 1))) { i += 2; continue; }
      lit(c); i++;
    }
    info.T = T; return info;
  }
  function parse(code) {
    if (cache[code]) return cache[code];
    var secs = splitSecs(String(code)).map(tokens);
    return (cache[code] = secs);
  }
  /* ---- numbers ---- */
  function fixed(x, d) { if (!isFinite(x)) return String(x); var p = Math.pow(10, d), r = Math.round(x * p * (1 + 2e-15)) / p; var s = r.toFixed(d); if (/e/.test(s)) s = BigNumStr(r, d); return s; }
  function BigNumStr(x, d) { try { return BigInt(Math.round(x)).toString() + (d ? "." + "0".repeat(d) : ""); } catch (e) { return String(x); } }
  function general(v) {
    if (v === 0) return "0"; var a = Math.abs(v);
    if (a >= 1e11 || a < 1e-9) { var e = v.toExponential(5).replace(/\.?0+e/, "e").replace("e", "E"); return e.replace(/E([+-])(\d)$/, "E$10$2"); }
    var s = String(+v.toPrecision(11)); if (s.replace(/[-.]/g, "").length > 11) s = String(+v.toPrecision(10)); return s;
  }
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  function bestFrac(x, maxD) { var best = [0, 1], err = 1; for (var d = 1; d <= maxD; d++) { var n = Math.round(x * d), e = Math.abs(x - n / d); if (e < err - 1e-12) { err = e; best = [n, d]; if (!e) break; } } return best; }
  function fillInt(toks, digits, thou) {
    // toks: dig and lit tokens of the whole-number part, left to right
    var ph = toks.filter(function (t) { return t.t === "dig"; });
    if (!ph.length) return toks.map(function (t) { return t.v; }).join("");
    if (thou) {
      var firstZero = -1; ph.forEach(function (t, i) { if (firstZero < 0 && t.v === "0") firstZero = i; });
      var need = firstZero < 0 ? 0 : ph.length - firstZero, d = digits === "0" ? "" : digits; while (d.length < need) d = "0" + d;
      var g = d.replace(/\B(?=(\d{3})+(?!\d))/g, ","), lead = 0; ph.forEach(function (t, i) { if (t.v === "?" && i < ph.length - d.length) lead++; });
      var pre = "", post = "", seen = 0; toks.forEach(function (t) { if (t.t === "dig") seen++; else if (!seen) pre += t.v; else if (seen === ph.length) post += t.v; });
      return pre + " ".repeat(lead) + g + post;
    }
    var ds = digits === "0" ? [] : digits.split(""), out = [], left = ph[0];
    for (var i = toks.length - 1; i >= 0; i--) { var t = toks[i];
      if (t.t === "lit") { out.unshift(t.v); continue; }
      if (t === left) { out.unshift(ds.length ? ds.join("") : t.v === "0" ? "0" : t.v === "?" ? " " : ""); ds = []; }
      else if (ds.length) out.unshift(ds.pop()); else out.unshift(t.v === "0" ? "0" : t.v === "?" ? " " : ""); }
    return out.join("");
  }
  function fillDec(toks, dec) {
    var ph = toks.filter(function (t) { return t.t === "dig"; }), ch = dec.split(""), shown = ch.slice();
    for (var i = ph.length - 1; i >= 0; i--) { if (ch[i] !== "0" || ph[i].v === "0") break; shown[i] = ph[i].v === "?" ? " " : ""; }
    var k = 0; return toks.map(function (t) { return t.t === "dig" ? shown[k++] : t.v; }).join("");
  }
  function numSec(info, v, signed) {
    var T = info.T.slice(), out = "";
    if (T.some(function (t) { return t.t === "gen"; })) return T.map(function (t) { return t.t === "gen" ? general(signed ? v : Math.abs(v)) : t.t === "lit" ? t.v : t.t === "at" ? "" : t.t === "pct" ? "%" : ""; }).join("");
    var neg = signed && v < 0, x = Math.abs(v);
    T.forEach(function (t) { if (t.t === "pct") x *= 100; });
    // commas: thousands (between digit spots) or scaling (right after the last whole-number digit spot)
    var lastDig = -1, dot = -1, expAt = -1; T.forEach(function (t, i) { if (t.t === "dot" && dot < 0 && expAt < 0) dot = i; if (t.t === "exp" && expAt < 0) expAt = i; });
    var intEnd = dot >= 0 ? dot : expAt >= 0 ? expAt : T.length; for (var i = 0; i < intEnd; i++) if (T[i].t === "dig") lastDig = i;
    var thou = false; T = T.filter(function (t, i) { if (t.t !== "comma") return true;
      var before = T.slice(0, i).some(function (q) { return q.t === "dig"; }), afterInInt = T.slice(i + 1, intEnd).some(function (q) { return q.t === "dig"; });
      if (before && afterInInt && i < intEnd) { thou = true; return false; }
      var digAfter = T.slice(i + 1, expAt >= 0 ? expAt : T.length).some(function (q) { return q.t === "dig"; });
      if (before && !digAfter) { x /= 1000; return false; }
      return true; }).map(function (t) { return t.t === "comma" ? { t: "lit", v: "," } : t.t === "pct" ? { t: "lit", v: "%" } : t.t === "at" ? { t: "lit", v: "" } : t; });
    var hasDig = T.some(function (t) { return t.t === "dig"; });
    if (!hasDig) return (neg ? "-" : "") + T.map(function (t) { return t.t === "dot" ? "." : t.t === "slash" ? "/" : t.v || ""; }).join("");
    var ex = -1, sl = -1; T.forEach(function (t, i) { if (t.t === "exp" && ex < 0) ex = i; if (t.t === "slash" && sl < 0) sl = i; });
    if (ex >= 0) {
      var man = T.slice(0, ex), et = T.slice(ex + 1), md = man.findIndex(function (t) { return t.t === "dot"; }), mi = md >= 0 ? man.slice(0, md) : man, mdec = md >= 0 ? man.slice(md + 1) : [];
      var ip = mi.filter(function (t) { return t.t === "dig"; }).length || 1, dp = mdec.filter(function (t) { return t.t === "dig"; }).length, e = x ? Math.floor(Math.log10(x)) : 0;
      if (ip > 1 && mi.some(function (t) { return t.v === "#"; })) e = Math.floor(e / ip) * ip; else e = e - (ip - 1);
      var mv = x / Math.pow(10, e), ms = fixed(mv, dp); if (+ms >= Math.pow(10, ip) && !(ip > 1 && mi.some(function (t) { return t.v === "#"; }))) { e += 1; ms = fixed(x / Math.pow(10, e), dp); }
      var mp = ms.split("."), es = String(Math.abs(e)), ed = et.filter(function (t) { return t.t === "dig"; }).length;
      while (es.length < ed) es = "0" + es;
      out = fillInt(mi, mp[0], false) + (md >= 0 ? "." + fillDec(mdec, mp[1] || "") : "") + "E" + (e < 0 ? "-" : T[ex].v === "+" ? "+" : "") + es + et.filter(function (t) { return t.t === "lit"; }).map(function (t) { return t.v; }).join("");
      return (neg ? "-" : "") + out;
    }
    if (sl >= 0 && T.slice(0, sl).some(function (t) { return t.t === "dig"; })) {
      // fraction: [whole] numerator/denominator
      var dTok = T.slice(sl + 1), denLit = ""; var dd = dTok.filter(function (t) { return t.t === "dig"; }).length, fixedDen = 0;
      if (!dd) { var mm = (dTok[0] && dTok[0].t === "lit" ? dTok[0].v : "").match(/^\d+/); if (mm) { fixedDen = +mm[0]; denLit = dTok[0].v.slice(mm[0].length); dTok = dTok.slice(1); } }
      var pre = T.slice(0, sl), nEnd = pre.length, nStart = nEnd; while (nStart > 0 && pre[nStart - 1].t === "dig") nStart--;
      var numT = pre.slice(nStart), wholeT = pre.slice(0, nStart), wholeHas = wholeT.some(function (t) { return t.t === "dig"; });
      var w = wholeHas ? Math.floor(x + 1e-12) : 0, f = x - w, n, den;
      if (fixedDen) { den = fixedDen; n = Math.round(f * den); } else { var bf = bestFrac(f, Math.pow(10, Math.min(dd, 4)) - 1); n = bf[0]; den = bf[1]; }
      if (n === den && wholeHas) { w += 1; n = 0; }
      if (!wholeHas) { n = Math.round(x * den); }
      var numW = numT.length, denW = fixedDen ? String(fixedDen).length : dd;
      var fr = n === 0 && wholeHas ? " ".repeat(numW + 1 + denW) : (String(n).length < numW ? " ".repeat(numW - String(n).length) : "") + n + "/" + (fixedDen ? fixedDen : (String(den) + (String(den).length < denW ? " ".repeat(denW - String(den).length) : "")));
      var wt = wholeHas ? (w === 0 && n !== 0 && !wholeT.some(function (t) { return t.v === "0"; }) ? fillInt(wholeT, "", false).replace(/\S/g, function (c) { return c; }) : fillInt(wholeT, String(w), false)) : "";
      if (wholeHas && w === 0 && n !== 0) wt = wholeT.filter(function (t) { return t.t === "lit"; }).map(function (t) { return t.v; }).join("").replace(/^ +/, "");
      if (wholeHas && n === 0 && w === 0) wt = fillInt(wholeT, "0", false).replace(/^$/, "0");
      return (neg ? "-" : "") + (wt + fr + denLit + dTok.map(function (t) { return t.t === "lit" ? t.v : ""; }).join("")).replace(/^\s+$/, "0");
    }
    var it = dot >= 0 ? T.slice(0, T.findIndex(function (t) { return t.t === "dot"; })) : T, dt = dot >= 0 ? T.slice(T.findIndex(function (t) { return t.t === "dot"; }) + 1) : [];
    var dp2 = dt.filter(function (t) { return t.t === "dig"; }).length, s = fixed(x, dp2).split(".");
    if (neg && +s.join("") === 0) neg = false;
    var whole = fillInt(it, s[0], thou), dec = dot >= 0 ? "." + fillDec(dt, s[1] || "") : "";
    return (neg ? "-" : "") + whole + dec;
  }
  /* ---- dates and times (value is a Date, or Excel's day number) ---- */
  function serialOf(d) { return (Date.UTC(d.getFullYear(), d.getMonth(), d.getDate(), d.getHours(), d.getMinutes(), d.getSeconds(), d.getMilliseconds()) - Date.UTC(1899, 11, 30)) / 864e5; }
  function dateOf(n) { var ms = Math.round(n * 864e5) + Date.UTC(1899, 11, 30), u = new Date(ms); return new Date(u.getUTCFullYear(), u.getUTCMonth(), u.getUTCDate(), u.getUTCHours(), u.getUTCMinutes(), u.getUTCSeconds(), u.getUTCMilliseconds()); }
  function p2(n) { return (n < 10 ? "0" : "") + n; }
  function dateSec(info, v) {
    var serial = Object.prototype.toString.call(v) === "[object Date]" ? serialOf(v) : +v, neg = serial < 0; if (neg) serial = -serial;
    var T = info.T, hasAP = T.some(function (t) { return t.t === "ap"; }), fsDig = 0;
    T.forEach(function (t, i) { if (t.t === "dot" && T[i + 1] && T[i + 1].t === "dig") { var j = i + 1; while (T[j] && T[j].t === "dig") { fsDig++; j++; } } });
    var total = serial * 86400, rs = fsDig ? Math.round(total * Math.pow(10, fsDig)) / Math.pow(10, fsDig) : Math.round(total), d = dateOf(Math.floor(rs) / 86400), H = d.getHours(), out = "";
    var mins = T.map(function (t, i) { if (t.t !== "dt" || t.v.charAt(0) !== "m" || t.v.length > 2) return false;
      for (var a = i - 1; a >= 0; a--) { if (T[a].t === "dt" || T[a].t === "el") return /^h/.test(T[a].v) || /^\[?h/.test(T[a].v); if (T[a].t !== "lit") break; }
      for (var b = i + 1; b < T.length; b++) { if (T[b].t === "dt" || T[b].t === "el") return /^s/.test(T[b].v); if (T[b].t !== "lit") break; } return false; });
    for (var i = 0; i < T.length; i++) { var t = T[i], k = t.v;
      if (t.t === "lit") out += k;
      else if (t.t === "el") { var tot = Math.floor(rs), c = k.charAt(0), val = c === "h" ? Math.floor(tot / 3600) : c === "m" ? Math.floor(tot / 60) : tot; var sv = String(val); while (sv.length < k.length) sv = "0" + sv; out += sv; }
      else if (t.t === "ap") { var pm = H >= 12, x = k.length > 3 ? (pm ? "PM" : "AM") : (pm ? "P" : "A"); out += /[a-z]/.test(k.charAt(0)) ? x.toLowerCase() : x; }
      else if (t.t === "dt") { var c2 = k.charAt(0);
        if (c2 === "y" || c2 === "e") out += k.length <= 2 && c2 === "y" ? p2(d.getFullYear() % 100) : d.getFullYear();
        else if (c2 === "m" && mins[i]) out += k.length > 1 ? p2(d.getMinutes()) : d.getMinutes();
        else if (c2 === "m") out += k.length === 1 ? d.getMonth() + 1 : k.length === 2 ? p2(d.getMonth() + 1) : k.length === 3 ? MON[d.getMonth()].slice(0, 3) : k.length === 5 ? MON[d.getMonth()].charAt(0) : MON[d.getMonth()];
        else if (c2 === "d") out += k.length === 1 ? d.getDate() : k.length === 2 ? p2(d.getDate()) : k.length === 3 ? DAY[d.getDay()].slice(0, 3) : DAY[d.getDay()];
        else if (c2 === "h") { var hh = hasAP ? (H % 12 || 12) : H; out += k.length > 1 ? p2(hh) : hh; }
        else if (c2 === "s") out += k.length > 1 ? p2(d.getSeconds()) : d.getSeconds(); }
      else if (t.t === "dot" && T[i + 1] && T[i + 1].t === "dig") { var fr = (rs - Math.floor(rs)).toFixed(fsDig).slice(1); out += fr; while (T[i + 1] && T[i + 1].t === "dig") i++; }
      else if (t.t === "dot") out += "."; else if (t.t === "slash") out += "/"; else if (t.t === "comma") out += ","; else if (t.t === "dig") out += t.v === "0" ? "0" : ""; else if (t.t === "pct") out += "%"; }
    return (neg ? "-" : "") + out;
  }
  function textSec(info, s) { return info.T.map(function (t) { return t.t === "at" ? s : t.t === "lit" ? t.v : ""; }).join(""); }
  function cmp(c, v) { var o = c[0], n = c[1]; return o === "<" ? v < n : o === "<=" ? v <= n : o === ">" ? v > n : o === ">=" ? v >= n : o === "=" ? v === n : v !== n; }
  /* ---- pick the section, then draw ---- */
  function format(code, v) {
    if (code === undefined || code === null || code === "") code = "General";
    var S = parse(code), isD = Object.prototype.toString.call(v) === "[object Date]", textOnly = S.length === 1 && S[0].T.some(function (t) { return t.t === "at"; }) && !S[0].T.some(function (t) { return t.t === "dig" || t.t === "dt" || t.t === "gen"; });
    var isNum = !textOnly && (typeof v === "number" || isD || (typeof v === "string" && v.trim() !== "" && !isNaN(+v)));
    if (!isNum) { var s = v === null || v === undefined ? "" : String(v), tsec = S.length >= 4 ? S[3] : S.filter(function (x) { return x.T.some(function (t) { return t.t === "at"; }); })[0]; return { text: tsec ? textSec(tsec, s) : s, color: tsec ? tsec.color : "" }; }
    var n = isD ? serialOf(v) : +v, sec, signed = true;
    var numS = S.length >= 4 ? S.slice(0, 3) : S.filter(function (x, i) { return !(i === S.length - 1 && S.length > 1 && x.T.some(function (t) { return t.t === "at"; }) && !x.T.some(function (t) { return t.t === "dig" || t.t === "dt" || t.t === "gen"; })); });
    if (numS.some(function (x) { return x.cond; })) {
      if (numS[0].cond && cmp(numS[0].cond, n)) sec = numS[0];
      else if (numS[1] && numS[1].cond && cmp(numS[1].cond, n)) sec = numS[1];
      else sec = numS[numS[1] && numS[1].cond ? 2 : 1] || numS[numS.length - 1];
      signed = !(sec.cond && /</.test(sec.cond[0]) && sec.cond[1] <= 0);
      if (sec === numS[1] && !numS[1].cond) signed = false;
    } else if (numS.length === 1) sec = numS[0];
    else if (n > 0 || (n === 0 && numS.length === 2)) sec = numS[0];
    else if (n < 0) { sec = numS[1]; signed = false; }
    else sec = numS[2] || numS[0];
    var text = sec.date ? dateSec(sec, isD ? v : n) : numSec(sec, n, signed);
    return { text: text, color: sec.color };
  }
  return { format: format, parse: parse, serialOf: serialOf, dateOf: dateOf, general: general };
})();
function xlFormat(code, v) { try { return XL.format(code, v); } catch (e) { return { text: v === null || v === undefined ? "" : String(v), color: "" }; } }

/* ---- national currencies: code, name, symbol shown, decimals ---- */
var CURRENCIES = [["USD", "US dollar", "$", 2], ["CAD", "Canadian dollar", "CA$", 2], ["MXN", "Mexican peso", "MX$", 2], ["EUR", "Euro", "\u20ac", 2], ["GBP", "Pound sterling", "\u00a3", 2], ["JPY", "Japanese yen", "\u00a5", 0],
  ["CNY", "Chinese yuan", "CN\u00a5", 2], ["INR", "Indian rupee", "\u20b9", 2], ["BRL", "Brazilian real", "R$", 2], ["AUD", "Australian dollar", "A$", 2], ["NZD", "New Zealand dollar", "NZ$", 2], ["CHF", "Swiss franc", "CHF", 2],
  ["SEK", "Swedish krona", "kr", 2], ["NOK", "Norwegian krone", "kr", 2], ["DKK", "Danish krone", "kr", 2], ["PLN", "Polish z\u0142oty", "z\u0142", 2], ["CZK", "Czech koruna", "K\u010d", 2], ["HUF", "Hungarian forint", "Ft", 0],
  ["RUB", "Russian ruble", "\u20bd", 2], ["TRY", "Turkish lira", "\u20ba", 2], ["ZAR", "South African rand", "R", 2], ["NGN", "Nigerian naira", "\u20a6", 2], ["KES", "Kenyan shilling", "KSh", 2], ["EGP", "Egyptian pound", "E\u00a3", 2],
  ["AED", "UAE dirham", "AED", 2], ["SAR", "Saudi riyal", "SAR", 2], ["ILS", "Israeli shekel", "\u20aa", 2], ["KRW", "South Korean won", "\u20a9", 0], ["SGD", "Singapore dollar", "S$", 2], ["HKD", "Hong Kong dollar", "HK$", 2],
  ["TWD", "New Taiwan dollar", "NT$", 2], ["THB", "Thai baht", "\u0e3f", 2], ["PHP", "Philippine peso", "\u20b1", 2], ["IDR", "Indonesian rupiah", "Rp", 0], ["MYR", "Malaysian ringgit", "RM", 2], ["VND", "Vietnamese dong", "\u20ab", 0],
  ["PKR", "Pakistani rupee", "Rs", 2], ["BDT", "Bangladeshi taka", "\u09f3", 2], ["COP", "Colombian peso", "COL$", 0], ["CLP", "Chilean peso", "CLP$", 0], ["PEN", "Peruvian sol", "S/", 2], ["ARS", "Argentine peso", "AR$", 2],
  ["UYU", "Uruguayan peso", "$U", 2], ["DOP", "Dominican peso", "RD$", 2], ["JMD", "Jamaican dollar", "J$", 2], ["GTQ", "Guatemalan quetzal", "Q", 2], ["CRC", "Costa Rican col\u00f3n", "\u20a1", 2], ["QAR", "Qatari riyal", "QAR", 2],
  ["KWD", "Kuwaiti dinar", "KD", 3], ["MAD", "Moroccan dirham", "MAD", 2], ["UAH", "Ukrainian hryvnia", "\u20b4", 2], ["RON", "Romanian leu", "lei", 2], ["ISK", "Icelandic kr\u00f3na", "kr", 0], ["BTC", "Bitcoin", "\u20bf", 8]];
var CUR_BY = {}; CURRENCIES.forEach(function (c) { CUR_BY[c[0]] = c; });
/* money text in a currency; how: "symbol", "code", "accounting" (negatives in parentheses), "locale" (the browser's own way) */
function moneyText(n, cur, how, dec, sep) {
  var c = CUR_BY[cur] || CUR_BY.USD, d = dec === undefined || dec === null || dec === "" ? c[3] : +dec, neg = n < 0;
  if (how === "locale" && typeof Intl !== "undefined") { try { return new Intl.NumberFormat(undefined, { style: "currency", currency: c[0] === "BTC" ? "USD" : c[0], minimumFractionDigits: d, maximumFractionDigits: d, currencyDisplay: "narrowSymbol" }).format(n); } catch (e) { } }
  var body = groupNum(Math.abs(n), d, sep), sym = how === "code" ? c[0] + " " : c[2];
  if (how === "accounting") return neg ? "(" + sym + body + ")" : sym + body + " ";
  return (neg ? "-" : "") + sym + body;
}
function groupNum(n, d, sep) { var s = (+n).toFixed(d === undefined || d === null || d === "" ? 2 : +d), neg = s.charAt(0) === "-"; if (neg) s = s.slice(1); var a = s.split("."), g = sep === "none" ? "" : sep === "space" ? "\u202f" : sep === "dot" ? "." : sep === "apos" ? "\u2019" : ",", dp = sep === "dot" ? "," : sep === "space" ? "," : ".";
  a[0] = sep === "indian" ? a[0].replace(/(\d)(?=(\d\d)+\d$)/g, "$1,") : g ? a[0].replace(/\B(?=(\d{3})+(?!\d))/g, g) : a[0]; return (neg ? "-" : "") + a[0] + (a[1] ? dp + a[1] : ""); }

/* ---- typing masks: format as people type, then check ---- */
function maskPattern(pat, raw) {
  // # digit, A letter, X letter or digit, * anything; other characters are written in for the person
  var out = "", r = String(raw || ""), j = 0;
  var clean = r.replace(/[^A-Za-z0-9]/g, ""); r = clean;
  for (var i = 0; i < pat.length && j < r.length; i++) { var p = pat.charAt(i), c = r.charAt(j);
    if (p === "#") { if (/\d/.test(c)) { out += c; j++; } else { j++; i--; } }
    else if (p === "A") { if (/[A-Za-z]/.test(c)) { out += c.toUpperCase(); j++; } else { j++; i--; } }
    else if (p === "a") { if (/[A-Za-z]/.test(c)) { out += c; j++; } else { j++; i--; } }
    else if (p === "X" || p === "*") { out += p === "X" ? c.toUpperCase() : c; j++; }
    else out += p; }
  return out;
}
function patFull(pat) { return pat.replace(/[^#AaX*]/g, "").length; }
var MASKS = {
  phone: { name: "US phone (555) 123-4567", kb: "tel", fmt: function (s) { var d = s.replace(/\D/g, ""); if (d.length === 11 && d.charAt(0) === "1") d = d.slice(1); return maskPattern("(###) ###-####", d.slice(0, 10)); }, ok: function (s) { return /^\(\d{3}\) \d{3}-\d{4}$/.test(s); }, bad: "Enter 10 digits." },
  phoneext: { name: "US phone with extension", kb: "tel", fmt: function (s) { var m = String(s).split(/\s*(?:x|ext\.?|#)\s*/i), d = m[0].replace(/\D/g, ""), e = (m[1] || "").replace(/\D/g, ""); if (d.length > 10 && !m[1]) { e = d.slice(10); d = d.slice(0, 10); } return maskPattern("(###) ###-####", d) + (e || /x|ext|#/i.test(s) ? " ext. " + e : ""); }, ok: function (s) { return /^\(\d{3}\) \d{3}-\d{4}( ext\. \d{1,6})?$/.test(s); }, bad: "Enter 10 digits, then x and the extension." },
  intlphone: { name: "International phone +1 555 123 4567", kb: "tel", fmt: function (s) { var d = s.replace(/[^\d]/g, ""); return d ? "+" + d.replace(/^(\d{1,3}?)(\d{3})(\d{3})(\d+)$/, "$1 $2 $3 $4") : ""; }, ok: function (s) { var n = s.replace(/\D/g, "").length; return n >= 8 && n <= 15; }, bad: "Enter the country code and number, 8 to 15 digits." },
  zip: { name: "US ZIP code 12345", kb: "numeric", fmt: function (s) { return s.replace(/\D/g, "").slice(0, 5); }, ok: function (s) { return /^\d{5}$/.test(s); }, bad: "A ZIP code has 5 digits." },
  zip4: { name: "ZIP+4 12345-6789", kb: "numeric", fmt: function (s) { return maskPattern("#####-####", s.replace(/\D/g, "").slice(0, 9)); }, ok: function (s) { return /^\d{5}(-\d{4})?$/.test(s); }, bad: "Enter 5 or 9 digits." },
  capostal: { name: "Canadian postal code A1A 1A1", kb: "text", fmt: function (s) { return maskPattern("A#A #A#", s.toUpperCase()); }, ok: function (s) { return /^[ABCEGHJ-NPRSTVXY]\d[ABCEGHJ-NPRSTV-Z] \d[ABCEGHJ-NPRSTV-Z]\d$/.test(s); }, bad: "Use the letter-number pattern A1A 1A1." },
  ukpost: { name: "UK postcode SW1A 1AA", kb: "text", fmt: function (s) { var c = s.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 7); return c.length > 4 ? c.slice(0, -3) + " " + c.slice(-3) : c; }, ok: function (s) { return /^[A-Z]{1,2}\d[A-Z\d]? \d[A-Z]{2}$/.test(s); }, bad: "That isn't a UK postcode." },
  ssn: { name: "SSN-style ID 123-45-6789 (shown as ***-**-6789)", kb: "numeric", secret: true, fmt: function (s) { return maskPattern("###-##-####", s.replace(/\D/g, "").slice(0, 9)); }, ok: function (s) { return /^\d{3}-\d{2}-\d{4}$/.test(s); }, bad: "Enter 9 digits." },
  ein: { name: "Employer ID 12-3456789", kb: "numeric", fmt: function (s) { return maskPattern("##-#######", s.replace(/\D/g, "").slice(0, 9)); }, ok: function (s) { return /^\d{2}-\d{7}$/.test(s); }, bad: "Enter 9 digits." },
  card: { name: "Card-style groups 1234 5678 9012 3456 (display only)", kb: "numeric", fmt: function (s) { return s.replace(/\D/g, "").slice(0, 19).replace(/(\d{4})(?=\d)/g, "$1 "); }, ok: function (s) { return /^[\d ]{13,23}$/.test(s); }, bad: "Enter 13 to 19 digits." },
  latlng: { name: "Latitude, longitude 41.88250, -87.62300", kb: "text", fmt: function (s) { return s.replace(/[^\d.,\s-]/g, ""); }, ok: function (s) { var m = s.match(/^\s*(-?\d{1,2}(\.\d+)?)\s*,\s*(-?\d{1,3}(\.\d+)?)\s*$/); return !!m && Math.abs(+m[1]) <= 90 && Math.abs(+m[3]) <= 180; }, bad: "Use latitude, longitude like 41.8825, -87.623." },
  ip: { name: "IP address 192.168.1.10", kb: "decimal", fmt: function (s) { return s.replace(/[^\d.:a-fA-F]/g, ""); }, ok: function (s) { return /^((25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(25[0-5]|2[0-4]\d|1?\d?\d)$/.test(s) || /^[0-9a-f:]{3,39}$/i.test(s) && s.indexOf(":") >= 0; }, bad: "That isn't an IP address." },
  mac: { name: "MAC address 00:1A:2B:3C:4D:5E", kb: "text", fmt: function (s) { return s.toUpperCase().replace(/[^0-9A-F]/g, "").slice(0, 12).replace(/(..)(?=.)/g, "$1:"); }, ok: function (s) { return /^([0-9A-F]{2}:){5}[0-9A-F]{2}$/.test(s); }, bad: "A MAC address has 12 letters and digits (0 to 9, A to F)." },
  time: { name: "Time 08:30", kb: "numeric", fmt: function (s) { return maskPattern("##:##", s.replace(/\D/g, "").slice(0, 4)); }, ok: function (s) { var m = s.match(/^(\d\d):(\d\d)$/); return !!m && +m[1] < 24 && +m[2] < 60; }, bad: "Use hh:mm." },
  date: { name: "Date MM/DD/YYYY", kb: "numeric", fmt: function (s) { return maskPattern("##/##/####", s.replace(/\D/g, "").slice(0, 8)); }, ok: function (s) { var m = s.match(/^(\d\d)\/(\d\d)\/(\d{4})$/); return !!m && +m[1] >= 1 && +m[1] <= 12 && +m[2] >= 1 && +m[2] <= 31; }, bad: "Use MM/DD/YYYY." },
  email: { name: "Email address", kb: "email", fmt: function (s) { return s.replace(/\s/g, ""); }, ok: function (s) { return /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(s); }, bad: "That isn't an email address." },
  url: { name: "Web address", kb: "url", fmt: function (s) { return s.replace(/\s/g, ""); }, ok: function (s) { return /^(https?:\/\/)?[\w-]+(\.[\w-]+)+(\/\S*)?$/i.test(s); }, bad: "That isn't a web address." },
  custom: { name: "Your own pattern (# digit, A letter, X either)", kb: "text", fmt: function (s, p) { return p ? maskPattern(p, s) : s; }, ok: function (s, p) { return !p || s.length === p.length; }, bad: "Fill in the whole pattern." }
};
var MASK_PH = { phone: "(555) 123-4567", phoneext: "(555) 123-4567 ext. 12", intlphone: "+1 555 123 4567", zip: "12345", zip4: "12345-6789", capostal: "A1A 1A1", ukpost: "SW1A 1AA", ssn: "123-45-6789", ein: "12-3456789",
  card: "1234 5678 9012 3456", latlng: "41.8825, -87.6230", ip: "192.168.1.10", mac: "00:1A:2B:3C:4D:5E", time: "08:30", date: "MM/DD/YYYY", email: "name@example.com", url: "https://example.com" };
var MASK_FOR = { text: 1, phone: 1, code: 1, email: 1, url: 1, hidden: 1, lookup: 1 };
function maskOf(it) { var p = it.props || {}; return p.mask && MASKS[p.mask] && MASK_FOR[it.base] ? MASKS[p.mask] : null; }

/* ===== Appearance: app theme styles and per-field looks ===== */
var FONTS = {
  system: "", serif: "Georgia,\"Times New Roman\",serif", rounded: "\"Nunito\",\"Varela Round\",\"Arial Rounded MT Bold\",\"Segoe UI\",system-ui,sans-serif",
  condensed: "\"Arial Narrow\",\"Roboto Condensed\",\"Helvetica Neue\",Arial,sans-serif", mono: "ui-monospace,Menlo,Consolas,monospace",
  hand: "\"Segoe Print\",\"Bradley Hand\",\"Comic Sans MS\",cursive", typewriter: "\"Courier New\",Courier,monospace", wide: "Verdana,Geneva,Tahoma,sans-serif",
  elegant: "Didot,\"Bodoni MT\",\"Palatino Linotype\",Georgia,serif", poster: "Impact,\"Arial Black\",\"Franklin Gothic Heavy\",sans-serif"
};
var THEME_CLS = { header: ["solid", "light", "gradient", "plain"], fields: ["outlined", "filled", "underlined", "soft"], buttons: ["rounded", "pill", "sharp", "outline", "soft", "gradient", "glass", "elevated", "bold"], density: ["compact", "normal", "roomy"], headings: ["plain", "bar", "underline", "caps", "band"], tabs: ["pills", "underline", "boxes"], pbar: ["solid", "light", "outline", "gradient"] };
function themeClasses(r, t) {
  Object.keys(THEME_CLS).forEach(function (k) { THEME_CLS[k].forEach(function (v) { r.classList.remove("wab-" + k + "-" + v); }); var v = t[k]; if (v && THEME_CLS[k].indexOf(v) >= 0) r.classList.add("wab-" + k + "-" + v); });
}
/* heading font: the theme's own pairing unless the app picks one */
var HEAD_PAIR = { "": "condensed", system: "condensed", serif: "elegant", rounded: "rounded", condensed: "poster", wide: "poster", elegant: "elegant", poster: "poster", hand: "hand", typewriter: "typewriter", mono: "mono" };
function headFontOf(t) { t = t || {}; var k = t.headFont && t.headFont !== "theme" ? t.headFont : HEAD_PAIR[t.font || ""]; if (k === "same") k = t.font || ""; return k === undefined ? "" : fontOf(k); }
/* readable text color on one or more backgrounds (a gradient has two) */
function hex6(v) { v = String(v || "").trim(); var m = /^#([0-9a-f]{3})$/i.exec(v); if (m) return "#" + m[1].split("").map(function (c) { return c + c; }).join(""); m = /^#([0-9a-f]{6})([0-9a-f]{2})?$/i.exec(v); return m ? "#" + m[1] : ""; }
function contrastOf(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); }
function inkFor(bgs, prefer) {
  bgs = (bgs || []).map(hex6).filter(Boolean); if (!bgs.length) return "";
  function worst(c) { return Math.min.apply(null, bgs.map(function (b) { return contrastOf(c, b); })); }
  var p = hex6(prefer); if (p && worst(p) >= 3) return p;
  return worst("#FFFFFF") >= worst("#111111") ? "#FFFFFF" : "#111111";
}
function fontOf(f) { return f && FONTS[f] !== undefined ? FONTS[f] : f; }
function watermark(I) {
  var w = (I.def.theme || {}).watermark; if (!w || !(w.text || w.image)) return null;
  var el = h("div", { class: "wab-wm wab-wm-" + (w.fade || "light"), "aria-hidden": "true" });
  if (w.image) el.appendChild(h("img", { src: w.image, alt: "" })); else el.textContent = w.text;
  return el;
}
/* per-field appearance: it.style */
var ST_SIZE = { s: ".88em", l: "1.15em", xl: "1.35em" };
function fieldStyle(w, it) {
  var s = it.style; if (!s) return;
  if (s.title && s.title !== "normal") w.classList.add("wab-lt-" + s.title);
  if (s.labelPos === "beside") w.classList.add("wab-lp-side");
  if (s.labelAlign) w.classList.add("wab-la-" + s.labelAlign);
  if (s.labelColor) w.style.setProperty("--wlc", s.labelColor);
  if (s.labelBold === false) w.classList.add("wab-lb-off");
  if (s.align) w.classList.add("wab-va-" + s.align);
  if (s.size && ST_SIZE[s.size]) w.style.setProperty("--wvs", ST_SIZE[s.size]);
  if (s.answer === "sticky") { w.classList.add("wab-sticky"); if (s.noteColor) w.style.setProperty("--wnc", s.noteColor); if (s.noteFont === "hand") w.classList.add("wab-sticky-hand"); if (s.noteTilt === false) w.classList.add("wab-sticky-flat"); }
  if (s.textColor) w.style.setProperty("--wvc", s.textColor);
  if (s.bg) { w.style.setProperty("--wvb", s.bg); w.classList.add("wab-vbg"); }
  if (s.border) { w.style.setProperty("--wvl", s.border); w.classList.add("wab-vbd"); }
  if (s.frame) { w.classList.add("wab-fr-" + s.frame); if (s.frameColor) w.style.setProperty("--wfc", s.frameColor); }
  if (s.reqBar) w.classList.add("wab-reqbar");
  if (s.selColor) { w.style.setProperty("--wp", s.selColor); w.style.setProperty("--wpi", lum(s.selColor) > .55 ? "#111" : "#fff"); }
}
/* layout for groups of choices */
function choiceBox(box, it, kind) {
  var s = it.style || {};
  if (kind === "opts") { if (s.marks === "none") box.classList.add("wab-nomk"); else if (s.marks === "check") box.classList.add("wab-sqmk"); if (s.dir === "horizontal") box.classList.add("wab-dir-h"); else if (s.dir === "grid") { box.classList.add("wab-dir-g"); box.style.setProperty("--wcols", s.cols || 2); } }
  if (kind === "tiles") { if (s.cols) { box.classList.add("wab-cols-fix"); box.style.setProperty("--wcols", s.cols); } if (s.tile) box.classList.add("wab-tile-" + s.tile); if (s.full) box.classList.add("wab-full"); }
  if (s.dim) box.classList.add("wab-dim");
  if (s.icons === false) box.classList.add("wab-noicons");
  return box;
}
function choiceMarks(it, mode) { var m = (it.style || {}).marks || (it.look === "checktiles" ? "auto" : "none"); if (m === "auto") m = mode === "multi" ? "check" : "radio"; return m === "none" ? "" : m; }
function sectionStyle(el, grid, it) {
  var s = it.style; if (!s) return;
  if (s.cols && s.cols > 1) { grid.classList.add("wab-gc" + s.cols); }
  if (s.bg) el.style.setProperty("background", s.bg);
  if (s.border) el.style.setProperty("border-color", s.border);
  if (s.indent) el.style.setProperty("margin-left", "18px");
  if (s.titleColor) el.style.setProperty("--wlc", s.titleColor);
}
function layoutStyle(el, it) {
  var s = it.style; if (!s || !el) return;
  if (s.variant) el.classList.add("wab-hv-" + s.variant);
  if (s.color) el.style.setProperty("color", s.color);
  if (s.align) el.style.setProperty("text-align", s.align);
  if (s.size && ST_SIZE[s.size]) el.style.setProperty("font-size", ST_SIZE[s.size]);
  if (it.base === "button") { if (s.bg) { el.style.setProperty("background", s.bg); el.style.setProperty("border-color", s.bg); } return; }
  if (s.bg) { el.style.setProperty("background", s.bg); el.style.setProperty("padding", "8px 12px"); el.style.setProperty("border-radius", "var(--wr)"); }
  if (s.italic) el.style.setProperty("font-style", "italic");
}

/* ===== Element styles: one design system for every element =====
   A "skin" is one set of style settings (fill, gradient, text color, icon, border, corners, shadow, spacing, font).
   theme.skins[element][part] styles every element of a kind; item.skin[part] and page.skin[part] style one.
   Each element lists only the parts and settings it can use. The settings become CSS rules in one style sheet. */
var SKIN_EL = {
  header: { n: "App header bar", p: { main: ["Bar", ".wab-bar"] } },
  pagebar: { n: "Page header bars", arrow: true, p: { main: ["Every bar", ".wab-pbar"], open: ["Bar of the open page", ".wab-pbar.open"], menu: ["Page menu area", "main.wab-menu"] } },
  tabs: { n: "Page tabs", p: { main: ["Tabs", ".wab-tabs button:not(.on)"], on: ["Picked tab", ".wab-tabs button.on"], bar: ["Tab row", ".wab-tabs"] } },
  page: { n: "Page area", p: { main: ["Page", "main.wab-body"] } },
  section: { n: "Sections", p: { box: ["Box", ".wab-sec"], title: ["Title bar", ".wab-sec>summary"] } },
  group: { n: "Data groups", p: { box: ["Box", ".wab-grp"], title: ["Title", ".wab-grp>.wab-gt"] } },
  repeat: { n: "Repeating groups", p: { box: ["Box", ".wab-rep"], row: ["Each row", ".wab-reprow"], rowTitle: ["Row title", ".wab-reprow>.wab-rh"] } },
  field: { n: "Fields", p: { box: ["Whole field", ".wab-fld"], label: ["Label", ".wab-fld>.wab-lbl"], answer: ["Answer box", ".wab-in"], help: ["Help text", ".wab-help"] } },
  choice: { n: "Choices", p: { main: ["Choices", ".wab-opt:not(.on),.wab-tile:not(.on),.wab-chip:not(.on),.wab-seg button:not(.on)"], on: ["Picked choice", ".wab-opt.on,.wab-tile.on,.wab-chip.on,.wab-seg button.on"] } },
  button: { n: "Buttons", p: { main: ["Other buttons", ".wab-btn:not(.pri)"], pri: ["Main buttons", ".wab-btn.pri"] } },
  heading: { n: "Headings", p: { main: ["Headings", ".wab-h"] } },
  instructions: { n: "Instructions", p: { main: ["Instructions", ".wab-ins"] } },
  banner: { n: "Banners", p: { main: ["Banners", ".wab-banner"] } },
  summary: { n: "Answer summaries", p: { main: ["Summary", ".wab-sum"] } },
  image: { n: "Images", p: { main: ["Picture", ".wab-img"], cap: ["Caption", ".wab-cap"] } },
  divider: { n: "Divider lines", p: { main: ["Line", ".wab-hr"] } },
  html: { n: "HTML blocks", p: { main: ["Block", ".wab-html"] } },
  footer: { n: "Bottom bar", p: { main: ["Bar", ".wab-foot"] } },
  home: { n: "Home screen", p: { start: ["Start new button", ".wab-big-btn"], rec: ["Saved records", ".wab-rec"] } },
  toast: { n: "Pop-up messages", p: { main: ["Message", ".wab-toast"] } }
};
/* what each setting group applies to: f fill, t text color, i icon, b border, r corners, s shadow, p padding, m space after, o font */
var SKIN_ALL = "ftbrspmo", SKIN_TEXT = "tmo";
var SKIN_CAN = { "header.main": "ftbsp" + "o", "pagebar.menu": "fp", "tabs.bar": "fbp", "page.main": "fp", "divider.main": "bm", "image.main": "brsm", "footer.main": "fbsp" };
function skinCan(el, part) { return SKIN_CAN[el + "." + part] || SKIN_ALL; }
/* the parts one item has, by kind: [part, label, selector under the item, settings it can use, icon] */
function skinParts(base, it) {
  var choice = base === "list" && /^(single|multi)$/.test((it && it.mode) || "single");
  switch (base) {
    case "page": return [["bar", "Its header bar or tab", "", SKIN_ALL, 1], ["area", "Its page area", "", "fp"]];
    case "section": return [["box", "Box", ">details.wab-sec", SKIN_ALL], ["title", "Title bar", ">details.wab-sec>summary", SKIN_ALL, 1]];
    case "group": return [["box", "Box", ">.wab-grp", SKIN_ALL], ["title", "Title", ">.wab-grp>.wab-gt", SKIN_ALL, 1]];
    case "repeat": return [["box", "Box", ">.wab-rep", SKIN_ALL], ["row", "Each row", ">.wab-rep>.wab-reprow", SKIN_ALL], ["rowTitle", "Row title", ">.wab-rep>.wab-reprow>.wab-rh", SKIN_ALL, 1]];
    case "heading": return [["main", "Heading", " .wab-h", SKIN_ALL, 1]];
    case "instructions": return [["main", "Text", " .wab-ins", SKIN_ALL, 1]];
    case "banner": return [["main", "Banner", " .wab-banner", SKIN_ALL, 1]];
    case "summary": return [["main", "Summary", " .wab-sum", SKIN_ALL]];
    case "button": return [["main", "Button", " .wab-btn", SKIN_ALL, 1]];
    case "html": return [["main", "Block", " .wab-html", SKIN_ALL]];
    case "image": return [["main", "Picture", " .wab-img", "brsm"], ["cap", "Caption", " .wab-cap", "ftbrpmo"]];
    case "divider": return [["main", "Line", " .wab-hr", "bm"]];
  }
  var out = [["box", "Whole field", "", SKIN_ALL], ["label", "Label", ">.wab-lbl", SKIN_ALL, 1]];
  if (choice) { out.push(["choices", "Choices", " .wab-opt:not(.on), .wab-tile:not(.on), .wab-chip:not(.on), .wab-seg button:not(.on)", SKIN_ALL]); out.push(["picked", "Picked choice", " .wab-opt.on, .wab-tile.on, .wab-chip.on, .wab-seg button.on", SKIN_ALL]); }
  else out.push(["answer", "Answer box", " .wab-in", "ftbrspo"]);
  out.push(["help", "Help text", ">.wab-help", SKIN_TEXT]);
  return out;
}
var SKIN_PAD = { tight: "4px 8px", normal: "8px 12px", roomy: "12px 16px", spacious: "18px 22px", none: "0" };
var SKIN_SPACE = { none: "0", s: "6px", m: "14px", l: "24px" };
var SKIN_SHADOW = { none: "none", soft: "0 1px 3px rgba(0,0,0,.12)", raised: "0 4px 12px rgba(0,0,0,.18)", strong: "0 10px 26px rgba(0,0,0,.28)", inset: "inset 0 2px 6px rgba(0,0,0,.18)" };
var SKIN_GDIR = { down: "180deg", right: "90deg", diag: "135deg", up: "0deg" };
var SKIN_WEIGHT = { normal: "400", semi: "600", bold: "700", heavy: "800" };
var SKIN_SIZE = { xs: ".78em", s: ".88em", m: "1em", l: "1.15em", xl: "1.35em", xxl: "1.6em" };
var SKIN_ARROWS = { chev: ["\u203a", "\u2039"], tri: ["\u25b8", "\u25c2"], arrow: ["\u2192", "\u2190"], dbl: ["\u00bb", "\u00ab"], plus: ["+", "\u2212"], none: ["", ""] };
function skinColor(v) { v = String(v || "").trim(); return /^(#[0-9a-f]{3,8}|[a-z]{3,20}|rgba?\([\d.,\s%]+\)|hsla?\([\d.,\s%deg]+\))$/i.test(v) ? v : ""; }
function skinDecl(s, can) {
  var d = [], c = function (k) { return skinColor(s[k]); }; can = can || SKIN_ALL; if (!s) return d;
  if (can.indexOf("f") >= 0) {
    var bg = c("bg"), fill = s.fill || (bg ? "solid" : "");
    if (fill === "solid" && bg) d.push("background:" + bg);
    else if (fill === "gradient") d.push("background:linear-gradient(" + (SKIN_GDIR[s.gdir] || "135deg") + "," + (bg || "var(--wp)") + "," + (c("bg2") || "var(--wa)") + ")");
    else if (fill === "glass") d.push("background:color-mix(in srgb," + (bg || "var(--ws)") + " 55%,transparent)", "backdrop-filter:blur(8px)", "-webkit-backdrop-filter:blur(8px)");
    else if (fill === "tint") d.push("background:color-mix(in srgb," + (bg || "var(--wp)") + " 14%,var(--ws))");
    else if (fill === "none") d.push("background:transparent");
  }
  if (can.indexOf("t") >= 0 && c("color")) d.push("color:" + c("color"));
  if (can.indexOf("b") >= 0) {
    var bw = s.bw === undefined || s.bw === "" ? null : Math.max(0, Math.min(12, +s.bw || 0)), bs = /^(solid|dashed|dotted|double)$/.test(s.bs) ? s.bs : "solid", bc = c("bc") || "var(--wl)", side = /^(top|bottom|left|right)$/.test(s.side) ? s.side : "";
    if (bw === 0) d.push("border:0");
    else if (bw) { var v = bw + "px " + bs + " " + bc; if (side) { d.push("border:0", "border-" + (side === "left" ? "inline-start" : side === "right" ? "inline-end" : side) + ":" + v); } else d.push("border:" + v); }
    else if (c("bc")) d.push("border-color:" + c("bc"));
  }
  if (can.indexOf("r") >= 0 && s.radius !== undefined && s.radius !== "") d.push("border-radius:" + (s.radius === "pill" ? "999px" : Math.max(0, Math.min(60, +s.radius || 0)) + "px"));
  if (can.indexOf("s") >= 0 && s.shadow) { if (s.shadow === "glow") d.push("box-shadow:0 0 0 3px color-mix(in srgb," + (c("bc") || c("bg") || "var(--wp)") + " 35%,transparent),0 0 16px color-mix(in srgb," + (c("bc") || c("bg") || "var(--wp)") + " 45%,transparent)"); else if (SKIN_SHADOW[s.shadow]) d.push("box-shadow:" + SKIN_SHADOW[s.shadow]); }
  if (can.indexOf("p") >= 0 && SKIN_PAD[s.pad]) d.push("padding:" + SKIN_PAD[s.pad]);
  if (can.indexOf("m") >= 0 && SKIN_SPACE[s.space]) d.push("margin-bottom:" + SKIN_SPACE[s.space]);
  if (can.indexOf("o") >= 0) {
    if (s.font && FONTS[s.font] !== undefined) d.push("font-family:" + (FONTS[s.font] || "inherit"));
    if (SKIN_SIZE[s.size]) d.push("font-size:" + SKIN_SIZE[s.size]);
    if (SKIN_WEIGHT[s.weight]) d.push("font-weight:" + SKIN_WEIGHT[s.weight]);
    if (s.italic) d.push("font-style:italic");
    if (s.caps) d.push("text-transform:uppercase", "letter-spacing:.05em");
    else if (s.wide) d.push("letter-spacing:.08em");
    if (/^(left|center|right)$/.test(s.align)) d.push("text-align:" + s.align, "justify-content:" + ({ left: "flex-start", center: "center", right: "flex-end" })[s.align]);
  }
  return d;
}
function skinRule(sel, s, can) { var d = skinDecl(s, can); return d.length ? sel + "{" + d.map(function (x) { return x + " !important"; }).join(";") + "}" : ""; }
function skinScope(pre, sel, desc) { return String(sel).split(",").map(function (x) { x = x.trim(); return pre + (desc && x && x.charAt(0) !== ">" ? " " : "") + x; }).join(","); }
function skinCss(def) {
  var out = [], P = ".wab.wab ", sk = (def.theme && def.theme.skins) || {};
  Object.keys(SKIN_EL).forEach(function (el) { var E = SKIN_EL[el], g = sk[el]; if (!g) return; Object.keys(E.p).forEach(function (part) { if (g[part]) { var r = skinRule(skinScope(P, E.p[part][1]), g[part], skinCan(el, part)); if (r) out.push(r); } }); });
  (def.pages || []).forEach(function (p) {
    var s = p.skin || {}, id = cssId(p.id);
    if (s.bar) { var r = skinRule(P + '.wab-pbar[data-id="' + id + '"],' + P + '.wab-tabs button[data-id="' + id + '"]', s.bar); if (r) out.push(r); }
    if (s.area) { var r2 = skinRule(P + 'main.wab-body[data-pid="' + id + '"]', s.area, "fp"); if (r2) out.push(r2); }
    (function walkS(L) { (L || []).forEach(function (it) {
      if (it.skin) skinParts(it.base, it).forEach(function (pt) { if (!it.skin[pt[0]]) return; var r = skinRule(skinScope(P + '[data-id="' + cssId(it.id) + '"]', pt[2], true), it.skin[pt[0]], pt[3]); if (r) out.push(r); });
      walkS(it.items); }); })(p.items);
  });
  return out.join("\n");
}
function cssId(v) { return String(v || "").replace(/[^\w-]/g, ""); }
/* the icon a skin part asks for, as a node, or null */
function skinIcon(I, s, cls) {
  if (!s || !s.icon) return null; var n = iconNode(I.def, s.icon, "wab-sico" + (cls ? " " + cls : "")); if (!n) return null;
  if (skinColor(s.iconColor)) n.style.color = skinColor(s.iconColor);
  if (/^(s|l|xl)$/.test(s.iconSize)) n.classList.add("wab-sico-" + s.iconSize);
  return n;
}
function skinPart(it, part) { return it && it.skin && it.skin[part] || null; }
/* put a part's icon on an element: at the start, or at the end when the icon sits on the right */
function skinIconOn(I, el, s, cls) { var n = skinIcon(I, s, cls); if (!n || !el) return; if (s.iconPos === "right") el.appendChild(n); else el.insertBefore(n, el.firstChild); }

/* ===== Runtime controls: one per base type, every one edited in place ===== */
var CTRL = {};
var MON = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
function bindInput(c, el, toV, fromV) {
  toV = toV || function (s) { return s; }; fromV = fromV || function (v) { return v === null || v === undefined ? "" : v; };
  el.value = fromV(c.get());
  el.addEventListener("input", function () { c.set(toV(el.value), { typing: true }); });
  el.addEventListener("change", function () { c.set(toV(el.value)); c.touch(); });
  c.onUpd(function () { if (c.I.root.ownerDocument.activeElement !== el && (!c.I.shadow || c.I.shadow.activeElement !== el)) el.value = fromV(c.get()); el.readOnly = c.ro(); });
  return el;
}
function txt(c, type, extra) {
  var p = c.it.props || {};
  var el = h(type === "textarea" ? "textarea" : "input", Object.assign({ class: "wab-in", type: type === "textarea" ? null : type || "text", spellcheck: p.spell === false ? "false" : "true", autocapitalize: p.upper ? "characters" : "sentences", rows: p.lines || 4, maxlength: p.maxLength || null, placeholder: c.it.placeholder || null }, extra || {}));
  var up = p.upper || c.it.base === "initials" || c.it.base === "code", mk = maskOf(c.it);
  if (mk && el.tagName === "INPUT") {
    /* a typing pattern: the field formats itself as people type, and shows the pattern as a hint */
    el.setAttribute("inputmode", mk.kb); if (mk.kb === "email" || mk.kb === "url") el.setAttribute("autocapitalize", "off");
    if (!c.it.placeholder) el.placeholder = p.mask === "custom" ? String(p.maskPat || "") : MASK_PH[p.mask] || "";
    el.addEventListener("input", function () { var atEnd = el.selectionStart === el.value.length, nv = mk.fmt(el.value, p.maskPat); if (nv !== el.value && atEnd) { el.value = nv; c.set(nv, { typing: true }); } });
    return bindInput(c, el, function (s) { return mk.fmt(s, p.maskPat); });
  }
  return bindInput(c, el, function (s) { return up ? s.toUpperCase() : s; });
}
function dictate(c, target, append) {
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return null;
  var b = h("button", { type: "button", class: "wab-ib", title: c.t("Dictate"), text: "\ud83c\udf99" });
  b.addEventListener("click", function () {
    var r = new SR(); r.lang = (c.it.props && c.it.props.lang) || navigator.language || "en-US"; r.interimResults = false;
    b.classList.add("pri"); r.onresult = function (e) { var s = e.results[0][0].transcript; var cur = c.get() || ""; var nv = append && cur ? cur + " " + s : s; target.value = nv; c.set(nv); };
    r.onend = function () { b.classList.remove("pri"); }; r.onerror = function () { b.classList.remove("pri"); c.toast(c.t("Dictation isn't available right now.")); }; r.start();
  });
  return b;
}
CTRL.text = function (c) { return txt(c, "text"); };
CTRL.textarea = function (c) { var t = txt(c, "textarea"); if (c.it.props && c.it.props.dictate === false) return t; var d = dictate(c, t, true); return d ? h("div", { class: "wab-row", style: { "align-items": "flex-start" } }, [t, d]) : t; };
CTRL.email = function (c) { return txt(c, "email", { inputmode: "email", autocapitalize: "off", spellcheck: "false", autocomplete: "email" }); };
CTRL.phone = function (c) { return txt(c, "tel", { inputmode: "tel", autocomplete: "tel", spellcheck: "false" }); };
CTRL.url = function (c) { return txt(c, "url", { inputmode: "url", autocapitalize: "off", spellcheck: "false", placeholder: "https://" }); };
CTRL.code = function (c) { var p = c.it.props || {}; return txt(c, "text", { spellcheck: "false", autocapitalize: "characters", placeholder: p.pattern ? String(p.pattern).replace(/#/g, "0").replace(/A/g, "A") : null }); };
CTRL.initials = function (c) { return txt(c, "text", { maxlength: 4, spellcheck: "false", autocapitalize: "characters", style: { width: "110px", "text-transform": "uppercase" } }); };
CTRL.name = function (c) {
  var p = c.it.props || {}, v = function () { return c.get() || {}; };
  if (p.parts === "full") {
    var one = h("input", { class: "wab-in", autocomplete: "name", autocapitalize: "words" });
    one.value = [v().first, v().last].filter(Boolean).join(" ");
    one.addEventListener("input", function () { var s = one.value.trim(), i = s.lastIndexOf(" "); c.set(i > 0 ? { first: s.slice(0, i), last: s.slice(i + 1) } : { first: s, last: "" }, { typing: true }); });
    return one;
  }
  var f = h("input", { class: "wab-in", placeholder: c.t("First"), autocomplete: "given-name", autocapitalize: "words" }), l = h("input", { class: "wab-in", placeholder: c.t("Last"), autocomplete: "family-name", autocapitalize: "words" });
  f.value = v().first || ""; l.value = v().last || "";
  function upd() { c.set({ first: f.value, last: l.value }, { typing: true }); } f.addEventListener("input", upd); l.addEventListener("input", upd);
  return h("div", { class: "wab-cols" }, [f, l]);
};
CTRL.address = function (c) {
  var v = c.get() || {}, parts = [["street", "Street", "street-address"], ["city", "City", "address-level2"], ["region", "State or province", "address-level1"], ["postal", "Postal code", "postal-code"]];
  var zipAt = "", zmsg = h("div", { class: "wab-lkmsg", style: { display: "none" } });
  function upd(typing) { var o = {}; parts.forEach(function (q, i) { o[q[0]] = els[i].value; }); o.country = (c.it.props && c.it.props.country) || ""; c.set(o, { typing: typing }); }
  /* a 5-digit US ZIP fills an empty city and state (Zippopotam.us); people can type over it */
  function zipFill() { var z = (els[3].value || "").trim(), m = z.match(/^(\d{5})(-?\d{4})?$/); if (!m || c.ro() || c.I.design || (c.it.props || {}).zipFill === false || (els[1].value && els[2].value) || zipAt === m[1]) return; zipAt = m[1];
    LK.zip.run(m[1]).then(function (o) { if ((els[3].value || "").trim().slice(0, 5) !== m[1]) return; if (!els[1].value) els[1].value = o.City; if (!els[2].value) els[2].value = o.StateCode; upd(false); zmsg.textContent = "\u2714 " + c.t("City and state from") + " Zippopotam.us"; zmsg.className = "wab-lkmsg ok"; zmsg.style.display = ""; }, function () { zipAt = ""; }); }
  var els = parts.map(function (p) { var e = h("input", { class: "wab-in", placeholder: c.t(p[1]), autocomplete: p[2] }); e.value = v[p[0]] || ""; e.addEventListener("input", function () { upd(true); if (p[0] === "postal") zipFill(); }); return e; });
  return h("div", {}, [els[0], h("div", { class: "wab-cols", style: { "margin-top": "8px" } }, els.slice(1)), zmsg]);
};
/* numbers */
function numBox(c, opt) {
  opt = opt || {}; var p = c.it.props || {};
  var el = h("input", { class: "wab-in", type: "text", inputmode: opt.neg ? "text" : (p.decimals === 0 || c.it.base === "integer" ? "numeric" : "decimal"), autocomplete: "off", enterkeyhint: "next", style: { "text-align": "right", "font-variant-numeric": "tabular-nums" } });
  var toV = function (s) { s = String(s).replace(/[^\d.\-]/g, ""); if (s === "" || s === "-" || s === ".") return null; var n = parseFloat(s); return isNaN(n) ? null : n; };
  el.value = opt.get() === null || opt.get() === undefined ? "" : opt.get();
  el.addEventListener("input", function () { opt.set(toV(el.value), true); });
  el.addEventListener("change", function () { opt.set(toV(el.value)); c.touch(); });
  el.addEventListener("blur", function () { var x = opt.get(); if (x !== null && x !== undefined && p.decimals !== undefined && p.decimals !== null && p.decimals !== "" && !c.ro()) el.value = (+x).toFixed(p.decimals); });
  c.onUpd(function () { var act = c.I.shadow ? c.I.shadow.activeElement : c.I.root.ownerDocument.activeElement; if (act !== el) { var x = opt.get(); el.value = x === null || x === undefined ? "" : (p.decimals !== undefined && p.decimals !== null && p.decimals !== "" ? (+x).toFixed(p.decimals) : x); } el.readOnly = c.ro(); });
  return el;
}
function stepBtns(c, el, get, set, step) {
  step = step || 1; var p = c.it.props || {};
  function bump(k) { if (c.ro()) return; var x = get(); x = (x === null || x === undefined ? (p.start !== undefined ? +p.start : 0) : +x) + k * step; var d = p.decimals || 0; x = Math.round(x * Math.pow(10, d)) / Math.pow(10, d); set(x); el.value = d ? x.toFixed(d) : x; }
  return [h("button", { type: "button", class: "wab-ib", text: "\u2212", "aria-label": c.t("Less"), onclick: function () { bump(-1); } }), h("button", { type: "button", class: "wab-ib", text: "+", "aria-label": c.t("More"), onclick: function () { bump(1); } })];
}
CTRL.number = function (c) { var el = numBox(c, { get: c.get, set: function (v, q) { c.set(v, { typing: q }); }, neg: true }); var p = c.it.props || {}; return p.stepper ? h("div", { class: "wab-row" }, [stepBtns(c, el, c.get, c.set, p.step || 1)[0], el, stepBtns(c, el, c.get, c.set, p.step || 1)[1]]) : el; };
CTRL.integer = CTRL.number;
CTRL.percent = function (c) { return h("div", { class: "wab-row" }, [numBox(c, { get: c.get, set: function (v, q) { c.set(v, { typing: q }); } }), h("span", { class: "wab-unit", text: "%" })]); };
CTRL.currency = function (c) {
  var cur = (c.it.props && c.it.props.currency) || "USD", g = function () { var v = c.get(); return v ? v.amount : null; };
  var el = numBox(c, { get: g, set: function (v, q) { c.set(v === null ? null : { amount: v, currency: cur }, { typing: q }); } });
  return h("div", { class: "wab-row" }, [h("span", { class: "wab-unit", text: cur === "USD" || cur === "CAD" ? "$" : cur === "EUR" ? "\u20ac" : cur === "GBP" ? "\u00a3" : cur }), el, h("span", { class: "wab-unit", text: cur })]);
};
CTRL.count = function (c) {
  var p = c.it.props || {}, el = numBox(c, { get: c.get, set: function (v, q) { c.set(v, { typing: q }); } }); el.style.textAlign = "center"; el.style.fontSize = "1.4em"; el.style.fontWeight = "700";
  var b = stepBtns(c, el, c.get, c.set, p.step || 1); b.forEach(function (x) { x.classList.add("pri"); x.style.minWidth = "64px"; x.style.fontSize = "1.6em"; });
  return h("div", { class: "wab-row" }, [b[0], el, b[1]]);
};
CTRL.rating = function (c) {
  var p = c.it.props || {}, max = +p.max || 5, box = h("div", { class: p.style === "numbers" ? "wab-nums" : "wab-stars", role: "radiogroup" });
  function draw() { box.innerHTML = ""; var v = c.get() || 0; for (var i = 1; i <= max; i++) (function (i) { box.appendChild(h("button", { type: "button", class: (p.style === "numbers" ? v === i : v >= i) ? "on" : "", text: p.style === "numbers" ? String(i) : "\u2605", "aria-label": i + " of " + max, onclick: function () { if (!c.ro()) c.set(c.get() === i ? null : i); draw(); } })); })(i); }
  draw(); c.onUpd(draw); return box;
};
CTRL.slider = function (c) {
  var p = c.it.props || {}, out = h("b", { style: { "min-width": "42px", "text-align": "right" } }), r = h("input", { type: "range", min: p.min || 0, max: p.max === undefined ? 10 : p.max, step: p.step || 1 });
  function sync() { var v = c.get(); r.value = v === null || v === undefined ? (+r.min + +r.max) / 2 : v; out.textContent = v === null || v === undefined ? "\u2013" : v; r.style.opacity = v === null || v === undefined ? ".55" : "1"; }
  r.addEventListener("input", function () { c.set(+r.value); sync(); }); sync(); c.onUpd(sync);
  return h("div", { class: "wab-row" }, [r, out]);
};
/* measurements keep their unit */
CTRL.measure = function (c) {
  var it = c.it, p = it.props || {}, units = it.units && it.units.length > 1 && p.unitPick ? it.units : null;
  var g = function () { var v = c.get(); return v ? v.value : null; };
  var unitOf = function () { var v = c.get(); return v && v.unit !== undefined ? v.unit : it.unit || ""; };
  var neg = it.measure === "temperature" || p.min < 0;
  var el = numBox(c, { get: g, set: function (v, q) { c.set(v === null ? null : { value: v, unit: unitOf() }, { typing: q }); }, neg: neg });
  var look = it.look || "box", parts = [];
  var ub = units ? h("select", { class: "wab-in", style: { width: "auto", flex: "none" } }, units.map(function (u) { return h("option", { value: u, text: U.label(u), selected: u === unitOf() }); }))
    : (it.unit ? h("span", { class: "wab-unit", text: U.label(it.unit) }) : null);
  if (units) ub.addEventListener("change", function () { var v = c.get(); c.set({ value: v ? v.value : null, unit: ub.value }); });
  if (look === "stepper") { var sb = stepBtns(c, el, g, function (x) { c.set({ value: x, unit: unitOf() }); }, p.step || Math.pow(10, -(p.decimals || 0))); parts = [sb[0], el, ub, sb[1]]; }
  else parts = [el, ub];
  if (neg && !units && look !== "stepper") parts.push(h("button", { type: "button", class: "wab-ib", text: "\u00b1", title: c.t("Change sign"), onclick: function () { var x = g(); if (x !== null && x !== undefined && !c.ro()) { c.set({ value: -x, unit: unitOf() }); el.value = -x; } } }));
  var row = h("div", { class: "wab-row" }, parts), wrap = h("div", {}, [row]);
  if (look === "gauge" || look === "thermo") {
    var vis = h("div", { class: "wab-gauge" }), lo = p.gmin !== undefined ? +p.gmin : (it.measure === "temperature" ? 0 : 0), hi = p.gmax !== undefined ? +p.gmax : (it.measure === "temperature" ? 212 : it.measure === "ph" ? 14 : 100);
    var drawG = function () { var x = g(), f = x === null || x === undefined ? 0 : Math.max(0, Math.min(1, (x - lo) / (hi - lo || 1))), t = tierFor(it, c.get()), col = t ? ({ ok: "var(--wok)", warn: "var(--wwarn)", alert: "var(--wbad)", flash: "var(--wbad)", info: "var(--winfo)" })[t.look] || "var(--wp)" : "var(--wp)";
      if (look === "gauge") { var a = Math.PI * (1 - f), x2 = 60 + 48 * Math.cos(a), y2 = 64 - 48 * Math.sin(a);
        vis.innerHTML = '<svg viewBox="0 0 120 72"><path d="M12 64 A48 48 0 0 1 108 64" fill="none" stroke="var(--wl)" stroke-width="10" stroke-linecap="round"/><path d="M12 64 A48 48 0 0 1 ' + x2.toFixed(1) + " " + y2.toFixed(1) + '" fill="none" stroke="' + col + '" stroke-width="10" stroke-linecap="round"/><text x="60" y="60" text-anchor="middle" font-size="16" font-weight="700" fill="currentColor">' + (x === null || x === undefined ? "\u2013" : esc(x)) + "</text></svg>"; }
      else { var hgt = 50 * f; vis.innerHTML = '<svg viewBox="0 0 40 80" style="width:40px;height:80px"><rect x="15" y="6" width="10" height="56" rx="5" fill="none" stroke="var(--wl)" stroke-width="2"/><rect x="17" y="' + (60 - hgt).toFixed(1) + '" width="6" height="' + (hgt + 2).toFixed(1) + '" rx="3" fill="' + col + '"/><circle cx="20" cy="68" r="9" fill="' + col + '"/></svg>'; }
    };
    drawG(); c.onUpd(drawG); wrap.insertBefore(vis, row); vis.appendChild(row); row.style.flex = "1";
  }
  if (it.altUnits && it.altUnits.length) { var alt = h("div", { class: "wab-alt" }); var drawA = function () { var v = c.get(); alt.textContent = v && v.value !== null && v.value !== undefined && v.value !== "" ? it.altUnits.map(function (u) { var x = U.convert(v.value, v.unit || it.unit, u); return x === null ? "" : (Math.round(x * 100) / 100) + " " + U.label(u); }).filter(Boolean).join("  \u00b7  ") : ""; }; drawA(); c.onUpd(drawA); wrap.appendChild(alt); }
  return wrap;
};
CTRL.ccp = function (c) {
  var p = c.it.props || {}, w = CTRL.measure(c);
  var lim = [p.low !== null && p.low !== undefined && p.low !== "" ? "at least " + p.low : "", p.high !== null && p.high !== undefined && p.high !== "" ? "at most " + p.high : ""].filter(Boolean).join(" and ");
  w.appendChild(h("div", { class: "wab-alt", text: c.t("Critical limit") + ": " + lim + " " + U.label(c.it.unit) }));
  var ca = h("textarea", { class: "wab-in", rows: 2, placeholder: c.t("Corrective action taken") }), box = h("div", { class: "wab-fu", style: { display: "none" } }, [h("label", { text: c.t("Corrective action (required when outside the limit)") }), ca]);
  ca.value = (c.get() || {}).correctiveAction || "";
  ca.addEventListener("input", function () { var v = Object.assign({}, c.get() || {}); v.correctiveAction = ca.value; c.set(v, { typing: true }); });
  c.onUpd(function () { var v = c.get(); box.style.display = v && v.value !== null && v.value !== undefined && v.value !== "" && v.inLimit === false ? "" : "none"; });
  w.appendChild(box); return w;
};
/* dates and times open a pop-over over the form */
function pickRow(c, text, open) {
  var shown = h("div", { class: "wab-in" }), b = h("button", { type: "button", class: "wab-pick", "aria-haspopup": "dialog" }, [shown, h("span", { class: "wab-ib", text: "\ud83d\udcc5" })]);
  function draw() { var s = text(); shown.textContent = s || c.t("Tap to pick"); shown.classList.toggle("ph", !s); }
  b.addEventListener("click", function (e) { e.preventDefault(); if (!c.ro()) open(b); });
  draw(); c.onUpd(draw); return { el: b, draw: draw, icon: b.lastChild };
}
function calendar(c, cur, onPick, opt) {
  opt = opt || {}; var p = c.it.props || {}, ws = +(p.weekStart || 0), base = cur ? new Date(cur) : new Date(); base.setDate(1);
  var box = h("div", {});
  function draw() {
    box.innerHTML = ""; var y = base.getFullYear(), m = base.getMonth(), today = new Date(); today.setHours(0, 0, 0, 0);
    box.appendChild(h("div", { class: "wab-cal-h" }, [h("button", { type: "button", text: "\u2039", "aria-label": c.t("Previous month"), onclick: function () { base.setMonth(m - 1); draw(); } }), h("span", { text: MON[m] + " " + y }), h("button", { type: "button", text: "\u203a", "aria-label": c.t("Next month"), onclick: function () { base.setMonth(m + 1); draw(); } })]));
    var showWe = p.weekends !== false, days = [0, 1, 2, 3, 4, 5, 6].map(function (i) { return (i + ws) % 7; }).filter(function (d) { return showWe || (d !== 0 && d !== 6); });
    var g = h("div", { class: "wab-cal" + (p.weekNums ? " wk" : "") }); g.style.gridTemplateColumns = (p.weekNums ? "28px " : "") + "repeat(" + days.length + ",1fr)";
    if (p.weekNums) g.appendChild(h("span", { text: c.t("Wk") }));
    days.forEach(function (d) { g.appendChild(h("span", { text: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"][d] })); });
    var d0 = new Date(y, m, 1); while (d0.getDay() !== ws) d0.setDate(d0.getDate() - 1);
    for (var w = 0; w < 6; w++) {
      var wkStart = new Date(d0); if (w > 0 && wkStart.getMonth() !== m && wkStart > new Date(y, m, 1)) break;
      if (p.weekNums) { var t = new Date(Date.UTC(d0.getFullYear(), d0.getMonth(), d0.getDate() + 3)); var ys = new Date(Date.UTC(t.getUTCFullYear(), 0, 1)); g.appendChild(h("span", { class: "wn", text: String(Math.ceil(((t - ys) / 864e5 + 1) / 7)) })); }
      for (var k = 0; k < 7; k++) {
        (function (d) {
          if (!showWe && (d.getDay() === 0 || d.getDay() === 6)) return;
          var why = dateBlocked(c.it, d, c.I), iso = isoDate(d);
          g.appendChild(h("button", { type: "button", text: String(d.getDate()), title: why || F.fmtDate(d, "dddd, mmm d"), disabled: !!why, class: (d.getMonth() !== m ? "ot " : "") + (+d === +today ? "td " : "") + (cur && iso === isoDate(cur) ? "on" : ""), onclick: function () { onPick(new Date(d)); } }));
        })(new Date(d0));
        d0.setDate(d0.getDate() + 1);
      }
    }
    box.appendChild(g);
    if (opt.quick !== false) box.appendChild(h("div", { class: "wab-qk" }, [["Today", 0], ["Yesterday", -1]].map(function (q) { return h("button", { type: "button", text: c.t(q[0]), onclick: function () { var d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + q[1]); var why = dateBlocked(c.it, d, c.I); if (why) c.toast(why); else onPick(d); } }); }).concat([h("button", { type: "button", text: c.t("Clear"), onclick: function () { onPick(null); } })])));
  }
  draw(); return box;
}
CTRL.date = function (c) {
  var p = c.it.props || {};
  if (p.entry === "type") { var el = h("input", { class: "wab-in", type: "date" }); return bindInput(c, el); }
  var r = pickRow(c, function () { var d = parseD(c.get()); return d ? F.fmtDate(d, p.fmt || "ddd, mmm d, yyyy") : ""; }, function (anchor) {
    c.pop(anchor, function (close) { return calendar(c, parseD(c.get()), function (d) { c.set(d ? isoDate(d) : null); c.touch(); close(); }); });
  });
  return r.el;
};
function timeLists(c, cur, onPick) {
  var p = c.it.props || {}, step = +(p.step || 5), h24 = p.clock === "24", hrs = h("div", {}), mins = h("div", {}), ap = h("div", {}), sel = { h: cur ? cur.getHours() : null, m: cur ? cur.getMinutes() : null };
  var lo = p.from ? +String(p.from).split(":")[0] : 0, hi = p.to ? +String(p.to).split(":")[0] : 23;
  function fire() { if (sel.h !== null && sel.m !== null) onPick(sel.h, sel.m); }
  function draw() {
    hrs.innerHTML = ""; mins.innerHTML = ""; ap.innerHTML = "";
    for (var i = lo; i <= hi; i++) (function (i) { hrs.appendChild(h("button", { type: "button", class: sel.h === i ? "on" : "", text: h24 ? pad2(i) : (i % 12 || 12) + (i < 12 ? " am" : " pm"), onclick: function () { sel.h = i; if (sel.m === null) sel.m = 0; draw(); fire(); } })); })(i);
    for (var m = 0; m < 60; m += step) (function (m) { mins.appendChild(h("button", { type: "button", class: sel.m === m ? "on" : "", text: ":" + pad2(m), onclick: function () { sel.m = m; if (sel.h === null) sel.h = new Date().getHours(); draw(); fire(); } })); })(m);
  }
  draw();
  return h("div", {}, [h("div", { class: "wab-tp" }, [hrs, mins]), h("div", { class: "wab-qk" }, [h("button", { type: "button", text: c.t("Now"), onclick: function () { var d = new Date(); var m = Math.round(d.getMinutes() / step) * step; if (m >= 60) { m = 0; d.setHours(d.getHours() + 1); } sel.h = d.getHours(); sel.m = m; draw(); fire(); } }), h("button", { type: "button", text: c.t("Clear"), onclick: function () { onPick(null); } })])]);
}
CTRL.time = function (c) {
  var r = pickRow(c, function () { var v = c.get(); return v ? show(c.it, v) : ""; }, function (anchor) {
    c.pop(anchor, function (close) { var cur = c.get() ? F.toDate(c.get()) : null; return timeLists(c, cur, function (hh, mm) { if (hh === null) { c.set(null); close(); return; } c.set(pad2(hh) + ":" + pad2(mm)); c.touch(); }); });
  });
  r.icon.textContent = "\ud83d\udd52"; return r.el;
};
CTRL.datetime = function (c) {
  var r = pickRow(c, function () { var v = c.get(); return v ? show(c.it, v) : ""; }, function (anchor) {
    c.pop(anchor, function (close) {
      var cur = c.get() ? F.toDate(c.get()) : null, day = cur ? new Date(cur) : null, tbox = h("div", { style: { "margin-top": "10px" } });
      var cal = calendar(c, day, function (d) { if (!d) { c.set(null); close(); return; } day = d; var t = cur || new Date(); d.setHours(t.getHours(), t.getMinutes(), 0, 0); cur = d; c.set(isoZ(d)); }, { quick: true });
      tbox.appendChild(timeLists(c, cur, function (hh, mm) { if (hh === null) return; var d = day || new Date(); d.setHours(hh, mm, 0, 0); cur = d; c.set(isoZ(d)); c.touch(); }));
      return h("div", {}, [cal, tbox]);
    });
  });
  return r.el;
};
CTRL.timestamp = function (c) {
  var out = h("div", { class: "wab-ro wab-blank", style: { flex: "1" } }), b = h("button", { type: "button", class: "wab-btn pri", text: c.t("Now") }), x = h("button", { type: "button", class: "wab-ib", text: "\u2715", title: c.t("Clear") });
  function draw() { var v = c.get(); out.textContent = v ? show(c.it, v) : c.t("Not stamped yet"); out.classList.toggle("wab-blank", !v); b.disabled = c.ro(); }
  b.addEventListener("click", function () { c.set(isoZ(new Date())); c.touch(); draw(); }); x.addEventListener("click", function () { if (!c.ro()) { c.set(null); draw(); } });
  draw(); c.onUpd(draw); return h("div", { class: "wab-row" }, [out, b, x]);
};
CTRL.daterange = function (c) {
  function one(k, lab) { var r = pickRow(c, function () { var d = parseD((c.get() || {})[k]); return d ? F.fmtDate(d, "mmm d, yyyy") : ""; }, function (anchor) {
    c.pop(anchor, function (close) { return calendar(c, parseD((c.get() || {})[k]), function (d) { var v = Object.assign({}, c.get() || {}); v[k] = d ? isoDate(d) : null; c.set(v); close(); }); }); });
    return h("div", {}, [h("div", { class: "wab-help", text: c.t(lab) }), r.el]); }
  return h("div", { class: "wab-cols" }, [one("start", "From"), one("end", "To")]);
};
CTRL.duration = function (c) {
  var hms = c.it.props && c.it.props.fmt === "hms", v = c.get() || 0, parts = [["h", 3600], ["m", 60]].concat(hms ? [["s", 1]] : []);
  var els = parts.map(function (p) { var e = h("input", { class: "wab-in", inputmode: "numeric", style: { "text-align": "center" }, placeholder: p[0] }); return e; });
  function fill() { var s = c.get(); els.forEach(function (e, i) { var u = parts[i][1], prev = parts.slice(0, i).reduce(function (a, q) { return a; }, 0); var val = s === null || s === undefined ? "" : i === 0 ? Math.floor(s / 3600) : i === 1 ? Math.floor(s % 3600 / 60) : s % 60; e.value = val; }); }
  els.forEach(function (e) { e.addEventListener("input", function () { var s = 0, any = false; els.forEach(function (x, i) { if (x.value !== "") { any = true; s += (+x.value || 0) * parts[i][1]; } }); c.set(any ? s : null, { typing: true }); }); });
  fill(); return h("div", { class: "wab-row" }, els.map(function (e, i) { return h("div", { class: "wab-row", style: { flex: "1" } }, [e, h("span", { class: "wab-unit", text: ["hr", "min", "sec"][i] })]); }));
};
CTRL.stopwatch = function (c) {
  var out = h("div", { class: "wab-timer" }), laps = h("div", { class: "wab-laps" }), go = h("button", { type: "button", class: "wab-btn pri" }), lap = h("button", { type: "button", class: "wab-btn", text: c.t("Lap") }), rs = h("button", { type: "button", class: "wab-btn", text: c.t("Reset") }), tm = null;
  function cur() { var v = c.get() || { seconds: 0, laps: [] }; return v.startedAt ? v.seconds + (Date.now() - v.startedAt) / 1000 : v.seconds || 0; }
  function draw() { var v = c.get() || {}; out.textContent = fmtDur(cur(), true); go.textContent = v.startedAt ? c.t("Stop") : c.t("Start"); laps.textContent = (v.laps || []).map(function (l, i) { return "Lap " + (i + 1) + ": " + fmtDur(l, true); }).join("   "); lap.style.display = c.it.props && c.it.props.laps === false ? "none" : ""; }
  function tick() { draw(); if (tm) clearTimeout(tm); if ((c.get() || {}).startedAt && c.I.root.isConnected) tm = setTimeout(tick, 250); }
  go.addEventListener("click", function () { if (c.ro()) return; var v = Object.assign({ seconds: 0, laps: [] }, c.get() || {}); if (v.startedAt) { v.seconds = cur(); v.startedAt = null; } else v.startedAt = Date.now(); c.set(v); tick(); });
  lap.addEventListener("click", function () { var v = Object.assign({ seconds: 0, laps: [] }, c.get() || {}); if (!v.startedAt) return; v.laps = (v.laps || []).concat([Math.round(cur())]); c.set(v); draw(); });
  rs.addEventListener("click", function () { if (!c.ro()) { c.set(null); draw(); } });
  tick(); return h("div", {}, [h("div", { class: "wab-row" }, [out, h("span", { class: "wab-sp", style: { flex: "1" } }), go, lap, rs]), laps]);
};
function beep() { try { var AC = window.AudioContext || window.webkitAudioContext, a = new AC(); [0, .35, .7].forEach(function (t) { var o = a.createOscillator(), g = a.createGain(); o.frequency.value = 880; o.connect(g); g.connect(a.destination); g.gain.setValueAtTime(.2, a.currentTime + t); g.gain.exponentialRampToValueAtTime(.001, a.currentTime + t + .3); o.start(a.currentTime + t); o.stop(a.currentTime + t + .32); }); } catch (e) { } try { navigator.vibrate && navigator.vibrate([300, 150, 300]); } catch (e2) { } }
CTRL.countdown = function (c) {
  var len = +((c.it.props || {}).seconds || 600), out = h("div", { class: "wab-timer" }), go = h("button", { type: "button", class: "wab-btn pri" }), rs = h("button", { type: "button", class: "wab-btn", text: c.t("Reset") }), tm = null;
  function left() { var v = c.get(); if (!v) return len; if (v.endsAt) return Math.max(0, (v.endsAt - Date.now()) / 1000); return v.left === undefined ? len : v.left; }
  function draw() { var v = c.get() || {}, l = left(); out.textContent = fmtDur(Math.ceil(l), true); go.textContent = v.endsAt ? c.t("Pause") : v.finishedAt ? c.t("Done") : c.t("Start"); out.style.color = v.finishedAt ? "var(--wbad)" : ""; }
  function tick() { var v = c.get(); if (v && v.endsAt && left() <= 0) { c.set({ left: 0, finishedAt: isoZ(new Date()), startedAt: v.startedAt }); if (c.it.props && c.it.props.alarm !== false) beep(); c.toast((label(c.I, c.it) || c.t("Timer")) + ": " + c.t("time is up")); }
    draw(); if (tm) clearTimeout(tm); if ((c.get() || {}).endsAt && c.I.root.isConnected) tm = setTimeout(tick, 250); }
  go.addEventListener("click", function () { if (c.ro()) return; var v = c.get() || {}; if (v.finishedAt) return; if (v.endsAt) c.set({ left: left(), startedAt: v.startedAt }); else c.set({ endsAt: Date.now() + left() * 1000, startedAt: v.startedAt || isoZ(new Date()) }); tick(); });
  rs.addEventListener("click", function () { if (!c.ro()) { c.set(null); draw(); } });
  tick(); return h("div", { class: "wab-row" }, [out, h("span", { style: { flex: "1" } }), go, rs]);
};
/* lists: one data shape, many looks */
function optLabel(c, o) { var t = c.it.tr && c.I.lang && c.it.tr[c.I.lang]; return t && t.opt && t.opt[o.value] || o.label; }
function optStyle(o) { return o.color ? { "--oc": o.color } : null; }
CTRL.list = function (c) {
  var it = c.it, mode = it.mode || "single", look = it.look || (mode === "multi" ? "checkboxes" : "radio"), O = it.options || [], box;
  var other = it.props && it.props.other;
  function cur() { var v = c.get(); return mode === "multi" || mode === "rank" ? (Array.isArray(v) ? v : []) : v; }
  function pick(val) {
    if (c.ro()) return;
    if (mode === "multi") { var a = cur().slice(), i = a.indexOf(val); if (i >= 0) a.splice(i, 1); else { var mx = it.props && it.props.maxPick; if (mx && a.length >= mx) { c.toast(c.t("You can pick up to") + " " + mx + "."); return; } a.push(val); } c.set(a.length ? a : null); }
    else c.set(cur() === val && look !== "dropdown" && look !== "search" ? null : val);
    c.touch(); draw();
  }
  function on(v) { var x = cur(); return mode === "multi" ? x.indexOf(v) >= 0 : x === v; }
  function ic(o) { return iconNode(c.I.def, o.icon); }
  function draw() {
    box.innerHTML = "";
    if (mode === "grid") {
      var rows = it.rows || [], v = c.get() || {}, tb = h("table", { class: "wab-gridq" }), hr = h("tr", {}, [h("th", {})].concat(O.map(function (o) { return h("th", { text: optLabel(c, o) }); })));
      tb.appendChild(hr);
      rows.forEach(function (r) { tb.appendChild(h("tr", {}, [h("td", { text: r })].concat(O.map(function (o) { return h("td", {}, [h("button", { type: "button", class: v[r] === o.value ? "on" : "", style: optStyle(o), title: optLabel(c, o), "aria-label": r + " " + optLabel(c, o), onclick: function () { if (c.ro()) return; var n = Object.assign({}, c.get() || {}); if (n[r] === o.value) delete n[r]; else n[r] = o.value; c.set(Object.keys(n).length ? n : null); draw(); } }, [ic(o)])]); })))); });
      box.appendChild(tb); return;
    }
    if (mode === "rank") {
      var order = cur().length ? cur().slice() : O.map(function (o) { return o.value; }); O.forEach(function (o) { if (order.indexOf(o.value) < 0) order.push(o.value); });
      var M = {}; O.forEach(function (o) { M[o.value] = o; });
      order.forEach(function (val, i) { var o = M[val]; if (!o) return; box.appendChild(h("div", {}, [h("b", { text: String(i + 1) }), h("span", {}, [ic(o), " " + optLabel(c, o)]),
        h("button", { type: "button", text: "\u25b2", "aria-label": c.t("Move up"), disabled: i === 0, onclick: function () { var a = order.slice(); a.splice(i - 1, 0, a.splice(i, 1)[0]); c.set(a); draw(); } }),
        h("button", { type: "button", text: "\u25bc", "aria-label": c.t("Move down"), disabled: i === order.length - 1, onclick: function () { var a = order.slice(); a.splice(i + 1, 0, a.splice(i, 1)[0]); c.set(a); draw(); } })])); });
      return;
    }
    if (look === "dropdown" || look === "search" || look === "listbox") {
      if (look === "search") {
        var inp = h("input", { class: "wab-in", placeholder: c.t("Type to search"), autocomplete: "off" }), res = h("div", { class: "wab-opts", style: { "margin-top": "6px", "max-height": "240px", "overflow-y": "auto" } });
        var cv = O.filter(function (o) { return o.value === cur(); })[0]; inp.value = cv ? optLabel(c, cv) : (cur() || "");
        var list = function () { res.innerHTML = ""; var q = inp.value.trim().toLowerCase(); if (cv && inp.value === optLabel(c, cv)) q = ""; var m = O.filter(function (o) { return !q || optLabel(c, o).toLowerCase().indexOf(q) >= 0 || String(o.value).toLowerCase() === q; }).slice(0, 40);
          if (inp === (c.I.shadow || document).activeElement || q) m.forEach(function (o) { res.appendChild(h("button", { type: "button", class: "wab-opt" + (on(o.value) ? " on" : ""), style: optStyle(o) }, [ic(o), h("span", { text: optLabel(c, o) })])); res.lastChild.addEventListener("mousedown", function (e) { e.preventDefault(); }); res.lastChild.addEventListener("click", function () { cv = o; inp.value = optLabel(c, o); c.set(o.value); c.touch(); res.innerHTML = ""; }); });
          if (other && q && !m.length) res.appendChild(h("div", { class: "wab-help", text: c.t("Not in the list; it will be saved as typed.") })); };
        inp.addEventListener("input", function () { list(); if (other) c.set(inp.value || null, { typing: true }); });
        inp.addEventListener("focus", list); inp.addEventListener("blur", function () { setTimeout(function () { res.innerHTML = ""; }, 150); });
        inp.readOnly = c.ro(); box.appendChild(inp); box.appendChild(res); return;
      }
      var sel = h("select", { class: "wab-in", multiple: look === "listbox", size: look === "listbox" ? Math.min(6, O.length) : null, disabled: c.ro() });
      if (look !== "listbox") sel.appendChild(h("option", { value: "", text: c.t("Choose\u2026") }));
      O.forEach(function (o) { sel.appendChild(h("option", { value: o.value, text: (iconText(o.icon) ? iconText(o.icon) + " " : "") + optLabel(c, o), selected: on(o.value) })); });
      sel.addEventListener("change", function () { if (look === "listbox") { var a = Array.prototype.filter.call(sel.options, function (x) { return x.selected; }).map(function (x) { return x.value; }); c.set(a.length ? a : null); } else c.set(sel.value || null); c.touch(); });
      box.appendChild(sel); return;
    }
    if (look === "segmented") { var sg = h("div", { class: "wab-seg", role: "radiogroup" }); O.forEach(function (o) { sg.appendChild(h("button", { type: "button", role: "radio", "aria-checked": on(o.value) ? "true" : "false", class: on(o.value) ? "on" : "", style: optStyle(o), onclick: function () { pick(o.value); } }, [o.icon && !/^(data:|http)/.test(o.icon) ? ic(o) : null, optLabel(c, o)])); }); box.appendChild(sg); return; }
    if (look === "toggle") { var a0 = O[0] || { value: "yes", label: "Yes" }, a1 = O[1] || { value: "no", label: "No" }, isOn = cur() === a0.value;
      var tg = h("button", { type: "button", class: "wab-tog" + (isOn ? " on" : ""), role: "switch", "aria-checked": isOn ? "true" : "false", style: optStyle(a0), onclick: function () { if (c.ro()) return; c.set(cur() === a0.value ? a1.value : a0.value); c.touch(); draw(); } }, [h("i"), h("span", { text: cur() === undefined || cur() === null ? c.t("Not set") : optLabel(c, cur() === a0.value ? a0 : a1) })]);
      box.appendChild(tg); return; }
    if (look === "traffic") { var tl = h("div", { class: "wab-traffic", role: "radiogroup" }); O.forEach(function (o) { tl.appendChild(h("button", { type: "button", class: on(o.value) ? "on" : "", style: { "--oc": o.color || "#888" }, title: optLabel(c, o), "aria-label": optLabel(c, o), onclick: function () { pick(o.value); } })); });
      var lab = O.filter(function (o) { return on(o.value); })[0]; box.appendChild(h("div", { class: "wab-row" }, [tl, h("b", { text: lab ? optLabel(c, lab) : "" })])); return; }
    if (look === "kanban") {
      var kb = h("div", { class: "wab-kan" }), card = h("div", { class: "wab-kcard", draggable: "true", text: label(c.I, it) || c.t("This record") });
      O.forEach(function (o) { var col = h("div", { class: "wab-kcol" + (on(o.value) ? " on" : ""), style: optStyle(o), "data-v": o.value }, [h("h4", {}, [ic(o), optLabel(c, o)])]);
        if (on(o.value)) { card.style.setProperty("--oc", o.color || "var(--wp)"); col.appendChild(card); }
        col.addEventListener("click", function () { pick(o.value); }); col.addEventListener("dragover", function (e) { e.preventDefault(); }); col.addEventListener("drop", function (e) { e.preventDefault(); c.set(o.value); draw(); });
        kb.appendChild(col); });
      if (cur() === null || cur() === undefined) kb.firstChild.appendChild(h("div", { class: "wab-help", text: c.t("Tap a column to place the card") }));
      box.appendChild(kb); return;
    }
    if (look === "buttons" || look === "icons" || look === "images" || look === "checktiles") {
      var mk = choiceMarks(it, mode), tiles = choiceBox(h("div", { class: "wab-tiles" + (mk ? " wab-mkt" : "") }), it, "tiles"); O.forEach(function (o) { tiles.appendChild(h("button", { type: "button", class: "wab-tile" + (on(o.value) ? " on" : "") + (mk === "check" ? " chk" : ""), style: optStyle(o), role: mk ? (mode === "multi" ? "checkbox" : "radio") : null, "aria-pressed": mk ? null : on(o.value) ? "true" : "false", "aria-checked": mk ? (on(o.value) ? "true" : "false") : null, onclick: function () { pick(o.value); } },
        [mk ? h("span", { class: "wab-mk" }) : null, look === "buttons" || look === "checktiles" && !o.icon ? null : (look === "images" && o.image ? h("img", { src: o.image, alt: "" }) : ic(o)), h("span", { text: optLabel(c, o) })])); }); box.appendChild(tiles); return; }
    if (look === "chips") { var ch = choiceBox(h("div", { class: "wab-chips" }), it, "chips"); O.forEach(function (o) { ch.appendChild(h("button", { type: "button", class: "wab-chip" + (on(o.value) ? " on" : ""), style: optStyle(o), "aria-pressed": on(o.value) ? "true" : "false", onclick: function () { pick(o.value); } }, [o.icon && !/^(data:|http)/.test(o.icon) ? ic(o) : null, (o.icon && !/^(data:|http)/.test(o.icon) ? " " : "") + optLabel(c, o)])); }); box.appendChild(ch); return; }
    var ops = choiceBox(h("div", { class: "wab-opts", role: mode === "multi" ? "group" : "radiogroup" }), it, "opts");
    O.forEach(function (o) { ops.appendChild(h("button", { type: "button", class: "wab-opt" + (mode === "multi" ? " chk" : "") + (on(o.value) ? " on" : ""), style: optStyle(o), role: mode === "multi" ? "checkbox" : "radio", "aria-checked": on(o.value) ? "true" : "false", onclick: function () { pick(o.value); } },
      [h("span", { class: "wab-mk" }), o.icon && !/^(data:|http)/.test(o.icon) ? ic(o) : null, h("span", { text: optLabel(c, o) })])); });
    if (other && mode === "single") { var known = O.some(function (o) { return o.value === cur(); }), ot = h("input", { class: "wab-in", placeholder: c.t("Other (type here)") }); ot.value = !known && cur() ? cur() : ""; ot.addEventListener("input", function () { c.set(ot.value || null, { typing: true }); }); ops.appendChild(ot); }
    box.appendChild(ops);
  }
  box = h("div", {}); draw(); c.onUpd(function () { if (!box.contains((c.I.shadow || document).activeElement)) draw(); });
  return box;
};
/* capture */
function readFile(f) { return new Promise(function (res, rej) { var r = new FileReader(); r.onload = function () { res(r.result); }; r.onerror = rej; r.readAsDataURL(f); }); }
function shrink(dataUrl, max, q, stamp) {
  return new Promise(function (res) {
    var img = new Image(); img.onload = function () {
      try { var s = Math.min(1, max / Math.max(img.width, img.height)), cv = document.createElement("canvas"); cv.width = Math.round(img.width * s); cv.height = Math.round(img.height * s); var x = cv.getContext("2d"); x.drawImage(img, 0, 0, cv.width, cv.height);
        if (stamp) { var fs = Math.max(14, cv.width / 40); x.font = "bold " + fs + "px sans-serif"; x.fillStyle = "rgba(0,0,0,.55)"; x.fillRect(0, cv.height - fs * 1.8, cv.width, fs * 1.8); x.fillStyle = "#fff"; x.fillText(stamp, fs * .6, cv.height - fs * .55); }
        res(cv.toDataURL("image/jpeg", q || .8)); } catch (e) { res(dataUrl); } };
    img.onerror = function () { res(dataUrl); }; img.src = dataUrl;
  });
}
function gpsNow(c) {
  return new Promise(function (res) {
    if (c.I.opts.fakeGps) { var g = c.I.opts.fakeGps; return res({ lat: g.lat, lng: g.lng, accuracy: g.accuracy || 5, at: isoZ(new Date()) }); }
    if (!navigator.geolocation) return res(null);
    navigator.geolocation.getCurrentPosition(function (p) { res({ lat: +p.coords.latitude.toFixed(6), lng: +p.coords.longitude.toFixed(6), accuracy: Math.round(p.coords.accuracy), at: isoZ(new Date()) }); }, function () { res(null); }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 30000 });
  });
}
function markup(c, src, done) {
  var ov = h("div", { style: { position: "fixed", inset: "0", background: "rgba(0,0,0,.85)", "z-index": "100", display: "flex", "flex-direction": "column", padding: "10px", gap: "8px" } });
  var cv = h("canvas", { style: { "max-width": "100%", "max-height": "calc(100% - 60px)", margin: "auto", "touch-action": "none", background: "#fff" } }), tool = "pen", color = "#FF3B30", img = new Image();
  var bar = h("div", { class: "wab-row", style: { "justify-content": "center", "flex-wrap": "wrap" } });
  [["pen", "\u270f\ufe0f"], ["arrow", "\u2197"], ["circle", "\u25ef"], ["text", "T"]].forEach(function (t) { bar.appendChild(h("button", { type: "button", class: "wab-btn" + (t[0] === tool ? " pri" : ""), text: t[1], onclick: function (e) { tool = t[0]; Array.prototype.forEach.call(bar.querySelectorAll(".wab-btn"), function (b) { b.classList.remove("pri"); }); e.currentTarget.classList.add("pri"); } })); });
  ["#FF3B30", "#FFCC00", "#34C759", "#007AFF", "#FFFFFF"].forEach(function (col) { bar.appendChild(h("button", { type: "button", class: "wab-ib", style: { background: col, width: "40px" }, onclick: function () { color = col; } })); });
  bar.appendChild(h("button", { type: "button", class: "wab-btn", text: c.t("Cancel"), onclick: function () { ov.remove(); } }));
  bar.appendChild(h("button", { type: "button", class: "wab-btn pri", text: c.t("Done"), onclick: function () { try { done(cv.toDataURL("image/jpeg", .85)); } catch (e) { done(src); } ov.remove(); } }));
  ov.appendChild(cv); ov.appendChild(bar); c.I.root.appendChild(ov);
  img.onload = function () { cv.width = img.width; cv.height = img.height; var x = cv.getContext("2d"); x.drawImage(img, 0, 0); x.lineWidth = Math.max(4, img.width / 150); x.lineCap = "round";
    var start = null, snap = null; function pt(e) { var r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * cv.width / r.width, (e.clientY - r.top) * cv.height / r.height]; }
    cv.addEventListener("pointerdown", function (e) { start = pt(e); snap = x.getImageData(0, 0, cv.width, cv.height); x.strokeStyle = color; x.fillStyle = color;
      if (tool === "text") { var s = window.prompt(c.t("Text to add")); if (s) { x.font = "bold " + Math.max(24, cv.width / 25) + "px sans-serif"; x.fillText(s, start[0], start[1]); } start = null; } else if (tool === "pen") { x.beginPath(); x.moveTo(start[0], start[1]); } });
    cv.addEventListener("pointermove", function (e) { if (!start) return; var p = pt(e); if (tool === "pen") { x.lineTo(p[0], p[1]); x.stroke(); return; } x.putImageData(snap, 0, 0); x.beginPath();
      if (tool === "circle") { x.ellipse((start[0] + p[0]) / 2, (start[1] + p[1]) / 2, Math.abs(p[0] - start[0]) / 2, Math.abs(p[1] - start[1]) / 2, 0, 0, Math.PI * 2); x.stroke(); }
      else { x.moveTo(start[0], start[1]); x.lineTo(p[0], p[1]); var a = Math.atan2(p[1] - start[1], p[0] - start[0]), L = x.lineWidth * 4; x.lineTo(p[0] - L * Math.cos(a - .5), p[1] - L * Math.sin(a - .5)); x.moveTo(p[0], p[1]); x.lineTo(p[0] - L * Math.cos(a + .5), p[1] - L * Math.sin(a + .5)); x.stroke(); } });
    window.addEventListener("pointerup", function () { start = null; }); };
  img.src = src;
}
CTRL.photo = function (c) {
  var p = c.it.props || {}, max = +p.max || 3, thumbs = h("div", { class: "wab-thumbs" });
  var inp = h("input", { type: "file", accept: "image/*", capture: p.library ? null : "environment", multiple: max > 1, style: { display: "none" } });
  var b = h("button", { type: "button", class: "wab-btn", text: "\ud83d\udcf7 " + c.t("Take photo") });
  b.addEventListener("click", function () { if (c.ro()) return; if (c.test && !c.I.opts.realCamera) { sample(); return; } inp.click(); });
  function sample() { var cv = document.createElement("canvas"), url = ""; try { cv.width = 320; cv.height = 240; var x = cv.getContext("2d"); var g = x.createLinearGradient(0, 0, 320, 240); g.addColorStop(0, "#5B8DEF"); g.addColorStop(1, "#A6E3C8"); x.fillStyle = g; x.fillRect(0, 0, 320, 240); x.fillStyle = "#fff"; x.font = "bold 22px sans-serif"; x.fillText("Test photo " + ((c.get() || []).length + 1), 70, 128); url = cv.toDataURL("image/jpeg", .7); } catch (e) { url = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="320" height="240"><rect width="320" height="240" fill="#5B8DEF"/><text x="70" y="128" font-size="22" fill="#fff">Test photo</text></svg>'); }
    if (!/^data:image\/(jpeg|png|svg)/.test(url) || url.length < 30) url = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="320" height="240"><rect width="320" height="240" fill="#5B8DEF"/><text x="70" y="128" font-size="22" fill="#fff">Test photo</text></svg>');
    addPhotos([url]); }
  function addPhotos(urls) { gpsNow(c).then(function (g) { var a = (c.get() || []).slice(); urls.forEach(function (u) { if (a.length < max) a.push({ file: u, taken: isoZ(new Date()), gps: g ? { lat: g.lat, lng: g.lng } : null }); }); c.set(a); c.touch(); draw(); }); }
  inp.addEventListener("change", function () { var fs = Array.prototype.slice.call(inp.files || []); inp.value = "";
    Promise.all(fs.map(function (f) { return readFile(f).then(function (d) { return shrink(d, +p.px || 1600, .8, p.stamp ? F.fmtDate(new Date(), "mmm d, yyyy h:nn AM/PM") : ""); }); })).then(addPhotos); });
  function draw() { thumbs.innerHTML = ""; var a = c.get() || [];
    a.forEach(function (ph, i) { thumbs.appendChild(h("div", { class: "wab-thumb" }, [h("img", { src: ph.file, alt: "Photo " + (i + 1) }), h("button", { type: "button", text: "\u2715", "aria-label": c.t("Remove photo"), onclick: function () { if (c.ro()) return; var n = a.slice(); n.splice(i, 1); c.set(n.length ? n : null); draw(); } }),
      p.markup !== false ? h("button", { type: "button", class: "wab-mu", text: "\u270f", "aria-label": c.t("Mark up photo"), onclick: function () { markup(c, ph.file, function (u) { var n = (c.get() || []).slice(); n[i] = Object.assign({}, n[i], { file: u }); c.set(n); draw(); }); } }) : null])); });
    b.disabled = a.length >= max; b.textContent = "\ud83d\udcf7 " + (a.length ? c.t("Add photo") + " (" + a.length + "/" + max + ")" : c.t("Take photo")); }
  draw(); c.onUpd(draw); return h("div", {}, [b, inp, thumbs]);
};
CTRL.docscan = function (c) {
  var inp = h("input", { type: "file", accept: "image/*", capture: "environment", style: { display: "none" } }), out = h("div", { class: "wab-thumbs" }), b = h("button", { type: "button", class: "wab-btn", text: "\ud83d\udcc4 " + c.t("Scan document") });
  b.addEventListener("click", function () { if (!c.ro()) inp.click(); });
  inp.addEventListener("change", function () { var f = inp.files && inp.files[0]; inp.value = ""; if (!f) return; readFile(f).then(function (d) { return flatten(d); }).then(function (u) { c.set({ file: u, taken: isoZ(new Date()) }); draw(); }); });
  function flatten(d) { return new Promise(function (res) { var img = new Image(); img.onload = function () { try { var s = Math.min(1, 1800 / Math.max(img.width, img.height)), cv = document.createElement("canvas"); cv.width = img.width * s; cv.height = img.height * s; var x = cv.getContext("2d"); x.filter = "grayscale(1) contrast(1.6) brightness(1.1)"; x.drawImage(img, 0, 0, cv.width, cv.height); res(cv.toDataURL("image/jpeg", .8)); } catch (e) { res(d); } }; img.onerror = function () { res(d); }; img.src = d; }); }
  function draw() { out.innerHTML = ""; var v = c.get(); if (v && v.file) out.appendChild(h("div", { class: "wab-thumb", style: { width: "120px", height: "150px" } }, [h("img", { src: v.file, alt: "Scan" }), h("button", { type: "button", text: "\u2715", onclick: function () { if (!c.ro()) { c.set(null); draw(); } } })])); }
  draw(); return h("div", {}, [b, inp, out]);
};
function fileCtl(c, accept, icon, word, media) {
  var p = c.it.props || {}, multi = c.it.base === "file", inp = h("input", { type: "file", accept: accept || null, capture: media ? "environment" : null, multiple: multi, style: { display: "none" } }), list = h("div", {});
  var b = h("button", { type: "button", class: "wab-btn", text: icon + " " + c.t(word) }); b.addEventListener("click", function () { if (!c.ro()) inp.click(); });
  inp.addEventListener("change", function () { var fs = Array.prototype.slice.call(inp.files || []); inp.value = "";
    Promise.all(fs.map(function (f) { if (f.size > 25e6) { c.toast(f.name + ": " + c.t("files over 25 MB can't be added.")); return null; } return readFile(f).then(function (d) { return { file: d, name: f.name, size: f.size, type: f.type }; }); })).then(function (a) { a = a.filter(Boolean); if (!a.length) return;
      if (multi) c.set((c.get() || []).concat(a)); else { var m = a[0]; var el = document.createElement(media === "video" ? "video" : "audio"); el.preload = "metadata"; el.onloadedmetadata = function () { var v = c.get() || {}; v.seconds = Math.round(el.duration); c.set(Object.assign({}, v)); }; el.src = m.file; c.set({ file: m.file, name: m.name, seconds: null }); } c.touch(); draw(); }); });
  function draw() { list.innerHTML = ""; var v = c.get(), a = multi ? v || [] : v && v.file ? [v] : [];
    a.forEach(function (f, i) { list.appendChild(h("div", { class: "wab-file" }, [media === "video" ? h("video", { src: f.file, controls: true, style: { width: "160px", "border-radius": "8px" } }) : media === "audio" ? h("audio", { src: f.file, controls: true }) : h("span", { text: "\ud83d\udcce" }), h("span", { text: (f.name || word) + (f.seconds ? " (" + fmtDur(f.seconds, true) + ")" : "") }),
      h("button", { type: "button", class: "wab-ib", text: "\u2715", onclick: function () { if (c.ro()) return; if (multi) { var n = a.slice(); n.splice(i, 1); c.set(n.length ? n : null); } else c.set(null); draw(); } })])); }); }
  draw(); return h("div", {}, [b, inp, list]);
}
CTRL.file = function (c) { return fileCtl(c, (c.it.props || {}).accept, "\ud83d\udcce", "Attach file"); };
CTRL.video = function (c) { return fileCtl(c, "video/*", "\ud83c\udfa5", "Record video", "video"); };
CTRL.audio = function (c) {
  if (!window.MediaRecorder || !navigator.mediaDevices) return fileCtl(c, "audio/*", "\ud83c\udf99", "Record audio", "audio");
  var b = h("button", { type: "button", class: "wab-btn", text: "\ud83c\udf99 " + c.t("Record") }), list = h("div", {}), rec = null, t0 = 0, maxS = +((c.it.props || {}).maxSeconds || 120);
  b.addEventListener("click", function () {
    if (c.ro()) return; if (rec) { rec.stop(); return; }
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (st) { var ch = []; rec = new MediaRecorder(st); rec.ondataavailable = function (e) { ch.push(e.data); };
      rec.onstop = function () { st.getTracks().forEach(function (t) { t.stop(); }); var bl = new Blob(ch, { type: rec.mimeType || "audio/webm" }); var s = Math.round((Date.now() - t0) / 1000); rec = null; b.textContent = "\ud83c\udf99 " + c.t("Record again"); b.classList.remove("pri");
        var r = new FileReader(); r.onload = function () { c.set({ file: r.result, seconds: s, name: "Audio note" }); draw(); }; r.readAsDataURL(bl); };
      t0 = Date.now(); rec.start(); b.textContent = "\u23f9 " + c.t("Stop"); b.classList.add("pri"); setTimeout(function () { if (rec) rec.stop(); }, maxS * 1000); }, function () { c.toast(c.t("The microphone isn't available.")); });
  });
  function draw() { list.innerHTML = ""; var v = c.get(); if (v && v.file) list.appendChild(h("div", { class: "wab-file" }, [h("audio", { src: v.file, controls: true }), h("span", { text: fmtDur(v.seconds, true) }), h("button", { type: "button", class: "wab-ib", text: "\u2715", onclick: function () { if (!c.ro()) { c.set(null); draw(); } } })])); }
  draw(); return h("div", {}, [b, list]);
};
CTRL.voice = function (c) { var t = txt(c, "textarea"); var d = dictate(c, t, true); if (!d) return h("div", {}, [t, h("div", { class: "wab-help", text: c.t("Dictation isn't available in this browser, so type instead.") })]); d.classList.add("pri"); return h("div", { class: "wab-row", style: { "align-items": "flex-start" } }, [t, d]); };
function pad(c, cls, bg, onDone) {
  var cv = h("canvas", { class: "wab-pad " + cls }), ctx = null, drawing = false, dirty = false;
  function setup() { var r = cv.getBoundingClientRect(), dpr = window.devicePixelRatio || 1; if (!r.width) return false; cv.width = r.width * dpr; cv.height = r.height * dpr; try { ctx = cv.getContext("2d"); } catch (e) { ctx = null; } if (!ctx) return false; ctx.scale(dpr, dpr); ctx.lineWidth = 2.6; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.strokeStyle = "#111";
    var v = c.get(); var src = v && v.file || bg; if (src) { var im = new Image(); im.onload = function () { ctx.drawImage(im, 0, 0, r.width, r.height); }; im.src = src; } return true; }
  function pt(e) { var r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
  cv.addEventListener("pointerdown", function (e) { if (c.ro()) return; if (!ctx && !setup()) return; drawing = true; dirty = true; var p = pt(e); ctx.beginPath(); ctx.moveTo(p[0], p[1]); try { cv.setPointerCapture(e.pointerId); } catch (er) { } e.preventDefault(); });
  cv.addEventListener("pointermove", function (e) { if (!drawing) return; var p = pt(e); ctx.lineTo(p[0], p[1]); ctx.stroke(); });
  cv.addEventListener("pointerup", function () { if (!drawing) return; drawing = false; try { onDone(cv.toDataURL("image/png")); } catch (e) { } });
  setTimeout(function () { if (!ctx) setup(); }, 60);
  return { cv: cv, clear: function () { if (ctx) { ctx.clearRect(0, 0, cv.width, cv.height); var r = cv.getBoundingClientRect(); if (bg) { var im = new Image(); im.onload = function () { ctx.drawImage(im, 0, 0, r.width, r.height); }; im.src = bg; } } dirty = false; } };
}
CTRL.signature = function (c) {
  var p = c.it.props || {}, nm = h("input", { class: "wab-in", placeholder: c.t("Name of the person signing"), autocomplete: "name" }), stamp = h("div", { class: "wab-alt" });
  var pd = pad(c, "", null, function (u) { c.set({ file: u, name: nm.value || (c.get() || {}).name || "", signed: isoZ(new Date()) }); c.touch(); draw(); });
  nm.value = (c.get() || {}).name || ""; nm.addEventListener("input", function () { var v = c.get(); if (v) c.set(Object.assign({}, v, { name: nm.value }), { typing: true }); });
  function draw() { var v = c.get(); stamp.textContent = v && v.signed ? c.t("Signed") + " " + show({ base: "timestamp" }, v.signed) : c.t("Sign with a finger or mouse"); }
  draw();
  return h("div", {}, [pd.cv, h("div", { class: "wab-row", style: { "margin-top": "6px" } }, [p.showName === false ? h("span", { style: { flex: "1" } }) : nm, h("button", { type: "button", class: "wab-btn", text: c.t("Clear"), onclick: function () { if (!c.ro()) { pd.clear(); c.set(null); draw(); } } })]), stamp]);
};
CTRL.sketch = function (c) { var pd = pad(c, "sk", (c.it.props || {}).bg || null, function (u) { c.set({ file: u }); }); return h("div", {}, [pd.cv, h("div", { class: "wab-row", style: { "margin-top": "6px", "justify-content": "flex-end" } }, [h("button", { type: "button", class: "wab-btn", text: c.t("Clear"), onclick: function () { if (!c.ro()) { pd.clear(); c.set(null); } } })])]); };
/* ---- barcode scanning: the browser's own BarcodeDetector where it has one (Chrome on Android), otherwise the bundled ZXing decoder (iPhone, iPad, desktop) ---- */
var BC_ALL = "qr_code,code_128,code_39,code_93,codabar,itf,ean_13,ean_8,upc_a,upc_e,data_matrix,pdf417";
var ZX_FMT = { qr_code: "QR_CODE", code_128: "CODE_128", code_39: "CODE_39", code_93: "CODE_93", codabar: "CODABAR", itf: "ITF", ean_13: "EAN_13", ean_8: "EAN_8", upc_a: "UPC_A", upc_e: "UPC_E", data_matrix: "DATA_MATRIX", pdf417: "PDF_417", aztec: "AZTEC" };
var ZX_P = null;
function zxLoad() {
  if (window.ZXing && window.ZXing.MultiFormatReader) return Promise.resolve(window.ZXing);
  if (ZX_P) return ZX_P;
  if (typeof ZX64 !== "string" || !ZX64) return Promise.reject(new Error("no decoder"));
  var bin = atob(ZX64), u8 = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
  var txt = window.WAB_UNGZIP ? Promise.resolve(window.WAB_UNGZIP(u8)) : typeof DecompressionStream !== "undefined" ? new Response(new Blob([u8]).stream().pipeThrough(new DecompressionStream("gzip"))).text() : Promise.reject(new Error("no gzip"));
  ZX_P = txt.then(function (src) { var sc = document.createElement("script"); sc.textContent = src; (document.head || document.documentElement).appendChild(sc); sc.remove(); if (!window.ZXing) throw new Error("decoder failed"); return window.ZXing; });
  ZX_P.catch(function () { ZX_P = null; });
  return ZX_P;
}
function zxReader(Z, fm) {
  var r = new Z.MultiFormatReader(), hints = new Map(), list = fm.map(function (f) { return Z.BarcodeFormat[ZX_FMT[f]]; }).filter(function (x) { return x !== undefined; });
  if (list.length) hints.set(Z.DecodeHintType.POSSIBLE_FORMATS, list); hints.set(Z.DecodeHintType.TRY_HARDER, true); r.setHints(hints); return r;
}
function zxName(Z, f) { var n = Z.BarcodeFormat[f]; for (var k in ZX_FMT) if (ZX_FMT[k] === n) return k; return String(n || "").toLowerCase(); }
/* VIN: 17 characters, no I, O or Q, with the North American check digit in place 9 */
var VIN_V = { A: 1, B: 2, C: 3, D: 4, E: 5, F: 6, G: 7, H: 8, J: 1, K: 2, L: 3, M: 4, N: 5, P: 7, R: 9, S: 2, T: 3, U: 4, V: 5, W: 6, X: 7, Y: 8, Z: 9 }, VIN_W = [8, 7, 6, 5, 4, 3, 2, 10, 0, 9, 8, 7, 6, 5, 4, 3, 2];
function vinClean(s, fmt) { s = String(s || "").toUpperCase().replace(/[^A-Z0-9]/g, ""); if (s.length === 18 && /^[IQ]/.test(s)) s = s.slice(1); return s; }
function vinCheck(s) {
  s = String(s || "").toUpperCase(); if (s.length !== 17) return { ok: false, why: "A VIN has 17 characters; this has " + s.length + "." };
  if (/[IOQ]/.test(s)) return { ok: false, why: "A VIN never uses the letters I, O or Q." };
  if (!/^[A-Z0-9]{17}$/.test(s)) return { ok: false, why: "A VIN has only letters and numbers." };
  var sum = 0; for (var i = 0; i < 17; i++) { var ch = s.charAt(i), v = /[0-9]/.test(ch) ? +ch : VIN_V[ch]; sum += v * VIN_W[i]; }
  var cd = sum % 11, want = cd === 10 ? "X" : String(cd);
  return s.charAt(8) === want ? { ok: true } : { ok: false, soft: true, why: "The check digit doesn't match (expected " + want + " in place 9). Check the VIN; some cars made outside North America don't use one." };
}
function isVinItem(it) { var pv = (it.props || {}).vin; if (pv === true || pv === "true") return true; if (pv === false || pv === "false") return false; return /\bvin\b/i.test(String(it.label || "") + " " + String(it.name || "")) || /^vin($|[A-Z_0-9])/i.test(String(it.name || "")); }
/* VIN lookup: NHTSA's free vPIC decoder (no key) fills the vehicle fields, and NHTSA's recalls list counts recalls for that year, make and model */
var VIN_URL = "https://vpic.nhtsa.dot.gov/api/vehicles/DecodeVinValues/{vin}?format=json", RECALL_URL = "https://api.nhtsa.gov/recalls/recallsByVehicle?make={make}&model={model}&modelYear={year}";
var VIN_KEYS = [["ModelYear", "Year"], ["Make", "Make"], ["Model", "Model"], ["Trim", "Trim"], ["BodyClass", "Body style"], ["VehicleType", "Vehicle type"], ["EngineCylinders", "Cylinders"], ["DisplacementL", "Engine size (L)"], ["FuelTypePrimary", "Fuel"], ["DriveType", "Drive"], ["TransmissionStyle", "Transmission"], ["Doors", "Doors"], ["GVWR", "Weight class (GVWR)"], ["PlantCountry", "Built in"], ["Manufacturer", "Manufacturer"], ["Recalls", "Model recalls"], ["RecallList", "Recall campaigns"]];
var VIN_SAMPLE = { vin: "1HGCM82633A004352", v: { ModelYear: "2003", Make: "HONDA", Model: "Accord", Trim: "EX-V6", BodyClass: "Coupe", VehicleType: "PASSENGER CAR", EngineCylinders: "6", DisplacementL: "2.998832712", FuelTypePrimary: "Gasoline", DriveType: "", TransmissionStyle: "Automatic", Doors: "2", GVWR: "Class 1C: 4,001 - 5,000 lb (1,814 - 2,268 kg)", PlantCountry: "UNITED STATES (USA)", Manufacturer: "AMERICAN HONDA MOTOR CO., INC.", Recalls: 24, RecallList: "Saved sample: 24 recalls are listed by NHTSA for the 2003 Honda Accord." } };
function getJSON(url) { var f = (window.WAB_FETCH || window.fetch); if (!f) return Promise.reject(new Error("offline")); return f(url, { headers: { Accept: "application/json" } }).then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); }); }
function vinLookup(vin, wantRecalls) {
  return getJSON(VIN_URL.replace("{vin}", encodeURIComponent(vin))).then(function (j) {
    var r = (j && j.Results && j.Results[0]) || {}, out = {};
    VIN_KEYS.forEach(function (k) { if (k[0] in r) out[k[0]] = r[k[0]]; });
    if (!r.Make && !r.Model) { var e = new Error(r.ErrorText || "NHTSA couldn't read this VIN."); e.decode = true; e.none = true; throw e; }
    if (!wantRecalls || !r.Make || !r.Model || !r.ModelYear) return out;
    return getJSON(RECALL_URL.replace("{make}", encodeURIComponent(r.Make)).replace("{model}", encodeURIComponent(r.Model)).replace("{year}", encodeURIComponent(r.ModelYear))).then(function (rj) {
      var list = (rj && (rj.results || rj.Results)) || []; out.Recalls = typeof rj.Count === "number" ? rj.Count : list.length;
      out.RecallList = list.slice(0, 25).map(function (x) { return [x.NHTSACampaignNumber, x.Component].filter(Boolean).join(" \u00b7 "); }).filter(Boolean).join("\n") + (list.length > 25 ? "\n+" + (list.length - 25) + " more" : "");
      return out;
    }, function () { return out; });
  });
}
CTRL.barcode = function (c) {
  var inp = h("input", { class: "wab-in", placeholder: c.t("Scan or type the code"), autocapitalize: "off", spellcheck: "false" }), cam = h("div", {}), stream = null, live = false, vin = isVinItem(c.it);
  var msg = h("div", { class: "wab-bcmsg", role: "status", style: { display: "none" } });
  if (vin) { inp.setAttribute("autocapitalize", "characters"); inp.setAttribute("maxlength", "18"); inp.placeholder = c.t("Scan or type the 17-character VIN"); }
  function note() { var t = inp.value.trim(); if (!vin || !t) { msg.style.display = "none"; return; } var r = vinCheck(t); msg.textContent = r.ok ? "\u2714 " + c.t("VIN looks right") : "\u26a0 " + c.t(r.why); msg.className = "wab-bcmsg " + (r.ok ? "ok" : "warn"); msg.style.display = ""; }
  function put(text, format) { if (vin) text = vinClean(text, format); inp.value = text; c.set(text ? { text: text, format: format } : null); note(); }
  inp.value = (c.get() || {}).text || ""; inp.addEventListener("input", function () { var v = vin ? inp.value.toUpperCase() : inp.value; if (vin && v !== inp.value) inp.value = v; c.set(v ? { text: v, format: "typed" } : null, { typing: true }); if (vin && v.length >= 17) note(); else msg.style.display = "none"; });
  inp.addEventListener("change", function () { if (vin) { var v = vinClean(inp.value); if (v !== inp.value) put(v, "typed"); else note(); } });
  c.onUpd(function () { if ((c.I.shadow || document).activeElement !== inp) inp.value = (c.get() || {}).text || ""; });
  function stop() { live = false; if (stream) stream.getTracks().forEach(function (t) { t.stop(); }); stream = null; cam.innerHTML = ""; }
  function found(text, format) { put(text, format); c.touch(); beep(); stop(); if (vin) { var r = vinCheck(inp.value); if (!r.ok) c.toast(c.t(r.why)); } }
  var b = h("button", { type: "button", class: "wab-ib pri", text: "\ud83d\udcf7", title: c.t("Scan") });
  b.addEventListener("click", function () {
    if (c.ro()) return; if (live) { stop(); return; }
    if (c.test && !c.I.opts.realCamera) { var S = vin ? [VIN_SAMPLE.vin] : c.I.opts.sampleCodes || ["LOT-2026-1142", "0123456789012", "PO-55871"]; var s = S[Math.floor(Math.random() * S.length)]; put(s, "sample"); c.touch(); c.toast(c.t("Test scan") + ": " + s); return; }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { c.toast(c.t("The camera isn't available here, so type the code.")); inp.focus(); return; }
    var fm = ((c.it.props || {}).formats || BC_ALL).split(",").map(function (x) { return x.trim(); }).filter(Boolean);
    var native = Promise.resolve(null);
    if ("BarcodeDetector" in window) native = Promise.resolve(window.BarcodeDetector.getSupportedFormats ? window.BarcodeDetector.getSupportedFormats() : fm).then(function (sup) { var use = fm.filter(function (f) { return sup.indexOf(f) >= 0; }); return use.length ? new window.BarcodeDetector({ formats: use }) : null; }).catch(function () { return null; });
    navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment", width: { ideal: 1280 }, height: { ideal: 720 } } }).then(function (st) {
      stream = st; live = true; var v = h("video", { autoplay: true, playsinline: true, muted: true }); v.setAttribute("playsinline", ""); v.muted = true; v.srcObject = st; cam.innerHTML = ""; cam.appendChild(h("div", { class: "wab-cam" }, [v, h("div", { class: "wab-scanline" })]));
      try { var pl = v.play(); if (pl && pl.catch) pl.catch(function () { }); } catch (e) { }
      native.then(function (det) {
        if (det) { (function loop() { if (!live) return; det.detect(v).then(function (r) { if (r && r.length) found(r[0].rawValue, r[0].format); else setTimeout(loop, 200); }).catch(function () { setTimeout(loop, 400); }); })(); return; }
        zxLoad().then(function (Z) {
          var rd = zxReader(Z, fm), cv = document.createElement("canvas"), cx = cv.getContext("2d", { willReadFrequently: true });
          (function loop() { if (!live) return;
            if (v.videoWidth) { var sc = Math.min(1, 1280 / v.videoWidth); cv.width = Math.round(v.videoWidth * sc); cv.height = Math.round(v.videoHeight * sc); cx.drawImage(v, 0, 0, cv.width, cv.height);
              try { var res = rd.decode(new Z.BinaryBitmap(new Z.HybridBinarizer(new Z.HTMLCanvasElementLuminanceSource(cv)))); if (res) { found(res.getText(), zxName(Z, res.getBarcodeFormat())); return; } } catch (e) { } }
            setTimeout(loop, 220); })();
        }, function () { stop(); c.toast(c.t("This browser can't scan codes, so type the code.")); inp.focus(); });
      });
    }, function () { c.toast(c.t("The camera isn't available.")); });
  });
  note();
  return h("div", {}, [h("div", { class: "wab-row" }, [inp, b]), cam, msg]);
};
CTRL.gps = function (c) {
  var out = h("div", { class: "wab-ro wab-blank", style: { flex: "1" } }), b = h("button", { type: "button", class: "wab-btn pri", text: "\ud83d\udccd " + c.t("Get location") });
  function draw() { var v = c.get(); out.textContent = v ? show(c.it, v) + (v.accuracy ? "  \u00b1" + v.accuracy + " m" : "") : c.t("No location yet"); out.classList.toggle("wab-blank", !v); }
  b.addEventListener("click", function () { if (c.ro()) return; b.disabled = true; b.textContent = c.t("Finding\u2026"); gpsNow(c).then(function (g) { b.disabled = false; b.textContent = "\ud83d\udccd " + c.t("Get location");
    if (!g) { c.toast(c.t("Location isn't available. Check that location is allowed.")); return; } var need = +((c.it.props || {}).accuracy || 0); if (need && g.accuracy > need) c.toast(c.t("Location is rough") + " (\u00b1" + g.accuracy + " m)."); c.set(g); c.touch(); draw(); }); });
  draw(); c.onUpd(draw); return h("div", { class: "wab-row" }, [out, b]);
};
CTRL.mappin = function (c) {
  var la = h("input", { class: "wab-in", inputmode: "decimal", placeholder: c.t("Latitude") }), ln = h("input", { class: "wab-in", inputmode: "decimal", placeholder: c.t("Longitude") }), v = c.get() || {};
  la.value = v.lat === undefined ? "" : v.lat; ln.value = v.lng === undefined ? "" : v.lng;
  function upd() { c.set(la.value && ln.value ? { lat: +la.value, lng: +ln.value } : null, { typing: true }); } la.addEventListener("input", upd); ln.addEventListener("input", upd);
  var b = h("button", { type: "button", class: "wab-ib", text: "\ud83d\udccd", title: c.t("Use my location"), onclick: function () { gpsNow(c).then(function (g) { if (g) { la.value = g.lat; ln.value = g.lng; upd(); } }); } });
  return h("div", { class: "wab-row" }, [la, ln, b]);
};
function withItem(c, extra) { var c2 = Object.assign({}, c); c2.it = Object.assign({}, c.it, extra); return c2; }
CTRL.person = function (c) { return CTRL.list(withItem(c, { look: "search", props: Object.assign({ other: true }, c.it.props) })); };
CTRL.asset = function (c) { return CTRL.list(withItem(c, { look: c.it.look || ((c.it.options || []).length > 8 ? "search" : "dropdown") })); };
CTRL.dept = CTRL.asset;
CTRL.curuser = function (c) { var out = h("div", { class: "wab-ro" }); function draw() { out.textContent = c.get() || c.t("Filled in automatically"); } draw(); c.onUpd(draw); return out; };
CTRL.passfail = function (c) {
  var p = c.it.props || {}, opts = [["pass", c.t("Pass"), "\u2714", "var(--wok)"], ["fail", c.t("Fail"), "\u2716", "var(--wbad)"]].concat(p.allowNA === false ? [] : [["na", "N/A", "\u2013", "#80868B"]]);
  var sg = h("div", { class: "wab-seg" }), fu = h("div", { class: "wab-fu", style: { display: "none" } }), note = h("textarea", { class: "wab-in", rows: 2, placeholder: c.t("What failed?") });
  var phc = { it: { base: "photo", props: { max: 2 } }, I: c.I, get: function () { return (c.get() || {}).photo || null; }, set: function (v) { c.set(Object.assign({}, c.get() || {}, { photo: v })); }, ro: c.ro, t: c.t, touch: c.touch, toast: c.toast, onUpd: function () { }, test: c.test };
  note.addEventListener("input", function () { c.set(Object.assign({}, c.get() || {}, { note: note.value }), { typing: true }); });
  function draw() { sg.innerHTML = ""; var v = c.get() || {}; opts.forEach(function (o) { sg.appendChild(h("button", { type: "button", class: v.result === o[0] ? "on" : "", style: { "--oc": o[3] }, onclick: function () { if (c.ro()) return; var n = Object.assign({}, c.get() || {}); n.result = n.result === o[0] ? null : o[0]; c.set(n.result ? n : null); c.touch(); draw(); } }, [h("span", { text: o[2] }), o[1]])); });
    var fail = v.result === "fail" && p.onFail !== "none"; fu.style.display = fail ? "" : "none"; note.value = v.note || ""; }
  fu.appendChild(h("label", { text: p.onFail === "photo" ? c.t("Photo of the problem") : c.t("Note (required on fail)") }));
  if (p.onFail !== "photo") fu.appendChild(note); if (p.onFail === "photo" || p.onFail === "both") fu.appendChild(CTRL.photo(phc));
  draw(); c.onUpd(draw); return h("div", {}, [sg, fu]);
};
CTRL.checkitem = function (c) {
  var p = c.it.props || {}, row = h("div", { class: "wab-row" }), note = h("input", { class: "wab-in", placeholder: c.t("Note (optional)") });
  function draw() { row.innerHTML = ""; var v = c.get() || {};
    row.appendChild(h("button", { type: "button", class: "wab-opt chk" + (v.result === "done" ? " on" : ""), style: { width: "auto", flex: "1", "--oc": "var(--wok)" }, onclick: function () { if (c.ro()) return; var n = Object.assign({}, c.get() || {}); n.result = n.result === "done" ? null : "done"; c.set(n.result ? n : null); c.touch(); draw(); } }, [h("span", { class: "wab-mk" }), h("span", { text: c.t("Done") })]));
    if (p.allowNA !== false) row.appendChild(h("button", { type: "button", class: "wab-chip" + (v.result === "na" ? " on" : ""), text: "N/A", onclick: function () { if (c.ro()) return; var n = Object.assign({}, c.get() || {}); n.result = n.result === "na" ? null : "na"; c.set(n.result ? n : null); draw(); } })); }
  note.value = (c.get() || {}).note || ""; note.addEventListener("input", function () { c.set(Object.assign({}, c.get() || {}, { note: note.value }), { typing: true }); });
  draw(); return h("div", {}, [row, p.note === false ? null : h("div", { style: { "margin-top": "6px" } }, [note])]);
};
CTRL.ack = function (c) {
  var p = c.it.props || {}, b = h("button", { type: "button", class: "wab-opt chk" });
  function draw() { var v = c.get(); b.className = "wab-opt chk" + (v && v.agreed ? " on" : ""); b.innerHTML = ""; b.appendChild(h("span", { class: "wab-mk" })); b.appendChild(h("span", { text: fillTokens(c.I, p.statement || c.t("I agree."), c.chain) })); }
  b.addEventListener("click", function () { if (c.ro()) return; var v = c.get(); c.set(v && v.agreed ? null : { agreed: true, at: isoZ(new Date()), user: c.I.user || "" }); c.touch(); draw(); });
  draw(); c.onUpd(draw); return b;
};
CTRL.corrective = function (c) {
  var p = c.it.props || {}, v0 = c.get() || {};
  var act = h("textarea", { class: "wab-in", rows: 2, placeholder: c.t("What will be done") }), own = h("select", { class: "wab-in" }, [h("option", { value: "", text: c.t("Owner\u2026") })].concat((c.it.options || []).map(function (o) { return h("option", { value: o.value, text: o.label }); })));
  var due = h("input", { class: "wab-in", type: "date" }), stt = h("select", { class: "wab-in" }, ["Open", "In progress", "Done"].map(function (s) { return h("option", { value: s, text: c.t(s) }); }));
  act.value = v0.action || ""; own.value = v0.owner || ""; stt.value = v0.status || "Open"; var dd = new Date(); dd.setDate(dd.getDate() + (+p.days || 7)); due.value = v0.due || isoDate(dd);
  function upd() { c.set(act.value || own.value ? { action: act.value, owner: own.value, due: due.value, status: stt.value } : null, { typing: true }); }
  [act, own, due, stt].forEach(function (e) { e.addEventListener("input", upd); e.addEventListener("change", upd); });
  return h("div", {}, [act, h("div", { class: "wab-cols", style: { "margin-top": "8px" } }, [own, due, stt])]);
};
CTRL.formula = function (c) {
  var out = h("div", { class: "wab-ro" });
  function draw() { var v = c.get(), s = show(c.it, v, c.I.lang), err = c.I.ferr && c.I.ferr[c.it.id]; out.textContent = s || (c.I.design && err ? "\u26a0 " + err : c.t("Worked out from other answers")); out.classList.toggle("wab-blank", !s); out.title = c.it.formula || ""; }
  draw(); c.onUpd(draw); return out;
};
CTRL.lookup = CTRL.formula;
CTRL.autoid = function (c) { var out = h("div", { class: "wab-ro" }); function draw() { out.textContent = c.get() || c.t("Made when the record starts"); } draw(); c.onUpd(draw); return out; };
CTRL.created = function (c) { var out = h("div", { class: "wab-ro wab-blank" }); function draw() { var v = c.get(); out.textContent = v ? show(c.it, v) : c.t("Filled in when sent"); } draw(); c.onUpd(draw); return out; };
CTRL.hidden = function (c) { return h("div", { class: "wab-ro wab-blank", text: c.t("Hidden value") + ": " + (c.get() === undefined || c.get() === null ? "" : c.get()) }); };

/* ===== Lookups: a field's value is sent to one free public source (no key), and the answer fills nearby fields =====
   Rules every lookup keeps: only the value itself is sent; nothing is sent while designing; the fields stay editable;
   when the source can't be reached the app says so and people type the details in. */
var LK = {};
function lkGet(url, o) {
  o = o || {}; var f = window.WAB_FETCH || window.fetch; if (!f) return Promise.reject(new Error("offline"));
  return f(url, { headers: { Accept: o.accept || "application/json" } }).then(function (r) {
    if (r.status === 404 && o.none404) return o.none404;
    if (!r.ok) { var e = new Error("HTTP " + r.status); if (r.status === 404 || r.status === 400) e.none = true; throw e; } return r.json();
  });
}
/* a source that answers browsers only as a script (JSONP), like the Census geocoder */
var LKJ = 0;
function lkJsonp(url) {
  if (window.WAB_FETCH) return lkGet(url + "&format=json");
  return new Promise(function (ok, no) {
    if (typeof document === "undefined" || !document.head) return no(new Error("offline"));
    var cb = "wabLk" + Date.now().toString(36) + (++LKJ), sc = document.createElement("script"), t = setTimeout(function () { done(); no(new Error("timeout")); }, 15000);
    function done() { clearTimeout(t); try { delete window[cb]; } catch (e) { window[cb] = undefined; } if (sc.parentNode) sc.parentNode.removeChild(sc); }
    window[cb] = function (j) { done(); ok(j); };
    sc.onerror = function () { done(); no(new Error("offline")); };
    sc.src = url + "&format=jsonp&callback=" + cb; document.head.appendChild(sc);
  });
}
function lkNone(msg) { var e = new Error(msg || "nothing found"); e.none = true; return e; }
function lkStr(v) { return v === null || v === undefined ? "" : String(v).trim(); }
function lkLatLng(v) { if (!v || typeof v !== "object") return null; var la = +v.lat, ln = v.lng !== undefined ? +v.lng : +v.lon; if (isNaN(la) || isNaN(ln) || (!la && !ln)) return null; return { lat: Math.round(la * 1e5) / 1e5, lng: Math.round(ln * 1e5) / 1e5 }; }
function lkText(v) { if (v === null || v === undefined) return ""; if (typeof v === "object") return lkStr(v.text !== undefined ? v.text : v.value !== undefined ? v.value : ""); return lkStr(v); }
function lkAddr(v) { if (!v) return ""; if (typeof v === "string") return lkStr(v); return [v.street, v.city, [v.region, v.postal].filter(Boolean).join(" ")].map(lkStr).filter(Boolean).join(", "); }
function cToF(c) { return c === null || c === undefined || isNaN(+c) ? "" : Math.round(+c * 9 / 5 + 32); }
function kmhToMph(k) { return k === null || k === undefined || isNaN(+k) ? "" : Math.round(+k * 0.621371); }
function compass(d) { if (d === null || d === undefined || isNaN(+d)) return ""; return ["N", "NE", "E", "SE", "S", "SW", "W", "NW"][Math.round(((+d % 360) + 360) % 360 / 45) % 8]; }

/* Vehicle: NHTSA vPIC (decoder) and NHTSA recalls */
LK.vin = { name: "Vehicle details from the VIN", src: "NHTSA", from: "barcode text code",
  prep: function (v) { var s = vinClean(lkText(v)), r = vinCheck(s); return r.ok || r.soft ? s : null; }, auto: function () { return true; },
  keys: VIN_KEYS, sum: function (o) { return [o.ModelYear, o.Make, o.Model, o.Trim].filter(Boolean).join(" "); },
  run: function (q, want) { return vinLookup(q, want.Recalls || want.RecallList); }, sample: VIN_SAMPLE };

/* ZIP code: Zippopotam.us */
LK.zip = { name: "City and state from a ZIP code", src: "Zippopotam.us", from: "text code integer address",
  prep: function (v) { var s = typeof v === "object" && v ? lkStr(v.postal) : lkText(v); var m = s.match(/^(\d{5})(-?\d{4})?$/); return m ? m[1] : null; }, auto: function () { return true; },
  keys: [["City", "City", "text"], ["State", "State", "text"], ["StateCode", "State code", "text"], ["Latitude", "Latitude", "number"], ["Longitude", "Longitude", "number"]],
  sum: function (o) { return o.City + ", " + o.StateCode; },
  run: function (q) { return lkGet("https://api.zippopotam.us/us/" + q).then(function (j) { var p = j && j.places && j.places[0]; if (!p) throw lkNone(); return { City: p["place name"], State: p.state, StateCode: p["state abbreviation"], Latitude: p.latitude, Longitude: p.longitude }; }); },
  sample: { vin: "60601", v: { City: "Chicago", State: "Illinois", StateCode: "IL", Latitude: "41.8858", Longitude: "-87.6181" } } };

/* Street address to map position and county: US Census geocoder */
LK.geocode = { name: "Map position and county from an address", src: "US Census Bureau", from: "address text textarea",
  prep: function (v) { var s = lkAddr(v); return s.length >= 8 && /\d/.test(s) ? s : null; }, auto: function () { return false; },
  keys: [["Latitude", "Latitude", "number"], ["Longitude", "Longitude", "number"], ["MatchedAddress", "Matched address", "text"], ["County", "County", "text"], ["Tract", "Census tract", "text"]],
  sum: function (o) { return o.MatchedAddress; },
  run: function (q) {
    return lkJsonp("https://geocoding.geo.census.gov/geocoder/geographies/onelineaddress?address=" + encodeURIComponent(q) + "&benchmark=Public_AR_Current&vintage=Current_Current&layers=Counties,Census%20Tracts").then(function (j) {
      var m = j && j.result && j.result.addressMatches && j.result.addressMatches[0]; if (!m) throw lkNone();
      var g = m.geographies || {}, co = (g.Counties || [])[0] || {}, tr = (g["Census Tracts"] || [])[0] || {};
      return { Latitude: m.coordinates && m.coordinates.y, Longitude: m.coordinates && m.coordinates.x, MatchedAddress: m.matchedAddress, County: co.NAME || co.BASENAME || "", Tract: tr.NAME || tr.TRACT || "" };
    });
  } };

/* GPS to nearest street address: OpenStreetMap Nominatim, one request when the location is captured */
LK.place = { name: "Nearest address from a GPS point", src: "OpenStreetMap (Nominatim)", from: "gps mappin",
  prep: function (v) { var p = lkLatLng(v); return p ? p.lat + "," + p.lng : null; }, auto: function () { return true; }, minGap: 1100,
  keys: [["Address", "Nearest address", "text"], ["Street", "Street", "text"], ["City", "City", "text"], ["County", "County", "text"], ["State", "State", "text"], ["Zip", "ZIP code", "text"]],
  sum: function (o) { return o.Address; },
  run: function (q) { var p = q.split(",");
    return lkGet("https://nominatim.openstreetmap.org/reverse?format=jsonv2&addressdetails=1&zoom=18&lat=" + p[0] + "&lon=" + p[1]).then(function (j) {
      if (!j || j.error || !j.address) throw lkNone(); var a = j.address;
      var street = [a.house_number, a.road].filter(Boolean).join(" "), city = a.city || a.town || a.village || a.hamlet || a.suburb || "";
      return { Address: [street, city, [a.state, a.postcode].filter(Boolean).join(" ")].filter(Boolean).join(", ") || j.display_name, Street: street, City: city, County: a.county || "", State: a.state || "", Zip: a.postcode || "" };
    }); } };

/* Weather now at a GPS point: National Weather Service (US) */
LK.weather = { name: "Weather now at the location", src: "National Weather Service", from: "gps mappin",
  prep: LK.place.prep, auto: function () { return true; },
  keys: [["Summary", "Weather", "text"], ["TempF", "Temperature (\u00b0F)", "integer"], ["FeelsF", "Feels like (\u00b0F)", "integer"], ["Humidity", "Humidity (%)", "integer"], ["WindMph", "Wind (mph)", "integer"], ["WindDir", "Wind from", "text"], ["GustMph", "Gusts (mph)", "integer"], ["Observed", "Observed at", "text"]],
  sum: function (o) { return o.Summary; },
  run: function (q) { var g = { accept: "application/geo+json" };
    return lkGet("https://api.weather.gov/points/" + q, g).then(function (pt) {
      var st = pt && pt.properties && pt.properties.observationStations; if (!st) throw lkNone("outside the US");
      return lkGet(st, g).then(function (sj) { var f = sj && sj.features && sj.features[0], id = f && f.properties && f.properties.stationIdentifier; if (!id) throw lkNone();
        return lkGet("https://api.weather.gov/stations/" + id + "/observations/latest", g).then(function (oj) {
          var p = (oj && oj.properties) || {}, val = function (k) { return p[k] && p[k].value; }, t = cToF(val("temperature")), fl = val("heatIndex") !== null && val("heatIndex") !== undefined ? cToF(val("heatIndex")) : val("windChill") !== null && val("windChill") !== undefined ? cToF(val("windChill")) : t;
          var w = kmhToMph(val("windSpeed")), d = compass(val("windDirection")), hu = val("relativeHumidity") === null || val("relativeHumidity") === undefined ? "" : Math.round(val("relativeHumidity"));
          var when = p.timestamp ? new Date(p.timestamp) : null;
          return { Summary: [p.textDescription, t !== "" ? t + "\u00b0F" : "", w !== "" ? "wind " + w + " mph" + (d ? " " + d : "") : "", hu !== "" ? hu + "% humidity" : ""].filter(Boolean).join(", "), TempF: t, FeelsF: fl, Humidity: hu, WindMph: w, WindDir: d, GustMph: kmhToMph(val("windGust")), Observed: when ? when.toLocaleString([], { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }) + " (" + id + ")" : id };
        }); });
    }); } };

/* Ground elevation at a GPS point: USGS Elevation Point Query Service */
LK.elev = { name: "Ground elevation at the location", src: "USGS", from: "gps mappin",
  prep: LK.place.prep, auto: function () { return true; },
  keys: [["ElevationFt", "Elevation (ft)", "number"]],
  sum: function (o) { return o.ElevationFt + " ft"; },
  run: function (q) { var p = q.split(",");
    return lkGet("https://epqs.nationalmap.gov/v1/json?x=" + p[1] + "&y=" + p[0] + "&units=Feet&wkid=4326&includeDate=false").then(function (j) { var v = j && +j.value; if (!j || isNaN(v) || v < -1000) throw lkNone(); return { ElevationFt: Math.round(v * 10) / 10 }; }); } };

/* Packaged food from its UPC or EAN barcode: Open Food Facts */
LK.product = { name: "Food product from its barcode", src: "Open Food Facts", from: "barcode code text",
  prep: function (v) { var s = lkText(v).replace(/\D/g, ""); return /^(\d{8}|\d{12,14})$/.test(s) ? s : null; }, auto: function () { return true; },
  keys: [["Product", "Product", "text"], ["Brand", "Brand", "text"], ["Size", "Package size", "text"], ["Category", "Category", "text"], ["Allergens", "Allergens", "text"]],
  sum: function (o) { return [o.Brand, o.Product].filter(Boolean).join(" "); },
  run: function (q) { return lkGet("https://world.openfoodfacts.org/api/v2/product/" + q + ".json?fields=product_name,brands,quantity,categories,allergens_tags").then(function (j) {
    var p = j && j.status === 1 && j.product; if (!p) throw lkNone();
    var tidy = function (a) { return (a || []).map(function (x) { return String(x).replace(/^[a-z]{2}:/, "").replace(/-/g, " "); }).join(", "); };
    return { Product: p.product_name || "", Brand: p.brands || "", Size: p.quantity || "", Category: lkStr(p.categories).split(",").slice(-1)[0].trim(), Allergens: tidy(p.allergens_tags) };
  }); },
  sample: { vin: "3017620422003", v: { Product: "Nutella", Brand: "Ferrero", Size: "400 g", Category: "Hazelnut spreads", Allergens: "milk, nuts, soybeans" } } };

/* Medicines by NDC: openFDA drug labels directory */
function ndcForms(s) { var d = s.replace(/\D/g, ""), out = []; if (/-/.test(s)) out.push(s.split("-").slice(0, 2).join("-"));
  if (d.length === 12 && /^3/.test(d)) d = d.slice(1, 11); if (d.length === 11) out.push(d.slice(0, 5) + "-" + d.slice(5, 9)); if (d.length >= 10) { d = d.slice(0, 10); out.push(d.slice(0, 4) + "-" + d.slice(4, 8), d.slice(0, 5) + "-" + d.slice(5, 8), d.slice(0, 5) + "-" + d.slice(5, 9)); } return out.filter(function (x, i, a) { return a.indexOf(x) === i; }); }
LK.ndc = { name: "Medicine from its NDC or package barcode", src: "openFDA (FDA)", from: "barcode code text",
  prep: function (v) { var s = lkText(v); return /^\d{4,5}-\d{3,4}(-\d{1,2})?$/.test(s) || /^\d{10,12}$/.test(s.replace(/\D/g, "")) ? s : null; }, auto: function () { return true; },
  keys: [["Brand", "Brand name", "text"], ["Generic", "Generic name", "text"], ["Strength", "Strength", "text"], ["Form", "Dosage form", "text"], ["Route", "Route", "text"], ["Labeler", "Maker", "text"]],
  sum: function (o) { return [o.Brand || o.Generic, o.Strength].filter(Boolean).join(" "); },
  run: function (q) { var forms = ndcForms(q); if (!forms.length) return Promise.reject(lkNone());
    return lkGet("https://api.fda.gov/drug/ndc.json?limit=1&search=" + encodeURIComponent(forms.map(function (f) { return 'product_ndc:"' + f + '"'; }).join(" OR ")), { none404: { results: [] } }).then(function (j) {
      var r = j && j.results && j.results[0]; if (!r) throw lkNone();
      return { Brand: r.brand_name || "", Generic: r.generic_name || "", Strength: (r.active_ingredients || []).map(function (a) { return a.strength; }).join(", "), Form: r.dosage_form || "", Route: (r.route || []).join(", "), Labeler: r.labeler_name || "" };
    }); } };

/* Medicine names: RxNorm (National Library of Medicine) gives the standard name */
LK.drug = { name: "Standard medicine name", src: "RxNorm (NLM)", from: "text list",
  prep: function (v) { var s = lkText(v); return s.length >= 3 ? s : null; }, auto: function () { return false; },
  keys: [["StandardName", "Standard name", "text"], ["RxCUI", "RxNorm code", "text"]],
  sum: function (o) { return o.StandardName; },
  run: function (q) { return lkGet("https://rxnav.nlm.nih.gov/REST/approximateTerm.json?maxEntries=1&term=" + encodeURIComponent(q)).then(function (j) {
    var c = j && j.approximateGroup && (j.approximateGroup.candidate || [])[0]; if (!c || !c.rxcui) throw lkNone();
    return lkGet("https://rxnav.nlm.nih.gov/REST/rxcui/" + encodeURIComponent(c.rxcui) + "/properties.json").then(function (pj) { var p = (pj && pj.properties) || {}; return { StandardName: p.name || c.name || "", RxCUI: c.rxcui }; });
  }); } };

/* Doctors and other providers by NPI: NLM Clinical Tables copy of the national NPI registry */
function npiOk(s) { if (!/^\d{10}$/.test(s)) return false; var d = ("80840" + s).split("").map(Number), sum = 0; for (var i = d.length - 1, alt = false; i >= 0; i--, alt = !alt) { var x = d[i]; if (alt) { x *= 2; if (x > 9) x -= 9; } sum += x; } return sum % 10 === 0; }
LK.npi = { name: "Provider from an NPI number", src: "NPI registry (via NLM)", from: "text code integer",
  prep: function (v) { var s = lkText(v).replace(/\D/g, ""); return npiOk(s) ? s : null; }, auto: function () { return true; },
  keys: [["Name", "Provider name", "text"], ["Specialty", "Specialty", "text"], ["Address", "Practice address", "text"], ["Phone", "Practice phone", "text"]],
  sum: function (o) { return o.Name; },
  run: function (q) { var df = "&df=NPI,name.full,provider_type,addr_practice.full,addr_practice.phone&maxList=1&terms=" + q;
    function one(kind) { return lkGet("https://clinicaltables.nlm.nih.gov/api/" + kind + "/v3/search?q=NPI:" + q + df).then(function (j) { var r = j && j[3] && j[3][0]; return r && r[0] === q ? { Name: r[1] || "", Specialty: r[2] || "", Address: r[3] || "", Phone: r[4] || "" } : null; }); }
    return one("npi_idv").then(function (r) { return r || one("npi_org"); }).then(function (r) { if (!r) throw lkNone(); return r; }); } };

/* ICD-10-CM diagnosis codes: NLM Clinical Tables */
LK.icd10 = { name: "Diagnosis from an ICD-10 code", src: "ICD-10-CM (NLM)", from: "text code",
  prep: function (v) { var s = lkText(v).toUpperCase().replace(/\s/g, ""); return /^[A-Z]\d[0-9A-Z](\.?[0-9A-Z]{1,4})?$/.test(s) ? (s.length > 3 && s.indexOf(".") < 0 ? s.slice(0, 3) + "." + s.slice(3) : s) : null; }, auto: function () { return false; },
  keys: [["Diagnosis", "Diagnosis", "text"], ["Code", "Code", "text"]],
  sum: function (o) { return o.Code + " " + o.Diagnosis; },
  run: function (q) { return lkGet("https://clinicaltables.nlm.nih.gov/api/icd10cm/v3/search?sf=code&df=code,name&maxList=7&terms=" + encodeURIComponent(q)).then(function (j) {
    var list = (j && j[3]) || [], hit = list.filter(function (r) { return r[0] === q; })[0] || list[0]; if (!hit) throw lkNone(); return { Code: hit[0], Diagnosis: hit[1] };
  }); } };

/* Chemicals by name or CAS number: PubChem (National Library of Medicine) */
LK.chem = { name: "Chemical details from a name or CAS number", src: "PubChem (NLM)", from: "text list code",
  prep: function (v) { var s = lkText(v); return s.length >= 2 ? s : null; }, auto: function () { return false; },
  keys: [["Name", "Chemical name", "text"], ["Formula", "Formula", "text"], ["MolWeight", "Molecular weight", "number"], ["IUPAC", "IUPAC name", "text"], ["CID", "PubChem ID", "text"], ["Hazards", "GHS hazards", "textarea"]],
  sum: function (o) { return [o.Name, o.Formula].filter(Boolean).join(", "); },
  run: function (q) { return lkGet("https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/name/" + encodeURIComponent(q) + "/property/Title,MolecularFormula,MolecularWeight,IUPACName/JSON").then(function (j) {
    var p = j && j.PropertyTable && j.PropertyTable.Properties && j.PropertyTable.Properties[0]; if (!p) throw lkNone();
    var out = { Name: p.Title || q, Formula: p.MolecularFormula || "", MolWeight: p.MolecularWeight, IUPAC: p.IUPACName || "", CID: String(p.CID || "") };
    return lkGet("https://pubchem.ncbi.nlm.nih.gov/rest/pug_view/data/compound/" + p.CID + "/JSON?heading=GHS%20Classification").then(function (g) {
      var hs = []; (function walk(x) { if (!x || typeof x !== "object") return; if (Array.isArray(x)) { x.forEach(walk); return; } if (x.String && /^H\d{3}/.test(x.String)) hs.push(x.String.replace(/\s*\[.*$/, "")); for (var k in x) if (typeof x[k] === "object") walk(x[k]); })(g);
      out.Hazards = hs.filter(function (x, i, a) { return a.indexOf(x) === i; }).slice(0, 12).join("\n"); return out;
    }, function () { return out; });
  }); } };

/* FDA recalls: openFDA food and device enforcement reports */
function fdaRecalls(kind, q) {
  return lkGet("https://api.fda.gov/" + kind + "/enforcement.json?limit=5&sort=report_date:desc&search=" + encodeURIComponent('product_description:"' + q.replace(/"/g, "") + '"'), { none404: { meta: { results: { total: 0 } }, results: [] } }).then(function (j) {
    var list = j.results || [], total = (j.meta && j.meta.results && j.meta.results.total) || list.length;
    return { Recalls: total, Ongoing: list.filter(function (r) { return r.status === "Ongoing"; }).length, RecallList: list.map(function (r) { return [r.recall_number, r.classification, r.status, r.recalling_firm].filter(Boolean).join(" \u00b7 ") + (r.reason_for_recall ? ": " + lkStr(r.reason_for_recall).slice(0, 140) : ""); }).join("\n") };
  });
}
var RECALL_KEYS = [["Recalls", "FDA recalls found", "integer"], ["Ongoing", "Still ongoing (latest 5)", "integer"], ["RecallList", "Latest recalls", "textarea"]];
LK.foodrecall = { name: "FDA food recalls for a product", src: "openFDA (FDA)", from: "text", prep: function (v) { var s = lkText(v); return s.length >= 3 ? s : null; }, auto: function () { return false; }, keys: RECALL_KEYS, sum: function (o) { return o.Recalls + " found"; }, run: function (q) { return fdaRecalls("food", q); } };
LK.devrecall = { name: "FDA medical device recalls", src: "openFDA (FDA)", from: "text", prep: LK.foodrecall.prep, auto: function () { return false; }, keys: RECALL_KEYS, sum: LK.foodrecall.sum, run: function (q) { return fdaRecalls("device", q); } };

/* ---- runtime: start a field's lookup, fill the fields that ask for its answers ---- */
function lkWant(id, list) { var w = {}; list.forEach(function (x) { var k = lkKeyOf(x, id); if (k) w[k] = 1; }); return w; }
function lkKeyOf(x, id) { var p = x.props || {}; if (p.fillFrom) { var s = String(p.fillFrom).split("."); return s[0] === id ? s.slice(1).join(".") : null; } return id === "vin" && p.vinFrom ? p.vinFrom : null; }
function lkWire(c, w) {
  var ids = String((c.it.props || {}).lookup || "").split(",").map(function (x) { return x.trim(); }).filter(function (x) { return LK[x]; });
  if (!ids.length) return null; var kicks = ids.map(function (id) { return lkOne(c, w, id); }).filter(Boolean);
  return kicks.length ? function (typing, force) { kicks.forEach(function (k) { k(typing, force); }); } : null;
}
function lkOne(c, w, id) {
  var I = c.I, it = c.it, L = LK[id];
  var msg = h("div", { class: "wab-lkmsg", role: "status", "data-lk": id, style: { display: "none" } }); w.appendChild(msg);
  if (I.design) { msg.textContent = "\u21bb " + L.name + " (" + L.src + ")"; msg.style.display = ""; return null; }
  var last = "", tm = null, at = 0;
  function say(t, cls) { msg.textContent = t; msg.className = "wab-lkmsg" + (cls ? " " + cls : ""); msg.style.display = t ? "" : "none"; }
  function go(q) {
    last = q; at = Date.now(); var want = lkWant(id, c.near()); say("\u23f3 " + tr(I, "Looking this up with") + " " + L.src + "\u2026");
    var p; try { p = L.run(q, want); } catch (e) { p = Promise.reject(e); }
    p.then(function (o) { if (L.prep(c.get(), it) !== q) return; c.fill(o, id, L.src); say("\u2714 " + tr(I, "Filled in from") + " " + L.src + (L.sum && L.sum(o) ? ": " + L.sum(o) : ""), "ok"); },
      function (e) { if (L.prep(c.get(), it) !== q) return; last = "";
        if (e && e.none) { say("\u26a0 " + L.src + " " + tr(I, "has nothing for this, so type the details in."), "warn"); return; }
        if (L.sample && L.sample.vin === q) { c.fill(L.sample.v, id, L.src); say("\u2714 " + tr(I, "Offline, so this used a saved sample answer."), "ok"); return; }
        say("\u26a0 " + tr(I, "Couldn't reach") + " " + L.src + tr(I, ", so type the details in."), "warn"); });
  }
  return function (typing, force) {
    if (c.ro()) return; var q = L.prep(c.get(), it); clearTimeout(tm);
    if (!q) { if (!typing) say(""); last = ""; return; } if (q === last && !force) return;
    if (typing) { if (L.auto && L.auto(q)) tm = setTimeout(function () { if (L.prep(c.get(), it) === q && q !== last) go(q); }, 700); return; }
    var gap = (L.minGap || 0) - (Date.now() - at); if (gap > 0) { tm = setTimeout(function () { go(q); }, gap); return; }
    go(q);
  };
}

/* ===== QR codes and Code 128 barcodes, drawn as SVG for the QR code and Barcode display styles.
   QR: byte mode, error correction M, versions 1 to 10 (up to 213 characters), written for this app
   from the published QR code standard. Code 128 set B: bar widths from the standard table. ===== */
var QRX = (function () {
  var ECC = [0, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26], BLK = [0, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5];
  function raw(v) { var r = (16 * v + 128) * v + 64; if (v >= 2) { var n = Math.floor(v / 7) + 2; r -= (25 * n - 10) * n - 55; if (v >= 7) r -= 36; } return r; }
  function cap(v) { return Math.floor(raw(v) / 8) - ECC[v] * BLK[v]; }
  function mul(x, y) { var z = 0; for (var i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11D); z ^= ((y >>> i) & 1) * x; } return z & 255; }
  function divisor(d) { var r = []; for (var i = 0; i < d; i++) r.push(0); r[d - 1] = 1; var root = 1; for (i = 0; i < d; i++) { for (var j = 0; j < d; j++) { r[j] = mul(r[j], root); if (j + 1 < d) r[j] ^= r[j + 1]; } root = mul(root, 2); } return r; }
  function rem(data, dv) { var r = dv.map(function () { return 0; }); data.forEach(function (b) { var f = b ^ r.shift(); r.push(0); for (var i = 0; i < dv.length; i++) r[i] ^= mul(dv[i], f); }); return r; }
  function utf8(s) { var out = []; s = unescape(encodeURIComponent(s)); for (var i = 0; i < s.length; i++) out.push(s.charCodeAt(i)); return out; }
  function make(text) {
    var bytes = utf8(String(text)), v = 1; while (v <= 10 && bytes.length + (v >= 10 ? 3 : 2) > cap(v)) v++;
    if (v > 10) return null;
    var bits = [], put = function (val, n) { for (var i = n - 1; i >= 0; i--) bits.push((val >>> i) & 1); };
    put(4, 4); put(bytes.length, v >= 10 ? 16 : 8); bytes.forEach(function (b) { put(b, 8); });
    var dc = cap(v); put(0, Math.min(4, dc * 8 - bits.length)); while (bits.length % 8) bits.push(0);
    var data = []; for (var i = 0; i < bits.length; i += 8) { var b = 0; for (var k = 0; k < 8; k++) b = b << 1 | bits[i + k]; data.push(b); }
    for (var p = 0; data.length < dc; p++) data.push(p % 2 ? 0x11 : 0xEC);
    // error correction and interleave
    var nb = BLK[v], el = ECC[v], rc = Math.floor(raw(v) / 8), ns = nb - rc % nb, sl = Math.floor(rc / nb), dv = divisor(el), blocks = [], q = 0;
    for (i = 0; i < nb; i++) { var dat = data.slice(q, q + sl - el + (i < ns ? 0 : 1)); q += dat.length; var ec = rem(dat, dv); if (i < ns) dat.push(0); blocks.push(dat.concat(ec)); }
    var cw = []; for (i = 0; i < blocks[0].length; i++) for (var j = 0; j < nb; j++) if (i !== sl - el || j >= ns) cw.push(blocks[j][i]);
    // modules
    var size = v * 4 + 17, M = [], FN = [];
    for (i = 0; i < size; i++) { M.push([]); FN.push([]); for (j = 0; j < size; j++) { M[i].push(false); FN[i].push(false); } }
    function set(x, y, d) { M[y][x] = d; FN[y][x] = true; }
    for (i = 0; i < size; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
    [[3, 3], [size - 4, 3], [3, size - 4]].forEach(function (c) { for (var dy = -4; dy <= 4; dy++) for (var dx = -4; dx <= 4; dx++) { var d = Math.max(Math.abs(dx), Math.abs(dy)), xx = c[0] + dx, yy = c[1] + dy; if (xx >= 0 && xx < size && yy >= 0 && yy < size) set(xx, yy, d !== 2 && d !== 4); } });
    if (v >= 2) { var na = Math.floor(v / 7) + 2, step = Math.ceil((v * 4 + 4) / (na * 2 - 2)) * 2, pos = [6]; for (var ps = size - 7; pos.length < na; ps -= step) pos.splice(1, 0, ps);
      for (i = 0; i < na; i++) for (j = 0; j < na; j++) { if (i === 0 && j === 0 || i === 0 && j === na - 1 || i === na - 1 && j === 0) continue; for (var ay = -2; ay <= 2; ay++) for (var ax = -2; ax <= 2; ax++) set(pos[i] + ax, pos[j] + ay, Math.max(Math.abs(ax), Math.abs(ay)) !== 1); } }
    function fmt(mask) { var d = 0 << 3 | mask, r = d; for (var i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537); var b = (d << 10 | r) ^ 0x5412, g = function (i) { return ((b >>> i) & 1) !== 0; };
      for (i = 0; i <= 5; i++) set(8, i, g(i)); set(8, 7, g(6)); set(8, 8, g(7)); set(7, 8, g(8)); for (i = 9; i < 15; i++) set(14 - i, 8, g(i));
      for (i = 0; i < 8; i++) set(size - 1 - i, 8, g(i)); for (i = 8; i < 15; i++) set(8, size - 15 + i, g(i)); set(8, size - 8, true); }
    fmt(0);
    if (v >= 7) { var vr = v; for (i = 0; i < 12; i++) vr = (vr << 1) ^ ((vr >>> 11) * 0x1F25); var vb = v << 12 | vr; for (i = 0; i < 18; i++) { var bit = ((vb >>> i) & 1) !== 0, a = size - 11 + i % 3, bb = Math.floor(i / 3); set(a, bb, bit); set(bb, a, bit); } }
    var n = 0; for (var right = size - 1; right >= 1; right -= 2) { if (right === 6) right = 5; for (var vert = 0; vert < size; vert++) for (j = 0; j < 2; j++) { var x = right - j, up = ((right + 1) & 2) === 0, y = up ? size - 1 - vert : vert; if (!FN[y][x] && n < cw.length * 8) { M[y][x] = ((cw[n >>> 3] >>> (7 - (n & 7))) & 1) !== 0; n++; } } }
    function inv(m, x, y) { switch (m) { case 0: return (x + y) % 2 === 0; case 1: return y % 2 === 0; case 2: return x % 3 === 0; case 3: return (x + y) % 3 === 0; case 4: return (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0; case 5: return x * y % 2 + x * y % 3 === 0; case 6: return (x * y % 2 + x * y % 3) % 2 === 0; default: return ((x + y) % 2 + x * y % 3) % 2 === 0; } }
    function apply(m) { for (var y = 0; y < size; y++) for (var x = 0; x < size; x++) if (!FN[y][x] && inv(m, x, y)) M[y][x] = !M[y][x]; }
    function score() { var s = 0, dark = 0, x, y, run, c;
      for (y = 0; y < size; y++) { run = 1; for (x = 1; x <= size; x++) { if (x < size && M[y][x] === M[y][x - 1]) run++; else { if (run >= 5) s += run - 2; run = 1; } } }
      for (x = 0; x < size; x++) { run = 1; for (y = 1; y <= size; y++) { if (y < size && M[y][x] === M[y - 1][x]) run++; else { if (run >= 5) s += run - 2; run = 1; } } }
      for (y = 0; y < size - 1; y++) for (x = 0; x < size - 1; x++) { c = M[y][x]; if (c === M[y][x + 1] && c === M[y + 1][x] && c === M[y + 1][x + 1]) s += 3; }
      for (y = 0; y < size; y++) for (x = 0; x < size; x++) if (M[y][x]) dark++;
      return s + Math.floor(Math.abs(dark * 20 - size * size * 10) / (size * size)) * 10; }
    var best = 0, bs = Infinity; for (var m = 0; m < 8; m++) { apply(m); fmt(m); var sc = score(); if (sc < bs) { bs = sc; best = m; } apply(m); }
    apply(best); fmt(best);
    return M;
  }
  function svg(text, px) {
    var M = make(text); if (!M) return "";
    var n = M.length, w = n + 8, d = "";
    for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) if (M[y][x]) d += "M" + (x + 4) + " " + (y + 4) + "h1v1h-1z";
    return '<svg class="wab-qr" width="' + (px || 120) + '" height="' + (px || 120) + '" viewBox="0 0 ' + w + " " + w + '" shape-rendering="crispEdges" role="img" aria-label="QR code"><rect width="' + w + '" height="' + w + '" fill="#fff"/><path d="' + d + '" fill="#000"/></svg>';
  }
  /* Code 128 set B: each symbol is six bar and space widths; the last is the stop. */
  var C128 = "2122222221222222211212231213221312221222131223121322122212132213122312121122321221321222311132221231221232212232112211322212312132122231123121313112223211223212213122123221123222112121232123212321211113231311231313211123131321131323112113132311132313111121331123311321311131231133211331213131212113312311312131132133112131313111233113213311213121133123113321113141112214114311111112241114221211241214211411221412211122141124121221141224111421121422112412112211144131112411121341111112421211421212411142121241121242114112124211124212112121412141214121211111431113411311411141131143114111134113111131411141313111414111312114122112142112322331112";
  function c128(text) {
    var s = String(text).replace(/[^\x20-\x7E]/g, ""); if (!s) return null;
    var codes = [104], sum = 104; for (var i = 0; i < s.length; i++) { var c = s.charCodeAt(i) - 32; codes.push(c); sum += c * (i + 1); } codes.push(sum % 103); codes.push(106);
    var w = []; codes.forEach(function (c) { var p = C128.substr(c * 6, c === 106 ? 7 : 6); for (var k = 0; k < p.length; k++) w.push(+p.charAt(k)); });
    return w;
  }
  function bars(text, hgt) {
    var w = c128(text); if (!w) return ""; var x = 10, d = "";
    w.forEach(function (n, i) { if (i % 2 === 0) d += "M" + x + " 0h" + n + "v" + (hgt || 50) + "h-" + n + "z"; x += n; });
    var tw = x + 10;
    return '<svg class="wab-bars" viewBox="0 0 ' + tw + " " + (hgt || 50) + '" preserveAspectRatio="none" shape-rendering="crispEdges" role="img" aria-label="Barcode"><rect width="' + tw + '" height="' + (hgt || 50) + '" fill="#fff"/><path d="' + d + '" fill="#000"/></svg>';
  }
  return { make: make, svg: svg, c128: c128, bars: bars };
})();

/* ===== Display styles: how a field shows its answer, like the Transform builder's render functions.
   Each field type gets the styles that fit it (friendly date, tear-off calendar card, clock, big number,
   LCD, gauge, status light, QR code, state outline\u2026). Colors come from the app theme.
   A field with a display style shows its answer in that style; tapping it opens the normal answer box. ===== */
var DSP = (function () {
  var MO = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var WD = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var ST = "AL Alabama|AK Alaska|AZ Arizona|AR Arkansas|CA California|CO Colorado|CT Connecticut|DE Delaware|DC District of Columbia|FL Florida|GA Georgia|HI Hawaii|ID Idaho|IL Illinois|IN Indiana|IA Iowa|KS Kansas|KY Kentucky|LA Louisiana|ME Maine|MD Maryland|MA Massachusetts|MI Michigan|MN Minnesota|MS Mississippi|MO Missouri|MT Montana|NE Nebraska|NV Nevada|NH New Hampshire|NJ New Jersey|NM New Mexico|NY New York|NC North Carolina|ND North Dakota|OH Ohio|OK Oklahoma|OR Oregon|PA Pennsylvania|RI Rhode Island|SC South Carolina|SD South Dakota|TN Tennessee|TX Texas|UT Utah|VT Vermont|VA Virginia|WA Washington|WV West Virginia|WI Wisconsin|WY Wyoming".split("|").map(function (x) { return [x.slice(0, 2), x.slice(3)]; });
  function p2(n) { return (n < 10 ? "0" : "") + n; }
  var SEPX = "";
  function grp(n, d) { var s = (d === undefined || d === null || d === "" ? String(Math.round(n * 1e6) / 1e6) : (+n).toFixed(+d)), neg = s.charAt(0) === "-"; if (neg) s = s.slice(1); if (/e/i.test(s)) return (neg ? "-" : "") + s; var a = s.split(".");
    var g = SEPX === "none" ? "" : SEPX === "space" ? "\u202F" : SEPX === "dot" ? "." : SEPX === "apos" ? "\u2019" : ",", dp = SEPX === "dot" || SEPX === "space" ? "," : ".";
    a[0] = SEPX === "indian" ? a[0].replace(/(\d)(?=(\d\d)+\d$)/g, "$1,") : g ? a[0].replace(/\B(?=(\d{3})+(?!\d))/g, g) : a[0]; return (neg ? "-" : "") + a[0] + (a.length > 1 ? dp + a[1] : ""); }
  function okColor(c) { return typeof c === "string" && /^(#[0-9a-f]{3,8}|[a-z]{3,20})$/i.test(c.trim()) ? c.trim() : ""; }
  /* ---- what kind of answer a field holds ---- */
  function kind(it) {
    var b = it.base, p = it.props || {};
    if (b === "formula") { var r = (it.result || {}).base; return /^(measure|number|percent|integer|currency)$/.test(r) ? "num" : r === "date" ? "date" : r === "bool" ? "bool" : "text"; }
    if (b === "date") return "date"; if (b === "datetime" || b === "timestamp" || b === "created") return p.part === "time" ? "time" : "datetime";
    if (b === "time") return "time"; if (b === "daterange") return "drange";
    if (/^(duration|stopwatch|countdown)$/.test(b)) return "dur";
    if (/^(number|integer|count|currency|percent|slider|rating|measure|ccp)$/.test(b)) return "num";
    if (b === "list" || b === "passfail" || b === "checkitem") return "choice";
    if (b === "ack") return "bool";
    if (/^(photo|sketch|docscan|signature|file|video|audio)$/.test(b)) return "media";
    if (b === "gps" || b === "mappin") return "geo";
    return "text";
  }
  var PF = [["pass", "Pass", "ok"], ["fail", "Fail", "bad"], ["na", "N/A", "na"], ["done", "Done", "ok"]];
  function tone(label, color) {
    if (okColor(color)) return okColor(color);
    var s = String(label || "").toLowerCase();
    if (/(^|\b)(fail|failed|bad|reject|rejected|out of spec|stop|danger|critical|no|unsafe|down|broken|high)\b/.test(s)) return "var(--wbad)";
    if (/(^|\b)(hold|on hold|wait|pending|review|warn|warning|caution|medium|partial|maybe|in progress)\b/.test(s)) return "var(--wwarn)";
    if (/(^|\b)(pass|passed|ok|good|yes|done|accept|accepted|approved|complete|completed|in spec|safe|clean|low|up|ready)\b/.test(s)) return "var(--wok)";
    if (/(^|\b)(n\/a|na|not applicable|skip|skipped)\b/.test(s)) return "var(--wi2)";
    return "var(--wp)";
  }
  /* ---- the answer, made ready for drawing ---- */
  function norm(I, it, v) {
    var k = kind(it), x = { k: k, it: it, I: I, o: it.dispOpt || {}, p: it.props || {} }, lang = I && I.lang;
    x.t = show(it, v, lang);
    if (k === "num") { var f = fval(it, v); x.n = f && typeof f === "object" ? f.q : f === null || f === undefined || f === "" || isNaN(f) ? null : +f; if (it.base === "formula" && (it.result || {}).base === "percent" && x.n !== null) x.n = x.n * 100;
      x.u = it.base === "measure" || it.base === "ccp" ? (v && v.unit ? U.label(v.unit) : "") : it.base === "percent" || (it.result || {}).base === "percent" ? "%" : (it.result || {}).base === "measure" && v && v.unit ? U.label(v.unit) : "";
      x.money = it.base === "currency" || (it.result || {}).base === "currency"; x.dec = x.o.dec !== undefined && x.o.dec !== "" ? +x.o.dec : x.p.decimals; x.uid = v && typeof v === "object" && v.unit || ""; }
    else if (k === "date" || k === "datetime" || k === "time") { x.d = it.base === "date" || it.base === "formula" ? parseD(v) : F.toDate(v); x.hasTime = k !== "date"; }
    else if (k === "drange") { x.d = v && parseD(v.start); x.d2 = v && parseD(v.end); }
    else if (k === "dur") { x.n = it.base === "stopwatch" ? v && v.seconds : it.base === "countdown" ? v && v.left : v; x.n = x.n === null || x.n === undefined || isNaN(x.n) ? null : +x.n; }
    else if (k === "choice") {
      var opts = it.base === "list" ? (it.options || []).map(function (o, i) { var m = optMap(it, lang); return { v: o.value, l: m[o.value] || o.label, c: o.color, i: i }; }) : PF.slice(0, it.base === "checkitem" ? 4 : 3).map(function (o, i) { return { v: o[0], l: o[1], c: o[2] === "ok" ? "var(--wok)" : o[2] === "bad" ? "var(--wbad)" : "var(--wi2)", i: i }; });
      var sel = it.base === "list" ? (Array.isArray(v) ? v : v === null || v === undefined ? [] : typeof v === "object" ? Object.keys(v).map(function (q) { return v[q]; }) : [v]) : v && v.result ? [v.result] : [];
      x.opts = opts; x.sel = sel.map(function (s) { return opts.filter(function (o) { return o.v === s; })[0] || { v: s, l: String(s), i: -1 }; });
    }
    else if (k === "bool") x.b = it.base === "ack" ? !!(v && v.agreed) : !!v;
    else if (k === "media") { x.files = (Array.isArray(v) ? v : v && v.file ? [v] : []).map(function (f) { return f && (f.file || f.url) || ""; }).filter(function (u) { return /^(data:image\/|blob:|https:)/.test(u); }); x.count = Array.isArray(v) ? v.length : v && v.file ? 1 : 0; x.sig = v && v.name; x.when = v && (v.signed || v.taken); }
    else if (k === "geo") { x.lat = v && +v.lat; x.lng = v && +v.lng; }
    return x;
  }
  function has(x) {
    switch (x.k) { case "num": case "dur": return x.n !== null && x.n !== undefined && !isNaN(x.n); case "date": case "datetime": case "time": case "drange": return !!x.d && !isNaN(x.d);
      case "choice": return x.sel.length > 0; case "bool": return x.b; case "media": return x.count > 0; case "geo": return !isNaN(x.lat) && x.lat !== null && !isNaN(x.lng); default: return !!x.t; }
  }
  /* ---- shared bits ---- */
  function fd(d, f) { return F.fmtDate(d, f); }
  function tm(x) { return x.d ? fd(x.d, TF) : ""; }
  function dateWords(x, f) { return x.d ? fd(x.d, f) + (x.hasTime && x.k === "datetime" ? " " + tm(x) : "") : ""; }
  function lo(x) { return x.o.min !== undefined && x.o.min !== "" ? +x.o.min : x.p.min !== undefined && x.p.min !== "" ? +x.p.min : 0; }
  function hi(x) { if (x.o.max !== undefined && x.o.max !== "") return +x.o.max; if (x.p.max !== undefined && x.p.max !== "") return +x.p.max; if (x.it.base === "rating") return 5; return 100; }
  function frac(x) { var a = lo(x), b = hi(x); return b === a ? 0 : Math.max(0, Math.min(1, (x.n - a) / (b - a))); }
  function numText(x) { return x.money ? moneyText(x.n, x.o.cur || "USD", "symbol", x.o.dec !== undefined && x.o.dec !== "" ? x.o.dec : undefined, SEPX).trim() : grp(x.n, x.dec) + (x.u === "%" ? "%" : ""); }
  function unitTxt(x) { return x.o.unit || (x.u && x.u !== "%" ? x.u : ""); }
  function big(t, c) { return '<span class="wd-big" style="color:' + (c || "var(--wp)") + '">' + esc(t) + "</span>"; }
  function chip(t, c, cls) { return '<span class="wd-chip ' + (cls || "") + '" style="--wdc:' + (c || "var(--wp)") + '">' + esc(t) + "</span>"; }
  function rel(d) { var t = new Date(); t = new Date(t.getFullYear(), t.getMonth(), t.getDate()); var dd = new Date(d.getFullYear(), d.getMonth(), d.getDate()), n = Math.round((dd - t) / 864e5);
    return n === 0 ? "Today" : n === -1 ? "Yesterday" : n === 1 ? "Tomorrow" : n > 1 && n < 7 ? "This " + WD[d.getDay()] : n < 0 && n > -7 ? "Last " + WD[d.getDay()] : n > 0 ? "In " + (n < 60 ? n + " days" : Math.round(n / 30) + " months") : (n > -60 ? -n + " days" : Math.round(-n / 30) + " months") + " ago"; }
  function daysFrom(d) { var t = new Date(); t = new Date(t.getFullYear(), t.getMonth(), t.getDate()); return Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - t) / 864e5); }
  function card(d, x, small) {
    return '<div class="wd-dcard' + (small ? " sm" : "") + '"><div class="wd-dband">' + esc(MO[d.getMonth()] + " " + d.getFullYear()) + '</div><div class="wd-dday">' + d.getDate() + '</div><div class="wd-dsub">' + esc(WD[d.getDay()]) + (x && x.hasTime && x.k === "datetime" ? " \u00b7 " + esc(fd(d, TF)) : "") + "</div></div>";
  }
  function calIcon(d) { return '<svg width="44" height="46" viewBox="0 0 44 46" aria-hidden="true"><rect x="2" y="6" width="40" height="38" rx="5" style="fill:var(--ws);stroke:var(--wp)" stroke-width="2"/><path d="M2 11a5 5 0 0 1 5-5h30a5 5 0 0 1 5 5v6H2z" style="fill:var(--wp)"/><line x1="13" y1="2" x2="13" y2="10" style="stroke:var(--wp)" stroke-width="3" stroke-linecap="round"/><line x1="31" y1="2" x2="31" y2="10" style="stroke:var(--wp)" stroke-width="3" stroke-linecap="round"/><text x="22" y="15.5" text-anchor="middle" font-size="8" font-weight="700" style="fill:var(--wpi)">' + MO[d.getMonth()].slice(0, 3) + '</text><text x="22" y="37" text-anchor="middle" font-size="17" font-weight="700" style="fill:var(--wi)">' + d.getDate() + "</text></svg>"; }
  function clockSvg(d, s) { var h = d.getHours() % 12, m = d.getMinutes(), ha = (h + m / 60) * 30, ma = m * 6, r = function (a, l) { a = (a - 90) * Math.PI / 180; return [32 + l * Math.cos(a), 32 + l * Math.sin(a)].map(function (q) { return q.toFixed(1); }); }, hh = r(ha, 14), mm = r(ma, 21), ticks = "";
    for (var i = 0; i < 12; i++) { var a = r(i * 30, 25), b = r(i * 30, i % 3 ? 27 : 29); ticks += '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke-width="' + (i % 3 ? 1 : 2) + '" style="stroke:var(--wi2)"/>'; }
    return '<svg width="' + (s || 64) + '" height="' + (s || 64) + '" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30" style="fill:var(--ws);stroke:var(--wp)" stroke-width="3"/>' + ticks + '<line x1="32" y1="32" x2="' + hh[0] + '" y2="' + hh[1] + '" stroke-width="4" stroke-linecap="round" style="stroke:var(--wi)"/><line x1="32" y1="32" x2="' + mm[0] + '" y2="' + mm[1] + '" stroke-width="2.5" stroke-linecap="round" style="stroke:var(--wp)"/><circle cx="32" cy="32" r="3" style="fill:var(--wa)"/></svg>'; }
  function arc(f, r, cx, cy, a0, a1) { var a = (a0 + (a1 - a0) * f) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; }
  function ringSvg(f, label, c, s) { var C = 2 * Math.PI * 26; return '<svg width="' + (s || 72) + '" height="' + (s || 72) + '" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="26" fill="none" stroke-width="8" style="stroke:var(--wl)"/><circle cx="32" cy="32" r="26" fill="none" stroke-width="8" stroke-linecap="round" stroke-dasharray="' + (C * f).toFixed(2) + " " + C.toFixed(2) + '" transform="rotate(-90 32 32)" style="stroke:' + (c || "var(--wp)") + '"/><text x="32" y="37" text-anchor="middle" font-size="' + (label.length > 4 ? 11 : 14) + '" font-weight="700" style="fill:var(--wi)">' + esc(label) + "</text></svg>"; }
  function lcd(t, u, cap) { return '<div class="wd-lcd">' + (cap ? '<div class="wd-lcdc">' + esc(cap) + "</div>" : "") + '<div><span class="wd-lcdv">' + esc(t) + "</span>" + (u ? '<span class="wd-lcdu">' + esc(u) + "</span>" : "") + "</div></div>"; }
  function dur(s, words) { s = Math.max(0, Math.round(s)); var h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), sec = s % 60;
    if (words) return [h ? h + " h" : "", m ? m + " min" : "", !h && sec ? sec + " s" : ""].filter(Boolean).join(" ") || "0 min"; return (h ? h + ":" + p2(m) : m) + ":" + p2(sec); }
  function ordinal(n) { n = Math.round(n); var a = Math.abs(n) % 100, s = a > 10 && a < 14 ? "th" : ["th", "st", "nd", "rd"][a % 10] || "th"; return [String(n), s]; }
  function fraction(n) { var w = Math.trunc(n), r = Math.abs(n - w), den = 16, num = Math.round(r * den); if (num === den) { w += n < 0 ? -1 : 1; num = 0; } if (!num) return [String(w), ""]; var g = function (a, b) { return b ? g(b, a % b) : a; }, q = g(num, den); return [w || n < 0 && w === 0 ? String(w || "-0").replace("-0", "-") : "", num / q + "/" + den / q]; }
  function compact(n) { var a = Math.abs(n), u = [[1e12, "T"], [1e9, "B"], [1e6, "M"], [1e3, "K"]]; for (var i = 0; i < u.length; i++) if (a >= u[i][0]) return (Math.round(n / u[i][0] * 10) / 10) + u[i][1]; return grp(n, a < 10 && n % 1 ? 1 : 0); }
  function stateOf(I, t) { var s = String(t || "").trim(), lw = s.toLowerCase(); for (var i = 0; i < ST.length; i++) if (ST[i][0].toLowerCase() === lw || ST[i][1].toLowerCase() === lw) return ST[i]; return null; }
  function linkOf(t) { t = String(t || "").trim(); if (/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(t)) return "mailto:" + t; if (/^\+?[\d\s().-]{7,}$/.test(t)) return "tel:" + t.replace(/[^\d+]/g, ""); if (/^https:\/\/[^\s"'<>]+$/i.test(t)) return t; if (/^www\.[^\s"'<>]+$/i.test(t)) return "https://" + t; return ""; }
  function phoneFmt(t) { var d = String(t).replace(/\D/g, ""); if (d.length === 11 && d.charAt(0) === "1") d = d.slice(1); return d.length === 10 ? "(" + d.slice(0, 3) + ") " + d.slice(3, 6) + "-" + d.slice(6) : String(t); }
  function dms(v, pos, neg) { var a = Math.abs(v), d = Math.floor(a), m = Math.floor((a - d) * 60), s = ((a - d) * 60 - m) * 60; return d + "\u00b0 " + m + "\u2032 " + s.toFixed(1) + "\u2033 " + (v >= 0 ? pos : neg); }
  var PIN = '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7z" style="fill:var(--wp)"/><circle cx="12" cy="9" r="2.6" style="fill:var(--ws)"/></svg>';
  /* ---- the styles: [id, label, kinds, draw] ---- */
  var L = [];
  function S(id, label, kinds, fn, opt) { L.push({ id: id, label: label, kinds: kinds.split(" "), draw: fn, opt: opt || "" }); }
  // dates
  S("friendly", "Friendly date", "date datetime", function (x) { return '<div class="wd-row"><span class="wd-relw">' + esc(rel(x.d)) + "</span><span class=\"wd-sub\">" + esc(fd(x.d, "ddd, mmm d, yyyy") + (x.k === "datetime" ? " \u00b7 " + tm(x) : "")) + "</span></div>"; });
  S("datecard", "Tear-off calendar card", "date datetime", function (x) { return card(x.d, x); });
  S("calicon", "Calendar icon", "date datetime", function (x) { return '<div class="wd-row">' + calIcon(x.d) + '<span class="wd-strong">' + esc(dateWords(x, DF)) + "</span></div>"; });
  S("month", "Month calendar", "date datetime", function (x) { var d = x.d, f = new Date(d.getFullYear(), d.getMonth(), 1), n = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate(), c = '<div class="wd-month"><div class="wd-mh">' + esc(MO[d.getMonth()] + " " + d.getFullYear()) + '</div><div class="wd-mg">';
    "SMTWTFS".split("").forEach(function (w) { c += "<b>" + w + "</b>"; }); for (var i = 0; i < f.getDay(); i++) c += "<i></i>"; for (i = 1; i <= n; i++) c += "<span" + (i === d.getDate() ? ' class="on"' : "") + ">" + i + "</span>"; return c + "</div></div>"; });
  S("datechip", "Date chip", "date datetime", function (x) { return chip("\ud83d\udcc5 " + dateWords(x, "mmm d, yyyy")); });
  S("longdate", "Long date (Tuesday, December 1, 2026)", "date datetime", function (x) { return '<span class="wd-strong">' + esc(dateWords(x, "dddd, mmmm d, yyyy")) + "</span>"; });
  S("usdate", "MM/DD/YYYY", "date datetime", function (x) { return '<span class="wd-mono">' + esc(dateWords(x, "mm/dd/yyyy")) + "</span>"; });
  S("usshort", "MM/DD/YY", "date datetime", function (x) { return '<span class="wd-mono">' + esc(dateWords(x, "mm/dd/yy")) + "</span>"; });
  S("eudate", "DD/MM/YYYY", "date datetime", function (x) { return '<span class="wd-mono">' + esc(dateWords(x, "dd/mm/yyyy")) + "</span>"; });
  S("isodate", "YYYY-MM-DD", "date datetime", function (x) { return '<span class="wd-mono">' + esc(dateWords(x, "yyyy-mm-dd")) + "</span>"; });
  S("dotsdate", "MM.DD.YYYY", "date datetime", function (x) { return '<span class="wd-mono">' + esc(dateWords(x, "mm.dd.yyyy")) + "</span>"; });
  S("yymmdd", "YYMMDD (date code)", "date datetime", function (x) { return '<span class="wd-mono wd-strong">' + esc(fd(x.d, "yymmdd")) + "</span>"; });
  S("daysfrom", "Days from today", "date datetime", function (x) { var n = daysFrom(x.d); return '<div class="wd-row">' + big(String(Math.abs(n)), n < 0 ? "var(--wi2)" : "var(--wp)") + '<span class="wd-sub">' + (n === 0 ? "today" : (Math.abs(n) === 1 ? "day" : "days") + (n < 0 ? " ago" : " to go")) + "<br>" + esc(fd(x.d, "mmm d, yyyy")) + "</span></div>"; });
  // times
  S("clock", "Clock face", "time datetime", function (x) { return '<div class="wd-row">' + clockSvg(x.d) + '<span class="wd-strong">' + esc(tm(x)) + "</span></div>"; });
  S("time12", "12-hour time (2:30 PM)", "time datetime", function (x) { return '<span class="wd-strong">' + esc(fd(x.d, "h:nn AM/PM")) + "</span>"; });
  S("time24", "24-hour time (14:30)", "time datetime", function (x) { return '<span class="wd-mono wd-strong">' + esc(fd(x.d, "hh:nn")) + "</span>"; });
  S("lcdtime", "LCD clock", "time datetime", function (x) { return lcd(fd(x.d, x.o.clock === "24" ? "hh:nn" : "h:nn"), x.o.clock === "24" ? "" : x.d.getHours() < 12 ? "AM" : "PM"); });
  // date ranges
  S("rangecards", "Two calendar cards", "drange", function (x) { return '<div class="wd-row">' + card(x.d, null, true) + '<span class="wd-arrow">\u2192</span>' + (x.d2 ? card(x.d2, null, true) : "") + "</div>"; });
  S("rangewords", "Dates and length", "drange", function (x) { var n = x.d2 ? Math.round((x.d2 - x.d) / 864e5) + 1 : 0; return '<div class="wd-row"><span class="wd-strong">' + esc(fd(x.d, "mmm d") + " to " + (x.d2 ? fd(x.d2, "mmm d, yyyy") : "?")) + "</span>" + (n ? chip(n + (n === 1 ? " day" : " days")) : "") + "</div>"; });
  // durations
  S("durwords", "Hours and minutes (1 h 30 min)", "dur", function (x) { return '<span class="wd-strong">' + esc(dur(x.n, true)) + "</span>"; });
  S("hms", "Clock digits (1:30:00)", "dur", function (x) { return '<span class="wd-mono wd-strong">' + esc(dur(x.n)) + "</span>"; });
  S("lcddur", "LCD timer", "dur", function (x) { return lcd(dur(x.n), ""); });
  S("stopface", "Stopwatch face", "dur", function (x) { var m = (x.n % 3600) / 3600, a = arc(m, 18, 22, 26, -90, 270), big2 = m > .5 ? 1 : 0;
    return '<div class="wd-row"><svg width="48" height="52" viewBox="0 0 44 48" aria-hidden="true"><rect x="17" y="0" width="10" height="6" rx="2" style="fill:var(--wp)"/><circle cx="22" cy="26" r="18" stroke-width="2.5" style="fill:var(--ws);stroke:var(--wp)"/>' + (m > 0 ? '<path d="M22 26 L22 8 A18 18 0 ' + big2 + ' 1 ' + a[0].toFixed(1) + " " + a[1].toFixed(1) + ' Z" style="fill:var(--wa)" fill-opacity=".3"/>' : "") + '<line x1="22" y1="26" x2="' + a[0].toFixed(1) + '" y2="' + a[1].toFixed(1) + '" stroke-width="2" stroke-linecap="round" style="stroke:var(--wbad)"/><circle cx="22" cy="26" r="2.5" style="fill:var(--wi)"/></svg><span class="wd-mono wd-strong">' + esc(dur(x.n)) + "</span></div>"; });
  S("timerring", "Timer ring", "dur", function (x) { var mx = (x.o.max ? +x.o.max : x.p.minutes ? +x.p.minutes : 60) * 60; return '<div class="wd-row">' + ringSvg(Math.min(1, x.n / mx), dur(x.n)) + "</div>"; }, "max");
  // numbers
  S("number", "Number with commas (1,234.5)", "num", function (x) { return '<span class="wd-strong wd-num">' + esc(numText(x)) + (unitTxt(x) ? " " + esc(unitTxt(x)) : "") + "</span>"; });
  S("unit", "Number and unit", "num", function (x) { return '<span class="wd-num"><b class="wd-strong">' + esc(grp(x.n, x.dec)) + '</b> <span class="wd-u">' + esc(unitTxt(x) || x.u || "") + "</span></span>"; }, "unit");
  S("negred", "Negatives in red", "num", function (x) { return '<span class="wd-strong wd-num" style="color:' + (x.n < 0 ? "var(--wbad)" : "var(--wi)") + '">' + esc(numText(x)) + "</span>"; });
  S("currency", "Money ($1,234.50)", "num", function (x) { return '<span class="wd-strong wd-num">' + esc(money(x, "symbol")) + "</span>"; }, "cur");
  S("accounting", "Accounting (($1,234.50))", "num", function (x) { return '<span class="wd-strong wd-num" style="color:' + (x.n < 0 ? "var(--wbad)" : "var(--wi)") + '">' + esc(money(x, "accounting")) + "</span>"; }, "cur");
  S("percentfmt", "Percent (85%)", "num", function (x) { var v = x.u === "%" || x.n > 1 ? x.n : x.n * 100; return '<span class="wd-strong wd-num">' + esc(grp(v, x.dec === undefined ? (v % 1 ? 1 : 0) : x.dec)) + "%</span>"; });
  S("scientific", "Scientific (1.23 \u00d7 10\u00b3)", "num", function (x) { if (!x.n) return '<span class="wd-num">0</span>'; var e = Math.floor(Math.log10(Math.abs(x.n))), m = x.n / Math.pow(10, e); return '<span class="wd-num wd-strong">' + esc((Math.round(m * 100) / 100) + " \u00d7 10") + "<sup>" + e + "</sup>" + (unitTxt(x) ? " " + esc(unitTxt(x)) : "") + "</span>"; });
  S("fraction", "Fraction (7 \u00bd)", "num", function (x) { var f = fraction(x.n); return '<span class="wd-num wd-strong">' + esc(f[0]) + (f[1] ? ' <span class="wd-frac">' + esc(f[1]) + "</span>" : "") + (unitTxt(x) ? " " + esc(unitTxt(x)) : "") + "</span>"; });
  S("compact", "Short (1.2K, 3.4M)", "num", function (x) { return '<span class="wd-num wd-strong">' + esc((x.money ? "$" : "") + compact(x.n)) + "</span>"; });
  S("leadingzeros", "Leading zeros (00042)", "num", function (x) { var dg = +x.o.digits || 5, s = String(Math.abs(Math.round(x.n))); while (s.length < dg) s = "0" + s; return '<span class="wd-mono wd-strong">' + (x.n < 0 ? "-" : "") + esc(s) + "</span>"; }, "digits");
  S("ordinal", "Ordinal (1st, 2nd, 3rd)", "num", function (x) { var o = ordinal(x.n); return '<span class="wd-num wd-strong">' + esc(o[0]) + "<sup>" + o[1] + "</sup></span>"; });
  S("bignumber", "Big number card", "num", function (x) { return '<div class="wd-bigcard"><div class="wd-bcl">' + esc(label(x.I, x.it) || "") + '</div><div class="wd-bcv">' + esc(numText(x)) + (unitTxt(x) ? '<span class="wd-u">' + esc(unitTxt(x)) + "</span>" : "") + "</div></div>"; });
  S("lcd", "LCD display", "num", function (x) { return lcd(grp(x.n, x.dec), unitTxt(x) || (x.u === "%" ? "%" : ""), x.o.caption || ""); });
  S("ring", "Progress ring", "num", function (x) { var f = frac(x); return '<div class="wd-row">' + ringSvg(f, Math.round(f * 100) + "%") + '<span class="wd-sub">' + esc(grp(x.n, x.dec) + " of " + grp(hi(x))) + "</span></div>"; }, "max");
  S("percentbar", "Progress bar", "num", function (x) { var f = frac(x); return '<div class="wd-pbar"><div class="wd-pbt"><i style="width:' + (f * 100).toFixed(1) + '%"></i></div><b>' + Math.round(f * 100) + "%</b></div>"; }, "max");
  S("gauge", "Dial gauge", "num", function (x) { var f = frac(x), a = arc(f, 50, 70, 64, 180, 360), ticks = "";
    for (var i = 0; i <= 4; i++) { var t1 = arc(i / 4, 58, 70, 64, 180, 360), t2 = arc(i / 4, 64, 70, 64, 180, 360); ticks += '<line x1="' + t1[0].toFixed(1) + '" y1="' + t1[1].toFixed(1) + '" x2="' + t2[0].toFixed(1) + '" y2="' + t2[1].toFixed(1) + '" stroke-width="1.5" style="stroke:var(--wi2)"/>'; }
    var e = arc(f, 52, 70, 64, 180, 360);
    return '<div class="wd-row"><svg width="150" height="86" viewBox="0 0 140 80" aria-hidden="true"><path d="M18 64 A52 52 0 0 1 122 64" fill="none" stroke-width="12" stroke-linecap="round" style="stroke:var(--wl)"/>' + (f > 0 ? '<path d="M18 64 A52 52 0 0 1 ' + e[0].toFixed(1) + " " + e[1].toFixed(1) + '" fill="none" stroke-width="12" stroke-linecap="round" style="stroke:var(--wp)"/>' : "") + ticks + '<line x1="70" y1="64" x2="' + a[0].toFixed(1) + '" y2="' + a[1].toFixed(1) + '" stroke-width="3" stroke-linecap="round" style="stroke:var(--wi)"/><circle cx="70" cy="64" r="5" style="fill:var(--wa)"/><text x="18" y="78" text-anchor="middle" font-size="9" style="fill:var(--wi2)">' + esc(grp(lo(x))) + '</text><text x="122" y="78" text-anchor="middle" font-size="9" style="fill:var(--wi2)">' + esc(grp(hi(x))) + '</text></svg><span class="wd-big">' + esc(grp(x.n, x.dec)) + '</span><span class="wd-u">' + esc(unitTxt(x)) + "</span></div>"; }, "max");
  S("thermo", "Thermometer", "num", function (x) { var f = frac(x), hgt = 8 + 76 * f, c = f > .8 ? "var(--wbad)" : f > .6 ? "var(--wwarn)" : "var(--wp)";
    return '<div class="wd-row"><svg width="40" height="110" viewBox="0 0 46 112" aria-hidden="true"><rect x="14" y="4" width="16" height="88" rx="8" stroke-width="1.5" style="fill:var(--ws2);stroke:var(--wi2)"/><rect x="17" y="' + (92 - hgt).toFixed(1) + '" width="10" height="' + (hgt + 2).toFixed(1) + '" rx="5" style="fill:' + c + '"/><circle cx="22" cy="96" r="12" stroke-width="1.5" style="fill:' + c + ';stroke:var(--wi2)"/></svg><span class="wd-big" style="color:' + c + '">' + esc(grp(x.n, x.dec)) + (unitTxt(x) || "") + "</span></div>"; }, "max");
  S("battery", "Battery", "num", function (x) { var f = frac(x), c = f < .2 ? "var(--wbad)" : f < .4 ? "var(--wwarn)" : "var(--wok)"; return '<div class="wd-row"><div class="wd-bat"><i style="width:' + (f * 100).toFixed(1) + "%;background:" + c + '"></i></div><b class="wd-batn"></b><span class="wd-big" style="color:' + c + '">' + Math.round(f * 100) + "%</span></div>"; }, "max");
  S("tank", "Tank level", "num", function (x) { var f = frac(x), hgt = 76 * f;
    return '<div class="wd-row"><svg width="56" height="86" viewBox="0 0 64 96" aria-hidden="true"><rect x="6" y="8" width="52" height="84" rx="8" stroke-width="2" style="fill:var(--ws2);stroke:var(--wi2)"/><rect x="22" y="2" width="20" height="7" rx="2" style="fill:var(--wi2)"/><rect x="10" y="' + (88 - hgt).toFixed(1) + '" width="44" height="' + hgt.toFixed(1) + '" rx="5" style="fill:var(--wp)"/></svg><div><div class="wd-big">' + esc(grp(x.n, x.dec)) + " " + esc(unitTxt(x)) + '</div><div class="wd-sub">' + Math.round(f * 100) + "% full</div></div></div>"; }, "max");
  S("starsview", "Stars", "num", function (x) { var mx = Math.max(1, Math.min(10, Math.round(hi(x)))), n = x.n, s = ""; for (var i = 1; i <= mx; i++) s += '<span class="' + (n >= i ? "on" : n >= i - .5 ? "half" : "") + '">\u2605</span>'; return '<span class="wd-stars" aria-label="' + esc(n + " of " + mx) + '">' + s + "</span>"; }, "max");
  S("rangecheck", "In-range check", "num", function (x) { var a = x.o.min !== undefined && x.o.min !== "" ? +x.o.min : x.p.min, b = x.o.max !== undefined && x.o.max !== "" ? +x.o.max : x.p.max, okA = a === undefined || a === "" || x.n >= +a, okB = b === undefined || b === "" || x.n <= +b, ok = okA && okB;
    return '<div class="wd-row">' + chip((ok ? "\u2713 " : "\u2717 ") + grp(x.n, x.dec) + (unitTxt(x) ? " " + unitTxt(x) : ""), ok ? "var(--wok)" : "var(--wbad)", "solid") + '<span class="wd-sub">' + esc(ok ? "In range" : okA ? "Above " + b : "Below " + a) + (a !== undefined && a !== "" && b !== undefined && b !== "" ? " (" + esc(a + " to " + b) + ")" : "") + "</span></div>"; }, "range");
  S("bullet", "Target bar", "num", function (x) { var f = frac(x), tg = x.o.target !== undefined && x.o.target !== "" ? +x.o.target : (lo(x) + hi(x)) * .8, tf = Math.max(0, Math.min(1, (tg - lo(x)) / (hi(x) - lo(x) || 1)));
    return '<div class="wd-bullet"><div class="wd-bt"><i style="width:' + (f * 100).toFixed(1) + '%"></i><em style="left:' + (tf * 100).toFixed(1) + '%"></em></div><b>' + esc(grp(x.n, x.dec)) + "</b></div>"; }, "max target");
  // text
  S("chip", "Chip", "text num choice date datetime time dur", function (x) { return chip(x.t); });
  S("bigtext", "Big bold text", "text num choice date datetime time dur drange geo", function (x) { return big(x.t); });
  S("highlight", "Highlighted", "text num choice date datetime time dur drange", function (x) { return '<mark class="wd-mark">' + esc(x.t) + "</mark>"; });
  S("caps", "All capitals", "text choice", function (x) { return '<span class="wd-strong" style="text-transform:uppercase;letter-spacing:.04em">' + esc(x.t) + "</span>"; });
  S("tags", "Tags (split at commas)", "text", function (x) { return '<span class="wd-tags">' + x.t.split(/\s*[,;]\s*/).filter(Boolean).map(function (t, i) { return chip(t, i % 2 ? "var(--wa)" : "var(--wp)"); }).join("") + "</span>"; });
  S("note", "Sticky note", "text", function (x) { return '<div class="wd-note">' + esc(x.t) + "</div>"; });
  S("initials", "Initials badge", "text", function (x) { var w = x.t.trim().split(/\s+/), ini = (w.length > 1 ? w[0].charAt(0) + w[w.length - 1].charAt(0) : x.t.slice(0, 2)).toUpperCase(); return '<div class="wd-row"><span class="wd-av">' + esc(ini) + '</span><span class="wd-strong">' + esc(x.t) + "</span></div>"; });
  S("lotcode", "Lot code tag", "text num", function (x) { return '<span class="wd-lot"><svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="8" cy="8" r="1.6" fill="currentColor"/></svg>' + esc(x.t) + "</span>"; });
  S("qr", "QR code", "text num choice date datetime geo", function (x) { var q = QRX.svg(x.t, +x.o.size || 120); return q ? '<div class="wd-code">' + q + '<span class="wd-sub">' + esc(x.t.length > 40 ? x.t.slice(0, 40) + "\u2026" : x.t) + "</span></div>" : chip("Too long for a QR code", "var(--wwarn)"); }, "size");
  S("barcode", "Barcode (Code 128)", "text num choice", function (x) { var b = QRX.bars(x.t); return b ? '<div class="wd-code wd-bar">' + b + '<span class="wd-mono">' + esc(x.t) + "</span></div>" : chip(x.t); });
  S("state", "US state outline", "text choice", function (x) { var st = stateOf(x.I, x.t), ic = st && x.I && x.I.def && x.I.def.icons && x.I.def.icons["st-" + st[0].toLowerCase()];
    return '<div class="wd-row">' + (ic ? '<svg class="wd-state" width="54" height="54" viewBox="0 0 24 24" aria-hidden="true">' + sanitize(ic).replace(/currentColor/g, "var(--wp)") + "</svg>" : "") + '<div><div class="wd-strong">' + esc(st ? st[1] : x.t) + "</div>" + (st ? '<div class="wd-sub">' + st[0] + "</div>" : "") + "</div></div>"; });
  S("contact", "Contact card", "text", function (x) { var l = linkOf(x.t); return '<div class="wd-contact"><span class="wd-av">' + (/^mailto:/.test(l) ? "\u2709" : /^tel:/.test(l) ? "\u260e" : /^https:/.test(l) ? "\ud83d\udd17" : esc(x.t.trim().charAt(0).toUpperCase())) + "</span>" + (l ? '<a href="' + esc(l) + '"' + (/^https:/.test(l) ? ' target="_blank" rel="noopener noreferrer"' : "") + ">" + esc(x.it.base === "phone" ? phoneFmt(x.t) : x.t) + "</a>" : '<span class="wd-strong">' + esc(x.t) + "</span>") + "</div>"; });
  S("link", "Tap-to-open link", "text", function (x) { var l = linkOf(x.t); return l ? '<a class="wd-link" href="' + esc(l) + '"' + (/^https:/.test(l) ? ' target="_blank" rel="noopener noreferrer"' : "") + ">" + esc(x.t) + " \u2197</a>" : esc(x.t); });
  S("phonefmt", "Phone ((555) 123-4567)", "text num", function (x) { return '<span class="wd-strong wd-num">' + esc(phoneFmt(x.t)) + "</span>"; });
  S("colorchip", "Color swatch", "text choice", function (x) { var c = okColor(x.t) || okColor((x.sel && x.sel[0] && x.sel[0].c) || ""); return '<div class="wd-row"><span class="wd-sw" style="background:' + (c || "transparent") + '"></span><span class="wd-mono">' + esc(x.t) + "</span></div>"; });
  // choices
  S("chipc", "Colored chips", "choice", function (x) { return '<span class="wd-tags">' + x.sel.map(function (s) { return chip(s.l, tone(s.l, s.c), "solid"); }).join("") + "</span>"; });
  S("status", "Status light", "choice", function (x) { return '<span class="wd-tags">' + x.sel.map(function (s) { var c = tone(s.l, s.c); return '<span class="wd-status" style="--wdc:' + c + '"><i></i>' + esc(s.l) + "</span>"; }).join("") + "</span>"; });
  S("traffic", "Traffic light", "choice", function (x) { var s = x.sel[0], c = tone(s.l, s.c), lights = ["var(--wok)", "var(--wwarn)", "var(--wbad)"], on = c === "var(--wbad)" ? 2 : c === "var(--wwarn)" ? 1 : c === "var(--wok)" ? 0 : -1;
    return '<div class="wd-row"><span class="wd-traffic">' + lights.map(function (l, i) { return '<i style="background:' + l + (i === on || on < 0 && i === 0 ? ";opacity:1;box-shadow:0 0 12px " + l : "") + '"></i>'; }).join("") + '</span><span class="wd-strong" style="color:' + c + '">' + esc(s.l) + "</span></div>"; });
  S("steps", "Progress steps", "choice", function (x) { var at = x.sel[0] ? x.sel[0].i : -1; return '<div class="wd-steps">' + x.opts.map(function (o, i) { return '<div class="' + (i < at ? "done" : i === at ? "on" : "") + '"><i>' + (i < at ? "\u2713" : i + 1) + "</i><span>" + esc(o.l) + "</span></div>"; }).join("") + "</div>"; });
  S("chevrons", "Chevron steps", "choice", function (x) { var at = x.sel[0] ? x.sel[0].i : -1; return '<div class="wd-chev">' + x.opts.map(function (o, i) { return '<span class="' + (i < at ? "done" : i === at ? "on" : "") + '">' + esc(o.l) + "</span>"; }).join("") + "</div>"; });
  S("specresult", "Result banner", "choice num", function (x) { var t = x.k === "num" ? null : x.sel[0], c, word;
    if (x.k === "num") { var a = x.p.min, b = x.p.max, ok = (a === undefined || a === "" || x.n >= +a) && (b === undefined || b === "" || x.n <= +b); c = ok ? "var(--wok)" : "var(--wbad)"; word = ok ? "IN SPEC" : "OUT OF SPEC"; }
    else { c = tone(t.l, t.c); word = t.l; }
    return '<div class="wd-banner" style="--wdc:' + c + '">' + (c === "var(--wbad)" ? "\u2717 " : c === "var(--wok)" ? "\u2713 " : "") + esc(String(word).toUpperCase()) + "</div>"; });
  S("badge", "Pass / fail badge", "choice bool", function (x) { var t = x.k === "bool" ? (x.b ? "Yes" : "No") : x.sel[0].l, c = x.k === "bool" ? (x.b ? "var(--wok)" : "var(--wbad)") : tone(t, x.sel[0].c), mk = c === "var(--wbad)" ? "\u2717" : c === "var(--wok)" ? "\u2713" : c === "var(--wwarn)" ? "!" : "\u2022";
    return '<div class="wd-row"><span class="wd-badge" style="background:' + c + '">' + mk + '</span><span class="wd-strong" style="color:' + c + '">' + esc(t) + "</span></div>"; });
  // yes / no
  S("check", "Check badge", "bool", function (x) { return chip((x.b ? "\u2713 " : "\u2717 ") + (x.it.base === "ack" ? (x.b ? "Agreed" : "Not agreed") : x.b ? "Yes" : "No"), x.b ? "var(--wok)" : "var(--wbad)", "solid"); });
  S("stamp", "Approved stamp", "bool choice", function (x) { var t = x.k === "bool" ? (x.it.base === "ack" ? "Agreed" : "Approved") : x.sel[0].l, c = x.k === "bool" ? "var(--wok)" : tone(t, x.sel[0].c); return '<span class="wd-stamp" style="--wdc:' + c + '">' + esc(String(t).toUpperCase()) + "</span>"; });
  // pictures and files
  S("gallery", "Thumbnail strip", "media", function (x) { return x.files.length ? '<div class="wd-gal">' + x.files.slice(0, 8).map(function (u) { return '<img src="' + esc(u) + '" alt="">'; }).join("") + "</div>" : chip(x.t); });
  S("hero", "One large picture", "media", function (x) { return x.files.length ? '<div class="wd-hero"><img src="' + esc(x.files[0]) + '" alt="">' + (x.count > 1 ? "<span>+" + (x.count - 1) + "</span>" : "") + "</div>" : chip(x.t); });
  S("polaroid", "Snapshot", "media", function (x) { return x.files.length ? '<div class="wd-pol"><img src="' + esc(x.files[0]) + '" alt=""><span>' + esc(x.when ? show({ base: "timestamp" }, x.when) : x.t) + "</span></div>" : chip(x.t); });
  S("sigcard", "Signature card", "media", function (x) { return '<div class="wd-sig">' + (x.files[0] ? '<img src="' + esc(x.files[0]) + '" alt="Signature">' : "") + "<div>" + esc(x.t) + (x.when ? " \u00b7 " + esc(show({ base: "timestamp" }, x.when)) : "") + "</div></div>"; });
  S("countchip", "Count chip", "media", function (x) { return chip(x.t); });
  // places
  S("coords", "Coordinates card", "geo", function (x) { return '<div class="wd-row">' + PIN + '<span class="wd-mono">' + esc(x.lat.toFixed(5) + ", " + x.lng.toFixed(5)) + "</span></div>"; });
  S("dms", "Degrees, minutes, seconds", "geo", function (x) { return '<div class="wd-row">' + PIN + '<span class="wd-mono">' + esc(dms(x.lat, "N", "S") + "  " + dms(x.lng, "E", "W")) + "</span></div>"; });
  S("maplink", "Open in maps link", "geo", function (x) { var u = "https://www.openstreetmap.org/?mlat=" + x.lat.toFixed(6) + "&mlon=" + x.lng.toFixed(6) + "#map=17/" + x.lat.toFixed(6) + "/" + x.lng.toFixed(6); return '<div class="wd-row">' + PIN + '<a class="wd-link" target="_blank" rel="noopener noreferrer" href="' + esc(u) + '">' + esc(x.lat.toFixed(5) + ", " + x.lng.toFixed(5)) + " \u2197</a></div>"; });
  // money in any of many national currencies
  function money(x, how) { return moneyText(x.n, x.o.cur || "USD", how, x.o.dec !== undefined && x.o.dec !== "" ? x.o.dec : undefined, x.o.sep).trim(); }
  S("money", "Money in a chosen currency (\u20ac1,234.50)", "num", function (x) { return '<span class="wd-strong wd-num">' + esc(money(x, "symbol")) + "</span>"; }, "cur");
  S("moneyacct", "Accounting in a chosen currency ((\u20ac1,234.50))", "num", function (x) { return '<span class="wd-strong wd-num" style="color:' + (x.n < 0 && x.o.red !== false ? "var(--wbad)" : "var(--wi)") + '">' + esc(money(x, "accounting")) + "</span>"; }, "cur");
  S("moneycode", "Money with currency code (EUR 1,234.50)", "num", function (x) { return '<span class="wd-strong wd-num">' + esc(money(x, "code")) + "</span>"; }, "cur");
  S("moneylocal", "Money the phone's local way", "num", function (x) { return '<span class="wd-strong wd-num">' + esc(money(x, "locale")) + "</span>"; }, "cur");
  /* ---- Excel's Format Cells: one style per category, each with its own format code ---- */
  var XLS = [["xl-general", "Excel: General", "General", "num text"], ["xl-number", "Excel: Number (1,234.50)", "#,##0.00", "num"], ["xl-numred", "Excel: Number, negatives red in parentheses", "#,##0.00_);[Red](#,##0.00)", "num"],
    ["xl-currency", "Excel: Currency ($1,234.50)", "$#,##0.00_);[Red]($#,##0.00)", "num"], ["xl-accounting", "Excel: Accounting ($ 1,234.50)", '_($* #,##0.00_);_($* (#,##0.00);_($* "-"??_);_(@_)', "num"],
    ["xl-shortdate", "Excel: Short date (12/1/2026)", "m/d/yyyy", "date datetime"], ["xl-longdate", "Excel: Long date (Tuesday, December 1, 2026)", "dddd, mmmm d, yyyy", "date datetime"],
    ["xl-time", "Excel: Time (1:30:55 PM)", "h:mm:ss AM/PM", "time datetime"], ["xl-elapsed", "Excel: Elapsed time ([h]:mm:ss)", "[h]:mm:ss", "dur"],
    ["xl-percent", "Excel: Percentage (12.50%)", "0.00%", "num"], ["xl-fraction", "Excel: Fraction (1 1/4)", "# ?/?", "num"], ["xl-scientific", "Excel: Scientific (1.23E+04)", "0.00E+00", "num"],
    ["xl-text", "Excel: Text (@)", "@", "text num"], ["xl-zip", "Excel: Special, ZIP code (00123)", "00000", "num text"], ["xl-zip4", "Excel: Special, ZIP+4 (12345-6789)", "00000-0000", "num text"],
    ["xl-phone", "Excel: Special, phone number ((555) 123-4567)", "[<=9999999]###-####;(###) ###-####", "num text"], ["xl-ssn", "Excel: Special, Social Security number", "000-00-0000", "num text"],
    ["xl-custom", "Excel: Custom format code", "#,##0.00;[Red]-#,##0.00;0", "num date datetime time dur text"]];
  function xlCode(x) { var d = XLD[x.sid] || XLD["xl-custom"], c = x.o.code || d; if (!x.o.code && x.o.cur && /\$/.test(c)) c = c.replace(/\$/g, '"' + (CUR_BY[x.o.cur] || CUR_BY.USD)[2] + '"'); return c; }
  function xlVal(x) { if (x.k === "num") { var n = x.n; if (x.u === "%" && /%/.test(xlCode(x).replace(/"[^"]*"/g, ""))) n = n / 100; if (x.sid === "xl-text" || x.sid === "xl-general" && !isFinite(n)) return x.t; return n; }
    if (x.k === "dur") return x.n / 86400; if (x.k === "date" || x.k === "datetime" || x.k === "time") return x.d; if (/^xl-(zip|zip4|phone|ssn)$/.test(x.sid) && /^\d+$/.test(String(x.t).replace(/\D/g, ""))) return +String(x.t).replace(/\D/g, ""); return x.t; }
  var XLD = {}; XLS.forEach(function (e) { XLD[e[0]] = e[2]; S(e[0], e[1], e[3], function (x) { var r = xlFormat(xlCode(x), xlVal(x)); return '<span class="wd-strong wd-num wd-xl"' + (r.color ? ' style="color:' + r.color + '"' : "") + ">" + esc(r.text) + "</span>"; }, "xl"); });
  /* ---- measurements: a picture that suits the quantity, in imperial, metric or both, colored by the OK range ---- */
  var Q = [["temp", "Temperature", "temp", "F", "C", "thermo", 0, 212, "thermometer"], ["weight", "Weight", "mass", "lb", "kg", "scale", 0, 100, "scale"], ["dist", "Distance", "len", "mi", "km", "road", 0, 100, "road marker"],
    ["length", "Length", "len", "in", "cm", "ruler", 0, 36, "ruler"], ["pres", "Pressure", "pres", "psi", "bar", "dial", 0, 150, "pressure gauge"], ["vol", "Volume", "vol", "gal", "L", "beaker", 0, 10, "beaker"],
    ["speed", "Speed", "speed", "mph", "kmh", "speedo", 0, 120, "speedometer"], ["flow", "Flow rate", "flow", "gpm", "lpm", "pipe", 0, 100, "pipe"], ["torque", "Torque", "torque", "ftlb", "Nm", "dial", 0, 200, "torque dial"],
    ["area", "Area", "area", "sqft", "sqm", "area", 0, 5000, "floor plan"], ["light", "Light level", "light", "fc", "lux", "bulb", 0, 100, "light bulb"]];
  var Q1 = [["ph", "pH", "", "", "", "phstrip", 0, 14, "pH color strip"], ["volt", "Voltage", "volt", "V", "", "meter", 0, 240, "volt meter"], ["amp", "Current", "amp", "A", "", "meter", 0, 50, "amp meter"],
    ["watt", "Power", "power", "W", "", "meter", 0, 2000, "watt meter"], ["energy", "Energy", "energy", "kWh", "", "meter", 0, 100, "energy meter"], ["rh", "Humidity", "rh", "RH", "", "drop", 0, 100, "water drop"],
    ["db", "Sound level", "db", "dB", "", "bars", 0, 120, "sound bars"], ["rpm", "Rotation speed", "rot", "rpm", "", "speedo", 0, 6000, "tachometer"]];
  function mUnitOf(x, q) { var uid = x.uid; if (uid && U.BY[uid] && U.BY[uid].dim === q[2]) return uid; if (x.o.from && U.BY[x.o.from] && U.BY[x.o.from].dim === q[2]) return x.o.from; var pu = x.it.unit || x.p.unit; if (pu && U.BY[pu] && U.BY[pu].dim === q[2]) return pu; return q[3]; }
  function mFmt(n, d) { return grp(n, d !== undefined && d !== null && d !== "" ? +d : Math.abs(n) >= 100 ? 0 : 1); }
  function mSvg(kind, f, c) { f = Math.max(0, Math.min(1, f || 0)); var s = '<svg class="wd-mv" width="64" height="64" viewBox="0 0 64 64" aria-hidden="true">', e = "</svg>", T = 'style="fill:var(--ws2);stroke:var(--wi2)" stroke-width="1.5"', F = 'style="fill:' + c + '"';
    function needle(cx, cy, r, a0, a1) { var p = arc(f, r, cx, cy, a0, a1); return '<line x1="' + cx + '" y1="' + cy + '" x2="' + p[0].toFixed(1) + '" y2="' + p[1].toFixed(1) + '" stroke-width="2.5" stroke-linecap="round" style="stroke:' + c + '"/><circle cx="' + cx + '" cy="' + cy + '" r="3" style="fill:var(--wi)"/>'; }
    function track(cx, cy, r, a0, a1) { var a = arc(0, r, cx, cy, a0, a1), b = arc(1, r, cx, cy, a0, a1), q = arc(f, r, cx, cy, a0, a1), big = (a1 - a0) * f > 180 ? 1 : 0; return '<path d="M' + a[0].toFixed(1) + " " + a[1].toFixed(1) + " A" + r + " " + r + " 0 " + ((a1 - a0) > 180 ? 1 : 0) + " 1 " + b[0].toFixed(1) + " " + b[1].toFixed(1) + '" fill="none" stroke-width="6" stroke-linecap="round" style="stroke:var(--wl)"/>' + (f > 0 ? '<path d="M' + a[0].toFixed(1) + " " + a[1].toFixed(1) + " A" + r + " " + r + " 0 " + big + " 1 " + q[0].toFixed(1) + " " + q[1].toFixed(1) + '" fill="none" stroke-width="6" stroke-linecap="round" style="stroke:' + c + '"/>' : ""); }
    switch (kind) {
      case "thermo": var hh = 4 + 38 * f; return s + '<rect x="26" y="4" width="12" height="44" rx="6" ' + T + '/><circle cx="32" cy="52" r="9" ' + T + '/><rect x="29" y="' + (48 - hh).toFixed(1) + '" width="6" height="' + (hh + 2).toFixed(1) + '" rx="3" ' + F + '/><circle cx="32" cy="52" r="6" ' + F + "/>" + [12, 22, 32, 42].map(function (y) { return '<line x1="40" y1="' + y + '" x2="45" y2="' + y + '" style="stroke:var(--wi2)"/>'; }).join("") + e;
      case "scale": return s + '<path d="M6 58 L12 30 H52 L58 58 Z" ' + T + '/><rect x="4" y="22" width="56" height="6" rx="3" ' + T + '/><circle cx="32" cy="44" r="10" style="fill:var(--ws);stroke:var(--wi2)" stroke-width="1.5"/>' + needle(32, 44, 8, 200, 340) + e;
      case "road": return s + '<path d="M8 60 L26 6 H38 L56 60 Z" style="fill:var(--wl)"/>' + [0, 1, 2, 3].map(function (i) { return '<rect x="31" y="' + (10 + i * 13) + '" width="2" height="7" style="fill:var(--ws)"/>'; }).join("") + '<circle cx="' + (32).toFixed(1) + '" cy="' + (56 - 48 * f).toFixed(1) + '" r="5" ' + F + "/>" + e;
      case "ruler": var w = 56 * f, tk = ""; for (var i = 0; i <= 14; i++) tk += '<line x1="' + (4 + i * 4) + '" y1="26" x2="' + (4 + i * 4) + '" y2="' + (i % 2 ? 31 : 35) + '" style="stroke:var(--wi2)"/>'; return s + '<rect x="2" y="24" width="60" height="16" rx="2" ' + T + "/>" + tk + '<rect x="4" y="44" width="' + w.toFixed(1) + '" height="6" rx="3" ' + F + "/>" + e;
      case "dial": return s + '<circle cx="32" cy="34" r="27" style="fill:var(--ws);stroke:var(--wi2)" stroke-width="1.5"/>' + track(32, 34, 21, 135, 405) + needle(32, 34, 17, 135, 405) + '<rect x="28" y="58" width="8" height="5" ' + T + "/>" + e;
      case "speedo": return s + track(32, 40, 26, 180, 360) + needle(32, 40, 22, 180, 360) + e;
      case "meter": return s + '<rect x="4" y="10" width="56" height="44" rx="5" ' + T + '/><path d="M12 44 A24 24 0 0 1 52 44" fill="none" stroke-width="1.5" style="stroke:var(--wi2)"/>' + needle(32, 48, 24, 205, 335) + e;
      case "beaker": var bh = 40 * f; return s + '<path d="M14 6 H50 M18 6 V54 a4 4 0 0 0 4 4 H42 a4 4 0 0 0 4 -4 V6" fill="none" stroke-width="2" style="stroke:var(--wi2)"/><rect x="19" y="' + (57 - bh).toFixed(1) + '" width="26" height="' + bh.toFixed(1) + '" rx="2" ' + F + ' opacity=".85"/>' + [18, 30, 42].map(function (y) { return '<line x1="18" y1="' + y + '" x2="24" y2="' + y + '" style="stroke:var(--wi2)"/>'; }).join("") + e;
      case "pipe": var pw = 52 * f; return s + '<rect x="2" y="22" width="60" height="20" rx="4" ' + T + '/><rect x="6" y="26" width="' + pw.toFixed(1) + '" height="12" rx="3" ' + F + ' opacity=".8"/><path d="M20 32 h14 l-4 -4 M34 32 l-4 4 M40 32 h14 l-4 -4 M54 32 l-4 4" fill="none" stroke-width="1.8" style="stroke:var(--wi)"/>' + e;
      case "area": var aw = Math.max(4, 50 * Math.sqrt(f)); return s + '<rect x="7" y="7" width="50" height="50" rx="2" style="fill:none;stroke:var(--wi2)" stroke-width="1.5" stroke-dasharray="3 3"/><rect x="7" y="' + (57 - aw).toFixed(1) + '" width="' + aw.toFixed(1) + '" height="' + aw.toFixed(1) + '" rx="2" ' + F + ' opacity=".8"/>' + e;
      case "bulb": return s + '<circle cx="32" cy="26" r="' + (14 + 10 * f).toFixed(1) + '" style="fill:' + c + '" opacity="' + (.12 + .3 * f).toFixed(2) + '"/><path d="M32 8 a16 16 0 0 1 9 29 v7 h-18 v-7 a16 16 0 0 1 9 -29z" style="fill:' + c + ';stroke:var(--wi2)" stroke-width="1.5" opacity="' + (.35 + .65 * f).toFixed(2) + '"/><rect x="24" y="46" width="16" height="9" rx="2" ' + T + "/>" + e;
      case "phstrip": var cs = ["#E53935", "#F4511E", "#FB8C00", "#FDD835", "#C0CA33", "#7CB342", "#43A047", "#00897B", "#039BE5", "#1E88E5", "#3949AB", "#5E35B1", "#8E24AA", "#6A1B9A", "#4A148C"], st = "";
        cs.forEach(function (k, i) { st += '<rect x="' + (2 + i * 4) + '" y="24" width="4" height="14" style="fill:' + k + '"/>'; }); var px = 2 + 60 * f; return s + st + '<path d="M' + px.toFixed(1) + " 22 l-5 -8 h10 z\" style=\"fill:var(--wi)\"/><rect x=\"" + (px - 1.5).toFixed(1) + '" y="22" width="3" height="20" style="fill:var(--wi)"/>' + e;
      case "drop": var dh = 44 * f; return s + '<defs><clipPath id="wdc' + (++DROPN) + '"><path d="M32 6 C32 6 12 30 12 42 a20 20 0 0 0 40 0 C52 30 32 6 32 6z"/></clipPath></defs><path d="M32 6 C32 6 12 30 12 42 a20 20 0 0 0 40 0 C52 30 32 6 32 6z" ' + T + '/><rect clip-path="url(#wdc' + DROPN + ')" x="10" y="' + (62 - dh).toFixed(1) + '" width="44" height="' + dh.toFixed(1) + '" ' + F + ' opacity=".85"/>' + e;
      case "bars": var on = Math.round(f * 10), b2 = ""; for (var j = 0; j < 10; j++) b2 += '<rect x="' + (3 + j * 6) + '" y="' + (52 - j * 4.4).toFixed(1) + '" width="4" height="' + (8 + j * 4.4).toFixed(1) + '" rx="1" style="fill:' + (j < on ? (j > 7 ? "var(--wbad)" : j > 5 ? "var(--wwarn)" : "var(--wok)") : "var(--wl)") + '"/>'; return s + b2 + e; }
    return "";
  }
  var DROPN = 0;
  function mDraw(x, q, sys) {
    var src = q[2] ? mUnitOf(x, q) : "", main = src, alt = "";
    if (q[4]) { var imp = U.BY[src] && /^(F|lb|oz|ton|in|ft|yd|mi|mil|sqft|acre|floz|cup|gal|cuft|psi|inHg|mph|fpm|gpm|cfm|ftlb|inlb|fc)$/.test(src);
      if (sys === "imp") main = x.o.to && U.BY[x.o.to] && U.BY[x.o.to].dim === q[2] ? x.o.to : imp ? src : q[3];
      else if (sys === "met") main = x.o.to && U.BY[x.o.to] && U.BY[x.o.to].dim === q[2] ? x.o.to : imp ? q[4] : src;
      else { main = src; alt = imp ? q[4] : q[3]; } }
    var v = q[2] ? U.convert(x.n, src, main) : x.n, va = alt ? U.convert(x.n, src, alt) : null;
    var dflt = function (k) { var b = k === "min" ? q[6] : q[7]; return q[3] && main !== q[3] && q[2] ? U.convert(b, q[3], main) : b; };
    var a = x.o.min !== undefined && x.o.min !== "" ? +x.o.min : dflt("min"), b = x.o.max !== undefined && x.o.max !== "" ? +x.o.max : dflt("max"), f = b === a ? 0 : (v - a) / (b - a);
    var lo = x.o.lo !== undefined && x.o.lo !== "" ? +x.o.lo : null, hi2 = x.o.hi !== undefined && x.o.hi !== "" ? +x.o.hi : null, spec = lo !== null || hi2 !== null, ok = (lo === null || v >= lo) && (hi2 === null || v <= hi2);
    var c = spec ? (ok ? "var(--wok)" : "var(--wbad)") : q[0] === "temp" ? (f > .7 ? "var(--wbad)" : f < .3 ? "#3B82F6" : "var(--wp)") : "var(--wp)";
    var ul = q[0] === "ph" ? "pH" : q[0] === "rh" ? "%RH" : U.label(main), ua = alt ? U.label(alt) : "", dec = x.o.dec !== undefined && x.o.dec !== "" ? x.o.dec : q[0] === "ph" ? 2 : undefined;
    var sub = [ua ? mFmt(va, dec) + " " + ua : "", spec ? (ok ? "\u2713 In spec" : lo !== null && v < lo ? "\u2717 Below " + mFmt(lo, dec) + " " + ul : "\u2717 Above " + mFmt(hi2, dec) + " " + ul) : ""].filter(Boolean).join(" \u00b7 ");
    return '<div class="wd-row wd-meas">' + mSvg(q[5], f, c) + '<div><div class="wd-strong wd-num" style="font-size:1.35em' + (spec ? ";color:" + c : "") + '">' + esc(q[0] === "ph" ? "pH " + mFmt(v, dec) : mFmt(v, dec) + " " + ul) + "</div>" + (sub ? '<div class="wd-sub">' + esc(sub) + "</div>" : "") + "</div></div>";
  }
  var MQ = {};
  Q.forEach(function (q) { var ui = U.label(q[3]), um = U.label(q[4]); MQ["m-" + q[0]] = MQ["m-" + q[0] + "-met"] = MQ["m-" + q[0] + "-both"] = q;
    S("m-" + q[0], q[1] + ", " + q[8] + " (" + ui + ")", "num", function (x) { return mDraw(x, q, "imp"); }, "meas");
    S("m-" + q[0] + "-met", q[1] + ", " + q[8] + " (" + um + ")", "num", function (x) { return mDraw(x, q, "met"); }, "meas");
    S("m-" + q[0] + "-both", q[1] + ", " + q[8] + " (" + ui + " and " + um + ")", "num", function (x) { return mDraw(x, q, "both"); }, "meas"); });
  Q1.forEach(function (q) { MQ["m-" + q[0]] = q; S("m-" + q[0], q[1] + ", " + q[8] + (q[3] ? " (" + (q[0] === "rh" ? "%RH" : U.label(q[3])) + ")" : ""), "num", function (x) { return mDraw(x, q, "imp"); }, "meas"); });
  /* ---- typed patterns shown neatly: phone with extension, postal codes, IDs ---- */
  [["phoneext", "Phone with extension ((555) 123-4567 ext. 12)"], ["intlphone", "International phone (+44 20 7946 0958)"], ["zip", "US ZIP code (60601)"], ["zip4", "ZIP+4 (60601-1234)"], ["capostal", "Canadian postal code (K1A 0B1)"],
    ["ukpost", "UK postcode (SW1A 1AA)"], ["ssn", "Hidden ID, last 4 shown (***-**-6789)"], ["ein", "Employer ID (12-3456789)"], ["card", "Card number, last 4 shown (\u2022\u2022\u2022\u2022 3456)"], ["mac", "MAC address (00:1A:2B:3C:4D:5E)"],
    ["ip", "IP address"], ["custom", "Your own pattern (LOT-####-AA)"]].forEach(function (e) { var k = e[0];
    S("pat-" + k, e[1], "text num", function (x) { var m = MASKS[k], t = m.fmt(String(x.t), x.o.pat || x.p.maskPat), ok = m.ok(t, x.o.pat || x.p.maskPat);
      if (k === "ssn") t = ok ? "***-**-" + t.slice(-4) : t; if (k === "card") { var dg = t.replace(/\D/g, ""); t = dg.length >= 8 ? "\u2022\u2022\u2022\u2022 " + dg.slice(-4) : t; }
      return '<span class="wd-strong wd-num' + (/^(ssn|card|mac|ip|ein)$/.test(k) ? " wd-mono" : "") + '"' + (ok ? "" : ' style="color:var(--wwarn)" title="' + esc(m.bad) + '"') + ">" + esc(t) + "</span>"; }, k === "custom" ? "pat" : ""); });
  /* a few text styles only make sense on plain-text answers */
  var ONLY = { state: /^(text|list|lookup|hidden|formula|code)$/, contact: /^(text|email|phone|url|lookup|hidden|person|curuser)$/, link: /^(text|email|phone|url|lookup|hidden|formula)$/,
    phonefmt: /^(text|phone|number|integer|lookup|hidden)$/, colorchip: /^(text|list|lookup|hidden)$/, initials: /^(text|name|initials|person|curuser|lookup|hidden)$/,
    tags: /^(text|textarea|lookup|hidden|formula|voice)$/, "xl-text": /./, note: /^(text|textarea|voice|lookup|hidden|formula|corrective)$/ };
  var PATB = /^(text|phone|code|number|integer|lookup|hidden|formula|autoid|barcode)$/;
  var BY = {}; L.forEach(function (s) { BY[s.id] = s; s.only = ONLY[s.id] || (/^pat-/.test(s.id) ? PATB : null); });
  function fits(it, id) { var s = BY[id]; return !!s && s.kinds.indexOf(kind(it)) >= 0 && (!s.only || s.only.test(it.base)); }
  function listFor(it) { return L.filter(function (s) { return fits(it, s.id); }); }
  /* a sample answer for previews when the field is still blank */
  function sample(it) {
    var k = kind(it), t = new Date(), iso = t.getFullYear() + "-" + p2(t.getMonth() + 1) + "-" + p2(t.getDate()), p = it.props || {};
    switch (k) {
      case "date": return it.base === "formula" ? iso : iso;
      case "datetime": return iso + "T14:30";
      case "time": return it.base === "time" ? "14:30" : iso + "T14:30";
      case "drange": var e = new Date(t.getTime() + 4 * 864e5); return { start: iso, end: e.getFullYear() + "-" + p2(e.getMonth() + 1) + "-" + p2(e.getDate()) };
      case "dur": return it.base === "stopwatch" ? { seconds: 5400 } : it.base === "countdown" ? { left: 1500 } : 5400;
      case "num": var mx = p.max !== undefined && p.max !== "" ? +p.max : it.base === "rating" ? 5 : 100, mn = p.min !== undefined && p.min !== "" ? +p.min : 0, n = Math.round((mn + (mx - mn) * .72) * 10) / 10; if (it.base === "rating") n = 4;
        return it.base === "measure" || it.base === "ccp" ? { value: n, unit: p.unit || "" } : it.base === "currency" ? { amount: 1234.5 } : it.base === "formula" ? n : n;
      case "choice": if (it.base !== "list") return { result: "pass" }; var o = it.options || []; if (!o.length) return null; var pk = o[Math.min(1, o.length - 1)].value; return it.mode === "multi" ? o.slice(0, 2).map(function (q) { return q.value; }) : pk;
      case "bool": return it.base === "ack" ? { agreed: true } : true;
      case "media": var u = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="160" height="120"><defs><linearGradient id="g" x2="1" y2="1"><stop offset="0" stop-color="#5B8DEF"/><stop offset="1" stop-color="#A6E3C8"/></linearGradient></defs><rect width="160" height="120" fill="url(#g)"/><circle cx="120" cy="34" r="14" fill="#fff" opacity=".8"/><path d="M0 120 50 60 90 100 115 80 160 120z" fill="#fff" opacity=".55"/></svg>');
        return it.base === "photo" || it.base === "file" ? [{ file: u, taken: iso + "T09:15:00Z" }, { file: u }] : { file: u, name: "Sam Rivera", signed: iso + "T09:15:00Z" };
      case "geo": return { lat: 41.87811, lng: -87.62980 };
      default: var b = it.base; return b === "corrective" ? { action: "Re-cleaned the line", owner: "Sam" } : b === "address" ? { street: "233 S Wacker Dr", city: "Chicago", region: "IL", postal: "60606" } : b === "email" ? "sam@example.com" : b === "phone" ? "5551234567" : b === "url" ? "https://example.com" : b === "initials" ? "SR" : b === "name" ? { first: "Sam", last: "Rivera" } : b === "code" || b === "autoid" ? "LOT-26-1042" : b === "barcode" ? { text: "0123456789" } : it.dispSample || "Illinois";
    }
  }
  /* HTML for an answer in a style, or "" when it's blank or the style doesn't fit */
  function html(I, it, v, id) {
    var s = BY[id || it.display]; if (!s || !fits(it, s.id)) return "";
    var x = norm(I, it, v); if (!has(x)) return ""; x.sid = s.id;
    SEPX = x.o.sep || "";
    try { return s.draw(x); } catch (e) { return esc(x.t || ""); } finally { SEPX = ""; }
  }
  return { list: L, by: BY, mq: MQ, xld: XLD, kind: kind, fits: fits, listFor: listFor, html: html, sample: sample, states: ST };
})();

/* show a field's answer in its display style; tapping it opens the normal answer box */
var NO_INPUT = { formula: 1, created: 1, autoid: 1, lookup: 1, hidden: 1, curuser: 1, timestamp: 0 };
function displayOn(I, it, w, cw, rec, getV) {
  if (!it.display || !DSP.fits(it, it.display)) return;
  var mode = it.dispMode || (/^(stopwatch|countdown)$/.test(it.base) ? "above" : "tap"), editing = false, dv = h("div", { class: "wab-disp wd-s-" + it.display, "data-disp": it.display });
  w.insertBefore(dv, cw);
  function draw() {
    var v = getV(), blank = blankStored(it, v), sample = blank && I.design, html = DSP.html(I, it, sample ? DSP.sample(it) : v);
    var noIn = NO_INPUT[it.base] || I.readOnly, canTap = !noIn && mode === "tap" && !I.design;
    dv.innerHTML = html || "";
    dv.classList.toggle("wd-sample", !!(sample && html));
    dv.style.display = html ? "" : "none";
    var hideCtl = html && !editing && (noIn || mode === "tap");
    cw.style.display = hideCtl ? "none" : "";
    dv.classList.toggle("wd-tap", !!(html && canTap && !editing));
    if (html && canTap && !editing) { dv.setAttribute("role", "button"); dv.setAttribute("tabindex", "0"); dv.setAttribute("aria-label", tr(I, "Change") + " " + (label(I, it) || it.name || "")); }
    else { dv.removeAttribute("role"); dv.removeAttribute("tabindex"); dv.removeAttribute("aria-label"); }
  }
  function open() { if (!dv.classList.contains("wd-tap")) return; editing = true; draw(); var f = cw.querySelector("input,select,textarea,button"); if (f) try { f.focus(); } catch (e) { } }
  dv.addEventListener("click", function (e) { if (e.target.closest && e.target.closest("a")) return; open(); });
  dv.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
  w.addEventListener("focusout", function (e) { if (!editing || w.contains(e.relatedTarget)) return; setTimeout(function () { if (I.dead || w.contains(document.activeElement) || (w.getRootNode && w.getRootNode().activeElement && w.contains(w.getRootNode().activeElement))) return; if (w.querySelector(".wab-pop")) return; editing = false; draw(); }, 120); });
  rec.upd.push(draw); rec.dispDraw = draw; draw();
}

/* ===== App scripts: JavaScript that runs when the app opens, when a field changes and when a button is pressed.
   The Transform importer writes these from a form's TPL; a person can also write or edit them under App settings.
   The script gets T (fields, rows and helpers that behave the way TPL did) and on(kind, ..., handler). ===== */
function sxNum(v) { if (typeof v === "boolean") return v ? 1 : 0; if (typeof v === "number") return v; if (v instanceof Date) return v.getTime(); if (typeof v === "string") { if (v.trim() === "") return 0; return Number(v); } return NaN; }
function sxStr(v) { if (v === undefined || v === null) return ""; if (typeof v === "number") return Number.isInteger(v) ? String(v) : String(Math.round(v * 1e10) / 1e10); if (v instanceof Date) return isoZ(v); if (typeof v === "object") { try { return JSON.stringify(v); } catch (e) { return ""; } } return String(v); }
function sxOk(v) { if (typeof v === "string") return v !== ""; if (typeof v === "number") return v !== 0 && !isNaN(v); if (Array.isArray(v)) return v.length > 0; return !!v; }
function sxPad(n) { return (n < 10 ? "0" : "") + n; }
function sxDate(v, f) {
  if (v === undefined || v === null || String(v).trim() === "") return "";
  var d = v instanceof Date ? v : /^\d{4}-\d{2}-\d{2}$/.test(String(v)) ? new Date(String(v) + "T00:00:00") : new Date(v);
  if (isNaN(d)) return String(v);
  var h12 = d.getHours() % 12 || 12, ap = d.getHours() < 12 ? "AM" : "PM";
  var MN = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var map = { yyyy: String(d.getFullYear()), yy: String(d.getFullYear()).slice(2), MMMM: MN[d.getMonth()], MMM: MN[d.getMonth()].slice(0, 3), Month: MN[d.getMonth()], Mon: MN[d.getMonth()].slice(0, 3),
    MM: sxPad(d.getMonth() + 1), M: String(d.getMonth() + 1), dd: sxPad(d.getDate()), d: String(d.getDate()), HH: sxPad(d.getHours()), H: String(d.getHours()), hh: sxPad(h12), h: String(h12),
    mm: sxPad(d.getMinutes()), m: String(d.getMinutes()), ss: sxPad(d.getSeconds()), s: String(d.getSeconds()), AM: ap, PM: ap, tt: ap, am: ap.toLowerCase(), pm: ap.toLowerCase() };
  var out = String(f || "yyyy-MM-dd").replace(/Month|Mon(?![a-z])|yyyy|yy|MMMM|MMM|MM|dd|HH|hh|mm|ss|AM|PM|tt|(?<![A-Za-z])(?:am|pm|M|d|H|h|m|s)(?![A-Za-z])/g, function (t) { return "\u0000" + t + "\u0000"; });
  return out.replace(/\u0000(\w+)\u0000/g, function (m0, t) { return map[t]; });
}
function sxFmtNum(v, pat) {
  v = sxNum(v); pat = String(pat || "#"); var dec = 0, opt = false;
  if (pat.indexOf(".") >= 0) { var fr = pat.split(".")[1]; dec = fr.length; opt = fr.indexOf("#") >= 0; }
  var s = Math.abs(v).toFixed(dec), parts = s.split("."); parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ","); s = parts.join(".");
  if (opt && s.indexOf(".") >= 0) s = s.replace(/0+$/, "").replace(/\.$/, "");
  return (v < 0 ? "-" : "") + s;
}
/* stored value -> the plain value a script sees */
function sxGet(it, v) {
  if (v === undefined || v === null) return "";
  switch (it.base) {
    case "measure": case "ccp": return v && v.value !== null && v.value !== undefined && v.value !== "" ? +v.value : "";
    case "currency": return v && v.amount !== null && v.amount !== undefined ? +v.amount : "";
    case "list": return Array.isArray(v) ? v.join(",") : v;
    case "barcode": return v && typeof v === "object" ? v.text || "" : v;
    case "gps": case "mappin": return v && v.lat !== undefined ? v.lat + "," + v.lng : "";
    case "passfail": case "checkitem": return v && v.result || "";
    case "name": return v && typeof v === "object" ? [v.first, v.last].filter(Boolean).join(" ") : v;
    default: return v;
  }
}
/* plain value from a script -> stored value */
function sxPut(it, v, old) {
  if (v === undefined || v === null || (typeof v === "string" && v === "")) return null;
  switch (it.base) {
    case "number": case "integer": case "count": case "percent": case "rating": case "slider": case "duration": var n = sxNum(v); return isNaN(n) ? null : n;
    case "measure": case "ccp": var m = sxNum(v); return isNaN(m) ? null : { value: m, unit: old && old.unit || it.unit || (it.props && it.props.unit) || "" };
    case "currency": var c = sxNum(v); return isNaN(c) ? null : { amount: c, code: old && old.code || (it.props && it.props.code) || "" };
    case "list": if (it.mode === "multi" || it.mode === "rank") return Array.isArray(v) ? v : String(v).split(",").map(function (s) { return s.trim(); }).filter(Boolean); return sxStr(v);
    case "date": return v instanceof Date ? isoDate(v) : sxStr(v).slice(0, 10);
    case "datetime": case "timestamp": return v instanceof Date ? isoZ(v) : sxStr(v);
    case "barcode": return { text: sxStr(v) };
    case "passfail": case "checkitem": return Object.assign({}, old || {}, { result: sxStr(v) });
    case "repeat": case "photo": case "file": case "signature": case "sketch": return v;
    default: return typeof v === "object" && !(v instanceof Date) ? v : sxStr(v);
  }
}
function sxErr(I, e, where) {
  var m = (e && e.message) || String(e); if (window.console) console.warn("App script (" + where + "):", e);
  if (I.root) toast(I, tr(I, "A script didn't finish") + " (" + where + "): " + m, 6000);
}
function sxHost(I) {
  if (I.sx !== undefined) return I.sx;
  I.sx = null; var src = I.def.script && I.def.script.js; if (!src || !String(src).trim() || I.def.script.off) return null;
  var hooks = { load: [], change: [], button: [], submit: [] }, lc = function (s) { return String(s).toLowerCase(); };
  function on(kind, a, b) {
    kind = lc(kind); var fn = typeof a === "function" ? a : b; if (typeof fn !== "function") return;
    if (kind === "change") hooks.change.push({ names: [].concat(a).map(lc), fn: fn });
    else if (kind === "button") hooks.button.push({ name: lc(a), fn: fn });
    else if (hooks[kind]) hooks[kind].push(fn);
  }
  var T = sxApi(I);
  try { new Function("T", "on", "G", src)(T, on, {}); } catch (e) { sxErr(I, e, "starting"); return null; }
  I.sx = { hooks: hooks, T: T }; return I.sx;
}
function sxApi(I) {
  var T = {};
  function top() { return I.sxChain && I.sxChain[0] || { items: I.def.pages, data: I.data }; }
  function rowFr() { var c = I.sxChain || []; for (var k = c.length - 1; k >= 0; k--) if (c[k].rows) return c[k]; return null; }
  function find(fr, name) { return fr ? findIn(scopeMap(fr.items), name) : null; }
  I.vars = I.vars || {};
  T.get = function (name) { var fr = top(), it = find(fr, name); if (it) return sxGet(it, fr.data[it.name]); var v = I.vars[name]; return v === undefined ? "" : v; };
  T.set = function (name, v) { var fr = top(), it = find(fr, name); if (it) { fr.data[it.name] = sxPut(it, v, fr.data[it.name]); I.sxDirty = true; } else I.vars[name] = v; };
  T.row = function (name) { var fr = rowFr(), it = find(fr, name); if (it) return sxGet(it, fr.data[it.name]); return T.get(name); };
  T.setRow = function (name, v) { var fr = rowFr(), it = find(fr, name); if (it) { fr.data[it.name] = sxPut(it, v, fr.data[it.name]); I.sxDirty = true; } else T.set(name, v); };
  T.sys = function (name) {
    var n = String(name).toLowerCase(), fr = rowFr();
    if (/^user(display)?name$|^username$|^user$/.test(n)) return I.user || "";
    if (n === "groupindex" || n === "index" || n === "rowindex") return fr ? fr.index : 0;
    if (n === "renderapp") return "filler";
    if (n === "language" || n === "userlanguage") return I.lang || "en";
    if (n === "formid" || n === "appid") return I.def.id || "";
    if (n === "now") return new Date();
    return "";
  };
  T.setLang = function (v) { var all = I.def.langs || [I.def.lang || "en"], raw = sxStr(v).trim(), l = all.filter(function (x) { return x.toLowerCase() === raw.toLowerCase(); })[0] || raw.toLowerCase().slice(0, 2), ok = all.indexOf(l) >= 0; if (ok && l !== I.lang) { I.lang = l; I.sxDirty = true; I.sxLangChanged = true; } };
  T.arg = function (A, n) { var i = sxNum(n) - 1; return A && i >= 0 && i < A.length ? A[i] : ""; };
  T.ok = sxOk; T.str = sxStr; T.num = sxNum;
  T.cat = function () { var s = ""; for (var i = 0; i < arguments.length; i++) s += sxStr(arguments[i]); return s; };
  T.add = function (a, b) { var x = sxNum(a), y = sxNum(b), blank = function (z) { return typeof z === "string" && z.trim() === ""; }; if (!isNaN(x) && !isNaN(y) && !blank(a) && !blank(b) && !(a instanceof Date) && !(b instanceof Date)) return x + y; return sxStr(a) + sxStr(b); };
  T.eq = function (a, b) { if (a instanceof Date || b instanceof Date) return a === b; if ((a === "" || a === null || a === undefined) && (b === "" || b === null || b === undefined)) return true; return a == b; };
  T.cmp = function (a, op, b) { var x = a, y = b; if (!(typeof a === "string" && typeof b === "string")) { x = sxNum(a); y = sxNum(b); } return op === ">=" ? x >= y : op === "<=" ? x <= y : op === ">" ? x > y : x < y; };
  T.defined = function (f) { try { var v = f(); return v !== undefined && v !== null; } catch (e) { return false; } };
  T.call = function (name) { throw new Error("TPL function " + name + "() isn't available in the app"); };
  /* TPL built-ins */
  T.split = function (s, d) { return sxStr(s).split(d === undefined ? "," : sxStr(d)); };
  T.replace = function (s, a, b) { return sxStr(s).split(sxStr(a)).join(sxStr(b)); };
  T.len = function (x) { return x === undefined || x === null ? 0 : x.length !== undefined ? x.length : sxStr(x).length; };
  T.arrayIndexOf = function (a, v) { a = a || []; for (var i = 0; i < a.length; i++) if (a[i] === v) return i; return -1; };
  T.arrayPush = function (a, v) { a.push(v); };
  T.obj = function () { var o = {}; for (var i = 0; i + 1 < arguments.length; i += 2) o[arguments[i]] = arguments[i + 1]; return o; };
  T.array = function () { return Array.prototype.slice.call(arguments); };
  T.JSONparse = function (s) { return JSON.parse(s); };
  T.JSONstringify = function (o) { return JSON.stringify(o); };
  T.arrayJoin = function (a, d) { return (Array.isArray(a) ? a : [a]).map(sxStr).join(d === undefined ? "," : d); };
  T.test = function (c, a, b) { return sxOk(c) ? a : b; };
  T.formatNumber = sxFmtNum;
  T.isNumber = function (v) { if (typeof v === "number") return !isNaN(v); if (typeof v === "string" && v.trim() !== "") return !isNaN(Number(v)); return false; };
  T.abs = function (v) { return Math.abs(sxNum(v)); };
  T.round = function (v, d) { var p = Math.pow(10, sxNum(d) || 0); return Math.floor(sxNum(v) * p + 0.5) / p; };
  T.mod = function (a, b) { return sxNum(a) % sxNum(b); };
  T.cos = function (v) { return Math.cos(sxNum(v)); };
  T.sin = function (v) { return Math.sin(sxNum(v)); };
  T.dateToFormat = sxDate;
  T.dateToFriendly = function (v) { return sxDate(v, "MMM d, h:mm AM"); };
  T.indexOf = function (s, sub) { return sxStr(s).indexOf(sxStr(sub)); };
  T.substr = function (s, a, n) { return n === undefined ? sxStr(s).substr(sxNum(a)) : sxStr(s).substr(sxNum(a), sxNum(n)); };
  T.left = function (s, n) { return sxStr(s).slice(0, sxNum(n)); };
  T.right = function (s, n) { var t = sxStr(s); return t.slice(Math.max(0, t.length - sxNum(n))); };
  T.now = function () { return new Date(); };
  T.today = function () { return isoDate(new Date()); };
  T.trim = function (s) { return sxStr(s).trim(); };
  T.lower = T.lowercase = T.toLowerCase = function (s) { return sxStr(s).toLowerCase(); };
  T.upper = T.uppercase = T.toUpperCase = function (s) { return sxStr(s).toUpperCase(); };
  T.floor = function (v) { return Math.floor(sxNum(v)); };
  T.ceil = function (v) { return Math.ceil(sxNum(v)); };
  T.number = function (v) { return sxNum(v); };
  T.string = function (v) { return sxStr(v); };
  T.min = function () { return Math.min.apply(null, Array.prototype.map.call(arguments, sxNum)); };
  T.max = function () { return Math.max.apply(null, Array.prototype.map.call(arguments, sxNum)); };
  T.msgShowBasic = T.msgShow = T.alert = function (title, text) { toast(I, [sxStr(title), sxStr(text)].filter(Boolean).join(": "), 6000); };
  T.imageAsBase64 = function (v) {
    var a = Array.isArray(v) ? v : v ? [v] : [];
    for (var i = 0; i < a.length; i++) { var x = a[i], u = x && typeof x === "object" ? x.file || x.url || x.data : x; if (typeof u === "string" && /^data:/.test(u)) return u; }
    return "";
  };
  /* Web requests. AI services go through the app's AI helper address, so no key is ever in the app;
     the answer comes back shaped like that service's own reply, so converted TPL can read it as before. */
  T.ajaxSendRequest = T.ajax = function (method, url, timeout, body, headers) {
    url = sxStr(url); var ai = /generativelanguage\.googleapis\.com|api\.openai\.com|api\.anthropic\.com|api\.mistral\.ai|api\.cohere/i.test(url);
    if (ai) return sxAi(I, body);
    var o = { method: sxStr(method || "GET").toUpperCase(), headers: {} };
    String(headers || "").split(/\r?\n/).forEach(function (l) { var k = l.indexOf(":"); if (k > 0) o.headers[l.slice(0, k).trim()] = l.slice(k + 1).trim(); });
    if (body !== undefined && body !== "" && o.method !== "GET") o.body = sxStr(body);
    var ms = sxNum(timeout) || 30000, done = false;
    return new Promise(function (res) {
      var tm = setTimeout(function () { if (!done) { done = true; res({ status: 0, responseText: "", error: "timed out" }); } }, ms);
      fetch(url, o).then(function (r) { return r.text().then(function (t) { return { status: r.status, responseText: t }; }); })
        .catch(function (e) { return { status: 0, responseText: "", error: e.message }; })
        .then(function (r) { if (!done) { done = true; clearTimeout(tm); res(r); } });
    });
  };
  return T;
}
function sxAi(I, body) {
  var b = {}; try { b = typeof body === "string" ? JSON.parse(body) : body || {}; } catch (e) { b = {}; }
  var texts = [], imgs = [];
  (function walk(o) {
    if (!o || typeof o !== "object") return; if (Array.isArray(o)) { o.forEach(walk); return; }
    var inl = o.inline_data || o.inlineData; if (inl && inl.data) imgs.push("data:" + (inl.mime_type || inl.mimeType || "image/jpeg") + ";base64," + inl.data);
    if (o.type === "image_url" && o.image_url) imgs.push(o.image_url.url || o.image_url);
    if (o.type === "image" && o.source && o.source.data) imgs.push("data:" + (o.source.media_type || "image/jpeg") + ";base64," + o.source.data);
    if (typeof o.text === "string") texts.push(o.text); else if (typeof o.content === "string") texts.push(o.content);
    Object.keys(o).forEach(function (k) { if (k !== "text" && typeof o[k] === "object") walk(o[k]); });
  })(b);
  var prompt = texts.join("\n");
  function wrap(t) { var r = { candidates: [{ content: { parts: [{ text: t }] } }], choices: [{ message: { content: t } }], content: [{ type: "text", text: t }], output_text: t, text: t }; return { status: 200, responseText: JSON.stringify(r) }; }
  if (!aiReady(I)) return Promise.resolve(wrap(tr(I, "Sample AI answer")));
  toast(I, tr(I, "Asking AI\u2026"), 1500);
  return aiRun(I, prompt, imgs, "").then(wrap)
    .catch(function (e) { return { status: 0, responseText: JSON.stringify({ error: { message: "The AI helper didn't answer (" + e.message + ")" } }) }; });
}
/* run handlers one after another; redraw once if they changed anything */
function sxRun(I, fns, chain, where) {
  if (!fns.length) return Promise.resolve();
  var sx = I.sx, before = JSON.stringify(I.data); I.sxChain = chain; I.sxDirty = false;
  var p = Promise.resolve();
  fns.forEach(function (f) { p = p.then(function () { I.sxChain = chain; return f(sx.T); }); });
  return p.catch(function (e) { sxErr(I, e, where); }).then(function () {
    I.sxChain = null; if (I.dead) return;
    if (JSON.stringify(I.data) !== before || I.sxLangChanged) { I.sxLangChanged = false; changed(I); var keep = Array.prototype.slice.call(I.root.querySelectorAll(".wab-toast")); renderForm(I); keep.forEach(function (t) { I.root.appendChild(t); }); }
  });
}
function sxLoad(I) { if (I.design) return; var sx = sxHost(I); if (!sx) return; sxRun(I, sx.hooks.load, [{ items: I.def.pages, data: I.data }], "opening"); }
function sxChanged(I, it, chain) {
  if (I.design) return; var sx = sxHost(I); if (!sx || !sx.hooks.change.length) return;
  var names = [String(it.name).toLowerCase()]; chain.forEach(function (fr) { if (fr.item && fr.item.name) names.push(String(fr.item.name).toLowerCase()); });
  var fns = sx.hooks.change.filter(function (h) { return h.names.some(function (n) { return names.indexOf(n) >= 0; }); }).map(function (h) { return h.fn; });
  sxRun(I, fns, chain, "after " + (it.label || it.name) + " changed");
}
function sxButton(I, it, chain) {
  var sx = sxHost(I), n = String((it.props && it.props.script) || it.name || "").toLowerCase();
  if (!sx) { toast(I, tr(I, "This button's script is off or empty.")); return; }
  if (I.design) { toast(I, tr(I, "Scripts run in Test mode and in the app, not while designing.")); return; }
  var fns = sx.hooks.button.filter(function (h) { return h.name === n; }).map(function (h) { return h.fn; });
  if (!fns.length) { toast(I, tr(I, "No script is set for this button.")); return; }
  sxRun(I, fns, chain, it.label || it.name);
}

/* ===== Runtime shell: the app around the form (home, pages, review, drafts, outbox, back ends) ===== */
var T = {
  es: { "Start new": "Nuevo registro", "Drafts": "Borradores", "Waiting to send": "Por enviar", "Sent": "Enviados", "Back": "Atr\u00e1s", "Next": "Siguiente", "Review": "Revisar", "Send": "Enviar", "Save draft": "Guardar borrador", "Home": "Inicio", "Online": "En l\u00ednea", "Offline": "Sin conexi\u00f3n", "Required": "Obligatorio", "Add row": "Agregar fila", "Remove": "Quitar", "Row": "Fila", "Tap to pick": "Toque para elegir", "Today": "Hoy", "Yesterday": "Ayer", "Now": "Ahora", "Clear": "Borrar", "Take photo": "Tomar foto", "Add photo": "Agregar foto", "Choose\u2026": "Elegir\u2026", "Note": "Nota", "Corrective action": "Acci\u00f3n correctiva", "Start another": "Iniciar otro", "Fix these before sending": "Corrija esto antes de enviar", "Ready to send": "Listo para enviar", "Go to": "Ir a", "Delete": "Eliminar", "Open": "Abrir", "Retry": "Reintentar", "Saved": "Guardado", "Pass": "Pasa", "Fail": "Falla", "Done": "Hecho", "Start": "Iniciar", "Stop": "Detener", "Reset": "Reiniciar" },
  fr: { "Start new": "Nouvelle fiche", "Drafts": "Brouillons", "Waiting to send": "\u00c0 envoyer", "Sent": "Envoy\u00e9s", "Back": "Retour", "Next": "Suivant", "Review": "V\u00e9rifier", "Send": "Envoyer", "Save draft": "Enregistrer le brouillon", "Home": "Accueil", "Online": "En ligne", "Offline": "Hors ligne", "Required": "Obligatoire", "Add row": "Ajouter une ligne", "Remove": "Retirer", "Row": "Ligne", "Tap to pick": "Touchez pour choisir", "Today": "Aujourd'hui", "Yesterday": "Hier", "Now": "Maintenant", "Clear": "Effacer", "Take photo": "Prendre une photo", "Add photo": "Ajouter une photo", "Choose\u2026": "Choisir\u2026", "Note": "Note", "Corrective action": "Mesure corrective", "Start another": "En commencer une autre", "Fix these before sending": "Corrigez ceci avant l'envoi", "Ready to send": "Pr\u00eat \u00e0 envoyer", "Go to": "Aller \u00e0", "Delete": "Supprimer", "Open": "Ouvrir", "Retry": "R\u00e9essayer", "Saved": "Enregistr\u00e9", "Pass": "Conforme", "Fail": "Non conforme", "Done": "Fait", "Start": "D\u00e9marrer", "Stop": "Arr\u00eater", "Reset": "R\u00e9initialiser" },
  de: {"Start new": "Neuer Eintrag", "Drafts": "Entw\u00fcrfe", "Waiting to send": "Zum Senden", "Sent": "Gesendet", "Back": "Zur\u00fcck", "Next": "Weiter", "Review": "Pr\u00fcfen", "Send": "Senden", "Save draft": "Entwurf speichern", "Home": "Start", "Online": "Online", "Offline": "Offline", "Required": "Pflichtfeld", "Add row": "Zeile hinzuf\u00fcgen", "Remove": "Entfernen", "Row": "Zeile", "Tap to pick": "Zum Ausw\u00e4hlen tippen", "Today": "Heute", "Yesterday": "Gestern", "Now": "Jetzt", "Clear": "L\u00f6schen", "Take photo": "Foto aufnehmen", "Add photo": "Foto hinzuf\u00fcgen", "Choose\u2026": "Ausw\u00e4hlen\u2026", "Note": "Notiz", "Corrective action": "Korrekturma\u00dfnahme", "Start another": "Weiteren beginnen", "Fix these before sending": "Vor dem Senden korrigieren", "Ready to send": "Bereit zum Senden", "Go to": "Gehe zu", "Delete": "L\u00f6schen", "Open": "\u00d6ffnen", "Retry": "Erneut versuchen", "Saved": "Gespeichert", "Pass": "In Ordnung", "Fail": "Nicht in Ordnung", "Done": "Fertig", "Start": "Start", "Stop": "Stopp", "Reset": "Zur\u00fccksetzen"},
  pt: {"Start new": "Novo registro", "Drafts": "Rascunhos", "Waiting to send": "Para enviar", "Sent": "Enviados", "Back": "Voltar", "Next": "Pr\u00f3ximo", "Review": "Revisar", "Send": "Enviar", "Save draft": "Salvar rascunho", "Home": "In\u00edcio", "Online": "Online", "Offline": "Offline", "Required": "Obrigat\u00f3rio", "Add row": "Adicionar linha", "Remove": "Remover", "Row": "Linha", "Tap to pick": "Toque para escolher", "Today": "Hoje", "Yesterday": "Ontem", "Now": "Agora", "Clear": "Limpar", "Take photo": "Tirar foto", "Add photo": "Adicionar foto", "Choose\u2026": "Escolher\u2026", "Note": "Nota", "Corrective action": "A\u00e7\u00e3o corretiva", "Start another": "Come\u00e7ar outro", "Fix these before sending": "Corrija antes de enviar", "Ready to send": "Pronto para enviar", "Go to": "Ir para", "Delete": "Excluir", "Open": "Abrir", "Retry": "Tentar de novo", "Saved": "Salvo", "Pass": "Aprovado", "Fail": "Reprovado", "Done": "Conclu\u00eddo", "Start": "Iniciar", "Stop": "Parar", "Reset": "Reiniciar"},
  it: {"Start new": "Nuovo record", "Drafts": "Bozze", "Waiting to send": "Da inviare", "Sent": "Inviati", "Back": "Indietro", "Next": "Avanti", "Review": "Controlla", "Send": "Invia", "Save draft": "Salva bozza", "Home": "Home", "Online": "Online", "Offline": "Offline", "Required": "Obbligatorio", "Add row": "Aggiungi riga", "Remove": "Rimuovi", "Row": "Riga", "Tap to pick": "Tocca per scegliere", "Today": "Oggi", "Yesterday": "Ieri", "Now": "Adesso", "Clear": "Cancella", "Take photo": "Scatta foto", "Add photo": "Aggiungi foto", "Choose\u2026": "Scegli\u2026", "Note": "Nota", "Corrective action": "Azione correttiva", "Start another": "Iniziane un altro", "Fix these before sending": "Correggi prima di inviare", "Ready to send": "Pronto da inviare", "Go to": "Vai a", "Delete": "Elimina", "Open": "Apri", "Retry": "Riprova", "Saved": "Salvato", "Pass": "Conforme", "Fail": "Non conforme", "Done": "Fatto", "Start": "Avvia", "Stop": "Ferma", "Reset": "Azzera"},
  nl: {"Start new": "Nieuw record", "Drafts": "Concepten", "Waiting to send": "Te verzenden", "Sent": "Verzonden", "Back": "Terug", "Next": "Volgende", "Review": "Controleren", "Send": "Verzenden", "Save draft": "Concept opslaan", "Home": "Start", "Online": "Online", "Offline": "Offline", "Required": "Verplicht", "Add row": "Rij toevoegen", "Remove": "Verwijderen", "Row": "Rij", "Tap to pick": "Tik om te kiezen", "Today": "Vandaag", "Yesterday": "Gisteren", "Now": "Nu", "Clear": "Wissen", "Take photo": "Foto maken", "Add photo": "Foto toevoegen", "Choose\u2026": "Kiezen\u2026", "Note": "Notitie", "Corrective action": "Corrigerende actie", "Start another": "Nog een starten", "Fix these before sending": "Herstel dit voor verzenden", "Ready to send": "Klaar om te verzenden", "Go to": "Ga naar", "Delete": "Verwijderen", "Open": "Openen", "Retry": "Opnieuw", "Saved": "Opgeslagen", "Pass": "Goed", "Fail": "Afgekeurd", "Done": "Klaar", "Start": "Start", "Stop": "Stop", "Reset": "Resetten"},
  pl: {"Start new": "Nowy wpis", "Drafts": "Szkice", "Waiting to send": "Do wys\u0142ania", "Sent": "Wys\u0142ane", "Back": "Wstecz", "Next": "Dalej", "Review": "Sprawd\u017a", "Send": "Wy\u015blij", "Save draft": "Zapisz szkic", "Home": "Start", "Online": "Online", "Offline": "Offline", "Required": "Wymagane", "Add row": "Dodaj wiersz", "Remove": "Usu\u0144", "Row": "Wiersz", "Tap to pick": "Dotknij, aby wybra\u0107", "Today": "Dzi\u015b", "Yesterday": "Wczoraj", "Now": "Teraz", "Clear": "Wyczy\u015b\u0107", "Take photo": "Zr\u00f3b zdj\u0119cie", "Add photo": "Dodaj zdj\u0119cie", "Choose\u2026": "Wybierz\u2026", "Note": "Notatka", "Corrective action": "Dzia\u0142anie koryguj\u0105ce", "Start another": "Zacznij kolejny", "Fix these before sending": "Popraw przed wys\u0142aniem", "Ready to send": "Gotowe do wys\u0142ania", "Go to": "Przejd\u017a do", "Delete": "Usu\u0144", "Open": "Otw\u00f3rz", "Retry": "Pon\u00f3w", "Saved": "Zapisano", "Pass": "Zgodne", "Fail": "Niezgodne", "Done": "Gotowe", "Start": "Start", "Stop": "Stop", "Reset": "Resetuj"},
  ru: {"Start new": "\u041d\u043e\u0432\u0430\u044f \u0437\u0430\u043f\u0438\u0441\u044c", "Drafts": "\u0427\u0435\u0440\u043d\u043e\u0432\u0438\u043a\u0438", "Waiting to send": "\u041a \u043e\u0442\u043f\u0440\u0430\u0432\u043a\u0435", "Sent": "\u041e\u0442\u043f\u0440\u0430\u0432\u043b\u0435\u043d\u043e", "Back": "\u041d\u0430\u0437\u0430\u0434", "Next": "\u0414\u0430\u043b\u0435\u0435", "Review": "\u041f\u0440\u043e\u0432\u0435\u0440\u0438\u0442\u044c", "Send": "\u041e\u0442\u043f\u0440\u0430\u0432\u0438\u0442\u044c", "Save draft": "\u0421\u043e\u0445\u0440\u0430\u043d\u0438\u0442\u044c \u0447\u0435\u0440\u043d\u043e\u0432\u0438\u043a", "Home": "\u0413\u043b\u0430\u0432\u043d\u0430\u044f", "Online": "\u0412 \u0441\u0435\u0442\u0438", "Offline": "\u041d\u0435\u0442 \u0441\u0435\u0442\u0438", "Required": "\u041e\u0431\u044f\u0437\u0430\u0442\u0435\u043b\u044c\u043d\u043e", "Add row": "\u0414\u043e\u0431\u0430\u0432\u0438\u0442\u044c \u0441\u0442\u0440\u043e\u043a\u0443", "Remove": "\u0423\u0434\u0430\u043b\u0438\u0442\u044c", "Row": "\u0421\u0442\u0440\u043e\u043a\u0430", "Tap to pick": "\u041d\u0430\u0436\u043c\u0438\u0442\u0435, \u0447\u0442\u043e\u0431\u044b \u0432\u044b\u0431\u0440\u0430\u0442\u044c", "Today": "\u0421\u0435\u0433\u043e\u0434\u043d\u044f", "Yesterday": "\u0412\u0447\u0435\u0440\u0430", "Now": "\u0421\u0435\u0439\u0447\u0430\u0441", "Clear": "\u041e\u0447\u0438\u0441\u0442\u0438\u0442\u044c", "Take photo": "\u0421\u0434\u0435\u043b\u0430\u0442\u044c \u0444\u043e\u0442\u043e", "Add photo": "\u0414\u043e\u0431\u0430\u0432\u0438\u0442\u044c \u0444\u043e\u0442\u043e", "Choose\u2026": "\u0412\u044b\u0431\u0440\u0430\u0442\u044c\u2026", "Note": "\u0417\u0430\u043c\u0435\u0442\u043a\u0430", "Corrective action": "\u041a\u043e\u0440\u0440\u0435\u043a\u0442\u0438\u0440\u0443\u044e\u0449\u0435\u0435 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0435", "Start another": "\u041d\u0430\u0447\u0430\u0442\u044c \u0435\u0449\u0451", "Fix these before sending": "\u0418\u0441\u043f\u0440\u0430\u0432\u044c\u0442\u0435 \u043f\u0435\u0440\u0435\u0434 \u043e\u0442\u043f\u0440\u0430\u0432\u043a\u043e\u0439", "Ready to send": "\u0413\u043e\u0442\u043e\u0432\u043e \u043a \u043e\u0442\u043f\u0440\u0430\u0432\u043a\u0435", "Go to": "\u041f\u0435\u0440\u0435\u0439\u0442\u0438 \u043a", "Delete": "\u0423\u0434\u0430\u043b\u0438\u0442\u044c", "Open": "\u041e\u0442\u043a\u0440\u044b\u0442\u044c", "Retry": "\u041f\u043e\u0432\u0442\u043e\u0440\u0438\u0442\u044c", "Saved": "\u0421\u043e\u0445\u0440\u0430\u043d\u0435\u043d\u043e", "Pass": "\u0413\u043e\u0434\u0435\u043d", "Fail": "\u041d\u0435 \u0433\u043e\u0434\u0435\u043d", "Done": "\u0413\u043e\u0442\u043e\u0432\u043e", "Start": "\u0421\u0442\u0430\u0440\u0442", "Stop": "\u0421\u0442\u043e\u043f", "Reset": "\u0421\u0431\u0440\u043e\u0441"},
  zh: {"Start new": "\u65b0\u5efa\u8bb0\u5f55", "Drafts": "\u8349\u7a3f", "Waiting to send": "\u5f85\u53d1\u9001", "Sent": "\u5df2\u53d1\u9001", "Back": "\u8fd4\u56de", "Next": "\u4e0b\u4e00\u6b65", "Review": "\u68c0\u67e5", "Send": "\u53d1\u9001", "Save draft": "\u4fdd\u5b58\u8349\u7a3f", "Home": "\u9996\u9875", "Online": "\u5728\u7ebf", "Offline": "\u79bb\u7ebf", "Required": "\u5fc5\u586b", "Add row": "\u6dfb\u52a0\u884c", "Remove": "\u79fb\u9664", "Row": "\u884c", "Tap to pick": "\u70b9\u51fb\u9009\u62e9", "Today": "\u4eca\u5929", "Yesterday": "\u6628\u5929", "Now": "\u73b0\u5728", "Clear": "\u6e05\u9664", "Take photo": "\u62cd\u7167", "Add photo": "\u6dfb\u52a0\u7167\u7247", "Choose\u2026": "\u9009\u62e9\u2026", "Note": "\u5907\u6ce8", "Corrective action": "\u7ea0\u6b63\u63aa\u65bd", "Start another": "\u518d\u5f00\u59cb\u4e00\u4e2a", "Fix these before sending": "\u53d1\u9001\u524d\u8bf7\u4fee\u6b63", "Ready to send": "\u53ef\u4ee5\u53d1\u9001", "Go to": "\u8f6c\u5230", "Delete": "\u5220\u9664", "Open": "\u6253\u5f00", "Retry": "\u91cd\u8bd5", "Saved": "\u5df2\u4fdd\u5b58", "Pass": "\u5408\u683c", "Fail": "\u4e0d\u5408\u683c", "Done": "\u5b8c\u6210", "Start": "\u5f00\u59cb", "Stop": "\u505c\u6b62", "Reset": "\u91cd\u7f6e"},
  ja: {"Start new": "\u65b0\u898f\u8a18\u9332", "Drafts": "\u4e0b\u66f8\u304d", "Waiting to send": "\u9001\u4fe1\u5f85\u3061", "Sent": "\u9001\u4fe1\u6e08\u307f", "Back": "\u623b\u308b", "Next": "\u6b21\u3078", "Review": "\u78ba\u8a8d", "Send": "\u9001\u4fe1", "Save draft": "\u4e0b\u66f8\u304d\u3092\u4fdd\u5b58", "Home": "\u30db\u30fc\u30e0", "Online": "\u30aa\u30f3\u30e9\u30a4\u30f3", "Offline": "\u30aa\u30d5\u30e9\u30a4\u30f3", "Required": "\u5fc5\u9808", "Add row": "\u884c\u3092\u8ffd\u52a0", "Remove": "\u524a\u9664", "Row": "\u884c", "Tap to pick": "\u30bf\u30c3\u30d7\u3057\u3066\u9078\u629e", "Today": "\u4eca\u65e5", "Yesterday": "\u6628\u65e5", "Now": "\u4eca", "Clear": "\u30af\u30ea\u30a2", "Take photo": "\u5199\u771f\u3092\u64ae\u308b", "Add photo": "\u5199\u771f\u3092\u8ffd\u52a0", "Choose\u2026": "\u9078\u629e\u2026", "Note": "\u30e1\u30e2", "Corrective action": "\u662f\u6b63\u51e6\u7f6e", "Start another": "\u3082\u3046\u4e00\u3064\u59cb\u3081\u308b", "Fix these before sending": "\u9001\u4fe1\u524d\u306b\u4fee\u6b63\u3057\u3066\u304f\u3060\u3055\u3044", "Ready to send": "\u9001\u4fe1\u3067\u304d\u307e\u3059", "Go to": "\u79fb\u52d5", "Delete": "\u524a\u9664", "Open": "\u958b\u304f", "Retry": "\u518d\u8a66\u884c", "Saved": "\u4fdd\u5b58\u3057\u307e\u3057\u305f", "Pass": "\u5408\u683c", "Fail": "\u4e0d\u5408\u683c", "Done": "\u5b8c\u4e86", "Start": "\u958b\u59cb", "Stop": "\u505c\u6b62", "Reset": "\u30ea\u30bb\u30c3\u30c8"},
  ko: {"Start new": "\uc0c8 \uae30\ub85d", "Drafts": "\uc784\uc2dc \uc800\uc7a5", "Waiting to send": "\uc804\uc1a1 \ub300\uae30", "Sent": "\uc804\uc1a1\ub428", "Back": "\ub4a4\ub85c", "Next": "\ub2e4\uc74c", "Review": "\uac80\ud1a0", "Send": "\ubcf4\ub0b4\uae30", "Save draft": "\uc784\uc2dc \uc800\uc7a5\ud558\uae30", "Home": "\ud648", "Online": "\uc628\ub77c\uc778", "Offline": "\uc624\ud504\ub77c\uc778", "Required": "\ud544\uc218", "Add row": "\ud589 \ucd94\uac00", "Remove": "\uc81c\uac70", "Row": "\ud589", "Tap to pick": "\ub20c\ub7ec\uc11c \uc120\ud0dd", "Today": "\uc624\ub298", "Yesterday": "\uc5b4\uc81c", "Now": "\uc9c0\uae08", "Clear": "\uc9c0\uc6b0\uae30", "Take photo": "\uc0ac\uc9c4 \ucc0d\uae30", "Add photo": "\uc0ac\uc9c4 \ucd94\uac00", "Choose\u2026": "\uc120\ud0dd\u2026", "Note": "\uba54\ubaa8", "Corrective action": "\uc2dc\uc815 \uc870\uce58", "Start another": "\ud558\ub098 \ub354 \uc2dc\uc791", "Fix these before sending": "\ubcf4\ub0b4\uae30 \uc804\uc5d0 \uace0\uce58\uc138\uc694", "Ready to send": "\ubcf4\ub0bc \uc900\ube44 \uc644\ub8cc", "Go to": "\uc774\ub3d9", "Delete": "\uc0ad\uc81c", "Open": "\uc5f4\uae30", "Retry": "\ub2e4\uc2dc \uc2dc\ub3c4", "Saved": "\uc800\uc7a5\ub428", "Pass": "\ud569\uaca9", "Fail": "\ubd88\ud569\uaca9", "Done": "\uc644\ub8cc", "Start": "\uc2dc\uc791", "Stop": "\uc815\uc9c0", "Reset": "\ucd08\uae30\ud654"},
  vi: {"Start new": "T\u1ea1o m\u1edbi", "Drafts": "B\u1ea3n nh\u00e1p", "Waiting to send": "Ch\u1edd g\u1eedi", "Sent": "\u0110\u00e3 g\u1eedi", "Back": "Quay l\u1ea1i", "Next": "Ti\u1ebfp", "Review": "Xem l\u1ea1i", "Send": "G\u1eedi", "Save draft": "L\u01b0u nh\u00e1p", "Home": "Trang ch\u1ee7", "Online": "Tr\u1ef1c tuy\u1ebfn", "Offline": "Ngo\u1ea1i tuy\u1ebfn", "Required": "B\u1eaft bu\u1ed9c", "Add row": "Th\u00eam d\u00f2ng", "Remove": "X\u00f3a", "Row": "D\u00f2ng", "Tap to pick": "Ch\u1ea1m \u0111\u1ec3 ch\u1ecdn", "Today": "H\u00f4m nay", "Yesterday": "H\u00f4m qua", "Now": "B\u00e2y gi\u1edd", "Clear": "X\u00f3a", "Take photo": "Ch\u1ee5p \u1ea3nh", "Add photo": "Th\u00eam \u1ea3nh", "Choose\u2026": "Ch\u1ecdn\u2026", "Note": "Ghi ch\u00fa", "Corrective action": "H\u00e0nh \u0111\u1ed9ng kh\u1eafc ph\u1ee5c", "Start another": "B\u1eaft \u0111\u1ea7u c\u00e1i kh\u00e1c", "Fix these before sending": "S\u1eeda tr\u01b0\u1edbc khi g\u1eedi", "Ready to send": "S\u1eb5n s\u00e0ng g\u1eedi", "Go to": "\u0110i t\u1edbi", "Delete": "X\u00f3a", "Open": "M\u1edf", "Retry": "Th\u1eed l\u1ea1i", "Saved": "\u0110\u00e3 l\u01b0u", "Pass": "\u0110\u1ea1t", "Fail": "Kh\u00f4ng \u0111\u1ea1t", "Done": "Xong", "Start": "B\u1eaft \u0111\u1ea7u", "Stop": "D\u1eebng", "Reset": "\u0110\u1eb7t l\u1ea1i"},
  ar: {"Start new": "\u0633\u062c\u0644 \u062c\u062f\u064a\u062f", "Drafts": "\u0627\u0644\u0645\u0633\u0648\u062f\u0627\u062a", "Waiting to send": "\u0628\u0627\u0646\u062a\u0638\u0627\u0631 \u0627\u0644\u0625\u0631\u0633\u0627\u0644", "Sent": "\u062a\u0645 \u0627\u0644\u0625\u0631\u0633\u0627\u0644", "Back": "\u0631\u062c\u0648\u0639", "Next": "\u0627\u0644\u062a\u0627\u0644\u064a", "Review": "\u0645\u0631\u0627\u062c\u0639\u0629", "Send": "\u0625\u0631\u0633\u0627\u0644", "Save draft": "\u062d\u0641\u0638 \u0627\u0644\u0645\u0633\u0648\u062f\u0629", "Home": "\u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629", "Online": "\u0645\u062a\u0635\u0644", "Offline": "\u063a\u064a\u0631 \u0645\u062a\u0635\u0644", "Required": "\u0645\u0637\u0644\u0648\u0628", "Add row": "\u0625\u0636\u0627\u0641\u0629 \u0635\u0641", "Remove": "\u0625\u0632\u0627\u0644\u0629", "Row": "\u0635\u0641", "Tap to pick": "\u0627\u0636\u063a\u0637 \u0644\u0644\u0627\u062e\u062a\u064a\u0627\u0631", "Today": "\u0627\u0644\u064a\u0648\u0645", "Yesterday": "\u0623\u0645\u0633", "Now": "\u0627\u0644\u0622\u0646", "Clear": "\u0645\u0633\u062d", "Take photo": "\u0627\u0644\u062a\u0642\u0627\u0637 \u0635\u0648\u0631\u0629", "Add photo": "\u0625\u0636\u0627\u0641\u0629 \u0635\u0648\u0631\u0629", "Choose\u2026": "\u0627\u062e\u062a\u0631\u2026", "Note": "\u0645\u0644\u0627\u062d\u0638\u0629", "Corrective action": "\u0625\u062c\u0631\u0627\u0621 \u062a\u0635\u062d\u064a\u062d\u064a", "Start another": "\u0628\u062f\u0621 \u0622\u062e\u0631", "Fix these before sending": "\u0635\u062d\u0651\u062d \u0647\u0630\u0627 \u0642\u0628\u0644 \u0627\u0644\u0625\u0631\u0633\u0627\u0644", "Ready to send": "\u062c\u0627\u0647\u0632 \u0644\u0644\u0625\u0631\u0633\u0627\u0644", "Go to": "\u0627\u0646\u062a\u0642\u0644 \u0625\u0644\u0649", "Delete": "\u062d\u0630\u0641", "Open": "\u0641\u062a\u062d", "Retry": "\u0625\u0639\u0627\u062f\u0629 \u0627\u0644\u0645\u062d\u0627\u0648\u0644\u0629", "Saved": "\u062a\u0645 \u0627\u0644\u062d\u0641\u0638", "Pass": "\u0645\u0637\u0627\u0628\u0642", "Fail": "\u063a\u064a\u0631 \u0645\u0637\u0627\u0628\u0642", "Done": "\u062a\u0645", "Start": "\u0628\u062f\u0621", "Stop": "\u0625\u064a\u0642\u0627\u0641", "Reset": "\u0625\u0639\u0627\u062f\u0629 \u0636\u0628\u0637"},
  hi: {"Start new": "\u0928\u092f\u093e \u0930\u093f\u0915\u0949\u0930\u094d\u0921", "Drafts": "\u0921\u094d\u0930\u093e\u092b\u093c\u094d\u091f", "Waiting to send": "\u092d\u0947\u091c\u0928\u093e \u092c\u093e\u0915\u0940", "Sent": "\u092d\u0947\u091c\u093e \u0917\u092f\u093e", "Back": "\u0935\u093e\u092a\u0938", "Next": "\u0906\u0917\u0947", "Review": "\u091c\u093e\u0901\u091a\u0947\u0902", "Send": "\u092d\u0947\u091c\u0947\u0902", "Save draft": "\u0921\u094d\u0930\u093e\u092b\u093c\u094d\u091f \u0938\u0939\u0947\u091c\u0947\u0902", "Home": "\u0939\u094b\u092e", "Online": "\u0911\u0928\u0932\u093e\u0907\u0928", "Offline": "\u0911\u092b\u093c\u0932\u093e\u0907\u0928", "Required": "\u091c\u093c\u0930\u0942\u0930\u0940", "Add row": "\u092a\u0902\u0915\u094d\u0924\u093f \u091c\u094b\u0921\u093c\u0947\u0902", "Remove": "\u0939\u091f\u093e\u090f\u0901", "Row": "\u092a\u0902\u0915\u094d\u0924\u093f", "Tap to pick": "\u091a\u0941\u0928\u0928\u0947 \u0915\u0947 \u0932\u093f\u090f \u091f\u0948\u092a \u0915\u0930\u0947\u0902", "Today": "\u0906\u091c", "Yesterday": "\u0915\u0932", "Now": "\u0905\u092d\u0940", "Clear": "\u0938\u093e\u092b\u093c \u0915\u0930\u0947\u0902", "Take photo": "\u092b\u093c\u094b\u091f\u094b \u0932\u0947\u0902", "Add photo": "\u092b\u093c\u094b\u091f\u094b \u091c\u094b\u0921\u093c\u0947\u0902", "Choose\u2026": "\u091a\u0941\u0928\u0947\u0902\u2026", "Note": "\u0928\u094b\u091f", "Corrective action": "\u0938\u0941\u0927\u093e\u0930 \u0915\u0940 \u0915\u093e\u0930\u094d\u0930\u0935\u093e\u0908", "Start another": "\u090f\u0915 \u0914\u0930 \u0936\u0941\u0930\u0942 \u0915\u0930\u0947\u0902", "Fix these before sending": "\u092d\u0947\u091c\u0928\u0947 \u0938\u0947 \u092a\u0939\u0932\u0947 \u0907\u0928\u094d\u0939\u0947\u0902 \u0920\u0940\u0915 \u0915\u0930\u0947\u0902", "Ready to send": "\u092d\u0947\u091c\u0928\u0947 \u0915\u0947 \u0932\u093f\u090f \u0924\u0948\u092f\u093e\u0930", "Go to": "\u091c\u093e\u090f\u0901", "Delete": "\u092e\u093f\u091f\u093e\u090f\u0901", "Open": "\u0916\u094b\u0932\u0947\u0902", "Retry": "\u092b\u093f\u0930 \u0938\u0947 \u0915\u094b\u0936\u093f\u0936 \u0915\u0930\u0947\u0902", "Saved": "\u0938\u0939\u0947\u091c\u093e \u0917\u092f\u093e", "Pass": "\u092a\u093e\u0938", "Fail": "\u092b\u093c\u0947\u0932", "Done": "\u0939\u094b \u0917\u092f\u093e", "Start": "\u0936\u0941\u0930\u0942", "Stop": "\u0930\u094b\u0915\u0947\u0902", "Reset": "\u0930\u0940\u0938\u0947\u091f"},
  tl: {"Start new": "Bagong tala", "Drafts": "Mga draft", "Waiting to send": "Naghihintay ipadala", "Sent": "Naipadala", "Back": "Bumalik", "Next": "Susunod", "Review": "Suriin", "Send": "Ipadala", "Save draft": "I-save ang draft", "Home": "Home", "Online": "Online", "Offline": "Offline", "Required": "Kailangan", "Add row": "Magdagdag ng hilera", "Remove": "Alisin", "Row": "Hilera", "Tap to pick": "I-tap para pumili", "Today": "Ngayon", "Yesterday": "Kahapon", "Now": "Ngayon na", "Clear": "Burahin", "Take photo": "Kumuha ng litrato", "Add photo": "Magdagdag ng litrato", "Choose\u2026": "Pumili\u2026", "Note": "Tala", "Corrective action": "Pagtutuwid", "Start another": "Magsimula ng iba", "Fix these before sending": "Ayusin bago ipadala", "Ready to send": "Handa nang ipadala", "Go to": "Pumunta sa", "Delete": "Burahin", "Open": "Buksan", "Retry": "Subukan muli", "Saved": "Na-save", "Pass": "Pasado", "Fail": "Bagsak", "Done": "Tapos", "Start": "Simulan", "Stop": "Ihinto", "Reset": "I-reset"}
};
/* the app's own words: the app file's own wording (def.ui, filled by Translate the whole app) wins, then the built-in lists */
function tr(I, s) { var l = I && I.lang; if (!l) return s; var u = I.def && I.def.ui && I.def.ui[l]; if (u && u[s]) return u[s]; var d = T[l] || T[l.split("-")[0]]; return d && d[s] || s; }
/* every built-in word the app shows, so the builder can translate them (tests keep this list complete) */
var UI_WORDS = ["Pages", "A script didn't finish", "Add a note.", "Add a photo.", "Add photo", "Add row", "Answers show here as they're filled in.", "Asking AI\u2026", "Attach file", "Average", "Back", "Button", "Cancel", "Change sign", "Choose\u2026", "City", "Clear", "Corrective action", "Corrective action (required when outside the limit)", "Corrective action taken", "Couldn't get your location.", "Critical limit", "Delete", "Dictate", "Dictation isn't available in this browser, so type instead.", "Dictation isn't available right now.", "Done", "Drafts", "Fail", "files over 25 MB can't be added.", "Filled in", "Filled in automatically", "Filled in when sent", "Finding\u2026", "First", "Fix these before sending", "From", "Get location", "Go to", "Hidden value", "Highest", "Home", "I agree.", "Lap", "Last", "Latitude", "Less", "Location is rough", "Location isn't available. Check that location is allowed.", "Longitude", "Lowest", "Made when the record starts", "Mark up photo", "More", "Move down", "Move up", "Name of the person signing", "Next", "Next month", "No location yet", "No script is set for this button.", "Not in the list; it will be saved as typed.", "Not set", "Not stamped yet", "Note", "Note (optional)", "Note (required on fail)", "Now", "Offline", "Online", "Open", "Other (type here)", "Owner\u2026", "Page", "Pass", "Pause", "Photo of the problem", "Postal code", "Previous month", "Ready to send", "Record", "Record again", "Record audio", "Record video", "Remove", "Remove photo", "Required", "Reset", "Retry", "Review", "Row", "Rows", "Sample AI answer", "Save draft", "Saved", "Scan", "Scan document", "Scan or type the code", "Scripts run in Test mode and in the app, not while designing.", "Section", "Send", "Sent", "Sign with a finger or mouse", "Signed", "Start", "Start another", "Start new", "State or province", "Stop", "Street", "Take photo", "Tap a column to place the card", "Tap to pick", "Test mode", "Test scan", "Text to add", "The AI helper didn't answer", "The camera isn't available.", "The microphone isn't available.", "This browser can't scan codes yet, so type the code.", "This browser can't scan codes, so type the code.", "The camera isn't available here, so type the code.", "Scan or type the 17-character VIN", "VIN looks right", "Looking up this vehicle with NHTSA\u2026", "Filled in from NHTSA", "Looking this up with", "Filled in from", "has nothing for this, so type the details in.", "Offline, so this used a saved sample answer.", "Couldn't reach", ", so type the details in.", "City and state from", "NHTSA couldn't find this VIN, so fill in the vehicle details yourself.", "Offline, so this used a saved sample answer for this VIN.", "Couldn't reach NHTSA, so fill in the vehicle details yourself.", "This button has no question for the AI yet.", "This button's script is off or empty.", "This record", "This value stops the record from being sent.", "time is up", "Timer", "To", "Total", "Type to search", "Use my location", "Waiting to send", "What failed?", "What will be done", "Who is using this device?", "Wk", "Worked out from other answers", "You can pick up to", "Your name"];
function trBuiltIn(l, s) { var d = T[l] || T[String(l).split("-")[0]]; return d && d[s] || ""; }

/* ---------- records kept on the device ---------- */
function Store(ns, memory) {
  var db = null, MEM = {}, LS = "wab-" + ns + "-recs", ready;
  function lsGet() { try { return JSON.parse(localStorage.getItem(LS) || "{}"); } catch (e) { return MEM; } }
  function lsPut(o) { try { localStorage.setItem(LS, JSON.stringify(o)); } catch (e) { MEM = o; } }
  if (!memory && typeof indexedDB !== "undefined") ready = new Promise(function (res) {
    try { var r = indexedDB.open("wab-" + ns, 1); r.onupgradeneeded = function () { r.result.createObjectStore("recs", { keyPath: "id" }); }; r.onsuccess = function () { db = r.result; res(); }; r.onerror = function () { res(); }; r.onblocked = function () { res(); }; } catch (e) { res(); }
  }); else ready = Promise.resolve();
  function req(mode, fn) { return new Promise(function (res, rej) { try { var t = db.transaction("recs", mode), s = t.objectStore("recs"), out = fn(s); t.oncomplete = function () { res(out && out.result !== undefined ? out.result : out && out.list); }; t.onerror = function () { rej(t.error); }; } catch (e) { rej(e); } }); }
  var mem = !!memory;
  return {
    all: function () { return ready.then(function () { if (mem) return Object.keys(MEM).map(function (k) { return MEM[k]; });
      if (!db) { var o = lsGet(); return Object.keys(o).map(function (k) { return o[k]; }); }
      return req("readonly", function (s) { var box = { list: [] }; var c = s.openCursor(); c.onsuccess = function (e) { var cur = e.target.result; if (cur) { box.list.push(cur.value); cur.continue(); } }; return box; }); }); },
    put: function (r) { r = clone(r); return ready.then(function () { if (mem) { MEM[r.id] = r; return r; } if (!db) { var o = lsGet(); o[r.id] = r; lsPut(o); return r; } return req("readwrite", function (s) { s.put(r); }).then(function () { return r; }); }); },
    get: function (id) { return ready.then(function () { if (mem) return clone(MEM[id]); if (!db) return lsGet()[id]; return req("readonly", function (s) { return s.get(id); }); }); },
    del: function (id) { return ready.then(function () { if (mem) { delete MEM[id]; return; } if (!db) { var o = lsGet(); delete o[id]; lsPut(o); return; } return req("readwrite", function (s) { s.delete(id); }); }); }
  };
}

/* ---------- back ends: where a sent record goes ---------- */
function postJSON(url, body, headers, noCors) {
  if (typeof fetch === "undefined") return Promise.reject(new Error("This browser can't send."));
  return fetch(url, { method: "POST", mode: noCors ? "no-cors" : "cors", headers: Object.assign({ "Content-Type": noCors ? "text/plain;charset=utf-8" : "application/json" }, headers || {}), body: JSON.stringify(body) })
    .then(function (r) { if (noCors || r.ok) return r; throw new Error("The server answered " + r.status + "."); });
}
function payload(rec, def) { return { id: rec.id, app: def.id, appName: def.name, version: def.version, status: "sent", created: rec.created, sent: rec.sent, user: rec.user, title: rec.title, alerts: rec.alerts || [], data: rec.data }; }
var AD = {
  device: { name: "This device only", send: function () { return Promise.resolve({ note: "Kept on this device." }); } },
  practice: { name: "Practice (test mode)", send: function (rec, def, I) { return new Promise(function (res, rej) { setTimeout(function () { if (I && I.opts.failNext) { I.opts.failNext = false; rej(new Error("Practice back end: simulated failure.")); return; } (I && I.opts.onSend || function () { })(payload(rec, def)); res({ note: "Sent to the practice back end." }); }, 350); }); } },
  webhook: { name: "Webhook", send: function (rec, def) { var b = def.backend || {}; if (!b.url) return Promise.reject(new Error("No webhook address is set.")); return postJSON(b.url, payload(rec, def)); } },
  supabase: { name: "Supabase", send: function (rec, def) { var b = def.backend || {}; if (!b.url || !b.publicKey) return Promise.reject(new Error("The Supabase address or public key isn't set."));
    var p = payload(rec, def), base = b.url.replace(/\/$/, "") + "/rest/v1/", auth = { apikey: b.publicKey, Authorization: "Bearer " + b.publicKey };
    if (b.mode === "tables") { var sc = def.schema || {}, fn = sc.fn || ("wab_save_" + (sc.table || "records"));
      return postJSON(base + "rpc/" + encodeURIComponent(fn), { rec: p }, auth).catch(function (e) { if (/ 404\./.test(e.message)) throw new Error("The Supabase tables for this app aren't set up yet."); throw e; }); }
    return postJSON(b.url.replace(/\/$/, "") + "/rest/v1/" + encodeURIComponent(b.table || "records"), { id: p.id, app: p.app, version: p.version, created: p.created, sent: p.sent, user_name: p.user, title: p.title, alerts: p.alerts, data: p.data },
      { apikey: b.publicKey, Authorization: "Bearer " + b.publicKey, Prefer: "resolution=ignore-duplicates,return=minimal" }); } },
  sheets: { name: "Google Sheets (Apps Script)", send: function (rec, def) { var b = def.backend || {}; if (!b.url) return Promise.reject(new Error("No Apps Script address is set.")); return postJSON(b.url, payload(rec, def), null, true); } }
};

/* ---------- starting a record ---------- */
function nextSeq(ns) { var k = "wab-" + ns + "-seq", n = 0; try { n = +(localStorage.getItem(k) || 0) + 1; localStorage.setItem(k, n); } catch (e) { n = Math.floor(Math.random() * 9000) + 1000; } return n; }
function autoId(I, pat) { var d = new Date(); return String(pat || "{yyyymmdd}-{seq}").replace(/\{(\w+)\}/g, function (m, k) {
  switch (k) { case "yyyy": return d.getFullYear(); case "yy": return String(d.getFullYear()).slice(2); case "mm": return pad2(d.getMonth() + 1); case "dd": return pad2(d.getDate()); case "yyyymmdd": return isoDate(d).replace(/-/g, "");
    case "hhnn": return hhmm(d).replace(":", ""); case "seq": return String(nextSeq(I.ns)).padStart(4, "0"); case "rand4": return Math.random().toString(36).slice(2, 6).toUpperCase(); case "user": return (I.user || "").replace(/\s+/g, "").slice(0, 8).toUpperCase(); }
  return m; }); }
function lastKey(I, it) { return "wab-" + I.ns + "-last-" + it.id; }
function dflt(I, it) {
  if (it.base === "autoid") return autoId(I, it.props && it.props.pattern);
  if (it.base === "curuser") return I.user || null;
  var to = it.defaultTo;
  if (to === "today" || to === "now") { var d = new Date(); return it.base === "date" ? isoDate(d) : it.base === "time" ? hhmm(d) : it.base === "daterange" ? { start: isoDate(d), end: isoDate(d) } : isoZ(d); }
  if (to === "user") return it.base === "name" ? { first: I.user || "", last: "" } : I.user || null;
  if (to === "last") { try { var s = localStorage.getItem(lastKey(I, it)); if (s) return JSON.parse(s); } catch (e) { } }
  if (it.def !== undefined && it.def !== null && it.def !== "") { if ((it.base === "measure" || it.base === "ccp") && typeof it.def !== "object") return { value: +it.def, unit: it.unit || "" }; if (it.base === "list" && it.mode === "multi" && !Array.isArray(it.def)) return [it.def]; return clone(it.def); }
  return undefined;
}
function fillDefaults(I, items, d) {
  items.forEach(function (it) {
    if (it.base === "page" || it.base === "section") { fillDefaults(I, kids(it), d); return; }
    if (!it.name || !hasData(it)) return;
    if (it.base === "group") { if (!d[it.name] || typeof d[it.name] !== "object") d[it.name] = {}; fillDefaults(I, kids(it), d[it.name]); return; }
    if (it.base === "repeat") { if (!Array.isArray(d[it.name])) { d[it.name] = []; var n = +((it.props || {}).startRows === undefined ? 1 : it.props.startRows); for (var i = 0; i < n; i++) d[it.name].push(newRow(I, it)); } return; }
    if (d[it.name] === undefined) { var v = dflt(I, it); if (v !== undefined) d[it.name] = v; }
  });
}
function newRow(I, rep) { var r = {}; fillDefaults(I, kids(rep), r); return r; }

/* ---------- the instance ---------- */
function mount(el, def, opts) {
  opts = opts || {};
  var I = { def: def, opts: opts, mode: opts.mode || "live", page: opts.page || 0, view: "home", F: {}, st: {}, ferr: {}, showAll: false, rec: null, timers: {} };
  I.design = I.mode === "design"; I.test = I.mode === "test";
  I.ns = (def.id || "app") + (I.test ? "-test" : "");
  I.lang = opts.lang || def.lang || "en";
  try { I.user = opts.user || localStorage.getItem("wab-" + I.ns + "-user") || ""; } catch (e) { I.user = opts.user || ""; }
  I.store = opts.store || Store(I.ns, I.test || I.design || opts.memory);
  if (opts.shadow) { I.shadow = el.shadowRoot || el.attachShadow({ mode: "open" }); I.shadow.innerHTML = ""; if (opts.css) I.shadow.appendChild(h("style", { text: opts.css })); I.root = h("div", { class: "wab" }); I.shadow.appendChild(I.root); }
  else { el.innerHTML = ""; I.root = h("div", { class: "wab" }); el.appendChild(I.root); }
  if (I.design) I.root.classList.add("wab-design"); if (opts.shadow) I.root.classList.add("wab-in-design");
  I.data = opts.data ? opts.data : {};
  setup(I);
  if (I.design || opts.start === "form" || (def.settings && def.settings.home === false)) newRecord(I, opts.data); else showHome(I);
  if (!I.design) { window.addEventListener("online", function () { netPill(I); flush(I); }); window.addEventListener("offline", function () { netPill(I); }); I.timers.flush = setInterval(function () { flush(I); }, 30000); setTimeout(function () { flush(I); }, 1500); }
  return api(I);
}
function api(I) {
  return {
    I: I,
    setDef: function (def, keep) { I.def = def; I.sx = undefined; setup(I); if (I.view === "form" || I.design) { fillDefaults(I, def.pages, I.data); if (I.page >= def.pages.length) I.page = Math.max(0, def.pages.length - 1); renderForm(I); } else render(I); },
    setData: function (d) { I.data = d || {}; fillDefaults(I, I.def.pages, I.data); renderForm(I); },
    getData: function () { return I.data; },
    setPage: function (i) { I.page = i < 0 && navMode(I) === "menu" && I.def.pages.length > 1 ? -1 : Math.max(0, Math.min(i, I.def.pages.length - 1)); renderForm(I); },
    page: function () { return I.page; },
    select: function (id, scroll) { selectId(I, id, scroll); },
    refresh: function () { refresh(I); },
    problems: function () { return problems(I); },
    showErrors: function (on) { I.showAll = on !== false; refresh(I); },
    setLang: function (l) { I.lang = l; render(I); },
    fail: function () { I.opts.failNext = true; },
    destroy: function () { Object.keys(I.timers).forEach(function (k) { clearInterval(I.timers[k]); clearTimeout(I.timers[k]); }); I.dead = true; I.root.remove(); if (I.skinEl) I.skinEl.remove(); },
    goHome: function () { showHome(I); },
    start: function () { newRecord(I); }
  };
}
function setup(I) {
  var def = I.def, t = def.theme || {}, r = I.root, map = { primary: "--wp", onPrimary: "--wpi", accent: "--wa", bg: "--wbg", surface: "--ws", text: "--wi", muted: "--wi2", line: "--wl" };
  var dark = I.opts.dark === true || I.opts.dark === false ? I.opts.dark : t.dark === "on" || ((t.dark || "auto") === "auto" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
  r.removeAttribute("style");
  Object.keys(map).forEach(function (k) { if (t[k] && !(dark && /^(bg|surface|text|muted|line)$/.test(k))) r.style.setProperty(map[k], t[k]); });
  if (dark && t.dk) Object.keys(t.dk).forEach(function (k) { if (map[k] && t.dk[k]) r.style.setProperty(map[k], t.dk[k]); });
  if (t.passColor) r.style.setProperty("--wok", t.passColor); if (t.failColor) r.style.setProperty("--wbad", t.failColor);
  themeClasses(r, t); setFmt(def.settings);
  var sc = skinCss(def); if (!I.skinEl) { I.skinEl = h("style", { "data-wab-skin": "1" }); var host = I.shadow || r.parentNode; if (host) host.appendChild(I.skinEl); } I.skinEl.textContent = sc;
  var dk = (dark && t.dk) || {}, prim = hex6(dk.primary || t.primary);
  if (prim && !(t.onPrimary && !dk.primary)) r.style.setProperty("--wpi", inkFor([prim], dk.onPrimary || t.onPrimary));
  I.pal = { dark: !!dark, primary: prim || (dark ? "#1F5FBF" : "#1F5FBF"), accent: hex6(dk.accent || t.accent) || "#0E8A6A", surface: hex6(dark ? dk.surface : t.surface) || (dark ? "#18202A" : "#FFFFFF"), bg: hex6(dark ? dk.bg : t.bg) || (dark ? "#0F141A" : "#F3F5F9"), onPrimary: dk.onPrimary || t.onPrimary || "" };
  if (t.radius !== undefined && t.radius !== "") r.style.setProperty("--wr", t.radius + "px");
  if (t.font) r.style.setProperty("--wf", fontOf(t.font));
  var hf = headFontOf(t); r.style.setProperty("--whf", hf || "var(--wf)");
  if (t.size) r.style.setProperty("--wfs", t.size + "px");
  r.classList.toggle("wab-dark", !!dark); r.classList.toggle("wab-hc", !!t.contrast); r.classList.toggle("wab-glove", !!t.glove);
  ["ios", "android", "windows"].forEach(function (p) { r.classList.remove("wab-" + p); });
  var pf = I.opts.platform || (/iPhone|iPad|Mac/.test(navigator.userAgent) ? "ios" : /Android/.test(navigator.userAgent) ? "android" : /Windows/.test(navigator.userAgent) ? "windows" : "");
  if (pf && pf !== "web") r.classList.add("wab-" + pf);
  if (def.langs && def.langs.indexOf(I.lang) < 0 && !I.opts.lang) I.lang = def.lang || def.langs[0] || "en";
  wide(I);
  if (!I.ro && typeof ResizeObserver !== "undefined") { I.ro = new ResizeObserver(function () { wide(I); }); I.ro.observe(r); }
}
function wide(I) { var w = I.opts.width || I.root.getBoundingClientRect().width || (typeof window !== "undefined" ? window.innerWidth : 400); I.root.classList.toggle("wab-wide", w >= 600); }
function lum(hex) { var m = /^#?([0-9a-f]{6})$/i.exec(String(hex).trim()); if (!m) return 0.3; var n = parseInt(m[1], 16), c = [n >> 16 & 255, n >> 8 & 255, n & 255].map(function (x) { x /= 255; return x <= .03928 ? x / 12.92 : Math.pow((x + .055) / 1.055, 2.4); }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; }
function toast(I, msg, ms) { var t = h("div", { class: "wab-toast", role: "status", text: msg }); I.root.appendChild(t); setTimeout(function () { t.remove(); }, ms || 2600); }

/* header bar shared by every view */
function bar(I) { I.root.dir = langRtl(I.lang) ? "rtl" : "ltr"; I.root.lang = I.lang || "en";
  var def = I.def, b = h("header", { class: "wab-bar" });
  var ic = h("div", { class: "wab-ico" }); if (def.icon && /^<svg/i.test(def.icon)) ic.innerHTML = sanitize(def.icon); else if (def.icon && /^(data:image|https?:)/.test(def.icon)) ic.appendChild(h("img", { src: def.icon, alt: "" })); else ic.textContent = def.icon || "\ud83d\udccb";
  var th = def.theme || {}; if (th.logo !== "none") b.appendChild(ic);
  b.appendChild(th.subtitle ? h("div", { class: "wab-tt" }, [h("h1", { text: def.name || "My app" }), h("small", { text: th.subtitle })]) : h("h1", { text: def.name || "My app" }));
  if (th.logo === "right") { b.appendChild(ic); ic.style.order = "9"; }
  I.netEl = h("span", { class: "wab-net" }); b.appendChild(I.netEl); netPill(I);
  if (def.langs && def.langs.length > 1) { var s = h("select", { "aria-label": "Language" }, def.langs.map(function (l) { return h("option", { value: l, text: langName(l, true), selected: l === I.lang }); }));
    s.addEventListener("change", function () { I.lang = s.value; render(I); }); b.appendChild(s); }
  if (I.view !== "home" && !I.design && !(def.settings && def.settings.home === false)) b.appendChild(h("button", { type: "button", text: "\u2302", title: tr(I, "Home"), "aria-label": tr(I, "Home"), onclick: function () { saveDraft(I, true).then(function () { showHome(I); }); } }));
  return b;
}
function netPill(I) { if (!I.netEl) return; var on = typeof navigator === "undefined" || navigator.onLine !== false; I.netEl.textContent = I.test ? tr(I, "Test mode") : on ? tr(I, "Online") : tr(I, "Offline"); I.netEl.classList.toggle("off", !on && !I.test); }
function render(I) { if (I.view === "home") showHome(I); else if (I.view === "review") showReview(I); else if (I.view === "done") showDone(I, I.doneMsg); else renderForm(I); }

/* ---------- home ---------- */
function recTitle(I, data) {
  var s = I.def.settings || {}, t = "";
  if (s.title) t = fillTokens(Object.assign({}, I, { data: data }), s.title, [{ items: I.def.pages, data: data }]);
  if (!t || !t.trim()) { var first = null; visit(I.def, clone(data), function (it, chain) { if (first || !it.name || NESTS[it.base] || !hasData(it)) return; var v = chain[chain.length - 1].data[it.name]; if (!blankStored(it, v) && /^(text|list|asset|dept|person|autoid|code|barcode|date|name)$/.test(it.base)) first = show(it, v, I.lang); }); t = first || ""; }
  return t || I.def.name || "Record";
}
function when(iso) { var d = F.toDate(iso); return d ? F.fmtDate(d, "mmm d, h:nn AM/PM") : ""; }
function showHome(I) {
  I.view = "home"; I.root.innerHTML = ""; I.root.appendChild(bar(I));
  var body = h("main", { class: "wab-body" }); I.root.appendChild(body);
  var s = I.def.settings || {};
  if (s.askUser && !I.user) {
    var nm = h("input", { class: "wab-in", placeholder: tr(I, "Your name"), autocomplete: "name" });
    body.appendChild(h("div", { class: "wab-card" }, [h("div", { class: "wab-lbl", text: tr(I, "Who is using this device?") }), h("div", { class: "wab-row" }, [nm, h("button", { type: "button", class: "wab-btn pri", text: "OK", onclick: function () { if (!nm.value.trim()) return; I.user = nm.value.trim(); try { localStorage.setItem("wab-" + I.ns + "-user", I.user); } catch (e) { } showHome(I); } })])]));
    return;
  }
  body.appendChild(h("button", { type: "button", class: "wab-btn pri wab-big-btn", style: { width: "100%", "min-height": "64px", "font-size": "1.15em", "margin-bottom": "14px" }, text: "+ " + tr(I, "Start new"), onclick: function () { newRecord(I); } }));
  if (I.def.description) body.appendChild(h("p", { class: "wab-ins", text: I.def.description, style: { "margin-bottom": "12px" } }));
  var lists = h("div", {}); body.appendChild(lists);
  I.store.all().then(function (all) {
    all = (all || []).filter(function (r) { return r.app === I.def.id; }).sort(function (a, b) { return (b.updated || "").localeCompare(a.updated || ""); });
    var groups = [["draft", "Drafts"], ["out", "Waiting to send"], ["sent", "Sent"]];
    groups.forEach(function (g) {
      var L = all.filter(function (r) { return g[0] === "out" ? r.status === "queued" || r.status === "failed" : r.status === g[0]; }).slice(0, g[0] === "sent" ? 25 : 100);
      if (!L.length) return;
      lists.appendChild(h("h3", { class: "wab-h l3", text: tr(I, g[1]) + " (" + L.length + ")", style: { margin: "14px 0 8px" } }));
      var box = h("div", { class: "wab-list" }); lists.appendChild(box);
      L.forEach(function (r) {
        var pill = r.status === "draft" ? null : h("span", { class: "wab-pill " + (r.status === "sent" ? "ok" : r.status === "failed" ? "bad" : "warn"), text: r.status === "sent" ? tr(I, "Sent") : r.status === "failed" ? "Failed" : "Queued" });
        box.appendChild(h("div", { class: "wab-rec" }, [h("div", { class: "wab-sp" }, [h("b", { text: r.title || "Record" }), h("small", { text: when(r.updated) + (r.error && r.status !== "sent" ? " \u00b7 " + r.error : "") })]), pill,
          r.status === "draft" ? h("button", { type: "button", class: "wab-btn", text: tr(I, "Open"), onclick: function () { openRecord(I, r); } }) : h("button", { type: "button", class: "wab-btn", text: "View", onclick: function () { openRecord(I, r, true); } }),
          r.status === "failed" || r.status === "queued" ? h("button", { type: "button", class: "wab-btn", text: tr(I, "Retry"), onclick: function () { r.next = 0; I.store.put(r).then(function () { flush(I, true); }); } }) : null,
          r.status === "draft" ? h("button", { type: "button", class: "wab-ib", text: "\u2715", title: tr(I, "Delete"), onclick: function () { if (window.confirm("Delete this draft? This can't be undone.")) I.store.del(r.id).then(function () { showHome(I); }); } }) : null]));
      });
    });
    if (!all.length) lists.appendChild(h("div", { class: "wab-empty", text: "Nothing here yet. Tap Start new." }));
  });
}

/* ---------- a record in the form ---------- */
function newRecord(I, data) {
  I.data = data || {}; I.rec = { id: uid(), app: I.def.id, ver: I.def.version || 1, status: "draft", created: isoZ(new Date()), user: I.user || "" };
  I.dirty = false; I.showAll = false; I.page = I.design ? I.page : navMode(I) === "menu" && I.def.pages.length > 1 ? -1 : 0; I.readOnly = false;
  fillDefaults(I, I.def.pages, I.data); I.view = "form"; renderForm(I); sxLoad(I);
}
function openRecord(I, r, ro) { I.rec = r; I.data = clone(r.data) || {}; I.readOnly = !!ro; I.page = navMode(I) === "menu" && I.def.pages.length > 1 ? -1 : 0; I.dirty = false; I.showAll = false; fillDefaults(I, I.def.pages, I.data); I.view = "form"; renderForm(I); if (!ro) sxLoad(I); }
function saveDraft(I, quiet) {
  if (I.design || I.readOnly || !I.rec || !I.dirty || I.rec.status !== "draft") return Promise.resolve();
  if (I.def.settings && I.def.settings.drafts === false && quiet) return Promise.resolve();
  I.rec.data = clone(I.data); I.rec.updated = isoZ(new Date()); I.rec.title = recTitle(I, I.data); I.dirty = false;
  return I.store.put(I.rec).then(function () { if (!quiet) toast(I, tr(I, "Saved")); });
}
function changed(I) {
  I.dirty = true; if (I.opts.onChange) I.opts.onChange(I.data);
  if (!I.design && !(I.def.settings && I.def.settings.autosave === false)) { clearTimeout(I.timers.auto); I.timers.auto = setTimeout(function () { saveDraft(I, true); }, 900); }
}
function renderForm(I) {
  I.view = "form"; var keepScroll = I.design && I.root.parentNode ? (I.shadow ? I.shadow.host.scrollTop : 0) : 0, keepIn = I.design && I.shadow ? I.root.scrollTop : 0;
  I.root.innerHTML = ""; I.F = {}; recalc(I);
  if (!I.design || I.opts.bar !== false) I.root.appendChild(bar(I));
  var pages = I.def.pages, vis = pages.map(function (p) { var s = I.st["/" + p.id]; return !s || s.vis; });
  var menu = navMode(I) === "menu" && pages.length > 1; if (!menu && I.page < 0) I.page = 0;
  if (!I.design && I.page >= 0 && !vis[I.page]) { for (var k = 0; k < pages.length; k++) if (vis[k]) { I.page = k; break; } }
  if (menu && I.page < 0) { pageMenu(I, pages, vis); return; }
  if (menu) {
    var cur = pages[I.page], hb = h("div", { class: "wab-pbars wab-pin" }, [pageBar(I, cur, I.page, true)]); I.tabs = null; I.root.appendChild(hb);
  } else if (pages.length > 1 && navMode(I) === "tabs") {
    var tabs = h("nav", { class: "wab-tabs", role: "tablist" });
    pages.forEach(function (p, i) { if (!vis[i] && !I.design) return; var tic = pageIcon(I, p, "wab-pic"), tright = (skinPart(p, "bar") || {}).iconPos === "right"; tabs.appendChild(h("button", { type: "button", role: "tab", class: i === I.page ? "on" : "", "aria-selected": i === I.page ? "true" : "false", "data-page": i, "data-id": p.id, onclick: function (e) { if (I.design && I.opts.onSelect) { e.stopPropagation(); I.opts.onSelect(p.id, e); } go(I, i); } }, [tright ? null : tic, h("span", { text: label(I, p) || tr(I, "Page") + " " + (i + 1) }), tright ? tic : null])); });
    I.tabs = tabs; I.root.appendChild(tabs);
  } else I.tabs = null;
  var page = pages[I.page]; if (!page) { I.root.appendChild(h("main", { class: "wab-body" }, [h("div", { class: "wab-empty", text: "This app has no pages yet." })])); return; }
  var body = h("main", { class: "wab-body", "data-pid": page.id }), grid = h("div", { class: "wab-grid" }), wm = watermark(I); if (wm) body.appendChild(wm);
  if (!I.root.querySelector('[data-id="' + cssId(page.id) + '"]')) body.setAttribute("data-id", page.id);
  if (I.readOnly) body.appendChild(h("div", { class: "wab-banner info", style: { "margin-bottom": "12px" } }, [h("span", { text: "i" }), h("span", { text: "Sent " + when(I.rec.sent || I.rec.updated) + ". This copy can't be changed." })]));
  if (page.help && !I.design) body.appendChild(h("p", { class: "wab-ins", text: helpText(I, page), style: { "margin-bottom": "10px" } }));
  body.appendChild(grid); I.root.appendChild(body);
  var root = [{ items: pages, data: I.data }];
  items(I, kids(page), root, [], "/" + page.id, grid);
  if (I.design && !kids(page).length) grid.appendChild(h("div", { class: "wab-empty", text: "This page is empty. Add a field from the left." }));
  I.root.appendChild(foot(I));
  refresh(I);
  if (I.design && I.opts.selected) selectId(I, I.opts.selected, false);
  if (keepScroll && I.shadow) I.shadow.host.scrollTop = keepScroll;
  if (keepIn) I.root.scrollTop = keepIn;
}
/* how people move between pages: "menu" (page header bars, the default), "tabs" across the top, or "none" (Next and Back) */
function navMode(I) { var s = I.def.settings || {}; return s.nav === "tabs" || s.nav === "none" || s.nav === "menu" ? s.nav : s.tabs === false ? "none" : "menu"; }
function pageArrows(I) { var a = (I.def.theme || {}).pbarArrow; return SKIN_ARROWS[a] || SKIN_ARROWS.chev; }
function pageIcon(I, p, cls) { var s = skinPart(p, "bar"); if (s && s.icon) return skinIcon(I, s, cls); return p.icon ? iconNode(I.def, p.icon, cls) : null; }
function pageBar(I, p, i, open) {
  var ar = pageArrows(I), s = skinPart(p, "bar") || {}, ic = pageIcon(I, p, "wab-pic"), right = s.iconPos === "right";
  var ink = pbarInk(I, p, open);
  return h("button", { type: "button", class: "wab-pbar" + (open ? " open" : "") + (ink.shade ? " wab-pbar-shade" : ""), style: ink.c ? { "--wpbt": ink.c } : null, "data-page": i, "data-id": p.id, "aria-expanded": open ? "true" : "false", onclick: function (e) { if (I.design && I.opts.onSelect) { e.stopPropagation(); I.opts.onSelect(p.id, e); } if (open) toMenu(I); else go(I, i); } },
    [open && ar[1] ? h("span", { class: "wab-pchev back", "aria-hidden": "true", text: ar[1] }) : null, right ? null : ic, h("span", { class: "wab-ptl", text: label(I, p) || tr(I, "Page") + " " + (i + 1) }), right ? ic : null, open || !ar[0] ? null : h("span", { class: "wab-pchev", "aria-hidden": "true", text: ar[0] })]);
}
/* text color for a page header bar, worked out from what the bar is filled with, so it always reads */
function pbarInk(I, p, open) {
  var t = I.def.theme || {}, P = I.pal || {}, sk = t.skins && t.skins.pagebar || {}, layers = [sk.main, open ? sk.open : null, skinPart(p, "bar")], bgs, shade = false;
  var style = t.pbar || "solid"; bgs = style === "gradient" ? [P.primary, P.accent] : style === "light" ? [P.surface] : style === "outline" ? [P.bg] : [P.primary];
  var prefer = style === "light" || style === "outline" ? P.primary : P.onPrimary, fixed = false;
  layers.forEach(function (s) { if (!s) return; if (skinColor(s.color)) fixed = true;
    var bg = hex6(skinColor(s.bg)), fill = s.fill || (bg ? "solid" : "");
    if (fill === "solid" && bg) { bgs = [bg]; prefer = ""; }
    else if (fill === "gradient") { bgs = [bg || P.primary, hex6(skinColor(s.bg2)) || P.accent]; prefer = ""; }
    else if (fill === "glass" || fill === "tint") { bgs = [P.surface]; prefer = P.primary; }
    else if (fill === "none") { bgs = [P.bg]; prefer = P.primary; } });
  if (fixed) return {};
  var c = inkFor(bgs, prefer); if (bgs.length > 1 && c === "#FFFFFF") shade = true;
  return { c: c, shade: shade };
}
function pageMenu(I, pages, vis) {
  var body = h("main", { class: "wab-body wab-menu" }), wm = watermark(I); if (wm) body.appendChild(wm);
  if (I.readOnly) body.appendChild(h("div", { class: "wab-banner info", style: { "margin-bottom": "12px" } }, [h("span", { text: "i" }), h("span", { text: "Sent " + when(I.rec.sent || I.rec.updated) + ". This copy can't be changed." })]));
  var list = h("nav", { class: "wab-pbars", "aria-label": tr(I, "Pages") });
  pages.forEach(function (p, i) { if (!vis[i] && !I.design) return; list.appendChild(pageBar(I, p, i, false)); });
  body.appendChild(list); I.root.appendChild(body); I.tabs = list;
  I.root.appendChild(foot(I)); refresh(I);
}
function toMenu(I) { I.page = -1; renderForm(I); if (I.design && I.opts.onPage) I.opts.onPage(-1); I.root.scrollIntoView && !I.design && I.root.scrollIntoView({ block: "start" }); if (!I.design) saveDraft(I, true); }
function go(I, i) {
  if (I.design) { I.page = i; renderForm(I); if (I.opts.onPage) I.opts.onPage(i); return; }
  I.page = i; renderForm(I); I.root.scrollIntoView && I.root.scrollIntoView({ block: "start" });
  saveDraft(I, true);
}
function pageIdx(I, dir) { var p = I.def.pages; if (I.page < 0) return -1; var i = I.page + dir; while (i >= 0 && i < p.length) { var s = I.st["/" + p[i].id]; if (!s || s.vis) return i; i += dir; } return -1; }
function foot(I) {
  var f = h("footer", { class: "wab-foot" }), s = I.def.settings || {}, prev = pageIdx(I, -1), next = pageIdx(I, 1), menu = navMode(I) === "menu" && I.def.pages.length > 1;
  if (menu && I.page >= 0) { prev = -2; f.classList.add("wab-in-page"); }
  function back() { if (prev === -2) toMenu(I); else if (prev >= 0) go(I, prev); else if (I.readOnly) showHome(I); else saveDraft(I, true).then(function () { showHome(I); }); }
  if (I.readOnly) { f.appendChild(h("button", { type: "button", class: "wab-btn", text: tr(I, "Back"), onclick: back })); f.appendChild(h("span", { class: "wab-sp" }));
    if (next >= 0) f.appendChild(h("button", { type: "button", class: "wab-btn pri", text: tr(I, "Next"), onclick: function () { go(I, next); } })); return f; }
  f.appendChild(h("button", { type: "button", class: "wab-btn", text: tr(I, "Back"), disabled: prev === -1 && (I.design || s.home === false), onclick: back }));
  f.appendChild(h("span", { class: "wab-sp" }));
  if (s.drafts !== false && !I.design) f.appendChild(h("button", { type: "button", class: "wab-btn", text: tr(I, "Save draft"), onclick: function () { I.dirty = true; saveDraft(I); } }));
  if (next >= 0) f.appendChild(h("button", { type: "button", class: "wab-btn pri", text: tr(I, "Next"), onclick: function () { go(I, next); } }));
  else f.appendChild(h("button", { type: "button", class: "wab-btn pri", text: s.review === false ? tr(I, "Send") : tr(I, "Review"), onclick: function () { if (I.design) return; if (s.review === false) trySend(I); else showReview(I); } }));
  return f;
}

/* render a list of items into a grid */
function items(I, list, chain, path, ipath, grid) {
  list.forEach(function (it) {
    if (!I.design && it.base === "hidden") return;
    var key = ipath + "/" + it.id, el;
    if (it.base === "section") {
      var g = h("div", { class: "wab-grid" }), d = h("details", { class: "wab-sec", open: !(it.props && it.props.collapsed) || I.design }, [h("summary", { text: label(I, it) || tr(I, "Section") }), g]); sectionStyle(d, g, it); skinIconOn(I, d.firstChild, skinPart(it, "title"));
      items(I, kids(it), chain, path, key, g); el = wrap(I, it, key, d, chain, true);
    } else if (it.base === "group") {
      var gd = chain[chain.length - 1].data; if (!gd[it.name] || typeof gd[it.name] !== "object") gd[it.name] = {};
      var g2 = h("div", { class: "wab-grid" }), box = h("div", { class: "wab-grp" }, [label(I, it) ? h("div", { class: "wab-gt", text: label(I, it) }) : null, helpText(I, it) ? h("div", { class: "wab-help", text: helpText(I, it) }) : null, g2]); sectionStyle(box, g2, it); if (label(I, it)) skinIconOn(I, box.firstChild, skinPart(it, "title"));
      items(I, kids(it), chain.concat([{ items: kids(it), data: gd[it.name], item: it }]), path.concat(it.name), key, g2); el = wrap(I, it, key, box, chain, true);
    } else if (it.base === "repeat") el = wrap(I, it, key, repeat(I, it, chain, path, key), chain, true);
    else if (LAYOUT[it.base]) { var lel = layout(I, it, chain, key); layoutStyle(lel, it); el = wrap(I, it, key, lel, chain, true); }
    else el = field(I, it, chain, path, key);
    grid.appendChild(el);
  });
}
function wrap(I, it, key, inner, chain, noLabel) {
  var w = h("div", { class: "wab-f wab-w-" + (it.width || "full"), "data-id": it.id, "data-key": key });
  if (I.design) { w.addEventListener("click", function (e) { e.stopPropagation(); if (I.opts.onSelect) I.opts.onSelect(it.id, e); }); if (it.base === "hidden") w.classList.add("wab-hidden-type"); }
  if (it.style && it.style.frame && !LAYOUT[it.base]) fieldStyle(w, { style: { frame: it.style.frame, frameColor: it.style.frameColor } });
  w.appendChild(inner); I.F[key] = I.F[key] || { w: w, it: it, upd: [] }; return w;
}
function repeat(I, it, chain, path, key) {
  var d = chain[chain.length - 1].data; if (!Array.isArray(d[it.name])) d[it.name] = [];
  var rows = d[it.name], p = it.props || {}, box = h("div", { class: "wab-rep" }), word = p.rowWord || tr(I, "Row");
  box.appendChild(h("div", { class: "wab-lbl" }, [h("span", { text: label(I, it) || tr(I, "Rows") }), it.required ? h("span", { class: "wab-req", text: "*" }) : null, h("span", { class: "wab-help", style: { margin: "0", "font-weight": "400" }, text: "(" + rows.length + ")" })]));
  if (helpText(I, it)) box.appendChild(h("div", { class: "wab-help", text: helpText(I, it) }));
  rows.forEach(function (row, i) {
    var g = h("div", { class: "wab-grid" }), rr = h("div", { class: "wab-reprow" }, [h("div", { class: "wab-rh" }, [h("span", { text: word + " " + (i + 1) }), h("span", { class: "wab-sp" }),
      I.readOnly || I.design ? null : h("button", { type: "button", text: "Copy", title: "Copy this " + word.toLowerCase(), onclick: function (e) { e.stopPropagation(); if (p.max && rows.length >= p.max) { toast(I, "Up to " + p.max + " " + word.toLowerCase() + "s."); return; } var c = clone(row); rows.splice(i + 1, 0, c); changed(I); renderForm(I); } }),
      I.readOnly || I.design ? null : h("button", { type: "button", text: tr(I, "Remove"), onclick: function (e) { e.stopPropagation(); if ((p.min || 0) >= rows.length) { toast(I, "At least " + p.min + " needed."); return; } if (!rowEmpty(it, row) && !window.confirm("Remove " + word.toLowerCase() + " " + (i + 1) + "?")) return; rows.splice(i, 1); changed(I); renderForm(I); sxChanged(I, it, chain); } })]), g]);
    items(I, kids(it), chain.concat([{ items: kids(it), data: row, item: it, rows: rows, index: i }]), path.concat(it.name, i), key + "#" + i, g);
    skinIconOn(I, rr.firstChild, skinPart(it, "rowTitle")); box.appendChild(rr);
  });
  if (!rows.length) box.appendChild(h("div", { class: "wab-empty", text: "No " + word.toLowerCase() + "s yet." }));
  var tot = totals(I, it, rows); if (tot) box.appendChild(tot);
  if (!I.readOnly) box.appendChild(h("button", { type: "button", class: "wab-btn", text: "+ " + (p.addLabel || tr(I, "Add row")), disabled: p.max && rows.length >= p.max, onclick: function (e) { e.stopPropagation(); if (I.design) return; rows.push(newRow(I, it)); changed(I); renderForm(I); sxChanged(I, it, chain); setTimeout(function () { var all = I.root.querySelectorAll('[data-id="' + it.id + '"] .wab-reprow'); var last = all[all.length - 1]; if (last && last.scrollIntoView) last.scrollIntoView({ block: "center" }); }, 30); } }));
  return box;
}
function rowEmpty(rep, row) { return !kids(rep).some(function (c) { return c.name && hasData(c) && !blankStored(c, row[c.name]) && c.base !== "autoid" && c.base !== "formula"; }); }
function totals(I, rep, rows) {
  var p = rep.props || {}, cols = p.totals; if (!cols || !cols.length) return null;
  var box = h("div", { class: "wab-tot" }); var M = scopeMap(kids(rep));
  function draw() { box.innerHTML = ""; cols.forEach(function (t) { var name = typeof t === "string" ? t : t.field, how = (typeof t === "object" && t.how) || "sum", c = findIn(M, name); if (!c) return;
    var vals = rows.map(function (r) { return numIn(c, r[c.name]); }).filter(function (x) { return x !== null && !isNaN(x); }), v = null;
    if (how === "count") v = rows.filter(function (r) { return !blankStored(c, r[c.name]); }).length; else if (vals.length) v = how === "avg" ? vals.reduce(function (a, b) { return a + b; }, 0) / vals.length : how === "min" ? Math.min.apply(null, vals) : how === "max" ? Math.max.apply(null, vals) : vals.reduce(function (a, b) { return a + b; }, 0);
    var u = c.base === "measure" || c.base === "ccp" ? " " + U.label(c.unit) : c.base === "formula" && c.result && c.result.unit ? " " + U.label(c.result.unit) : "";
    box.appendChild(h("span", {}, [tr(I, ({ sum: "Total", avg: "Average", min: "Lowest", max: "Highest", count: "Filled in" })[how]) + " " + (label(I, c) || c.name) + ": ", h("b", { text: v === null ? "\u2013" : (Math.round(v * 100) / 100) + u })])); }); }
  draw(); I.F["tot:" + rep.id + ":" + Math.random()] = { w: box, it: rep, upd: [draw], layout: true }; return box;
}
function layout(I, it, chain, key) {
  var p = it.props || {}, el, upd = null;
  switch (it.base) {
    case "heading": el = h(p.level === 3 ? "h3" : "h2", { class: "wab-h" + (p.level === 3 ? " l3" : ""), text: label(I, it) }); break;
    case "instructions": { el = h("p", { class: "wab-ins" }); var itx = el; if (skinPart(it, "main") && skinPart(it, "main").icon) { itx = h("span", {}); el.appendChild(itx); } upd = function () { itx.textContent = fillTokens(I, it.tr && it.tr[I.lang] && it.tr[I.lang].label || it.text || it.label || "", chain); }; break; }
    case "html": el = h("div", { class: "wab-html" }); upd = function () { var th = it.tr && I.lang && it.tr[I.lang] && it.tr[I.lang].html; el.innerHTML = sanitize(fillTokens(I, th || it.html || "", chain, true), false); }; break;
    case "image": { if (!it.src) { el = h("div", { class: "wab-empty", text: "Image (none chosen yet)" }); break; }
      var iw = { full: "100%", three: "75%", half: "50%", third: "33%", small: "120px", own: "" }[p.size || "full"], ir = p.round === "circle" ? "50%" : (p.round === undefined ? 8 : +p.round) + "px";
      var ist = { width: iw === undefined ? "100%" : iw, "max-width": p.maxWidth ? p.maxWidth + "px" : "100%", "border-radius": ir };
      if (p.round === "circle") { ist["aspect-ratio"] = "1"; ist["object-fit"] = "cover"; }
      var bc = /^#[0-9a-f]{3,8}$/i.test(p.borderColor || "") ? p.borderColor : "#D0D7E2";
      if (p.border === "thin") ist.border = "1px solid " + bc; else if (p.border === "thick") ist.border = "4px solid " + bc; else if (p.border === "frame") { ist.border = "1px solid " + bc; ist.padding = "8px"; ist.background = "#fff"; }
      if (p.shadow) ist["box-shadow"] = "0 6px 18px rgba(0,0,0,.22)";
      var im = h("img", { class: "wab-img", src: it.src, alt: it.alt || label(I, it) || "", loading: "lazy", style: ist });
      if (p.tap && !I.design) { im.style.cursor = "pointer"; im.addEventListener("click", function () { if (p.tap === "link" && /^https?:\/\//.test(p.href || "")) window.open(p.href, "_blank", "noopener"); else if (p.tap === "zoom") { var ov = h("div", { class: "wab-zoom", onclick: function () { ov.remove(); } }, [h("img", { src: it.src, alt: im.alt })]); (I.root || document.body).appendChild(ov); } }); }
      var cap = p.caption ? h("figcaption", { class: "wab-cap" }) : null;
      el = h("figure", { class: "wab-fig al-" + (p.align || "center") }, [im, cap]);
      if (cap) upd = function () { cap.textContent = fillTokens(I, p.caption, chain); };
      break; }
    case "divider": el = h("hr", { class: "wab-hr" }); break;
    case "banner": el = h("div", { class: "wab-banner " + (it.look || "info") }, [h("span", { text: ({ warn: "!", bad: "\u26d4", ok: "\u2714", info: "i" })[it.look || "info"] }), h("span", {})]); upd = function () { el.lastChild.textContent = fillTokens(I, label(I, it) || it.text || "", chain); }; break;
    case "summary": el = h("div", { class: "wab-sum" }); upd = function () { el.innerHTML = ""; summary(I, p.page ? p.page : null).forEach(function (r) { el.appendChild(h("div", {}, [h("span", { text: r[0] }), h("b", { text: r[1] })])); }); if (!el.childNodes.length) el.appendChild(h("div", { class: "wab-empty", text: tr(I, "Answers show here as they're filled in.") })); }; break;
    case "button": el = h("button", { type: "button", class: "wab-btn" + (it.look === "primary" ? " pri" : ""), style: { width: "100%" }, text: label(I, it) || tr(I, "Button"), onclick: function (e) { if (I.design) return; e.stopPropagation(); btnAct(I, it, chain); } }); break;
    default: el = h("div", { text: it.base });
  }
  var skm = skinPart(it, "main");
  if (skm && skm.icon) { if (it.base === "banner") { el.firstChild.textContent = ""; var bi = skinIcon(I, skm); if (bi) el.firstChild.appendChild(bi); } else if (/^(heading|instructions|button)$/.test(it.base)) skinIconOn(I, el, skm); }
  if (upd) { upd(); I.F[key] = { w: null, it: it, upd: [upd], layout: true }; }
  return el;
}
function btnAct(I, it, chain) {
  var p = it.props || {};
  if (p.action === "next") { var n = pageIdx(I, 1); if (n >= 0) go(I, n); }
  else if (p.action === "prev") { var b = pageIdx(I, -1); if (b >= 0) go(I, b); }
  else if (p.action === "page") { var i = I.def.pages.map(function (x) { return x.id; }).indexOf(p.page); if (i >= 0) go(I, i); }
  else if (p.action === "submit") showReview(I);
  else if (p.action === "save") { I.dirty = true; saveDraft(I); }
  else if (p.action === "ai") aiAsk(I, it, chain);
  else if (p.action === "script") sxButton(I, it, chain);
  else if (p.action === "gps" && p.target) { var gd = chain[chain.length - 1].data, gt = findIn(scopeMap(chain[chain.length - 1].items), p.target); if (gt) gpsNow({ I: I }).then(function (g) { if (!g) { toast(I, tr(I, "Couldn't get your location.")); return; } gd[gt.name] = gt.base === "gps" || gt.base === "mappin" ? g : g.lat + ", " + g.lng; changed(I); renderForm(I); }); }
  else if (p.action === "set" && p.field) { var d = chain[chain.length - 1].data, tgt = findIn(scopeMap(chain[chain.length - 1].items), p.field); if (tgt) { d[tgt.name] = p.value === "today" ? isoDate(new Date()) : p.value === "now" ? isoZ(new Date()) : p.value; changed(I); renderForm(I); } }
}
/* AI from inside the app. A published app posts {prompt, images, provider, model} to its AI helper address, a small
   proxy that keeps the key. In the builder's Test mode and preview a key kept in that browser (opts.aiKey) can call the
   AI service straight away instead; that key is never part of the app. With neither, it answers with a sample. */
var AI_URL = { gemini: "https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent", anthropic: "https://api.anthropic.com/v1/messages", openai: "https://api.openai.com/v1/chat/completions" };
var AI_DEFAULT = { gemini: "gemini-3.6-flash", anthropic: "claude-sonnet-5-5", openai: "gpt-6.2-sol" };
function aiReady(I) { var a = I.def.ai || {}; return I.design ? "" : a.url ? "helper" : I.opts.aiKey && a.svc ? "key" : ""; }
function aiText(j) { return typeof j === "string" ? j : j && (j.text || j.answer || j.result || j.output || j.output_text || (j.candidates && j.candidates[0] && j.candidates[0].content && (j.candidates[0].content.parts || []).map(function (p) { return p.text || ""; }).join("")) || (j.content && j.content.filter ? j.content.filter(function (p) { return p && p.text; }).map(function (p) { return p.text; }).join("") : "") || (j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content)) || ""; }
function aiRun(I, prompt, imgs, field) {
  var a = I.def.ai || {}, how = aiReady(I), svc = a.svc, model = a.model || AI_DEFAULT[svc] || "", key = I.opts.aiKey, req;
  function b64(u) { var m = /^data:([^;]+);base64,(.*)$/.exec(u) || []; return { mime: m[1] || "image/jpeg", data: m[2] || "" }; }
  if (how === "helper") req = fetch(a.url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ prompt: prompt, images: imgs, app: I.def.id, field: field || "", provider: svc || "", model: a.model || "" }) });
  else if (svc === "gemini") req = fetch((a.addr || AI_URL.gemini).replace("{model}", encodeURIComponent(model)), { method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": key }, body: JSON.stringify({ contents: [{ parts: [{ text: prompt }].concat(imgs.map(function (u) { var x = b64(u); return { inline_data: { mime_type: x.mime, data: x.data } }; })) }] }) });
  else if (svc === "anthropic") req = fetch(a.addr || AI_URL.anthropic, { method: "POST", headers: { "content-type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01", "anthropic-dangerous-direct-browser-access": "true" }, body: JSON.stringify({ model: model, max_tokens: 2048, messages: [{ role: "user", content: imgs.map(function (u) { var x = b64(u); return { type: "image", source: { type: "base64", media_type: x.mime, data: x.data } }; }).concat([{ type: "text", text: prompt }]) }] }) });
  else req = fetch(a.addr || AI_URL.openai, { method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + key }, body: JSON.stringify({ model: model, messages: [{ role: "user", content: [{ type: "text", text: prompt }].concat(imgs.map(function (u) { return { type: "image_url", image_url: { url: u } }; })) }] }) });
  return req.then(function (r) { return (r.text ? r.text().then(function (tx) { try { return JSON.parse(tx); } catch (e) { return tx; } }) : r.json()).then(function (j) { if (j && j.error) throw new Error(typeof j.error === "string" ? j.error : j.error.message || "the AI sent an error"); if (!r.ok) throw new Error("HTTP " + r.status); return String(aiText(j)).trim(); }); });
}
/* Ask AI button: asks the AI (see aiRun) and puts the answer in a field */
function aiAsk(I, it, chain) {
  var p = it.props || {}, fr = chain[chain.length - 1], map = scopeMap(fr.items), tgt = p.target ? findIn(map, p.target) : null, ph = p.photo ? findIn(map, p.photo) : null;
  var prompt = fillTokens(I, p.prompt || "", chain), imgs = [];
  if (ph) { var pv = fr.data[ph.name]; (Array.isArray(pv) ? pv : pv ? [pv] : []).forEach(function (x) { var u = x && typeof x === "object" ? x.file || x.url || x.data : x; if (typeof u === "string" && /^data:image\//.test(u)) imgs.push(u); }); }
  function put(t) { if (tgt) { fr.data[tgt.name] = t; changed(I); renderForm(I); } else toast(I, String(t).slice(0, 200), 6000); }
  if (!prompt.trim()) { toast(I, tr(I, "This button has no question for the AI yet.")); return; }
  if (!aiReady(I)) { put(tr(I, "Sample AI answer") + ": " + prompt.slice(0, 80)); return; }
  if (I.aiBusy) return; I.aiBusy = true; toast(I, tr(I, "Asking AI\u2026"), 1500);
  aiRun(I, prompt, imgs, tgt ? tgt.name : "").then(put)
    .catch(function (e) { toast(I, tr(I, "The AI helper didn't answer") + " (" + e.message + ").", 5000); })
    .then(function () { I.aiBusy = false; });
}
function summary(I, pageId) {
  var out = [];
  visit(I.def, I.data, function (it, chain, path, key) {
    if (pageId && key.indexOf("/" + pageId + "/") !== 0 && key !== "/" + pageId) return;
    var s = I.st[key]; if (s && !s.vis) return false;
    if (!it.name || !hasData(it) || NESTS[it.base] || it.base === "hidden") return;
    var v = chain[chain.length - 1].data[it.name], t = show(it, v, I.lang); if (!t) return;
    var pre = chain.length > 1 ? chain.slice(1).map(function (fr) { return fr.rows ? (label(I, fr.item) || fr.item.name) + " " + (fr.index + 1) : label(I, fr.item) || fr.item.name; }).join(" \u203a ") + " \u203a " : "";
    out.push([pre + (label(I, it) || it.name), t]);
  });
  return out;
}

function lkTags(I, d) { if (!I.lkTag) I.lkTag = new WeakMap(); var t = I.lkTag.get(d); if (!t) { t = {}; I.lkTag.set(d, t); } return t; }
/* the fields that share one data scope: pages and sections count, groups and repeats are their own */
function scopeFields(list) { var out = []; (function walk(l) { (l || []).forEach(function (x) { if (NESTS[x.base]) return; if (x.items && x.items.length) walk(x.items); else out.push(x); }); })(list); return out; }
function fillVal(x, v) {
  if (v === null || v === undefined || String(v).trim() === "" || String(v).trim() === "Not Applicable") return null;
  if (x.base === "integer") { var i = Math.round(+String(v).replace(/,/g, "")); return isNaN(i) ? null : i; }
  if (x.base === "number" || x.base === "decimal") { var f = +String(v).replace(/,/g, ""); return isNaN(f) ? null : Math.round(f * 10) / 10; }
  return String(v).trim();
}
/* one data field */
function field(I, it, chain, path, key) {
  var w = h("div", { class: "wab-f wab-fld wab-w-" + (it.width || "full"), "data-id": it.id, "data-key": key });
  var rec = I.F[key] = { w: w, it: it, upd: [], chain: chain, path: path, touched: false };
  var d = chain[chain.length - 1].data, req = h("span", { class: "wab-req", text: "*", "aria-hidden": "true" });
  var lid = "l" + key.replace(/[^\w]/g, "_"); fieldStyle(w, it);
  var lb = h("div", { class: "wab-lbl", id: lid }, [h("span", { text: label(I, it) || it.name || "" }), req]); skinIconOn(I, lb, skinPart(it, "label")); w.appendChild(lb);
  if (helpText(I, it)) w.appendChild(h("div", { class: "wab-help", text: helpText(I, it) }));
  var c = {
    it: it, I: I, chain: chain, key: key, test: I.test,
    get: function () { return d[it.name]; },
    set: function (v, o) { if (I.readOnly || I.design) return; if (v === undefined || (typeof v === "string" && v === "" )) v = null; d[it.name] = v; var tg = I.lkTag && I.lkTag.get(d); if (tg && tg[it.name] !== undefined) { delete tg[it.name]; srcTag(); } changed(I); if (rec.lk) rec.lk(!!(o && o.typing)); if (o && o.typing) { rec.sxPending = true; clearTimeout(I.timers.ref); I.timers.ref = setTimeout(function () { refresh(I, key); }, 160); } else { refresh(I, key); rec.sxPending = false; sxChanged(I, it, chain); } },
    touch: function () { rec.touched = true; refresh(I); },
    ro: function () { var s = I.st[key]; return I.readOnly || I.design || !!(s && s.ro); },
    onUpd: function (f) { rec.upd.push(f); },
    t: function (s) { return tr(I, s); },
    toast: function (m) { toast(I, m); },
    pop: function (anchor, build) { popover(I, w, anchor, build); },
    near: function () { return scopeFields(chain[chain.length - 1].items); },
    fill: function (vals, id, src) { if (I.readOnly || I.design) return 0; var n = 0, dd = chain[chain.length - 1].data, tags = lkTags(I, dd);
      scopeFields(chain[chain.length - 1].items).forEach(function (x) { var k = lkKeyOf(x, id || "vin"); if (!k || !x.name || !(k in vals)) return; dd[x.name] = fillVal(x, vals[k]); tags[x.name] = src || ""; n++; });
      if (n) { changed(I); refresh(I); Object.keys(I.F).forEach(function (k) { var r = I.F[k]; if (r && r.lk && r.it !== it && r.chain[r.chain.length - 1].data === dd && tags[r.it.name] === (src || "")) r.lk(false); }); } return n; }
  };
  var mk = CTRL[it.base] || CTRL.text, ctl;
  try { ctl = mk(c); } catch (e) { ctl = h("div", { class: "wab-banner bad", text: "This field couldn't be shown: " + e.message }); }
  var cw = h("div", { class: "wab-ctl", "aria-labelledby": lid }, [ctl]); w.appendChild(cw);
  try { rec.lk = lkWire(c, w); } catch (e) { rec.lk = null; }
  var stg = h("div", { class: "wab-lksrc", style: { display: "none" } }); w.appendChild(stg);
  function srcTag() { if (!stg) return; var tg = I.lkTag && I.lkTag.get(d), s = tg && tg[it.name]; stg.textContent = s ? "\u21bb " + tr(I, "From") + " " + s : ""; stg.style.display = s ? "" : "none"; }
  c.onUpd(srcTag);
  try { displayOn(I, it, w, cw, rec, c.get); } catch (e) { }
  if (!I.design) w.addEventListener("focusout", function (e) { if (!w.contains(e.relatedTarget)) { rec.touched = true; if (rec.lk) rec.lk(false); setTimeout(function () { if (I.dead) return; refresh(I); if (rec.sxPending) { rec.sxPending = false; sxChanged(I, it, chain); } }, 0); } });
  rec.tier = h("div", { class: "wab-tier", style: { display: "none" } }); w.appendChild(rec.tier);
  rec.fu = h("div", { class: "wab-fu", style: { display: "none" } }); w.appendChild(rec.fu); rec.fuKey = "";
  rec.msg = h("div", { class: "wab-msg", role: "alert" }); w.appendChild(rec.msg);
  rec.req = req;
  if (I.design) w.addEventListener("click", function (e) { if (e.target && e.target.closest && e.target.closest(".wab-seltools")) return; e.stopPropagation(); e.preventDefault(); if (I.opts.onSelect) I.opts.onSelect(it.id, e); }, true);
  return w;
}
function popover(I, host, anchor, build) {
  closePops(I);
  var p = h("div", { class: "wab-pop", role: "dialog" }), done = false;
  function close() { if (done) return; done = true; p.remove(); document.removeEventListener("pointerdown", out, true); }
  function out(e) { var path = e.composedPath ? e.composedPath() : [e.target]; if (path.indexOf(p) < 0 && path.indexOf(anchor) < 0) close(); }
  p.appendChild(build(close)); p.addEventListener("keydown", function (e) { if (e.key === "Escape") { close(); anchor.focus(); } });
  host.appendChild(p); I.closePop = close;
  setTimeout(function () { document.addEventListener("pointerdown", out, true); }, 0);
  var r = p.getBoundingClientRect(), vh = window.innerHeight || 800; if (r.bottom > vh && p.scrollIntoView) p.scrollIntoView({ block: "nearest" });
}
function closePops(I) { if (I.closePop) { I.closePop(); I.closePop = null; } }

/* re-check everything after a change, without rebuilding the page */
function refresh(I, srcKey) {
  if (I.dead) return; recalc(I);
  var X = I.data._x || {};
  Object.keys(I.F).forEach(function (key) {
    var r = I.F[key], s = I.st[key], it = r.it;
    if (r.layout) { r.upd.forEach(function (f) { try { f(); } catch (e) { } }); if (r.w && s) r.w.classList.toggle("wab-hide", !s.vis); return; }
    if (!s) return;
    r.w.classList.toggle("wab-hide", !s.vis);
    if (!r.req) { return; }
    r.req.style.display = s.req ? "" : "none";
    if (key !== srcKey || true) r.upd.forEach(function (f) { try { f(); } catch (e) { } });
    var d = s.chain[s.chain.length - 1].data, v = d[it.name], t = s.tier;
    ["ok", "warn", "alert", "flash", "info", "bold"].forEach(function (k) { r.w.classList.remove("wab-t-" + k); });
    if (t && it.base !== "ccp" || t && it.base === "ccp" && t.look !== "ok") { r.tier.style.display = ""; r.tier.className = "wab-tier " + (t.look || "info"); r.tier.textContent = (TIER_ICON[t.look] || "") + " " + t.label; r.w.classList.add("wab-t-" + (t.look || "info")); }
    else if (t) { r.tier.style.display = ""; r.tier.className = "wab-tier ok"; r.tier.textContent = TIER_ICON.ok + " " + t.label; }
    else r.tier.style.display = "none";
    var pk = s.path.concat(it.name).join("."), need = s.vis ? followNeeds(it, v, t) : {}, nk = (need.note ? "n" : "") + (need.photo ? "p" : "") + (need.ca ? "c" : "") + (need.block ? "b" : "");
    if (nk !== r.fuKey) { r.fuKey = nk; followUps(I, r, pk, need); }
    var msgs = [];
    if (s.vis && (r.touched || I.showAll)) { if (s.req && blankStored(it, v)) msgs.push(tr(I, "Required")); checkField(I, it, v, key).forEach(function (p) { msgs.push(p[1]); });
      var x = X[pk] || {}; if (need.note && !x.note) msgs.push(tr(I, "Add a note.")); if (need.photo && !(x.photo && x.photo.length)) msgs.push(tr(I, "Add a photo.")); if (need.ca && !x.ca) msgs.push("Add the corrective action."); }
    if (need.block && s.vis) msgs.push(tr(I, "This value stops the record from being sent."));
    r.msg.textContent = msgs.join(" "); r.w.classList.toggle("wab-err", msgs.length > 0); r.w.classList.toggle("wab-blankv", !!(s.vis && blankStored(it, v)));
  });
  if (I.tabs) { var P = problems(I); Array.prototype.forEach.call(I.tabs.children, function (b) { var pg = I.def.pages[+b.getAttribute("data-page")]; var bad = (I.showAll || I.design) && pg && P.some(function (q) { return q.kind !== "range" && q.key.indexOf("/" + pg.id + "/") === 0; }); var dot = b.querySelector(".wab-dot"); if (bad && !dot) b.appendChild(h("i", { class: "wab-dot" })); if (!bad && dot) dot.remove(); }); }
}
function followUps(I, r, pk, need) {
  var box = r.fu; box.innerHTML = ""; var X = I.data._x = I.data._x || {}, x = function () { return X[pk] || {}; };
  function setX(k, v) { var o = Object.assign({}, X[pk] || {}); if (v === null || v === "" || v === undefined) delete o[k]; else o[k] = v; if (Object.keys(o).length) X[pk] = o; else delete X[pk]; changed(I); refresh(I); }
  var any = false;
  if (need.note) { any = true; var n = h("textarea", { class: "wab-in", rows: 2, placeholder: "What happened?" }); n.value = x().note || ""; n.addEventListener("input", function () { var o = Object.assign({}, X[pk] || {}); o.note = n.value; X[pk] = o; changed(I); }); n.addEventListener("change", function () { setX("note", n.value); });
    box.appendChild(h("label", { text: tr(I, "Note") + " (required)" })); box.appendChild(n); }
  if (need.photo) { any = true; var pc = { it: { base: "photo", props: { max: 3 } }, I: I, chain: [], test: I.test, get: function () { return x().photo || null; }, set: function (v) { setX("photo", v); }, touch: function () { }, ro: function () { return I.readOnly || I.design; }, onUpd: function () { }, t: function (s) { return tr(I, s); }, toast: function (m) { toast(I, m); } };
    box.appendChild(h("label", { text: "Photo (required)" })); box.appendChild(CTRL.photo(pc)); }
  if (need.ca) { any = true; var ca = h("textarea", { class: "wab-in", rows: 2, placeholder: "What was done to fix it?" }); ca.value = x().ca || ""; ca.addEventListener("input", function () { var o = Object.assign({}, X[pk] || {}); o.ca = ca.value; X[pk] = o; changed(I); }); ca.addEventListener("change", function () { setX("ca", ca.value); });
    box.appendChild(h("label", { text: tr(I, "Corrective action") + " (required)" })); box.appendChild(ca); }
  if (I.readOnly) Array.prototype.forEach.call(box.querySelectorAll("textarea"), function (t) { t.readOnly = true; });
  box.style.display = any ? "" : "none";
}
function selectId(I, id, scroll) {
  I.opts.selected = id;
  Array.prototype.forEach.call(I.root.querySelectorAll(".wab-sel"), function (e) { e.classList.remove("wab-sel"); });
  if (!id) return;
  var el = I.root.querySelector('[data-id="' + id + '"]');
  if (!el) { var pi = pageOf(I.def, id); if (pi >= 0 && pi !== I.page) { I.page = pi; renderForm(I); if (I.opts.onPage) I.opts.onPage(pi); el = I.root.querySelector('[data-id="' + id + '"]'); } }
  if (el) { el.classList.add("wab-sel"); selTools(I, el, id); if (scroll !== false && el.scrollIntoView) el.scrollIntoView({ block: "nearest", behavior: "smooth" }); }
}
/* builder only: small Duplicate and Remove buttons on the selected item in the design preview */
function selTools(I, el, id) {
  Array.prototype.forEach.call(I.root.querySelectorAll(".wab-seltools"), function (e) { e.remove(); });
  if (!I.design || !I.opts.onAction || !el.classList.contains("wab-f")) return;
  function b(act, txt, tip) { var x = h("button", { type: "button", class: "wab-stb wab-stb-" + act, title: tip, "aria-label": tip, text: txt }); x.addEventListener("click", function (e) { e.stopPropagation(); e.preventDefault(); I.opts.onAction(act, id); }); return x; }
  var tb = h("div", { class: "wab-seltools" }, [b("dup", "\u29C9 Duplicate", "Duplicate this item"), b("remove", "\u2715 Remove", "Remove this item (asks first)")]);
  if (el.offsetTop !== undefined && el.offsetParent && el.offsetTop < 18) tb.classList.add("wab-in");
  el.appendChild(tb);
}
function pageOf(def, id) { for (var i = 0; i < def.pages.length; i++) { if (def.pages[i].id === id) return i; var hit = false; (function f(L) { L.forEach(function (x) { if (x.id === id) hit = true; else if (x.items) f(x.items); }); })(kids(def.pages[i])); if (hit) return i; } return -1; }

/* ---------- review, send, done ---------- */
function showReview(I, ranSx) {
  if (!ranSx && !I.design) { var sx = sxHost(I); if (sx && sx.hooks.submit.length) { sxRun(I, sx.hooks.submit, [{ items: I.def.pages, data: I.data }], "before sending").then(function () { if (!I.dead) showReview(I, true); }); return; } }
  saveDraft(I, true); I.showAll = true; I.view = "review"; var P = problems(I);
  I.root.innerHTML = ""; I.root.appendChild(bar(I));
  var body = h("main", { class: "wab-body" }); I.root.appendChild(body);
  var stop = P.filter(function (p) { return p.kind !== "range"; }), warn = P.filter(function (p) { return p.kind === "range"; });
  body.appendChild(h("h2", { class: "wab-h", text: stop.length ? tr(I, "Fix these before sending") : tr(I, "Ready to send"), style: { "margin-bottom": "10px" } }));
  stop.concat(warn).forEach(function (p) { body.appendChild(h("button", { type: "button", class: "wab-prob", onclick: function () { goTo(I, p.key); } }, [h("i", { text: p.kind === "range" ? "\u26a0\ufe0f" : p.kind === "block" ? "\u26d4" : "\u2757" }), h("span", { text: p.msg }), h("b", { text: tr(I, "Go to") + " \u203a" })])); });
  var rows = summary(I); if (rows.length) { var sum = h("div", { class: "wab-card wab-sum", style: { "margin-top": "12px" } }); rows.forEach(function (r) { sum.appendChild(h("div", {}, [h("span", { text: r[0] }), h("b", { text: r[1] })])); }); body.appendChild(sum); }
  var f = h("footer", { class: "wab-foot" }); I.root.appendChild(f);
  f.appendChild(h("button", { type: "button", class: "wab-btn", text: tr(I, "Back"), onclick: function () { I.view = "form"; renderForm(I); } })); f.appendChild(h("span", { class: "wab-sp" }));
  f.appendChild(h("button", { type: "button", class: "wab-btn pri", text: tr(I, "Send"), disabled: stop.length > 0, onclick: function () { trySend(I); } }));
}
function goTo(I, key) {
  var pid = key.split("/")[1], i = I.def.pages.map(function (p) { return p.id; }).indexOf(pid); if (i < 0) i = 0;
  I.page = i; I.view = "form"; renderForm(I);
  var r = I.F[key]; if (r && r.w) { r.touched = true; refresh(I); if (r.w.scrollIntoView) r.w.scrollIntoView({ block: "center" }); var f = r.w.querySelector("input,textarea,select,button"); if (f) try { f.focus({ preventScroll: true }); } catch (e) { } r.w.classList.add("wab-pulse"); setTimeout(function () { r.w.classList.remove("wab-pulse"); }, 2100); }
}
function alertsOf(I) {
  var out = [];
  Object.keys(I.st).forEach(function (k) { var s = I.st[k], it = s.item; if (!s.vis || !s.tier) return; var t = s.tier, need = followNeeds(it, s.chain[s.chain.length - 1].data[it.name], t);
    if (t.look === "alert" || t.look === "flash" || need.alert) out.push({ field: s.path.concat(it.name).join("."), label: label(I, it) || it.name, tier: t.label, value: show(it, s.chain[s.chain.length - 1].data[it.name]), action: t.action || "none" }); });
  return out;
}
function trySend(I) {
  if (I.design) return;
  var P = problems(I).filter(function (p) { return p.kind !== "range"; }); if (P.length) { I.showAll = true; showReview(I); return; }
  var now = isoZ(new Date());
  visit(I.def, I.data, function (it, chain) { if (it.base === "created") chain[chain.length - 1].data[it.name] = now; });
  visit(I.def, I.data, function (it, chain) { if (it.defaultTo === "last" && it.name) { var v = chain[chain.length - 1].data[it.name]; try { if (!blankStored(it, v)) localStorage.setItem(lastKey(I, it), JSON.stringify(v)); } catch (e) { } } });
  var rec = I.rec; rec.data = clone(I.data); rec.updated = now; rec.sent = now; rec.title = recTitle(I, I.data); rec.alerts = alertsOf(I); rec.status = "queued"; rec.tries = 0; rec.next = 0; rec.user = I.user || rec.user;
  I.store.put(rec).then(function () { return sendOne(I, rec); }).then(function (ok) {
    hooks(I, rec, "submit"); if (rec.alerts.length) hooks(I, rec, "alert");
    showDone(I, ok ? (I.def.backend && I.def.backend.kind && I.def.backend.kind !== "device" ? tr(I, "Sent") : tr(I, "Saved")) : "Saved on this device. It will send when you're back online.");
  });
}
function adapter(I) { var k = I.test ? "practice" : (I.def.backend && I.def.backend.kind) || "device"; return AD[k] || AD.device; }
function sendOne(I, rec) {
  var a = adapter(I);
  if (!I.test && typeof navigator !== "undefined" && navigator.onLine === false && a !== AD.device) { rec.status = "queued"; rec.error = "Offline"; return I.store.put(rec).then(function () { return false; }); }
  return a.send(rec, I.def, I).then(function () { rec.status = "sent"; rec.error = ""; rec.sent = isoZ(new Date()); return I.store.put(rec).then(function () { log(I, "Sent " + rec.title + " to " + a.name + "."); return true; }); },
    function (e) { rec.tries = (rec.tries || 0) + 1; rec.status = rec.tries >= 3 ? "failed" : "queued"; rec.error = e && e.message || "Couldn't send"; rec.next = Date.now() + Math.min(3600e3, 15e3 * Math.pow(2, rec.tries)); log(I, "Send failed: " + rec.error); return I.store.put(rec).then(function () { return false; }); });
}
function flush(I, force) {
  if (I.dead || I.flushing) return Promise.resolve(); I.flushing = true;
  return I.store.all().then(function (all) {
    var L = (all || []).filter(function (r) { return r.app === I.def.id && (r.status === "queued" || (r.status === "failed" && force)) && (force || !r.next || r.next <= Date.now()); });
    return L.reduce(function (p, r) { return p.then(function () { return sendOne(I, r); }); }, Promise.resolve());
  }).then(function () { I.flushing = false; if (I.view === "home" && force) showHome(I); }, function () { I.flushing = false; });
}
function hooks(I, rec, on) {
  (I.def.hooks || []).filter(function (k) { return (k.on || "submit") === on && k.url; }).forEach(function (k) {
    var body = { event: on, app: I.def.id, record: rec.id, title: rec.title, user: rec.user, alerts: rec.alerts, data: k.full ? rec.data : undefined };
    if (I.test) { log(I, "Would call " + k.url + " on " + on + "."); if (I.opts.onHook) I.opts.onHook(k, body); return; }
    postJSON(k.url, body).catch(function (e) { log(I, "Hook failed: " + e.message); });
  });
}
function log(I, m) { if (I.opts.onLog) I.opts.onLog(m); }
function showDone(I, msg) {
  I.view = "done"; I.doneMsg = msg; I.root.innerHTML = ""; I.root.appendChild(bar(I));
  var body = h("main", { class: "wab-body" }, [h("div", { class: "wab-done" }, [h("div", { class: "wab-big", text: /device|online/.test(msg) ? "\ud83d\udce5" : "\u2705" }), h("h2", { class: "wab-h", text: msg }), h("p", { class: "wab-ins", text: I.rec && I.rec.title ? I.rec.title : "" }),
    h("div", { class: "wab-row", style: { "justify-content": "center", "margin-top": "18px", "flex-wrap": "wrap" } }, [h("button", { type: "button", class: "wab-btn pri", text: tr(I, "Start another"), onclick: function () { newRecord(I); } }),
      (I.def.settings || {}).home === false ? null : h("button", { type: "button", class: "wab-btn", text: tr(I, "Home"), onclick: function () { showHome(I); } })])])]);
  I.root.appendChild(body);
}

/* ---------- sample data for previews and tests ---------- */
var SAMPLE = { first: ["Alex", "Jordan", "Sam", "Maria", "Chen", "Priya", "Luis", "Dana"], last: ["Rivera", "Patel", "Nguyen", "Smith", "Okafor", "Kowalski", "Garcia", "Lee"], words: ["Line 2", "North cooler", "Dock B", "Batch 14", "Morning check", "All clear", "Looks good"] };
function pickOf(a) { return a[Math.floor(Math.random() * a.length)]; }
function tierValue(it, bad) {
  var T = it.tiers || [], ok = T.filter(function (t) { return t.look === "ok"; }), other = T.filter(function (t) { return t.look !== "ok"; });
  var t = bad && other.length ? pickOf(other) : ok.length ? pickOf(ok) : null;
  if (!t) return null; var lo = t.min === null || t.min === undefined || t.min === "" ? null : +t.min, hi = t.max === null || t.max === undefined || t.max === "" ? null : +t.max;
  return lo !== null && hi !== null ? lo + (hi - lo) * (.25 + Math.random() * .5) : lo !== null ? lo + 1 + Math.random() * 4 : hi !== null ? hi - 1 - Math.random() * 4 : 0;
}
function sampleVal(it, bad, I) {
  var p = it.props || {}, d = new Date(), O = it.options || [];
  function num(lo, hi, dec) { var x = lo + Math.random() * (hi - lo); return +x.toFixed(dec === undefined ? (p.decimals === undefined ? 0 : p.decimals) : dec); }
  var lo = p.min !== undefined && p.min !== "" ? +p.min : 0, hi = p.max !== undefined && p.max !== "" ? +p.max : 100;
  var ff = p.fillFrom ? String(p.fillFrom).split(".") : p.vinFrom ? ["vin", p.vinFrom] : null, smp = ff && LK[ff[0]] && LK[ff[0]].sample;
  if (smp && !bad && smp.v[ff[1]] !== undefined) return fillVal(it, smp.v[ff[1]]);
  switch (it.base) {
    case "text": return pickOf(SAMPLE.words); case "textarea": return "Everything checked and in order."; case "voice": return "Spoke with the lead about the delivery.";
    case "name": return { first: pickOf(SAMPLE.first), last: pickOf(SAMPLE.last) }; case "email": return "alex.rivera@example.com"; case "phone": return "(312) 555-0142"; case "url": return "https://example.com";
    case "address": return { street: "1200 W Fulton St", city: "Chicago", region: "IL", postal: "60607", country: "US" };
    case "code": return p.pattern ? String(p.pattern).replace(/#/g, function () { return Math.floor(Math.random() * 10); }).replace(/A/g, function () { return String.fromCharCode(65 + Math.floor(Math.random() * 26)); }).replace(/\*/g, "7") : "A-1042";
    case "initials": return "AR";
    case "number": case "integer": return num(lo, Math.min(hi, lo + 100), it.base === "integer" ? 0 : undefined);
    case "percent": return num(60, 99, 0); case "currency": return { amount: num(5, 250, 2), currency: p.currency || "USD" }; case "count": return Math.floor(Math.random() * 12) + 1;
    case "rating": return Math.max(1, (+p.max || 5) - Math.floor(Math.random() * 2)); case "slider": return Math.round((lo + (p.max === undefined ? 10 : hi)) / 2);
    case "measure": var tv = tierValue(it, bad); if (tv === null) { var glo = p.min !== undefined && p.min !== "" ? +p.min : it.measure === "temperature" ? 34 : 1, ghi = p.max !== undefined && p.max !== "" ? +p.max : it.measure === "temperature" ? 40 : 50; tv = glo + Math.random() * (ghi - glo); }
      return { value: +(+tv).toFixed(p.decimals === undefined ? 1 : p.decimals), unit: it.unit || "" };
    case "ccp": var L = p.low !== undefined && p.low !== "" ? +p.low : null, H = p.high !== undefined && p.high !== "" ? +p.high : null, v = L !== null && H !== null ? (L + H) / 2 : L !== null ? L + 3 : H !== null ? H - 3 : 50;
      if (bad) v = L !== null ? L - 4 : H + 4; return { value: +v.toFixed(p.decimals === undefined ? 1 : p.decimals), unit: it.unit || "", correctiveAction: bad ? "Re-cooked and re-checked." : undefined };
    case "date": d.setDate(d.getDate() - (p.allow === "future" ? -2 : 0)); while (dateBlocked(it, d, I) && d.getFullYear() > 2000) d.setDate(d.getDate() - 1); return isoDate(d);
    case "datetime": case "timestamp": return isoZ(d); case "time": return pad2(7 + Math.floor(Math.random() * 9)) + ":" + pickOf(["00", "15", "30", "45"]);
    case "daterange": var e = new Date(); e.setDate(e.getDate() + 4); return { start: isoDate(d), end: isoDate(e) };
    case "duration": return 60 * (5 + Math.floor(Math.random() * 40)); case "stopwatch": return { seconds: 95, laps: [] }; case "countdown": return null;
    case "list":
      if (!O.length) return null;
      if (it.mode === "grid") { var g = {}; (it.rows || []).forEach(function (r) { g[r] = (bad && Math.random() < .3 ? O[O.length - 1] : O[0]).value; }); return g; }
      if (it.mode === "rank") return O.map(function (o) { return o.value; }).sort(function () { return Math.random() - .5; });
      if (it.mode === "multi") return O.filter(function (o, i) { return i === 0 || Math.random() < .35; }).map(function (o) { return o.value; });
      var good = O.filter(function (o) { return !o.action || o.action === "none"; }); return (bad && good.length < O.length ? pickOf(O.filter(function (o) { return o.action && o.action !== "none"; })) : pickOf(good.length ? good : O)).value;
    case "asset": case "dept": case "person": return O.length ? pickOf(O).value : pickOf(SAMPLE.first) + " " + pickOf(SAMPLE.last);
    case "passfail": return bad && Math.random() < .5 ? { result: "fail", note: "Guard loose; tightened." } : { result: "pass" };
    case "checkitem": return { result: "done" }; case "ack": return { agreed: true, at: isoZ(d), user: "Alex Rivera" };
    case "barcode": return isVinItem(it) ? { text: VIN_SAMPLE.vin, format: "sample" } : { text: pickOf(["LOT-2026-1142", "0123456789012", "PO-55871"]), format: "sample" };
    case "gps": return { lat: 41.8781, lng: -87.6298, accuracy: 6, at: isoZ(d) }; case "mappin": return { lat: 41.8827, lng: -87.6233 };
    case "corrective": return bad ? { action: "Moved product to backup cooler.", owner: O[0] ? O[0].value : "", due: isoDate(d), status: "Open" } : null;
    case "curuser": return "Alex Rivera"; case "autoid": return isoDate(d).replace(/-/g, "") + "-0042";
  }
  return null;
}
function sample(def, opts) {
  opts = opts || {}; var data = {}, I = { def: def, ns: "sample", user: "Alex Rivera", lang: def.lang };
  (function fill(list, d) {
    list.forEach(function (it) {
      if (it.base === "page" || it.base === "section") { fill(kids(it), d); return; }
      if (!it.name || !hasData(it)) return;
      if (it.base === "group") { d[it.name] = {}; fill(kids(it), d[it.name]); return; }
      if (it.base === "repeat") { var n = +(opts.rows || ((it.props || {}).startRows > 1 ? it.props.startRows : 3)); d[it.name] = []; for (var i = 0; i < n; i++) { var r = {}; fill(kids(it), r); d[it.name].push(r); } return; }
      if (it.base === "formula" || it.base === "lookup" || it.base === "created" || it.base === "hidden") return;
      var v = sampleVal(it, opts.bad && Math.random() < .5, I); if (v !== null && v !== undefined) d[it.name] = v;
    });
  })(def.pages, data);
  return data;
}

/* ---------- boot for an exported app ---------- */
function boot(def, opts) {
  opts = opts || {}; var el = document.getElementById("app") || document.body;
  var inst = mount(el, def, Object.assign({ mode: "live" }, opts));
  document.title = def.name || "App";
  if ("serviceWorker" in navigator && location.protocol !== "file:" && opts.sw !== false) {
    navigator.serviceWorker.register("sw.js").then(function (reg) {
      reg.addEventListener("updatefound", function () { var nw = reg.installing; if (!nw) return; nw.addEventListener("statechange", function () { if (nw.state === "installed" && navigator.serviceWorker.controller) {
        var t = h("div", { class: "wab-toast" }, ["A new version is ready. ", h("button", { type: "button", class: "wab-btn", text: "Reload", onclick: function () { location.reload(); } })]); inst.I.root.appendChild(t); } }); });
    }).catch(function () { });
  }
  return inst;
}

var API = { version: VERSION, lookups: LK, scan: { load: zxLoad, vinCheck: vinCheck, vinClean: vinClean, isVin: isVinItem, formats: BC_ALL }, i18n: { words: UI_WORDS, builtIn: trBuiltIn, has: function (l) { return !!(T[l] || T[String(l).split("-")[0]]); }, langs: LANG_LIST, name: langName, rtl: langRtl }, mount: mount, boot: boot, sample: sample, Store: Store, adapters: AD, CTRL: CTRL,
  core: { fontOf: fontOf, FONTS: FONTS, recalc: recalc, problems: problems, show: show, fval: fval, tierFor: tierFor, tierWords: tierWords, ruleWords: ruleWords, ruleTrue: ruleTrue, OPS: OPS, visit: visit, sanitize: sanitize, iconNode: iconNode, iconSvg: iconSvg, iconText: iconText, fillTokens: fillTokens, blankStored: blankStored, scopeMap: scopeMap, hasData: hasData, kids: kids, holidayName: holidayName, dateBlocked: dateBlocked, patWords: patWords, uid: uid, clone: clone, isoDate: isoDate, isoZ: isoZ, h: h, esc: esc, computeFormula: computeFormula, resolve: resolve, fctx: fctx, LAYOUT: LAYOUT, CONTAINERS: CONTAINERS, NESTS: NESTS, SKIN_EL: SKIN_EL, skinParts: skinParts, skinCan: skinCan, skinCss: skinCss, SKIN_ARROWS: SKIN_ARROWS, DSP: DSP, QRX: QRX, xlFormat: xlFormat, CURRENCIES: CURRENCIES, MASKS: MASKS, MASK_PH: MASK_PH, moneyText: moneyText } };

return API;})();
