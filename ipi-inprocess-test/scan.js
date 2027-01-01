/* ---------- Reading barcodes and QR codes with the camera, on every phone ----------
   A piece of its own: nothing in here knows about nightclubs or IDs, so any app of the studio can use it (scan fields of every app do, through e196_scan.js).
   TABCODE.Scanner(window, {video, load, found(text), state(word), kinds}) looks at camera frames until something reads. It answers {end(), torch or null}.
   TABCODE.loader(window, {js, wasm}) answers the load() below. TABCODE.readStill(reader, window, picture, width, height) reads one picture. kinds: what to look for, in BarcodeDetector's words; left out, a license's PDF417 and QR codes.
   The phone's own reader (BarcodeDetector) is used where it knows all of the kinds, which is Android with Google Play Services. iPhones have none, so there the zxing-cpp reader
   that comes with the app does it (vend/, 960 KB, 415 KB packed). load() answers it, ready to use, and is called only when a scan starts. How it was checked: README.md */
var TABCODE = (function () {
  "use strict";
  /* BarcodeDetector's names and the ones zxing-cpp uses */
  var ZX = { pdf417: "PDF417", qr_code: "QRCode", code_128: "Code128", code_39: "Code39", code_93: "Code93", codabar: "Codabar", ean_13: "EAN13", ean_8: "EAN8", upc_a: "UPCA", upc_e: "UPCE", itf: "ITF", data_matrix: "DataMatrix", aztec: "Aztec" };
  /* ----- the camera ----- */
  var FMT = ["pdf417", "qr_code"], own = null;
  function phoneReader(W, kinds) {
    kinds = kinds || FMT;
    if (typeof W.BarcodeDetector === "undefined" || !W.BarcodeDetector.getSupportedFormats) return Promise.resolve(null);
    return W.BarcodeDetector.getSupportedFormats().then(function (L) { if (!kinds.every(function (f) { return L.indexOf(f) >= 0; })) return null; var d = new W.BarcodeDetector({ formats: kinds }); return { name: "phone", read: function (cv) { return d.detect(cv).then(function (r) { return r && r[0] ? r[0].rawValue : ""; }); } }; }).catch(function () { return null; });
  }
  /* load() answers the ready zxing part: {readBarcodes}. It is made once and kept */
  function ownReader(load) {
    if (!own) { own = load().then(function (Z) { return { name: "app", turn: true, read: function (cv, dim, kinds) { var g = cv.getContext("2d", { willReadFrequently: true }), o = { formats: (kinds || FMT).map(function (k) { return ZX[k]; }).filter(Boolean), textMode: "Plain", tryHarder: true, tryRotate: true, tryInvert: false, tryDownscale: true, maxNumberOfSymbols: 1 }; if (dim) o.binarizer = "GlobalHistogram"; return Z.readBarcodes(g.getImageData(0, 0, cv.width, cv.height), o).then(function (r) { return r && r[0] && r[0].isValid !== false ? r[0].text : ""; }); } }; }); own.catch(function () { own = null; }); }
    return own;
  }
  function reader(W, load, kinds) { return phoneReader(W, kinds).then(function (r) { return r || ownReader(load); }); }
  /* the app's own reader takes a card that is up to about 3 degrees off, so it gets each look turned a little further: straight, 4, 8 and 12 degrees both ways. Every fourth
     look uses the way of telling black from white that did better in dim pictures */
  var TURN = [0, 4, -4, 0, 8, -8, 0, 12, -12];
  function draw(cv, src, w, h, deg) {
    /* the middle of the picture, where the frame on the screen is */
    var ch = Math.round(h * (h > w ? 0.5 : 0.7)), k = Math.min(1, 1600 / w), W2 = Math.round(w * k), H2 = Math.round(ch * k); if (cv.width !== W2) cv.width = W2; if (cv.height !== H2) cv.height = H2;
    var g = cv.getContext("2d", { willReadFrequently: true }); g.setTransform(1, 0, 0, 1, 0, 0); if (deg) { g.fillStyle = "#777"; g.fillRect(0, 0, W2, H2); g.translate(W2 / 2, H2 / 2); g.rotate(deg * Math.PI / 180); g.translate(-W2 / 2, -H2 / 2); }
    g.drawImage(src, 0, Math.round((h - ch) / 2), w, ch, 0, 0, W2, H2);
  }
  /* one still picture (the practice IDs): every turn until one reads */
  function readStill(R, W, src, w, h, kinds) { var cv = W.document.createElement("canvas"), i = 0; return (function next() { if (i >= TURN.length) return ""; draw(cv, src, w, h, R.turn ? TURN[i] : 0); return R.read(cv, i % 4 === 3, kinds).then(function (t) { i++; return t || (R.turn ? next() : ""); }); })(); }
  /* opts = {video, load, found(text), state(word)}. Frames live in one canvas that is wiped when the scan ends */
  function Scanner(W, opts) {
    var stop = false, st = null, cv = W.document.createElement("canvas"), R = null, bad = 0, n = 0, me = { end: end, torch: null, name: "" };
    function end() { if (stop) return; stop = true; if (st) st.getTracks().forEach(function (t) { t.stop(); }); try { opts.video.srcObject = null; cv.width = cv.height = 1; } catch (e) { } }
    var md = W.navigator && W.navigator.mediaDevices; if (!md || !md.getUserMedia) { opts.state("nocam"); return me; }
    opts.state("start");
    md.getUserMedia({ audio: false, video: { facingMode: { ideal: "environment" }, width: { ideal: 1920 }, height: { ideal: 1080 } } }).then(function (s) {
      if (stop) { s.getTracks().forEach(function (t) { t.stop(); }); return; } st = s; opts.video.srcObject = s; var p = opts.video.play(); if (p && p.catch) p.catch(function () { });
      var tr = s.getVideoTracks()[0], c = tr && tr.getCapabilities ? tr.getCapabilities() : {}; if (c.focusMode && c.focusMode.indexOf("continuous") >= 0) tr.applyConstraints({ advanced: [{ focusMode: "continuous" }] }).catch(function () { });
      if (c.torch) me.torch = function (on) { return tr.applyConstraints({ advanced: [{ torch: on }] }).catch(function () { }); };
      return reader(W, opts.load, opts.kinds).then(function (r) { R = r; me.name = r.name; opts.state("look"); look(); }, function () { opts.state("noread"); });
    }, function (e) { if (!stop) opts.state(e && e.name === "NotAllowedError" ? "denied" : "nocam"); });
    function look() {
      if (stop) return; var v = opts.video, w = v.videoWidth, h = v.videoHeight; if (!w || !h) return void setTimeout(look, 120);
      draw(cv, v, w, h, R.turn ? TURN[n % TURN.length] : 0); n++;
      R.read(cv, n % 4 === 0, opts.kinds).then(function (t) { if (stop) return; bad = 0; if (t) { end(); opts.found(t); } else setTimeout(look, R.turn ? 30 : 90); }, function () {
        /* Android without its Google part: the phone's reader is there but fails, so the app's own one takes over */
        if (stop) return; if (R.name === "phone" && ++bad > 2) return void ownReader(opts.load).then(function (r) { R = r; me.name = r.name; look(); }, function () { opts.state("noread"); }); setTimeout(look, 250);
      });
    }
    return me;
  }
  /* where the reader comes from. In one page: from <script type="text/plain" id="zxjs"> and id="zxwasm" (packed with gzip, as base64). In an app of several files: from the two addresses, the second one packed with gzip or not. It is fetched when somebody scans for the first time */
  function loader(W, files) {
    var p = null; return function () {
      return p || (p = new Promise(function (ok, no) {
        var d = W.document, js = d.getElementById("zxjs"), wa = d.getElementById("zxwasm"), s = d.createElement("script"), go = function (o) { try { W.ZXingWASM.prepareZXingModule({ overrides: o }); ok(W.ZXingWASM); } catch (e) { no(e); } };
        if (js && wa) {
          if (typeof W.DecompressionStream === "undefined") return no(new Error("too old")); var b = W.atob(wa.textContent.trim()), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
          new W.Response(new W.Blob([u]).stream().pipeThrough(new W.DecompressionStream("gzip"))).arrayBuffer().then(function (w) { s.textContent = js.textContent + ";window.ZXingWASM=ZXingWASM;"; d.head.appendChild(s); go({ wasmBinary: w }); }).catch(no); return;
        }
        if (!files) return no(new Error("no reader")); s.src = files.js; s.onload = function () { W.fetch(files.wasm).then(function (r) { if (!r.ok) throw new Error("no reader"); return r.arrayBuffer(); }).then(function (w) { var u = new Uint8Array(w); return u[0] === 0x1f && u[1] === 0x8b ? new W.Response(new W.Blob([u]).stream().pipeThrough(new W.DecompressionStream("gzip"))).arrayBuffer() : w; }).then(function (w) { go({ wasmBinary: w }); }).catch(no); }; s.onerror = function () { s.remove(); no(new Error("no signal")); }; d.head.appendChild(s);
      }).catch(function (e) { p = null; throw e; }));
    };
  }
  return { loader: loader, Scanner: Scanner, reader: reader, ownReader: ownReader, readStill: readStill, kinds: Object.keys(ZX) };
})();
if (typeof module !== "undefined") module.exports = TABCODE;
