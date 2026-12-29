/* Script engine (made by mkjsrun.py from interp.js and js_run.js; do not edit). */
(function (root) {
  function Undef(m) { this.m = m; }
  var TOK = /\s*(?:(\d+\.\d+|\d+)|("(?:\\.|[^"\\])*")|(@\w+|#{1,2}\w+|\^\w+|\$#?\w+|[A-Za-z_]\w*)|(!==|===|==|!=|>=|<=|&&|\|\||[-+*\/&(),.\[\]<>=:]))/y;
  function tokenize(s) {
    var out = [], i = 0;
    while (i < s.length) {
      if (!s.slice(i).trim()) break;
      TOK.lastIndex = i; var m = TOK.exec(s);
      if (!m) throw new Error("bad token at: " + s.slice(i));
      i = TOK.lastIndex;
      if (m[1] !== undefined) out.push(["num", parseFloat(m[1])]);
      else if (m[2] !== undefined) out.push(["str", m[2].slice(1, -1).replace(/\\"/g, '"').replace(/\\\\/g, "\\")]);
      else if (m[3] !== undefined) { if (m[3].indexOf("##") === 0) m[3] = m[3].slice(1); var lw = m[3].toLowerCase(); out.push(lw === "not" ? ["op", "!"] : lw === "and" ? ["op", "&&"] : lw === "or" ? ["op", "||"] : ["id", m[3]]); }
      else out.push(["op", m[4] === "===" ? "==" : m[4] === ":" ? "," : m[4]]);
    }
    return out;
  }
  function jsnum(v) {
    if (typeof v === "boolean") return v ? 1 : 0;
    if (typeof v === "number") return v;
    if (typeof v === "string") { if (v.trim() === "") return 0; var n = Number(v); return n; }
    return NaN;
  }
  function tostr(v) {
    if (v === undefined || v === null) return "undefined";
    if (typeof v === "number") { if (Number.isInteger(v)) return String(v); return String(Math.round(v * 1e10) / 1e10); }
    if (v instanceof Date) return v.toISOString();
    return String(v);
  }
  function add(a, b) {
    var x = jsnum(a), y = jsnum(b);
    var blank = function (z) { return typeof z === "string" && z.trim() === ""; };
    if (!isNaN(x) && !isNaN(y) && !blank(a) && !blank(b) && !(a instanceof Date) && !(b instanceof Date)) return x + y;
    return tostr(a) + tostr(b);
  }
  function truthy(v) { if (typeof v === "string") return v !== ""; if (typeof v === "number") return v !== 0 && !isNaN(v); return !!v; }
  function looseeq(a, b) { if (a instanceof Date || b instanceof Date) return a === b; return a == b; }


  var MODE = 0, READY = {}, KEEP = [];
  var NO = { constructor: 1, __proto__: 1, prototype: 1, caller: 1, callee: 1, __defineGetter__: 1, __defineSetter__: 1, __lookupGetter__: 1, __lookupSetter__: 1 };
  function key(k) { if (typeof k === "number") return k; if (typeof k !== "string") k = String(k); if (Object.prototype.hasOwnProperty.call(NO, k)) throw new Error('"' + k + '" isn\'t available in scripts'); return k; }
  function statics(C, F) { Object.getOwnPropertyNames(C).forEach(function (n) { if (/^(prototype|name|length|arguments|caller|input|\$|last|left|right)/i.test(n)) return; var v = C[n]; F[n] = typeof v === "function" ? v.bind(C) : v; }); return Object.freeze(F); }
  /* the page's own Date, Array and so on, behind a frozen copy: a script can use them but can't change them for the page */
  function facade(C) { var F = function () { var a = Array.prototype.slice.call(arguments); return new.target ? Reflect.construct(C, a) : C.apply(undefined, a); }; F.prototype = C.prototype; return statics(C, F); }
  function pickOf(O, names) { var o = {}; names.forEach(function (n) { if (O[n]) o[n] = O[n].bind(O); }); return Object.freeze(o); }
  var SAFE = { Math: statics(Math, {}), JSON: pickOf(JSON, ["parse", "stringify"]), Object: pickOf(Object, ["keys", "values", "entries", "assign", "fromEntries", "freeze", "is"]),
    parseInt: parseInt, parseFloat: parseFloat, isNaN: isNaN, isFinite: isFinite, decodeURIComponent: decodeURIComponent, encodeURI: encodeURI, decodeURI: decodeURI };
  [["Date", Date], ["Number", Number], ["String", String], ["Boolean", Boolean], ["Array", Array], ["Map", Map], ["Set", Set], ["RegExp", RegExp], ["Error", Error], ["Promise", Promise]].forEach(function (x) { SAFE[x[0]] = facade(x[1]); });
  if (typeof Intl !== "undefined") { SAFE.Intl = {}; Object.getOwnPropertyNames(Intl).forEach(function (n) { if (/Format$|Rules$|^Collator$|^Segmenter$/.test(n)) SAFE.Intl[n] = facade(Intl[n]); }); Object.freeze(SAFE.Intl); }
  var ENV_NAMES = "form shared record user app str num add at must row cannotRun isDefined on console split replace arrayIndexOf arrayJoin indexOf substr pick formatNumber isNumber round random formatDate friendlyDate dateMs dateDifference distance formatText encodeURIComponent showMessage showConfirm showChoice wait httpRequest httpGet serverRequest startGps stopGps getPosition getAddress imageData sendEmail printForm openLink goTo $swap $K $t $arg $mf $mv $st $e $ea".split(" ").concat(Object.keys(SAFE)), API_MAP = {"split":"split","replace":"replace","arrayIndexOf":"arrayIndexOf","arrayJoin":"arrayJoin","indexOf":"indexOf","substr":"substr","pick":"test","formatNumber":"formatNumber","isNumber":"isNumber","round":"round","random":"random","formatDate":"dateToFormat","friendlyDate":"dateToFriendly","dateMs":"dateMilliseconds","dateDifference":"dateDifference","distance":"latLongDistance","formatText":"formatText","encodeURIComponent":"encodeURIComponent","showMessage":"msgShowBasic","showConfirm":"msgShowConfirm","showChoice":"msgShowThreeButton","wait":"wait","httpRequest":"ajaxSendRequest","httpGet":"ajaxGET","serverRequest":"ajaxSendRequestFromServer","startGps":"GPSStart","stopGps":"GPSStop","getPosition":"GPSPosition","getAddress":"GPSAddress","imageData":"imageAsBase64","sendEmail":"sendEmail","printForm":"printForm","openLink":"inappbrowser","goTo":"goToTarget"};
  function bagOf(get, mark) { /* form.Field: an empty text when there is no answer yet */
    mark = mark || ""; function key2(k) { return mark + key(k); }
    return new Proxy({}, { get: function (t, k) { if (typeof k !== "string") return undefined; var v = get()[key2(k)]; return v === undefined ? "" : v; }, set: function (t, k, v) { get()[key2(k)] = v; return true; }, deleteProperty: function (t, k) { delete get()[key2(k)]; return true; },
      has: function (t, k) { return mark + String(k) in get(); }, ownKeys: function () { return Object.keys(get()).filter(function (k) { return !mark || k.indexOf(mark) === 0; }).map(function (k) { return k.slice(mark.length); }); }, getOwnPropertyDescriptor: function (t, k) { var o = get(); k = mark + String(k); return Object.prototype.hasOwnProperty.call(o, k) ? { value: o[k], enumerable: true, configurable: true, writable: true } : undefined; }, getPrototypeOf: function () { return null; }, setPrototypeOf: function () { return false; }, defineProperty: function () { return false; } });
  }
  function envOf(it) {
    var n = 0, B = BUILTINS;
    function viaB(name) { return function () { var f = BUILTINS[name]; if (!f) throw new Error("unknown function " + name); var r = f.apply(null, arguments); if (r && typeof r.then === "function") return r.then(function (v) { it.t0 = Date.now(); return v; }); return r; }; }
    var E = {
      form: bagOf(function () { return it.G || (it.G = {}); }), shared: bagOf(function () { return it.H; }, "^"),
      record: new Proxy({}, { get: function (t, k) { return typeof k !== "string" ? undefined : api.HOOK.meta ? api.HOOK.meta(k) : ""; }, set: function () { throw new Error("record can only be read"); } }),
      user: Object.freeze({ get name() { return who(); }, get account() { return who(); } }), app: Object.freeze({ view: "filler" }),
      str: tostr, num: jsnum, add: add,
      at: function (o, i) { if (Array.isArray(o)) { i = Math.trunc(jsnum(i)); return i >= 0 && i < o.length ? o[i] : undefined; } if (o === undefined || o === null) throw new Error("there is nothing to look " + tostr(i) + " up in"); return o[key(i)]; },
      must: function (v, name) { if (v === undefined) throw new Error("undefined variable " + name); return v; },
      row: function (g, i) { var a = it.G[key(g)]; i = jsnum(i); if (!Array.isArray(a)) a = it.G[g] = []; if (!(i >= 0 && i < 2000)) throw new Error("bad row number for " + g); while (a.length <= i) a.push({}); return a[i]; },
      cannotRun: function (l) { throw new Error("cannot run line: " + l); },
      isDefined: function (f) { if (typeof f !== "function") return f !== undefined && f !== null; try { var v = f(); return v !== undefined && v !== null; } catch (e) { if (e instanceof TypeError || /^undefined variable |^there is nothing to look/.test(e.message)) return false; throw e; } },
      on: function () { throw new Error("on(...) stands outside every function"); }, console: Object.freeze({ log: say, info: say, warn: say, error: say }),
      $swap: function (n, a) { var f = api.SWAP[n]; return f ? f([].slice.call(a)) : undefined; }, $K: key, $arg: function (a, i) { i = jsnum(i) - 1; return i < a.length ? a[i] : ""; },
      $t: function () { if ((++n & 1023) === 0 && Date.now() - it.t0 > 2000) throw new Error("stopped: this script ran too long (a loop that never ends?)"); },
      $mf: function (x) { throw new Error("no function " + x); }, $mv: function (x) { throw new Error("undefined variable " + x); }, $st: function (x) { throw new Error(x); },
      $e: function (L) { return function () { var r, a = arguments; L.forEach(function (f) { r = f.apply(undefined, a); }); return r; }; },
      $ea: function (L) { return async function () { var r; for (var i = 0; i < L.length; i++) r = await L[i].apply(undefined, arguments); return r; }; }
    };
    function who() { return api.HOOK.user ? api.HOOK.user() : "Preview User"; }
    function say() { api.HOOK.log(Array.prototype.map.call(arguments, tostr).join(" ")); }
    Object.keys(API_MAP).forEach(function (k) { E[k] = viaB(API_MAP[k]); });
    Object.keys(SAFE).forEach(function (k) { E[k] = SAFE[k]; });
    return E;
  }
  /* code text -> a function that takes ENV. A page that forbids making code from text still allows a script element */
  function bodyOf(code) { return '"use strict";\nvar ' + ENV_NAMES.map(function (n) { return n + "=$R." + n; }).join(",") + ";\nreturn (function(){\n" + code + "\n})();"; }
  function build(code) {
    var body = bodyOf(code);
    try { return new Function("$R", body); }
    catch (e) {
      if (e instanceof SyntaxError || typeof document === "undefined") throw e;
      var id = "$tabscr" + Math.random().toString(36).slice(2), s = document.createElement("script"), f; s.textContent = "window[" + JSON.stringify(id) + "]=function($R){" + body.replace(/<\/(script)/gi, "<\\/$1") + "};";
      (document.head || document.documentElement).appendChild(s); s.remove(); f = window[id]; delete window[id]; if (!f) throw e; return f;
    }
  }
  /* what a script draws goes into the page as HTML. Code tucked into that HTML would run outside the limits above, so it comes out:
     event attributes, script and frame elements, and links that hold code. Plain HTML and SVG pass untouched. */
  var ODD = /[\s"'\/]on[a-z]+\s*=|<\s*\/?(?:script|iframe|frame|object|embed|link|meta|base|form)\b|\b(?:href|action|formaction|srcdoc|attributename)\s*=/i, TIDY = new Map();
  function tidyText(s) {
    if (s.indexOf("<") < 0 || !ODD.test(s)) return s; if (TIDY.has(s)) return TIDY.get(s); var r = s;
    if (typeof document === "undefined") r = s.replace(/<\s*\/?(?:script|iframe|frame|object|embed|link|meta|base|form)\b[^>]*>?/gi, "").replace(/([\s"'\/])on[a-z]+\s*=/gi, "$1data-off=").replace(/j\s*a\s*v\s*a\s*s\s*c\s*r\s*i\s*p\s*t\s*:/gi, "");
    else {
      var t = document.createElement("template"), hit = false; t.innerHTML = s;
      (function walk(root) { [].slice.call(root.querySelectorAll("*")).forEach(function (e) {
        if (/^(script|iframe|frame|object|embed|link|meta|base|form)$/i.test(e.localName)) { hit = true; if (/^form$/i.test(e.localName)) { while (e.firstChild) e.parentNode.insertBefore(e.firstChild, e); } e.remove(); return; }
        [].slice.call(e.attributes).forEach(function (a) { var n = a.name.toLowerCase(), v = a.value.replace(/[\u0000-\u0020]/g, "").toLowerCase(); if (/^on/.test(n) || n === "srcdoc" || (/(^|:)(href|src|action|formaction)$/.test(n) && /^(javascript|vbscript|data:text)/.test(v)) || (n === "attributename" && /(^on|href$)/.test(v))) { hit = true; e.removeAttribute(a.name); } });
        if (e.content && e.localName === "template") walk(e.content); }); })(t.content);
      if (hit) r = t.innerHTML;
    }
    if (TIDY.size > 200) TIDY.clear(); TIDY.set(s, r); return r;
  }
  function tidy(v, d) {
    if (typeof v === "string") return tidyText(v); if (!v || typeof v !== "object" || (d || 0) > 4 || v instanceof Date) return v;
    if (Array.isArray(v)) return v.map(function (x) { return tidy(x, (d || 0) + 1); });
    var o = {}; Object.keys(v).forEach(function (k) { /* a style stands inside quotes on the page */
      o[k] = typeof v[k] === "string" && /style$/i.test(k) && ODD.test(v[k]) ? v[k].replace(/["<>]/g, "") : tidy(v[k], (d || 0) + 1); }); return o;
  }
  /* an app's script: ready() gets it as code of the page itself, load() as text */
  function ready(id, names, make) { READY[id] = { src: "", names: names, make: make }; }
  function load(o) { if (!READY[o.id]) READY[o.id] = { src: "", names: o.names, code: o.code, make: null }; }
  function scriptOf(src) {
    src = String(src || ""); var m = /^\/\/js:(\w+)/.exec(src); if (m) { if (!READY[m[1]]) throw new Error("the app's script is missing"); return READY[m[1]]; }
    for (var i = 0; i < KEEP.length; i++) if (KEEP[i].src === src) { var z = KEEP.splice(i, 1)[0]; KEEP.unshift(z); return z; }
    if (typeof JSC === "undefined") { if (!src.replace(/^\s*'.*$/gm, "").trim()) return { src: src, names: [], code: "return {};", errors: [], notes: [], make: null }; throw new Error("this app has no script part"); } var c = JSC.compileInner(src), o = { src: src, code: c.code, names: c.names.concat(c.events), errors: c.errors, notes: c.notes, make: null }; KEEP.unshift(o); if (KEEP.length > 8) KEEP.pop(); return o;
  }
  function Interp(src, G, H) {
    this.G = G; this.H = H || {}; this.t0 = Date.now(); this.depth = 0; this.cache = CACHE; this.sc = scriptOf(src); this.tab = null; var F = this.funcs = {}; this.sc.names.forEach(function (n) { F[n] = { length: 1 }; });
  }
  var CACHE = {};
  var P = Interp.prototype;
  P.table = function () { if (!this.tab) { if (!this.sc.make) this.sc.make = build(this.sc.code); this.tab = this.sc.make(envOf(this)); } return this.tab; };
  P.run = function (name, args) {
    var f = this.table()[name]; if (!f) throw new Error("no function " + name);
    if (!this.depth) this.t0 = Date.now(); if (++this.depth > 200) { this.depth--; throw new Error("too many nested calls in " + name); }
    try { var v = f[0].apply(undefined, args); return v === undefined ? "" : this.depth === 1 ? tidy(v) : v; } catch (e) { throw sorry(e, name); } finally { this.depth--; }
  };
  function sorry(e, name) { if (e instanceof RangeError && /call stack|recursion/i.test(e.message)) return new Error("too many nested calls in " + name); return e; }
  P.parse = function (s) {
    if (this.cache[s]) return this.cache[s];
    this.t = tokenize(s); this.p = 0; var e = this.pOr();
    if (this.p !== this.t.length) throw new Error("trailing tokens in " + s);
    this.cache[s] = e; return e;
  };
  P.peek = function () { return this.t[this.p] || [null, null]; };
  P.isop = function (v) { var k = this.peek(); return k[0] === "op" && k[1] === v; };
  P.eat = function (v) { var tk = this.t[this.p]; if (v !== undefined && (!tk || tk[1] !== v)) throw new Error("expected " + v); this.p++; return tk; };
  P.bin = function (sub, ops) {
    var l = sub.call(this);
    while (this.peek()[0] === "op" && ops.indexOf(this.peek()[1]) >= 0) { var op = this.eat()[1]; l = ["bin", op, l, sub.call(this)]; }
    return l;
  };
  P.pOr = function () { return this.bin(this.pAnd, ["||"]); };
  P.pAnd = function () { return this.bin(this.pCmp, ["&&"]); };
  P.pCmp = function () { return this.bin(this.pCat, ["==", "!=", "!==", ">=", "<=", ">", "<"]); };
  P.pCat = function () { return this.bin(this.pAdd, ["&"]); };
  P.pAdd = function () { return this.bin(this.pMul, ["+", "-"]); };
  P.pMul = function () { return this.bin(this.pUn, ["*", "/"]); };
  P.pUn = function () { if (this.isop("!")) { this.eat(); return ["not", this.pCmp()]; } if (this.isop("-")) { this.eat(); return ["neg", this.pUn()]; } return this.pPost(); };
  P.pPost = function () {
    var e = this.pPrim();
    for (;;) {
      if (this.isop(".")) { this.eat(); e = ["mem", e, this.eat()[1]]; }
      else if (this.isop("[")) { this.eat(); var i = this.pOr(); this.eat("]"); e = ["idx", e, i]; }
      else return e;
    }
  };
  P.pPrim = function () {
    var tk = this.eat(), k = tk[0], v = tk[1];
    if (k === "num" || k === "str") return ["lit", v];
    if (k === "op" && v === "(") { var e = this.pOr(); this.eat(")"); return e; }
    if (k === "id") {
      if (this.isop("(")) {
        this.eat(); var args = [];
        if (!this.isop(")")) { args.push(this.pOr()); while (this.isop(",")) { this.eat(); args.push(this.pOr()); } }
        this.eat(")"); return ["call", v, args];
      }
      return ["var", v];
    }
    throw new Error("unexpected token " + v);
  };
  P.ev = function (e, L) {
    switch (e[0]) {
      case "lit": return e[1];
      case "var":
        var n = e[1];
        if (n[0] === "#") { var g = this.G[n.slice(1)]; return g === undefined ? "" : g; }
        if (n in L) return L[n];
        if (n[0] === "^") return n in this.H ? this.H[n] : "";
        if (n === "$renderapp") return "filler";
        if (n === "$userdisplayname" || n === "$accountdisplayname") return api.HOOK.user ? api.HOOK.user() : "Preview User";
        if (n.slice(0, 2) === "$#") return api.HOOK.meta ? api.HOOK.meta(n.slice(2)) : "";
        throw new Undef("undefined variable " + n);
      case "neg": return -jsnum(this.ev(e[1], L));
      case "not": return !truthy(this.ev(e[1], L));
      case "mem":
        var o = this.ev(e[1], L);
        if (o && typeof o === "object") return Object.prototype.hasOwnProperty.call(o, e[2]) ? o[e[2]] : undefined;
        throw new Undef(e[2]);
      case "idx":
        var o2 = this.ev(e[1], L), i = this.ev(e[2], L);
        if (Array.isArray(o2)) { i = Math.trunc(jsnum(i)); return i >= 0 && i < o2.length ? o2[i] : undefined; }
        if (o2 && typeof o2 === "object") return o2[i];
        throw new Undef("idx");
      case "bin":
        var op = e[1];
        if (op === "&&") return truthy(this.ev(e[2], L)) && truthy(this.ev(e[3], L));
        if (op === "||") return truthy(this.ev(e[2], L)) || truthy(this.ev(e[3], L));
        var a = this.ev(e[2], L), b = this.ev(e[3], L);
        switch (op) {
          case "&": return tostr(a) + tostr(b);
          case "+": return add(a, b);
          case "-": return jsnum(a) - jsnum(b);
          case "*": return jsnum(a) * jsnum(b);
          case "/": return jsnum(a) / jsnum(b);
          case "==": return looseeq(a, b);
          case "!=": return !looseeq(a, b);
          case "!==": return a !== b;
        }
        var x = a, y = b;
        if (!(typeof a === "string" && typeof b === "string")) { x = jsnum(a); y = jsnum(b); }
        return op === ">=" ? x >= y : op === "<=" ? x <= y : op === ">" ? x > y : x < y;
      case "call": return this.call(e[1], e[2], L);
    }
    throw new Error("bad node");
  };
  P.call = function (name, argx, L) {
    if (name === "isDefined") { try { var v = this.ev(argx[0], L); return v !== undefined && v !== null; } catch (er) { if (er instanceof Undef) return false; throw er; } }
    var self = this, a = argx.map(function (x) { return self.ev(x, L); });
    if (name[0] === "@") return this.run(name, a);
    if (name === "args") { var ix = jsnum(a[0]) - 1; return ix < L.__args.length ? L.__args[ix] : ""; }
    var f = BUILTINS[name];
    if (!f) throw new Error("unknown function " + name);
    return f.apply(null, a);
  };
  P.expr = function (s, L) { return this.ev(this.parse(s), L); };
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function dateToFormat(v, f) {
    if (v === undefined || v === null || String(v).trim() === "") return "";
    var d = v instanceof Date ? v : /^\d{4}-\d{2}-\d{2}$/.test(String(v)) ? new Date(String(v) + "T00:00:00") : new Date(v);
    if (isNaN(d)) throw new Error("bad date");
    var h12 = d.getHours() % 12 || 12, ap = d.getHours() < 12 ? "AM" : "PM";
    var MN = ["January","February","March","April","May","June","July","August","September","October","November","December"];
    var map = { yyyy: String(d.getFullYear()), yy: String(d.getFullYear()).slice(2), MMMM: MN[d.getMonth()], MMM: MN[d.getMonth()].slice(0, 3), Month: MN[d.getMonth()], Mon: MN[d.getMonth()].slice(0, 3),
      MM: pad(d.getMonth() + 1), M: String(d.getMonth() + 1), dd: pad(d.getDate()), d: String(d.getDate()),
      HH: pad(d.getHours()), H: String(d.getHours()), hh: pad(h12), h: String(h12), mm: pad(d.getMinutes()), m: String(d.getMinutes()),
      ss: pad(d.getSeconds()), s: String(d.getSeconds()), AM: ap, PM: ap, tt: ap, am: ap.toLowerCase(), pm: ap.toLowerCase(),
      Wd: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][d.getDay()], x: String(d.getDate()) };
    // Multi-letter tokens anywhere; single letters only when they stand alone (so words in the format aren't mangled)
    var out = f.replace(/Wd(?![a-z])|Month|Mon(?![a-z])|yyyy|yy|MMMM|MMM|MM|dd|HH|hh|mm|ss|AM|PM|tt|(?<![A-Za-z])(?:am|pm|M|d|H|h|m|s|x)(?![A-Za-z])/g, function (t) { return "\u0000" + t + "\u0000"; });
    return out.replace(/\u0000(\w+)\u0000/g, function (m0, t) { return map[t]; });
  }
  function formatNumber(v, pat) {
    v = jsnum(v); var dec = 0, opt = false;
    if (pat.indexOf(".") >= 0) { var fr = pat.split(".")[1]; dec = fr.length; opt = fr.indexOf("#") >= 0; }
    var s = Math.abs(v).toFixed(dec), parts = s.split(".");
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    s = parts.join(".");
    if (opt && s.indexOf(".") >= 0) s = s.replace(/0+$/, "").replace(/\.$/, "");
    return (v < 0 ? "-" : "") + s;
  }
  var BUILTINS = {
    split: function (s, d) { return (s === undefined || s === null ? "" : tostr(s)).split(d); },
    replace: function (s, a, b) { return tostr(s).split(tostr(a)).join(tostr(b)); },
    len: function (x) { return x.length; },
    arrayIndexOf: function (a, v) { for (var i = 0; i < a.length; i++) if (a[i] === v) return i; return -1; },
    arrayPush: function (a, v) { a.push(v); },
    obj: function () { var o = {}; for (var i = 0; i + 1 < arguments.length; i += 2) o[arguments[i]] = arguments[i + 1]; return o; },
    array: function () { return Array.prototype.slice.call(arguments); },
    JSONparse: function (s) { return JSON.parse(s); },
    JSONstringify: function (o) { return JSON.stringify(o); },
    isArray: function (v) { return Array.isArray(v); },
    arrayJoin: function (a, d) { return (Array.isArray(a) ? a : [a]).map(tostr).join(d === undefined ? "," : d); },
    test: function (c, a, b) { return truthy(c) ? a : b; },
    formatNumber: formatNumber,
    isNumber: function (v) { if (typeof v === "number") return true; if (typeof v === "string" && v.trim() !== "") return !isNaN(Number(v)); return false; },
    abs: function (v) { return Math.abs(jsnum(v)); },
    sqrt: function (v) { return Math.sqrt(jsnum(v)); }, pow: function (a, b) { return Math.pow(jsnum(a), jsnum(b)); }, exp: function (v) { return Math.exp(jsnum(v)); }, ln: function (v) { return Math.log(jsnum(v)); },
    max: function () { return Math.max.apply(null, Array.prototype.map.call(arguments, jsnum)); }, min: function () { return Math.min.apply(null, Array.prototype.map.call(arguments, jsnum)); },
    round: function (v, n) { var t = Math.pow(10, Math.min(10, Math.max(0, jsnum(n === undefined ? 0 : n) || 0))); return Math.floor(jsnum(v) * t + 0.5) / t; },
    random: function () { return String(Math.random()); },
    nowMilliseconds: function () { return Date.now(); },
    mod: function (a, b) { return jsnum(a) % jsnum(b); },
    cos: function (v) { return Math.cos(jsnum(v)); },
    sin: function (v) { return Math.sin(jsnum(v)); },
    dateToFormat: dateToFormat,
    dateToFriendly: function (v) { return "Today " + dateToFormat(v, "h:mm AM"); },
    indexOf: function (s, sub) { return tostr(s).indexOf(tostr(sub)); },
    substr: function (s, a, n) { return tostr(s).substr(jsnum(a), jsnum(n)); },
    now: function () { return new Date(); },
    /* what a handler does on the device: Test mode shows or logs it through TPL.HOOK */
    msgShowBasic: function (t, m) { api.HOOK.msg(tostr(t === undefined ? "" : t), tostr(m === undefined ? "" : m)); return ""; },
    inappbrowser: function (u) { api.HOOK.log("Would open " + tostr(u)); return ""; },
    wait: function () { return ""; },
    goToTarget: function (n) { api.HOOK.log("Would go to target " + tostr(n)); return ""; },
    encodeURIComponent: function (v) { return encodeURIComponent(tostr(v)); },
    toLowerCase: function (v) { return tostr(v).toLowerCase(); }, toUpperCase: function (v) { return tostr(v).toUpperCase(); },
    GPSStart: function () { return ""; }, GPSStop: function () { return ""; },
    GPSPosition: function () { var p = api.HOOK.gps(); return { latitude: p.latitude, longitude: p.longitude, accuracy: p.accuracy }; },
    dateMilliseconds: function (v) { if (v === undefined) return Date.now(); if (v instanceof Date) return v.getTime(); var s = tostr(v).trim(), m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s), d = m ? new Date(+m[1], +m[2] - 1, +m[3]) : new Date(s.replace(/^(\d{4}-\d{2}-\d{2}) (\d)/, "$1T$2")); if (isNaN(d)) throw new Error("not a date: " + s); return d.getTime(); },
    dateDifference: function (unit, a, b) {
      function dt(v) { if (v instanceof Date) return v; var s = tostr(v), m = /^(\d{1,2})\/(\d{1,2})\/(\d{2,4})/.exec(s); if (m) { var y = +m[3]; if (y < 100) y += y > (new Date().getFullYear() % 100) ? 1900 : 2000; return new Date(y, +m[1] - 1, +m[2]); } return /^\d{4}-\d{2}-\d{2}$/.test(s) ? new Date(s + "T00:00:00") : new Date(s); }
      var x = dt(a), y = b === undefined || b === "" ? new Date() : dt(b); if (isNaN(x) || isNaN(y)) return { years: "", months: "", days: "", hours: "", minutes: "", seconds: "" };
      var lo = x < y ? x : y, hi = x < y ? y : x, yrs = hi.getFullYear() - lo.getFullYear(); if (hi.getMonth() < lo.getMonth() || (hi.getMonth() === lo.getMonth() && hi.getDate() < lo.getDate())) yrs--;
      var mos = (hi.getFullYear() - lo.getFullYear()) * 12 + hi.getMonth() - lo.getMonth(); if (hi.getDate() < lo.getDate()) mos--;
      var ms = hi - lo; return { years: yrs, months: mos, days: Math.floor(ms / 864e5), hours: Math.floor(ms / 36e5), minutes: Math.floor(ms / 6e4), seconds: Math.floor(ms / 1e3) };
    },
    latLongDistance: function (a1, o1, a2, o2) { var r = Math.PI / 180, x = jsnum(a1) * r, y = jsnum(a2) * r, dx = y - x, dy = (jsnum(o2) - jsnum(o1)) * r, h = Math.sin(dx / 2) * Math.sin(dx / 2) + Math.cos(x) * Math.cos(y) * Math.sin(dy / 2) * Math.sin(dy / 2); return 6371000 * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h)); },
    msgShowConfirm: function (t, m) { api.HOOK.msg(tostr(t === undefined ? "" : t), tostr(m === undefined ? "" : m)); return "1"; },
    msgShowThreeButton: function (t, m) { api.HOOK.msg(tostr(t === undefined ? "" : t), tostr(m === undefined ? "" : m)); return "1"; },
    formatText: function (v, mask) { var d = tostr(v).replace(/\D/g, ""), k = 0, out = ""; mask = tostr(mask); if (!d) return tostr(v); for (var i = 0; i < mask.length; i++) { if (mask.charAt(i) === "_") { if (k >= d.length) break; out += d.charAt(k++); } else { if (k >= d.length && out) break; out += mask.charAt(i); } } return out + d.slice(k); }
  };
  /* calls that only work on the device; Test mode stops the handler there and says so */
  ["ajaxSendRequest", "ajaxSendRequestFromServer", "ajaxGET", "imageAsBase64", "GPSAddress", "sendEmail", "printForm"].forEach(function (n) { BUILTINS[n] = function () { throw new Error(n + "() only runs on the device, so Test mode stopped this handler there."); }; });
  var api = { ready: ready, load: load, SWAP: {}, scriptOf: scriptOf, build: build, bodyOf: bodyOf, tidy: tidyText, Interp: Interp, tostr: tostr, BUILTINS: BUILTINS, HOOK: { msg: function () { }, log: function () { }, gps: function () { return { latitude: 41.8868, longitude: -87.6575, accuracy: 6 }; } } };
  if (typeof module !== "undefined") module.exports = api; else root.TPL = api;
})(this);

/* Script engine (made by mkjsrun.py from interp.js and js_run.js; do not edit). */
(function (root) {
  function Undef(m) { this.m = m; }
  var TOK = /\s*(?:(\d+\.\d+|\d+)|("(?:\\.|[^"\\])*")|(@\w+|#{1,2}\w+|\^\w+|\$#?\w+|[A-Za-z_]\w*)|(!==|===|==|!=|>=|<=|&&|\|\||[-+*\/&(),.\[\]<>=:]))/y;
  function tokenize(s) {
    var out = [], i = 0;
    while (i < s.length) {
      if (!s.slice(i).trim()) break;
      TOK.lastIndex = i; var m = TOK.exec(s);
      if (!m) throw new Error("bad token at: " + s.slice(i));
      i = TOK.lastIndex;
      if (m[1] !== undefined) out.push(["num", parseFloat(m[1])]);
      else if (m[2] !== undefined) out.push(["str", m[2].slice(1, -1).replace(/\\"/g, '"').replace(/\\\\/g, "\\")]);
      else if (m[3] !== undefined) { if (m[3].indexOf("##") === 0) m[3] = m[3].slice(1); var lw = m[3].toLowerCase(); out.push(lw === "not" ? ["op", "!"] : lw === "and" ? ["op", "&&"] : lw === "or" ? ["op", "||"] : ["id", m[3]]); }
      else out.push(["op", m[4] === "===" ? "==" : m[4] === ":" ? "," : m[4]]);
    }
    return out;
  }
  function jsnum(v) {
    if (typeof v === "boolean") return v ? 1 : 0;
    if (typeof v === "number") return v;
    if (typeof v === "string") { if (v.trim() === "") return 0; var n = Number(v); return n; }
    return NaN;
  }
  function tostr(v) {
    if (v === undefined || v === null) return "undefined";
    if (typeof v === "number") { if (Number.isInteger(v)) return String(v); return String(Math.round(v * 1e10) / 1e10); }
    if (v instanceof Date) return v.toISOString();
    return String(v);
  }
  function add(a, b) {
    var x = jsnum(a), y = jsnum(b);
    var blank = function (z) { return typeof z === "string" && z.trim() === ""; };
    if (!isNaN(x) && !isNaN(y) && !blank(a) && !blank(b) && !(a instanceof Date) && !(b instanceof Date)) return x + y;
    return tostr(a) + tostr(b);
  }
  function truthy(v) { if (typeof v === "string") return v !== ""; if (typeof v === "number") return v !== 0 && !isNaN(v); return !!v; }
  function looseeq(a, b) { if (a instanceof Date || b instanceof Date) return a === b; return a == b; }


  var MODE = 1, READY = {}, KEEP = [];
  var NO = { constructor: 1, __proto__: 1, prototype: 1, caller: 1, callee: 1, __defineGetter__: 1, __defineSetter__: 1, __lookupGetter__: 1, __lookupSetter__: 1 };
  function key(k) { if (typeof k === "number") return k; if (typeof k !== "string") k = String(k); if (Object.prototype.hasOwnProperty.call(NO, k)) throw new Error('"' + k + '" isn\'t available in scripts'); return k; }
  function statics(C, F) { Object.getOwnPropertyNames(C).forEach(function (n) { if (/^(prototype|name|length|arguments|caller|input|\$|last|left|right)/i.test(n)) return; var v = C[n]; F[n] = typeof v === "function" ? v.bind(C) : v; }); return Object.freeze(F); }
  /* the page's own Date, Array and so on, behind a frozen copy: a script can use them but can't change them for the page */
  function facade(C) { var F = function () { var a = Array.prototype.slice.call(arguments); return new.target ? Reflect.construct(C, a) : C.apply(undefined, a); }; F.prototype = C.prototype; return statics(C, F); }
  function pickOf(O, names) { var o = {}; names.forEach(function (n) { if (O[n]) o[n] = O[n].bind(O); }); return Object.freeze(o); }
  var SAFE = { Math: statics(Math, {}), JSON: pickOf(JSON, ["parse", "stringify"]), Object: pickOf(Object, ["keys", "values", "entries", "assign", "fromEntries", "freeze", "is"]),
    parseInt: parseInt, parseFloat: parseFloat, isNaN: isNaN, isFinite: isFinite, decodeURIComponent: decodeURIComponent, encodeURI: encodeURI, decodeURI: decodeURI };
  [["Date", Date], ["Number", Number], ["String", String], ["Boolean", Boolean], ["Array", Array], ["Map", Map], ["Set", Set], ["RegExp", RegExp], ["Error", Error], ["Promise", Promise]].forEach(function (x) { SAFE[x[0]] = facade(x[1]); });
  if (typeof Intl !== "undefined") { SAFE.Intl = {}; Object.getOwnPropertyNames(Intl).forEach(function (n) { if (/Format$|Rules$|^Collator$|^Segmenter$/.test(n)) SAFE.Intl[n] = facade(Intl[n]); }); Object.freeze(SAFE.Intl); }
  var ENV_NAMES = "form shared record user app str num add at must row cannotRun isDefined on console split replace arrayIndexOf arrayJoin indexOf substr pick formatNumber isNumber round random formatDate friendlyDate dateMs dateDifference distance formatText encodeURIComponent showMessage showConfirm showChoice wait httpRequest httpGet serverRequest startGps stopGps getPosition getAddress imageData sendEmail printForm openLink goTo $swap $K $t $arg $mf $mv $st $e $ea".split(" ").concat(Object.keys(SAFE)), API_MAP = {"split":"split","replace":"replace","arrayIndexOf":"arrayIndexOf","arrayJoin":"arrayJoin","indexOf":"indexOf","substr":"substr","pick":"test","formatNumber":"formatNumber","isNumber":"isNumber","round":"round","random":"random","formatDate":"dateToFormat","friendlyDate":"dateToFriendly","dateMs":"dateMilliseconds","dateDifference":"dateDifference","distance":"latLongDistance","formatText":"formatText","encodeURIComponent":"encodeURIComponent","showMessage":"msgShowBasic","showConfirm":"msgShowConfirm","showChoice":"msgShowThreeButton","wait":"wait","httpRequest":"ajaxSendRequest","httpGet":"ajaxGET","serverRequest":"ajaxSendRequestFromServer","startGps":"GPSStart","stopGps":"GPSStop","getPosition":"GPSPosition","getAddress":"GPSAddress","imageData":"imageAsBase64","sendEmail":"sendEmail","printForm":"printForm","openLink":"inappbrowser","goTo":"goToTarget"};
  function bagOf(get, mark) { /* form.Field: an empty text when there is no answer yet */
    mark = mark || ""; function key2(k) { return mark + key(k); }
    return new Proxy({}, { get: function (t, k) { if (typeof k !== "string") return undefined; var v = get()[key2(k)]; return v === undefined ? "" : v; }, set: function (t, k, v) { get()[key2(k)] = v; return true; }, deleteProperty: function (t, k) { delete get()[key2(k)]; return true; },
      has: function (t, k) { return mark + String(k) in get(); }, ownKeys: function () { return Object.keys(get()).filter(function (k) { return !mark || k.indexOf(mark) === 0; }).map(function (k) { return k.slice(mark.length); }); }, getOwnPropertyDescriptor: function (t, k) { var o = get(); k = mark + String(k); return Object.prototype.hasOwnProperty.call(o, k) ? { value: o[k], enumerable: true, configurable: true, writable: true } : undefined; }, getPrototypeOf: function () { return null; }, setPrototypeOf: function () { return false; }, defineProperty: function () { return false; } });
  }
  function envOf(it) {
    var n = 0, B = BUILTINS;
    function viaB(name) { return function () { var f = BUILTINS[name]; if (!f) throw new Error("unknown function " + name); var r = f.apply(null, arguments); if (r && typeof r.then === "function") return r.then(function (v) { it.t0 = Date.now(); return v; }); return r; }; }
    var E = {
      form: bagOf(function () { return it.G || (it.G = {}); }), shared: bagOf(function () { return it.H; }, "^"),
      record: new Proxy({}, { get: function (t, k) { return typeof k !== "string" ? undefined : api.HOOK.meta ? api.HOOK.meta(k) : ""; }, set: function () { throw new Error("record can only be read"); } }),
      user: Object.freeze({ get name() { return who(); }, get account() { return who(); } }), app: Object.freeze({ view: "filler" }),
      str: tostr, num: jsnum, add: add,
      at: function (o, i) { if (Array.isArray(o)) { i = Math.trunc(jsnum(i)); return i >= 0 && i < o.length ? o[i] : undefined; } if (o === undefined || o === null) throw new Error("there is nothing to look " + tostr(i) + " up in"); return o[key(i)]; },
      must: function (v, name) { if (v === undefined) throw new Error("undefined variable " + name); return v; },
      row: function (g, i) { var a = it.G[key(g)]; i = jsnum(i); if (!Array.isArray(a)) a = it.G[g] = []; if (!(i >= 0 && i < 2000)) throw new Error("bad row number for " + g); while (a.length <= i) a.push({}); return a[i]; },
      cannotRun: function (l) { throw new Error("cannot run line: " + l); },
      isDefined: function (f) { if (typeof f !== "function") return f !== undefined && f !== null; try { var v = f(); return v !== undefined && v !== null; } catch (e) { if (e instanceof TypeError || /^undefined variable |^there is nothing to look/.test(e.message)) return false; throw e; } },
      on: function () { throw new Error("on(...) stands outside every function"); }, console: Object.freeze({ log: say, info: say, warn: say, error: say }),
      $swap: function (n, a) { var f = api.SWAP[n]; return f ? f([].slice.call(a)) : undefined; }, $K: key, $arg: function (a, i) { i = jsnum(i) - 1; return i < a.length ? a[i] : ""; },
      $t: function () { if ((++n & 1023) === 0 && Date.now() - it.t0 > 2000) throw new Error("stopped: this script ran too long (a loop that never ends?)"); },
      $mf: function (x) { throw new Error("no function " + x); }, $mv: function (x) { throw new Error("undefined variable " + x); }, $st: function (x) { throw new Error(x); },
      $e: function (L) { return function () { var r, a = arguments; L.forEach(function (f) { r = f.apply(undefined, a); }); return r; }; },
      $ea: function (L) { return async function () { var r; for (var i = 0; i < L.length; i++) r = await L[i].apply(undefined, arguments); return r; }; }
    };
    function who() { return api.HOOK.user ? api.HOOK.user() : "Preview User"; }
    function say() { api.HOOK.log(Array.prototype.map.call(arguments, tostr).join(" ")); }
    Object.keys(API_MAP).forEach(function (k) { E[k] = viaB(API_MAP[k]); });
    Object.keys(SAFE).forEach(function (k) { E[k] = SAFE[k]; });
    return E;
  }
  /* code text -> a function that takes ENV. A page that forbids making code from text still allows a script element */
  function bodyOf(code) { return '"use strict";\nvar ' + ENV_NAMES.map(function (n) { return n + "=$R." + n; }).join(",") + ";\nreturn (function(){\n" + code + "\n})();"; }
  function build(code) {
    var body = bodyOf(code);
    try { return new Function("$R", body); }
    catch (e) {
      if (e instanceof SyntaxError || typeof document === "undefined") throw e;
      var id = "$tabscr" + Math.random().toString(36).slice(2), s = document.createElement("script"), f; s.textContent = "window[" + JSON.stringify(id) + "]=function($R){" + body.replace(/<\/(script)/gi, "<\\/$1") + "};";
      (document.head || document.documentElement).appendChild(s); s.remove(); f = window[id]; delete window[id]; if (!f) throw e; return f;
    }
  }
  /* what a script draws goes into the page as HTML. Code tucked into that HTML would run outside the limits above, so it comes out:
     event attributes, script and frame elements, and links that hold code. Plain HTML and SVG pass untouched. */
  var ODD = /[\s"'\/]on[a-z]+\s*=|<\s*\/?(?:script|iframe|frame|object|embed|link|meta|base|form)\b|\b(?:href|action|formaction|srcdoc|attributename)\s*=/i, TIDY = new Map();
  function tidyText(s) {
    if (s.indexOf("<") < 0 || !ODD.test(s)) return s; if (TIDY.has(s)) return TIDY.get(s); var r = s;
    if (typeof document === "undefined") r = s.replace(/<\s*\/?(?:script|iframe|frame|object|embed|link|meta|base|form)\b[^>]*>?/gi, "").replace(/([\s"'\/])on[a-z]+\s*=/gi, "$1data-off=").replace(/j\s*a\s*v\s*a\s*s\s*c\s*r\s*i\s*p\s*t\s*:/gi, "");
    else {
      var t = document.createElement("template"), hit = false; t.innerHTML = s;
      (function walk(root) { [].slice.call(root.querySelectorAll("*")).forEach(function (e) {
        if (/^(script|iframe|frame|object|embed|link|meta|base|form)$/i.test(e.localName)) { hit = true; if (/^form$/i.test(e.localName)) { while (e.firstChild) e.parentNode.insertBefore(e.firstChild, e); } e.remove(); return; }
        [].slice.call(e.attributes).forEach(function (a) { var n = a.name.toLowerCase(), v = a.value.replace(/[\u0000-\u0020]/g, "").toLowerCase(); if (/^on/.test(n) || n === "srcdoc" || (/(^|:)(href|src|action|formaction)$/.test(n) && /^(javascript|vbscript|data:text)/.test(v)) || (n === "attributename" && /(^on|href$)/.test(v))) { hit = true; e.removeAttribute(a.name); } });
        if (e.content && e.localName === "template") walk(e.content); }); })(t.content);
      if (hit) r = t.innerHTML;
    }
    if (TIDY.size > 200) TIDY.clear(); TIDY.set(s, r); return r;
  }
  function tidy(v, d) {
    if (typeof v === "string") return tidyText(v); if (!v || typeof v !== "object" || (d || 0) > 4 || v instanceof Date) return v;
    if (Array.isArray(v)) return v.map(function (x) { return tidy(x, (d || 0) + 1); });
    var o = {}; Object.keys(v).forEach(function (k) { /* a style stands inside quotes on the page */
      o[k] = typeof v[k] === "string" && /style$/i.test(k) && ODD.test(v[k]) ? v[k].replace(/["<>]/g, "") : tidy(v[k], (d || 0) + 1); }); return o;
  }
  /* an app's script: ready() gets it as code of the page itself, load() as text */
  function ready(id, names, make) { READY[id] = { src: "", names: names, make: make }; }
  function load(o) { if (!READY[o.id]) READY[o.id] = { src: "", names: o.names, code: o.code, make: null }; }
  function scriptOf(src) {
    src = String(src || ""); var m = /^\/\/js:(\w+)/.exec(src); if (m) { if (!READY[m[1]]) throw new Error("the app's script is missing"); return READY[m[1]]; }
    for (var i = 0; i < KEEP.length; i++) if (KEEP[i].src === src) { var z = KEEP.splice(i, 1)[0]; KEEP.unshift(z); return z; }
    if (typeof JSC === "undefined") { if (!src.replace(/^\s*'.*$/gm, "").trim()) return { src: src, names: [], code: "return {};", errors: [], notes: [], make: null }; throw new Error("this app has no script part"); } var c = JSC.compileInner(src), o = { src: src, code: c.code, names: c.names.concat(c.events), errors: c.errors, notes: c.notes, make: null }; KEEP.unshift(o); if (KEEP.length > 8) KEEP.pop(); return o;
  }
  function Interp(src, G, H) {
    this.G = G; this.H = H || {}; this.t0 = Date.now(); this.depth = 0; this.cache = CACHE; this.sc = scriptOf(src); this.tab = null; var F = this.funcs = {}; this.sc.names.forEach(function (n) { F[n] = { length: 1 }; });
  }
  var CACHE = {};
  var P = Interp.prototype;
  P.table = function () { if (!this.tab) { if (!this.sc.make) this.sc.make = build(this.sc.code); this.tab = this.sc.make(envOf(this)); } return this.tab; };
  P.run = async function (name, args) {
    var f = this.table()[name]; if (!f) throw new Error("no function " + name);
    if (!this.depth) this.t0 = Date.now(); if (++this.depth > 200) { this.depth--; throw new Error("too many nested calls in " + name); }
    try { var v = await f[1].apply(undefined, args); return v === undefined ? "" : v; } catch (e) { throw sorry(e, name); } finally { this.depth--; }
  };
  function sorry(e, name) { if (e instanceof RangeError && /call stack|recursion/i.test(e.message)) return new Error("too many nested calls in " + name); return e; }
  P.parse = function (s) {
    if (this.cache[s]) return this.cache[s];
    this.t = tokenize(s); this.p = 0; var e = this.pOr();
    if (this.p !== this.t.length) throw new Error("trailing tokens in " + s);
    this.cache[s] = e; return e;
  };
  P.peek = function () { return this.t[this.p] || [null, null]; };
  P.isop = function (v) { var k = this.peek(); return k[0] === "op" && k[1] === v; };
  P.eat = function (v) { var tk = this.t[this.p]; if (v !== undefined && (!tk || tk[1] !== v)) throw new Error("expected " + v); this.p++; return tk; };
  P.bin = function (sub, ops) {
    var l = sub.call(this);
    while (this.peek()[0] === "op" && ops.indexOf(this.peek()[1]) >= 0) { var op = this.eat()[1]; l = ["bin", op, l, sub.call(this)]; }
    return l;
  };
  P.pOr = function () { return this.bin(this.pAnd, ["||"]); };
  P.pAnd = function () { return this.bin(this.pCmp, ["&&"]); };
  P.pCmp = function () { return this.bin(this.pCat, ["==", "!=", "!==", ">=", "<=", ">", "<"]); };
  P.pCat = function () { return this.bin(this.pAdd, ["&"]); };
  P.pAdd = function () { return this.bin(this.pMul, ["+", "-"]); };
  P.pMul = function () { return this.bin(this.pUn, ["*", "/"]); };
  P.pUn = function () { if (this.isop("!")) { this.eat(); return ["not", this.pCmp()]; } if (this.isop("-")) { this.eat(); return ["neg", this.pUn()]; } return this.pPost(); };
  P.pPost = function () {
    var e = this.pPrim();
    for (;;) {
      if (this.isop(".")) { this.eat(); e = ["mem", e, this.eat()[1]]; }
      else if (this.isop("[")) { this.eat(); var i = this.pOr(); this.eat("]"); e = ["idx", e, i]; }
      else return e;
    }
  };
  P.pPrim = function () {
    var tk = this.eat(), k = tk[0], v = tk[1];
    if (k === "num" || k === "str") return ["lit", v];
    if (k === "op" && v === "(") { var e = this.pOr(); this.eat(")"); return e; }
    if (k === "id") {
      if (this.isop("(")) {
        this.eat(); var args = [];
        if (!this.isop(")")) { args.push(this.pOr()); while (this.isop(",")) { this.eat(); args.push(this.pOr()); } }
        this.eat(")"); return ["call", v, args];
      }
      return ["var", v];
    }
    throw new Error("unexpected token " + v);
  };
  P.ev = async function (e, L) {
    switch (e[0]) {
      case "lit": return e[1];
      case "var":
        var n = e[1];
        if (n[0] === "#") { var g = this.G[n.slice(1)]; return g === undefined ? "" : g; }
        if (n in L) return L[n];
        if (n[0] === "^") return n in this.H ? this.H[n] : "";
        if (n === "$renderapp") return "filler";
        if (n === "$userdisplayname" || n === "$accountdisplayname") return api.HOOK.user ? api.HOOK.user() : "Preview User";
        if (n.slice(0, 2) === "$#") return api.HOOK.meta ? api.HOOK.meta(n.slice(2)) : "";
        throw new Undef("undefined variable " + n);
      case "neg": return -jsnum((await this.ev(e[1], L)));
      case "not": return !truthy((await this.ev(e[1], L)));
      case "mem":
        var o = (await this.ev(e[1], L));
        if (o && typeof o === "object") return Object.prototype.hasOwnProperty.call(o, e[2]) ? o[e[2]] : undefined;
        throw new Undef(e[2]);
      case "idx":
        var o2 = (await this.ev(e[1], L)), i = (await this.ev(e[2], L));
        if (Array.isArray(o2)) { i = Math.trunc(jsnum(i)); return i >= 0 && i < o2.length ? o2[i] : undefined; }
        if (o2 && typeof o2 === "object") return o2[i];
        throw new Undef("idx");
      case "bin":
        var op = e[1];
        if (op === "&&") return truthy((await this.ev(e[2], L))) && truthy((await this.ev(e[3], L)));
        if (op === "||") return truthy((await this.ev(e[2], L))) || truthy((await this.ev(e[3], L)));
        var a = (await this.ev(e[2], L)), b = (await this.ev(e[3], L));
        switch (op) {
          case "&": return tostr(a) + tostr(b);
          case "+": return add(a, b);
          case "-": return jsnum(a) - jsnum(b);
          case "*": return jsnum(a) * jsnum(b);
          case "/": return jsnum(a) / jsnum(b);
          case "==": return looseeq(a, b);
          case "!=": return !looseeq(a, b);
          case "!==": return a !== b;
        }
        var x = a, y = b;
        if (!(typeof a === "string" && typeof b === "string")) { x = jsnum(a); y = jsnum(b); }
        return op === ">=" ? x >= y : op === "<=" ? x <= y : op === ">" ? x > y : x < y;
      case "call": return (await this.call(e[1], e[2], L));
    }
    throw new Error("bad node");
  };
  P.call = async function (name, argx, L) {
    if (name === "isDefined") { try { var v = (await this.ev(argx[0], L)); return v !== undefined && v !== null; } catch (er) { if (er instanceof Undef) return false; throw er; } }
    var self = this, a = []; for (var ai = 0; ai < argx.length; ai++) a.push((await self.ev(argx[ai], L)));
    if (name[0] === "@") return (await this.run(name, a));
    if (name === "args") { var ix = jsnum(a[0]) - 1; return ix < L.__args.length ? L.__args[ix] : ""; }
    var f = BUILTINS[name];
    if (!f) throw new Error("unknown function " + name);
    var rv = f.apply(null, a); if (rv && typeof rv.then === "function") { rv = await rv; this.t0 = Date.now(); } return rv;
  };
  P.expr = async function (s, L) { return (await this.ev(this.parse(s), L)); };
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function dateToFormat(v, f) {
    if (v === undefined || v === null || String(v).trim() === "") return "";
    var d = v instanceof Date ? v : /^\d{4}-\d{2}-\d{2}$/.test(String(v)) ? new Date(String(v) + "T00:00:00") : new Date(v);
    if (isNaN(d)) throw new Error("bad date");
    var h12 = d.getHours() % 12 || 12, ap = d.getHours() < 12 ? "AM" : "PM";
    var MN = ["January","February","March","April","May","June","July","August","September","October","November","December"];
    var map = { yyyy: String(d.getFullYear()), yy: String(d.getFullYear()).slice(2), MMMM: MN[d.getMonth()], MMM: MN[d.getMonth()].slice(0, 3), Month: MN[d.getMonth()], Mon: MN[d.getMonth()].slice(0, 3),
      MM: pad(d.getMonth() + 1), M: String(d.getMonth() + 1), dd: pad(d.getDate()), d: String(d.getDate()),
      HH: pad(d.getHours()), H: String(d.getHours()), hh: pad(h12), h: String(h12), mm: pad(d.getMinutes()), m: String(d.getMinutes()),
      ss: pad(d.getSeconds()), s: String(d.getSeconds()), AM: ap, PM: ap, tt: ap, am: ap.toLowerCase(), pm: ap.toLowerCase(),
      Wd: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][d.getDay()], x: String(d.getDate()) };
    // Multi-letter tokens anywhere; single letters only when they stand alone (so words in the format aren't mangled)
    var out = f.replace(/Wd(?![a-z])|Month|Mon(?![a-z])|yyyy|yy|MMMM|MMM|MM|dd|HH|hh|mm|ss|AM|PM|tt|(?<![A-Za-z])(?:am|pm|M|d|H|h|m|s|x)(?![A-Za-z])/g, function (t) { return "\u0000" + t + "\u0000"; });
    return out.replace(/\u0000(\w+)\u0000/g, function (m0, t) { return map[t]; });
  }
  function formatNumber(v, pat) {
    v = jsnum(v); var dec = 0, opt = false;
    if (pat.indexOf(".") >= 0) { var fr = pat.split(".")[1]; dec = fr.length; opt = fr.indexOf("#") >= 0; }
    var s = Math.abs(v).toFixed(dec), parts = s.split(".");
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    s = parts.join(".");
    if (opt && s.indexOf(".") >= 0) s = s.replace(/0+$/, "").replace(/\.$/, "");
    return (v < 0 ? "-" : "") + s;
  }
  var BUILTINS = {
    split: function (s, d) { return (s === undefined || s === null ? "" : tostr(s)).split(d); },
    replace: function (s, a, b) { return tostr(s).split(tostr(a)).join(tostr(b)); },
    len: function (x) { return x.length; },
    arrayIndexOf: function (a, v) { for (var i = 0; i < a.length; i++) if (a[i] === v) return i; return -1; },
    arrayPush: function (a, v) { a.push(v); },
    obj: function () { var o = {}; for (var i = 0; i + 1 < arguments.length; i += 2) o[arguments[i]] = arguments[i + 1]; return o; },
    array: function () { return Array.prototype.slice.call(arguments); },
    JSONparse: function (s) { return JSON.parse(s); },
    JSONstringify: function (o) { return JSON.stringify(o); },
    isArray: function (v) { return Array.isArray(v); },
    arrayJoin: function (a, d) { return (Array.isArray(a) ? a : [a]).map(tostr).join(d === undefined ? "," : d); },
    test: function (c, a, b) { return truthy(c) ? a : b; },
    formatNumber: formatNumber,
    isNumber: function (v) { if (typeof v === "number") return true; if (typeof v === "string" && v.trim() !== "") return !isNaN(Number(v)); return false; },
    abs: function (v) { return Math.abs(jsnum(v)); },
    sqrt: function (v) { return Math.sqrt(jsnum(v)); }, pow: function (a, b) { return Math.pow(jsnum(a), jsnum(b)); }, exp: function (v) { return Math.exp(jsnum(v)); }, ln: function (v) { return Math.log(jsnum(v)); },
    max: function () { return Math.max.apply(null, Array.prototype.map.call(arguments, jsnum)); }, min: function () { return Math.min.apply(null, Array.prototype.map.call(arguments, jsnum)); },
    round: function (v, n) { var t = Math.pow(10, Math.min(10, Math.max(0, jsnum(n === undefined ? 0 : n) || 0))); return Math.floor(jsnum(v) * t + 0.5) / t; },
    random: function () { return String(Math.random()); },
    nowMilliseconds: function () { return Date.now(); },
    mod: function (a, b) { return jsnum(a) % jsnum(b); },
    cos: function (v) { return Math.cos(jsnum(v)); },
    sin: function (v) { return Math.sin(jsnum(v)); },
    dateToFormat: dateToFormat,
    dateToFriendly: function (v) { return "Today " + dateToFormat(v, "h:mm AM"); },
    indexOf: function (s, sub) { return tostr(s).indexOf(tostr(sub)); },
    substr: function (s, a, n) { return tostr(s).substr(jsnum(a), jsnum(n)); },
    now: function () { return new Date(); },
    /* what a handler does on the device: Test mode shows or logs it through TPL.HOOK */
    msgShowBasic: function (t, m) { api.HOOK.msg(tostr(t === undefined ? "" : t), tostr(m === undefined ? "" : m)); return ""; },
    inappbrowser: function (u) { api.HOOK.log("Would open " + tostr(u)); return ""; },
    wait: function () { return ""; },
    goToTarget: function (n) { api.HOOK.log("Would go to target " + tostr(n)); return ""; },
    encodeURIComponent: function (v) { return encodeURIComponent(tostr(v)); },
    toLowerCase: function (v) { return tostr(v).toLowerCase(); }, toUpperCase: function (v) { return tostr(v).toUpperCase(); },
    GPSStart: function () { return ""; }, GPSStop: function () { return ""; },
    GPSPosition: function () { var p = api.HOOK.gps(); return { latitude: p.latitude, longitude: p.longitude, accuracy: p.accuracy }; },
    dateMilliseconds: function (v) { if (v === undefined) return Date.now(); if (v instanceof Date) return v.getTime(); var s = tostr(v).trim(), m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s), d = m ? new Date(+m[1], +m[2] - 1, +m[3]) : new Date(s.replace(/^(\d{4}-\d{2}-\d{2}) (\d)/, "$1T$2")); if (isNaN(d)) throw new Error("not a date: " + s); return d.getTime(); },
    dateDifference: function (unit, a, b) {
      function dt(v) { if (v instanceof Date) return v; var s = tostr(v), m = /^(\d{1,2})\/(\d{1,2})\/(\d{2,4})/.exec(s); if (m) { var y = +m[3]; if (y < 100) y += y > (new Date().getFullYear() % 100) ? 1900 : 2000; return new Date(y, +m[1] - 1, +m[2]); } return /^\d{4}-\d{2}-\d{2}$/.test(s) ? new Date(s + "T00:00:00") : new Date(s); }
      var x = dt(a), y = b === undefined || b === "" ? new Date() : dt(b); if (isNaN(x) || isNaN(y)) return { years: "", months: "", days: "", hours: "", minutes: "", seconds: "" };
      var lo = x < y ? x : y, hi = x < y ? y : x, yrs = hi.getFullYear() - lo.getFullYear(); if (hi.getMonth() < lo.getMonth() || (hi.getMonth() === lo.getMonth() && hi.getDate() < lo.getDate())) yrs--;
      var mos = (hi.getFullYear() - lo.getFullYear()) * 12 + hi.getMonth() - lo.getMonth(); if (hi.getDate() < lo.getDate()) mos--;
      var ms = hi - lo; return { years: yrs, months: mos, days: Math.floor(ms / 864e5), hours: Math.floor(ms / 36e5), minutes: Math.floor(ms / 6e4), seconds: Math.floor(ms / 1e3) };
    },
    latLongDistance: function (a1, o1, a2, o2) { var r = Math.PI / 180, x = jsnum(a1) * r, y = jsnum(a2) * r, dx = y - x, dy = (jsnum(o2) - jsnum(o1)) * r, h = Math.sin(dx / 2) * Math.sin(dx / 2) + Math.cos(x) * Math.cos(y) * Math.sin(dy / 2) * Math.sin(dy / 2); return 6371000 * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h)); },
    msgShowConfirm: function (t, m) { api.HOOK.msg(tostr(t === undefined ? "" : t), tostr(m === undefined ? "" : m)); return "1"; },
    msgShowThreeButton: function (t, m) { api.HOOK.msg(tostr(t === undefined ? "" : t), tostr(m === undefined ? "" : m)); return "1"; },
    formatText: function (v, mask) { var d = tostr(v).replace(/\D/g, ""), k = 0, out = ""; mask = tostr(mask); if (!d) return tostr(v); for (var i = 0; i < mask.length; i++) { if (mask.charAt(i) === "_") { if (k >= d.length) break; out += d.charAt(k++); } else { if (k >= d.length && out) break; out += mask.charAt(i); } } return out + d.slice(k); }
  };
  /* calls that only work on the device; Test mode stops the handler there and says so */
  ["ajaxSendRequest", "ajaxSendRequestFromServer", "ajaxGET", "imageAsBase64", "GPSAddress", "sendEmail", "printForm"].forEach(function (n) { BUILTINS[n] = function () { throw new Error(n + "() only runs on the device, so Test mode stopped this handler there."); }; });
  var api = { ready: ready, load: load, SWAP: {}, scriptOf: scriptOf, build: build, bodyOf: bodyOf, tidy: tidyText, Interp: Interp, tostr: tostr, BUILTINS: BUILTINS, HOOK: { msg: function () { }, log: function () { }, gps: function () { return { latitude: 41.8868, longitude: -87.6575, accuracy: 6 }; } } };
  if (typeof module !== "undefined") module.exports = api; else root.TPLA = api;
})(this);


var TABZONE = (function () {
  "use strict";
  var TAG = "Zone diagram", ASK = /[Ff]ind the numbers?, then pick (it|them) below/, NS = "http://www.w3.org/2000/svg";
  var DOT = /<circle\b[^>]*>(?:\s*<\/circle>)?\s*<text\b[^>]*>\s*(\d{1,2})\s*<\/text>/g;
  var EN = { one: "tap the spot", many: "tap every spot that fits", picked: "Picked", none: "Nothing picked yet", hint: "or use the list" };
  /* the same answer in a second place, so no part of a drawing is dead: [x, y, number, 1 = shown with its number].
     By size of the drawing and count of spots: car, truck, body, face */
  var ALSO = {
    "200x300x15": [[37, 80, 15], [163, 80, 15], [37, 220, 15], [163, 220, 15], [100, 207, 14]],
    "200x300x14": [[37, 80, 14], [163, 80, 14], [37, 220, 14], [163, 220, 14], [100, 207, 8]],
    "270x270x17": [[165, 76, 5, 1], [235, 76, 6, 1], [165, 130, 7, 1], [235, 130, 8, 1], [188, 160, 9, 1], [212, 160, 10, 1], [188, 192, 11, 1], [212, 192, 12, 1], [188, 232, 13, 1], [212, 232, 14, 1]],
    "260x252x15": [[166, 110, 5], [94, 110, 6]]
  };
  function words(s) { return String(s == null ? "" : s).replace(/<[^>]*>/g, "").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim(); }
  function plainer(s) { s = words(s).toLowerCase(); return s.replace(/[^a-z0-9]+/g, " ").trim() || s; }
  function same(a, b) { return plainer(a) === plainer(b); }

  /* A picture the maker of the form loaded (e113_mydiag.js): its svg has the class tz-my. Its spots are the circles with class tz-d, each with
     its number after it, and the areas with class tz-a in front of them, one for each circle in the same order. The numbers can be any from 1 to 999. */
  var MINE = /<svg\b[^>]*\bclass="[^"]*\btz-my\b/, MYDOT = /<circle\b[^>]*\bclass="tz-d"[^>]*>(?:\s*<\/circle>)?\s*<text\b[^>]*>\s*(\d{1,3})\s*<\/text>/g;
  function nums(t) { var o = {}, L = [], m; MYDOT.lastIndex = 0; while ((m = MYDOT.exec(t))) if (!o[+m[1]]) { o[+m[1]] = 1; L.push(+m[1]); } return L.sort(function (a, b) { return a - b; }); }
  /* ---------- which list a diagram fills in ---------- */
  function spots(t) {
    if (MINE.test(String(t || ""))) { var q = nums(t); return q.length >= 2 ? q[q.length - 1] : 0; }
    var o = {}, n = 0, m; DOT.lastIndex = 0; t = String(t || ""); while ((m = DOT.exec(t))) if (!o[m[1]]) { o[m[1]] = 1; n++; } for (var i = 1; i <= n; i++) if (!o[i]) return 0; return n >= 2 ? n : 0; }
  /* the names of the spots: from the paragraph under the drawing (forms made up to Dec 27, 2026), or from the drawing's class: class="z1-Hood z2-Left-door" */
  function legend(t) {
    var o = {}, n = 0, m, re = /<b>\s*(\d{1,2})\s*<\/b>\s*([^<]*)/g; t = String(t || ""); while ((m = re.exec(t))) { n++; o[m[1]] = words(m[2]).replace(/\s*(&middot;|\u00b7)\s*$/, ""); } if (n) return o;
    m = /<svg\b[^>]*\bclass="([^"]*)"/.exec(t); if (m) m[1].split(/\s+/).forEach(function (x) { var q = /^z(\d{1,3})-(.+)$/.exec(x); if (q) o[q[1]] = q[2].replace(/-/g, " "); }); return o;
  }
  /* number on the drawing -> place in the list: by the number a choice starts with, by its name in the legend, or by its place when the counts agree */
  function pairs(c, h, n, plain) {
    var L = c.list || [], by = {}, got = 0, names = legend(h.text), i, k, my = MINE.test(h.text) ? nums(h.text) : null, cnt = my ? my.length : n;
    for (i = 0; i < L.length; i++) { var m = /^\s*(\d{1,3})(?=[\s.):-])/.exec(plain(L[i].text === undefined || L[i].text === "" ? L[i].value : L[i].text)); if (m && +m[1] >= 1 && +m[1] <= n && (!my || my.indexOf(+m[1]) >= 0) && by[+m[1]] === undefined) { by[+m[1]] = i; got++; } }
    if (got < 2) { by = {}; got = 0; for (k = 1; k <= n; k++) for (i = 0; i < L.length; i++) if (names[k] && (same(L[i].value, names[k]) || same(plain(L[i].text), names[k]))) { by[k] = i; got++; break; } }
    if (got < 2 && L.length === cnt && h.comment === TAG) { by = {}; for (k = 1; k <= cnt; k++) by[my ? my[k - 1] : k] = k - 1; got = cnt; }
    /* other drawings have numbers too: without the builder's own mark the legend has to name the same choices */
    if (h.comment !== TAG) { var hit = 0; for (k in by) if (names[k] && (same(L[by[k]].value, names[k]) || same(plain(L[by[k]].text).replace(/^\d+\s*/, ""), names[k]))) hit++; if (hit < Math.max(2, cnt * 0.6)) return null; }
    return got >= Math.max(2, cnt * 0.5) ? by : null;
  }
  /* {command number of the diagram: {f: command number of its list, by: pairs, n: spots}} */
  function find(cmds, plain) {
    var out = {}, L = cmds || [], taken = {};
    L.forEach(function (h, i) {
      if (!h || h.cmd !== "html" || String(h.text || "").indexOf("<circle") < 0) return; var n = spots(h.text); if (!n) return;
      function look(d) {
        for (var j = i + d, deep = 0; j >= 0 && j < L.length; j += d) {
          var c = L[j]; if (!c || !c.cmd) continue;
          if (/^(dataGroupStart|dataGroupEnd|pageStart|pageEnd)$/.test(c.cmd)) { var open = /Start$/.test(c.cmd) === (d > 0); if (open) { deep++; continue; } if (!deep) return false; deep--; continue; }
          if (deep) continue; if (c.cmd === "html" && spots(c.text)) return false;
          if (c.cmd !== "field" || !c.groupPath || taken[j] || !/^(list|buttonlist)$/.test(c.type || "")) continue;
          var by = pairs(c, h, n, plain); if (by) { out[i] = { f: j, by: by, n: n }; taken[j] = 1; return true; }
        }
        return false;
      }
      if (!look(1)) look(-1);
    });
    return out;
  }

  /* is the list on the page, or does a show rule that the diagram is not under hide it? root: the form as a tree of {c, ci, kids}; test(rule) answers true or false */
  function seen(root, hi, fi, test) {
    function path(n, i) { for (var k = 0; k < n.kids.length; k++) { var x = n.kids[k]; if (x.ci === i) return [x]; var p = path(x, i); if (p) return [x].concat(p); } return null; }
    var H = path(root, hi) || [], F = path(root, fi) || [];
    for (var i = 0; i + 1 < F.length; i++) {
      var n = F[i]; if (n.c.cmd !== "if" || H.indexOf(n) >= 0) continue;
      for (var k = 0, on = null, done = false; k <= n.kids.length; k++) { var x = n.kids[k], c = k ? x && n.kids[k - 1].c : n.c; if (k === 0 || c && /^else(if)?$/.test(c.cmd)) { on = !done && (c.cmd === "else" || !!test(c.test)); if (on) done = true; } if (x === F[i + 1]) { if (!on) return false; break; } }
    }
    return true;
  }

  /* ---------- reading the drawing ---------- */
  function A(e, k) { var v = parseFloat(e.getAttribute(k)); return isFinite(v) ? v : 0; }
  /* the box around a shape, from its own numbers. null: a path this can't read */
  function box(e) {
    var t = e.tagName.toLowerCase(), x, y, r;
    if (t === "rect") return [A(e, "x"), A(e, "y"), A(e, "x") + A(e, "width"), A(e, "y") + A(e, "height")];
    if (t === "circle") { x = A(e, "cx"); y = A(e, "cy"); r = A(e, "r"); return [x - r, y - r, x + r, y + r]; }
    if (t === "ellipse") return [A(e, "cx") - A(e, "rx"), A(e, "cy") - A(e, "ry"), A(e, "cx") + A(e, "rx"), A(e, "cy") + A(e, "ry")];
    if (t === "text") { var w = String(e.textContent).length * (A(e, "font-size") || 11) * 0.68, mid = e.getAttribute("text-anchor") === "middle"; x = A(e, "x") - (mid ? w / 2 : 0); y = A(e, "y"); return [x, y - 10, x + w, y + 3]; }
    if (t !== "path") return null;
    var b = [1e9, 1e9, -1e9, -1e9], cx = 0, cy = 0, m, re = /([A-Za-z])([^A-Za-z]*)/g, d = e.getAttribute("d") || "";
    function at(px, py) { cx = px; cy = py; b = [Math.min(b[0], px), Math.min(b[1], py), Math.max(b[2], px), Math.max(b[3], py)]; }
    while ((m = re.exec(d))) {
      var q = (m[2].match(/-?\d*\.?\d+/g) || []).map(Number), i, c = m[1];
      if (/[MLCQST]/.test(c)) for (i = 0; i + 1 < q.length; i += 2) at(q[i], q[i + 1]); else if (c === "H") q.forEach(function (v) { at(v, cy); }); else if (c === "V") q.forEach(function (v) { at(cx, v); });
      else if (c === "h") q.forEach(function (v) { at(cx + v, cy); }); else if (c === "v") q.forEach(function (v) { at(cx, cy + v); }); else if (!/[Zz]/.test(c)) return null;
    }
    return b[0] < 1e9 ? b : null;
  }
  function rgb(s) { var m = /^rgb\(\s*(\d+)[ ,]+(\d+)[ ,]+(\d+)/.exec(s || ""), h = /^#([0-9a-f]{6})$/i.exec(s || ""); return m ? [+m[1], +m[2], +m[3]] : h ? [0, 2, 4].map(function (i) { return parseInt(h[1].slice(i, i + 2), 16); }) : [31, 95, 191]; }
  function lum(c) { var a = c.map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2]; }
  /* the drawing's own color, dark enough to read on white and to carry white numbers */
  function dark(c) { for (var i = 0; i < 40 && 1.05 / (lum(c) + 0.05) < 4.6; i++) c = c.map(function (v) { return Math.round(v * 0.93); }); return "rgb(" + c.join(",") + ")"; }
  function el(t, a) { var e = document.createElementNS(NS, t); for (var k in a) e.setAttribute(k, a[k]); return e; }

  /* a photo inside the drawing: the page is drawn again after every tap, so the browser keeps it ready under a short address instead of reading it anew */
  var PICS = {}, PICN = 0;
  function keep(html) {
    if (typeof URL === "undefined" || !URL.createObjectURL || typeof Blob === "undefined" || typeof atob === "undefined") return html;
    return html.replace(/href="data:(image\/(?:png|jpeg|webp));base64,([A-Za-z0-9+\/=]+)"/g, function (a, t, b) {
      var k = b.length + b.slice(-60) + b.substr(b.length >> 1, 60), u = PICS[k]; if (!u) try { var s = atob(b), q = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) q[i] = s.charCodeAt(i); if (++PICN > 40) return a; u = PICS[k] = { u: URL.createObjectURL(new Blob([q], { type: t })) }; u.im = new Image(); u.im.src = u.u; } catch (e) { return a; }
      return 'href="' + u.u + '"';
    });
  }
  /* ---------- drawing ----------
     o: by (from find), n, names [the list's labels in the screen's language], on {place in list: 1}, multi, still (nothing to tap:
     a sent record, a locked field), label (the question), raw (the block before its words were filled in), say (words in the screen's language), id.
     Answers the block's HTML with the drawing changed, or null when there is nothing to change. */
  function draw(html, o) {
    var W = Object.assign({}, EN, o.say || {}), root = document.createElement("div"), dots = [], svg, i, k;
    root.innerHTML = MINE.test(html) ? keep(html) : html; var names = legend(html);
    var S = root.querySelectorAll("svg"); for (i = 0; i < S.length && !svg; i++) if (spots(S[i].outerHTML)) svg = S[i]; if (!svg) return null;
    var vb = (svg.getAttribute("viewBox") || "").split(/[ ,]+/).map(Number); if (vb.length !== 4 || vb.some(isNaN)) vb = [0, 0, A(svg, "width") || 300, A(svg, "height") || 300];
    var my = /\btz-my\b/.test(svg.getAttribute("class") || "");
    if (my) {
      var ars = [].filter.call(svg.children, function (e) { return e.getAttribute("class") === "tz-a"; });
      [].filter.call(svg.children, function (e) { return e.getAttribute("class") === "tz-d"; }).forEach(function (c, i) { var t = c.nextElementSibling, a = ars[i], q = a && box(a); if (!q || !t || !/^\s*\d{1,3}\s*$/.test(t.textContent)) return; dots.push({ k: +t.textContent, x: A(c, "cx"), y: A(c, "cy"), r: A(c, "r"), fill: c.getAttribute("fill"), hide: c.getAttribute("opacity") === "0", a: [a.tagName.toLowerCase() === "rect" ? "r" : "e", (q[0] + q[2]) / 2, (q[1] + q[3]) / 2, q[2] - q[0], q[3] - q[1]], line: a.getAttribute("stroke-dasharray") || "" }); [a, c, t].forEach(function (e) { e.parentNode.removeChild(e); }); });
    }
    else [].slice.call(svg.querySelectorAll("circle")).forEach(function (c) { var t = c.nextElementSibling; if (!t || t.tagName.toLowerCase() !== "text" || !/^\s*\d{1,2}\s*$/.test(t.textContent)) return; dots.push({ k: +t.textContent, x: A(c, "cx"), y: A(c, "cy"), fill: c.getAttribute("fill") }); t.parentNode.removeChild(t); c.parentNode.removeChild(c); });
    if (!dots.length) return null;
    var ink = dark(rgb(dots[0].fill)), shapes = my ? [] : [].slice.call(svg.children), all = dots.slice(), once = {}; dots = dots.filter(function (d) { if (once[d.k]) { d.twin = 1; d.seen = true; return false; } return once[d.k] = 1; });
    (!my && ALSO[vb[2] + "x" + vb[3] + "x" + dots.length] || []).forEach(function (a) { all.push({ k: a[2], x: a[0], y: a[1], twin: 1, seen: !!a[3] }); });
    /* only the part with something on it, as big as fits a phone */
    var b = null, bad = false; shapes.forEach(function (e) { var q = box(e); if (!q) { bad = true; return; } b = b ? [Math.min(b[0], q[0]), Math.min(b[1], q[1]), Math.max(b[2], q[2]), Math.max(b[3], q[3])] : q; });
    var gap = 0, scale = 1, view = vb;
    function fit() {
      if (my) { gap = 32 / Math.min(1, 322 / vb[2]); return; } /* the whole picture, every spot where it was marked */
      var q = b && !bad ? b.slice() : [vb[0], vb[1], vb[0] + vb[2], vb[1] + vb[3]]; all.forEach(function (d) { if (d.twin && !d.seen) return; q = [Math.min(q[0], d.x - 15), Math.min(q[1], d.y - 15), Math.max(q[2], d.x + 15), Math.max(q[3], d.y + 15)]; });
      view = [q[0] - 2, q[1] - 2, q[2] - q[0] + 4, q[3] - q[1] + 4].map(function (v) { return Math.round(v * 10) / 10; }); scale = Math.min(2, 500 / view[3]); gap = 32 / Math.min(scale, 322 / view[2]);
    }
    /* numbers that lie closer than a fingertip on a phone move apart */
    for (fit(), i = 0; i < 60 && !my; i++) { var moved = false; for (var p = 0; p < dots.length; p++) for (var r = p + 1; r < dots.length; r++) { var P = dots[p], R = dots[r], dx = R.x - P.x, dy = R.y - P.y, d = Math.sqrt(dx * dx + dy * dy); if (d >= gap - 0.05) continue; if (d < 0.01) { dy = 1; d = 1; } var s = (gap - d) / 2 / d; P.x -= dx * s; P.y -= dy * s; R.x += dx * s; R.y += dy * s; moved = true; } if (!moved) break; }
    dots.forEach(function (d) { d.x = Math.round(d.x * 10) / 10; d.y = Math.round(d.y * 10) / 10; }); fit();
    if (my) svg.setAttribute("class", "ta-zsvg tz-my" + (o.still ? "" : " live"));
    else { svg.setAttribute("viewBox", view.join(" ")); svg.setAttribute("width", Math.round(view[2] * scale)); svg.setAttribute("height", Math.round(view[3] * scale)); svg.setAttribute("style", "max-width:100%;height:auto"); svg.setAttribute("class", "ta-zsvg" + (o.still ? "" : " live")); }

    /* names as the legend has them on the screen, else the list's */
    var leg = null, nm = {}; for (var up = svg.parentNode; up && up !== root && !leg; up = up.parentNode) { var nx = up.nextElementSibling; if (nx && nx.querySelectorAll("b").length >= dots.length * 0.6) leg = nx; }
    if (leg) [].slice.call(leg.querySelectorAll("b")).forEach(function (x) {
      var n = +x.textContent, t = x.nextSibling; if (!n || !t || t.nodeType !== 3) return; var m = /^([\s\S]*?)(\s*\u00b7?\s*)$/.exec(t.nodeValue); nm[n] = words(m[1]);
      if (o.still && !has(n) || o.by[n] === undefined) return; var sp = document.createElement("span"); sp.className = "ta-zl" + (has(n) ? " on" : ""); if (!o.still) sp.setAttribute("data-z", n); x.parentNode.insertBefore(sp, x); sp.appendChild(x); sp.appendChild(document.createTextNode(m[1])); t.nodeValue = m[2]; if (has(n)) sp.setAttribute("style", "background:" + ink + ";color:rgb(255,255,255)");
    });
    function has(n) { return o.by[n] !== undefined && !!o.on[o.by[n]]; }
    function name(n) { var w = o.by[n] === undefined ? "" : words(o.names[o.by[n]]); return nm[n] || (new RegExp("^" + n + "[\\s.):-]+\\S").test(w) ? w.replace(/^\d+[\s.):-]+/, "") : w) || names[n] || ""; }
    var picks = []; dots.forEach(function (d) { if (has(d.k)) picks.push(d.k); }); picks.sort(function (x, y) { return x - y; });

    /* shapes: which numbers lie inside; the shape of a picked spot lights up when the spot is its only one */
    shapes.forEach(function (e) {
      e.setAttribute("aria-hidden", "true"); var q = box(e), t = e.tagName.toLowerCase(); if (!q || t === "text" || e.getAttribute("fill") === "none" || !e.getAttribute("fill")) return; var L = [];
      all.forEach(function (d) { if (d.x >= q[0] - 1 && d.x <= q[2] + 1 && d.y >= q[1] - 1 && d.y <= q[3] + 1 && L.indexOf(d.k) < 0) L.push(d.k); });
      if (L.length) e.setAttribute("data-zin", L.join(",")); 
      if (L.length === 1 && has(L[0])) { e.setAttribute("fill", ink); e.setAttribute("fill-opacity", "0.38"); }
    });
    /* spots: a white button with its number; picked ones are filled, bigger and ringed */
    var first = picks.length ? picks[0] : 0; dots.forEach(function (d) { if (!first && o.by[d.k] !== undefined) first = d.k; });
    function spot(d) {
      var on = has(d.k), off = o.by[d.k] === undefined, g = el("g", { "class": "ta-z" + (on ? " on" : "") + (off ? " off" : "") }), rad = d.twin ? 7 : 9.5, live = !o.still && !off;
      if (live) { g.setAttribute("data-z", d.k); g.appendChild(el("circle", { cx: d.x, cy: d.y, r: Math.max(rad, Math.round(gap * 5) / 10), fill: "rgb(255,255,255)", "fill-opacity": "0" })); }
      if (on) g.appendChild(el("circle", { cx: d.x, cy: d.y, r: rad + 5.5, fill: ink, "fill-opacity": "0.28" }));
      g.appendChild(el("circle", { "class": "ta-zd", cx: d.x, cy: d.y, r: on ? rad + 2 : rad, fill: on ? ink : "rgb(255,255,255)", stroke: on ? "rgb(255,255,255)" : ink, "stroke-width": d.twin && !on ? 1 : 1.6 }));
      var t = el("text", { x: d.x, y: d.y + (d.twin ? 3 : 3.7), "font-size": d.twin ? 8.5 : 10.5, "font-family": "Arial", "font-weight": "700", "text-anchor": "middle", fill: on ? "rgb(255,255,255)" : ink }); t.textContent = d.k; g.appendChild(t);
      if (off) g.setAttribute("opacity", "0.35");
      if (d.twin || !live) g.setAttribute("aria-hidden", "true");
      else { g.setAttribute("role", "option"); g.setAttribute("aria-selected", on ? "true" : "false"); g.setAttribute("aria-label", d.k + " " + name(d.k)); g.setAttribute("tabindex", d.k === first ? "0" : "-1"); }
      svg.appendChild(g);
    }
    /* a picture of the maker's own: the area lights up. Where the picture has its own numbers nothing is drawn over them, and a picked spot gets a ring and a tick */
    function mySpot(d) {
      var on = has(d.k), off = o.by[d.k] === undefined, live = !o.still && !off, g = el("g", { "class": "ta-z" + (on ? " on" : "") + (off ? " off" : "") }), a = d.a, big = [Math.max(a[3], gap), Math.max(a[4], gap)], R = function (w, h, p) { var e = a[0] === "r" ? el("rect", { x: a[1] - w / 2, y: a[2] - h / 2, width: w, height: h, rx: 4 }) : el("ellipse", { cx: a[1], cy: a[2], rx: w / 2, ry: h / 2 }); for (var k in p) e.setAttribute(k, p[k]); g.appendChild(e); return e; };
      if (live) { g.setAttribute("data-z", d.k); g.setAttribute("data-za", [a[0], a[1], a[2], big[0], big[1]].join(",")); }
      g.appendChild(el("circle", { cx: d.x, cy: d.y, r: Math.round(gap * 5) / 10, fill: "rgb(255,255,255)", "fill-opacity": "0" }));
      if (on) R(a[3], a[4], { fill: "none", stroke: "rgb(255,255,255)", "stroke-width": 6, "stroke-opacity": "0.85" });
      var z = R(a[3], a[4], { "class": "ta-za" + (d.hide ? " ta-zd" : ""), fill: ink, "fill-opacity": on ? "0.3" : "0" }); if (on || d.line) { z.setAttribute("stroke", ink); z.setAttribute("stroke-width", on ? 3 : 1.5); if (!on) z.setAttribute("stroke-dasharray", d.line); }
      if (!d.hide) {
        g.appendChild(el("circle", { "class": "ta-zd", cx: d.x, cy: d.y, r: on ? d.r + 1.5 : d.r, fill: on ? ink : "rgb(255,255,255)", stroke: on ? "rgb(255,255,255)" : ink, "stroke-width": 1.8 }));
        var t = el("text", { x: d.x, y: Math.round((d.y + d.r * 0.38) * 10) / 10, "font-size": Math.round(d.r * (d.k > 99 ? 0.85 : 1.1) * 10) / 10, "font-family": "Arial", "font-weight": "700", "text-anchor": "middle", fill: on ? "rgb(255,255,255)" : ink }); t.textContent = d.k; g.appendChild(t);
      } else if (on) { var tx0 = Math.min(vb[0] + vb[2] - 10, Math.max(vb[0] + 10, a[1] + a[3] * 0.36)), ty0 = Math.min(vb[1] + vb[3] - 10, Math.max(vb[1] + 10, a[2] - a[4] * 0.36)); g.appendChild(el("circle", { cx: tx0, cy: ty0, r: 8.5, fill: ink, stroke: "rgb(255,255,255)", "stroke-width": 1.8 })); g.appendChild(el("path", { d: "M" + (tx0 - 4) + " " + ty0 + "L" + (tx0 - 1) + " " + (ty0 + 3) + "L" + (tx0 + 4) + " " + (ty0 - 3), fill: "none", stroke: "rgb(255,255,255)", "stroke-width": 2 })); }
      if (off) g.setAttribute("opacity", d.hide ? "0" : "0.35");
      if (d.twin || !live) g.setAttribute("aria-hidden", "true");
      else { g.setAttribute("role", "option"); g.setAttribute("aria-selected", on ? "true" : "false"); g.setAttribute("aria-label", d.k + " " + name(d.k)); g.setAttribute("tabindex", d.k === first ? "0" : "-1"); }
      svg.appendChild(g);
    }
    if (my) { [].forEach.call(svg.children, function (e) { e.setAttribute("aria-hidden", "true"); }); all.filter(function (d) { return d.twin; }).forEach(mySpot); dots.sort(function (x, y) { return x.k - y.k; }).forEach(mySpot); }
    else {
    all.filter(function (d) { return d.twin && d.seen; }).forEach(spot); dots.sort(function (x, y) { return x.k - y.k; }).forEach(spot); }
    var q0 = words(o.label), said = picks.map(name).join(", ");
    if (o.still) { svg.setAttribute("role", "img"); svg.setAttribute("aria-label", q0 + (said ? ": " + said : "")); }
    else { svg.setAttribute("role", "listbox"); svg.setAttribute("aria-label", q0 + ": " + (o.multi ? W.many : W.one) + ", " + W.hint); if (o.multi) svg.setAttribute("aria-multiselectable", "true"); }
    var line = document.createElement("div"); line.className = "ta-zsay" + (picks.length ? " on" : ""); line.setAttribute("aria-hidden", "true"); line.textContent = said ? W.picked + ": " + said : W.none; if (!o.still || said) { var wrap = svg.parentNode; if (wrap !== root && wrap.parentNode) wrap.parentNode.insertBefore(line, wrap.nextSibling); }
    /* the builder's own heading says what to do now. Words somebody else wrote stay */
    var raw = String(o.raw || html), head = root.querySelectorAll("div,p,span,b,h3,h4"), tx = /\{\*if |\{#Lbl|\{@/.test(raw.slice(0, raw.indexOf("<svg")));
    for (i = 0; i < head.length; i++) { var t0 = head[i]; if (t0.children.length || !/[:?!][^:?!]+$/.test(t0.textContent)) continue; if (svg.compareDocumentPosition(t0) & 4) break; if (!ASK.test(t0.textContent) && !(tx && o.own)) continue; var lab = t0.textContent; lab = (/:[^:?!]*$/.test(lab) ? lab.replace(/:[^:]*$/, "") : lab.replace(/([?!])[^?!]*$/, "$1")).trim(); var told = /^\s*(tap|mark|point|touch)\b/i.test(lab); /* a question that says it already isn't told twice */
      var say = o.multi ? (told ? W.many.replace(/^tap /, "") : W.many) : W.one; t0.textContent = lab + (o.still || told && !o.multi ? "" : /[?!]$/.test(lab) ? " " + say.charAt(0).toUpperCase() + say.slice(1) : ": " + say); break; }
    return root.innerHTML;
  }

  /* ---------- a tap: the number that was meant, or 0 ----------
     On a number or a legend line: that one. On a part with a single number in it: that number. Else the nearest number, when it is close by or lies in the same part. */
  function hit(e, host) {
    var t = e.target, z = t.closest && t.closest("[data-z]"), own = t.closest && t.closest("svg.ta-zsvg.tz-my");
    if (own && host.contains(own)) { /* where the finger came down decides: the smallest area under it, else the nearest close by. A screen reader's press has no place, so it is the spot itself */
      var B = own.getBoundingClientRect(), w = (own.getAttribute("viewBox") || "").split(" ").map(Number), px = B.width ? (e.clientX - B.left) / B.width : -1, py = B.height ? (e.clientY - B.top) / B.height : -1;
      return !/\blive\b/.test(own.getAttribute("class")) ? 0 : px >= 0 && py >= 0 && px <= 1 && py <= 1 ? area(own, w[0] + px * w[2], w[1] + py * w[3]) : z ? +z.getAttribute("data-z") : 0;
    }
    if (z && host.contains(z)) return +z.getAttribute("data-z");
    var svg = t.closest && t.closest("svg.ta-zsvg.live"); if (!svg || !host.contains(svg)) return 0;
    var inn = (t.getAttribute("data-zin") || "").split(",").filter(Boolean).map(Number), ok = {}; [].forEach.call(svg.querySelectorAll("[data-z]"), function (g) { ok[g.getAttribute("data-z")] = 1; });
    inn = inn.filter(function (k) { return ok[k]; }); if (inn.length === 1) return inn[0];
    var R = svg.getBoundingClientRect(), v = svg.getAttribute("viewBox").split(" ").map(Number); if (!R.width || !R.height) return 0;
    return near(svg, v[0] + (e.clientX - R.left) / R.width * v[2], v[1] + (e.clientY - R.top) / R.height * v[3], inn, t !== svg && !inn.length && /^(rect|circle|ellipse|path)$/.test(t.tagName) ? 90 : 30);
  }
  function area(svg, x, y) {
    var a = [0, 1e9, 9], n = [0, 1e9]; [].forEach.call(svg.querySelectorAll("g[data-za]"), function (g) {
      var q = g.getAttribute("data-za").split(","), k = +g.getAttribute("data-z"), dx = (x - q[1]) / (q[3] / 2), dy = (y - q[2]) / (q[4] / 2), m = q[0] === "r" ? Math.max(Math.abs(dx), Math.abs(dy)) : Math.sqrt(dx * dx + dy * dy), s = q[3] * q[4], d = Math.sqrt(Math.pow(x - q[1], 2) + Math.pow(y - q[2], 2));
      if (d < n[1]) n = [k, d]; if (m <= 1 && (s < a[1] / 1.3 || s < a[1] * 1.3 && m < a[2])) a = [k, s, m];
    });
    return a[0] || (n[1] <= 24 ? n[0] : 0);
  }
  function near(svg, x, y, inn, far) {
    var a = [0, 1e9], b = [0, 1e9]; [].forEach.call(svg.querySelectorAll("g[data-z]"), function (g) { var c = g.querySelector("circle"), k = +g.getAttribute("data-z"), d = Math.pow(A(c, "cx") - x, 2) + Math.pow(A(c, "cy") - y, 2); if (d < a[1]) a = [k, d]; if (inn.indexOf(k) >= 0 && d < b[1]) b = [k, d]; });
    return Math.sqrt(a[1]) <= (far || 30) ? a[0] : b[0];
  }
  /* what the list holds after number k is tapped. several: kept in the list's own order, so the saved text is always the same */
  var NIL = /^(none|no|nothing|not) ?\b/i;
  function put(c, by, k, cur) {
    var x = (c.list || [])[by[k]]; if (!x) return null; var v = String(x.value); cur = cur === undefined || cur === null ? "" : String(cur); if (!(c.settings && c.settings.multi)) return cur === v ? "" : v;
    var L = cur ? cur.split(",") : [], i = L.indexOf(v), ord = c.list.map(function (y) { return String(y.value); }); if (i >= 0) L.splice(i, 1); else { L = L.filter(function (y) { return !NIL.test(y) || Object.keys(by).some(function (n) { return String(c.list[by[n]].value) === y; }); }); L.push(v); } /* None, No leaks: gone once a spot is picked */
    return L.sort(function (p, q) { return (ord.indexOf(p) + 1 || 999) - (ord.indexOf(q) + 1 || 999); }).join(",");
  }
  /* ---------- a "Side" question after the diagram ----------
     Many forms ask Side of the body: Left, Right, Both, Middle. A spot such as Left knee has said it already, so the side is filled in from it.
     A spot in the middle (head, chest, back) leaves the question to the person. Both, or any other answer picked by hand, stays. */
  var SIDE = /^(side( of (the |their |your )?body)?|lado( del cuerpo)?|c\u00f4t\u00e9( du corps)?)\W*$/i, LEFT = /\b(left|izquierd[oa]|gauche)\b/i, RIGHT = /\b(right|derech[oa]|droite?)\b/i;
  function sideList(cmds, z, plain) {
    for (var j = z.f + 1, deep = 0; j < cmds.length; j++) {
      var c = cmds[j]; if (!c || !c.cmd) continue; if (/^(dataGroupStart|pageStart)$/.test(c.cmd)) { deep++; continue; } if (/^(dataGroupEnd|pageEnd)$/.test(c.cmd)) { if (!deep) return -1; deep--; continue; }
      if (deep) continue; if (c.cmd === "html" && spots(c.text)) return -1;
      if (c.cmd === "field" && c.groupPath && /^(list|buttonlist)$/.test(c.type || "") && !(c.settings && c.settings.multi) && SIDE.test(words(plain(c.text)))) return sideVal(c, "L") && sideVal(c, "R") ? j : -1;
    }
    return -1;
  }
  function sideVal(c, w) { var x = (c.list || []).filter(function (y) { var t = String(y.value) + " " + words(y.text), l = LEFT.test(t), r = RIGHT.test(t); return w === "L" ? l && !r : w === "R" ? r && !l : /^\s*(both|ambos|les deux)\b/i.test(String(y.value)); })[0]; return x ? String(x.value) : ""; }
  function sideOf(f, val, c) {
    var L = f.settings && f.settings.multi ? String(val == null ? "" : val).split(",") : [String(val == null ? "" : val)], l = 0, r = 0, m = 0; if (!L[0]) return "";
    L.forEach(function (v) { var a = LEFT.test(v), b = RIGHT.test(v); if (a && !b) l++; else if (b && !a) r++; else m++; });
    return m ? "" : l && r ? sideVal(c, "B") : sideVal(c, l ? "L" : "R");
  }
  /* list number fi went from old to val: {f: command number of the side question, v: what it holds now}, or null when it stays. cur(c) answers what it holds */
  function side(cmds, zones, fi, old, val, cur, plain) {
    var z = null, k; for (k in zones) if (zones[k].f === fi) z = zones[k]; if (!z) return null; var j = sideList(cmds, z, plain); if (j < 0) return null;
    var c = cmds[j], was = sideOf(cmds[fi], old, c), now = sideOf(cmds[fi], val, c), h = cur(c); h = h === undefined || h === null ? "" : String(h);
    if (now) return h !== now && (h === "" || h === was || h === sideVal(c, "L") || h === sideVal(c, "R")) ? { f: j, v: now } : null;
    return was && h === was ? { f: j, v: "" } : null;
  }
  function picked(c, cur) { var o = {}, L = c.settings && c.settings.multi ? String(cur == null ? "" : cur).split(",") : [String(cur == null ? "" : cur)]; (c.list || []).forEach(function (x, i) { if (L.indexOf(String(x.value)) >= 0 && String(x.value) !== "") o[i] = 1; }); return o; }
  /* keys on a spot: arrows go to the nearest one that way, Home and End to the first and last, Enter or Space picks. Answers the number to pick, or 0 */
  function key(e) {
    var g = e.target.closest && e.target.closest("g[role=option][data-z]"); if (!g || e.altKey || e.ctrlKey || e.metaKey) return 0;
    if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") { e.preventDefault(); return +g.getAttribute("data-z"); }
    var L = [].slice.call(g.parentNode.querySelectorAll("g[role=option][data-z]")), to = null, D = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] }[e.key];
    if (e.key === "Home") to = L[0]; else if (e.key === "End") to = L[L.length - 1]; else if (D) {
      var at = function (n) { var c = n.querySelector("circle"); return [A(c, "cx"), A(c, "cy")]; }, p = at(g), best = 1e9;
      L.forEach(function (n) { if (n === g) return; var q = at(n), dx = q[0] - p[0], dy = q[1] - p[1], f = dx * D[0] + dy * D[1], s = Math.abs(dx * D[1]) + Math.abs(dy * D[0]); if (f <= 1) return; var w = f + s * 2.5; if (w < best) { best = w; to = n; } });
    } else return 0;
    e.preventDefault(); if (to) focus(to); return 0;
  }
  function focus(g) { [].forEach.call(g.parentNode.querySelectorAll("g[role=option]"), function (n) { n.setAttribute("tabindex", n === g ? "0" : "-1"); }); try { g.focus({ preventScroll: true }); } catch (x) { try { g.focus(); } catch (y) { } } }
  /* the page was drawn again: back to the spot that was just used */
  function back(cell, k) { var g = cell && cell.querySelector('g[role=option][data-z="' + k + '"]'); if (g) focus(g); }
  return { TAG: TAG, find: find, draw: draw, hit: hit, put: put, picked: picked, key: key, back: back, spots: spots, seen: seen, side: side };
})();

/* ============================================================
   Time editor (Eighteen67 Apps). A tap on a Time field opens it: wheels for hour, minute and AM/PM, a box to type the time, the day,
   and Now, Clear and Done. Used by the finished app (rt_app.js: timeEd, timeMarks) and by Test mode in the builder
   (e117_timeedit.js). Nothing is written until Now, Clear or Done. The saved value keeps the form it always had,
   MM/dd/yyyy h:mm AM, whatever clock the wheels show. settings.locknow "Y": no editor, a tap writes the time now.
   ============================================================ */
var TABTIME = (function () {
  "use strict";
  var WORDS = {
    es: { "Tap for the time": "Toque para poner la hora", "Clear": "Borrar", "Done": "Listo", "Cancel": "Cancelar", "Hour": "Hora", "Minute": "Minuto", "AM or PM": "AM o PM", "Type the time": "Escriba la hora", "or type it, like": "o escriba, por ejemplo", "Which day?": "\u00bfQu\u00e9 d\u00eda?", "Today": "Hoy", "Yesterday": "Ayer", "Another day": "Otro d\u00eda", "The date is saved with the time, even when only the time shows.": "La fecha se guarda con la hora, aunque solo se vea la hora.", "Now": "Ahora", "Up": "Subir", "Down": "Bajar",
      "The date is saved with the time. It comes from {a}.": "La fecha se guarda con la hora. Viene de {a}.", "{a} is empty, so {b} is saved for now. It changes when {a} is filled in.": "{a} est\u00e1 vac\u00edo, as\u00ed que por ahora se guarda {b}. Cambia cuando se llene {a}.", "The next day": "El d\u00eda siguiente", "Was it the next day?": "\u00bfFue al d\u00eda siguiente?", "{a} is before {b}, which is {c}.": "{a} es antes de {b}, que es {c}.", "{a}, {b}, is now before {c}, {d}.": "{a}, {b}, ahora es antes de {c}, {d}.", "Yes, {a}": "S\u00ed, {a}", "No, {a}": "No, {a}", "Which date goes with it?": "\u00bfQu\u00e9 fecha lleva?", "It is {a} now, but {b} is {c}.": "Ahora es {a}, pero {b} es {c}.", "{a}, the next day": "{a}, el d\u00eda siguiente", "Keep {a}": "Dejar {a}", "Change {a} to {b}": "Cambiar {a} a {b}", "Back": "Atr\u00e1s",
      "That isn't a time. Type it like": "Eso no es una hora. Escriba, por ejemplo", "Replace the time?": "\u00bfCambiar la hora?", "Saved time": "Hora guardada", "This time can't be edited. You can only set it to the time now.": "Esta hora no se puede editar. Solo se puede poner la hora actual.", "Use the time now": "Poner la hora actual", "Keep it": "Dejarla" },
    fr: { "Tap for the time": "Touchez pour l'heure", "Clear": "Effacer", "Done": "Termine", "Cancel": "Annuler", "Hour": "Heure", "Minute": "Minute", "AM or PM": "AM ou PM", "Type the time": "Tapez l'heure", "or type it, like": "ou tapez, par exemple", "Which day?": "Quel jour ?", "Today": "Aujourd'hui", "Yesterday": "Hier", "Another day": "Un autre jour", "The date is saved with the time, even when only the time shows.": "La date est enregistr\u00e9e avec l'heure, m\u00eame si seule l'heure s'affiche.", "Now": "Maintenant", "Up": "Monter", "Down": "Descendre",
      "The date is saved with the time. It comes from {a}.": "La date est enregistr\u00e9e avec l'heure. Elle vient de {a}.", "{a} is empty, so {b} is saved for now. It changes when {a} is filled in.": "{a} est vide, donc {b} est enregistr\u00e9 pour l'instant. Cela change quand {a} est rempli.", "The next day": "Le lendemain", "Was it the next day?": "\u00c9tait-ce le lendemain ?", "{a} is before {b}, which is {c}.": "{a} est avant {b}, qui est {c}.", "{a}, {b}, is now before {c}, {d}.": "{a}, {b}, est maintenant avant {c}, {d}.", "Yes, {a}": "Oui, {a}", "No, {a}": "Non, {a}", "Which date goes with it?": "Quelle date va avec ?", "It is {a} now, but {b} is {c}.": "Nous sommes le {a}, mais {b} est le {c}.", "{a}, the next day": "{a}, le lendemain", "Keep {a}": "Garder {a}", "Change {a} to {b}": "Changer {a} en {b}", "Back": "Retour",
      "That isn't a time. Type it like": "Ce n'est pas une heure. Tapez par exemple", "Replace the time?": "Remplacer l'heure ?", "Saved time": "Heure enregistr\u00e9e", "This time can't be edited. You can only set it to the time now.": "Cette heure ne peut pas \u00eatre modifi\u00e9e. Vous pouvez seulement mettre l'heure actuelle.", "Use the time now": "Mettre l'heure actuelle", "Keep it": "La garder" }
  };
  function esc(s) { return String(s === undefined || s === null ? "" : s).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); }
  function p2(n) { return (n < 10 ? "0" : "") + n; }
  /* a Time field, not a countdown timer */
  function is(c) { return !!c && c.cmd === "field" && c.type === "timenow" && !(c.settings && c.settings.countdownduration); }
  function locked(c) { return is(c) && !!c.settings && c.settings.locknow === "Y"; }

  /* ---------- times: {y, mo, d, h, mi}, on the clock of the device ---------- */
  function of(D) { return { y: D.getFullYear(), mo: D.getMonth() + 1, d: D.getDate(), h: D.getHours(), mi: D.getMinutes() }; }
  function clock(t, c24) { return c24 ? p2(t.h) + ":" + p2(t.mi) : (t.h % 12 || 12) + ":" + p2(t.mi) + (t.h < 12 ? " AM" : " PM"); }
  function text(t) { return p2(t.mo) + "/" + p2(t.d) + "/" + t.y + " " + clock(t); }
  function day(t) { return t.y * 10000 + t.mo * 100 + t.d; }
  function shift(t, n) { return of(new Date(t.y, t.mo - 1, t.d + n, 12)); }
  function real(y, mo, d) { var D = new Date(y, mo - 1, d, 12); return D.getFullYear() === y && D.getMonth() === mo - 1 && D.getDate() === d; }
  /* what a Time field may hold: ours, a time alone (it belongs to today), a date and time from a script or an older app */
  function read(v, now) {
    var s = String(v === undefined || v === null ? "" : v).trim(), n = of(now || new Date()), m, a, D; if (!s) return null;
    if (/^\d{4}-\d\d-\d\dT.*(Z|[+-]\d\d:?\d\d)$/i.test(s)) { D = new Date(s); return isNaN(D) ? null : of(D); }
    if ((m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})[ ,T]+(.+)$/.exec(s))) a = [+m[3], +m[1], +m[2], m[4]];
    else if ((m = /^(\d{4})-(\d{1,2})-(\d{1,2})[ ,T]+(.+)$/.exec(s))) a = [+m[1], +m[2], +m[3], m[4]];
    else a = [n.y, n.mo, n.d, s];
    if (!real(a[0], a[1], a[2]) || !/\d[:.h]\d|[ap]\.?\s?m/i.test(a[3])) return null;
    var t = typed(a[3].replace(/^(\d{1,2}:\d\d):\d\d(\.\d+)?/, "$1"), null); return t ? { y: a[0], mo: a[1], d: a[2], h: t.h, mi: t.mi } : null;
  }
  /* typed by a person: 3:15 PM, 3:15p, 315, 1515, 15:15, 15h15, 3. pm: the AM or PM on the wheel, for an hour without one; null: none, so the hour is as it stands */
  function typed(s, pm, ap) {
    s = String(s || "").toLowerCase().replace(/[\u00a0\u202f]/g, " ").trim(); var half = "", h, mi, m;
    (ap || []).forEach(function (w, i) { w = String(w).toLowerCase(); if (!half && w && !/\d/.test(w) && s.slice(-w.length) === w) { half = i ? "p" : "a"; s = s.slice(0, -w.length).trim(); } });
    if (!half && (m = /^(.*?)\s*([ap])\s*\.?\s*(?:m\s*\.?)?$/.exec(s)) && /\d$/.test(m[1])) { half = m[2]; s = m[1]; }
    if ((m = /^(\d{1,2})\s*[:.,h ]\s*(\d{2})$/.exec(s))) { h = +m[1]; mi = +m[2]; }
    else if ((m = /^(\d{1,2})\s*h?$/.exec(s))) { h = +m[1]; mi = 0; }
    else if ((m = /^(\d{1,2})(\d{2})$/.exec(s))) { h = +m[1]; mi = +m[2]; if (m[1].length === 2 && m[1][0] === "0") pm = null; /* 0315 is a 24-hour time */ }
    else return null;
    if (mi > 59 || h > 23) return null;
    if (half) { if (h > 12 ? half === "a" : h < 1) return null; if (h <= 12) h = h % 12 + (half === "p" ? 12 : 0); }
    else if (pm !== null && pm !== undefined && h >= 1 && h <= 12) h = h % 12 + (pm ? 12 : 0);
    return { h: h, mi: mi };
  }

  /* ---------- the app's language, with the country the device is set to: Spanish is 12-hour in the US and 24-hour in Spain ---------- */
  function locale(lang) {
    var L = [], base = String(lang || "en").split("-")[0], hit = "", reg = "";
    try { L = [].slice.call(navigator.languages || []); if (!L.length && navigator.language) L = [navigator.language]; } catch (e) { }
    if (/-/.test(lang || "")) return lang;
    L.forEach(function (x) { var m = /-([A-Z]{2})\b/i.exec(x); if (!m) return; if (!hit && x.split("-")[0].toLowerCase() === base.toLowerCase()) hit = x; if (!reg) reg = m[1].toUpperCase(); });
    return hit || base + (reg ? "-" + reg : base === "en" ? "-US" : "");
  }
  function intl(loc, o, D) { try { return new Intl.DateTimeFormat(loc, o).format(D); } catch (e) { return ""; } }
  function h24(lang) { try { return /^h2/.test(new Intl.DateTimeFormat(locale(lang), { hour: "numeric" }).resolvedOptions().hourCycle || ""); } catch (e) { return false; } }
  /* the words for AM and PM, only where they are letters a small wheel can hold */
  function halves(loc) {
    return ["AM", "PM"].map(function (w, i) { try { var p = new Intl.DateTimeFormat(loc, { hour: "numeric", hour12: true }).formatToParts(new Date(2026, 0, 5, i ? 15 : 9)).filter(function (x) { return x.type === "dayPeriod"; })[0], v = p && p.value.replace(/[\u00a0\u202f]/g, " "); return v && v.length < 9 ? (/^[ap]\.?\s?m\.?$/i.test(v) ? w : v) : w; } catch (e) { return w; } });
  }
  function rel(loc, n, word, say) { var w = say(word); if (w !== word || /^en/i.test(loc)) return w; try { w = new Intl.RelativeTimeFormat(loc, { numeric: "auto" }).format(n, "day"); return w.charAt(0).toUpperCase() + w.slice(1); } catch (e) { return word; } }

  /* ---------- a window over the page ---------- */
  function frame(o, inner, name) {
    var d = document.createElement("div"), a = o.act || {}; d.className = "tt-dlg";
    /* in an app with a theme the page has these already, and others for dark */
    if (!document.documentElement.classList.contains("ks")) [["--ta-m", a.m], ["--ta-mi", a.i], ["--ta-ml", a.l]].forEach(function (x) { if (/^#[0-9a-f]{6}$/i.test(x[1] || "")) d.style.setProperty(x[0], x[1]); });
    d.innerHTML = '<div class="tt-box" role="dialog" aria-modal="true" aria-label="' + esc(name) + '">' + inner + "</div>";
    /* stays above the phone's keyboard */
    var v = window.visualViewport, fit = function () { d.style.top = v.offsetTop + "px"; d.style.bottom = "auto"; d.style.height = v.height + "px"; };
    if (v && v.addEventListener) { fit(); v.addEventListener("resize", fit); v.addEventListener("scroll", fit); }
    d.shut = function () { if (v && v.removeEventListener) { v.removeEventListener("resize", fit); v.removeEventListener("scroll", fit); } d.remove(); };
    ["click", "pointerdown", "mousedown", "pointerup", "input", "change", "keyup", "keypress"].forEach(function (n) { d.addEventListener(n, function (e) { e.stopPropagation(); }); }); /* the page under it has its own taps and keys */
    d.addEventListener("keydown", function (e) {
      e.stopPropagation(); if (e.key === "Escape") { e.preventDefault(); d.cancel(); return; } if (e.key !== "Tab") return;
      var L = [].slice.call(d.querySelectorAll('button,input,[tabindex="0"]')).filter(function (x) { return !x.disabled && x.tabIndex >= 0 && !x.closest("[hidden]"); }), i = L.indexOf(document.activeElement);
      if (e.shiftKey ? i <= 0 : i === L.length - 1 || i < 0) { e.preventDefault(); L[e.shiftKey ? L.length - 1 : 0].focus(); }
    });
    document.body.appendChild(d); return d;
  }

  /* a question over the editor, or on its own: the words, then one button for each answer. The X and Escape go back */
  function question(d, say, head, body, L, back) {
    var box = d.querySelector(".tt-box"), kids = [].slice.call(box.children), was = document.activeElement, q = document.createElement("div"), was0 = d.cancel, id = "ttq" + Math.random().toString(36).slice(2, 8); q.className = "tt-q"; q.setAttribute("role", "alertdialog"); q.setAttribute("aria-labelledby", id); q.setAttribute("aria-describedby", id + "p");
    q.innerHTML = '<div class="tt-top"><div class="tt-t"><b id="' + id + '">' + esc(head) + '</b></div></div><p id="' + id + 'p">' + esc(body) + '</p><div class="tt-qs">' + L.map(function (x, i) { return '<button type="button" data-q="' + i + '">' + esc(x[0]) + "</button>"; }).join("") + "</div>" + (back ? '<button type="button" class="tt-qb" data-q="b">' + esc(say("Back")) + "</button>" : "");
    kids.forEach(function (k) { k.__h = k.hidden; k.hidden = true; }); box.classList.add("tt-asks"); box.appendChild(q);
    function off() { q.remove(); box.classList.remove("tt-asks"); kids.forEach(function (k) { k.hidden = k.__h; }); d.cancel = was0; }
    d.cancel = function () { off(); if (back) { back(); if (was && was.focus) was.focus(); } else was0(); };
    q.addEventListener("click", function (e) { var b = e.target.closest("[data-q]"); if (!b) return; e.stopPropagation(); if (b.getAttribute("data-q") === "b") return d.cancel(); off(); L[+b.getAttribute("data-q")][1](); });
    q.querySelector("button").focus();
  }
  function fill(s, o) { return s.replace(/\{(\w)\}/g, function (m, k) { return o[k] === undefined ? m : o[k]; }); }
  function longDay(loc, x, now) { return intl(loc, { weekday: "short", month: "short", day: "numeric", year: x.y === now.y ? undefined : "numeric" }, new Date(x.y, x.mo - 1, x.d, 12)) || p2(x.mo) + "/" + p2(x.d) + "/" + x.y; }
  function said(t, c24, ap) { return c24 ? clock(t, 1) : clock(t).replace(/ [AP]M$/, " " + ap[t.h < 12 ? 0 : 1]); }
  /* "End time, 2:00 AM, is now before Start time, 11:00 PM. Was it the next day?" o: title, start, t, s, base (the day), lang, say, c24, act, done(the day), cancel */
  function nextDay(o) {
    var say = o.say, loc = locale(o.lang), c24 = !!o.c24 || h24(o.lang), ap = halves(loc), now = of(new Date()), d = frame(o, "", say("Was it the next day?")), n = TABPAIR.add(o.base, 1), end = function (v) { d.shut(); if (v) o.done(v); else if (o.cancel) o.cancel(); };
    d.cancel = function () { end(null); };
    question(d, say, say("Was it the next day?"), fill(say("{a}, {b}, is now before {c}, {d}."), { a: o.title, b: said(o.t, c24, ap), c: o.start, d: said(o.s, c24, ap) }), [[fill(say("Yes, {a}"), { a: longDay(loc, n, now) }), function () { end(n); }], [fill(say("No, {a}"), { a: longDay(loc, o.base, now) }), function () { end(o.base); }]]); return d;
  }

  /* ---------- one wheel: a list that scrolls and stops on a line. It goes round, so 12 comes before 1 ---------- */
  function wheel(el, vals, name, copies, changed) {
    var n = vals.length, box = el.querySelector(".tt-roll"), at = 0, line = -1, aim = -1, aimT = 0, restT = 0, down = false, acc = 0;
    box.innerHTML = '<div class="tt-in" aria-hidden="true">' + new Array(copies + 1).join("|").split("").map(function () { return vals.map(function (v) { return '<div class="tt-l">' + esc(v) + "</div>"; }).join(""); }).join("") + "</div>";
    var L = box.firstChild.children;
    box.setAttribute("role", "spinbutton"); box.setAttribute("tabindex", "0"); box.setAttribute("aria-label", name); box.setAttribute("aria-valuemin", "0"); box.setAttribute("aria-valuemax", String(n - 1));
    function hgt() { return L[0].offsetHeight || 0; }
    function mid(i) { return Math.floor(copies / 2) * n + i; }
    function mark(k) { if (L[line]) L[line].classList.remove("on"); line = k; if (L[k]) L[k].classList.add("on"); at = ((k % n) + n) % n; box.setAttribute("aria-valuenow", String(at)); box.setAttribute("aria-valuetext", vals[at]); }
    function jump(k) { aim = -1; clearTimeout(aimT); mark(k); box.scrollTop = k * hgt(); }
    /* go to a line; what is picked changes at once, not when the scrolling ends */
    function glide(k) {
      if (k < 0 || k >= L.length) { jump(mid(at)); k = Math.max(0, Math.min(L.length - 1, line + (k < 0 ? -1 : 1))); }
      mark(k); aim = k; clearTimeout(aimT); var calm = false; try { calm = matchMedia("(prefers-reduced-motion:reduce)").matches; } catch (e) { }
      if (calm || !box.scrollTo) { box.scrollTop = k * hgt(); aim = -1; } else { box.scrollTo({ top: k * hgt(), behavior: "smooth" }); aimT = setTimeout(function () { aim = -1; box.scrollTop = line * hgt(); }, 500); }
      changed();
    }
    function step(d) { glide(line + d); rest(); }
    /* still again: back to the middle of the list, on the same number, so it never runs out */
    function rest() { clearTimeout(restT); restT = setTimeout(function () { if (down || aim >= 0) return rest(); if (copies > 1 && line !== mid(at)) jump(mid(at)); }, 700); }
    box.addEventListener("scroll", function () {
      var h = hgt(); if (!h) return; var k = Math.max(0, Math.min(L.length - 1, Math.round(box.scrollTop / h)));
      if (aim >= 0) { if (k === aim && Math.abs(box.scrollTop - k * h) < 2) { aim = -1; clearTimeout(aimT); } return; }
      if (k !== line) { mark(k); changed(); } rest();
    });
    function hold() { down = true; aim = -1; clearTimeout(aimT); }
    box.addEventListener("touchstart", hold, { passive: true }); ["touchend", "touchcancel"].forEach(function (x) { box.addEventListener(x, function () { down = false; rest(); }, { passive: true }); });
    box.addEventListener("wheel", function (e) { e.preventDefault(); if (!e.deltaY) return; if (acc * e.deltaY < 0) acc = 0; acc += e.deltaY * (e.deltaMode === 1 ? 40 : 1); if (Math.abs(acc) < 40) return; step(acc > 0 ? 1 : -1); acc = 0; }, { passive: false });
    box.addEventListener("click", function (e) { var l = e.target.closest(".tt-l"), k = [].indexOf.call(L, l); if (k >= 0 && k !== line) { glide(k); rest(); } });
    box.addEventListener("keydown", function (e) {
      var d = { ArrowUp: 1, ArrowDown: -1, PageUp: n > 12 ? 10 : 3, PageDown: n > 12 ? -10 : -3 }[e.key];
      if (n === 2 && d) { e.preventDefault(); glide(mid(1 - at)); return; }
      if (d) { e.preventDefault(); step(d); } else if (e.key === "Home" || e.key === "End") { e.preventDefault(); glide(mid(e.key === "Home" ? 0 : n - 1)); }
    });
    el.addEventListener("click", function (e) { var b = e.target.closest("[data-by]"); if (b) { if (n === 2) glide(mid(1 - at)); else step(+b.getAttribute("data-by")); } });
    return { box: box, get: function () { return at; }, set: function (i, soft) { if (soft && i === at) return; jump(mid(i)); }, place: function () { jump(line < 0 ? mid(0) : line); } };
  }

  /* o: title, value, lang, say(words), c24 (the form's theme shows a 24-hour clock), act (the app's colors), done(new value), cancel(),
     pair: the Date field it follows {name, day {y,mo,d} or null, start {name, t} or null, set (can its day be changed from here)}; done(value, day) with a day when the Date field has to change too,
     face "clock" to open on the clock (rt_clock.js), keep(face) when someone switches */
  function open(o) {
    var say = o.say || function (s) { return s; }, loc = locale(o.lang), c24 = !!o.c24 || h24(o.lang), ap = halves(loc), now = of(new Date()), was = read(o.value), t = was || of(new Date()), own = was, touched = false, over = false, P = o.pair || null, base = null, off = 0, known = false, F = null;
    if (P) { var st = P.start && P.start.t; base = P.day || (st && P.start.dated ? st : was || t); if (st && was) { off = TABPAIR.after({ s: 1 }, base, was, st); known = early(was); } if (!was) t = TABPAIR.join(base, t); }
    /* a time before its start: the same day, or the day after? */
    function early(x) { return !!P && !!P.start && !!P.start.t && TABPAIR.tod(x) < TABPAIR.tod(P.start.t); }
    function dayFor(x) { return P ? (early(x) && off ? TABPAIR.add(base, 1) : base) : x; }
    function at(h, mi) { var x = { y: t.y, mo: t.mo, d: t.d, h: h, mi: mi }; return P ? TABPAIR.join(dayFor(x), x) : x; }
    var like = c24 ? "15:30" : "3:30 PM", id = "tt" + Math.random().toString(36).slice(2, 8);
    function col(k) { return '<div class="tt-w tt-w' + k + '"><button type="button" class="tt-ar" tabindex="-1" data-by="1" aria-hidden="true">&#9650;</button><div class="tt-roll"></div><button type="button" class="tt-ar" tabindex="-1" data-by="-1" aria-hidden="true">&#9660;</button></div>'; }
    var d = frame(o, '<div class="tt-top"><div class="tt-t"><b>' + esc(o.title || say("Type the time")) + '</b><span class="tt-now"></span></div><button type="button" class="tt-x" data-k="x" aria-label="' + esc(say("Cancel")) + '">&#215;</button></div>' +
      '<div class="tt-ws" dir="ltr"><div class="tt-band"></div>' + col("h") + '<span class="tt-c">:</span>' + col("m") + (c24 ? "" : col("a")) + "</div>" +
      '<div class="tt-ty"><input type="text" id="' + id + '" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" maxlength="14" aria-label="' + esc(say("Type the time")) + '" aria-describedby="' + id + 'e" placeholder="' + esc(say("or type it, like") + " " + like) + '"><div class="tt-e" id="' + id + 'e" role="alert"></div></div>' +
      (P ? '<div class="tt-pr"><p class="tt-note"></p><button type="button" class="tt-nx" data-nx="1" hidden>' + esc(say("The next day")) + "</button></div>" : '<div class="tt-dl" id="' + id + 'd">' + esc(say("Which day?")) + '</div><div class="tt-ds" role="group" aria-labelledby="' + id + 'd"><button type="button" data-day="-1">' + esc(rel(loc, -1, "Yesterday", say)) + '</button><button type="button" data-day="0">' + esc(rel(loc, 0, "Today", say)) + '</button><label class="tt-o"><span></span><input type="date" aria-label="' + esc(say("Another day")) + '"></label></div><p class="tt-note">' + esc(say("The date is saved with the time, even when only the time shows.")) + "</p>") +
      '<div class="tt-bs"><button type="button" class="tt-cl" data-k="clear">' + esc(say("Clear")) + '</button><button type="button" class="tt-n" data-k="now">' + esc(say("Now")) + '</button><button type="button" class="tt-d" data-k="done">' + esc(say("Done")) + "</button></div>", o.title || say("Type the time"));
    var inp = d.querySelector(".tt-ty input"), err = d.querySelector(".tt-e"), other = d.querySelector(".tt-o input"), W = {}, nx = d.querySelector(".tt-nx");
    var seq = function (n, f) { var a = []; for (var i = 0; i < n; i++) a.push(f(i)); return a; };
    function rolled() { inp.value = ""; bad(false); take(); }
    W.h = wheel(d.querySelector(".tt-wh"), seq(c24 ? 24 : 12, function (i) { return c24 ? p2(i) : String(i || 12); }), say("Hour"), c24 ? 7 : 11, rolled);
    W.m = wheel(d.querySelector(".tt-wm"), seq(60, p2), say("Minute"), 7, rolled);
    if (!c24) W.a = wheel(d.querySelector(".tt-wa"), ap, say("AM or PM"), 1, rolled);
    function put() { W.h.set(c24 ? t.h : t.h % 12, 1); W.m.set(t.mi, 1); if (W.a) W.a.set(t.h < 12 ? 0 : 1, 1); }
    function take() { touched = true; t = at(W.h.get() + (W.a && W.a.get() ? 12 : 0), W.m.get()); show(); }
    function bad(on) { err.textContent = on ? say("That isn't a time. Type it like") + " " + like : ""; if (on) inp.setAttribute("aria-invalid", "true"); else inp.removeAttribute("aria-invalid"); }
    function days() { return [day(shift(now, -1)), day(now)]; }
    function long(x) { return longDay(loc, x, now); }
    function show() {
      var D = days(), k = day(t), i = D.indexOf(k); d.querySelector(".tt-now").textContent = long(t) + ", " + said(t, c24, ap); if (F) F.show();
      if (P) { d.querySelector(".tt-note").textContent = P.day ? fill(say("The date is saved with the time. It comes from {a}."), { a: P.name }) : fill(say("{a} is empty, so {b} is saved for now. It changes when {a} is filled in."), { a: P.name, b: long(base) }); nx.hidden = !(early(t) && (known || off)); nx.setAttribute("aria-pressed", String(!!off)); return; }
      [].forEach.call(d.querySelectorAll("[data-day]"), function (b) { var on = +b.getAttribute("data-day") === i - 1 && i >= 0; b.setAttribute("aria-pressed", String(on)); });
      other.parentNode.classList.toggle("on", i < 0); other.parentNode.firstChild.textContent = i < 0 ? long(t) : say("Another day"); other.value = t.y + "-" + p2(t.mo) + "-" + p2(t.d);
    }
    function to(x) { touched = true; t = { y: x.y, mo: x.mo, d: x.d, h: t.h, mi: t.mi }; show(); }
    function key() { var x = typed(inp.value, c24 ? null : t.h >= 12, ap); if (!x) return false; if (x.h !== t.h || x.mi !== t.mi) { touched = true; t = at(x.h, x.mi); put(); show(); } touched = true; return true; }
    function end(v, x) { if (over) return; over = true; d.shut(); if (v === null) { if (o.cancel) o.cancel(); } else if (o.done) o.done(v, x); }
    /* the time is right; is the day? Asked once: a time that was already saved before its start has its answer */
    function ready(x, day0) {
      var b = day0 || base; if (!early(x) || (known && !day0 && x === t)) return end(text(x), day0); var n = TABPAIR.add(b, 1);
      question(d, say, say("Was it the next day?"), fill(say("{a} is before {b}, which is {c}."), { a: said(x, c24, ap), b: P.start.name, c: said(P.start.t, c24, ap) }), [[fill(say("Yes, {a}"), { a: long(n) }), function () { end(text(TABPAIR.join(n, x)), day0); }], [fill(say("No, {a}"), { a: long(b) }), function () { end(text(TABPAIR.join(b, x)), day0); }]], function () { });
    }
    function finish() { if (inp.value.trim() && !key()) { bad(true); inp.focus(); return; } if (own && !touched) end(String(o.value)); else if (P) ready(t); else end(text(t)); }
    /* Now, with a Date field that says another day: which of the two is it? */
    function stampNow() {
      var n = of(new Date()); if (!P || day(n) === day(base)) return P ? ready(n, null) : end(text(n)); if (!P.day) return end(text(n)); var gap = TABPAIR.num(n) - TABPAIR.num(P.day), same = TABPAIR.join(P.day, n), L = [];
      if (gap === 1 && early(n)) L = [[fill(say("{a}, the next day"), { a: long(n) }), function () { end(text(n)); }], [long(P.day), function () { end(text(same)); }]];
      else { L = [[fill(say("Keep {a}"), { a: long(P.day) }), function () { ready(same, null); }]]; if (P.set) L.push([fill(say("Change {a} to {b}"), { a: P.name, b: long(n) }), function () { ready(n, { y: n.y, mo: n.mo, d: n.d }); }]); }
      question(d, say, say("Which date goes with it?"), fill(say("It is {a} now, but {b} is {c}."), { a: long(n), b: P.name, c: long(P.day) }), L, function () { });
    }
    d.cancel = function () { end(null); };
    inp.addEventListener("input", function () { bad(false); key(); });
    inp.addEventListener("change", function () { if (!over && inp.value.trim() && !key()) bad(true); });
    if (other) other.addEventListener("change", function () { var m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(other.value); if (m && +m[1] > 1899) to({ y: +m[1], mo: +m[2], d: +m[3] }); else show(); });
    if (other) other.parentNode.addEventListener("click", function (e) { if (typeof other.showPicker === "function") { try { other.showPicker(); e.preventDefault(); } catch (er) { } } });
    d.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return; var k = b.getAttribute("data-k");
      if (b.hasAttribute("data-day")) { now = of(new Date()); to(shift(now, +b.getAttribute("data-day"))); }
      else if (k === "x") d.cancel(); else if (k === "clear") end(""); else if (k === "now") stampNow(); else if (b.hasAttribute("data-nx")) { off = off ? 0 : 1; known = true; touched = true; t = at(t.h, t.mi); show(); } else if (k === "done") finish();
    });
    d.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && !e.isComposing && (e.target === inp || turns(e.target))) { e.preventDefault(); finish(); return; }
      /* a number pressed on a wheel goes in the box, as in any time box */
      if (/^\d$/.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey && turns(e.target)) { e.preventDefault(); inp.value = e.key; inp.focus(); key(); }
    });
    function turns(x) { return !!x.closest && !!x.closest(".tt-roll,.tk-hand"); }
    function place() { [W.h, W.m, W.a].forEach(function (w) { if (w) w.place(); }); }
    put(); place();
    /* the clock face (rt_clock.js): a second way to turn the same time */
    if (typeof TABCLOCK !== "undefined") F = TABCLOCK.join(d, { c24: c24, ap: ap, say: say, face: o.face, keep: o.keep, get: function () { return t; }, set: function (h, mi) { inp.value = ""; bad(false); touched = true; t = at(h, mi); put(); show(); }, place: place });
    show(); touched = false;
    if (F && F.on()) F.focus(); else try { W.h.box.focus({ preventScroll: true }); } catch (e) { }
    return d;
  }
  /* a field locked to now: the first tap writes the time; a later one asks, so a stray tap doesn't lose when it was done */
  function stamp(o) {
    var say = o.say || function (s) { return s; }, put = function () { o.done(text(of(new Date()))); }; if (String(o.value === undefined || o.value === null ? "" : o.value).trim() === "") { put(); return null; }
    var was = read(o.value), loc = locale(o.lang), shown = was ? clock(was, !!o.c24 || h24(o.lang)) : String(o.value), d = frame(o, '<div class="tt-top"><div class="tt-t"><b>' + esc(o.title || say("Replace the time?")) + "</b></div></div><p>" + esc(say("Saved time") + ": " + (was ? (intl(loc, { weekday: "short", month: "short", day: "numeric" }, new Date(was.y, was.mo - 1, was.d, 12)) + ", ").replace(/^, /, "") : "") + shown) + "</p><p>" + esc(say("This time can't be edited. You can only set it to the time now.")) + '</p><div class="tt-bs"><button type="button" class="tt-n" data-k="now">' + esc(say("Use the time now")) + '</button><button type="button" class="tt-d" data-k="x">' + esc(say("Keep it")) + "</button></div>", say("Replace the time?"));
    d.cancel = function () { d.shut(); if (o.cancel) o.cancel(); };
    d.addEventListener("click", function (e) { var b = e.target.closest("[data-k]"); if (!b) return; if (b.getAttribute("data-k") === "x") return d.cancel(); d.shut(); put(); });
    d.querySelector(".tt-d").focus(); return d;
  }

  /* ---------- the field itself: reached with Tab, opened with Enter or the space bar ---------- */
  function marks(root, cmds, label) {
    [].forEach.call(root.querySelectorAll(".cell[data-ci]"), function (x) { var c = cmds[+x.getAttribute("data-ci")]; if (!is(c) || c.readonly === "Y" || x.classList.contains("ro")) return; var b = x.querySelector("[data-ed]"); if (!b) return;
      b.setAttribute("data-tt", "1"); b.setAttribute("tabindex", "0"); b.setAttribute("role", "button"); b.setAttribute("aria-haspopup", "dialog"); b.setAttribute("aria-label", label(c) + ": " + b.textContent.replace(/\s+/g, " ").trim()); });
  }
  function keyTap(e) { var t = e.target; if ((e.key !== "Enter" && e.key !== " ") || !t || !t.getAttribute || !t.getAttribute("data-tt")) return false; e.preventDefault(); t.click(); return true; }
  /* which Time field has the keyboard, to give it back once the page is drawn again */
  function at(root) { var g = document.activeElement, c = g && g.getAttribute && g.getAttribute("data-tt") && root.contains(g) && g.closest(".cell[data-ci]"); return c ? [c.getAttribute("data-ci"), c.getAttribute("data-row")] : null; }
  function back(root, w) { if (w) [].forEach.call(root.querySelectorAll('.cell[data-ci="' + w[0] + '"]'), function (c) { var b = c.querySelector("[data-tt]"); if (b && c.getAttribute("data-row") === w[1]) try { b.focus({ preventScroll: true }); } catch (e) { } }); }

  return { WORDS: WORDS, is: is, locked: locked, read: read, typed: typed, text: text, of: of, h24: h24, locale: locale, open: open, stamp: stamp, nextDay: nextDay, intl: intl, marks: marks, key: keyTap, at: at, back: back };
})();

/* ============================================================
   A Time field and the Date field it goes with (Eighteen67 Apps). Inspection time follows Inspection date: the time takes its day from the
   Date field, so the two can't disagree. settings.datefield names the Date field, settings.startfield the time it comes after
   (End time after Start time), so a time past midnight can be the next day. Both are written by the builder (e127_timeclock.js);
   a form without them works as it always did. A time that is locked to now keeps the day it was stamped, whatever the Date field says.
   Used by the finished app (rt_app.js) and by Test mode. Nothing here changes a record that is only opened: a time moves when its
   Date field changes while the record is open.
   ============================================================ */
var TABPAIR = (function () {
  "use strict";
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  /* the day in a Date field: MM/DD/YYYY or YYYY-MM-DD, with or without a time after it */
  function day(v) {
    var s = String(v === undefined || v === null ? "" : v).trim(), m = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(s), y; if (m) y = [+m[1], +m[2], +m[3]]; else if ((m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})/.exec(s))) y = [+m[3], +m[1], +m[2]]; else return null;
    var D = new Date(y[0], y[1] - 1, y[2], 12); return D.getFullYear() === y[0] && D.getMonth() === y[1] - 1 && D.getDate() === y[2] ? { y: y[0], mo: y[1], d: y[2] } : null;
  }
  function num(t) { return Math.round(Date.UTC(t.y, t.mo - 1, t.d) / 864e5); }
  function add(t, n) { var D = new Date(t.y, t.mo - 1, t.d + n, 12); return { y: D.getFullYear(), mo: D.getMonth() + 1, d: D.getDate() }; }
  function tod(t) { return t.h * 60 + t.mi; }
  function hasDay(v) { return !!day(v); }
  function join(d, t) { return { y: d.y, mo: d.mo, d: d.d, h: t.h, mi: t.mi }; }

  /* the pairs in a form. groupOf(name): the repeating list a field sits in, or nothing. A time in a list may follow a date in its own row or one outside every list */
  function plan(cmds, groupOf) {
    var by = {}, L = []; (cmds || []).forEach(function (c) { if (c && c.cmd === "field" && c.groupPath) by[c.groupPath] = c; });
    (cmds || []).forEach(function (c) {
      if (!TABTIME.is(c) || TABTIME.locked(c)) return; var s = c.settings || {}, d = by[s.datefield], st = by[s.startfield], g = groupOf(c.groupPath) || "", near = function (x) { var h = x && (groupOf(x.groupPath) || ""); return !!x && x !== c && (h === g || h === ""); };
      if (!near(d) || d.type !== "date") return; if (!near(st) || !TABTIME.is(st)) st = null;
      L.push({ t: c, d: d, s: st, g: g, dg: groupOf(d.groupPath) || "", sg: st ? groupOf(st.groupPath) || "" : "" });
    });
    return L;
  }
  function of(L, c) { return L.filter(function (p) { return p.t === c || p.t.groupPath === c.groupPath; })[0] || null; }
  function val(o, c) { var v = o && c ? o[c.groupPath] : ""; return v === undefined || v === null ? "" : v; }

  /* was this time saved as the day after? Only a time that is earlier than its start can be */
  function after(p, base, t, s) { return p.s && s && t && base && tod(t) < tod(s) && num(t) - num(base) === 1 ? 1 : 0; }

  /* Date fields as they were when the page was last drawn, by record and by row. The first look only remembers */
  function watch() { return typeof WeakMap === "function" ? new WeakMap() : null; }
  /* L the pairs, data the record, mem from watch(). Moves the times whose Date field changed since the last look, and says which: [{c, row, old}] */
  function follow(L, data, mem) {
    var out = [], todo = []; if (!mem || !data || !L.length) return out;
    var rows = function (g) { return Array.isArray(data[g]) ? data[g].map(function (r, i) { return { an: g, i: i, r: r }; }).filter(function (x) { return x.r && typeof x.r === "object"; }) : []; };
    var done = {}; L.forEach(function (p) { var k = p.d.groupPath; if (done[k]) return; done[k] = 1;
      (p.dg ? rows(p.dg) : [null]).forEach(function (row) {
        var o = row ? row.r : data, was = mem.get(o), now = String(val(o, p.d)); if (!was) mem.set(o, was = {}); if (!(k in was)) { was[k] = now; return; } if (was[k] === now) return;
        var from = day(was[k]), to = day(now); was[k] = now; if (!to || (from && num(from) === num(to))) return;
        L.forEach(function (q) { if (q.d.groupPath !== k) return; (q.g ? (row ? [row] : rows(q.g)) : [null]).forEach(function (r) {
          var x = r ? r.r : data, v = val(x, q.t), t = hasDay(v) && TABTIME.read(v); if (!t) return; var s = q.s && TABTIME.read(val(q.sg ? x : data, q.s)), base = from || (s && hasDay(val(q.sg ? x : data, q.s)) ? s : null);
          var nv = TABTIME.text(join(add(to, after(q, base, t, s)), t)); if (nv !== String(v)) todo.push([x, q.t, nv, r, v]);
        }); });
      });
    });
    todo.forEach(function (x) { x[0][x[1].groupPath] = x[2]; out.push({ c: x[1], row: x[3], old: x[4] }); }); return out;
  }

  /* a start time that changed: the times after it that now come before it, or no longer do. ask: a list to go through one by one; the others are set right away */
  function starts(L, c, data, row, old) {
    var r = { set: [], ask: [] }, now = TABTIME.read(val(row && (L.some(function (p) { return p.s && p.s.groupPath === c.groupPath && p.sg; })) ? row.r : data, c)), was = TABTIME.read(old); if (!now) return r;
    L.forEach(function (p) {
      if (!p.s || p.s.groupPath !== c.groupPath || (p.g && !row)) return; var x = p.g ? row.r : data, v = val(x, p.t), t = hasDay(v) && TABTIME.read(v); if (!t) return;
      var base = day(val(p.dg ? x : data, p.d)) || (hasDay(old) ? was : null) || t, had = !!was && tod(t) < tod(was), has = tod(t) < tod(now), nx = after(p, base, t, was || now);
      if (has && !had) r.ask.push({ p: p, x: x, row: p.g ? row : null, t: t, s: now, base: base }); else if (!has && nx) r.set.push({ c: p.t, x: x, row: p.g ? row : null, v: TABTIME.text(join(base, t)) });
    });
    return r;
  }

  return { day: day, num: num, add: add, tod: tod, plan: plan, of: of, val: val, after: after, watch: watch, follow: follow, starts: starts, hasDay: hasDay, join: join, pad: pad };
})();

/* ============================================================
   The clock face in the time editor (Eighteen67 Apps), and the small date beside a time that isn't today's.
   rt_time.js opens the window and keeps the time; join() puts a button in it that changes the wheels for a clock with two hands to
   drag. A tap on a number sets the hour, a tap on the edge the minute. Which of the two opens first: what this person used last in
   this app, or else what the app's maker picked (cfg.face). day() is what a look that shows only the time gets beside it.
   ============================================================ */
var TABCLOCK = (function () {
  "use strict";
  Object.assign(TABTIME.WORDS.es, { "Clock": "Reloj", "Wheels": "Ruedas", "Clock face": "Esfera del reloj" });
  Object.assign(TABTIME.WORDS.fr, { "Clock": "Horloge", "Wheels": "Molettes", "Clock face": "Cadran" });
  function esc(s) { return String(s === undefined || s === null ? "" : s).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); }
  function p2(n) { return (n < 10 ? "0" : "") + n; }
  function mod(n, m) { return ((n % m) + m) % m; }
  var ICON = { clock: '<circle cx="10" cy="10" r="7.5"/><path d="M10 5.5V10l3 2"/>', wheels: '<path d="M3 10h14M6 5h8M6 15h8"/>' };
  /* the face is 240 across, the middle at 0,0. Numbers at NR, the minute marks and the minute hand's knob at the edge, so the knob never covers a number */
  var NR = 82, NI = 57, MK = 105, HK = 54, HK24 = 34, EDGE = 95;
  function xy(deg, r) { var a = deg * Math.PI / 180; return [Math.round(Math.sin(a) * r * 100) / 100, Math.round(-Math.cos(a) * r * 100) / 100]; }

  function drawn(c24, say) {
    var h = "", i, p, q; for (i = 0; i < 60; i++) { p = xy(i * 6, i % 5 ? 112 : 108); q = xy(i * 6, 116); h += '<line class="tk-t' + (i % 5 ? "" : " five") + '" x1="' + p[0] + '" y1="' + p[1] + '" x2="' + q[0] + '" y2="' + q[1] + '"/>'; }
    for (i = 0; i < 12; i++) { p = xy(i * 30, NR); h += '<text class="tk-n" data-h="' + i + '" x="' + p[0] + '" y="' + p[1] + '" dy=".35em">' + (c24 ? p2(i) : i || 12) + "</text>"; if (c24) { p = xy(i * 30, NI); h += '<text class="tk-n in" data-h="' + (i + 12) + '" x="' + p[0] + '" y="' + p[1] + '" dy=".35em">' + (i + 12) + "</text>"; } }
    function hand(k, name, r, len, most) { return '<g class="tk-hand tk-' + k + '" data-hand="' + k + '" tabindex="0" role="slider" aria-label="' + esc(name) + '" aria-valuemin="0" aria-valuemax="' + most + '"><line class="tk-l" x1="0" y1="12" x2="0" y2="' + -(len - r) + '"/><circle class="tk-o" cx="0" cy="' + -len + '" r="' + (r + 4) + '"/><circle class="tk-k" cx="0" cy="' + -len + '" r="' + r + '"/>' + (k === "m" ? '<text class="tk-kt" x="0" y="0"></text>' : "") + "</g>"; }
    return '<svg class="tk-s" viewBox="-120 -120 240 240" role="group" aria-label="' + esc(say("Clock face")) + '"><circle class="tk-c" cx="0" cy="0" r="118"/><g aria-hidden="true">' + h + "</g>" + hand("h", say("Hour"), 10, c24 ? HK24 : HK, c24 ? 23 : 11) + hand("m", say("Minute"), 12, MK, 59) + '<circle class="tk-p" cx="0" cy="0" r="5"/></svg>';
  }

  /* d: the time window. o: c24, ap (the words for AM and PM), say, face, keep(face), get(), set(hour, minute), place() (the wheels, after they were hidden) */
  function join(d, o) {
    var say = o.say, c24 = o.c24, ws = d.querySelector(".tt-ws"), box = d.querySelector(".tt-box"), top = d.querySelector(".tt-top"), on = false, k = null, svg = null, H, M;
    var b = document.createElement("button"); b.type = "button"; b.className = "tk-sw"; top.insertBefore(b, top.querySelector(".tt-x"));
    function label() { b.innerHTML = '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICON[on ? "wheels" : "clock"] + "</svg><span>" + esc(say(on ? "Wheels" : "Clock")) + "</span>"; }
    function make() {
      k = document.createElement("div"); k.className = "tk"; k.setAttribute("dir", "ltr");
      k.innerHTML = '<div class="tk-r"><span class="tk-d" aria-hidden="true"></span><span class="tk-a" role="group" aria-label="' + esc(say(c24 ? "Hour" : "AM or PM")) + '">' + (c24 ? ["00-11", "12-23"] : o.ap).map(function (w, i) { return '<button type="button" data-half="' + i + '">' + esc(w) + "</button>"; }).join("") + "</span></div>" + drawn(c24, say);
      ws.parentNode.insertBefore(k, ws.nextSibling); svg = k.querySelector("svg"); H = k.querySelector(".tk-h"); M = k.querySelector(".tk-m");
      k.addEventListener("click", function (e) { var h = e.target.closest("[data-half]"); if (h) { var t = o.get(); o.set(t.h % 12 + 12 * +h.getAttribute("data-half"), t.mi); } });
      svg.addEventListener("pointerdown", down); svg.addEventListener("pointermove", move); ["pointerup", "pointercancel", "lostpointercapture"].forEach(function (n) { svg.addEventListener(n, up); });
      svg.addEventListener("keydown", keys);
    }
    function show() {
      if (!on || !k) return; var t = o.get(), ha = (t.h % 12) * 30 + t.mi / 2, ma = t.mi * 6, half = t.h < 12 ? 0 : 1, p = xy(ma, MK);
      H.setAttribute("aria-valuenow", String(c24 ? t.h : t.h % 12)); H.setAttribute("aria-valuetext", c24 ? p2(t.h) : (t.h % 12 || 12) + " " + o.ap[half]); M.setAttribute("aria-valuenow", String(t.mi)); M.setAttribute("aria-valuetext", p2(t.mi));
      [].forEach.call(H.querySelectorAll("line,circle"), function (x) { x.setAttribute("transform", "rotate(" + ha + ")"); }); [].forEach.call(M.querySelectorAll("line,circle"), function (x) { x.setAttribute("transform", "rotate(" + ma + ")"); });
      var kt = M.querySelector(".tk-kt"); kt.textContent = p2(t.mi); kt.setAttribute("x", p[0]); kt.setAttribute("y", p[1]); kt.setAttribute("dy", ".35em");
      k.querySelector(".tk-d").textContent = (c24 ? p2(t.h) : t.h % 12 || 12) + ":" + p2(t.mi);
      [].forEach.call(k.querySelectorAll("[data-half]"), function (x) { x.setAttribute("aria-pressed", String(+x.getAttribute("data-half") === half)); });
      [].forEach.call(k.querySelectorAll(".tk-n"), function (x) { var h = +x.getAttribute("data-h"); x.classList.toggle("on", c24 ? h === t.h : h === t.h % 12); x.classList.toggle("dim", c24 && (h < 12 ? 0 : 1) !== half); });
    }

    /* ---------- turning ---------- */
    /* the minute hand carries the hour with it, as on a real clock: past 12 forwards is the next hour, back over 12 the one before. The day stays */
    function minutes(m, carry) { var t = o.get(), h = t.h; if (carry) { if (m - t.mi < -30) h++; else if (m - t.mi > 30) h--; } if (m !== t.mi || h !== t.h) o.set(mod(h, 24), m); }
    /* the hour hand does what the hour wheel does: AM or PM stays as picked, and a 24-hour clock goes on from 11 to 12 */
    function hour(x) { var t = o.get(), was = t.h % 12, half = t.h < 12 ? 0 : 1; if (c24 && x - was < -6 || c24 && x - was > 6) half = 1 - half; if (x !== was) o.set(x + 12 * half, t.mi); }
    var g = null; /* the drag under way: id, hand, turn (how far the finger was from the hand), at, moved */
    function spot(e) { var r = svg.getBoundingClientRect(), s = (r.width || 240) / 240, x = (e.clientX - r.left - (r.width || 240) / 2) / s, y = (e.clientY - r.top - (r.height || 240) / 2) / s; return { x: x, y: y, s: s, r: Math.sqrt(x * x + y * y), a: mod(Math.atan2(x, -y) * 180 / Math.PI, 360) }; }
    function angle(w) { var t = o.get(); return w === "h" ? (t.h % 12) * 30 + t.mi / 2 : t.mi * 6; }
    function gap(p, w) { /* from the finger to the hand, tip to middle */ var len = w === "h" ? c24 ? HK24 : HK : MK, a = xy(angle(w), len), f = Math.max(0, Math.min(1, (p.x * a[0] + p.y * a[1]) / (len * len))), dx = p.x - a[0] * f, dy = p.y - a[1] * f; return Math.sqrt(dx * dx + dy * dy); }
    function diff(a, b) { return mod(a - b + 180, 360) - 180; }
    function number(p) { var n = null; [].forEach.call(svg.querySelectorAll(".tk-n"), function (x) { var h = +x.getAttribute("data-h"), c = xy((h % 12) * 30, h > 11 ? NI : NR), dx = p.x - c[0], dy = p.y - c[1], q = Math.sqrt(dx * dx + dy * dy); if (q < (c24 ? 14 : 19) && (!n || q < n[1])) n = [h, q]; }); return n && n[0]; }
    function down(e) {
      if (g || e.button > 0) return; e.preventDefault(); var p = spot(e), near = 24 / p.s, len = c24 ? HK24 : HK, a = gap(p, "h"), b = gap(p, "m"), w;
      /* where both hands are under the finger, the short one is the one near the middle */
      if (a <= near && b <= near) w = p.r < len + 16 ? "h" : "m"; else if (a <= near || b <= near) w = a <= b ? "h" : "m"; else if (p.r >= EDGE) w = "edge"; else w = Math.abs(diff(p.a, angle("h"))) < Math.abs(diff(p.a, angle("m"))) ? "h" : "m";
      g = { id: e.pointerId, w: w === "edge" ? "m" : w, turn: w === "edge" ? 0 : diff(p.a, angle(w)), x: e.clientX, y: e.clientY, moved: false, edge: w === "edge", first: w === "edge" };
      try { svg.setPointerCapture(e.pointerId); } catch (er) { } (g.w === "h" ? H : M).focus({ preventScroll: true }); k.classList.add("tk-on");
    }
    function move(e) {
      if (!g || e.pointerId !== g.id) return; if (!g.moved && Math.abs(e.clientX - g.x) + Math.abs(e.clientY - g.y) < 5) return; g.moved = true; var p = spot(e); if (p.r < 9) return; /* over the middle any angle is a guess */
      var a = mod(p.a - g.turn, 360); if (g.w === "m") { minutes(Math.round(a / 6) % 60, !g.first); g.first = false; } else hour(mod(Math.round((a - o.get().mi / 2) / 30), 12));
    }
    function up(e) {
      if (!g || e.pointerId !== g.id) return; var q = g; g = null; k.classList.remove("tk-on"); try { svg.releasePointerCapture(q.id); } catch (er) { } if (q.moved || e.type !== "pointerup") return;
      /* a tap: a number is the hour, the edge the minute */
      var p = spot(e), n = number(p), t = o.get(); if (n !== null) { H.focus({ preventScroll: true }); o.set(c24 ? n : n + (t.h < 12 ? 0 : 12), t.mi); } else if (p.r >= EDGE) minutes(Math.round(p.a / 6) % 60, false);
    }
    function keys(e) {
      var w = e.target.closest && e.target.closest(".tk-hand"), n = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1, PageUp: 10, PageDown: -10 }[e.key], t = o.get(); if (!w || e.ctrlKey || e.metaKey || e.altKey) return; w = w.getAttribute("data-hand");
      if (n) { e.preventDefault(); if (w === "m") { var x = t.h * 60 + t.mi + n; o.set(mod(Math.floor(x / 60), 24), mod(x, 60)); } else { n = Math.abs(n) === 10 ? n * 0.3 : n; o.set(c24 ? mod(t.h + n, 24) : mod(t.h + n, 12) + (t.h < 12 ? 0 : 12), t.mi); } }
      else if (e.key === "Home" || e.key === "End") { e.preventDefault(); var z = e.key === "End"; if (w === "m") o.set(t.h, z ? 59 : 0); else o.set(c24 ? z ? 23 : 0 : (z ? 11 : 0) + (t.h < 12 ? 0 : 12), t.mi); }
    }

    function turn(to, said) { on = to; if (on && !k) make(); ws.hidden = on; if (k) k.hidden = !on; box.classList.toggle("tk-box", on); label(); if (on) show(); else o.place(); if (said && o.keep) o.keep(on ? "clock" : "wheels"); }
    b.addEventListener("click", function () { turn(!on, true); });
    turn(o.face === "clock", false);
    return { show: show, on: function () { return on; }, focus: function () { try { H.focus({ preventScroll: true }); } catch (e) { } }, turn: turn };
  }

  /* ---------- the date beside a time that isn't today's ----------
     v the saved value, html what the look drew, lang, again(value) draws the look for another value, own the day that shows beside it already (its Date field's).
     A look that shows the date itself draws something else for another day, and is left as it is */
  function words(h) { return String(h === undefined || h === null ? "" : h).replace(/<style[\s\S]*?<\/style>|<[^>]*>/gi, " ").replace(/&nbsp;|\s+/g, " ").trim(); }
  function day(v, html, lang, again, own) {
    if (!html || !TABPAIR.hasDay(v)) return html; var t = TABTIME.read(v), n = TABTIME.of(new Date()); if (!t || TABPAIR.num(t) === TABPAIR.num(own || n)) return html;
    var x = TABPAIR.join(TABPAIR.add(t, t.d < 15 ? 45 : -45), t), alt = null; try { alt = again(TABTIME.text(x)); } catch (e) { return html; } if (alt === null || words(alt) !== words(html)) return html;
    var s = TABTIME.intl(TABTIME.locale(lang), { month: "short", day: "numeric", year: t.y === n.y ? undefined : "numeric" }, new Date(t.y, t.mo - 1, t.d, 12)) || p2(t.mo) + "/" + p2(t.d) + "/" + t.y, small = /^\s*<(span|svg|b|strong)\b|^\s*<div[^>]*display:\s*inline|^[^<]/i.test(html);
    return '<div class="tt-by' + (small ? "" : " wide") + '"><div class="tt-bl">' + html + '</div><span class="tt-bd">' + esc(s) + "</span></div>";
  }
  /* the Friendly look: it said Today for every date. Now Today, Yesterday or Tomorrow when that is so, and the date otherwise; no time for a date that has none */
  function friendly(v) {
    var o = v instanceof Date ? TABTIME.of(v) : TABTIME.read(v), d = o || TABPAIR.day(v), n = TABTIME.of(new Date()); if (!d) return String(v === undefined || v === null ? "" : v);
    var k = TABPAIR.num(d) - TABPAIR.num(n), w = { "-1": "Yesterday", "0": "Today", "1": "Tomorrow" }[k] || TABTIME.intl(TABTIME.locale("en"), { weekday: "short", month: "short", day: "numeric", year: d.y === n.y ? undefined : "numeric" }, new Date(d.y, d.mo - 1, d.d, 12)); return o ? w + (/^[A-Z][a-z]+$/.test(w) ? " " : ", ") + TPL.BUILTINS.dateToFormat(new Date(o.y, o.mo - 1, o.d, o.h, o.mi), "h:mm AM") : w;
  }
  if (typeof TPL !== "undefined" && TPL.BUILTINS) TPL.BUILTINS.dateToFriendly = friendly;
  return { join: join, day: day, friendly: friendly };
})();

/* ---------- the watermark behind the pages ----------
   cfg.wm is made by the builder (e118_watermark.js) and holds what it takes to draw it, nothing to work out here:
     img an address of a picture, lay "rep" | "one" | "corner", w and h one tile's size, tilt, op how strong, pop how strong on paper,
     dk {op, img} the same for a dark page (a theme in the dark, see e119_themes.js),
     home and menu false = not on the records screen or the main menu, pr false = not on paper, st "draft" | "conf" a word across printed pages.
   A page is left out when its pageStart has _wmoff. The layer sits behind everything, takes no taps and is skipped by screen readers.
   The builder's preview and its printed copies use the same layer(). */
var TABMARK = (function () {
  var WORD = { draft: { en: "DRAFT", es: "BORRADOR", fr: "BROUILLON" }, conf: { en: "CONFIDENTIAL", es: "CONFIDENCIAL", fr: "CONFIDENTIEL" } };
  function num(v, d) { v = +v; return isFinite(v) && v > 0 ? v : d; }
  function safe(u) { return /^data:image\/(svg\+xml|png|jpeg|webp)[;,][^"\\<>]*$/.test(u || "") ? u : ""; }
  function layer(w, cls, at) {
    var u = w && safe(w.img), lay = w && (w.lay === "one" || w.lay === "corner") ? w.lay : "rep"; if (!u) return "";
    return '<div class="ta-wm ' + lay + (w.tilt ? " tilt" : "") + (cls ? " " + cls : "") + '" aria-hidden="true"' + (at ? ' style="' + at + '"' : "") + ">" + (w.dk ? one(w.op, u, "lt") + one(w.dk.op, safe(w.dk.img) || u, "dk") : one(w.op, u)) + "</div>";
    function one(op, u, c) { return "<i" + (c ? ' class="' + c + '"' : "") + ' style="opacity:' + Math.min(1, num(op, 0.1)) + ";background-image:url(&quot;" + u.replace(/&/g, "&amp;") + "&quot;)" + (lay === "rep" ? ";background-size:" + num(w.w, 40) + "px " + num(w.h, 40) + "px" : "") + '"></i>'; }
  }
  function word(k, lang) { var x = WORD[k]; return x ? x[String(lang || "en").slice(0, 2)] || x.en : ""; }
  function stamp(k, lang) { var t = word(k, lang); return t ? '<div class="ta-wmst" aria-hidden="true"><b style="font-size:' + (t.length > 9 ? 13 : 21) + 'vmin">' + t + "</b></div>" : ""; }
  /* the layer for a page that is printed on its own (a paper copy, a certificate, a list), with the styles it needs */
  var CSS = "body{background:transparent!important}.ta-wm{position:fixed;top:0;right:0;bottom:0;left:0;z-index:-1;overflow:hidden;pointer-events:none;-webkit-print-color-adjust:exact;print-color-adjust:exact}.ta-wm i{position:absolute;display:block;top:0;right:0;bottom:0;left:0;background-repeat:no-repeat;background-position:center;background-size:contain}.ta-wm.rep i{background-repeat:repeat}.ta-wm.rep.tilt i{top:50%;left:50%;right:auto;bottom:auto;width:calc(95.2vw + 31vh);height:calc(95.2vh + 31vw);transform:translate(-50%,-50%) rotate(-18deg)}.ta-wm.one i{top:24%;bottom:24%;left:12%;right:12%}.ta-wm.one.tilt i,.ta-wm.corner.tilt i{transform:rotate(-18deg)}.ta-wm.corner i{top:auto;left:auto;width:34%;height:24%;background-position:right bottom}.ta-wmst{position:fixed;top:0;right:0;bottom:0;left:0;z-index:-1;display:flex;align-items:center;justify-content:center;overflow:hidden;pointer-events:none;-webkit-print-color-adjust:exact;print-color-adjust:exact}.ta-wmst b{font-family:Arial,Helvetica,sans-serif;font-weight:800;letter-spacing:.04em;line-height:1;white-space:nowrap;color:#3A4048;opacity:.16;transform:rotate(-32deg)}";
  function paper(w, lang) { if (!w || w.pr === false) return ""; var h = layer(Object.assign({}, w, { op: num(w.pop, 0.12), dk: 0 })) + stamp(w.st, lang); return h ? "<style>" + CSS + "</style>" + h : ""; }
  function onto(doc, w, lang) { var h = paper(w, lang); return h ? doc.replace("</body>", function () { return h + "</body>"; }) : doc; }
  function seen(I) {
    if (I.view !== "form" || !I.rec) return I.A.cfg.wm.home !== false;
    if (!I.stack.length) return I.A.cfg.wm.menu !== false;
    var c = I.A.form.cmds[I.stack[I.stack.length - 1]]; return !(c && c._wmoff);
  }
  /* called each time a screen is drawn */
  function show(I) {
    var w = I.A.cfg.wm, D = document, b = D.body; if (!w || !b) return;
    if (!I.wmEl || I.wmFor !== w || !I.wmEl.every(function (e) { return e.parentNode === b; })) {
      (I.wmEl || []).forEach(function (e) { if (e.parentNode) e.parentNode.removeChild(e); });
      var t = D.createElement("div"); t.innerHTML = layer(w, w.pr === false ? "nopr" : "") + (w.pr === false ? "" : stamp(w.st, I.lang));
      I.wmEl = [].slice.call(t.children); I.wmFor = w; I.wmEl.reverse().forEach(function (e) { b.insertBefore(e, b.firstChild); });
      if (w.pop) D.documentElement.style.setProperty("--ta-wmpo", String(Math.min(1, num(w.pop, 0.1))));
    }
    var on = seen(I); I.wmEl.forEach(function (e) { if (e.className.indexOf("ta-wmst") < 0) e.hidden = !on; }); D.documentElement.classList.toggle("ta-wmon", on && !!safe(w.img));
  }
  return { layer: layer, stamp: stamp, word: word, paper: paper, onto: onto, show: show };
})();


var TABRT = (function () {
  "use strict";
  var W = typeof window !== "undefined" ? window : {};
  function esc(s) { return String(s === undefined || s === null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function clone(o) { return o === undefined ? undefined : JSON.parse(JSON.stringify(o)); }
  function pad2(n) { return (n < 10 ? "0" : "") + n; }
  function isoNow() { return new Date().toISOString(); }
  /* a kept time (UTC) on this phone's clock: the day as 2026-12-28, and both as the phone writes them */
  function dayOf(iso) { var d = new Date(iso); return !iso || isNaN(d) ? String(iso || "").slice(0, 10) : d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate()); }
  function whenOf(I, iso) { var d = new Date(iso); if (!iso || isNaN(d)) return ""; if (W.TABCARDS) return W.TABCARDS.when(iso, I.lang, function (s) { return tr(I, s); }); return dayOf(iso) + " " + (typeof TABTIME !== "undefined" && TABTIME.intl(TABTIME.locale(I.lang), { hour: "numeric", minute: "2-digit" }, d) || pad2(d.getHours()) + ":" + pad2(d.getMinutes())); }
  function $(id) { return document.getElementById(id); }

  /* ---------- the app's own words ---------- */
  var WORDS = { es: { "All forms": "Todos los formularios", "New record": "Nuevo registro", "Drafts": "Borradores", "Waiting to send": "Por enviar", "Sent": "Enviados", "Save draft": "Guardar borrador", "Submit": "Enviar", "Back": "Volver", "Online": "En linea", "Offline": "Sin conexion", "Send now": "Enviar ahora", "Your name": "Su nombre", "Change": "Cambiar", "Saved": "Guardado", "Fix these first": "Corrija esto primero", "Required": "Obligatorio", "Add row": "Agregar fila", "Remove row": "Quitar fila", "The look-up service sent an answer this app can't read. Try again in a minute. If it keeps happening, tell the person who made this form.": "El servicio de consulta envio una respuesta que esta app no puede leer. Intente de nuevo en un minuto. Si sigue pasando, avise a quien hizo este formulario.", "Row": "Fila", "OK": "Aceptar", "Cancel": "Cancelar", "Clear": "Borrar", "Done": "Listo", "Take a photo": "Tomar foto", "Sign here": "Firme aqui", "Record": "Grabar", "Stop": "Detener", "Get location": "Obtener ubicacion", "Scan": "Escanear", "Type it instead": "Escribirlo", "Nothing here yet.": "Nada aun.", "Delete": "Borrar", "Download my records": "Descargar mis registros", "Copy to a new record": "Copiar a un registro nuevo", "Read only: this record was sent.": "Solo lectura: este registro se envio.", "Tap to type": "Toque para escribir", "Select...": "Seleccione...", "Pick a date": "Elija una fecha", "Leave this record? It is saved as a draft.": "Salir del registro? Se guarda como borrador.", "Delete this draft?": "Borrar este borrador?", "Download as a spreadsheet (CSV)": "Descargar como hoja de calculo (CSV)", "Sent. Thank you.": "Enviado. Gracias.", "Waiting for a signal to send.": "Esperando senal para enviar.", "Back to my records": "Volver a mis registros", "Start another": "Iniciar otro", "Home": "Inicio" },
    fr: { "All forms": "Tous les formulaires", "New record": "Nouvelle fiche", "Drafts": "Brouillons", "Waiting to send": "En attente d'envoi", "Sent": "Envoyes", "Save draft": "Enregistrer le brouillon", "Submit": "Envoyer", "Back": "Retour", "Online": "En ligne", "Offline": "Hors ligne", "Send now": "Envoyer maintenant", "Your name": "Votre nom", "Change": "Changer", "Saved": "Enregistre", "Fix these first": "Corrigez d'abord ceci", "Required": "Obligatoire", "Add row": "Ajouter une ligne", "Remove row": "Supprimer la ligne", "The look-up service sent an answer this app can't read. Try again in a minute. If it keeps happening, tell the person who made this form.": "Le service de recherche a envoye une reponse que cette app ne peut pas lire. Reessayez dans une minute. Si cela continue, prevenez la personne qui a fait ce formulaire.", "Row": "Ligne", "OK": "OK", "Cancel": "Annuler", "Clear": "Effacer", "Done": "Termine", "Take a photo": "Prendre une photo", "Sign here": "Signez ici", "Record": "Enregistrer", "Stop": "Arreter", "Get location": "Obtenir la position", "Scan": "Scanner", "Type it instead": "Le taper", "Nothing here yet.": "Rien pour le moment.", "Delete": "Supprimer", "Download my records": "Telecharger mes fiches", "Copy to a new record": "Copier dans une nouvelle fiche", "Read only: this record was sent.": "Lecture seule : cette fiche a ete envoyee.", "Tap to type": "Touchez pour ecrire", "Select...": "Choisir...", "Pick a date": "Choisir une date", "Leave this record? It is saved as a draft.": "Quitter la fiche ? Elle est enregistree comme brouillon.", "Delete this draft?": "Supprimer ce brouillon ?", "Download as a spreadsheet (CSV)": "Telecharger en tableur (CSV)", "Sent. Thank you.": "Envoye. Merci.", "Waiting for a signal to send.": "En attente de reseau pour envoyer.", "Back to my records": "Retour a mes fiches", "Start another": "En commencer une autre", "Home": "Accueil" } };
  Object.assign(WORDS.es, { "Opening the form...": "Abriendo el formulario...", "This link has expired. Ask the sender for a new one.": "Este enlace ya vencio. Pida uno nuevo a quien lo envio.", "This form was already sent. Each link works once.": "Este formulario ya se envio. Cada enlace funciona una vez.", "The sender cancelled this form.": "Quien lo envio cancelo este formulario.", "This link isn't valid. Check that you opened the whole address.": "Este enlace no es valido. Revise que abrio la direccion completa.", "The form couldn't be opened. Check the connection and open the link again.": "No se pudo abrir el formulario. Revise la conexion y abra el enlace otra vez.", "Email me a copy of my answers": "Enviarme una copia de mis respuestas", "Fill in another": "Llenar otro", "Not sent": "No enviado", "Check the connection and try again.": "Revise la conexion e intente otra vez." });
  Object.assign(WORDS.fr, { "Opening the form...": "Ouverture du formulaire...", "This link has expired. Ask the sender for a new one.": "Ce lien a expire. Demandez-en un nouveau a l'expediteur.", "This form was already sent. Each link works once.": "Ce formulaire a deja ete envoye. Chaque lien ne sert qu'une fois.", "The sender cancelled this form.": "L'expediteur a annule ce formulaire.", "This link isn't valid. Check that you opened the whole address.": "Ce lien n'est pas valide. Verifiez que l'adresse est complete.", "The form couldn't be opened. Check the connection and open the link again.": "Le formulaire n'a pas pu s'ouvrir. Verifiez la connexion et rouvrez le lien.", "Email me a copy of my answers": "M'envoyer une copie de mes reponses", "Fill in another": "En remplir un autre", "Not sent": "Non envoye", "Check the connection and try again.": "Verifiez la connexion et reessayez." });
  Object.assign(WORDS.es, { "Looking for matches...": "Buscando...", "Keep typing: add the street name.": "Siga escribiendo: agregue la calle.", "No match yet. Add the city, or keep what you typed.": "Sin resultados. Agregue la ciudad, o deje lo que escribio.", "No signal, so no matches. Type the whole address.": "Sin conexion, no hay resultados. Escriba la direccion completa.", "The address search didn't answer. Keep typing, or type the whole address.": "La busqueda no respondio. Siga escribiendo, o escriba la direccion completa.", "The address search is busy. Type the whole address, or try again in a minute.": "La busqueda esta ocupada. Escriba la direccion completa, o intente en un minuto.", "Now type the house number in front.": "Ahora escriba el numero de la casa delante.", "That number isn't on the map": "Ese numero no esta en el mapa", "Street only": "Solo la calle", "matches": "resultados", "match": "resultado", "Addresses from OpenStreetMap contributors": "Direcciones de los colaboradores de OpenStreetMap", "Matching addresses": "Direcciones que coinciden" });
  Object.assign(WORDS.fr, { "Looking for matches...": "Recherche...", "Keep typing: add the street name.": "Continuez : ajoutez le nom de la rue.", "No match yet. Add the city, or keep what you typed.": "Aucun resultat. Ajoutez la ville, ou gardez votre texte.", "No signal, so no matches. Type the whole address.": "Pas de reseau, donc aucun resultat. Tapez l'adresse complete.", "The address search didn't answer. Keep typing, or type the whole address.": "La recherche n'a pas repondu. Continuez, ou tapez l'adresse complete.", "The address search is busy. Type the whole address, or try again in a minute.": "La recherche est occupee. Tapez l'adresse complete, ou reessayez dans une minute.", "Now type the house number in front.": "Tapez maintenant le numero devant.", "That number isn't on the map": "Ce numero n'est pas sur la carte", "Street only": "Rue seulement", "matches": "resultats", "match": "resultat", "Addresses from OpenStreetMap contributors": "Adresses des contributeurs d'OpenStreetMap", "Matching addresses": "Adresses correspondantes" });
  Object.assign(WORDS.es, { "tap the spot": "toque el lugar", "tap every spot that fits": "toque todos los lugares que correspondan", "Picked": "Elegido", "Nothing picked yet": "Nada elegido todavia", "or use the list": "o use la lista" });
  Object.assign(WORDS.fr, { "tap the spot": "touchez l'endroit", "tap every spot that fits": "touchez tous les endroits concernes", "Picked": "Choisi", "Nothing picked yet": "Rien de choisi", "or use the list": "ou utilisez la liste" });
  if (typeof TABTIME !== "undefined") ["es", "fr"].forEach(function (l) { Object.assign(WORDS[l], TABTIME.WORDS[l]); }); /* the time editor (rt_time.js); without it a tap writes the time now */
  function tr(I, s) { var l = I && I.lang || "en", d = WORDS[l] || WORDS[String(l).split("-")[0]]; return d && d[s] || s; }

  /* ---------- records kept on the device (IndexedDB, or this browser's storage when it has none) ---------- */
  function Store(ns, memory) {
    var db = null, MEM = {}, LS = "tabapp-" + ns + "-recs", ready;
    function lsGet() { try { return JSON.parse(localStorage.getItem(LS) || "{}"); } catch (e) { return MEM; } }
    function lsPut(o) { try { localStorage.setItem(LS, JSON.stringify(o)); } catch (e) { MEM = o; } }
    if (!memory && typeof indexedDB !== "undefined") ready = new Promise(function (res) {
      try { var r = indexedDB.open("tabapp-" + ns, 1); r.onupgradeneeded = function () { r.result.createObjectStore("recs", { keyPath: "id" }); }; r.onsuccess = function () { db = r.result; res(); }; r.onerror = function () { res(); }; r.onblocked = function () { res(); }; } catch (e) { res(); }
    }); else ready = Promise.resolve();
    function req(mode, fn) { return new Promise(function (res, rej) { try { var t = db.transaction("recs", mode), s = t.objectStore("recs"), out = fn(s); t.oncomplete = function () { res(out && out.result !== undefined ? out.result : out && out.list); }; t.onerror = function () { rej(t.error); }; } catch (e) { rej(e); } }); }
    return {
      all: function () { return ready.then(function () { if (memory) return Object.keys(MEM).map(function (k) { return clone(MEM[k]); }); if (!db) { var o = lsGet(); return Object.keys(o).map(function (k) { return o[k]; }); } return req("readonly", function (s) { var box = { list: [] }, c = s.openCursor(); c.onsuccess = function (e) { var cur = e.target.result; if (cur) { box.list.push(cur.value); cur.continue(); } }; return box; }); }); },
      put: function (r) { r = clone(r); return ready.then(function () { if (memory) { MEM[r.id] = r; return r; } if (!db) { var o = lsGet(); o[r.id] = r; lsPut(o); return r; } return req("readwrite", function (s) { s.put(r); }).then(function () { return r; }); }); },
      get: function (id) { return ready.then(function () { if (memory) return clone(MEM[id]); if (!db) return lsGet()[id]; return req("readonly", function (s) { return s.get(id); }); }); },
      /* changes a kept record in one step, so nothing saved in between is lost. fn changes it; a record that is gone stays gone */
      edit: function (id, fn) { return ready.then(function () { if (memory) { if (MEM[id]) fn(MEM[id]); return; } if (!db) { var o = lsGet(); if (o[id]) { fn(o[id]); lsPut(o); } return; } return req("readwrite", function (s) { var g = s.get(id); g.onsuccess = function () { if (g.result) { fn(g.result); s.put(g.result); } }; }); }); },
      del: function (id) { return ready.then(function () { if (memory) { delete MEM[id]; return; } if (!db) { var o = lsGet(); delete o[id]; lsPut(o); return; } return req("readwrite", function (s) { s.delete(id); }); }); }
    };
  }

  /* ---------- back ends: where a submitted record goes ---------- */
  function postJSON(url, body, headers, noCors, plain) {
    if (typeof fetch === "undefined") return Promise.reject(new Error("This browser can't send"));
    return fetch(url, { method: "POST", mode: noCors ? "no-cors" : "cors", headers: Object.assign({ "Content-Type": noCors || plain ? "text/plain;charset=utf-8" : "application/json" }, headers || {}), body: JSON.stringify(body) })
      .then(function (r) { if (noCors || r.ok) return r; var er = new Error("The server answered " + r.status + "."); er.status = r.status; throw er; });
  }
  function payload(rec, A) { return { id: rec.id, app: A.cfg.id, appName: A.cfg.name, version: A.cfg.version || 1, formid: A.form.formid, status: rec.status || "", created: rec.created, updated: rec.updated, sent: rec.sent, test: A.cfg.stage === "test" ? true : undefined, user: rec.user || "", title: rec.title || "", data: rec.numAsk ? Object.assign({}, W.TABWATCH ? W.TABWATCH.clean(rec.data) : rec.data, { _num: rec.numAsk }) : W.TABWATCH ? W.TABWATCH.clean(rec.data) : rec.data }; }
  var BACKENDS = {
    practice: { name: "Practice (pretend send)", send: function () { return new Promise(function (r) { setTimeout(function () { r({ note: "Pretend-sent." }); }, 300); }); } },
    device: { name: "This device only", send: function () { return Promise.resolve({ note: "Kept on this device." }); } },
    webhook: { name: "Webhook", send: function (rec, A) { var b = A.cfg.backend || {}; if (!b.url) return Promise.reject(new Error("No webhook address is set.")); return postJSON(b.url, payload(rec, A)); } },
    supabase: { name: "Supabase", send: function (rec, A) { var b = A.cfg.backend || {}; if (!b.url || !b.publicKey) return Promise.reject(new Error("The Supabase address or public key isn't set."));
      if (A.acc && A.acc.on(rec)) return A.acc.send(rec, A); /* a list or an event code: the database checks who is asking (rt_access.js) */
      var p = payload(rec, A);
      return postJSON(b.url.replace(/\/$/, "") + "/rest/v1/" + encodeURIComponent(b.table || "records"), { id: p.id, app: p.app, formid: p.formid, version: p.version, status: p.status, created: p.created, sent: p.sent, user_name: p.user, title: p.title, data: p.data },
        /* a publishable key goes in the apikey header only; the older anon key is a sign-in token and goes in both */
        Object.assign({ apikey: b.publicKey, Prefer: "return=minimal" }, /^sb_/.test(b.publicKey) ? {} : { Authorization: "Bearer " + b.publicKey })).catch(function (e) { /* 409: this record is already in the table, from an earlier try */ if (e && e.status === 409) return null; throw e; }); } },
    sheets: { name: "Google Sheets (Apps Script)", send: function (rec, A) { var b = A.cfg.backend || {}; if (!b.url) return Promise.reject(new Error("No Apps Script address is set.")); return postJSON(b.url, payload(rec, A), null, true); } }
  };

  /* ---------- the form as a tree (same rules as the preview) ---------- */
  var PAIRS = { pageStart: "pageEnd", sectionStart: "sectionEnd", dataGroupStart: "dataGroupEnd", "if": "endif" };
  var ENDS = { pageEnd: "pageStart", sectionEnd: "sectionStart", dataGroupEnd: "dataGroupStart", endif: "if" };
  function tree(cm) {
    var root = { kids: [] }, stack = [root];
    cm.forEach(function (c, i) {
      if (!c || !c.cmd) return;
      if (ENDS[c.cmd]) { for (var j = stack.length - 1; j > 0; j--) if (stack[j].c.cmd === ENDS[c.cmd]) { stack.length = j; break; } return; }
      var top = stack[stack.length - 1], n = { c: c, ci: i, kids: [], up: top }; top.kids.push(n);
      if (PAIRS[c.cmd]) stack.push(n);
    });
    return root;
  }
  var SIZES = ["S", "M", "L", "XL"];
  function layoutFor(c, size) { var L = c && c.layout; if (!L) return {}; var k = SIZES.indexOf(size); for (var i = k; i >= 0; i--) if (L[SIZES[i]]) return L[SIZES[i]]; return L.S || {}; }
  function sizeNow() { var w = W.innerWidth || 375; return w < 400 ? "S" : w < 600 ? "M" : w < 900 ? "L" : "XL"; }
  function plain(t, lang) { return String(resolve(t, { UserLanguage: lang || "en" }, null)).replace(/<[^>]*>/g, "").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").trim(); }
  function codePart(s) { var q = false; for (var i = 0; i < s.length; i++) { var ch = s[i]; if (ch === '"' && s[i - 1] !== "\\") q = !q; else if (ch === "'" && !q) return s.slice(0, i); } return s; }
  function stripComments(src) { return String(src || "").split(/\r?\n/).map(function (l) { var t = l.trim(); if (/^FUNCTION\b/i.test(t) || t[0] === "'") return l; var c = codePart(l); return c.length < l.length ? c.replace(/\s+$/, "") : l; }).join("\n"); }

  
  function resolve(text, G, it) {
    if (text === undefined || text === null) return "";
    function test(cond) { var m = /#(\w+)\s*==\s*"([^"]*)"/.exec(cond); if (m) return String(G[m[1]] === undefined ? "" : G[m[1]]) === m[2]; m = /#(\w+)\s*!=\s*"([^"]*)"/.exec(cond); return m ? String(G[m[1]] === undefined ? "" : G[m[1]]) !== m[2] : false; }
    var out = String(text), was;
    do { was = out; out = out.replace(/\{\*if ([^}]*)\}((?:(?!\{\*if )[\s\S])*?)\{\*endif\}/g, function (m, cond, body) {
      var parts = body.split(/\{\*(elseif [^}]*|else)\}/), conds = [cond], segs = [parts[0]];
      for (var i = 1; i < parts.length; i += 2) { conds.push(parts[i] === "else" ? null : parts[i].slice(7)); segs.push(parts[i + 1]); }
      for (var k = 0; k < conds.length; k++) { if (conds[k] === null || test(conds[k])) return segs[k]; }
      return "";
    }); } while (out !== was && out.indexOf("{*if ") >= 0);
    out = out.replace(/\{#?([A-Za-z][A-Za-z0-9]*)\}/g, function (m, f) { return G[f] === undefined ? m : String(G[f]); });
    var keep = [];
    out = out.replace(/<style[\s\S]*?<\/style>/gi, function (m) { keep.push(m); return "\u0001" + (keep.length - 1) + "\u0001"; });
    out = out.replace(/\{(?!\*)([^{}]*[#$@][^{}]*)\}/g, function (m, e) { if (/;|^\s*[\w-]+\s*:(?!:)/.test(e) && !/"/.test(e)) return m; if (!it) return ""; try { var v = it.expr(e, {}); return v === undefined || v === null ? "" : String(v); } catch (err) { return ""; } });
    return out.replace(/\u0001(\d+)\u0001/g, function (m, i) { return keep[+i]; });
  }

  /* ---------- one running app ---------- */
  /* the colors of the app's own buttons, as custom properties for rt_app.css; an app without them keeps the navy */
  function btnColors(a) { var r = typeof document !== "undefined" && document.documentElement; if (!r || !r.style) return; [["--ta-m", "m"], ["--ta-mi", "i"], ["--ta-ml", "l"]].forEach(function (x) { var v = a && a[x[1]]; if (/^#[0-9a-f]{6}$/i.test(v || "")) r.style.setProperty(x[0], v); else r.style.removeProperty(x[0]); }); }
  function boot(APP, el, opts) {
    opts = opts || {};
    var A = { form: APP.form, cfg: APP.cfg || {}, src: webSrc(stripComments(APP.tpl || APP.form.metadata || "")) };
    var I = { A: A, el: el || $("app"), view: "home", stack: [], rec: null, lang: A.cfg.lang || "en", ns: (A.cfg.id || A.form.formid || "app") + (opts.test ? "-test" : ""), msgs: [], busy: 0, opts: opts, rows: {} };
    btnColors(A.cfg.act);
    I.store = opts.store || Store(I.ns, !!opts.memory);
    acRead(I);
    reindex(I);
    try { I.user = opts.user || localStorage.getItem("tabapp-" + I.ns + "-user") || ""; } catch (e) { I.user = opts.user || ""; }
    try { I.parsed = new TPL.Interp(A.src, {}, {}); I.tplErr = ""; } catch (e) { I.parsed = null; I.tplErr = String(e.message || e); }
    installDevice(I);
    if (W.TABACC && A.cfg.acc && !opts.test && !opts.memory && (A.cfg.backend || {}).kind === "supabase") W.TABACC.attach(I, { esc: esc, tr: tr, words: WORDS, call: plainCall, payload: payload, title: titleOf, bar: bar, plain: plain, ask: ask, save: function (J) { return saveDraft(J, true); }, fresh: function (J) { return newRecord(J); }, open: openRecord, home: showHome, paint: paint });
    if (W.TABMAP && A.cfg.maps) W.TABMAP.attach(I, { esc: esc, tr: tr, words: WORDS, paint: paint, runOn: runOn, gpsNow: gpsNow, rowFor: rowFor, call: function (m, u, ms) { return plainCall(m, u, ms, "", {}); } });
    if (W.TABMACH && A.cfg.mach) W.TABMACH.attach(I, { esc: esc, ask: ask, sheet: sheet, spin: spin, paint: paint, runOn: runOn, rowFor: rowFor });
    if (W.TABNUM && A.cfg.nums) W.TABNUM.attach(I, { esc: esc, tr: tr, words: WORDS, paint: paint, title: titleOf, call: I.acc ? I.acc.call : plainCall, say: flushMsgs, seen: fieldSeen });
    if (W.TABWATCH && A.cfg.timers) W.TABWATCH.attach(I, { esc: esc, tr: tr, words: WORDS, plain: plain, ask: ask, sheet: sheet, toast: toast, paint: paint, setV: setV, save: function (J) { return saveDraft(J, true); }, open: openRecord, title: titleOf, unused: rowUnused, used: rowsUsed, problems: problems, seen: fieldSeen, rowFor: rowFor, look: inView, stamp: function (d) { return TPL.BUILTINS.dateToFormat(d, "MM/dd/yyyy h:mm AM"); },
      path: function (J, f) { var hit = null, out = []; (function walk(L, up) { L.forEach(function (n) { if (hit) return; if (n.c.groupPath === f || n.c.arrayname === f || n.c._cd === f) { hit = n; out = up; } else walk(n.kids, n.c.cmd === "pageStart" ? up.concat(n.ci) : up); }); })(J.root.kids, []); return out; } });
    if (W.TABFLOW && A.cfg.flow) W.TABFLOW.attach(I, { esc: esc, tr: tr, words: WORDS, plain: plain, ask: ask, sheet: sheet, toast: function (J, m, ms) { return toast(J, m, ms); }, paint: paint, bar: bar, reindex: reindex, spin: spin, unused: rowUnused, used: rowsUsed, init: initValues, save: function (J) { return saveDraft(J, true); }, load: function (J) { return runOn(J, ["*LOAD"], [], null).then(function (x) { noteSet(J); return x; }); }, payload: payload, title: titleOf, say: flushMsgs, poke: flowPoke, call: plainCall });
    if (W.TABPROG && A.cfg.prog) W.TABPROG.attach(I, { tr: tr, words: WORDS, paint: paint, interp: syncIt, ctx: ctxG, tree: tree, unused: rowUnused, band: cfBand, rowFor: rowFor });
    if (W.TABEARLY && A.cfg.early) W.TABEARLY.attach(I, { esc: esc, tr: tr, words: WORDS, plain: plain, ask: ask, toast: toast, unused: rowUnused });
    if (W.TABCARDS && A.cfg.cards) W.TABCARDS.attach(I, { tr: tr, words: WORDS, plain: plain, title: titleOf, interp: syncIt, ctx: ctxG, unused: rowUnused });
    I.el.classList.add("tabapp");
    holdTaps(I);
    I.el.addEventListener("change", function (e) { onChange(I, e); });
    I.el.addEventListener("keydown", function (e) { if (timeOn() && I.view === "form" && TABTIME.key(e)) return; zoneKey(I, e); });
    if (!opts.test && W.addEventListener) { W.addEventListener("online", function () { flush(I); paint(I); }); W.addEventListener("offline", function () { paint(I); }); W.addEventListener("resize", function () { if (I.view === "form" && sizeNow() !== I.size) paint(I); inView(I); }); if (W.visualViewport) W.visualViewport.addEventListener("resize", function () { inView(I); }); }
    if (!opts.test) { I.timer = setInterval(function () { flush(I); }, 30000); setTimeout(function () { flush(I); }, 1500); }
    var tok = inviteTok(I), bk = (A.cfg.backend || {}).kind;
    if (I.flow && I.flow.start()) { } else if (tok && (bk === "sheets" || bk === "webhook")) I.chain = inviteStart(I, tok);
    else if (I.acc) I.acc.start(); else if (A.cfg.home === false) newRecord(I); else showHome(I);
    return api(I);
  }
  function reindex(I) {
    I.root = tree(I.A.form.cmds || []);
    I.zones = TABZONE.find(I.A.form.cmds || [], function (t) { return plain(t, "en"); }); I.zoneL = {}; Object.keys(I.zones).forEach(function (k) { I.zoneL[I.A.form.cmds[I.zones[k].f].groupPath] = 1; });
    I.fields = {}; I.groupOf = {}; I.groups = {}; I.tpairs = null;
    (function walk(n, dg) { n.kids.forEach(function (k) { var c = k.c; if (c.cmd === "field" && c.groupPath) { I.fields[c.groupPath] = c; if (dg) I.groupOf[c.groupPath] = dg; } if (c.cmd === "dataGroupStart") { var an = c.arrayname || c.groupPath || ("Group" + k.ci); I.groups[an] = k; walk(k, an); } else walk(k, dg); }); })(I.root, "");
  }
  /* ---------- E-Mail Form: a form opened from a one-time link (?t=...) ---------- */
  function inviteTok(I) { var o = I.opts, t = o.invite || ""; if (!t && !o.test) { try { t = (/[?&]t=([A-Za-z0-9]{20,80})(&|$)/.exec(W.location.search || "") || [])[1] || ""; } catch (e) { t = ""; } } return /^[A-Za-z0-9]{20,80}$/.test(t) ? t : ""; }
  function inviteCall(I, body) { var b = I.A.cfg.backend || {}; if (!b.url) return Promise.reject(new Error("No address is set.")); return postJSON(b.url, body, null, false, true).then(function (r) { return r.json(); }); }
  function inviteScreen(I, msg, btn) { I.view = "invite"; I.rec = null; I.el.innerHTML = bar(I, I.A.cfg.name || plain(I.A.form.formname || "Form"), false) + '<div class="ta-body ta-home ta-done"><p class="ta-donemsg">' + esc(msg) + "</p>" + (btn ? '<button type="button" class="ta-big" data-a="invnew">' + esc(btn) + "</button>" : "") + "</div>"; }
  var INV_WHY = { expired: "This link has expired. Ask the sender for a new one.", used: "This form was already sent. Each link works once.", cancelled: "The sender cancelled this form.", unknown: "This link isn't valid. Check that you opened the whole address.", offline: "The form couldn't be opened. Check the connection and open the link again." };
  function inviteStop(I, why) { inviteScreen(I, tr(I, INV_WHY[why] || INV_WHY.unknown)); return false; }
  function inviteStart(I, tok) {
    inviteScreen(I, tr(I, "Opening the form..."));
    return inviteCall(I, { action: "open", token: tok }).then(function (o) {
      if (!o || o.error) return inviteStop(I, o && o.error || "unknown");
      I.inv = o; I.inv.token = tok;
      var f = clone(I.A.form);
      (f.cmds || []).forEach(function (c) { if (!c || c.cmd !== "field" || !c.groupPath) return; var m = o.fields && o.fields[c.groupPath]; if (m === "lock") c.readonly = "Y"; if (m === "hide") { c._ih = 1; c.required = ""; } });
      I.A.form = f; reindex(I);
      if (o.to && !I.A.cfg.anon) I.user = String(o.to);
      inviteFresh(I); return true; // not returned: newRecord chains onto I.chain, which is this promise
    }, function () { return inviteStop(I, "offline"); });
  }
  function inviteFresh(I) {
    var o = I.inv, d = initValues(I);
    Object.keys(o.prefill || {}).forEach(function (k) { var v = o.prefill[k]; if (I.fields[k] && v !== null && typeof v !== "object") d[k] = String(v); });
    Object.keys(I.groups).forEach(function (an) { if (!d[an].length) d[an].push({}); });
    I.copyMe = false;
    return newRecord(I, d);
  }
  function inviteSubmit(I, status) {
    I.rec.state = "sent"; if (status) I.rec.status = status; I.rec.title = titleOf(I, I.rec); I.rec.updated = isoNow(); I.rec.sent = isoNow(); I.rec.user = I.A.cfg.anon ? "" : I.user;
    if (I.num && !I.numOk) return W.TABNUM.before(I, I.rec).then(function () { I.numOk = 1; return inviteSubmit(I, status); });
    I.numOk = 0; var p = payload(I.rec, I.A); p.invite = I.inv.token; p.copy = !!I.copyMe;
    I.busy++; spin(I);
    return inviteCall(I, p).then(function (o) {
      I.busy--; spin(I);
      if (o && o.error) { inviteStop(I, o.errorText || o.error); return false; }
      var rec = I.rec; if (I.tm) I.tm.gone(rec.id); return I.store.put(rec).then(function () { inviteAfter(I); return true; });
    }, function () { I.busy--; spin(I); I.rec.state = "draft"; return ask(I, tr(I, "Not sent"), tr(I, "Check the connection and try again."), [tr(I, "OK")]).then(function () { return false; }); });
  }
  function inviteAfter(I) {
    var o = I.inv, msg = o.thanks || tr(I, "Sent. Thank you.");
    if (o.after === "go" && /^https:\/\/[^\s"<>]+$/i.test(o.goUrl || "")) { I.went = o.goUrl; inviteScreen(I, msg); if (!I.opts.test) { try { W.location.assign(o.goUrl); } catch (e) { } } return; }
    if (o.after === "again" && o.multi) { inviteScreen(I, msg, tr(I, "Fill in another")); return; }
    inviteScreen(I, msg);
  }
  function api(I) {
    return { I: I, home: function () { return showHome(I); }, newRecord: function () { return newRecord(I); }, open: function (id) { return openRecord(I, id); }, save: function () { return saveDraft(I); }, submit: function (st) { return submit(I, st); }, flush: function () { return flush(I); }, records: function () { return I.store.all(); }, data: function () { return I.rec && I.rec.data; }, paint: function () { paint(I); }, idle: function () { return I.chain || Promise.resolve(); }, problems: function () { return problems(I); }, set: function (f, v, at) { setV(I, I.fields[f], at ? { an: at.an, i: at.i, r: I.rec.data[at.an][at.i] } : null, v); } };
  }

  /* ---------- calls to the web ----------
     Answers {status, responseText, statusText, error}; error is "" or why there was no answer: offline, timeout, page (the
     page's own rules block it) or words. The US Census address service sends no permission for pages, so its fixed address
     goes by JSONP, the way its documentation asks. */
  var CSPBAD = {}, JSONP_N = 0;
  try { document.addEventListener("securitypolicyviolation", function (e) { try { CSPBAD[new URL(e.blockedURI).host] = 1; } catch (x) { } }); } catch (e) { }
  function webSrc(s) { return String(s || "").replace(/^([ \t]*)(adrWeb|rnWeb) = 0[ \t]*$/gm, "$1$2 = 1"); }
  function webNone(url, why) {
    return new Promise(function (res) { setTimeout(function () {
      var h = ""; try { h = new URL(url).host; } catch (e) { }
      var off = W.navigator && W.navigator.onLine === false, e = CSPBAD[h] ? "page" : off ? "offline" : why;
      res({ status: "0", responseText: "", statusText: "", error: e });
    }, 60); });
  }
  function webCall(method, url, timeout, body, headers) {
    var m = String(method || "GET").toUpperCase(), ms = Math.max(1000, +timeout || 30000); url = String(url);
    if (m === "GET" && /^https:\/\/geocoding\.geo\.census\.gov\/geocoder\/[^#]*\?[^#]*$/.test(url)) return censusCall(url, ms);
    return plainCall(m, url, ms, body, headers);
  }
  function plainCall(m, url, ms, body, headers) {
    if (typeof fetch === "undefined") return Promise.resolve({ status: "0", responseText: "", statusText: "", error: "This browser can't send" });
    var ctl = typeof AbortController !== "undefined" ? new AbortController() : null, late = false, t = ctl ? setTimeout(function () { late = true; ctl.abort(); }, ms) : 0, h = {};
    /* a page may not name its own browser: some browsers drop this header, others ask the service first and are refused */
    Object.keys(headers || {}).forEach(function (k) { if (!/^user-agent$/i.test(k)) h[k] = headers[k]; });
    var o = { method: m, headers: h }; if (ctl) o.signal = ctl.signal; if (m !== "GET" && m !== "HEAD" && body !== undefined && body !== "") o.body = typeof body === "string" ? body : JSON.stringify(body);
    return fetch(url, o).then(function (r) { return r.text().then(function (x) { clearTimeout(t); return { status: String(r.status), responseText: x, statusText: r.statusText || "", error: "" }; }); }).catch(function (e) { clearTimeout(t); return webNone(url, late ? "timeout" : String(e && e.message || e)); });
  }
  function censusCall(url, ms) {
    return new Promise(function (res) {
      var cb = "taCensus" + (++JSONP_N) + "_" + Math.random().toString(36).slice(2, 10), sc = document.createElement("script"), over = false;
      var t = setTimeout(function () { end(null, "timeout"); }, ms);
      function end(j, why) {
        if (over) return; over = true; clearTimeout(t); if (sc.parentNode) sc.parentNode.removeChild(sc);
        /* a late answer finds an empty function, not an error */
        W[cb] = function () { }; setTimeout(function () { try { delete W[cb]; } catch (e) { W[cb] = undefined; } }, 60000);
        if (j) res({ status: j.result ? "200" : String(j.status || "400"), responseText: JSON.stringify(j), statusText: "", error: "" }); else webNone(url, why).then(res);
      }
      W[cb] = function (j) { if (j && typeof j === "object" && (j.result || j.errors)) end(j); else end(null, "The reply wasn't an address answer"); };
      sc.onerror = function () { end(null, "No answer, or an error page"); };
      sc.onload = function () { setTimeout(function () { end(null, "The reply couldn't be read by a page"); }, 50); };
      sc.async = true; sc.referrerPolicy = "no-referrer";
      sc.src = url.replace(/([?&])(?:format|callback)=[^&]*/g, "$1").replace(/&{2,}/g, "&").replace(/\?&/, "?").replace(/&$/, "") + "&format=jsonp&callback=" + cb;
      (document.head || document.documentElement).appendChild(sc);
    });
  }
  
  function tryTpl(job) {
    var I = { msgs: [], opts: {}, lang: "en", user: "Try", gps: job.gps }, log = []; installDevice(I);
    var B = TPLA.BUILTINS, web = !!job.web, ask0 = B.ajaxSendRequest, srv = B.ajaxSendRequestFromServer;
    B.msgShowBasic = function (t, m) { I.msgs.push(String(m)); return ""; };
    function timed(host, p) { var t0 = Date.now(); return p.then(function (r) { log.push({ host: host, ms: Date.now() - t0, status: r.status, error: r.error || "" }); return r; }); }
    B.ajaxSendRequest = function (m, url, ms, body, hd) {
      var host = String(url); try { host = new URL(host).host; } catch (e) { }
      return timed(host, web ? ask0(m, url, ms, body, hd) : plainCall(String(m || "GET").toUpperCase(), String(url), Math.max(1000, +ms || 30000), body, typeof hd === "string" && /:/.test(hd) ? (function (o) { o[hd.slice(0, hd.indexOf(":")).trim()] = hd.slice(hd.indexOf(":") + 1).trim(); return o; })({}) : {}));
    };
    B.ajaxSendRequestFromServer = function (n, a) { return web ? timed("geocoding.geo.census.gov", srv(n, a)) : timed("that server", Promise.resolve({ status: "", responseText: "", error: "a web app can't ask it" })); };
    var G = job.G || {}, src = stripComments(job.src || ""), it; (job.js || []).forEach(function (s) { TPL.load(s); TPLA.load(s); });
    try { it = new TPLA.Interp(web ? webSrc(src) : src, null, {}); } catch (e) { return Promise.resolve({ G: G, msgs: [], log: [], err: String(e && e.message || e) }); }
    it.G = G;
    return it.run(job.fn, []).then(function () { return { G: G, msgs: I.msgs, log: log }; }, function (e) { return { G: G, msgs: I.msgs, log: log, err: String(e && e.message || e) }; });
  }

  /* ---------- device calls the TPL can make (the awaiting copy waits for each one) ---------- */
  function installDevice(I) {
    var B = TPLA.BUILTINS;
    TPL.HOOK.msg = function (t, m) { I.msgs.push([t, m]); };
    TPL.HOOK.log = function () { };
    TPL.HOOK.user = TPLA.HOOK.user = function () { return I.user || ""; };
    TPL.HOOK.meta = TPLA.HOOK.meta = function (k) { var r = I.rec || {}; return { forminstanceid: r.id, status: r.status, created: r.created, formid: I.A.form.formid }[k] || ""; };
    TPLA.HOOK.log = function () { };
    TPL.HOOK.gps = TPLA.HOOK.gps = function () { return I.gps || { latitude: "", longitude: "", accuracy: "" }; };
    function hdrs(h) { if (!h) return {}; if (typeof h === "string") { try { return JSON.parse(h); } catch (e) { var o = {}; h.split(/\r?\n|\\n|\|/).forEach(function (l) { var k = l.indexOf(":"); if (k > 0) o[l.slice(0, k).trim()] = l.slice(k + 1).trim(); }); return o; } } return h; }
    B.ajaxSendRequest = function (method, url, timeout, body, headers) { return webCall(method, url, timeout, body, hdrs(headers)); };
    B.ajaxGET = function (url, timeout, headers) { return webCall("GET", url, timeout, "", hdrs(headers)); };
    B.ajaxSendRequestFromServer = function (name, a1) {
      /* the builder's Census request: a web app asks the Census itself */
      if (String(name) === "tabCensusAddress") return webCall("GET", "https://geocoding.geo.census.gov/geocoder/geographies/onelineaddress?address=" + (Array.isArray(a1) ? a1[0] : a1) + "&benchmark=Public_AR_Current&vintage=Current_Current&layers=Counties,Census%20Tracts&format=json", 20000, "", {});
      throw new Error("serverRequest() needs a server that a web app doesn't have. Call the address with httpRequest() instead.");
    };
    B.msgShowBasic = function (t, m, b1) { return ask(I, t, m, [b1 || tr(I, "OK")]).then(function () { return ""; }); };
    B.msgShowConfirm = function (t, m, b1, b2) { return ask(I, t, m, [b1 || tr(I, "OK"), b2 || tr(I, "Cancel")]).then(function (n) { return String(n); }); };
    B.msgShowThreeButton = function (t, m, b1, b2, b3) { return ask(I, t, m, [b1 || "1", b2 || "2", b3 || "3"]).then(function (n) { return String(n); }); };
    B.wait = function (s) { return new Promise(function (r) { setTimeout(function () { r(""); }, Math.min(60000, Math.max(0, (+s || 0) * 1000))); }); };
    B.GPSStart = function () { gpsNow(I); return ""; }; B.GPSStop = function () { return ""; };
    B.GPSPosition = function () { return gpsNow(I).then(function (p) { return { latitude: p.latitude, longitude: p.longitude, accuracy: p.accuracy }; }); };
    B.GPSAddress = function () { return ""; };
    B.imageAsBase64 = function (v) { return String(v === undefined || v === null ? "" : v); };
    B.inappbrowser = function (u) { try { W.open(String(u), "_blank", "noopener"); } catch (e) { } return ""; };
    B.goToTarget = function (n) { I.target = String(n); return ""; };
    B.sendEmail = function (to, subj, body) { try { W.open("mailto:" + encodeURIComponent(String(to || "")) + "?subject=" + encodeURIComponent(String(subj || "")) + "&body=" + encodeURIComponent(String(body || "")), "_blank"); } catch (e) { } return ""; };
    B.printForm = function () { try { W.print(); } catch (e) { } return ""; };
  }
  function gpsNow(I) {
    return new Promise(function (res) {
      var nav = W.navigator; if (!nav || !nav.geolocation) return res({ latitude: "", longitude: "", accuracy: "" });
      try { nav.geolocation.getCurrentPosition(function (p) { I.gps = { latitude: p.coords.latitude, longitude: p.coords.longitude, accuracy: p.coords.accuracy }; I.gpsAt = Date.now(); res(I.gps); }, function () { res(I.gps && Date.now() - I.gpsAt < 60000 ? I.gps : { latitude: "", longitude: "", accuracy: "" }); }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 30000 }); } catch (e) { res(I.gps || { latitude: "", longitude: "", accuracy: "" }); }
    });
  }
  /* a message with buttons; resolves with the button number, 1 first */
  function ask(I, title, msg, buttons) {
    return new Promise(function (res) {
      var d = document.createElement("div"); d.className = "ta-dlg";
      d.innerHTML = '<div class="ta-box" role="dialog" aria-modal="true">' + (title ? "<h3>" + esc(title) + "</h3>" : "") + '<div class="ta-msg">' + esc(msg === undefined ? "" : msg).replace(/\\n|\n/g, "<br>") + '</div><div class="ta-btns">' + buttons.map(function (b, i) { return '<button type="button" data-n="' + (i + 1) + '"' + (i === 0 ? ' class="pri"' : "") + ">" + esc(b) + "</button>"; }).join("") + "</div></div>";
      d.addEventListener("click", function (e) { var b = e.target.closest("button[data-n]"); if (!b) return; d.remove(); res(+b.dataset.n); });
      document.body.appendChild(d); var f = d.querySelector("button"); if (f) f.focus();
    });
  }
  function toast(I, m, ms) { var t = document.createElement("div"); t.className = "ta-toast"; t.textContent = m; document.body.appendChild(t); setTimeout(function () { t.remove(); }, ms || 2600); }
  function flushMsgs(I) { var m = I.msgs.splice(0); if (!m.length) return Promise.resolve(); return m.reduce(function (p, x) { return p.then(function () { return ask(I, x[0], x[1], [tr(I, "OK")]); }); }, Promise.resolve()); }

  /* ---------- running the TPL ---------- */
  function syncIt(I, G, H) { return new TPL.Interp(I.A.src, G, H || I.rec.H); }
  function findFn(it, names) { var low = {}; Object.keys(it.funcs).forEach(function (k) { low[k.toLowerCase()] = k; }); for (var i = 0; i < names.length; i++) { var k = low[names[i].toLowerCase()]; if (k && it.funcs[k].length) return k; } return null; }
  /* the answers a handler sees: the record's fields, and inside a data group the row's fields as well */
  function ctxG(I, row) { var G = {}, d = I.rec.data; Object.keys(d).forEach(function (k) { G[k] = d[k]; }); G.UserLanguage = d.UserLanguage || I.lang; if (row) Object.keys(row.r).forEach(function (k) { G[k] = row.r[k]; }); return G; }
  function putBack(I, G, before, row) {
    var changed = [];
    Object.keys(G).forEach(function (k) { if (G[k] === before[k]) return; changed.push(k); var v = G[k]; if (v !== null && typeof v === "object" && !(v instanceof Date) && !Array.isArray(v)) v = JSON.stringify(v); if (v instanceof Date) v = TPL.BUILTINS.dateToFormat(v, "MM/dd/yyyy h:mm AM"); if (typeof v === "string" && (I.fields[k] || {}).type === "date") v = fromIso(v); if (row && I.groupOf[k] === row.an) row.r[k] = v; else I.rec.data[k] = v; });
    if (I.rec.data.UserLanguage) I.lang = I.rec.data.UserLanguage;
    return changed;
  }
  /* a ready-made look-up (@tabLook...) that stopped on an odd reply: a cut-off or empty part, not a mistake in the form */
  function lookBad(e) { return !!e && /^(TypeError|SyntaxError)$/.test(e.name) && /\btabLook[A-Z]\w*/.test(String(e.stack || "")); }
  /* run one ON handler with the awaiting interpreter; queued, so two taps never run at once */
  function runOn(I, names, args, row) {
    var job = function () {
      if (!I.rec) return null;
      var it; try { it = new TPLA.Interp(I.A.src, null, I.rec.H); } catch (e) { return null; }
      var k = findFn(it, names); if (!k) return null;
      var G = ctxG(I, row), before = {}; Object.keys(G).forEach(function (x) { before[x] = G[x]; }); it.G = G;
      I.busy++; spin(I);
      return it.run(k, args || []).then(function (r) { return { ok: true, ret: r }; }, function (e) { return { ok: false, err: e }; }).then(function (out) {
        I.busy--; var ch = putBack(I, G, before, row); spin(I);
        if (row && /^\*button_/i.test(k)) ch.forEach(function (f) { if (I.groupOf[f] === row.an) rowMark(I, row.an, f, row.r[f]); });
        /* what a button or a GPS field found, as against what a person typed or picked: the map asks before it replaces the second kind */
        if (I.A.cfg.maps && (/^\*button_/i.test(k) || (I.fields[k.replace(/^\*changed_/i, "")] || {}).type === "location")) { I.rec.auto = I.rec.auto || {}; ch.forEach(function (f) { I.rec.auto[f] = I.rec.data[f]; }); }
        if (!out.ok && lookBad(out.err)) { try { W.console.warn(k + ": " + out.err.message); } catch (e) { } I.msgs.push(["", tr(I, "The look-up service sent an answer this app can't read. Try again in a minute. If it keeps happening, tell the person who made this form.")]); }
        else if (!out.ok) I.msgs.push(["", "The app's script stopped in " + k + ": " + String(out.err && out.err.message || out.err)]);
        return flushMsgs(I).then(function () { paint(I); return out; });
      });
    };
    I.chain = (I.chain || Promise.resolve()).then(job, job);
    return I.chain;
  }
  function spin(I) { var s = I.el.querySelector(".ta-spin"); if (s) s.hidden = !I.busy; }
  function changed(I, c, row) {
    if (c._cf && c._cf.band) { var bh = cfBand(c, getV(I, c, row)), bn = bh ? bh.r.name || "" : "", bk = (c.groupPath || "") + "Band"; if (row) row.r[bk] = bn; else I.rec.data[bk] = bn; }
    var an = row ? row.an : "", names = (an ? ["*changed_" + an + "," + c.groupPath] : []).concat(["*changed_" + c.groupPath]);
    runOn(I, names, [], row); runOn(I, ["*changedCatchAll"], [c.groupPath], row);
    try { tripTick(I, c, row); } catch (e) { }
    I.rec.dirty = true; if (I.tm) I.tm.changed(c, row);
  }

  /* ---------- records ---------- */
  function newId() { var d = new Date(); return d.getFullYear() + pad2(d.getMonth() + 1) + pad2(d.getDate()) + "-" + pad2(d.getHours()) + pad2(d.getMinutes()) + pad2(d.getSeconds()) + "-" + rand(16); }
  /* 16 letters and digits from the browser's own secure source: two phones never make the same ID */
  function rand(n) { var s = "", c = W.crypto || (typeof crypto !== "undefined" ? crypto : null), a = new Uint8Array(n); if (c && c.getRandomValues) c.getRandomValues(a); else for (var i = 0; i < n; i++) a[i] = Math.random() * 256; for (var j = 0; j < n; j++) s += "abcdefghijkmnpqrstuvwxyz23456789"[a[j] % 32]; return s; }
  function initValues(I) {
    var G = {}, today = new Date(), iso = today.getFullYear() + "-" + pad2(today.getMonth() + 1) + "-" + pad2(today.getDate());
    String(I.A.form.initialization || "").split(/\r?\n/).forEach(function (l) { var m = /^\s*([A-Za-z]\w*):(text,(.*)|date|time|datewithzone|timewithzone)\s*$/.exec(l); if (!m) return; G[m[1]] = m[3] !== undefined ? m[3] : /^date/.test(m[2]) ? iso : pad2(today.getHours()) + ":" + pad2(today.getMinutes()); });
    Object.keys(I.groups).forEach(function (an) { G[an] = []; });
    return G;
  }
  /* a sent call is never changed: its update is a new entry that carries the call number and nothing else */
  function callUpdate(I, d) {
    var c = I.A.cfg.calls, n = initValues(I); n[c.entry] = c.upd; n[c.to] = d[c.entry] === c.upd ? d[c.to] || "" : d[c.own] || ""; n[c.own] = "";
    if (d.UserLanguage) n.UserLanguage = d.UserLanguage; Object.keys(I.groups).forEach(function (an) { if (!n[an].length) n[an].push({}); }); return n;
  }
  function newRecord(I, data) {
    I.rec = { id: newId(), created: isoNow(), updated: isoNow(), state: "draft", status: I.A.form.initialstatusID || "", user: I.A.cfg.anon ? "" : I.user, data: data ? clone(data) : initValues(I), H: {} };
    if (I.acc) I.acc.own(I.rec);
    Object.keys(I.groups).forEach(function (an) { if (!Array.isArray(I.rec.data[an])) I.rec.data[an] = []; if (!I.rec.data[an].length) I.rec.data[an].push({}); });
    I.lang = I.rec.data.UserLanguage || I.A.cfg.lang || "en"; I.stack = []; I.view = "form"; I.ro = false; I.rec.used = {}; if (data) rowsUsed(I);
    if (I.tm) I.tm.fresh();
    if (I.num) W.TABNUM.fresh(I); /* its record number, never the one of the record it was copied from */
    paint(I);
    return runOn(I, ["*LOAD"], [], null).then(function (x) { noteSet(I); return x; });
  }
  function openRecord(I, id) { return I.store.get(id).then(function (r) { if (!r) return; I.rec = r; I.rec.H = I.rec.H || {}; I.lang = r.data.UserLanguage || I.A.cfg.lang || "en"; I.stack = []; I.view = "form"; I.ro = r.state !== "draft"; if (!I.ro && !r.used) rowsUsed(I); if (I.num) W.TABNUM.open(I); paint(I); }); }
  function titleOf(I, r) { var cl = I.A.cfg.calls, cs = cl && !I.A.cfg.title ? [(I.num ? W.TABNUM.shown(I, r) : r.data)[cl.own] || r.data[cl.to], r.data[cl.status]].filter(Boolean).join(", ") : ""; if (cs) return cs; var t = I.A.cfg.title || I.A.form.headingtemplate || I.A.form.listingtemplate || ""; var s = t ? plain(resolve(t, I.num ? W.TABNUM.shown(I, r) : r.data, null)) : ""; if (!s || /\{[^}]*\}/.test(s)) { var f = Object.keys(I.fields).filter(function (k) { var v = r.data[k]; return v !== undefined && v !== "" && typeof v !== "object" && !/^data:/.test(String(v)); })[0]; s = f ? String(r.data[f]).slice(0, 60) : ""; } return s || "Record " + dayOf(r.created); }
  function saveDraft(I, quiet) { if (I.flow && I.flow.link) return I.flow.save(quiet); if (!I.rec || I.ro) return Promise.resolve(); I.rec.updated = isoNow(); I.rec.title = titleOf(I, I.rec); I.rec.dirty = false; return I.store.put(I.rec).then(function () { if (!quiet) toast(I, tr(I, "Saved")); }); }
  /* ---- a repeating group opens with one empty row: a row nobody used is not checked and not sent ---- */
  function rowMark(I, an, f, v) { if (v === undefined || v === null || v === "" || !I.rec) return; I.rec.used = I.rec.used || {}; I.rec.used[an + "|" + f + "|" + String(v).slice(0, 60)] = 1; }
  function rowStart(g, f) { var m = new RegExp("^\\s*" + f + ":(?:text,(.*)|date|time|datewithzone|timewithzone)\\s*$", "m").exec(String(g && g.c && g.c.initialization || "")); return m ? (m[1] === undefined ? null : m[1]) : undefined; }
  function rowUnused(I, an, r) {
    if (!r || typeof r !== "object") return true; var used = I.rec.used || {};
    return Object.keys(r).every(function (k) {
      var v = r[k], c = I.fields[k]; if (v === undefined || v === null || String(v).trim() === "") return true;
      if (used[an + "|" + k + "|" + String(v).slice(0, 60)]) return false;
      if (!c || I.groupOf[k] !== an) return /Band$/.test(k);
      if (/^(date|datetime|time|timenow)$/i.test(c.type || "")) return true;
      if (c.readonly === "Y") return !(I.rec.set || {})[an];
      return String(v) === rowStart(I.groups[an], k) || /^-?0+(\.0+)?%?$/.test(String(v));
    });
  }
  /* a copy of a sent record, or a draft from an older version of the app: what its rows hold counts as used */
  function rowsUsed(I) { I.rec.used = I.rec.used || {}; Object.keys(I.groups).forEach(function (an) { (Array.isArray(I.rec.data[an]) ? I.rec.data[an] : []).forEach(function (r) { Object.keys(r || {}).forEach(function (k) { if (I.groupOf[k] === an && (I.fields[k] || {}).readonly !== "Y") rowMark(I, an, k, r[k]); }); }); }); }
  function dropUnused(I) { var d = I.rec.data; Object.keys(I.groups).forEach(function (an) { if (Array.isArray(d[an])) d[an] = d[an].filter(function (r) { return !rowUnused(I, an, r); }); }); }
  /* rows the form itself puts in when it opens, such as a fixed list of items, are part of the form */
  function noteSet(I) { if (!I.rec) return; Object.keys(I.groups).forEach(function (an) { var L = I.rec.data[an]; if (Array.isArray(L) && L.some(function (r) { return Object.keys(r || {}).some(function (k) { var c = I.fields[k], v = r[k]; return c && c.readonly === "Y" && v !== undefined && v !== null && String(v).trim() !== "" && !/^-?0+(\.0+)?%?$/.test(String(v)); }); })) (I.rec.set = I.rec.set || {})[an] = 1; }); }
  /* what's still needed before sending, in form order */
  function problems(I) {
    var out = [], d = I.rec.data, G = ctxG(I, null), it = syncIt(I, G, {});
    (function walk(kids, row, an) {
      kids.forEach(function (n) {
        var c = n.c;
        if (c.cmd === "if") { var br = branches(n), on = takeBranch(it, br); if (on) walk(on.kids, row, an); return; }
        if (c.cmd === "dataGroupStart") { var k = c.arrayname || c.groupPath || ("Group" + n.ci); (d[k] || []).forEach(function (r, i) { if (!rowUnused(I, k, r) && !(I.tm && I.tm.skip(k, r))) walk(n.kids, r, k + " " + (i + 1)); }); return; }
        if (c.cmd === "field" && c.required === "Y" && !c._ih && !(I.num && W.TABNUM.has(I, c.groupPath)) && !(I.acHide && I.acHide[c.groupPath])) { var v = row ? row[c.groupPath] : d[c.groupPath]; if (v === undefined || v === null || String(v).trim() === "") out.push({ c: c, label: plain(c.text || c.groupPath, I.lang) + (an ? " (" + an + ")" : "") }); }
        if (n.kids.length) walk(n.kids, row, an);
      });
    })(I.root.kids, null, "");
    return out;
  }
  function submit(I, status, timed) {
    if (!I.rec) return Promise.resolve(false);
    if (I.tm && !timed) return I.tm.before().then(function (go) { return go ? (I.chain || Promise.resolve()).then(function () { return submit(I, status, true); }) : false; });
    var pr = I.flow && I.flow.skip() ? [] : problems(I);
    if (pr.length) { I.showReq = true; paint(I); return ask(I, tr(I, "Fix these first"), pr.slice(0, 8).map(function (p) { return p.label; }).join("\n") + (pr.length > 8 ? "\n+" + (pr.length - 8) : ""), [tr(I, "OK")]).then(function () { return false; }); }
    if (I.al && !I.al.ok) return I.al.before().then(function () { if (!I.rec) return false; I.al.ok = 1; var p = submit(I, status, true); I.al.ok = 0; return p; }); /* alerts that are due while the form is open */
    dropUnused(I);
    if (I.inv) return inviteSubmit(I, status);
    if (I.flow) { I.rec.hand = ""; var fw = I.flow.submit(status); if (fw) return fw; }
    I.rec.state = "outbox"; if (status) I.rec.status = status; I.rec.title = titleOf(I, I.rec); I.rec.updated = isoNow(); I.rec.tries = 0;
    var done = I.rec; if (I.tm) I.tm.gone(done.id);
    return I.store.put(done).then(function () { I.rec = null; if (I.A.cfg.home === false) showDone(I); else showHome(I); return flush(I); }).then(function () { if (I.view === "done") showDone(I); return true; });
  }
  /* Send on submit: the service helper mails and texts the record (keys stay in the helper) */
  function flowPoke(I) { var n = I.A.cfg.flow && I.A.cfg.flow.poke; if (!n || !n.helper || !W.fetch || I.opts.test) return; try { W.fetch(n.helper, { method: "POST", headers: { "Content-Type": "text/plain" }, body: JSON.stringify({ action: "flow", token: n.token, form: n.form }) }).catch(function () { }); } catch (e) { } }
  /* n.keep: messages the helper hasn't taken yet wait on this device, for 7 days at most. That covers no signal, a helper that doesn't answer and a helper that isn't set up yet */
  function ntList(I) { var L = I.ntMem; if (!L) try { L = JSON.parse(localStorage.getItem("tabapp-" + I.ns + "-ntf") || "[]"); } catch (e) { L = []; } return (Array.isArray(L) ? L : []).filter(function (x) { return x && x.at > Date.now() - 6048e5; }).slice(-300); }
  function ntKeep(I, L) { try { if (L.length) localStorage.setItem("tabapp-" + I.ns + "-ntf", JSON.stringify(L)); else localStorage.removeItem("tabapp-" + I.ns + "-ntf"); I.ntMem = null; return true; } catch (e) { if (I.ntMem) I.ntMem = L; return false; } }
  function ntGo(I) {
    var n = I.A.cfg.notify, L; if (!n || !n.keep || !n.helper || I.ntBusy || !W.fetch || (W.navigator && W.navigator.onLine === false)) return Promise.resolve(); L = ntList(I); if (!L.length) return Promise.resolve(); I.ntBusy = true; var x = L[0];
    return W.fetch(n.helper, { method: "POST", headers: { "Content-Type": "text/plain" }, body: JSON.stringify({ action: "notify", token: n.token, form: n.form, data: x.data, id: x.id, nid: x.nid, user: x.user, trial: I.A.cfg.stage === "test" }) }).then(function (r) { return r.json(); }).then(function (j) { I.ntBusy = false; if (!j || !j.ok) return; ntKeep(I, ntList(I).filter(function (y) { return y.nid !== x.nid; })); return ntGo(I); }).catch(function () { I.ntBusy = false; });
  }
  function notifyOut(I, r) {
    var n = I.A.cfg.notify; if (!n || n.none || !(n.helper || n.keep) || !W.fetch || r.hand) return; /* n.none: every alert has a moment of its own, so nothing is sent on Submit */ /* a record that was handed off: the database tells the alert rules */
    var d = {}; Object.keys(r.data || {}).forEach(function (k) { var v = r.data[k]; if (Array.isArray(v) && (n.g || []).indexOf(k) >= 0) { d[k] = v.map(function (x) { var o = {}; Object.keys(x || {}).forEach(function (q) { o[q] = /^data:/.test(String(x[q])) ? "attached" : x[q]; }); return o; }); return; } if (v !== null && typeof v === "object") return; if (/^data:/.test(String(v))) { d[k] = "attached"; return; } d[k] = v; });
    if (n.keep) { var L = ntList(I), x = { at: Date.now(), nid: r.id + "-" + (r.sent || "").replace(/\D/g, "").slice(-9), data: d, id: r.id, user: r.user || "" }; L.push(x); if (!ntKeep(I, L)) { I.ntMem = L; } ntGo(I); return; }
    try { W.fetch(n.helper, { method: "POST", headers: { "Content-Type": "text/plain" }, body: JSON.stringify({ action: "notify", token: n.token, form: n.form, data: d, id: r.id, user: r.user || "", trial: I.A.cfg.stage === "test" }) }).catch(function () { }); } catch (e) { }
  }
  /* trip status: while On my way or Running late, the route and ETA update on their own every few minutes */
  function tripTick(I, c, row) {
    var s = I.A.cfg.svc; if (!s || row || c.groupPath !== s.status) return;
    var v = String(getV(I, c, null) || "");
    if (I.tripTimer) { clearInterval(I.tripTimer); I.tripTimer = null; }
    if ((v === "On my way" || v === "Running late") && s.every > 0) I.tripTimer = setInterval(function () { if (!I.rec) { clearInterval(I.tripTimer); I.tripTimer = null; return; } runOn(I, ["*button_UPDATEROUTE"], [], null); }, Math.max(1, s.every) * 60000);
  }
  function showDone(I) {
    if (I.acc && I.acc.hold()) return Promise.resolve();
    I.view = "done"; I.rec = null;
    return I.store.all().then(function (L) { var wait = L.some(function (r) { return r.state === "outbox"; });
      I.el.innerHTML = bar(I, I.A.cfg.name || plain(I.A.form.formname || "App"), false) + '<div class="ta-body ta-home ta-done"><p class="ta-donemsg">' + esc(tr(I, wait ? "Waiting for a signal to send." : "Sent. Thank you.")) + '</p><button type="button" class="ta-big" data-a="new">+ ' + esc(tr(I, "Start another")) + '</button><div class="ta-foot"><button type="button" class="ta-link" data-a="home">' + esc(tr(I, "Home")) + "</button></div></div>"; });
  }
  function flush(I) {
    if (I.flushing) return I.flushing;
    var be = BACKENDS[(I.A.cfg.backend || {}).kind || "device"] || BACKENDS.device;
    I.flushing = (I.num ? W.TABNUM.catchUp(I) : Promise.resolve()).then(function () { return I.acc ? I.acc.queue() : I.store.all(); }).then(function (L) {
      var q = L.filter(function (r) { return r.state === "outbox"; }).sort(function (a, b) { return a.updated < b.updated ? -1 : 1; });
      return q.reduce(function (p, r) { return p.then(function () {
        if (W.navigator && W.navigator.onLine === false && be !== BACKENDS.device) return;
        if (I.num) return W.TABNUM.before(I, r).then(function (go) { return go ? out(r) : I.store.put(r); });
        return out(r);
      }); }, Promise.resolve());
      function out(r) {
        r.sent = isoNow();
        return (r.hand && I.flow ? I.flow.send(r).then(function (x) { return x.plain ? be.send(r, I.A) : x; }) : be.send(r, I.A)).then(function (x) { if (x && x.keep) return I.store.put(r); r.state = "sent"; r.error = ""; notifyOut(I, r); return I.acc && I.acc.sent(r) ? I.store.del(r.id) : I.store.put(r); }, function (e) { if (I.acc && I.acc.failed(r, e)) return I.store.del(r.id); r.sent = ""; r.tries = (r.tries || 0) + 1; r.error = String(e && e.message || e); return I.store.put(r); });
      }
    }).then(function () { I.flushing = null; if (I.acc) I.acc.refresh(); if (I.view === "home") showHome(I); ntGo(I); }, function () { I.flushing = null; });
    return I.flushing;
  }

  /* ---------- drawing ---------- */
  /* where the bar shows (cfg.bar): "all" pages, "inside" = not on the main menu, "none" */
  function barOn(I) { var m = I.A.cfg.bar; return m === "none" ? false : m === "inside" ? !(I.view === "form" && !I.stack.length) : true; }
  /* the phone's own status bar follows: the bar's color, or the page's where the bar is hidden */
  function tint(I, c) { if (I.opts.test) return; var m = W.document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute("content", c); }
  function bar(I, title, back) {
    if (typeof TABMARK !== "undefined") TABMARK.show(I);
    var chip = I.A.cfg.trial ? '<button type="button" class="ta-test" data-try="1" aria-haspopup="dialog">' + esc(tr(I, "Test version")) + "</button>" : I.A.cfg.stage === "test" ? '<span class="ta-test" title="Testing copy">' + esc(tr(I, "Test")) + "</span>" : "", kit = I.A.cfg.kit && !back && I.view !== "form" ? '<a class="ta-kit" href="' + esc(I.A.cfg.kit.home) + '">&#8249; ' + esc(tr(I, "All forms")) + "</a>" : "";
    var f = I.A.form, bg = I.A.cfg.color || (/^#|^[a-z]+$/i.test(f.color || "") ? f.color : "#0B3A63"), fg = I.A.cfg.textcolor || f.textcolor || "#fff", on = !(W.navigator && W.navigator.onLine === false);
    if (!barOn(I)) {
      tint(I, "#F4F6F8");
      return '<div class="ta-slim">' + (back && I.view === "form" && I.stack.length ? '<button type="button" class="ta-slimback" data-a="back">&#8249; ' + esc(tr(I, "Back")) + "</button>" : "") + kit + chip + '<span class="ta-spin" hidden></span><span class="ta-net ' + (on ? "on" : "off") + '">' + esc(tr(I, on ? "Online" : "Offline")) + "</span></div>" +
        (I.view === "form" ? "" : '<h1 class="ta-name">' + (/^data:image\/(png|jpeg|gif|webp);/.test(I.A.cfg.logo || "") ? '<img class="ta-logo" src="' + esc(I.A.cfg.logo) + '" alt="">' : "") + esc(title) + "</h1>");
    }
    tint(I, bg);
    return '<div class="ta-bar" style="background:' + esc(bg) + ";color:" + esc(fg) + '">' + (back ? '<button type="button" class="ta-back" data-a="back" aria-label="' + esc(tr(I, "Back")) + '">&#8249;</button>' : "") + kit + (/^data:image\/(png|jpeg|gif|webp);/.test(I.A.cfg.logo || "") ? '<img class="ta-logo" src="' + esc(I.A.cfg.logo) + '" alt="">' : "") + '<span class="t">' + esc(title) + '</span>' + chip + '<span class="ta-spin" hidden></span><span class="ta-net ' + (on ? "on" : "off") + '">' + esc(tr(I, on ? "Online" : "Offline")) + "</span></div>";
  }
  function showHome(I) {
    if (I.acc && I.acc.hold()) return Promise.resolve();
    if (I.view !== "home" && I.cards) I.cards.left = true; I.view = "home"; I.rec = null; I.lang = I.A.cfg.lang || "en";
    return I.store.all().then(function (L) {
      if (I.cards && I.view !== "home") return; /* something was opened meanwhile */
      L.sort(function (a, b) { return (b.updated || "") < (a.updated || "") ? -1 : 1; });
      var dr = L.filter(function (r) { return r.state === "draft"; }), ob = L.filter(function (r) { return r.state === "outbox"; }), se = L.filter(function (r) { return r.state === "sent"; }).slice(0, 50);
      function list(rs, kind) { if (!rs.length) return '<div class="ta-none">' + esc(tr(I, "Nothing here yet.")) + "</div>"; return rs.map(function (r) { return '<button type="button" class="ta-rec" data-open="' + esc(r.id) + '"><span class="rt">' + esc(r.title || r.id) + '</span><span class="rd">' + esc(whenOf(I, r.updated)) + (r.status ? " &middot; " + esc(r.status) : "") + (kind === "ob" && r.error ? '<br><span class="re">' + esc(r.error) + "</span>" : "") + "</span></button>"; }).join(""); }
      var name = I.A.cfg.name || plain(I.A.form.formname || "App");
      if (I.tm) I.tm.prune(L);
      var head = bar(I, name, false) + (I.tm ? I.tm.strip() : "") + '<div class="ta-body ta-home">' +
        (I.acc && I.acc.line() ? I.acc.line() : "") + (I.A.cfg.askUser !== false && !(I.acc && I.acc.me) ? '<div class="ta-user">' + esc(tr(I, "Your name")) + ': <b>' + esc(I.user || "-") + '</b> <button type="button" class="ta-link" data-a="user">' + esc(tr(I, "Change")) + "</button></div>" : "") +
        '<button type="button" class="ta-big" data-a="new">+ ' + esc(tr(I, "New record")) + "</button>";
      if (I.cards && !I.cards.left && I.cards.same(head, L)) return;
      I.el.innerHTML = head + (I.cards ? I.cards.html(L) :
        "<h4>" + esc(tr(I, "Drafts")) + " (" + dr.length + ")</h4>" + list(dr, "dr") +
        "<h4>" + esc(tr(I, "Waiting to send")) + " (" + ob.length + ")" + (ob.length ? ' <button type="button" class="ta-link" data-a="flush">' + esc(tr(I, "Send now")) + "</button>" : "") + "</h4>" + list(ob, "ob") +
        "<h4>" + esc(tr(I, "Sent")) + " (" + se.length + ")</h4>" + list(se, "se")) +
        '<div class="ta-foot"><button type="button" class="ta-link" data-a="dl">' + esc(tr(I, "Download my records")) + '</button> &middot; <button type="button" class="ta-link" data-a="csv">' + esc(tr(I, "Download as a spreadsheet (CSV)")) + "</button>" + (I.A.cfg.version ? " &middot; v" + esc(I.A.cfg.version) : "") + "</div></div>"; if (I.cards) { I.cards.left = false; I.cards.placed(head); }
    });
  }
  function settingsFor(I, c, value, G) {
    var s = c.settings || {}, q = { qSettings: {}, qTitle: c.text || "", qList: (c.list || []).map(function (x) { return { text: x.text === undefined || x.text === "" ? x.value : resolve(x.text, G, null), value: x.value }; }), qValue: value };
    Object.keys(s).forEach(function (k) { if (k !== "renderfunction") q.qSettings[k] = s[k]; });
    q.qSettings.extra = s.extra !== undefined ? s.extra : "";
    return q;
  }
  function runRf(I, it, c, rf, args) {
    try {
      var out = it.run(rf, args);
      if (out && out.type === "bldata") { var bd = out.bldata; return (bd.header || "") + '<div style="' + (bd.containerstyle || "display:flex;flex-wrap:wrap;gap:6px") + '">' + (bd.buttons || []).map(function (b, i) { return '<div class="bl" data-bi="' + i + '" style="' + (b.buttonstyle || "") + '">' + b.HTML + "</div>" + (b.after || ""); }).join("") + "</div>"; }
      if (out && out.type === "html") return out.html;
      if (out && out.html !== undefined) return out.html;
      return esc(TPL.tostr(out));
    } catch (e) { return null; }
  }
  var ICON = { camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>', mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>', pen: '<path d="M4 20l4-1 11-11-3-3L5 16z"/>' };
  function ic(k) { return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + ICON[k] + "</svg>"; }
  function fieldBody(I, it, c, G) {
    var rf = (c.settings || {}).renderfunction, raw = G[c.groupPath], val = raw === undefined || raw === null ? "" : raw;
    if (c.type === "photo" && val !== "") return '<div class="inp ta-media" data-ed="1">' + (/^data:image/.test(val) ? '<img src="' + esc(val) + '" alt="">' : esc(val)) + "</div>";
    if (c.type === "signature" && val !== "") return '<div class="inp ta-media" data-ed="1">' + (/^data:image/.test(val) ? '<img src="' + esc(val) + '" alt="" style="max-height:90px">' : esc(val)) + "</div>";
    if (c.type === "audio" && val !== "") return '<div class="inp ta-media" data-ed="1">' + (/^data:audio|^data:video/.test(val) ? '<audio controls src="' + esc(val) + '"></audio>' : esc(val)) + "</div>";
    if (c.type === "photo" || c.type === "signature" || c.type === "audio") return '<div class="inp ph" data-ed="1" style="border-style:dashed;height:' + (c.type === "photo" ? 64 : 54) + 'px;display:flex;align-items:center;gap:8px">' + ic(c.type === "photo" ? "camera" : c.type === "audio" ? "mic" : "pen") + esc(tr(I, c.type === "signature" ? "Sign here" : c.type === "photo" ? "Take a photo" : "Record")) + "</div>";
    var shown = val;
    if (val !== "" && c.settings && c.settings.multi && c.list && I.zoneL[c.groupPath]) shown = String(val).split(",").map(function (v) { var x = c.list.filter(function (y) { return String(y.value) === v; })[0]; return x ? resolve(x.text === undefined || x.text === "" ? x.value : x.text, G, it) : v; }).join(", ");
    else if (c.type === "list" && c.list) { var hit = c.list.filter(function (x) { return String(x.value) === String(val); })[0]; if (hit && hit.text !== undefined) shown = resolve(hit.text, G, it); }
    if (rf) { var b = runRf(I, it, c, rf, [shown, settingsFor(I, c, val, G)]); if (b !== null && timeOn() && TABTIME.is(c)) b = timeDay(I, it, c, G, rf, val, b); if (b !== null) return /data-bi="/.test(b) ? b : '<div data-ed="1" class="rfed">' + b + "</div>"; }
    if (c.type === "buttonlist") { var vs = String(val).split(","); return '<div class="blst">' + (c.list || []).map(function (x, i) { return '<div class="b' + (vs.indexOf(String(x.value)) >= 0 ? " on" : "") + '" data-bi="' + i + '">' + resolve(x.text === undefined || x.text === "" ? x.value : x.text, G, it) + "</div>"; }).join("") + "</div>"; }
    if (c.type === "integer") return '<div style="display:flex;gap:4px;align-items:center"><div class="inp' + (val === "" ? " ph" : "") + '" data-ed="1" style="flex:1">' + (val === "" ? "0" : esc(shown)) + "</div>" + ["-10", "-1", "+1", "+10"].map(function (d) { return '<span class="stepb" data-step="' + d + '">' + d + "</span>"; }).join("") + "</div>";
    if (c.type === "signed") return '<div style="display:flex;gap:4px"><div class="inp' + (val === "" ? " ph" : "") + '" data-ed="1" style="flex:1">' + (val === "" ? "0" : esc(shown)) + '</div><span class="stepb" data-step="neg">+/-</span></div>';
    if (c.type === "location") return '<div class="inp' + (val === "" ? " ph" : "") + '" data-ed="1">&#128205; ' + (val === "" ? esc(tr(I, "Get location")) : esc(val)) + "</div>";
    if (c.type === "stopwatch") return '<div class="inp' + (val === "" ? " ph" : "") + '" data-ed="1">&#9201; ' + (I.sw && I.sw.f === c.groupPath ? "&#9632; " + esc(tr(I, "Stop")) : val === "" ? "Tap to start" : esc(val) + " s") + "</div>";
    var ph = { text: tr(I, "Tap to type"), number: "0", date: tr(I, "Pick a date"), datetime: tr(I, "Pick a date"), list: tr(I, "Select..."), scanner: tr(I, "Scan"), timenow: tr(I, "Tap for the time"), phone: "Phone number", currency: "$0.00" }[c.type] || "";
    return '<div class="inp' + (val === "" ? " ph" : "") + '" data-ed="1"' + (c.settings && c.settings.multiline ? ' style="min-height:64px;white-space:pre-wrap"' : "") + ">" + (val === "" ? esc(ph) : esc(shown)) + "</div>";
  }
  function span(c, cols, sz) { var L = layoutFor(c, sz), sp = L.span; if (sp === undefined || sp === -1 || sp >= cols) return "grid-column:1/-1"; var st = typeof L.start === "number" ? "grid-column-start:" + L.start + ";" : ""; return st + "grid-column-end:span " + Math.max(1, sp) + (L.rowspan > 1 ? ";grid-row-end:span " + L.rowspan : "") + (L.alignself ? ";align-self:" + L.alignself : ""); }
  function branches(n) { var br = [{ c: n.c, ci: n.ci, kids: [] }]; n.kids.forEach(function (k) { if (k.c.cmd === "else" || k.c.cmd === "elseif") br.push({ c: k.c, ci: k.ci, kids: [] }); else br[br.length - 1].kids.push(k); }); return br; }
  function takeBranch(it, br) { for (var i = 0; i < br.length; i++) { var b = br[i]; if (b.c.cmd === "else") return b; try { if (it.expr(b.c.test, {})) return b; } catch (e) { } } return null; }
  /* is this field on the form right now, or does a show rule hide it? */
  function fieldSeen(I, f) {
    var hit = null; (function walk(L) { L.forEach(function (n) { if (hit) return; if (n.c && n.c.cmd === "field" && n.c.groupPath === f) hit = n; else walk(n.kids); }); })(I.root.kids); if (!hit) return false;
    var it = syncIt(I, ctxG(I, null), {}); for (var n = hit; n.up && n.up.c; n = n.up) if (n.up.c.cmd === "if") { var b = takeBranch(it, branches(n.up)); if (!b || b.kids.indexOf(n) < 0) return false; } return true;
  }
  function rowKey(an, i) { return an + "|" + i; }
  function cellHtml(I, it, n, cols, G, row) {
    var c = n.c, sz = I.size, a = ' data-ci="' + n.ci + '"' + (row ? ' data-row="' + esc(rowKey(row.an, row.i)) + '"' : "") + ' style="' + span(c, cols, sz) + '"', bad = I.showReq && c.cmd === "field" && c.required === "Y" && !(I.num && W.TABNUM.has(I, c.groupPath)) && String(G[c.groupPath] === undefined ? "" : G[c.groupPath]).trim() === "" && !(row && rowUnused(I, row.an, row.r));
    switch (c.cmd) {
      case "field":
        if (c._ih || (I.acHide && I.acHide[c.groupPath])) return ""; if (I.tm && I.tm.skip(row && row.an, row && row.r)) bad = false;
        var vr = c.variant || "", lab = vr === "notitle" ? "" : '<div class="lab' + (vr === "mediumtitle" ? " lm" : vr === "largetitle" ? " ll" : "") + '">' + (c.text === undefined || c.text === "" ? esc(c.groupPath) : resolve(c.text, G, it)) + (c.required === "Y" ? ' <span class="rq">*</span>' : "") + "</div>";
        if (I.tm && I.tm.f[c.groupPath]) { var tv = String(G[c.groupPath] === undefined || G[c.groupPath] === null ? "" : G[c.groupPath]); return '<div class="cell ta-tm' + (c.readonly === "Y" || I.ro ? " ro" : "") + (bad ? " ta-bad" : "") + '"' + a + ">" + lab + I.tm.body(c, row, tv !== "" && (c.settings || {}).renderfunction ? fieldBody(I, it, c, G) : "") + (c.help ? '<div class="hp">' + esc(plain(c.help, I.lang)) + "</div>" : "") + "</div>"; }
        if (c._cf && c._cf.rules && c._cf.rules.length) return cfCell(c, "cell" + (c.readonly === "Y" || I.ro ? " ro" : "") + (bad ? " ta-bad" : ""), a, lab, fieldBody(I, it, c, G) + (c.help ? '<div class="hp">' + esc(plain(c.help, I.lang)) + "</div>" : ""), G[c.groupPath]);
        return '<div class="cell' + (c.readonly === "Y" || I.ro ? " ro" : "") + (bad ? " ta-bad" : "") + '"' + a + ">" + lab + fieldBody(I, it, c, G) + (c.help ? '<div class="hp">' + esc(plain(c.help, I.lang)) + "</div>" : "") + (I.num ? W.TABNUM.note(I, c) : "") + "</div>";
      case "heading":
        var hs = (c.settings && c.settings.color ? "color:" + esc(c.settings.color) + ";" : "") + (c.settings && c.settings.textalign ? "text-align:" + esc(c.settings.textalign) + ";" : "");
        return '<div class="cell"' + a + '><div class="hd h-' + esc(c.type || "") + '" style="' + hs + '">' + resolve(c.text, G, it) + "</div></div>";
      case "html": return zoneCell(I, it, n, G, row, a) || '<div class="cell"' + a + ">" + resolve(c.text, G, it) + "</div>";
      case "goTo": return '<div class="cell tile"' + a + '><div class="tilebtn" style="' + (c.settings && c.settings.color ? "background:" + esc(c.settings.color) + ";color:#fff" : "") + '">' + esc(plain(c.text || "Next Page", I.lang)) + "<span>&#8594;</span></div></div>";
      case "target": return '<div class="ta-target" data-target="' + esc(c.name || "") + '"></div>';
      case "setError": return '<div class="cell"' + a + '><div style="color:#C62828;font-weight:700">' + (c.message ? resolve(c.message, G, it) : "&#9888; " + esc(plain(c.text, I.lang))) + "</div></div>";
      case "changeStatus": case "button":
        if (I.ro) return "";
        var rf = (c.settings || {}).renderfunction, body = null, t = resolve(c.text, G, it); if (I.flow && c.cmd === "changeStatus") t = I.flow.label(c, t);
        if (rf) { var q = { qSettings: {} }; if ((c.settings || {}).extra !== undefined) q.qSettings.extra = c.settings.extra; body = runRf(I, it, c, rf, [t, q]); }
        return '<div class="cell ta-act"' + a + ">" + (body !== null ? body : '<div class="submit" style="' + (c.settings && c.settings.color ? "background:" + esc(c.settings.color) : "") + '">' + esc(plain(t, I.lang)) + "</div>") + "</div>";
      case "pageStart":
        var prf = (c.settings || {}).renderfunction, tb = null, tt = resolve(c.text, G, it);
        if (prf) tb = runRf(I, it, c, prf, [tt, settingsFor(I, c, "", G)]);
        return '<div class="cell tile" data-ci="' + n.ci + '" data-go="' + n.ci + '" style="grid-column:1/-1;cursor:pointer">' + (tb !== null ? tb : '<div class="tilebtn">' + esc(plain(tt, I.lang)) + '<span style="color:#6B7480">&#8250;</span></div>') + "</div>";
      case "sectionStart":
        var L = layoutFor(c, sz), sc = Math.max(1, L.cols || 1), bg = c.settings && c.settings.color ? "background:" + esc(c.settings.color) + ";" : "", bc = c.settings && c.settings.bordercolor ? "border-color:" + esc(c.settings.bordercolor) + ";" : "";
        return '<div class="cell" data-ci="' + n.ci + '" style="' + (cols > 1 && L.span && L.span !== -1 && L.span < cols ? span(c, cols, sz) : "grid-column:1/-1") + '"><div class="sec' + (L.border ? " b" : "") + '" style="' + bg + bc + (L.indent ? "margin-left:14px;" : "") + '">' + (c.text ? '<div class="hd" style="margin-bottom:6px">' + resolve(c.text, G, it) + "</div>" : "") + gridHtml(I, it, n.kids, sc, G, row) + "</div></div>";
      case "dataGroupStart":
        if (c._hide) return "";
        var an = c.arrayname || c.groupPath || ("Group" + n.ci), rows = Array.isArray(I.rec.data[an]) ? I.rec.data[an] : (I.rec.data[an] = []), gc = Math.max(1, +layoutFor(c, sz).cols || 1);
        var h = rows.map(function (r, i) { var RG = {}; Object.keys(G).forEach(function (k) { RG[k] = G[k]; }); Object.keys(r).forEach(function (k) { RG[k] = r[k]; }); var rw = { an: an, i: i, r: r }, it2 = syncIt(I, RG, {}); return '<div class="ta-row"><div class="dgh">' + esc(tr(I, "Row")) + " " + (i + 1) + (I.ro || c._ro ? "" : '<button type="button" class="ta-link ta-rm" data-rmrow="' + esc(rowKey(an, i)) + '">' + esc(plain(c.deletemsg, I.lang) || tr(I, "Remove row")) + "</button>") + "</div>" + gridHtml(I, it2, n.kids, gc, RG, rw) + "</div>"; }).join("");
        return '<div class="cell" data-ci="' + n.ci + '" style="grid-column:1/-1"><div class="dgbox">' + (c.text ? '<div class="dgh">' + esc(plain(c.text, I.lang)) + "</div>" : "") + h + (I.ro || c._ro ? "" : '<button type="button" class="tilebtn ta-add" data-addrow="' + esc(an) + '">+ ' + esc(plain(c.newmsg, I.lang) || tr(I, "Add row")) + "</button>") + "</div></div>";
      case "countdown": if (I.tm && c._cd) return '<div class="cell ta-tm"' + a + '><div class="lab">' + (resolve(c.text, G, it) || "Countdown") + "</div>" + I.tm.body({ groupPath: c._cd, text: c.text }, row, "") + "</div>"; return '<div class="cell"' + a + '><div class="submit" style="background:' + esc((c.settings && c.settings.countdowncolor) || "#0B3A63") + '">&#9203; ' + esc(plain(c.text, I.lang) || "Countdown") + "</div></div>";
      default: return "";
    }
  }
  /* ---------- a numbered diagram: tapped, and the list it belongs to takes the answer (rt_zone.js) ---------- */
  function zoneOf(I, ci) {
    var z = I.zones[ci]; if (!z) return null; var f = I.A.form.cmds[z.f];
    return f._ih || (I.acHide && I.acHide[f.groupPath]) ? null : z; /* a hidden question: a picture, as before */
  }
  function zoneCell(I, it, n, G, row, a) {
    var z = zoneOf(I, n.ci), c = n.c; if (!z) return ""; if (!TABZONE.seen(I.root, n.ci, z.f, function (t) { try { return it.expr(t, {}); } catch (e) { return false; } })) return '<div class="cell ta-zone" style="display:none"></div>'; /* the question is hidden by a show rule, so is its drawing */
    var f = I.A.form.cmds[z.f], v = G[f.groupPath], S = f.settings || {}, miss = I.showReq && f.required === "Y" && String(v === undefined || v === null ? "" : v).trim() === "" && !(row && rowUnused(I, row.an, row.r));
    var h = TABZONE.draw(resolve(c.text, G, it), { by: z.by, n: z.n, own: c.comment === TABZONE.TAG, raw: c.text, on: TABZONE.picked(f, v), multi: !!S.multi, still: !!I.ro || f.readonly === "Y" || S.readonly === true || S.readonly === "Y", label: plain(resolve(f.text || f.groupPath, G, it), I.lang),
      names: (f.list || []).map(function (x) { return plain(resolve(x.text === undefined || x.text === "" ? x.value : x.text, G, it), I.lang); }), say: { one: tr(I, "tap the spot"), many: tr(I, "tap every spot that fits"), picked: tr(I, "Picked"), none: tr(I, "Nothing picked yet"), hint: tr(I, "or use the list") } });
    return h ? '<div class="cell ta-zone' + (miss ? " ta-zbad" : "") + '"' + a + ">" + h + "</div>" : "";
  }
  function zonePick(I, ci, k, row) { var z = zoneOf(I, ci), f = z && I.A.form.cmds[z.f]; if (!f || I.ro || f.readonly === "Y") return; var gp = f.groupPath, x = (f.list || [])[z.by[k]], set = function () { var v = TABZONE.put(f, z.by, k, getV(I, f, row)); if (v !== null) setV(I, f, row, v); };
    if (!x || !I.parsed || !findFn(I.parsed, ["*editor_" + gp])) return set();
    /* the list works out its choices when it opens (ON *editor_Field): ask it first, and open it when it doesn't have this one now */
    var m = { qList: (f.list || []).map(function (y) { return { text: y.text === undefined ? y.value : y.text, value: y.value }; }), qValue: getV(I, f, row), qTitle: f.text || "" };
    runOn(I, ["*editor_" + gp], [m], row).then(function () {
      if (I.view !== "form" || !I.rec) return; settle(I); if (!Array.isArray(m.qList) || m.qList.some(function (y) { return String(y && typeof y === "object" ? y.value : y) === String(x.value); }) || TABZONE.picked(f, getV(I, f, row))[z.by[k]]) return set();
      var c = I.el.querySelector('.cell[data-ci="' + z.f + '"]' + (row ? '[data-row="' + rowKey(row.an, row.i).replace(/"/g, "") + '"]' : ":not([data-row])")); if (c) { if (c.scrollIntoView) c.scrollIntoView({ block: "center" }); openEditor(I, f, row, c); }
    }); }
  /* a spot that says left or right fills in the Side question after it, when that question is on the page */
  function zoneSide(I, c, row, old, v) {
    if (!I.rec || I.ro) return; var L = I.A.form.cmds, r = TABZONE.side(L, I.zones, L.indexOf(c), old, v, function (x) { return getV(I, x, row); }, function (t) { return plain(t, "en"); }), f = r && L[r.f]; if (!f || f.readonly === "Y") return;
    if (I.el.querySelector('.cell[data-ci="' + r.f + '"]' + (row ? '[data-row="' + rowKey(row.an, row.i).replace(/"/g, "") + '"]' : ":not([data-row])"))) setV(I, f, row, r.v);
  }
  function zoneKey(I, e) { if (I.view !== "form" || !I.rec) return; var k = TABZONE.key(e), cell = k && e.target.closest(".cell[data-ci]"); if (cell) zonePick(I, +cell.dataset.ci, k, rowFor(I, cell)); }
  /* the spot that has the keyboard, so it can have it again after the page is drawn again */
  function zoneAt(I) { var g = document.activeElement, c = g && g.getAttribute && g.getAttribute("role") === "option" && g.getAttribute("data-z") && I.el.contains(g) && g.closest(".cell[data-ci]"); return c ? [c.getAttribute("data-ci"), c.getAttribute("data-row"), g.getAttribute("data-z")] : null; }
  function zoneBack(I, w) { [].forEach.call(I.el.querySelectorAll('.ta-zone[data-ci="' + w[0] + '"]'), function (c) { if (c.getAttribute("data-row") === w[1]) TABZONE.back(c, w[2]); }); }
  function gridHtml(I, it, kids, cols, G, row) {
    var h = "";
    kids.forEach(function (n) {
      if (I.tm && I.tm.halt(row)) return; /* a time lock: nothing after it shows until the time is up */
      if (n.c.cmd === "if") { var b = takeBranch(it, branches(n)); if (b) h += gridHtml(I, it, b.kids, cols, G, row).replace(/^<div class="g" style="--c:\d+">/, "").replace(/<\/div>$/, ""); return; }
      if (n.c.cmd === "else" || n.c.cmd === "elseif") return;
      h += cellHtml(I, it, n, cols, G, row); if (I.tm && (n.c.cmd === "field" || n.c._cd)) h += I.tm.after(n.c._cd || n.c.groupPath, row);
    });
    return '<div class="g" style="--c:' + cols + '">' + h + "</div>";
  }
  function topCols(I, node) {
    var L = node.c ? layoutFor(node.c, I.size) : {}, n = +L.cols || 0; if (n > 0) return n;
    (function walk(kids) { kids.forEach(function (k) { if (k.c.cmd === "if") { walk(k.kids); return; } if (k.c.cmd === "else" || k.c.cmd === "elseif") return; var sp = +layoutFor(k.c, I.size).span; if (sp > n) n = sp; }); })(node.kids);
    return Math.max(1, Math.min(n, 12));
  }
  /* While someone types, or while a finger is down, the screen must not be redrawn: a redraw removes the box they type in (which closes the phone's keyboard)
     or the thing they are tapping. paint() then only notes that a redraw is due, and it runs when the editor closes or the tap is over. */
  function editing(I) { if (I.edit && !I.el.contains(I.edit.el)) I.edit = null; return !!I.edit; }
  function settle(I) { if (I.due && !I.press && !I.hold && !editing(I)) paint(I); }
  function holdTaps(I) {
    var tm = 0, up = function (ms) { clearTimeout(tm); tm = setTimeout(function () { I.press = false; settle(I); }, ms); };
    I.el.addEventListener("pointerdown", function () { I.press = true; up(5000); /* in case the finger is never seen to lift */ }, true);
    /* on a touch screen the old field loses focus after pointerup and just before the click, so wait for the click */
    W.addEventListener("pointerup", function () { if (I.press) up(500); }, true);
    W.addEventListener("pointercancel", function () { if (I.press) up(0); }, true);
    I.el.addEventListener("click", function () { clearTimeout(tm); I.press = false; }, true);
    I.el.addEventListener("click", function (e) {
      /* iPhones keep the old field focused when something else is tapped: keep its answer first, without redrawing under the tap */
      if (editing(I) && !I.edit.el.contains(e.target)) { I.press = true; I.edit.end(); I.press = false; }
      onClick(I, e); settle(I);
    });
  }
  /* keep the open field above the phone's keyboard and below the bar */
  function inView(I) {
    if (!editing(I)) return;
    var v = W.visualViewport, top = v ? v.offsetTop : 0, h = v ? v.height : W.innerHeight, b = I.edit.el.getBoundingClientRect(), barH = (I.el.querySelector(".ta-bar,.ta-slim") || { offsetHeight: 0 }).offsetHeight || 0, d = 0;
    if (b.bottom > top + h - 12) d = b.bottom - (top + h - 12); if (b.top - d < top + barH + 8) d = b.top - (top + barH + 8);
    if (d && W.scrollBy) W.scrollBy(0, d);
    if (I.edit.fit) I.edit.fit();
  }
  function netChip(I) { var n = I.el.querySelector(".ta-net"), on = !(W.navigator && W.navigator.onLine === false); if (n) { n.className = "ta-net " + (on ? "on" : "off"); n.textContent = tr(I, on ? "Online" : "Offline"); } }
  function paint(I) {
    if (I.num && I.rec) W.TABNUM.look(I);
    if (I.view !== "form" || !I.rec) { I.due = false; return; }
    timeFollow(I).forEach(function (x) { changed(I, x.c, x.row); });
    if (I.press || I.hold || editing(I)) { I.due = true; netChip(I); return; }
    I.due = false; if (I.tm) { I.tm.look(); I.tm.begin(); }
    I.size = sizeNow();
    var G = ctxG(I, null), it = syncIt(I, G, {}), node = I.root, title = I.A.cfg.name || plain(I.A.form.formname || "Form", I.lang);
    I.stack = I.stack.filter(function (ci) { return !!find(I.root, ci); });
    I.stack.forEach(function (ci) { var f = find(I.root, ci); if (f) { node = f; title = plain(resolve(f.c.text, G, it), I.lang); } });
    var solo = I.inv || (I.acc && I.acc.guest) || (I.flow && I.flow.link); /* one form and nothing else: a one-time link, or a guest at an event */
    var top = !I.stack.length, act = top && !I.ro && solo ? (I.inv && I.inv.copy ? '<label class="ta-copyme"><input type="checkbox" data-copyme="1"' + (I.copyMe ? " checked" : "") + "> " + esc(tr(I, "Email me a copy of my answers")) + "</label>" : "") + '<div class="ta-acts"><button type="button" class="ta-pri" data-a="submit">' + esc(tr(I, "Submit")) + "</button></div>" : top && !I.ro ? '<div class="ta-acts">' + '<button type="button" class="ta-pri" data-a="submit">' + esc(tr(I, "Submit")) + '</button><button type="button" class="ta-sec" data-a="save">' + esc(tr(I, "Save draft")) + "</button>" + (I.rec.state === "draft" ? '<button type="button" class="ta-sec ta-del" data-a="deldraft">' + esc(tr(I, "Delete")) + "</button>" : "") + "</div>" : "";
    var ro = I.ro ? '<div class="ta-ro">' + esc(tr(I, "Read only: this record was sent.")) + ' <button type="button" class="ta-link" data-a="copy">' + esc(tr(I, I.A.cfg.calls ? "Update this " + I.A.cfg.calls.what : "Copy to a new record")) + "</button></div>" : "";
    if (I.flow) { act = I.flow.acts(act, top); ro = I.flow.head(ro); }
    /* with no bar: a page without a heading of its own shows its name, and the main menu gets its way back to the records at the end */
    var slim = !barOn(I), k0 = node.kids[0] && node.kids[0].c, nm = slim && !top && !(k0 && (k0.cmd === "html" || k0.cmd === "heading")) ? '<h1 class="ta-name">' + esc(title) + "</h1>" : "";
    if (slim && top && !solo) act += '<div class="ta-foot"><button type="button" class="ta-link" data-a="back">&#8249; ' + esc(tr(I, "Back to my records")) + "</button></div>";
    var sc = I.el.querySelector(".ta-body"), keep = sc ? sc.scrollTop : 0, same = I.lastNode === node;
    var foc = W.TABMAP && I.mapUi ? document.activeElement : null; /* taking the page down drops the focus */
    var zat = zoneAt(I), tat = timeOn() && TABTIME.at(I.el);
    var lockd = I.tm && !I.ro && node.c ? I.tm.pageHtml(node.c.text) : "";
    I.el.innerHTML = bar(I, title, !(solo && top)) + (I.tm ? I.tm.strip() : "") + '<div class="ta-body ph-body sz-' + I.size + '">' + ro + nm + (lockd || gridHtml(I, it, node.kids, topCols(I, node), G, null)) + act + "</div>"; if (I.tm) I.tm.placed(); if (I.pr) I.pr.placed(it, G); if (I.al) { I.al.look(); I.al.placed(); }
    I.lastNode = node;
    if (zat && same) zoneBack(I, zat);
    if (timeOn() && !I.ro) { TABTIME.marks(I.el, I.A.form.cmds, function (c) { return plain(resolve(c.text || c.groupPath, G, it), I.lang); }); if (tat && same) TABTIME.back(I.el, tat); }
    spin(I);
    if (W.TABMAP) W.TABMAP.place(I, foc); /* the live map (rt_map.js), only in apps that have one */
    var nb = I.el.querySelector(".ta-body"); if (nb && same) nb.scrollTop = keep;
    if (I.target) { var tg = I.el.querySelector('[data-target="' + I.target.replace(/"/g, "") + '"]'); I.target = ""; if (tg && tg.scrollIntoView) tg.scrollIntoView({ block: "start" }); }
  }
  function find(node, ci) { for (var k = 0; k < node.kids.length; k++) { var n = node.kids[k]; if (n.ci === ci) return n; var r = find(n, ci); if (r) return r; } return null; }
  function rowFor(I, cell) { var k = cell && cell.getAttribute("data-row"); if (!k) return null; var p = k.lastIndexOf("|"), an = k.slice(0, p), i = +k.slice(p + 1), r = (I.rec.data[an] || [])[i]; return r ? { an: an, i: i, r: r } : null; }
  /* ---------- conditional formatting: the field's bands, as the builder set them (first match wins) ---------- */
  function cfKind(c) { if (!c || c.cmd !== "field" || /^(photo|signature|audio|location|stopwatch)$/.test(c.type || "")) return ""; if (/^(number|integer|currency|signed|decimal)$/.test(c.type || "")) return "num"; if (/^(date|datetime)$/.test(c.type || "")) return "date"; return "text"; }
  function cfNum(v) { var s = String(v === undefined || v === null ? "" : v).replace(/,/g, "").trim(); return s !== "" && isFinite(+s) ? +s : NaN; }
  function cfDay(v) { var s = String(v || "").trim(), m = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(s), d; if (m) d = new Date(+m[1], +m[2] - 1, +m[3]); else if ((m = /^(\d{1,2})\/(\d{1,2})\/(\d{2,4})/.exec(s))) { var y = +m[3]; if (y < 100) y += 2000; d = new Date(y, +m[1] - 1, +m[2]); } else { d = new Date(s); if (isNaN(d)) return NaN; d = new Date(d.getFullYear(), d.getMonth(), d.getDate()); } return isNaN(d) ? NaN : Math.round(d.getTime() / 864e5); }
  function cfMatch(kind, r, v) {
    var s = v === undefined || v === null ? "" : String(v), blank = s.trim() === "", a = r.a === undefined ? "" : String(r.a), b = r.b === undefined ? "" : String(r.b);
    if (r.op === "blank") return blank; if (blank) return false; if (r.op === "notblank") return true;
    if (kind === "num") { var x = cfNum(s); if (isNaN(x)) return false; if (r.op === "range") return (a === "" || x >= cfNum(a)) && (b === "" || x <= cfNum(b)) && (a !== "" || b !== ""); if (r.op === "eq") return a !== "" && x === cfNum(a); if (r.op === "ne") return a !== "" && x !== cfNum(a); return false; }
    if (kind === "date") { var t0 = new Date(), t = Math.round(new Date(t0.getFullYear(), t0.getMonth(), t0.getDate()).getTime() / 864e5), dd = cfDay(s); if (isNaN(dd)) return false; if (r.op === "before") return dd < t; if (r.op === "after") return dd > t; if (r.op === "today") return dd === t; if (r.op === "within") { var n = cfNum(a); return !isNaN(n) && Math.abs(dd - t) <= n; } return false; }
    if (r.op === "eq") return s === a; if (r.op === "ne") return s !== a; if (a === "") return false;
    if (r.op === "contains") return s.indexOf(a) >= 0; if (r.op === "notcontains") return s.indexOf(a) < 0; if (r.op === "begins") return s.indexOf(a) === 0; if (r.op === "ends") return s.length >= a.length && s.slice(s.length - a.length) === a; return false;
  }
  function cfBand(c, v) { var cf = c && c._cf, k = cfKind(c); if (!cf || !k || !cf.rules || !cf.rules.length) return null; for (var i = 0; i < cf.rules.length; i++) if (cfMatch(k, cf.rules[i], v)) return { i: i, r: cf.rules[i] }; return null; }
  function cfTint(hex, a) { var n = parseInt(String(hex || "#6B7280").slice(1), 16); if (isNaN(n)) n = 0x6B7280; var f = function (x) { return Math.round(x + (255 - x) * a); }; return "#" + ((1 << 24) + (f(n >> 16 & 255) << 16) + (f(n >> 8 & 255) << 8) + f(n & 255)).toString(16).slice(1); }
  function cfCell(c, cls, a, lab, body, v) {
    var hit = cfBand(c, v); if (!hit) return '<div class="' + cls + '"' + a + ">" + lab + body + "</div>";
    var s = c._cf.show || {}, col = /^#[0-9a-f]{6}$/i.test(hit.r.color || "") ? hit.r.color : "#6B7280", chip = '<span class="ta-cfchip" style="background:' + col + '">' + (hit.r.svg || "") + "<span>" + esc(hit.r.name || "") + "</span></span>";
    if (s.label && lab) lab = lab.replace('<div class="lab', '<div style="color:' + col + '" class="ta-cflab lab');
    if (s.field !== false) body = '<div class="ta-cfval" style="--cfc:' + col + ";--cfbg:" + cfTint(col, 0.86) + '">' + body + "</div>";
    if (s.badge !== false) body += '<div class="ta-cfbadge">' + chip + "</div>";
    if (s.row) { cls += " ta-cfrow"; a = a.replace('style="', 'style="--cfc:' + col + ";--cfbg:" + cfTint(col, 0.9) + ";"); }
    return '<div class="' + cls + '"' + a + ">" + lab + body + "</div>";
  }
  function getV(I, c, row) { var v = row ? row.r[c.groupPath] : I.rec.data[c.groupPath]; return v === undefined || v === null ? "" : v; }
  function setV(I, c, row, v) { var old = getV(I, c, row); if (row) { row.r[c.groupPath] = v; rowMark(I, row.an, c.groupPath, v); } else I.rec.data[c.groupPath] = v; if (c.groupPath === "UserLanguage" && v) I.lang = v; if (String(old) !== String(v)) { var tf = timeFollow(I); changed(I, c, row); tf.forEach(function (x) { changed(I, x.c, x.row); }); } paint(I); if (c.list && I.zoneL && I.zoneL[c.groupPath]) zoneSide(I, c, row, old, v); }

  /* ---------- taps ---------- */
  function onClick(I, e) {
    if (I.al && I.al.click(e)) return;
    if (e.target.closest(".ta-mapc")) return; /* the map answers its own taps */
    var a = e.target.closest("[data-a]");
    if (a) {
      var k = a.dataset.a;
      if (k === "prgo") { if (I.pr && I.view === "form") I.pr.go(a.dataset.p); return; }
      if (k === "new") { newRecord(I); return; }
      if (k === "invnew") { if (I.inv && I.inv.multi) inviteFresh(I); return; }
      if (k === "user") { var n = W.prompt ? W.prompt(tr(I, "Your name"), I.user || "") : null; if (n !== null && n !== undefined) { I.user = String(n).trim(); try { localStorage.setItem("tabapp-" + I.ns + "-user", I.user); } catch (er) { } showHome(I); } return; }
      if (k === "flush") { flush(I); return; }
      if (k === "dl") { I.store.all().then(function (L) { download("records_" + (I.A.form.formid || "app") + ".json", JSON.stringify(L.map(function (r) { return payload(r, I.A); }), null, 1)); }); return; }
      if (k === "back") { if (I.stack.length) { I.stack.pop(); paint(I); return; } if (I.inv || (I.acc && I.acc.guest) || (I.flow && I.flow.link)) return; var leave = function () { if (I.ro) return showHome(I); return saveDraft(I, true).then(function () { showHome(I); }); }; leave(); return; }
      if (k === "save") { saveDraft(I); return; }
      if (k === "deldraft") { var rid = I.rec && I.rec.id; ask(I, "", tr(I, "Delete this draft?"), [tr(I, "Delete"), tr(I, "Cancel")]).then(function (n) { if (n !== 1 || !rid) return; I.rec = null; if (I.tm) I.tm.gone(rid); if (I.al) I.al.gone(rid); I.store.del(rid).then(function () { showHome(I); }); }); return; }
      if (k === "csv") { I.store.all().then(function (L) { download("records_" + (I.A.form.formid || "app") + ".csv", toCsv(I, L), "text/csv"); }); return; }
      if (k === "home") { showHome(I); return; }
      if (k === "submit") { (I.chain || Promise.resolve()).then(function () { return submit(I, ""); }); return; }
      if (k === "copy") { var d = clone(I.rec.data); if (I.A.cfg.calls) d = callUpdate(I, d); newRecord(I, d); return; }
    }
    var op = e.target.closest("[data-open]"); if (op) { openRecord(I, op.dataset.open); return; }
    if (I.view !== "form" || !I.rec) return;
    var add = e.target.closest("[data-addrow]"); if (add) { var an = add.dataset.addrow; (I.rec.data[an] = I.rec.data[an] || []).push({}); I.rec.dirty = true; paint(I); return; }
    var rm = e.target.closest("[data-rmrow]"); if (rm) { var k2 = rm.dataset.rmrow, p = k2.lastIndexOf("|"), an2 = k2.slice(0, p), ix = +k2.slice(p + 1); ask(I, "", plain(((I.groups[an2] || {}).c || {}).deletemsg, I.lang) || tr(I, "Remove row") + " " + (ix + 1) + "?", [tr(I, "Delete"), tr(I, "Cancel")]).then(function (b) { if (b === 1) { I.rec.data[an2].splice(ix, 1); I.rec.dirty = true; paint(I); runOn(I, ["*button_UPDATERESULTS"], [], null); } }); return; }
    if (e.target.closest("input,select,textarea,audio,.ta-choices")) return;
    var cell = e.target.closest(".cell[data-ci]"); if (!cell) return;
    var ci = +cell.dataset.ci, c = I.A.form.cmds[ci], row = rowFor(I, cell);
    var go = e.target.closest("[data-go]"); if (go && c.cmd === "pageStart") { I.stack.push(ci); paint(I); var b = I.el.querySelector(".ta-body"); if (b) b.scrollTop = 0; return; }
    if (I.ro) return;
    if (c.cmd === "html") { var zk = zoneOf(I, ci) ? TABZONE.hit(e, cell) : 0; if (zk) zonePick(I, ci, zk, row); return; }
    if (c.cmd === "button") { var dg = row ? row.an : "", nm = c.name || ""; if (I.num && nm === "GETNUMBER") { W.TABNUM.askNow(I); return; } var ran = runOn(I, ["*button_" + nm + "_" + dg, "*button_" + nm + "_", "*button_" + nm], [], row); if (I.al) I.al.btn(nm, ran); return; }
    if (c.cmd === "changeStatus") { (I.chain || Promise.resolve()).then(function () { return submit(I, c.target || ""); }); return; }
    if (c.cmd === "goTo") { if (c.type === "nextPage") { var pages = []; (function walk(n) { n.kids.forEach(function (x) { if (x.c.cmd === "pageStart") pages.push(x.ci); walk(x); }); })(I.root); var cur = I.stack[I.stack.length - 1], j = pages.indexOf(cur); if (j >= 0 && j + 1 < pages.length) { I.stack[I.stack.length - 1] = pages[j + 1]; paint(I); } } else { I.target = c.target || ""; paint(I); } return; }
    if (c.cmd !== "field" || c.readonly === "Y") return;
    var stp = e.target.closest("[data-step]"), bi = e.target.closest("[data-bi]");
    if (!bi && c.list && c.list.length > 1 && c.type === "buttonlist") { var hx = choiceAt(I, e.target, cell, c); if (hx >= 0) bi = { dataset: { bi: String(hx) } }; }
    if (stp) { var nv = Number(getV(I, c, row) || 0), d2 = stp.dataset.step; setV(I, c, row, String(d2 === "neg" ? -nv : nv + Number(d2))); return; }
    if (bi && c.list) { var x = c.list[+bi.dataset.bi]; if (!x) return; var curv = String(getV(I, c, row)), v = String(x.value); if (c.settings && c.settings.multi) { var arr = curv ? curv.split(",") : [], q = arr.indexOf(v); if (q >= 0) arr.splice(q, 1); else arr.push(v); setV(I, c, row, arr.join(",")); } else setV(I, c, row, curv === v ? "" : v); return; }
    openEditor(I, c, row, cell);
  }
  /* a look from the form's own library has no data-bi: match the tapped item by its words */
  function choiceAt(I, t, stop, c) {
    var norm = function (x) { return String(x == null ? "" : x).replace(/\s+/g, " ").trim().toLowerCase(); };
    var keys = (c.list || []).map(function (x) { return [norm(plain(x.text === undefined ? x.value : x.text, I.lang)), norm(x.value)]; });
    var all = norm(stop && stop.textContent), shown = keys.filter(function (k) { return k[0] && all.indexOf(k[0]) >= 0; }).length; if (shown < 2) return -1; /* a look showing only the picked value: open the picker instead */
    for (var n = t, hops = 0; n && n.nodeType === 1 && hops < 6; n = n.parentElement, hops++) {
      var w = norm(n.textContent); if (w) { for (var i = 0; i < keys.length; i++) if (w === keys[i][0] || w === keys[i][1]) return i; }
      if (n === stop) break;
    }
    return -1;
  }
  function onChange(I, e) { var t = e.target; if (t && t.getAttribute && t.getAttribute("data-copyme")) { I.copyMe = !!t.checked; return; } if (!t || !t.dataset || t.dataset.tf === undefined) return; }
  /* ON *editor_Field runs before a field opens; a list takes its choices from args(1).qList */
  function openEditor(I, c, row, cell) {
    var m = { qList: (c.list || []).map(function (x) { return { text: x.text === undefined ? x.value : x.text, value: x.value }; }), qValue: getV(I, c, row), qTitle: c.text || "" };
    var hasEd = I.parsed && findFn(I.parsed, ["*editor_" + c.groupPath]);
    var go = function () {
      if (I.view !== "form" || !I.rec) return;
      settle(I); if (editing(I)) return; /* another field was opened while this one's handler ran */
      var choices = hasEd && Array.isArray(m.qList) ? m.qList.map(function (x) { return x && typeof x === "object" ? { text: x.text === undefined ? x.value : x.text, value: x.value } : { text: x, value: x }; }) : null;
      var cl = I.el.querySelector('.cell[data-ci="' + cell.dataset.ci + '"]' + (row ? '[data-row="' + rowKey(row.an, row.i).replace(/"/g, "") + '"]' : ":not([data-row])")) || cell;
      editField(I, c, row, cl, choices);
    };
    if (hasEd) runOn(I, ["*editor_" + c.groupPath], [m], row).then(go); else go();
  }
  function editField(I, c, row, cell, choices) {
    var t = c.type, v = getV(I, c, row); if (I.tm && I.tm.f[c.groupPath]) return I.tm.tap(c.groupPath, row);
    if (t === "photo") return pickFile(I, "image/*", true, function (f) { shrinkPhoto(f, 1600).then(function (u) { setV(I, c, row, u); }); });
    if (t === "audio") return recordAudio(I, function (u) { setV(I, c, row, u); });
    if (t === "signature") return signPad(I, plain(c.text || "", I.lang), function (u) { setV(I, c, row, u); });
    if (t === "location") return gpsNow(I).then(function (p) { if (p.latitude !== "") setV(I, c, row, p.latitude + ", " + p.longitude); });
    if (timeEd(I, c, row, cell)) return;
    if (t === "timenow" && !(c.settings && c.settings.countdownduration)) return setV(I, c, row, TPL.BUILTINS.dateToFormat(new Date(), "MM/dd/yyyy h:mm AM"));
    if (t === "stopwatch") { if (I.sw && I.sw.f === c.groupPath) { var secs = Math.round((Date.now() - I.sw.t) / 1000); I.sw = null; setV(I, c, row, String(secs)); } else { I.sw = { f: c.groupPath, t: Date.now() }; paint(I); } return; }
    if (t === "scanner") return scan(I, function (s) { if (s !== null) setV(I, c, row, s); });
    if (!row && t === "text" && I.ac && I.ac[c.groupPath]) return addrField(I, c, cell, I.ac[c.groupPath]);
    var box = cell.querySelector("[data-ed]") || cell, ctl, opts = choices || c.list || [];
    var shut = function (el) { if (I.edit && I.edit.el === el) I.edit = null; };
    var olbl = function (x) { return esc(plain(x.text === undefined ? x.value : x.text, I.lang)); };
    if ((t === "list" || t === "buttonlist") && opts.length && c.settings && c.settings.multi) {
      var w = document.createElement("div"), sel = String(v || "") ? String(v).split(",") : [], ended = false; w.className = "ta-choices";
      w.innerHTML = opts.map(function (x, i) { return '<label class="ta-ch"><input type="checkbox" data-ix="' + i + '"' + (sel.indexOf(String(x.value)) >= 0 ? " checked" : "") + "> " + olbl(x) + "</label>"; }).join("") + '<div class="ta-chbar"><button type="button" class="ta-chdone">Done</button></div>'; I.edit = { el: w, end: function () { endIt(); } };
      var endIt = function () { if (ended) return; ended = true; shut(w); if (!I.rec) return; var out = []; w.querySelectorAll("input[data-ix]").forEach(function (b) { if (b.checked) out.push(String(opts[+b.dataset.ix].value)); }); setV(I, c, row, out.join(",")); };
      w.addEventListener("click", function (e) { e.stopPropagation(); if (e.target.closest(".ta-chdone")) endIt(); });
      w.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); endIt(); } if (e.key === "Escape") { ended = true; shut(w); paint(I); } });
      box.innerHTML = ""; box.removeAttribute("data-ed"); box.classList.remove("ph"); box.style.padding = "0"; box.style.border = "0"; box.appendChild(w); var f1 = w.querySelector("input"); if (f1) f1.focus(); return;
    }
    if (t === "list" || (t === "buttonlist" && opts.length)) { ctl = document.createElement("select"); ctl.size = Math.min(opts.length + 1, 10); ctl.innerHTML = '<option value="">(none)</option>' + opts.map(function (x) { return '<option value="' + esc(x.value) + '"' + (String(x.value) === String(v) ? " selected" : "") + ">" + olbl(x) + "</option>"; }).join(""); }
    else { ctl = document.createElement(c.settings && c.settings.multiline ? "textarea" : "input"); if (ctl.tagName === "INPUT") ctl.type = t === "number" || t === "integer" || t === "currency" || t === "signed" ? "number" : t === "date" ? "date" : t === "datetime" ? "datetime-local" : t === "phone" ? "tel" : "text"; if (ctl.tagName === "INPUT" && ctl.type === "number") { ctl.inputMode = "decimal"; ctl.step = "any"; } ctl.value = t === "date" ? toIso(v) : v; ctl.spellcheck = true; }
    ctl.className = "ta-in";
    var done = false, fin = function () { if (done) return; done = true; shut(ctl); if (!I.rec) return; var nv = ctl.value; if (t === "date" && nv) nv = fromIso(nv); setV(I, c, row, nv); };
    ctl.addEventListener("blur", fin); ctl.addEventListener("change", function () { if (ctl.tagName === "SELECT") fin(); });
    ctl.addEventListener("keydown", function (e) { if (e.key === "Enter" && ctl.tagName !== "TEXTAREA") { e.preventDefault(); ctl.blur(); } if (e.key === "Escape") { done = true; shut(ctl); paint(I); } });
    I.edit = { el: ctl, end: fin };
    box.innerHTML = ""; box.removeAttribute("data-ed"); box.classList.remove("ph"); box.style.padding = "0"; box.style.border = "0"; box.appendChild(ctl); ctl.focus();
    if (ctl.tagName === "INPUT" && /^(date|datetime-local)$/.test(ctl.type) && typeof ctl.showPicker === "function") { try { ctl.showPicker(); } catch (er) { } }
  }
  /* ---------- the time editor (rt_time.js) ---------- */
  function timeOn() { return typeof TABTIME !== "undefined"; }
  function timeEd(I, c, row, cell) {
    if (!timeOn() || !TABTIME.is(c)) return false;
    var rec = I.rec, at = [cell.getAttribute("data-ci"), cell.getAttribute("data-row")], c24 = false; try { c24 = String(syncIt(I, ctxG(I, row), {}).run("@thmTheme", ["time"])) === "24"; } catch (e) { }
    var end = function (v, day) {
      if (I.rec !== rec || I.view !== "form" || I.ro) return; if (v === undefined) { TABTIME.back(I.el, at); return; } var was = getV(I, c, row);
      if (day && pr) setV(I, pr.d, pr.dg ? row : null, pad2(day.mo) + "/" + pad2(day.d) + "/" + day.y); /* Now, with "Change the date to today" */
      setV(I, c, row, v); if (String(was) !== String(v)) timeAfter(I, c, row, was, c24); TABTIME.back(I.el, at);
    };
    var lab = function (x) { return plain(resolve(x.text || x.groupPath, ctxG(I, row), null), I.lang); }, say = function (s) { return tr(I, s); }, lk = TABTIME.locked(c), pr = lk ? null : TABPAIR.of(timePairs(I), c);
    TABTIME[lk ? "stamp" : "open"]({ title: lab(c), value: getV(I, c, row), lang: I.lang, c24: c24, say: say, done: end, cancel: function () { end(); }, face: timeFace(I), keep: function (f) { I.tface = f; if (!I.opts.memory) try { localStorage.setItem("tabapp-" + I.ns + "-clock", f); } catch (e) { } },
      pair: pr && { name: lab(pr.d), day: TABPAIR.day(getV(I, pr.d, pr.dg ? row : null)), set: pr.d.readonly !== "Y", start: pr.s && timeStart(lab(pr.s), getV(I, pr.s, pr.sg ? row : null)) } });
    return true;
  }
  function timeStart(name, v) { var t = TABTIME.read(v); return t ? { name: name, t: t, dated: TABPAIR.hasDay(v) } : null; }
  /* wheels or clock: what this person used last here, or else the maker's pick */
  function timeFace(I) { var f = I.tface; if (!f && !I.opts.memory) try { f = localStorage.getItem("tabapp-" + I.ns + "-clock"); } catch (e) { } return /^(clock|wheels)$/.test(f || "") ? f : I.A.cfg.face === "clock" ? "clock" : "wheels"; }
  function timePairs(I) { return I.tpairs || (I.tpairs = timeOn() ? TABPAIR.plan(I.A.form.cmds, function (f) { return I.groupOf[f]; }) : []); }
  /* the Date field of a time changed, by hand or by the form's own script: the time goes along. The first look at a record only remembers its dates */
  function timeFollow(I) { if (!timeOn() || !I.rec || I.ro || !timePairs(I).length) return []; if (I.tdays === undefined) I.tdays = TABPAIR.watch(); return TABPAIR.follow(I.tpairs, I.rec.data, I.tdays); }
  /* a start time that moved: are the times after it still on the same day? */
  function timeAfter(I, c, row, was, c24) {
    var L = timePairs(I); if (!L.length) return; var rec = I.rec, r = TABPAIR.starts(L, c, I.rec.data, row, was), put = function (x, v) { if (I.rec === rec && I.view === "form") setV(I, x.p ? x.p.t : x.c, x.row, v); }, name = function (q) { return plain(resolve(q.text || q.groupPath, ctxG(I, row), null), I.lang); };
    r.set.forEach(function (x) { put(x, x.v); }); (function next() { var x = r.ask.shift(); if (!x || I.rec !== rec) return; TABTIME.nextDay({ title: name(x.p.t), start: name(c), t: x.t, s: x.s, base: x.base, lang: I.lang, c24: c24, say: function (s) { return tr(I, s); }, done: function (d) { put(x, TABTIME.text(TABPAIR.join(d, x.t))); next(); }, cancel: next }); })();
  }
  /* a look that shows only the time gets the date beside it when that isn't today's, or isn't the one in its Date field */
  function timeDay(I, it, c, G, rf, val, b) {
    var p = TABPAIR.of(timePairs(I), c), own = p ? TABPAIR.day(G[p.d.groupPath]) : null, k = c.groupPath;
    return TABCLOCK.day(val, b, I.lang, function (v) { var was = G[k]; G[k] = v; try { return runRf(I, it, c, rf, [v, settingsFor(I, c, v, G)]); } finally { G[k] = was; } }, own);
  }
  /* ---------- address search: matches drop down while someone types ----------
     The settings are on a comment line of the form's own TPL, and @tabAdrHints there finds the matches; this part waits for a
     pause in the typing, asks one thing at a time, drops late answers and draws the list. The box people type in is never
     redrawn, so the phone's keyboard stays open. */
  function acRead(I) {
    I.ac = {}; I.acHide = {}; I.acMem = {}; I.acBusyTo = 0;
    var tag = "' >>> Address search (Eighteen67 Apps): ";
    String(I.A.src).split(/\r?\n/).forEach(function (l) { l = l.trim().replace(/^(' >>> Address search )\([A-Za-z0-9 ]+\): /, "$1(Eighteen67 Apps): "); if (l.indexOf(tag) !== 0) return; try { var o = JSON.parse(l.slice(tag.length)); if (o.src && o.pick && o.hits && o.fn) { I.ac[o.src] = o; I.acHide[o.pick] = 1; } } catch (e) { } });
    try { I.acNear = localStorage.getItem("tabapp-" + I.ns + "-near") || ""; } catch (e) { I.acNear = ""; }
  }
  function acPlain(s) { return String(s || "").toLowerCase().replace(/[.,;-]+/g, " ").replace(/\s+/g, " ").trim(); }
  /* about where the person is, to about ten miles, so near streets come first: only from a position the app already may use */
  function acNearNow(I) { var g = I.gps; if (g && g.latitude !== "" && isFinite(+g.latitude)) return (+g.latitude).toFixed(1) + "," + (+g.longitude).toFixed(1); return I.acNear || ""; }
  function acHints(I, q, cfg) {
    var it; try { it = I.acIt = I.acIt || new TPLA.Interp(I.A.src, null, {}); } catch (e) { return Promise.resolve({ n: 0, st: "err", list: [] }); }
    it.G = {}; it.depth = 0;
    return it.run("@tabAdrHints", [q, acNearNow(I), cfg.url || "", cfg.where || "na"]).then(function (s) { var o = JSON.parse(s); if (!Array.isArray(o.list)) o.list = []; return o; }).catch(function () { return { n: 0, st: "err", list: [] }; });
  }
  function addrField(I, c, cell, cfg) {
    var box = cell.querySelector("[data-ed]") || cell, old = String(getV(I, c, null)), id = "taAc" + cell.dataset.ci, w = document.createElement("div");
    w.className = "ta-ac";
    w.innerHTML = '<input type="text" class="ta-in" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="' + id + '" autocomplete="off" autocorrect="off" autocapitalize="words" spellcheck="false" enterkeyhint="done">' +
      '<div class="ta-acp" hidden><ul id="' + id + '" role="listbox"></ul><div class="ta-acs" role="status" aria-live="polite"></div><div class="ta-acf"></div></div>';
    var inp = w.querySelector("input"), pan = w.querySelector(".ta-acp"), ul = w.querySelector("ul"), say = w.querySelector(".ta-acs"), body = I.el.querySelector(".ta-body");
    inp.setAttribute("aria-label", plain(c.text || c.groupPath, I.lang)); inp.value = old; ul.setAttribute("aria-label", tr(I, "Matching addresses")); w.querySelector(".ta-acf").textContent = tr(I, "Addresses from OpenStreetMap contributors");
    var items = [], hi = -1, timer = 0, flying = false, over = false, hold = false, holdT = 0, shownFor = "", lastQ = acPlain(old);
    function enough(q) { return q.length > 3 && q.replace(/[^a-z\u00c0-\u024f]/g, "").length > 2; }
    function draw(msg) {
      ul.innerHTML = items.map(function (x, i) { var sub = x.x === 1 ? tr(I, "That number isn't on the map") : x.x === 2 ? tr(I, "Street only") : x.nm || ""; return '<li role="option" id="' + id + "_" + i + '" data-ac="' + i + '" aria-selected="' + (i === hi) + '">' + esc(x.t) + (sub ? "<small>" + esc(sub) + "</small>" : "") + "</li>"; }).join("");
      say.textContent = msg || ""; say.hidden = !msg; pan.hidden = !items.length && !msg;
      inp.setAttribute("aria-expanded", String(!pan.hidden && !!items.length)); mark(); fit();
    }
    function mark() {
      ul.querySelectorAll("li").forEach(function (li, i) { li.setAttribute("aria-selected", String(i === hi)); });
      if (hi >= 0) { inp.setAttribute("aria-activedescendant", id + "_" + hi); var li = ul.children[hi]; if (li && li.offsetTop !== undefined) { if (li.offsetTop < pan.scrollTop) pan.scrollTop = li.offsetTop; else if (li.offsetTop + li.offsetHeight > pan.scrollTop + pan.clientHeight) pan.scrollTop = li.offsetTop + li.offsetHeight - pan.clientHeight; } } else inp.removeAttribute("aria-activedescendant");
    }
    /* the list ends above the keyboard */
    function fit() { if (pan.hidden) return; var v = W.visualViewport, bot = v ? v.offsetTop + v.height : W.innerHeight, room = bot - inp.getBoundingClientRect().bottom - 12; pan.style.maxHeight = Math.max(132, Math.min(380, Math.round(room) || 380)) + "px"; }
    function top() { var h = (I.el.querySelector(".ta-bar,.ta-slim") || { offsetHeight: 0 }).offsetHeight || 0, d = cell.getBoundingClientRect().top - h - 8 - (W.visualViewport ? W.visualViewport.offsetTop : 0); if (d > 0 && ((W.innerHeight || 0) < 900 || W.innerHeight - inp.getBoundingClientRect().bottom < 320) && W.scrollBy) W.scrollBy(0, d); }
    /* what is on screen narrows at once, before the next answer is in */
    function narrow(q) {
      var ws = q.split(" ").filter(function (x) { return x && !/^(blvd|rd|ln|ct|pkwy|pky|hwy|trl|wy|st|mt|ft|nw|ne|sw|se)$/.test(x); });
      return items.filter(function (x) { var t = " " + acPlain(x.t + " " + (x.nm || "") + " " + (x.co || "")); return ws.every(function (y) { return t.indexOf(" " + y) >= 0; }); });
    }
    function show(r, q) {
      items = r.list || []; hi = -1; shownFor = q;
      var off = W.navigator && W.navigator.onLine === false;
      if (/^err429/.test(r.st || "")) I.acBusyTo = Date.now() + 60000;
      draw(items.length ? items.length + " " + tr(I, items.length === 1 ? "match" : "matches") : off ? tr(I, "No signal, so no matches. Type the whole address.") : /^err429/.test(r.st || "") ? tr(I, "The address search is busy. Type the whole address, or try again in a minute.") : /^err/.test(r.st || "") ? tr(I, "The address search didn't answer. Keep typing, or type the whole address.") : tr(I, "No match yet. Add the city, or keep what you typed."));
    }
    function look() {
      timer = 0; if (over || flying) return; /* the answer on its way looks again when the text has moved on */
      var q = acPlain(inp.value); if (!enough(q) || q === shownFor) return;
      if (I.acMem[q]) return show(I.acMem[q], q);
      if (W.navigator && W.navigator.onLine === false) return show({ list: [], st: "err" }, q);
      if (Date.now() < I.acBusyTo) return show({ list: [], st: "err429" }, q);
      flying = true;
      acHints(I, inp.value, cfg).then(function (r) {
        flying = false; if (r.st === "ok") I.acMem[q] = r; if (over) return;
        if (acPlain(inp.value) === q) show(r, q); else if (!timer) look();
      });
    }
    function typed() {
      var q = acPlain(inp.value); if (q === lastQ) return; lastQ = q; hi = -1; clearTimeout(timer); timer = 0;
      if (!enough(q)) { items = []; shownFor = ""; draw(q ? tr(I, "Keep typing: add the street name.") : ""); return; }
      if (I.acMem[q]) return show(I.acMem[q], q);
      items = narrow(q); shownFor = ""; draw(tr(I, "Looking for matches...")); timer = setTimeout(look, I.acWait || 350);
    }
    function close() { if (over) return false; over = true; clearTimeout(timer); clearTimeout(holdT); if (I.edit && I.edit.el === w) I.edit = null; if (body) body.style.paddingBottom = ""; return true; }
    function pick(i) {
      var x = items[i]; if (!x || over) return;
      if (x.x === 2) { inp.value = " " + x.t; lastQ = acPlain(inp.value); items = []; hi = -1; shownFor = lastQ; clearTimeout(timer); draw(tr(I, "Now type the house number in front.")); inp.focus(); try { inp.setSelectionRange(0, 0); } catch (e) { } return; }
      if (!close() || !I.rec) return;
      var d = I.rec.data; d[cfg.hits] = JSON.stringify({ n: 1, st: "ok", say: "", list: [x] }); d[c.groupPath] = x.t; I.rec.dirty = true;
      if (x.x === 0 && x.la !== "") { I.acNear = (+x.la).toFixed(1) + "," + (+x.lo).toFixed(1); try { localStorage.setItem("tabapp-" + I.ns + "-near", I.acNear); } catch (e) { } }
      paint(I); runOn(I, [cfg.fn], ["pick", "1"], null).then(function () { if (I.rec && I.rec.data === d && d[cfg.hits] === "") delete d[cfg.hits]; }); runOn(I, ["*changedCatchAll"], [c.groupPath], null);
    }
    function fin() {
      if (over) return; var q = acPlain(inp.value), v = inp.value.replace(/\s+/g, " ").trim();
      /* the whole address was typed and it is the first match */
      if (v !== old && shownFor === q && items[0] && items[0].e === 1) return pick(0);
      close(); if (!I.rec) return; if (v === old) { paint(I); return; } setV(I, c, null, v);
    }
    w.addEventListener("pointerdown", function (e) { if (e.target === inp) return; hold = true; clearTimeout(holdT); holdT = setTimeout(function () { hold = false; }, 4000); });
    w.addEventListener("mousedown", function (e) { if (e.target !== inp) e.preventDefault(); /* the box keeps the keyboard */ });
    ["pointerup", "pointercancel"].forEach(function (n) { w.addEventListener(n, function () { clearTimeout(holdT); holdT = setTimeout(function () { hold = false; if (!over && document.activeElement !== inp) inp.focus(); }, 600); }); });
    w.addEventListener("click", function (e) { e.stopPropagation(); var li = e.target.closest("[data-ac]"); if (li) pick(+li.dataset.ac); });
    inp.addEventListener("input", typed);
    inp.addEventListener("blur", function () { if (hold) return; fin(); });
    inp.addEventListener("keydown", function (e) {
      if (e.isComposing) return;
      if (e.key === "ArrowDown" || e.key === "ArrowUp") { if (!items.length) return; e.preventDefault(); if (pan.hidden) { pan.hidden = false; inp.setAttribute("aria-expanded", "true"); } hi = e.key === "ArrowDown" ? (hi + 1) % items.length : (hi <= 0 ? items.length : hi) - 1; mark(); return; }
      if (e.key === "Enter") { e.preventDefault(); if (hi >= 0 && !pan.hidden) pick(hi); else fin(); return; }
      if (e.key === "Escape") { if (!pan.hidden) { e.preventDefault(); pan.hidden = true; hi = -1; mark(); inp.setAttribute("aria-expanded", "false"); return; } if (close()) paint(I); }
    });
    I.edit = { el: w, end: fin, fit: fit };
    box.innerHTML = ""; box.removeAttribute("data-ed"); box.classList.remove("ph"); box.style.padding = "0"; box.style.border = "0"; box.style.overflow = "visible"; box.appendChild(w);
    cell.style.zIndex = "4"; /* over the fields below it, under the bar */ if (body) body.style.paddingBottom = "60vh";
    inp.focus(); try { inp.setSelectionRange(old.length, old.length); } catch (e) { } top();
    /* a position the person already lets this app use makes the near streets come first; nothing is asked for here */
    try { if (!I.gps && W.navigator.permissions) W.navigator.permissions.query({ name: "geolocation" }).then(function (p) { if (p && p.state === "granted") gpsNow(I); }, function () { }); } catch (e) { }
  }
  function toIso(v) { var m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(String(v)); return m ? m[3] + "-" + pad2(+m[1]) + "-" + pad2(+m[2]) : String(v); }
  function fromIso(v) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(v)); return m ? m[2] + "/" + m[3] + "/" + m[1] : v; }
  function toCsv(I, L) {
    var keys = [], seen = {};
    L.forEach(function (r) { Object.keys(r.data || {}).forEach(function (k) { var v = r.data[k]; if (!seen[k] && (v === null || typeof v !== "object") && !/^data:/.test(String(v))) { seen[k] = 1; keys.push(k); } }); });
    function q(v) { v = v === undefined || v === null ? "" : String(v); if (/^data:/.test(v)) v = "(picture or recording)"; return /[",\r\n]/.test(v) || /^[=+\-@]/.test(v) ? '"' + (/^[=+\-@]/.test(v) ? "'" : "") + v.replace(/"/g, '""') + '"' : v; }
    var head = ["id", "status", "state", "created", "sent", "user", "title"].concat(keys);
    return [head.map(q).join(",")].concat(L.map(function (r) { return ["id", "status", "state", "created", "sent", "user", "title"].map(function (k) { return q(r[k]); }).concat(keys.map(function (k) { return q((r.data || {})[k]); })).join(","); })).join("\r\n") + "\r\n";
  }
  function download(name, text, type) { try { var b = new Blob([text], { type: type || "application/json" }), u = URL.createObjectURL(b), a = document.createElement("a"); a.href = u; a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(u); a.remove(); }, 1500); } catch (e) { } }
  function pickFile(I, accept, cap, cb) { var f = document.createElement("input"); f.type = "file"; f.accept = accept; if (cap) f.setAttribute("capture", "environment"); f.onchange = function () { if (f.files && f.files[0]) cb(f.files[0]); }; f.click(); }
  function shrinkPhoto(file, max) {
    return new Promise(function (res) {
      var rd = new FileReader(); rd.onload = function () { var u = rd.result, im = new Image(); im.onload = function () { try { var s = Math.min(1, max / Math.max(im.width, im.height)), cv = document.createElement("canvas"); cv.width = Math.round(im.width * s); cv.height = Math.round(im.height * s); cv.getContext("2d").drawImage(im, 0, 0, cv.width, cv.height); res(cv.toDataURL("image/jpeg", 0.8)); } catch (e) { res(u); } }; im.onerror = function () { res(u); }; im.src = u; }; rd.onerror = function () { res(""); }; rd.readAsDataURL(file);
    });
  }
  function sheet(I, title, inner, buttons) { var d = document.createElement("div"); d.className = "ta-dlg"; d.innerHTML = '<div class="ta-box">' + (title ? "<h3>" + esc(title) + "</h3>" : "") + inner + '<div class="ta-btns">' + buttons.map(function (b, i) { return '<button type="button" data-n="' + i + '"' + (b[1] ? ' class="pri"' : "") + ">" + esc(b[0]) + "</button>"; }).join("") + "</div></div>"; document.body.appendChild(d); return d; }
  function signPad(I, title, cb) {
    var d = sheet(I, title || tr(I, "Sign here"), '<canvas class="ta-sig" width="600" height="220"></canvas>', [[tr(I, "Clear")], [tr(I, "Cancel")], [tr(I, "Done"), 1]]);
    var cv = d.querySelector("canvas"), g = cv.getContext && cv.getContext("2d"), down = false, any = false, last = null;
    if (g) { g.fillStyle = "#fff"; g.fillRect(0, 0, cv.width, cv.height); g.lineWidth = 3; g.lineCap = "round"; g.strokeStyle = "#111"; }
    function pt(e) { var r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * cv.width / (r.width || cv.width), (e.clientY - r.top) * cv.height / (r.height || cv.height)]; }
    cv.addEventListener("pointerdown", function (e) { down = true; last = pt(e); try { cv.setPointerCapture(e.pointerId); } catch (er) { } });
    cv.addEventListener("pointermove", function (e) { if (!down || !g) return; var p = pt(e); g.beginPath(); g.moveTo(last[0], last[1]); g.lineTo(p[0], p[1]); g.stroke(); last = p; any = true; });
    cv.addEventListener("pointerup", function () { down = false; });
    d.addEventListener("click", function (e) { var b = e.target.closest("button[data-n]"); if (!b) return; var n = +b.dataset.n; if (n === 0) { if (g) { g.fillStyle = "#fff"; g.fillRect(0, 0, cv.width, cv.height); } any = false; return; } d.remove(); if (n === 2 && any) { try { cb(cv.toDataURL("image/png")); } catch (er) { } } });
  }
  function recordAudio(I, cb) {
    var nav = W.navigator; if (!nav || !nav.mediaDevices || !nav.mediaDevices.getUserMedia || typeof MediaRecorder === "undefined") return pickFile(I, "audio/*", true, function (f) { var rd = new FileReader(); rd.onload = function () { cb(rd.result); }; rd.readAsDataURL(f); });
    nav.mediaDevices.getUserMedia({ audio: true }).then(function (st) {
      var rec = new MediaRecorder(st), parts = []; rec.ondataavailable = function (e) { if (e.data && e.data.size) parts.push(e.data); };
      rec.onstop = function () { st.getTracks().forEach(function (t) { t.stop(); }); var b = new Blob(parts, { type: rec.mimeType || "audio/webm" }), rd = new FileReader(); rd.onload = function () { cb(rd.result); }; rd.readAsDataURL(b); };
      var d = sheet(I, tr(I, "Record"), '<div class="ta-msg">&#9679; ...</div>', [[tr(I, "Stop"), 1]]); rec.start();
      d.addEventListener("click", function (e) { if (e.target.closest("button")) { d.remove(); rec.stop(); } });
    }, function () { pickFile(I, "audio/*", true, function (f) { var rd = new FileReader(); rd.onload = function () { cb(rd.result); }; rd.readAsDataURL(f); }); });
  }
  /* barcode scan with the camera where the browser can read barcodes, otherwise typed */
  function scan(I, cb) {
    var nav = W.navigator, can = typeof W.BarcodeDetector !== "undefined" && nav && nav.mediaDevices && nav.mediaDevices.getUserMedia;
    var d = sheet(I, tr(I, "Scan"), (can ? '<video class="ta-vid" playsinline muted></video>' : "") + '<input class="ta-in" type="text" placeholder="' + esc(tr(I, "Type it instead")) + '">', [[tr(I, "Cancel")], [tr(I, "OK"), 1]]), st = null, stop = false;
    function end(v) { stop = true; if (st) st.getTracks().forEach(function (t) { t.stop(); }); d.remove(); cb(v); }
    d.addEventListener("click", function (e) { var b = e.target.closest("button[data-n]"); if (!b) return; end(+b.dataset.n === 1 ? d.querySelector("input").value : null); });
    if (!can) { d.querySelector("input").focus(); return; }
    var vid = d.querySelector("video"), det; try { det = new W.BarcodeDetector(); } catch (e) { return; }
    nav.mediaDevices.getUserMedia({ video: { facingMode: "environment" } }).then(function (s) { st = s; vid.srcObject = s; vid.play(); (function loop() { if (stop) return; det.detect(vid).then(function (r) { if (r && r[0] && r[0].rawValue) end(r[0].rawValue); else setTimeout(loop, 250); }, function () { setTimeout(loop, 400); }); })(); }, function () { });
  }

  return { boot: boot, tryTpl: tryTpl, webCall: webCall, Store: Store, BACKENDS: BACKENDS, payload: payload, resolve: resolve, tree: tree, stripComments: stripComments };
})();
if (typeof module !== "undefined") module.exports = TABRT;
