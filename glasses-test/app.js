/* Glasses test page: sixteen short checks of what a web page can do hands-free. Nothing is sent anywhere; what it keeps stays in this browser.
   Written for old browsers on purpose (no arrow functions, no newer syntax). */
(function () {
  "use strict";
  var W = window, D = document, N = navigator, VER = "122726.1243", KEY = "glasses-test", el = D.getElementById("app");
  function esc(s) { return String(s === undefined || s === null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function B(k, t, cls, more) { return '<button type="button" class="b' + (cls ? " " + cls : "") + '" data-do="' + k + '"' + (more || "") + ">" + esc(t) + "</button>"; }
  function row(h) { return '<div class="row">' + h + "</div>"; }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function sid() { try { var s = sessionStorage.getItem(KEY); if (!s) { s = String(Math.random()).slice(2); sessionStorage.setItem(KEY, s); return { id: s, fresh: true }; } return { id: s, fresh: false }; } catch (e) { return { id: "x", fresh: true }; } }
  var SES = sid();

  /* ---------- what is kept: the answers so far ---------- */
  function blank() { return { v: VER, dev: 0, at: -1, c: {}, facts: {}, rl: 0, rd: 0, off: 0, dark: false, log: [], started: "" }; }
  var S = blank();
  try { var o0 = JSON.parse(localStorage.getItem(KEY) || "null"); if (o0 && o0.c) S = o0; } catch (e) { }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { S.facts.store = "This browser keeps nothing between visits"; } }

  /* ---------- the checks ----------
     kind v: pressed by voice, number or hand. e: something typed or spoken into a box. d: the device does it.
     States: 0 not tried, 1 by voice, 2 by its number, 3 worked (by hand, or by the device), 4 partly, 5 did not work, 6 skipped, 7 not on this device */
  var C = [
    { id: "words", k: "v", t: "Buttons with words", g: "Voice" },
    { id: "short", k: "v", t: "One-word answers", g: "Voice" },
    { id: "hidden", k: "v", t: "Pictures with a hidden name", g: "Voice" },
    { id: "number", k: "v", t: "Pictures with no name", g: "Voice" },
    { id: "today", k: "v", t: "Answers as today's web apps draw them", g: "Voice" },
    { id: "note", k: "e", t: "A spoken note", g: "Entry" },
    { id: "num", k: "e", t: "A spoken number", g: "Entry" },
    { id: "bar", k: "e", t: "Barcode into a box", g: "Entry" },
    { id: "live", k: "d", t: "Photo inside the page", g: "Camera" },
    { id: "cam", k: "d", t: "Photo with the camera app", g: "Camera" },
    { id: "scan", k: "d", t: "Code scan inside the page", g: "Camera" },
    { id: "loc", k: "d", t: "Location", g: "Device" },
    { id: "aud", k: "d", t: "Sound recording", g: "Device" },
    { id: "keys", k: "d", t: "Side buttons or touchpad", g: "Device" },
    { id: "read", k: "d", t: "Reading the screen", g: "Device" },
    { id: "off", k: "d", t: "Records with no signal", g: "Device" }
  ];
  function ix(id) { for (var i = 0; i < C.length; i++) if (C[i].id === id) return i; return -1; }
  function st(id) { return S.c[id] || 0; }
  var HOW = ["Not tried", "", "By its number", "", "Partly", "Did not work", "Skipped", "Not on this device"];
  function words(c, v) { if (v === 1) return c.id === "bar" ? "By the headset's reader" : "By voice"; if (v === 3) return c.k === "d" ? "Worked" : c.k === "e" ? "Typed in" : "By hand"; return HOW[v]; }
  function mark(v) { return v >= 1 && v <= 3 ? ["g", "OK"] : v === 5 ? ["x", "X"] : v === 4 ? ["p", "~"] : ["n", "-"]; }
  function set(id, v, note) { S.c[id] = v; if (note !== undefined) S.facts[id] = note; save(); }
  function hs() { return S.dev === 1; }
  function say(t) { return (S.dev === 1 ? "Say " : S.dev === 0 ? "Say or press " : "Press ") + '<span class="say">' + esc(t) + "</span>"; }

  /* ---------- facts about the browser ---------- */
  var env = { br: 0, maj: 0, os: 0, model: "", bd: 0, bdf: "" };
  (function () {
    var u = N.userAgent || "", m;
    if (/; wv\)/.test(u)) { env.br = 2; m = /Chrome\/(\d+)/.exec(u); } else if ((m = /Edg(?:A|iOS)?\/(\d+)/.exec(u))) env.br = 3; else if ((m = /(?:Firefox|FxiOS)\/(\d+)/.exec(u))) env.br = 4; else if ((m = /SamsungBrowser\/(\d+)/.exec(u))) env.br = 6;
    else if ((m = /(?:Chrome|CriOS)\/(\d+)/.exec(u))) env.br = 1; else if (/Safari\//.test(u) && (m = /Version\/(\d+)/.exec(u))) env.br = 5; else env.br = 7;
    env.maj = m ? +m[1] : 0; var a = /Android (\d+)/.exec(u); env.os = a ? +a[1] : 0;
    var ud = N.userAgentData; if (ud && ud.getHighEntropyValues) try { ud.getHighEntropyValues(["platformVersion", "model"]).then(function (h) { if (/android/i.test(ud.platform || h.platform || "")) env.os = parseInt(h.platformVersion, 10) || env.os; env.model = h.model || ""; }, function () { }); } catch (e) { }
    if (typeof W.BarcodeDetector !== "undefined") { env.bd = 1; try { W.BarcodeDetector.getSupportedFormats().then(function (f) { if (f && f.length) { env.bd = Math.max(env.bd, 2); env.bdf = f.join(", "); } }, function () { }); } catch (e) { } }
  })();
  var BR = ["Unknown", "Chrome or Chromium", "A page inside another app", "Edge", "Firefox", "Safari", "Samsung Internet", "Another browser"], DEV = ["Other glasses", "Work headset", "Phone or tablet", "Computer"];
  var BDT = ["Not in this browser", "There, but it can't read anything here", "There and ready", "Read a code"], RDT = ["None", "Only the large line", "The middle line", "The small line"], OFT = ["Not finished", "Kept, but not shown to open with no signal", "Kept, and opened with no signal", "The record was lost"];
  function codeObj() { var o = { ver: 1, dev: S.dev, br: env.br, maj: env.maj, os: env.os, w: W.innerWidth, h: W.innerHeight, bd: Math.max(env.bd, S.facts.bd3 ? 3 : 0), rl: S.rl, rd: S.rd, off: S.off }; C.forEach(function (c, i) { o["c" + i] = st(c.id); }); return o; }
  function report(o, code, full) {
    var L = ["Glasses test results", "Code: " + GTC.groups(code).join(" "), "Device: " + DEV[o.dev], "Browser: " + BR[o.br] + (o.maj ? " " + o.maj : "") + (o.os ? ", Android " + o.os : "") + (full && env.model ? ", " + env.model : ""), "Page size: about " + o.w + " x " + o.h, ""];
    C.forEach(function (c, i) { L.push((i + 1) + ". " + c.t + ": " + words(c, o["c" + i]) + (full && typeof S.facts[c.id] === "string" && S.facts[c.id] ? " (" + S.facts[c.id] + ")" : "")); });
    L.push("", "Browser's own code reader: " + BDT[o.bd] + (full && env.bdf ? " (" + env.bdf + ")" : ""), "Smallest line read on white: " + RDT[o.rl], "Smallest line read on black: " + RDT[o.rd], "Test record: " + OFT[o.off]);
    if (full) L.push("Screen: " + (W.screen ? screen.width + " x " + screen.height : "?") + ", " + (W.devicePixelRatio || 1) + " pixels to a point, touch points " + (N.maxTouchPoints || 0), "Page version: " + VER, "Presses: " + (S.log.join(" | ") || "none"), "Browser says: " + N.userAgent);
    return L.join("\n");
  }

  /* short enough for a square that a phone reads easily: which checks went which way, by their numbers */
  function brief(o, code) { var g = {}, L = ["Glasses test " + GTC.groups(code).join(" "), DEV[o.dev]]; C.forEach(function (c, i) { var t = words(c, o["c" + i]); (g[t] = g[t] || []).push(i + 1); }); Object.keys(g).forEach(function (t) { L.push(t + ": " + g[t].join(" ")); }); return L.join("\n"); }

  /* ---------- drawing ---------- */
  var view = "start", step = "", live = null, note = "", bad = false, rec = null, timer = 0, T = {};
  function stopAll() { clearTimeout(timer); clearInterval(timer); if (live) { try { live.getTracks().forEach(function (t) { t.stop(); }); } catch (e) { } live = null; } if (rec) { try { if (rec.state === "recording") rec.stop(); } catch (e) { } rec = null; } T.run = (T.run || 0) + 1; }
  function draw(h) { el.innerHTML = '<div class="scr">' + h + "</div>"; D.body.className = S.dark || T.dark ? "dark" : ""; try { W.scrollTo(0, 0); } catch (e) { } }
  function go(v, s) { stopAll(); view = v; step = s || ""; note = ""; bad = false; T.dark = false; paint(); }
  function got() { return note ? '<div class="got ' + (bad ? "bad" : "ok") + '" role="status">' + note + "</div>" : ""; }
  function tell(t, b) { note = t; bad = !!b; paint(); }

  function start() {
    var any = Object.keys(S.c).length > 0;
    draw('<div class="top"><span>Glasses test</span><span>' + esc(VER) + "</span></div><h1>What works hands-free here?</h1>" +
      "<p>Sixteen short checks of voice, camera and records in a web page. Nothing is sent anywhere.</p>" +
      '<div class="mid">' + (any ? row(B("carry", "Carry on", "go") + B("results", "See results") + B("again", "Start over")) : '<p class="say">What are you using?</p>' + row(B("dev1", "Work headset", "go") + B("dev0", "Other glasses") + B("dev2", "Phone or tablet") + B("dev3", "This computer"))) + "</div>" +
      '<div class="foot">' + row(B("enter", "Enter a code") + B("address", "Open on a headset") + B("dark", S.dark ? "White screen" : "Black screen")) + "</div>" + (/^https:$/.test(location.protocol) || location.hostname === "localhost" ? "" : '<div class="got bad">Open this page from its web address, not from a file. The camera and the no-signal check need that.</div>'));
  }
  function frame(c, i, h) {
    var v = st(c.id), done = v > 0;
    draw('<div class="top"><span>Check ' + (i + 1) + " of " + C.length + ", " + esc(c.g) + "</span><span>" + (done ? esc(words(c, v)) : "") + "</span></div><h1>" + esc(c.t) + "</h1>" + '<div class="mid">' + h + got() + "</div>" +
      '<div class="foot">' + row((T.ask ? "" : B("next", i === C.length - 1 ? "See results" : done ? "Next check" : "Skip this", done ? "go" : "")) + (i ? B("back", "Go back one") : "") + (v === 5 ? "" : B("fail", "Did not work")) + (i === C.length - 1 ? "" : B("results", "All results"))) + "</div>");
  }
  function askHow() { return "<p><b>It worked.</b> How did you do it?</p>" + row(B("how1", "I said the words", "go") + B("how2", "I said a number") + B("how3", "I used my hand")); }
  var SVG = {
    circle: '<circle cx="32" cy="32" r="26" fill="#1457C8"/>', square: '<rect x="8" y="8" width="48" height="48" fill="#E07B00"/>', tri: '<path d="M32 6 60 58H4z" fill="#1B7F3B"/>',
    star: '<path d="M32 4l8.6 18.600 20.400 2.400-15 14 4 20L32 49 14 59l4-20-15-14 20.400-2.400z" fill="#B58A00"/>', heart: '<path d="M32 58C4 38 4 24 8 16c5-10 19-9 24 3 5-12 19-13 24-3 4 8 4 22-24 42z" fill="#B3261E"/>', moon: '<path d="M44 6a27 27 0 1 0 14 38A24 24 0 0 1 44 6z" fill="#5B3FA0"/>'
  };
  function pic(k, name) { return '<button type="button" class="b pic" data-do="pick" data-v="' + k + '"' + (name ? ' aria-label="' + name + '"' : "") + '><svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">' + SVG[k] + "</svg></button>"; }
  function choice(k, t) { return B("pick", t, "", ' data-v="' + k + '"'); }

  var P = {
    words: function () { return T.ask ? askHow() : "<p>" + say("Start pump") + ".</p>" + row(choice("valve", "Open valve") + choice("ok", "Start pump") + choice("truck", "Park truck")); },
    short: function () { return T.ask ? askHow() : "<p>" + say("Fail") + ". Short words are the hardest to hear.</p>" + row(choice("pass", "Pass") + choice("ok", "Fail") + choice("na", "Not applicable")); },
    hidden: function () { return T.ask ? askHow() : "<p>" + (hs() ? "The pictures have names you can't see. " : "") + say("Blue circle") + ".</p>" + row(pic("square", "Orange square") + pic("circle", "Blue circle") + pic("tri", "Green triangle")); },
    number: function () { return T.ask ? askHow() : "<p>" + (hs() ? 'Pick the star. Say <span class="say">Select item</span> and the number beside it.' : "Pick the star.") + "</p>" + row(pic("heart") + pic("star") + pic("moon")); },
    today: function () { return T.ask ? askHow() : "<p>" + say("Motor running") + ". Plain areas, not real buttons.</p>" + '<div class="row"><div class="today" data-do="pick" data-v="belt">Belt stopped</div><div class="today" data-do="pick" data-v="ok">Motor running</div><div class="today" data-do="pick" data-v="door">Door open</div></div>'; },
    note: function () { return T.ask ? askEntry() : "<p>Get this into the box: <b>the belt is loose on the left side</b></p>" + (hs() ? '<p>Say <span class="say">Your note</span>, then <span class="say">Dictation</span>. Speak, then say <span class="say">Accept</span>.</p>' : "") + '<input class="box" id="box" type="text" placeholder="Your note" autocomplete="off" value="' + esc(T.val || "") + '">' + row(B("check", "Check it", "go")); },
    num: function () { return T.ask ? askEntry() : "<p>Get this number into the box: <b>182.5</b></p>" + (hs() ? '<p>Say <span class="say">Your reading</span>. Try Dictation first, then the voice keyboard.</p>' : "") + '<input class="box" id="box" type="text" inputmode="decimal" placeholder="Your reading" autocomplete="off" value="' + esc(T.val || "") + '">' + row(B("check", "Check it", "go")); },
    bar: function () { return T.ask ? askEntry() : "<p>Scan a code from the checklist into the box.</p>" + (hs() ? '<p>Say <span class="say">Part code</span>, then <span class="say">Barcode reader</span>.</p>' : "<p>With a phone, use a keyboard that scans, or type the letters under the code.</p>") + '<input class="box" id="box" type="text" placeholder="Part code" autocomplete="off" value="' + esc(T.val || "") + '">' + row(B("check", "Check it", "go")); },
    live: function () {
      if (T.shot) return '<div class="two"><div class="l"><img class="shot" src="' + T.shot + '" alt="The photo you took"></div><div class="r"><p>Is the photo clear?</p>' + row(B("keep", "Keep photo", "go") + B("open", "Try again")) + "</div></div>";
      return '<div class="two"><div class="l"><video id="vid" playsinline muted autoplay></video></div><div class="r"><p>' + (step === "on" ? "Point at something and take the photo." : "Open the camera inside this page. Allow it if you're asked.") + "</p>" + row(step === "on" ? B("snap", "Take photo", "go") : B("open", "Open camera", "go")) + "</div></div>";
    },
    cam: function () { return T.shot ? '<div class="two"><div class="l"><img class="shot" src="' + T.shot + '" alt="The photo you took"></div><div class="r"><p>Did the photo come back?</p>' + row(B("keep", "Photo is here", "go") + B("file", "Try again")) + "</div></div>" : "<p>This opens the device's own camera app. Take a photo there and accept it.</p>" + row(B("file", "Open camera app", "go")); },
    scan: function () { return '<div class="two"><div class="l"><video id="vid" playsinline muted autoplay></video></div><div class="r"><p>' + (step === "on" ? "Hold the square code from the checklist in view." : "The page looks for the square code by itself.") + "</p>" + row(step === "on" ? B("stop", "Stop looking") : B("look", "Start scanning", "go")) + "</div></div>"; },
    loc: function () { return "<p>Allow it if you're asked. Only the accuracy is kept, never the place.</p>" + row(B("gps", "Get location", "go")); },
    aud: function () { return "<p>Records you for four seconds, then plays it back.</p>" + (T.snd ? row(B("play", "Play it") + B("heard", "I heard myself", "go") + B("rec", "Record again")) + (hs() ? "<p>Any voice command that works now shows the headset still listens.</p>" : "") : row(B("rec", step === "on" ? "Recording..." : "Start recording", "go"))); },
    keys: function () { return "<p>Press the side buttons, or swipe and tap the touchpad. On a computer, use the arrow keys and Enter.</p>" + '<div class="keys" id="keys">' + esc((T.keys || []).join("  ") || "Nothing yet") + "</div>" + row(B("keysok", "Finished pressing", "go") + B("nokeys", "It has none")); },
    read: function () {
      if (step === "done") return "<p>On white: " + RDT[S.rl].toLowerCase() + ". On black: " + RDT[S.rd].toLowerCase() + ".</p>" + row(B("reread", "Read again"));
      T.dark = step === "dark"; return '<div class="s1">Large line: oil level 47</div><div class="s2">Middle line: oil level 82</div><div class="s3">Small line: oil level 63</div><p>Which is the smallest you can read easily?</p>' + row(B("r3", "Small line") + B("r2", "Middle line") + B("r1", "Large line") + B("r0", "None of them"));
    },
    off: function () {
      if (step === "armed") return "<p><b>The test record is saved.</b> Write this down in case this page forgets:</p>" + codeHtml(true) + "<ol><li>Turn off Wi-Fi and mobile data.</li><li>Close this page all the way.</li><li>Open it the way you did before.</li></ol><p>It finishes this check by itself.</p>";
      if (step === "ask") return "<p>The record was kept, and there's a signal now. Did this page open while the signal was off?</p>" + row(B("offyes", "Yes, it opened") + B("offno", "It didn't open") + B("arm", "Try once more", "go"));
      return "<p>Saves a record with a picture, then you turn off the signal and open the page again.</p>" + row(B("arm", "Save test record", "go"));
    }
  };
  function askEntry() { return "<p><b>It's in the box.</b> How did it get there?</p>" + row((C[S.at].id === "bar" ? B("how1", "The code reader", "go") : B("how1", "I spoke it", "go")) + B("how2", "I spelled it out") + B("how3", "I typed it")); }
  function paint() {
    if (view === "start") return start(); if (view === "results") return results(); if (view === "out") return out(); if (view === "enter") return enter(); if (view === "address") return address(); if (view === "sure") return sure();
    var i = S.at, c = C[i]; frame(c, i, P[c.id]());
    if (live && D.getElementById("vid") && !T.shot) { var v = D.getElementById("vid"); if (v.srcObject !== live) { v.srcObject = live; try { var pr = v.play(); if (pr && pr.catch) pr.catch(function () { }); } catch (e) { } } }
  }
  function check(i) { stopAll(); S.at = i; save(); view = "check"; note = ""; bad = false; T = { run: (T.run || 0) + 1 }; step = C[i].id === "read" && st("read") ? "done" : ""; paint(); }
  function codeHtml(small) { var g = GTC.groups(GTC.make(codeObj())); return '<div class="code">' + g.map(function (x) { return "<span>" + x + "</span>"; }).join("") + "</div>" + (small ? "" : '<div class="spell">' + g.map(function (x) { return x + ": " + esc(GTC.spell(x)); }).join("<br>") + "</div>"); }
  function grid(o) { return '<div class="res">' + C.map(function (c, i) { var v = o["c" + i], m = mark(v); return '<div class="' + m[0] + '"><i>' + m[1] + "</i><span>" + (i + 1) + ". " + esc(c.t) + ": <b>" + esc(words(c, v)) + "</b></span></div>"; }).join("") + "</div>"; }
  function results() {
    var o = codeObj(), good = 0, left = 0; C.forEach(function (c) { var v = st(c.id); if (v >= 1 && v <= 3) good++; if (!v || v === 6) left++; });
    draw('<div class="top"><span>Results</span><span>' + esc(DEV[S.dev]) + "</span></div><h1>" + good + " of " + C.length + " worked" + (left ? ", " + left + " not tried" : "") + '</h1><div class="mid">' + grid(o) + '</div><div class="foot">' + row(B("out", "Send off results", "go") + (left ? B("carry", "Carry on") : "") + B("home", "Start page")) + "</div>");
  }
  function out() {
    var code = GTC.make(codeObj()), short = brief(codeObj(), code), q = W.TABQR ? TABQR.svg(short, { ec: "L" }) : "";
    draw('<div class="top"><span>Send off results</span></div><h1>Your results code</h1><div class="mid"><div class="two"><div class="r"><p>Read it to someone, or write it down. On a computer, open this same page, press <b>Enter a code</b> and type it in.</p>' + codeHtml() + '</div><div class="qr" title="">' + q + '<div class="spell">On a phone screen, scan this to get the code as text.</div></div></div>' + got() + '</div><div class="foot">' + row(B("results", "Back to list") + B("copy", "Copy as text") + B("file2", "Save a file") + (N.share ? B("share", "Share it") : "")) + "</div>");
  }
  function enter() {
    var r = T.read;
    draw('<div class="top"><span>Enter a code</span></div><h1>' + (r ? "Results from " + esc(DEV[r.o.dev].toLowerCase()) : "Type the results code") + '</h1><div class="mid">' + (r ? grid(r.o) + "<pre>" + esc(report(r.o, r.code, false).split("\n").slice(3, 5).concat(report(r.o, r.code, false).split("\n").slice(-4)).join("\n")) + "</pre>" : '<p>Twenty letters and numbers, in five groups. Spaces and capitals don\'t matter.</p><input class="box" id="box" type="text" placeholder="Results code" autocomplete="off" autocapitalize="characters" spellcheck="false" value="' + esc(T.val || "") + '">') + got() + '</div><div class="foot">' + row(r ? B("copy", "Copy as text", "go") + B("enter", "Another code") + B("home", "Start page") : B("read", "Show results", "go") + B("home", "Start page")) + "</div>");
  }
  function address() {
    var u = location.href.split(/[?#]/)[0].replace(/index\.html$/, "");
    draw('<div class="top"><span>Open on a headset</span></div><h1>Scan this from the headset</h1><div class="mid"><div class="two"><div class="qr">' + TABQR.svg(u, { ec: "M" }) + '</div><div class="r"><p>On a RealWear headset, say <b>My programs</b>, <b>Web apps</b>, <b>More options</b>, then <b>Scan code</b>. Look at this square.</p><p>' + esc(u) + "</p></div></div></div>" + '<div class="foot">' + row(B("home", "Start page")) + "</div>");
  }
  function sure() { draw("<h1>Start over?</h1><p>This clears every answer on this device.</p>" + '<div class="mid">' + row(B("home", "Keep my answers", "go") + B("wipe", "Clear everything")) + "</div>"); }

  /* ---------- records kept on the device ---------- */
  function db(fn) { return new Promise(function (ok, no) { try { var r = indexedDB.open(KEY, 1); r.onupgradeneeded = function () { r.result.createObjectStore("recs", { keyPath: "id" }); }; r.onerror = function () { no(r.error || new Error("closed")); }; r.onblocked = r.onerror; r.onsuccess = function () { var d = r.result; try { var t = d.transaction("recs", "readwrite"), q = fn(t.objectStore("recs")); t.oncomplete = function () { d.close(); ok(q && q.result); }; t.onerror = t.onabort = function () { d.close(); no(t.error); }; } catch (e) { d.close(); no(e); } }; } catch (e) { no(e); } }); }
  function wait(p, ms) { return Promise.race([p, new Promise(function (ok, no) { setTimeout(function () { no(new Error("timeout")); }, ms); })]); }
  function signal() { return wait(fetch("probe.txt", { cache: "no-store" }).then(function (r) { return r.ok ? r.text() : ""; }), 5000).then(function (t) { return /^ok/.test(t); }, function () { return false; }); }
  function ready() { if (!N.serviceWorker) return Promise.reject(new Error("none")); return wait(N.serviceWorker.ready, 15000).then(function () { return W.caches ? caches.match("index.html") : true; }).then(function (x) { if (!x) throw new Error("empty"); return true; }); }
  function arm() {
    var run = T.run, pic = S.pic || dot(); note = "Saving..."; bad = false; paint();
    db(function (s) { return s.put({ id: "test", text: "Test record", photo: pic, at: new Date().toISOString() }); }).then(function () { return db(function (s) { return s.get("test"); }); }).then(function (r) {
      if (!r || r.photo !== pic) throw new Error("not the same");
      return ready().then(function () { if (T.run !== run) return; S.arm = { sid: SES.id }; save(); note = ""; step = "armed"; paint(); }, function () { if (T.run !== run) return; S.off = 1; set("off", 4, "The record was saved, but the page couldn't get ready to open with no signal"); tell("The record was saved, but this browser didn't keep the page itself. It won't open with no signal.", true); });
    }).catch(function (e) { if (T.run !== run) return; S.off = 3; set("off", 5, "Couldn't save: " + (e && e.name || "error")); tell("This browser couldn't save the record.", true); });
  }
  function dot() { var s = "data:image/png;base64,", i; for (i = 0; i < 3000; i++) s += "QUJD"; return s; }
  /* opened again after the test record was saved */
  function resume() {
    if (!S.arm || S.arm.sid === SES.id && !SES.reload) return false;
    S.at = ix("off"); view = "check"; draw("<h1>Looking for your test record...</h1>");
    db(function (s) { return s.get("test"); }).then(function (r) { return !!(r && r.photo && r.photo.length > 500); }, function () { return false; }).then(function (has) {
      if (!has) { delete S.arm; S.off = 3; set("off", 5, "The record was gone after opening again"); view = "check"; return tell("The test record is gone.", true); }
      return signal().then(function (net) { delete S.arm; if (net) { S.off = 1; set("off", 4, "Kept after opening again, with a signal"); step = "ask"; view = "check"; note = ""; paint(); } else { S.off = 2; set("off", 3, "Opened again with no signal, record and picture still there"); view = "check"; tell("It opened with no signal, and the record and its picture are still here. You can turn the signal back on."); } });
    });
    return true;
  }

  /* ---------- camera ---------- */
  var NOCAM = { NotAllowedError: "The camera wasn't allowed.", NotFoundError: "No camera was found.", NotReadableError: "Something else is using the camera." };
  function camera(then) {
    var run = T.run, m = N.mediaDevices; if (!m || !m.getUserMedia) { S.facts[C[S.at].id] = "The browser gives pages no camera"; return tell("This browser doesn't give web pages a camera.", true); }
    note = "Opening the camera..."; bad = false; paint();
    m.getUserMedia({ video: { facingMode: "environment", width: { ideal: 1920 }, height: { ideal: 1080 } } }).then(function (s) { if (T.run !== run) { s.getTracks().forEach(function (t) { t.stop(); }); return; } live = s; step = "on"; note = ""; T.shot = ""; paint(); if (then) then(run); }, function (e) { if (T.run !== run) return; S.facts[C[S.at].id] = "Camera: " + (e && e.name || "error"); save(); tell(NOCAM[e && e.name] || "The camera didn't open.", true); });
  }
  function shrink(src, w, h, max) { var k = Math.min(1, max / Math.max(w, h)), c = D.createElement("canvas"); c.width = Math.max(1, Math.round(w * k)); c.height = Math.max(1, Math.round(h * k)); c.getContext("2d").drawImage(src, 0, 0, c.width, c.height); return c.toDataURL("image/jpeg", 0.8); }
  function snap() {
    var v = D.getElementById("vid"); if (!v || !v.videoWidth) return tell("The camera picture isn't here yet. Try again in a moment.", true);
    try { T.shot = shrink(v, v.videoWidth, v.videoHeight, 900); T.size = v.videoWidth + " x " + v.videoHeight; } catch (e) { return tell("The photo couldn't be taken.", true); }
    if (live) live.getTracks().forEach(function (t) { t.stop(); }); live = null; note = ""; paint();
  }
  function fromApp() {
    var run = T.run, f = D.createElement("input"); f.type = "file"; f.accept = "image/*"; f.setAttribute("capture", "environment"); f.style.display = "none"; D.body.appendChild(f);
    f.onchange = function () {
      var x = f.files && f.files[0]; f.remove(); if (!x || T.run !== run) return; var u = URL.createObjectURL(x), im = new Image();
      im.onload = function () { if (T.run !== run) return; try { T.shot = shrink(im, im.width, im.height, 900); T.size = im.width + " x " + im.height; note = ""; paint(); } catch (e) { tell("The photo came back but couldn't be shown.", true); } URL.revokeObjectURL(u); };
      im.onerror = function () { if (T.run === run) tell("A file came back, but it isn't a photo this page can show.", true); }; im.src = u;
    };
    f.click();
  }
  /* two readers side by side: the browser's own, which today's web apps use, and one that travels with the page */
  function lib() { if (W.jsQR) return Promise.resolve(); return new Promise(function (ok, no) { var s = D.createElement("script"); s.src = "jsqr.js"; s.onload = function () { ok(); }; s.onerror = no; D.head.appendChild(s); }); }
  function look() {
    var was = T.run;
    lib().then(null, function () { }).then(function () {
      if (T.run !== was) return;
      camera(function (run) {
        var det = null, own = "", page = "", t0 = Date.now(), first = 0, cv = D.createElement("canvas"); try { if (W.BarcodeDetector) det = new W.BarcodeDetector(); } catch (e) { }
        T.end = function () {
          if (T.run !== run) return; T.run++; if (live) live.getTracks().forEach(function (t) { t.stop(); }); live = null; step = "";
          if (own) S.facts.bd3 = true; var any = own || page, f = (own ? "browser's reader yes" : "browser's reader no") + ", page's reader " + (page ? "yes" : "no");
          if (any) { set("scan", 3, f); tell("Read <b>" + esc(any) + "</b>. The browser's own reader: " + (own ? "worked" : "didn't") + ". The page's reader: " + (page ? "worked" : "didn't") + "."); } else { S.facts.scan = f; save(); tell("Nothing was read. Move closer, or add light, and try again.", true); }
        };
        (function loop() {
          if (T.run !== run) return; var v = D.getElementById("vid"), jobs = [];
          if (v && v.videoWidth) {
            if (det && !own) jobs.push(det.detect(v).then(function (r) { if (r && r[0]) own = r[0].rawValue; }, function () { }));
            if (W.jsQR && !page) { var k = Math.min(1, 800 / v.videoWidth), g; cv.width = Math.round(v.videoWidth * k); cv.height = Math.round(v.videoHeight * k); g = cv.getContext("2d"); g.drawImage(v, 0, 0, cv.width, cv.height); try { var p = g.getImageData(0, 0, cv.width, cv.height), q = W.jsQR(p.data, p.width, p.height); if (q && q.data) page = q.data; } catch (e) { } }
          }
          Promise.all(jobs).then(function () { if (T.run !== run) return; if ((own || page) && !first) first = Date.now(); if (own && page || first && Date.now() - first > 3000 || Date.now() - t0 > 60000) return T.end(); timer = setTimeout(loop, 200); });
        })();
      });
    });
  }
  function gps() {
    var run = T.run; if (!N.geolocation) return tell("This browser has no location.", true); note = "Finding the location..."; bad = false; paint(); var t0 = Date.now();
    N.geolocation.getCurrentPosition(function (p) { if (T.run !== run) return; var a = Math.round(p.coords.accuracy), s = Math.round((Date.now() - t0) / 1000); set("loc", 3, "within " + a + " m, in " + s + " s"); tell("Found, to within about " + a + " meters."); },
      function (e) { if (T.run !== run) return; S.facts.loc = ["", "not allowed", "not available", "took too long"][e.code] || "error"; save(); tell(["", "Location wasn't allowed.", "The device couldn't find its location.", "It took too long."][e.code] || "Location didn't work.", true); }, { enableHighAccuracy: true, timeout: 25000, maximumAge: 0 });
  }
  function sound() {
    var run = T.run, m = N.mediaDevices; if (rec) return; if (!m || !m.getUserMedia || typeof MediaRecorder === "undefined") { S.facts.aud = "The browser can't record"; return tell("This browser can't record sound in a page.", true); }
    T.snd = ""; m.getUserMedia({ audio: true }).then(function (s) {
      if (T.run !== run) { s.getTracks().forEach(function (t) { t.stop(); }); return; } live = s; var parts = []; rec = new MediaRecorder(s); step = "on"; note = ""; paint(); var mine = rec;
      mine.ondataavailable = function (e) { if (e.data && e.data.size) parts.push(e.data); };
      mine.onstop = function () { s.getTracks().forEach(function (t) { t.stop(); }); if (T.run !== run) return; live = null; rec = null; step = ""; var b = new Blob(parts, { type: mine.mimeType || "audio/webm" }); T.snd = URL.createObjectURL(b); S.facts.aud = Math.round(b.size / 1024) + " KB in 4 s"; tell("Recorded. Play it back."); };
      mine.start(); timer = setTimeout(function () { try { mine.stop(); } catch (e) { } }, 4000);
    }, function (e) { if (T.run !== run) return; S.facts.aud = "Microphone: " + (e && e.name || "error"); save(); tell(e && e.name === "NotAllowedError" ? "The microphone wasn't allowed." : "The microphone didn't open.", true); });
  }

  /* ---------- what was said or typed ---------- */
  var ONES = { zero: 0, oh: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19 }, TENS = { twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90 };
  /* "182.5", "one hundred eighty-two point five", "one eight two point five", "1 82.5" */
  function number(s) {
    s = String(s || "").toLowerCase().replace(/,/g, "").replace(/[-]/g, " ").replace(/\.\s*$/, "").trim(); if (!s) return NaN; if (/^[\d. ]+$/.test(s)) return +s.replace(/ /g, "");
    var w = s.split(/\s+/), whole = "", cur = null, dec = null, neg = false;
    function flush() { if (cur !== null) { whole += String(cur); cur = null; } }
    for (var i = 0; i < w.length; i++) {
      var x = w[i], d = /^\d+(\.\d+)?$/.test(x) ? x : null; if (x === "and") continue; if (x === "minus" || x === "negative") { neg = true; continue; }
      if (x === "point" || x === "dot") { if (dec !== null) return NaN; flush(); dec = ""; continue; }
      if (dec !== null) { if (d) dec += d; else if (x in ONES) dec += ONES[x]; else if (x in TENS) dec += TENS[x]; else return NaN; continue; }
      if (d) { flush(); whole += d; } else if (x === "hundred") cur = (cur === null ? 1 : cur) * 100; else if (x === "thousand") { cur = (cur === null ? 1 : cur) * 1000; }
      else if (x in TENS) { if (cur !== null && cur % 100 === 0 && cur > 0) cur += TENS[x]; else { flush(); cur = TENS[x]; } }
      else if (x in ONES) { var v = ONES[x]; if (cur !== null && cur > 0 && (cur % 100 === 0 || cur % 10 === 0 && cur % 100 >= 20 && v > 0 && v < 10)) cur += v; else { flush(); cur = v; } } else return NaN;
    }
    flush(); if (whole === "" && !dec) return NaN; return (neg ? -1 : 1) * +((whole || "0") + (dec ? "." + dec : ""));
  }
  function heard(a) { var want = "the belt is loose on the left side".split(" "), h = " " + String(a).toLowerCase().replace(/[^a-z ]/g, " ").replace(/\s+/g, " ") + " ", n = 0; want.forEach(function (w) { if (h.indexOf(" " + w + " ") >= 0) n++; }); return n; }
  function checkBox() {
    var b = D.getElementById("box"), v = b ? b.value : "", id = C[S.at].id; T.val = v; if (!v.trim()) return tell("The box is still empty.", true); var clip = v.trim().slice(0, 60);
    if (id === "note") { var n = heard(v); S.facts.note = n + " of 8 words, got: " + clip; save(); if (n >= 6) { T.ask = true; return tell("Got: <b>" + esc(clip) + "</b>"); } return tell("Got <b>" + esc(clip) + "</b>. That's " + n + " of 8 words. Try again, or pick Did not work.", true); }
    if (id === "num") { var x = number(v); S.facts.num = "got: " + clip; save(); if (x === 182.5) { T.ask = true; return tell("Got <b>" + esc(clip) + "</b>, read as 182.5."); } return tell("Got <b>" + esc(clip) + "</b>" + (isNaN(x) ? ", which isn't a number." : ", read as " + x + ".") + " Try again, or pick Did not work.", true); }
    S.facts.bar = "got: " + clip; save(); if (/GLASSES-?TEST-?47/i.test(v.replace(/\s/g, ""))) { T.ask = true; return tell("Got <b>" + esc(clip) + "</b>"); } tell("Got <b>" + esc(clip) + "</b>. The checklist codes say GLASSES-TEST-47. If you scanned another code, that counts too: press Check it again.", !T.any); if (T.any === v) { T.ask = true; tell("Got <b>" + esc(clip) + "</b>"); } T.any = v;
  }

  /* ---------- presses ---------- */
  var downAt = 0, downT = "";
  D.addEventListener("pointerdown", function (e) { downAt = Date.now(); downT = e.pointerType || "?"; }, true);
  function trace(e) { return (e.pointerType || "none") + "/" + (e.detail || 0) + "/" + (downAt && Date.now() - downAt < 1500 ? downT + " " + (Date.now() - downAt) + "ms" : "no touch"); }
  function copy(text) {
    var ok = function () { tell("Copied. Paste it into a message."); }, no = function () { var t = D.createElement("textarea"), y = false; t.value = text; D.body.appendChild(t); t.select(); try { y = D.execCommand("copy"); } catch (e) { } t.remove(); if (y) ok(); else tell("This device can't copy. Use the code instead.", true); };
    try { N.clipboard.writeText(text).then(ok, no); } catch (e) { no(); }
  }
  function after(v) { var id = C[S.at].id; T.ask = false; set(id, v); note = ""; if (S.at < C.length - 1) check(S.at + 1); else go("results"); }
  function firstLeft() { for (var i = 0; i < C.length; i++) if (!st(C[i].id)) return i; for (i = 0; i < C.length; i++) if (st(C[i].id) === 6) return i; return -1; }
  function press(k, b, e) {
    var c = view === "check" ? C[S.at] : null;
    if (/^dev\d$/.test(k)) { S.dev = +k.charAt(3); S.started = new Date().toISOString(); save(); return check(0); }
    if (/^how\d$/.test(k)) return after(+k.charAt(3));
    if (/^r\d$/.test(k)) { var r = +k.charAt(1); if (step !== "dark") { S.rl = r; step = "dark"; save(); return paint(); } S.rd = r; step = "done"; T.dark = false; set("read", S.rl || S.rd ? 3 : 5); return paint(); }
    switch (k) {
      case "home": return go("start");
      case "dark": S.dark = !S.dark; save(); return paint();
      case "carry": var i = firstLeft(); return i < 0 ? go("results") : check(i);
      case "again": return go("sure");
      case "wipe": var dk = S.dark; S = blank(); S.dark = dk; save(); db(function (s) { return s.clear(); }).then(null, function () { }); return go("start");
      case "results": return go("results");
      case "out": return go("out");
      case "enter": T = { run: T.run }; return go("enter");
      case "address": return go("address");
      case "read": var x = D.getElementById("box"), rr = GTC.read(x ? x.value : ""); T.val = x ? x.value : ""; if (!rr.o) return tell(rr.why === "len" ? "That's " + rr.n + " letters and numbers. A code has 20." : "A letter or number is off. Check it against the headset.", true); T.read = { o: rr.o, code: String(T.val).toUpperCase().replace(/[IL]/g, "1").replace(/O/g, "0").replace(/[^0-9A-Z]/g, "") }; note = ""; return paint();
      case "copy": return view === "enter" ? copy(report(T.read.o, T.read.code, false)) : copy(report(codeObj(), GTC.make(codeObj()), true));
      case "share": try { N.share({ title: "Glasses test results", text: report(codeObj(), GTC.make(codeObj()), true) }).then(null, function () { }); } catch (er) { tell("Sharing didn't open. Use the code instead.", true); } return;
      case "file2": try { var bl = new Blob([report(codeObj(), GTC.make(codeObj()), true).replace(/\n/g, "\r\n")], { type: "text/plain" }), u = URL.createObjectURL(bl), a = D.createElement("a"), t = new Date(); a.href = u; a.download = "Glasses_test_results_" + pad(t.getMonth() + 1) + pad(t.getDate()) + String(t.getFullYear()).slice(2) + "." + pad(t.getHours()) + pad(t.getMinutes()) + ".txt"; D.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 3000); tell("Saved to this device's downloads."); } catch (er) { tell("This browser can't save a file.", true); } return;
    }
    if (!c) return;
    switch (k) {
      case "next": if (!st(c.id)) set(c.id, 6); return S.at < C.length - 1 ? check(S.at + 1) : go("results");
      case "back": return check(Math.max(0, S.at - 1));
      case "fail": T.ask = false; set(c.id, 5); if (c.id === "off") { S.off = S.off || 3; delete S.arm; save(); } return S.at < C.length - 1 ? check(S.at + 1) : go("results");
      case "pick":
        var v = b.getAttribute("data-v"), want = { hidden: "circle", number: "star" }[c.id] || "ok"; S.log.push(c.id + ":" + v + ":" + trace(e)); if (S.log.length > 24) S.log.shift(); save();
        if (v !== want) { T.miss = (T.miss || 0) + 1; S.facts[c.id] = T.miss + " wrong press" + (T.miss > 1 ? "es" : ""); save(); return tell("That was a different one. Try again.", true); }
        if (S.dev === 2 || S.dev === 3) { set(c.id, 3); return tell("That worked."); } T.ask = true; note = ""; return paint();
      case "check": return checkBox();
      case "open": T.shot = ""; return camera();
      case "snap": return snap();
      case "file": T.shot = ""; return fromApp();
      case "keep": S.pic = T.shot && T.shot.length < 400000 ? T.shot : S.pic; set(c.id, 3, T.size); T.shot = ""; step = ""; stopAll(); return tell("Kept, at " + esc(T.size) + ".");
      case "look": return look();
      case "stop": if (T.end) T.end(); return;
      case "gps": return gps();
      case "rec": return sound();
      case "play": try { var au = new Audio(T.snd), pr = au.play(); if (pr && pr.catch) pr.catch(function () { tell("It couldn't play the sound.", true); }); } catch (er) { } return;
      case "heard": set("aud", 3); return tell("Sound works.");
      case "keysok": if (T.keys && T.keys.length) { set("keys", 3, T.keys.join(" ")); return tell("The page felt those presses."); } return tell("No presses reached the page.", true);
      case "nokeys": set("keys", 7); return check(S.at + 1);
      case "reread": step = ""; return paint();
      case "arm": S.off = 0; return arm();
      case "offyes": S.off = 2; set("off", 3, "Opened with no signal, by the tester's word"); step = ""; return tell("Good: records work with no signal.");
      case "offno": S.off = 1; set("off", 4, "The record was kept, but the page didn't open with no signal"); step = ""; return tell("Noted: the record is kept, but the page needs a signal to open.", true);
    }
  }
  el.addEventListener("click", function (e) { var t = e.target, b = t && t.closest ? t.closest("[data-do]") : null; if (b) press(b.getAttribute("data-do"), b, e); });
  /* arrow keys and touchpads that send them: move from button to button, Enter presses */
  D.addEventListener("keydown", function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return; var k = e.key, a = D.activeElement, inBox = a && /^(INPUT|TEXTAREA)$/.test(a.tagName);
    if (view === "check" && C[S.at].id === "keys" && !st("keys") && !inBox) {
      if (/^(Tab|Shift|Control|Alt|Meta)$/.test(k)) return; T.keys = T.keys || []; if (T.keys.length < 14) T.keys.push({ ArrowUp: "Up", ArrowDown: "Down", ArrowLeft: "Left", ArrowRight: "Right" }[k] || k || "?"); var o = D.getElementById("keys"); if (o) o.textContent = T.keys.join("  ");
      if (/^Arrow/.test(k)) e.preventDefault(); if (k === "Enter" && !(a && a.className && /\bb\b/.test(a.className))) e.preventDefault();
    }
    if (inBox) { if (k === "Enter") { e.preventDefault(); a.blur(); var g = el.querySelector(".b.go"); if (g) g.click(); } return; }
    var d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[k]; if (!d) return; var L = [].slice.call(el.querySelectorAll(".b,.box")), i = L.indexOf(a); if (!L.length) return; e.preventDefault(); L[i < 0 ? (d > 0 ? 0 : L.length - 1) : (i + d + L.length) % L.length].focus();
  });
  if (N.serviceWorker && location.protocol === "https:") try { N.serviceWorker.register("sw.js").then(null, function () { }); } catch (e) { }
  try { var nav = performance.getEntriesByType("navigation")[0]; SES.reload = !!(nav && nav.type === "reload"); } catch (e) { }
  if (!resume()) paint();
  W.__gt = { number: number, heard: heard, report: report, state: function () { return S; }, env: env };
})();
