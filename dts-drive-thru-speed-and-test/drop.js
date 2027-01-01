/* ---------- Drop-downs with an icon or a picture beside each choice (Rich, Jan 1, 2027: "Add all three") ----------
   A list field keeps it in c._dd, only when somebody picked it:
     k   i: icons, p: pictures
     m   which one stands beside which choice: {value of the choice: key in the gallery}
     s   the drawings of pictures, by key, so that the app doesn't need the gallery
   It goes with the field's own choices, one or several, in rows too. Another look (renderfunction) or a Data Table wins over it.
   The studio's preview and finished apps both use this file. A finished app gets its drawings in cfg.dd: {key: "<svg...>" or "data:image..."}. */
var TABDROP = (function () {
  "use strict";
  var ES = { "Done": "Listo", "Clear": "Borrar", "Choices": "Opciones", "Type to find one": "Escriba para buscar", "Nothing fits": "Nada coincide" };
  var FR = { "Done": "Termin\u00e9", "Clear": "Effacer", "Choices": "Choix", "Type to find one": "Tapez pour chercher", "Nothing fits": "Aucun r\u00e9sultat" };
  var CSS = ".ta-dd{display:flex;align-items:center;gap:10px;min-height:46px;box-sizing:border-box}.ta-dd:focus-visible,.ta-ddl:focus-visible{outline:3px solid #1F63D6;outline-offset:2px}.ta-dda{flex:none;display:flex;align-items:center;justify-content:center;width:28px;line-height:0}.ta-dda.p{width:40px}.ta-dda svg,.ta-dda img{display:block;max-width:100%;height:auto;max-height:40px}.ta-ddn{flex:1;min-width:0;overflow-wrap:anywhere}.ta-ddm{flex:1;min-width:0;display:flex;flex-wrap:wrap;gap:6px 12px}.ta-ddm>span{display:flex;align-items:center;gap:6px}.ta-ddv{flex:none;color:#4A5560;line-height:0}.cell.ro .ta-ddv{display:none}" +
    ".ta-ddb{border:1px solid #1F63D6;border-radius:9px;background:#fff;color:#1E2328;overflow:hidden}.ta-ddq{display:block;width:100%;box-sizing:border-box;min-height:44px;padding:8px 12px;border:0;border-bottom:1px solid #C9CED5;font:inherit;font-size:16px;background:#fff;color:#1E2328}.ta-ddl{max-height:318px;overflow-y:auto;-webkit-overflow-scrolling:touch}.ta-ddo{display:flex;align-items:center;gap:12px;min-height:48px;box-sizing:border-box;padding:6px 12px;cursor:pointer;border-bottom:1px solid #ECEFF2}.ta-ddo:last-child{border-bottom:0}.ta-ddo.at{background:#E3ECF6}.ta-ddo.on .ta-ddn{font-weight:700}.ta-ddt{flex:none;width:20px;line-height:0;visibility:hidden}.ta-ddo.on .ta-ddt{visibility:visible}.ta-ddx{color:#4A5560}.ta-ddh{padding:12px;color:#4A5560}.ta-ddz{display:flex;justify-content:flex-end;padding:8px 12px;border-top:1px solid #C9CED5}.ta-ddz button{min-height:44px;padding:0 22px;border:0;border-radius:8px;background:#0B3A63;color:#fff;font:inherit;font-weight:700;cursor:pointer}";
  function esc(s) { return String(s === undefined || s === null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function has(c) { return !!(c && c._dd && (c._dd.k === "i" || c._dd.k === "p") && c.cmd === "field" && c.type === "list" && !c._tb && !(c.settings && c.settings.renderfunction)); }
  /* only lines and shapes, with nothing in it that could run or load: fit to stand in the page itself */
  function plain(s) { return /^<svg( [a-zA-Z:-]+="[^"<>]*")*>(<\/?(path|circle|rect|line|polyline|polygon|ellipse|g)( [a-zA-Z0-9-]+="[^"<>]*")* ?\/?>)*<\/svg>$/.test(s) && !/ on[a-z]+=| style=|url\(/i.test(s); }
  /* a drawing: our own icons stand in the text's color, a picture stays an image, so nothing inside it can run */
  function art(dd, v, X) {
    var k = dd.m && Object.prototype.hasOwnProperty.call(dd.m, v) ? dd.m[v] : "", s = k && X ? X(k) : "", p = dd.k === "p" ? " p" : "";
    return '<span class="ta-dda' + p + '" aria-hidden="true">' + (!s ? "" : s.charAt(0) === "<" ? plain(s) ? s : "" : '<img src="' + esc(s) + '" alt="" width="' + (p ? 40 : 28) + '">') + "</span>";
  }
  var CHEV = '<span class="ta-ddv" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></span>';
  var TICK = '<span class="ta-ddt" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg></span>';
  /* the closed field. x: {art(key), name(value, text) as HTML, ph what to say while it's empty, label, ro} */
  function draw(c, val, x) {
    var L = c.list || [], V = val === "" || val === undefined || val === null ? [] : c.settings && c.settings.multi ? String(val).split(",") : [String(val)], nm = function (v) { var h = L.filter(function (y) { return String(y.value) === v; })[0]; return h ? x.name(h) : esc(v); }, one = V.length === 1, w = V.map(function (v) { return nm(v).replace(/<[^>]*>/g, ""); }).join(", ");
    return '<div class="inp ta-dd' + (V.length ? "" : " ph") + '" data-ed="1"' + (x.ro ? "" : ' tabindex="0" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-label="' + esc(String(x.label || "")) + (w ? ": " + w : "") + '"') + ">" + (!V.length ? '<span class="ta-ddn">' + esc(x.ph || "") + "</span>" : one ? art(c._dd, V[0], x.art) + '<span class="ta-ddn">' + nm(V[0]) + "</span>" : '<span class="ta-ddm">' + V.map(function (v) { return "<span>" + art(c._dd, v, x.art) + "<span>" + nm(v) + "</span></span>"; }).join("") + "</span>") + CHEV + "</div>";
  }
  /* the open list, in the place of the field. o: {list [{value, name as HTML, plain}], val, multi, need can't be cleared, label, art, say, done(v), cancel()}. Answers {el, end} */
  function open(c, o) {
    var d = document.createElement("div"), id = "dd" + Math.random().toString(36).slice(2, 8), say = o.say || function (s) { return s; }, sel = o.val === "" || o.val === undefined || o.val === null ? [] : o.multi ? String(o.val).split(",") : [String(o.val)], over = false, at = 0, L = [], word = "", tm = 0, find = o.list.length > 12, q, lb;
    d.className = "ta-choices ta-ddb"; d.style.padding = "0";
    d.innerHTML = (find ? '<input type="text" class="ta-ddq" autocomplete="off" autocapitalize="off" spellcheck="false" role="combobox" aria-expanded="true" aria-controls="' + id + '" placeholder="' + esc(say("Type to find one")) + '" aria-label="' + esc(say("Type to find one")) + '">' : "") + '<div class="ta-ddl" id="' + id + '" role="listbox" tabindex="' + (find ? -1 : 0) + '" aria-label="' + esc(o.label || say("Choices")) + '"' + (o.multi ? ' aria-multiselectable="true"' : "") + "></div>" + (o.multi ? '<div class="ta-ddz"><button type="button" class="ta-dddone">' + esc(say("Done")) + "</button></div>" : "");
    lb = d.querySelector(".ta-ddl"); q = d.querySelector(".ta-ddq");
    function low(s) { s = String(s || "").toLowerCase(); return s.normalize ? s.normalize("NFD").replace(/[\u0300-\u036f]/g, "") : s; }
    function rows() {
      var w = q ? low(q.value.trim()) : ""; L = o.list.map(function (x, i) { return { x: x, i: i }; }).filter(function (r) { return !w || w.split(/\s+/).every(function (p) { return low(r.x.plain).indexOf(p) >= 0; }); }); if (!o.multi && !o.need && sel.length && !w) L = L.concat([{ clear: 1 }]);
      if (at >= L.length) at = Math.max(0, L.length - 1);
      lb.innerHTML = L.map(function (r, n) { var on = !r.clear && sel.indexOf(String(r.x.value)) >= 0; return '<div class="ta-ddo' + (on ? " on" : "") + (n === at ? " at" : "") + (r.clear ? " ta-ddx" : "") + '" role="option" id="' + id + "-" + n + '" data-n="' + n + '" aria-selected="' + on + '">' + (r.clear ? '<span class="ta-ddn">' + esc(say("Clear")) + "</span>" : art(c._dd, String(r.x.value), o.art) + '<span class="ta-ddn">' + r.x.name + "</span>" + TICK) + "</div>"; }).join("") || '<div class="ta-ddh">' + esc(say("Nothing fits")) + "</div>"; mark();
    }
    function mark() { var k; [].forEach.call(lb.querySelectorAll(".ta-ddo"), function (e, n) { e.classList.toggle("at", n === at); if (n === at) k = e; }); (q || lb).setAttribute("aria-activedescendant", k ? k.id : ""); if (k && lb.clientHeight) { if (k.offsetTop - lb.offsetTop < lb.scrollTop) lb.scrollTop = k.offsetTop - lb.offsetTop; else if (k.offsetTop - lb.offsetTop + k.offsetHeight > lb.scrollTop + lb.clientHeight) lb.scrollTop = k.offsetTop - lb.offsetTop + k.offsetHeight - lb.clientHeight; } }
    function end(v, key) { if (over) return; over = true; clearTimeout(tm); if (v === undefined) o.cancel(key); else o.done(v, key); }
    /* several picks are kept in the order of the list; a value that isn't on it any more stays */
    function text() { var K = o.list.map(function (x) { return String(x.value); }); return K.filter(function (v) { return sel.indexOf(v) >= 0; }).concat(sel.filter(function (v) { return K.indexOf(v) < 0; })).join(","); }
    function take(n, key) { var r = L[n], v, i; if (!r) return; if (r.clear) return end("", key); v = String(r.x.value); if (!o.multi) return end(v, key); i = sel.indexOf(v); if (i >= 0) sel.splice(i, 1); else sel.push(v); at = n; var top = lb.scrollTop; rows(); lb.scrollTop = top; }
    d.addEventListener("click", function (e) { e.stopPropagation(); if (e.target.closest(".ta-dddone")) return end(text(), true); var r = e.target.closest(".ta-ddo"); if (r) take(+r.dataset.n, e.detail === 0); });
    d.addEventListener("keydown", function (e) {
      var k = e.key, n = L.length; if (e.target.closest(".ta-dddone") && (k === "Enter" || k === " ")) { e.stopPropagation(); return; }
      if (k === "ArrowDown") at = Math.min(n - 1, at + 1); else if (k === "ArrowUp") at = Math.max(0, at - 1); else if (k === "Home" && !q) at = 0; else if (k === "End" && !q) at = n - 1; else if (k === "PageDown") at = Math.min(n - 1, at + 6); else if (k === "PageUp") at = Math.max(0, at - 6);
      else if (k === "Enter" || k === " " && !q) { e.preventDefault(); e.stopPropagation(); if (o.multi && k === "Enter" && !q) return end(text(), true); return take(at, true); }
      else if (k === "Escape") { e.preventDefault(); e.stopPropagation(); return end(undefined, true); }
      else if (!q && k && k.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) { clearTimeout(tm); word += low(k); tm = setTimeout(function () { word = ""; }, 700); for (var j = 0; j < n; j++) { var t = (at + (word.length > 1 ? 0 : 1) + j) % n; if (L[t].x && low(L[t].x.plain).indexOf(word) === 0) { at = t; break; } } }
      else return; e.preventDefault(); e.stopPropagation(); mark();
    });
    /* the keyboard leaves it: several picks are kept, one pick changes nothing */
    d.addEventListener("focusout", function (e) { if (over || !e.relatedTarget || d.contains(e.relatedTarget)) return; if (o.multi) end(text()); else end(undefined); });
    if (q) q.addEventListener("input", function () { at = 0; rows(); });
    ["input", "change"].forEach(function (t) { d.addEventListener(t, function (e) { e.stopPropagation(); }); });
    o.list.some(function (x, i) { if (sel.indexOf(String(x.value)) >= 0) { at = i; return true; } return false; }); rows();
    return { el: d, end: function () { if (o.multi) end(text()); else end(undefined); }, focus: function () { var f = q || lb; try { f.focus({ preventScroll: true }); } catch (e) { } mark(); } };
  }
  /* in a finished app. K: what rt_app.js lends */
  function attach(I, K) {
    Object.keys(ES).forEach(function (k) { if (!K.words.es[k]) K.words.es[k] = ES[k]; if (!K.words.fr[k]) K.words.fr[k] = FR[k]; }); var A = I.A.cfg.dd || {}, X = function (k) { return Object.prototype.hasOwnProperty.call(A, k) ? A[k] : ""; }, say = function (s) { return K.tr(I, s); };
    var find = function (cell) { return I.el.querySelector('.cell[data-ci="' + cell[0] + '"]' + (cell[1] ? '[data-row="' + String(cell[1]).replace(/"/g, "") + '"]' : ":not([data-row])") + " .ta-dd"); };
    I.dd = {
      has: has,
      body: function (c, v, G, it) { return draw(c, v, { art: X, ph: say("Select..."), label: K.plain(c.text || "", I.lang), ro: I.ro || c.readonly === "Y", name: function (x) { return K.text(x, G, it); } }); },
      open: function (c, row, cell, box, opts, v) {
        var at = [cell.getAttribute("data-ci"), cell.getAttribute("data-row")], G = K.ctx(I, row), it = K.interp(I, G), shut = function () { if (I.edit && I.edit.el === P.el) I.edit = null; }, back = function (key) { if (!key) return; var f = find(at); if (f) try { f.focus({ preventScroll: true }); } catch (e) { } };
        var P = open(c, { list: opts.map(function (x) { return { value: x.value, name: K.text(x, G, it), plain: K.plain(x.text === undefined || x.text === "" ? x.value : x.text, I.lang) }; }), val: v, multi: !!(c.settings && c.settings.multi), need: c.required === "Y", label: K.plain(c.text || "", I.lang), art: X, say: say,
          done: function (nv, key) { shut(); if (!I.rec) return; K.setV(I, c, row, nv); back(key); }, cancel: function (key) { shut(); K.paint(I); back(key); } });
        I.edit = { el: P.el, end: P.end }; box.innerHTML = ""; box.removeAttribute("data-ed"); box.removeAttribute("role"); box.removeAttribute("tabindex"); box.className = "ta-ddh0"; box.removeAttribute("style"); box.appendChild(P.el); P.focus();
      }
    };
    /* reached with the Tab key, it opens with Enter, Space or the down arrow */
    I.el.addEventListener("keydown", function (e) { var t = e.target; if (!t || !t.classList || !t.classList.contains("ta-dd") || !/^(Enter| |ArrowDown)$/.test(e.key)) return; e.preventDefault(); t.click(); });
  }
  return { has: has, draw: draw, open: open, art: art, plain: plain, attach: attach, css: CSS };
})();
if (typeof window !== "undefined") window.TABDROP = TABDROP;
