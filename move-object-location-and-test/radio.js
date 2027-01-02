/* ---------- Radio: internet stations while people work ----------
   One file for three places: the builder's top bar, a web app (radio.js) and a dashboard. TABRADIO.make(o) gives one player.
   Stations come from the free public Radio Browser directory. Anyone can add a station there, so every name and link is
   cleaned before it is shown or played, and station pictures are never loaded. Nothing plays until someone presses Play.
   Music goes quiet by itself while the page records, listens, talks or plays a clip, and comes back after if it was playing.
   o: key (where this browser keeps favorites and volume), seed (starter stations), lang() , btn (opens the panel), mini (an
   empty element for the small player), sheet (the panel comes up from the bottom), busy() (the page's own reasons to be
   quiet), walled() (this page may not call other sites) and wall (what to say then), css (the page's colors as --rd-...).
   A station is listed only after it has played here for a moment without sound: gen/radiocheck/README.md. */
var TABRADIO = (function () {
  "use strict";
  var W = window, D = document;
  function esc(s) { return String(s === undefined || s === null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  /* ---------- words ---------- */
  var ES = { "Radio": "Radio", "Close. The music keeps playing.": "Cerrar. La musica sigue.", "Play": "Reproducir", "Pause": "Pausa", "Stop": "Detener", "Volume": "Volumen", "Search": "Buscar", "Station name": "Nombre de la emisora", "Search stations": "Buscar emisoras", "Country": "Pais", "Any country": "Todos los paises", "Stations": "Emisoras", "Favorites": "Favoritas", "Add to favorites": "Agregar a favoritas", "Remove from favorites": "Quitar de favoritas", "Nothing playing": "Nada en reproduccion", "Pick a station below.": "Elija una emisora.", "Stopped": "Detenida", "Paused": "En pausa", "Now playing": "En vivo", "Connecting...": "Conectando...", "Reconnecting...": "Reconectando...", "Finding stations...": "Buscando emisoras...",
    "Quiet for a moment. The music comes back after.": "En silencio por un momento. La musica vuelve despues.", "You're offline. Radio needs the internet.": "Sin conexion. La radio necesita internet.", "You're offline. The music comes back with the signal.": "Sin conexion. La musica vuelve con la senal.", "The station directory didn't answer. Try again in a moment.": "El directorio de emisoras no respondio. Intente de nuevo en un momento.", "This page isn't allowed to reach radio stations.": "Esta pagina no puede conectarse a emisoras.", "None of these stations answered. Try another genre or search.": "Ninguna de estas emisoras respondio. Pruebe otro genero o busqueda.", "didn't answer. Trying": "no respondio. Probando", "Press Play to start.": "Presione Reproducir para empezar.", "No stations found. Try another word or genre.": "No hay emisoras. Pruebe otra palabra o genero.", "No favorite stations yet. Press the star beside a station to keep it here.": "Aun no hay favoritas. Presione la estrella junto a una emisora.",
    "Stations come from the free Radio Browser directory. Only your search words are sent there. Each station is tried for a moment without sound before it is listed.": "Las emisoras vienen del directorio gratuito Radio Browser. Solo se env\u00edan all\u00ed sus palabras de b\u00fasqueda. Cada emisora se prueba un momento sin sonido antes de mostrarla.",
    "Checking stations without sound: {n} checked, {k} play.": "Probando emisoras sin sonido: {n} probadas, {k} funcionan.",
    "{k} of the {n} stations checked play here. The others aren't listed.": "{k} de las {n} emisoras probadas funcionan aqu\u00ed. Las dem\u00e1s no se muestran.",
    "All {n} stations checked play here.": "Las {n} emisoras probadas funcionan aqu\u00ed.",
    "1 station was checked, and it plays here.": "Se prob\u00f3 1 emisora y funciona aqu\u00ed.",
    "None of the {n} stations checked play here. Try another genre or country.": "Ninguna de las {n} emisoras probadas funciona aqu\u00ed. Pruebe otro g\u00e9nero o pa\u00eds.",
    "Check more": "Probar m\u00e1s",
    "Check again": "Probar de nuevo",
    "This browser starts a station only after a press, so these aren't checked yet.": "Este navegador inicia una emisora solo cuando usted la pulsa, por eso estas a\u00fan no se han probado.",
    "Doesn't play right now": "No funciona en este momento",
    "Checking your stations: {n} of {m}": "Probando sus emisoras: {n} de {m}",
    "1 station doesn't play right now.": "1 emisora no funciona en este momento.",
    "{n} stations don't play right now.": "{n} emisoras no funcionan en este momento." };
  var FR = { "Radio": "Radio", "Close. The music keeps playing.": "Fermer. La musique continue.", "Play": "Lecture", "Pause": "Pause", "Stop": "Arreter", "Volume": "Volume", "Search": "Chercher", "Station name": "Nom de la station", "Search stations": "Chercher des stations", "Country": "Pays", "Any country": "Tous les pays", "Stations": "Stations", "Favorites": "Favoris", "Add to favorites": "Ajouter aux favoris", "Remove from favorites": "Retirer des favoris", "Nothing playing": "Rien en lecture", "Pick a station below.": "Choisissez une station.", "Stopped": "Arretee", "Paused": "En pause", "Now playing": "En direct", "Connecting...": "Connexion...", "Reconnecting...": "Reconnexion...", "Finding stations...": "Recherche de stations...",
    "Quiet for a moment. The music comes back after.": "Silence un moment. La musique revient ensuite.", "You're offline. Radio needs the internet.": "Hors ligne. La radio a besoin d'internet.", "You're offline. The music comes back with the signal.": "Hors ligne. La musique revient avec le reseau.", "The station directory didn't answer. Try again in a moment.": "L'annuaire des stations n'a pas repondu. Reessayez dans un moment.", "This page isn't allowed to reach radio stations.": "Cette page ne peut pas joindre les stations.", "None of these stations answered. Try another genre or search.": "Aucune de ces stations n'a repondu. Essayez un autre genre ou une recherche.", "didn't answer. Trying": "n'a pas repondu. Essai de", "Press Play to start.": "Appuyez sur Lecture pour demarrer.", "No stations found. Try another word or genre.": "Aucune station. Essayez un autre mot ou genre.", "No favorite stations yet. Press the star beside a station to keep it here.": "Pas encore de favoris. Appuyez sur l'etoile d'une station.",
    "Stations come from the free Radio Browser directory. Only your search words are sent there. Each station is tried for a moment without sound before it is listed.": "Les stations viennent de l'annuaire gratuit Radio Browser. Seuls vos mots de recherche y sont envoy\u00e9s. Chaque station est essay\u00e9e un instant sans son avant d'\u00eatre affich\u00e9e.",
    "Checking stations without sound: {n} checked, {k} play.": "Essai des stations sans son\u00a0: {n} essay\u00e9es, {k} fonctionnent.",
    "{k} of the {n} stations checked play here. The others aren't listed.": "{k} des {n} stations essay\u00e9es fonctionnent ici. Les autres ne sont pas affich\u00e9es.",
    "All {n} stations checked play here.": "Les {n} stations essay\u00e9es fonctionnent ici.",
    "1 station was checked, and it plays here.": "1 station a \u00e9t\u00e9 essay\u00e9e, et elle fonctionne ici.",
    "None of the {n} stations checked play here. Try another genre or country.": "Aucune des {n} stations essay\u00e9es ne fonctionne ici. Essayez un autre genre ou pays.",
    "Check more": "Essayer d'autres",
    "Check again": "Essayer \u00e0 nouveau",
    "This browser starts a station only after a press, so these aren't checked yet.": "Ce navigateur ne lance une station qu'apr\u00e8s un appui, donc celles-ci n'ont pas encore \u00e9t\u00e9 essay\u00e9es.",
    "Doesn't play right now": "Ne fonctionne pas en ce moment",
    "Checking your stations: {n} of {m}": "Essai de vos stations\u00a0: {n} sur {m}",
    "1 station doesn't play right now.": "1 station ne fonctionne pas en ce moment.",
    "{n} stations don't play right now.": "{n} stations ne fonctionnent pas en ce moment." };
  var GENRES = ["Jazz", "Classic rock", "Hip hop", "R&B", "Soul", "Country", "Gospel", "Blues", "Classical", "Pop", "House", "Talk", "News", "Sports"];
  var LANDS = [["", "Any country"], ["US", "United States"], ["CA", "Canada"], ["GB", "United Kingdom"], ["JM", "Jamaica"], ["MX", "Mexico"], ["FR", "France"], ["DE", "Germany"], ["BR", "Brazil"], ["NG", "Nigeria"]];

  /* ---------- stations: only clean ones get in ---------- */
  function text(s, n) {
    s = String(s === undefined || s === null ? "" : s).replace(/&amp;/gi, "&").replace(/&quot;/gi, '"').replace(/&(#0*39|apos);/gi, "'").replace(/<[^>]*>/g, " ");
    /* control characters, invisible ones, and marks that turn the reading direction around */
    s = s.replace(/[\u0000-\u001f\u007f-\u009f\u00ad\u061c\u180e\u200b-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff9-\uffff]/g, " ").replace(/(https?:\/\/|www\.)\S+/gi, " ").replace(/\s+/g, " ").replace(/^[\s\-_.*|~=#+]+|[\s\-_*|~=#]+$/g, "");
    var L = Array.from ? Array.from(s) : s.split(""); return L.length > n ? L.slice(0, n - 1).join("").trim() + "\u2026" : s;
  }
  function link(u) {
    if (!u || String(u).length > 600) return ""; var x; try { x = new URL(String(u).trim()); } catch (e) { return ""; }
    if (x.protocol !== "https:" || x.username || x.password || !/^([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z][a-z0-9-]*$/i.test(x.hostname) || /\.(local|localhost|internal|intranet|lan|home|corp|test|invalid|example)$/i.test(x.hostname)) return "";
    if (/\.(m3u8?|pls|asx|xspf|mpd|html?|php\d?)$/i.test(x.pathname)) return ""; x.hash = ""; return x.href;
  }
  var RUDE = /\b(porn\w*|xxx|nsfw|hentai|erotic\w*)\b/i;
  function tidy(x) {
    if (!x || typeof x !== "object") return null; var id = String(x.id || ""), u = link(x.url), nm = text(x.name, 60), tg = String(x.tags || "").split(",").map(function (t) { return text(t, 24); }).filter(Boolean).slice(0, 3).join(", "), c = String(x.codec || "").toUpperCase(), k = Math.round(+x.kbps) || 0;
    if (!/^[0-9a-f-]{8,40}$/i.test(id) || !u || RUDE.test(nm + " " + x.tags)) return null;
    return { id: id, name: nm || "Unnamed station", url: u, tags: tg, cc: /^[A-Z]{2}$/.test(x.cc || "") ? x.cc : "", kbps: k > 0 && k < 2000 ? k : 0, codec: /^[A-Z0-9+]{2,8}$/.test(c) ? c : "" };
  }
  function tidyAll(L) { var seen = {}; return (Array.isArray(L) ? L : []).map(tidy).filter(function (x) { if (!x || seen[x.id]) return false; seen[x.id] = 1; return true; }).slice(0, 200); }
  function fromDir(j) {
    var names = {}, L = (Array.isArray(j) ? j : []).filter(function (x) { return x && x.lastcheckok !== 0 && !x.hls && (!x.codec || /MP3|AAC|OGG|OPUS|MPEG/i.test(x.codec)); }).map(function (x) { return tidy({ id: x.stationuuid, name: x.name, url: link(x.url_resolved) || x.url, tags: x.tags, cc: x.countrycode, kbps: x.bitrate, codec: x.codec }); });
    L = L.filter(function (x) { if (!x) return false; var k = x.name.toLowerCase() + "|" + x.kbps; if (names[k]) return false; names[k] = 1; return true; });
    /* lighter MP3 and AAC streams first: they need less data */
    var rank = function (x) { return (/MP3|AAC/.test(x.codec) ? 0 : 2) + (x.kbps && x.kbps <= 128 ? 0 : 1); };
    return L.map(function (x, i) { return [x, i]; }).sort(function (a, b) { return rank(a[0]) - rank(b[0]) || a[1] - b[1]; }).map(function (a) { return a[0]; });
  }

  /* ---------- the directory ---------- */
  var HOSTS = null, NOGO = { net: false, media: false };
  try { D.addEventListener("securitypolicyviolation", function (e) { var d = e.effectiveDirective || e.violatedDirective || ""; if (/^connect-src|^default-src/.test(d) && /radio-browser\.info/.test(e.blockedURI || "")) NOGO.net = true; if (/^media-src/.test(d)) NOGO.media = true; }); } catch (e) { }
  function get(url, ms) { var c = typeof AbortController === "function" ? new AbortController() : null, t = setTimeout(function () { if (c) c.abort(); }, ms); return W.fetch(url, { signal: c ? c.signal : undefined, credentials: "omit", referrerPolicy: "no-referrer" }).then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); }).then(function (j) { clearTimeout(t); return j; }, function (e) { clearTimeout(t); throw e; }); }
  function hosts() {
    if (HOSTS) return Promise.resolve(HOSTS);
    return get("https://all.api.radio-browser.info/json/servers", 5000).then(function (j) { return j.map(function (x) { return String(x && x.name || "").toLowerCase(); }).filter(function (n, i, L) { return /^[a-z0-9-]+\.api\.radio-browser\.info$/.test(n) && L.indexOf(n) === i; }); }, function () { return []; }).then(function (L) {
      if (!L.length) L = ["de1.api.radio-browser.info", "de2.api.radio-browser.info", "fi1.api.radio-browser.info"]; for (var i = L.length - 1; i > 0; i--) { var k = Math.floor(Math.random() * (i + 1)), x = L[i]; L[i] = L[k]; L[k] = x; } return HOSTS = L;
    });
  }
  function find(q) {
    var P = new URLSearchParams({ hidebroken: "true", is_https: "true", order: "clickcount", reverse: "true", limit: "100", bitrateMax: "192" });
    if (q.name) P.set("name", String(q.name).slice(0, 80)); if (q.tag) P.set("tag", q.tag.toLowerCase()); if (q.cc) P.set("countrycode", q.cc);
    return hosts().then(function (L) { var i = 0; return (function next(er) { if (i >= L.length || NOGO.net) return Promise.reject(er || new Error("no answer")); return get("https://" + L[i++] + "/json/stations/search?" + P.toString(), 8000).catch(next); })(); }).then(fromDir);
  }

  /* ---------- does a station play here? ----------
     Microsoft Edge 159 on Windows needs about 45 seconds of a live MP3 station before it starts it, while the same sound plays at
     once when the page hands it over itself (measured Jan 1, 2027: 0 of 17 MP3 stations started the usual way within 20 seconds,
     AAC ones did in 2 to 4). So there are two ways:
     "d" direct, the address goes to the player; "f" fed, the page fetches the stream and feeds it. A station needs one of them. */
  function kind(x) { return /MP3|MPEG/.test(x.codec) ? "audio/mpeg" : /^AAC/.test(x.codec) ? "audio/aac" : ""; }
  function canFeed(x) { var t = kind(x); try { return !!(t && W.MediaSource && W.fetch && W.AbortController && W.MediaSource.isTypeSupported(t)); } catch (e) { return false; } }
  /* the fed way: a live stream into a player. bad() is called once when it ends or can't start; the answer is a function that stops it */
  function feed(el, x, bad) {
    var c = new W.AbortController(), m = new W.MediaSource(), u = W.URL.createObjectURL(m), off = false, sb = null;
    function end() { if (off) return; off = true; try { c.abort(); } catch (e) { } try { W.URL.revokeObjectURL(u); } catch (e) { } }
    function die() { if (!off) { end(); bad(); } }
    function done() { return new Promise(function (k) { if (!sb.updating) return k(); sb.addEventListener("updateend", function f() { sb.removeEventListener("updateend", f); k(); }); }); }
    /* keeps what was heard for half a minute, so hours of music don't pile up */
    function trim(keep) { var b = sb.buffered; if (!b.length || el.currentTime - b.start(0) < keep * 2) return Promise.resolve(); sb.remove(b.start(0), el.currentTime - keep); return done(); }
    function add(v) { return trim(30).then(function () { if (off) return; try { sb.appendBuffer(v); } catch (e) { if (!e || e.name !== "QuotaExceededError") throw e; return trim(5).then(function () { if (off) return; sb.appendBuffer(v); return done(); }); } return done(); }); }
    /* a server that sends faster than it plays waits a little */
    function room() { var b = sb.buffered; if (off || !b.length || b.end(b.length - 1) - el.currentTime < 90) return Promise.resolve(); return new Promise(function (k) { setTimeout(k, 3000); }).then(room); }
    m.addEventListener("sourceopen", function () {
      if (off || sb) return; try { sb = m.addSourceBuffer(kind(x)); if (sb.mode !== "sequence") sb.mode = "sequence"; } catch (e) { return die(); }
      W.fetch(x.url, { signal: c.signal, credentials: "omit", cache: "no-store" }).then(function (r) {
        if (!r.ok || !r.body || /text\/|html|mpegurl|scpls/i.test(r.headers.get("content-type") || "")) throw new Error("no stream"); var rd = r.body.getReader();
        return (function next() { return rd.read().then(function (p) { if (off) return; if (p.done) throw new Error("ended"); return add(p.value).then(room).then(function () { if (!off) return next(); }); }); })();
      }).catch(die);
    });
    el.src = u; return end;
  }
  /* one silent test in a hidden, muted player. cb(way) "d" or "f" when it plays, cb("") when it doesn't, cb(null) when this
     browser won't say before someone presses. The answer stops it. A muted video player, because browsers don't start a muted audio one */
  var TEST = { late: 2500, direct: 7000, fed: 6000, mute: 2500 };
  function probe(x, ways, cb) {
    var P = {}, over = false, left = ways.length, asked = 0, tm = [];
    function wait(f, ms) { tm.push(setTimeout(f, ms)); }
    function stop() { if (over) return; over = true; tm.forEach(clearTimeout); Object.keys(P).forEach(drop); }
    function drop(w) { var p = P[w]; if (!p || p.off) return; p.off = true; if (p.end) p.end(); try { p.el.pause(); p.el.removeAttribute("src"); p.el.load(); } catch (e) { } }
    function won(w) { if (over) return; var hung = !!(w === "f" && P.d && !P.d.head && !P.d.err); stop(); cb(w, hung); }
    function lost(w, mum) { if (over || P[w].off) return; drop(w); if (mum) asked++; left--; if (!left) { stop(); cb(asked ? null : ""); } else second(); }
    function second() { var w = ways[1]; if (w && !P[w] && !over) run(w); }
    function run(w) {
      var el = D.createElement("video"), p = P[w] = { el: el, off: false, head: false, no: false }; el.muted = true; el.defaultMuted = true; el.playsInline = true; el.setAttribute("playsinline", ""); el.preload = "auto";
      var on = function (n, f) { el.addEventListener(n, function () { if (!p.off && !over) f(); }); };
      on("loadedmetadata", function () { p.head = true; }); on("timeupdate", function () { if (el.currentTime > 0) won(w); }); on("canplay", function () { p.head = true; if (p.no) won(w); else p.can = true; }); on("error", function () { p.err = true; lost(w); });
      if (w === "f") p.end = feed(el, x, function () { lost(w); }); else el.src = x.url;
      wait(function () { lost(w, p.no && !p.head); }, w === "f" ? TEST.fed : TEST.direct);
      var r; try { r = el.play(); } catch (e) { return lost(w); }
      if (r && r.catch) r.catch(function (e) { if (p.off || over || !e || e.name === "AbortError") return; if (e.name !== "NotAllowedError") return lost(w); p.no = true; if (p.can) won(w); else wait(function () { if (!p.head) lost(w, true); }, TEST.mute); });
    }
    run(ways[0]); if (ways[1]) wait(function () { if (!P[ways[0]].head) second(); }, TEST.late);
    return stop;
  }
  /* how many at once and how many in all: fewer on a phone, fewest where data is saved or comes over the mobile network */
  function plan() { var n = W.navigator && (W.navigator.connection || {}) || {}, thin = n.saveData || n.type === "cellular" || /2g|3g/.test(n.effectiveType || ""), phone = false; try { phone = W.matchMedia("(pointer:coarse)").matches; } catch (e) { } return thin ? { at: 2, all: 10, want: 6 } : phone ? { at: 3, all: 18, want: 10 } : { at: 4, all: 36, want: 20 }; }

  var IC = { spk: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>', play: '<path d="M7 4.5v15l12-7.5z" fill="currentColor" stroke="none"/>', pause: '<path d="M8 5v14M16 5v14" stroke-width="3.6"/>', stop: '<rect x="6" y="6" width="12" height="12" rx="1.5" fill="currentColor" stroke="none"/>', vol: '<path d="M3 18h18V6z" fill="currentColor" stroke="none"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', star: '<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z"/>', radio: '<rect x="3" y="9" width="18" height="11" rx="2"/><path d="M7 9l10-5.5"/><circle cx="8.5" cy="14.5" r="2.3"/><path d="M14 13h4M14 16.5h4"/>' };
  function ic(n, s) { return '<svg viewBox="0 0 24 24" width="' + (s || 16) + '" height="' + (s || 16) + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + IC[n] + "</svg>"; }
  var EQ = '<span class="rd-eq" aria-hidden="true"><i></i><i></i><i></i></span>';
  var CSS = [
    ".rd-panel{position:fixed;z-index:90;width:min(400px,calc(100vw - 24px));display:flex;flex-direction:column;gap:9px;padding:12px;border:1px solid var(--rd-line);border-radius:12px;background:var(--rd-bg);color:var(--rd-ink);box-shadow:0 14px 40px rgba(0,0,0,.32);font-size:14px;line-height:1.35;text-align:left}",
    ".rd-panel *,.rd-mini *,.rd-pick *{box-sizing:border-box}.rd-panel[hidden],.rd-mini[hidden],.rd [hidden]{display:none!important}",
    ".rd-sheet{left:50%;transform:translateX(-50%);bottom:0;width:min(560px,100vw);max-height:78vh;border-radius:16px 16px 0 0;padding-bottom:max(12px,env(safe-area-inset-bottom))}",
    ".rd-hd{display:flex;align-items:center;gap:8px}.rd-hd b{flex:1;font-size:16px}",
    ".rd button,.rd input,.rd select{font:inherit;color:inherit;margin:0}",
    ".rd-b{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:36px;min-width:36px;padding:6px 12px;border:1px solid var(--rd-line);border-radius:8px;background:transparent;color:var(--rd-ink);font-weight:600;cursor:pointer}.rd-b:hover{background:var(--rd-2)}.rd-b:disabled{opacity:.45;cursor:default}.rd-b.go{background:var(--rd-acc);border-color:var(--rd-acc);color:var(--rd-on,#fff)}.rd-b.i{padding:0;width:38px;height:38px;flex:0 0 auto}.rd-b.q{border-color:transparent}",
    ".rd :focus-visible{outline:2px solid var(--rd-acc);outline-offset:2px}",
    ".rd-now{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:9px 10px;border-radius:10px;background:var(--rd-2);border:1px solid transparent}.rd[data-st=playing] .rd-now{border-color:var(--rd-acc)}.rd[data-st=connecting] .rd-now{border:1px dashed var(--rd-acc)}",
    ".rd-t{flex:1 1 130px;min-width:0}.rd-t b,.rd-t small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.rd-t small{font-size:12.5px;color:var(--rd-sub);font-weight:400}.rd-now .rd-t small{white-space:normal}",
    ".rd-v{display:inline-flex;align-items:center;gap:6px;color:var(--rd-sub)}.rd-v input{width:92px;accent-color:var(--rd-acc);cursor:pointer}",
    ".rd-s{display:flex;gap:6px}.rd-s input,.rd-s select{min-width:0;min-height:38px;border:1px solid var(--rd-line);border-radius:8px;background:var(--rd-bg);padding:6px 9px}.rd-s input{flex:1 1 120px}.rd-s select{flex:0 1 122px}.rd-s option{color:#16202B;background:#fff}",
    ".rd-g{display:flex;flex-wrap:wrap;gap:6px}.rd-g button{border:1px solid var(--rd-line);border-radius:15px;background:transparent;padding:4px 11px;min-height:30px;font-size:13px;cursor:pointer}.rd-g button:hover{background:var(--rd-2)}.rd-g button[aria-pressed=true]{border-color:var(--rd-acc);box-shadow:inset 0 0 0 1px var(--rd-acc);font-weight:600}",
    ".rd-tabs{display:flex;gap:4px;border-bottom:1px solid var(--rd-line)}.rd-tabs button{border:0;border-bottom:3px solid transparent;background:transparent;padding:7px 10px;font-weight:600;color:var(--rd-sub);cursor:pointer;margin-bottom:-1px}.rd-tabs button[aria-selected=true]{border-color:var(--rd-acc);color:var(--rd-ink)}",
    ".rd-l{list-style:none;margin:0;padding:0;overflow:auto;flex:1 1 auto;min-height:90px;overscroll-behavior:contain}.rd-l li{display:flex;align-items:center;gap:9px;padding:6px 2px;border-bottom:1px solid var(--rd-line)}.rd-l li:last-child{border-bottom:0}.rd-l .rd-t{flex:1 1 0}.rd-l li.on .rd-t b{font-weight:800}",
    ".rd-l .rd-a{flex:0 0 34px;height:34px;border-radius:8px;background:var(--rd-2);display:flex;align-items:center;justify-content:center;font-weight:700;color:var(--rd-sub)}",
    ".rd-l [data-r=fav][aria-pressed=true] svg{fill:currentColor}.rd-n{margin:0;font-size:12.5px;color:var(--rd-sub);line-height:1.4}.rd-l .rd-n{border:0;display:block;padding:12px 4px;font-size:13.5px}",
    ".rd-eq{display:inline-flex;align-items:flex-end;gap:2px;width:15px;height:14px;flex:0 0 15px}.rd-eq i{display:block;width:3.5px;height:35%;border-radius:1px;background:currentColor}[data-st=playing] .rd-eq i{animation:rdEq 1s ease-in-out infinite}[data-st=playing] .rd-eq i:nth-child(2){animation-delay:.2s}[data-st=playing] .rd-eq i:nth-child(3){animation-delay:.45s}@keyframes rdEq{0%,100%{height:25%}50%{height:100%}}",
    ".rd-w{width:14px;height:14px;border:2px solid currentColor;border-right-color:transparent;border-radius:50%;animation:rdW .8s linear infinite;flex:0 0 14px;display:inline-block}@keyframes rdW{to{transform:rotate(360deg)}}@media (prefers-reduced-motion:reduce){.rd-w,.rd-eq i{animation:none!important}.rd-eq i:nth-child(2){height:80%}}",
    ".rd-mini{display:inline-flex;align-items:center;gap:2px;color:inherit;min-width:0}.rd-mini button{display:inline-flex;align-items:center;justify-content:center;border:0;background:transparent;color:inherit;cursor:pointer;border-radius:6px;min-width:30px;height:30px;padding:0 5px}.rd-mini button:hover{background:rgba(127,127,127,.25)}.rd-mini :focus-visible{outline:2px solid currentColor;outline-offset:-2px}",
    ".rd-mini .rd-o{gap:7px;flex:0 1 auto;min-width:0;overflow:hidden;font-weight:600;font-size:13px}.rd-mini .rd-o span:last-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}.rd-mini .rd-v{color:inherit;position:relative;flex:0 0 auto}.rd-mini .rd-v input{width:66px}.rd-mini [data-r=vol]{display:none}",
    /* with little room the volume slider drops down from its button */
    ".rd-mini.sm [data-r=vol]{display:inline-flex}.rd-mini.sm .rd-v input{display:none}.rd-mini.sm .rd-v.open input{display:block;position:absolute;top:calc(100% + 8px);right:0;width:150px;height:40px;padding:0 10px;z-index:8001;border-radius:9px;background:var(--rd-bg);box-shadow:0 0 0 1px var(--rd-line),0 8px 24px rgba(0,0,0,.3)}.rd-mini.sm.up .rd-v.open input{top:auto;bottom:calc(100% + 8px)}",
    ".rd-c{display:flex;align-items:center;gap:8px;flex-wrap:wrap;min-height:30px;font-size:12.5px;line-height:1.4;color:var(--rd-sub)}.rd-c[hidden]{display:none}.rd-c span:not(.rd-w){flex:1 1 150px}.rd-c .rd-b{min-height:32px;padding:3px 10px;font-size:12.5px}.rd-l li.off .rd-a,.rd-l li.off .rd-t b{opacity:.6}.rd-l li.off .rd-t small{color:var(--rd-ink);font-weight:600}",
    ".rd-novol .rd-v{display:none!important}@media print{.rd{display:none!important}}"
  ].join("\n");

  /* ---------- one player ---------- */
  var BRO = (String(W.navigator && W.navigator.userAgent || "").match(/(Edg\w*|OPR|Firefox|Chrome|Version)\/\d+/g) || []).join(" ");
  function make(o) {
    var lang = function () { var l = ""; try { l = String(o.lang ? o.lang() : "en").slice(0, 2); } catch (e) { } return l; };
    var T = function (s) { var d = lang() === "es" ? ES : lang() === "fr" ? FR : null; return d && d[s] || s; };
    var P = { fav: [], seen: [], vol: 0.6, last: null, cc: "", ok: {}, mp: null };
    try { var p0 = JSON.parse(localStorage.getItem(o.key) || "{}") || {}; P.fav = tidyAll(p0.fav); P.seen = Array.isArray(p0.seen) ? p0.seen.filter(function (x) { return typeof x === "string"; }).slice(-400) : []; if (p0.vol >= 0 && p0.vol <= 1) P.vol = +p0.vol; P.last = tidy(p0.last); if (LANDS.some(function (x) { return x[0] === p0.cc; })) P.cc = p0.cc; Object.keys(p0.ok && typeof p0.ok === "object" ? p0.ok : {}).slice(0, 600).forEach(function (k) { var v = p0.ok[k]; if (/^[0-9a-f-]{8,40}$/i.test(k) && Array.isArray(v) && v[0] > 0 && (v[1] === 0 || v[1] === 1 || v[1] === 2)) P.ok[k] = [+v[0], v[1]]; }); if (p0.mp && p0.mp.v === BRO) P.mp = { v: BRO, t: +p0.mp.t || 0, hung: +p0.mp.hung || 0, ok: +p0.mp.ok || 0 }; } catch (e) { }
    /* starter stations join the favorites once. One that a person takes out stays out, and one added in a later version still comes in */
    var add = tidyAll(o.seed).filter(function (x) { return P.seen.indexOf(x.id) < 0 && !P.fav.some(function (f) { return f.id === x.id; }); });
    if (o.seed && o.seed.length) { P.seen = P.seen.concat(tidyAll(o.seed).map(function (x) { return x.id; }).filter(function (i) { return P.seen.indexOf(i) < 0; })); P.fav = P.fav.concat(add); }
    function save() { try { localStorage.setItem(o.key, JSON.stringify(P)); } catch (e) { } }

    /* ---------- how the tests went: one that plays is trusted for 12 hours, one that doesn't is tried again after 3 ---------- */
    var held = {}, proved = false;
    function mins() { return Math.floor(Date.now() / 60000); }
    /* "d" or "f": plays, and which way. "": doesn't. undefined: not known */
    function verdict(x) { var v = P.ok[x.id], g = v ? mins() - v[0] : -1; return !v || g < 0 || g > (v[1] ? 720 : 180) ? undefined : ["", "d", "f"][v[1]]; }
    function note(x, way) {
      if (way) { proved = true; P.ok[x.id] = [mins(), way === "d" ? 1 : 2]; delete held[x.id]; Object.keys(held).forEach(function (k) { P.ok[k] = [held[k], 0]; }); held = {}; }
      else if (proved) P.ok[x.id] = [mins(), 0]; else { held[x.id] = mins(); return; } /* nothing has played yet: it may be the network, so it isn't held against the station */
      var K = Object.keys(P.ok); if (K.length > 500) K.sort(function (a, b) { return P.ok[a][0] - P.ok[b][0]; }).slice(0, K.length - 400).forEach(function (k) { delete P.ok[k]; }); save();
    }
    /* this browser and live MP3: after two stations that hung the usual way and played when fed, and none that played the usual way, MP3 is fed at once. Asked again after a week or with a new browser version */
    function learn(x, way, hung) { if (kind(x) !== "audio/mpeg" || way !== "d" && !(way === "f" && hung)) return; if (!P.mp || P.mp.v !== BRO || mins() - P.mp.t > 10080) P.mp = { v: BRO, t: mins(), hung: 0, ok: 0 }; if (way === "d") P.mp.ok++; else P.mp.hung++; save(); }
    function hangs() { return !!(P.mp && P.mp.v === BRO && P.mp.hung >= 2 && !P.mp.ok && mins() - P.mp.t <= 10080); }
    function ways(x) { if (!canFeed(x)) return ["d"]; if (kind(x) === "audio/mpeg" && hangs() || verdict(x) === "f") return ["f"]; return ["d", "f"]; }
    /* stations one after the other, a few at a time. each(x, way) for every answer, fin(why) at the end: "" all done, "mum" this browser wants a press first. skip: also ask the ones already known */
    function check(L, lim, each, fin, anew) {
      var i = 0, on = [], n = 0, k = 0, mum = 0, over = false, pl = plan();
      function end(why) { if (over) return; var R = stop(); if (!why && mum && mum === n) why = "mum"; fin(why, R); }
      function stop() { over = true; D.removeEventListener("visibilitychange", look2); var R = on.map(function (t) { return t.x; }); on.forEach(function (t) { t.stop(); }); on = []; return R.concat(L.slice(i)); }
      function got(x, way) { n++; if (way) k++; each(x, way); }
      function one(x) {
        var t = { x: x, stop: function () { } }; on.push(t);
        t.stop = probe(x, ways(x), function (way, hung) { if (over) return; on = on.filter(function (q) { return q !== t; }); if (way === null) { mum++; if (mum >= 3 && !k) return end("mum"); } else { note(x, way); learn(x, way, hung); } got(x, way); next(); });
      }
      function next() {
        if (over || D.hidden) return;
        while (on.length < pl.at && i < L.length && n + on.length < lim.all && k < lim.want) { var x = L[i], v = anew ? undefined : verdict(x); if (v === undefined && !online()) return end("off"); i++; if (v !== undefined) got(x, v); else one(x); if (over) return; }
        if (!on.length && (i >= L.length || n >= lim.all || k >= lim.want)) end(""); else if (k >= lim.want) end("");
      }
      /* a page nobody looks at plays nothing, which would count against a good station: those wait and are asked again */
      function look2() { if (over) return; if (!D.hidden) return next(); var B = on; on = []; B.forEach(function (t) { t.stop(); }); L.splice.apply(L, [i, 0].concat(B.map(function (t) { return t.x; }))); }
      D.addEventListener("visibilitychange", look2); setTimeout(next, 0);
      return { stop: stop };
    }

    var A = null, st = "idle", msg = "", now = P.last || P.fav[0] || null, line = [], skips = 0, stalls = 0, tm = 0, back = false, views = [], want = 0, volOk = true, tick = 0, calm = 0, fed = null, WL = [], wk = 0, hungD = false;
    function online() { return !(W.navigator && W.navigator.onLine === false); }
    function walled() { try { return !!(o.walled && o.walled()); } catch (e) { return false; } }
    function wallSay() { return o.wall ? T(o.wall) : T("This page isn't allowed to reach radio stations."); }
    function set(s, m) { st = s; msg = m || ""; watchOn(); views.forEach(function (v) { v(); }); }
    function say() { return msg || { idle: now ? T("Stopped") : T("Pick a station below."), connecting: T("Connecting..."), playing: T("Now playing"), paused: T("Paused"), quiet: T("Quiet for a moment. The music comes back after."), offline: T("You're offline. The music comes back with the signal.") }[st] || ""; }
    function el() {
      if (A) return A; A = new W.Audio(); A.preload = "none"; A.volume = P.vol;
      try { A.volume = 0.5; volOk = A.volume === 0.5; A.volume = P.vol; } catch (e) { volOk = false; } /* an iPhone sets the volume with its own buttons only */
      A.addEventListener("playing", function () { if (st !== "connecting") return; clearTimeout(tm); skips = 0; if (now) { note(now, WL[wk] || "d"); learn(now, WL[wk] || "d", hungD); } clearTimeout(el.ok); el.ok = setTimeout(function () { stalls = 0; }, 30000); set("playing"); });
      A.addEventListener("waiting", function () { if (st === "playing") hang(); });
      A.addEventListener("ended", function () { if (st === "playing") again(); });
      A.addEventListener("error", function () { if (st === "connecting") other(); else if (st === "playing") again(); });
      /* stopped from outside: headphones pulled out, a phone call, the keyboard's pause key */
      A.addEventListener("pause", function () { if (st === "playing" && A.paused) { hush(); set("paused"); } });
      return A;
    }
    function hush() { clearTimeout(tm); clearTimeout(el.ok); if (fed) { fed(); fed = null; } if (!A) return; try { A.pause(); if (A.getAttribute("src")) { A.removeAttribute("src"); A.load(); } } catch (e) { } }
    function hang() { set("connecting", T("Reconnecting...")); clearTimeout(tm); tm = setTimeout(function () { if (st === "connecting") again(); }, 9000); }
    function again() { if (!online()) return off(); if (stalls++ < 1) start(T("Reconnecting...")); else fail(); }
    function off() { hush(); back = true; set("offline"); }
    /* this way didn't start: the other one, then the next station */
    function other() { if (WL[wk] === "d" && A && A.readyState < 1) hungD = true; if (wk + 1 < WL.length && online()) start(msg, wk + 1); else fail(); }
    function start(m, w) {
      if (!now) return; if (walled()) { hush(); set("error", wallSay()); return; }
      if (!online()) return off();
      hush(); var a = el(), n = ++want; a.volume = P.vol; back = false; if (!w) { WL = ways(now); hungD = false; } wk = w || 0; if (WL[wk] === "f") fed = feed(a, now, function () { if (n !== want) return; if (st === "connecting") other(); else if (st === "playing") again(); }); else a.src = now.url; set("connecting", m);
      tm = setTimeout(function () { if (n === want && st === "connecting") other(); }, o.wait || 6000);
      var pr; try { pr = a.play(); } catch (e) { other(); return; }
      if (pr && pr.catch) pr.catch(function (e) { if (n !== want || st !== "connecting") return; if (e && e.name === "NotAllowedError") { hush(); set("paused", T("Press Play to start.")); } else if (!e || e.name !== "AbortError") other(); });
    }
    /* a station that doesn't start: the next one in the same list */
    function fail() {
      want++; hush(); if (!online()) return off();
      if (NOGO.media) { set("error", wallSay()); return; }
      if (now) note(now, ""); var i = now ? line.map(function (s) { return s.id; }).indexOf(now.id) : -1, x = i >= 0 ? line.slice(i + 1).filter(function (s) { return verdict(s) !== ""; })[0] : null;
      if (x && skips < 8) { skips++; stalls = 0; var was = now.name; now = x; P.last = x; save(); start(was + " " + T("didn't answer. Trying") + " " + x.name + "..."); return; }
      skips = 0; set("error", T("None of these stations answered. Try another genre or search."));
    }
    function play(x, L) {
      if (x) { x = tidy(x); if (!x) return; if (now && now.id === x.id && (st === "playing" || st === "connecting")) return; now = x; line = L || [x]; } /* not a copy: stations that are still being found join it */
      if (!now) return; if (!line.some(function (s) { return s.id === now.id; })) line = P.fav.some(function (s) { return s.id === now.id; }) ? P.fav.slice() : [now];
      P.last = now; save(); skips = stalls = 0; watchFirst(); if (st === "quiet") skipQuiet = true; look(); if (blocked()) { back = true; set("quiet"); return; } start();
    }
    function pause() { want++; back = false; hush(); set("paused"); }
    function stop() { want++; back = false; hush(); set("idle"); }
    function vol(v) { P.vol = Math.max(0, Math.min(1, +v || 0)); if (A) A.volume = P.vol; save(); views.forEach(function (f) { f("vol"); }); }

    /* ---------- quiet when needed ----------
       PB holds questions: "is this still going on?". While one answers yes the music rests. */
    var PB = [], skipQuiet = false, watching = false;
    function busyNow() { var y = false; PB = PB.filter(function (f) { var v = false; try { v = !!f(); } catch (e) { } y = y || v; return v; }); try { var s = W.speechSynthesis; if (s && s.speaking && !s.paused) y = true; } catch (e) { } try { if (o.busy && o.busy()) y = true; } catch (e) { } return y; }
    function blocked() { return !skipQuiet && busyNow(); }
    function look() {
      var b = busyNow(); if (!b) skipQuiet = false; /* someone who pressed Play while it was quiet gets their music */
      if (b && !skipQuiet) { calm = 0; if (st === "playing" || st === "connecting") { want++; hush(); back = true; set("quiet"); } return; }
      if (st === "quiet") { calm = calm || Date.now(); if (Date.now() - calm < 500) return; calm = 0; if (back) start(T("Reconnecting...")); else set("paused"); }
    }
    function watchOn() { var on = st === "playing" || st === "connecting" || st === "quiet"; if (on && !tick) tick = setInterval(look, 150); if (!on && tick) { clearInterval(tick); tick = 0; } }
    function quietWhile(f) { PB.push(f); look(); }
    /* put in place the first time someone plays something, never before */
    function watchFirst() {
      if (watching) return; watching = true;
      try { var md = W.navigator.mediaDevices, gum = md && md.getUserMedia; if (gum) md.getUserMedia = function () { return gum.apply(md, arguments).then(function (s) { try { var tr = s.getAudioTracks(); if (tr.length) quietWhile(function () { return tr.some(function (t) { return t.readyState === "live"; }); }); } catch (e) { } return s; }); }; } catch (e) { }
      ["SpeechRecognition", "webkitSpeechRecognition"].forEach(function (n) { try { var R = W[n] && W[n].prototype, go = R && R.start; if (!go || go.rd) return; R.start = function () { var on = true, end = function () { on = false; }; this.addEventListener("end", end); quietWhile(function () { return on; }); try { return go.apply(this, arguments); } catch (e) { on = false; throw e; } }; R.start.rd = 1; } catch (e) { } });
      try { var ss = W.speechSynthesis, sp = ss && ss.speak; if (sp) ss.speak = function () { if (st === "playing" || st === "connecting") { var t0 = Date.now(); quietWhile(function () { return Date.now() - t0 < 400; }); } return sp.apply(ss, arguments); }; } catch (e) { }
      /* a clip or a video on the page */
      D.addEventListener("play", function (e) { var m = e.target; if (!m || m === A || m.muted || m.srcObject) return; quietWhile(function () { return m.isConnected && !m.paused && !m.ended && !m.muted; }); }, true);
      /* the phone's own recorder or video camera, opened from a file box */
      function box(b) { if (!b || b.type !== "file" || !/audio|video/i.test(b.accept || "")) return; var on = true, end = function () { on = false; }, t0 = Date.now(); b.addEventListener("change", end); b.addEventListener("cancel", end); W.addEventListener("focus", function f() { W.removeEventListener("focus", f); setTimeout(end, 1200); }); quietWhile(function () { return on && Date.now() - t0 < 600000; }); }
      try { var ip = W.HTMLInputElement.prototype, ck = ip.click; ip.click = function () { box(this); return ck.apply(this, arguments); }; } catch (e) { }
      D.addEventListener("click", function (e) { if (e.isTrusted) box(e.target); }, true);
    }
    try { W.addEventListener("offline", function () { if (st === "connecting") off(); views.forEach(function (v) { v("net"); }); }); W.addEventListener("online", function () { if (st === "offline" && back) start(T("Reconnecting...")); views.forEach(function (v) { v("net"); }); }); } catch (e) { }

    /* ---------- colors: text on the main color, and a main color that can be seen on this background ---------- */
    function rgb(c) { var m = /rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/.exec(c || ""); return m ? [+m[1], +m[2], +m[3]] : null; }
    function lum(a) { var f = a.map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * f[0] + 0.7152 * f[1] + 0.0722 * f[2]; }
    function ratio(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
    function tone(host) {
      host.style.removeProperty("--rd-acc"); var p = D.createElement("i"); p.style.cssText = "position:absolute;visibility:hidden;color:var(--rd-acc);background-color:var(--rd-bg);border:1px solid;border-color:var(--rd-ink)"; host.appendChild(p); var c = {}; try { var g = W.getComputedStyle(p); c = { a: rgb(g.color), b: rgb(g.backgroundColor), i: rgb(g.borderTopColor) }; } catch (e) { } p.remove();
      if (!c.a || !c.b) return; if (c.i && ratio(c.a, c.b) < 3) { c.a = c.i; host.style.setProperty("--rd-acc", "rgb(" + c.i.join(",") + ")"); } host.style.setProperty("--rd-on", ratio(c.a, [255, 255, 255]) >= ratio(c.a, [17, 17, 17]) ? "#fff" : "#111");
    }

    /* ---------- drawing ---------- */
    function css() { if (!D.getElementById("rdCss")) { var s = D.createElement("style"); s.id = "rdCss"; s.textContent = CSS + "\n" + (o.css || ""); D.head.appendChild(s); } }
    function live(x) { return !!(now && x.id === now.id && st !== "idle" && st !== "error"); }
    function ppHtml() { return st === "connecting" ? '<span class="rd-w"></span>' : ic(st === "playing" ? "pause" : "play"); }
    function ppSay() { return st === "playing" || st === "connecting" ? T("Pause") : T("Play"); }
    function press() { if (st === "playing" || st === "connecting") pause(); else play(); }
    function vHtml() { return '<label class="rd-v" title="' + esc(T("Volume")) + '">' + ic("vol", 14) + '<input type="range" data-r="v" min="0" max="1" step="0.05" value="' + P.vol + '" aria-label="' + esc(T("Volume")) + '"></label>'; }
    function put(e, h) { if (e && e.innerHTML !== h) e.innerHTML = h; }
    /* the box that says what is playing */
    function nowBox(host) {
      host.innerHTML = '<div class="rd-now"><span class="rd-e"></span><div class="rd-t"><b></b><small role="status" aria-live="polite"></small></div><button type="button" class="rd-b go i" data-r="pp"></button><button type="button" class="rd-b i" data-r="stop"></button>' + vHtml() + "</div>";
      var q = function (s) { return host.querySelector(s); };
      function sync(k) { var v = q("[data-r=v]"); if (+v.value !== P.vol) v.value = P.vol; if (k === "vol") return; var root = host.closest(".rd"); if (root) { root.setAttribute("data-st", st); root.classList.toggle("rd-novol", !volOk); } put(q(".rd-e"), st === "playing" ? EQ : ""); q("b").textContent = now ? now.name : T("Nothing playing"); var s = say(), sm = q("small"); if (sm.textContent !== s) sm.textContent = s;
        var b = q("[data-r=pp]"); put(b, ppHtml()); b.disabled = !now; b.title = ppSay(); b.setAttribute("aria-label", ppSay()); var x = q("[data-r=stop]"); put(x, ic("stop")); x.disabled = st === "idle" || st === "error"; x.title = T("Stop"); x.setAttribute("aria-label", T("Stop")); }
      host.addEventListener("click", function (e) { var b = e.target.closest("[data-r]"); if (!b) return; if (b.dataset.r === "pp") press(); if (b.dataset.r === "stop") stop(); });
      host.addEventListener("input", function (e) { if (e.target.dataset.r === "v") vol(e.target.value); });
      views.push(sync); sync(); return function () { views = views.filter(function (v) { return v !== sync; }); };
    }
    /* search, genres and the two lists. star says what the star button does: favorites here, starter stations in the builder's window */
    function browse(host, star) {
      star = star || { list: function () { return P.fav; }, name: T("Favorites"), add: T("Add to favorites"), rem: T("Remove from favorites"), none: T("No favorite stations yet. Press the star beside a station to keep it here."), flip: function (x) { var i = P.fav.map(function (f) { return f.id; }).indexOf(x.id); if (i >= 0) P.fav.splice(i, 1); else P.fav.push(x); save(); } };
      var tab = star.list().length ? "fav" : "find", found = [], genre = "", word = "", note = "", run = 0, first = true, showing = [], CK = null, cand = [], seen = 0, good = 0, mum = false, FK = null, fn = 0, fm = 0, asked = {}, dead = {}, every = [];
      host.innerHTML = '<div class="rd-s"><input type="search" maxlength="80" placeholder="' + esc(T("Station name")) + '" aria-label="' + esc(T("Search stations")) + '"><select aria-label="' + esc(T("Country")) + '">' + LANDS.map(function (c) { return '<option value="' + c[0] + '"' + (c[0] === P.cc ? " selected" : "") + ">" + esc(c[0] ? c[1] : T(c[1])) + "</option>"; }).join("") + '</select><button type="button" class="rd-b" data-r="go">' + esc(T("Search")) + '</button></div><div class="rd-g">' + GENRES.map(function (g) { return '<button type="button" data-g="' + esc(g) + '" aria-pressed="false">' + esc(g) + "</button>"; }).join("") + '</div><div class="rd-tabs" role="tablist"><button type="button" role="tab" data-t="fav"></button><button type="button" role="tab" data-t="find">' + esc(T("Stations")) + '</button></div><div class="rd-c" hidden></div><ul class="rd-l"></ul>';
      var q = function (s) { return host.querySelector(s); }, U = q(".rd-l"), C = q(".rd-c"); function fill(s, v) { return T(s).replace(/\{(\w)\}/g, function (a, k) { return v[k]; }); }
      /* the line above the list: how far the check is, and what can be done next */
      function tell(t, busy, B) { C.hidden = !t; if (!t) { C.innerHTML = ""; return; } C.setAttribute("aria-live", busy ? "off" : "polite"); var h = (busy ? '<i class="rd-w" aria-hidden="true"></i>' : "") + "<span>" + esc(t) + "</span>" + (B || []).map(function (b) { return '<button type="button" class="rd-b" data-r="' + b[0] + '">' + esc(b[1]) + "</button>"; }).join(""); put(C, h); }
      function line2() {
        if (tab === "fav") { var L = star.list(), bad = L.filter(isBad).length; if (FK) return tell(fill("Checking your stations: {n} of {m}", { n: fn, m: fm }), true); return tell(!bad ? "" : bad === 1 ? T("1 station doesn't play right now.") : fill("{n} stations don't play right now.", { n: bad }), false, [["again", T("Check again")]].concat(star.clean ? [["clean", star.clean]] : [])); }
        if (CK) return tell(fill("Checking stations without sound: {n} checked, {k} play.", { n: seen, k: good }), true); if (!cand.length && !seen) return tell(""); if (mum) return tell(T("This browser starts a station only after a press, so these aren't checked yet."));
        var B = (cand.length ? [["more", T("Check more")]] : []).concat(P.cc && !good ? [["any", T("Any country")]] : [], good || !cand.length ? [["again", T("Check again")]] : []);
        tell(!good ? fill("None of the {n} stations checked play here. Try another genre or country.", { n: seen }) : good === seen ? seen === 1 ? T("1 station was checked, and it plays here.") : fill("All {n} stations checked play here.", { n: seen }) : fill("{k} of the {n} stations checked play here. The others aren't listed.", { k: good, n: seen }), false, B);
      }
      function isBad(x) { var v = verdict(x); return v === "" || v === undefined && !!dead[x.id]; }
      function halt() { if (CK) { cand = CK.stop(); CK = null; } if (FK) { FK.stop(); FK = null; } }
      /* the search: each station joins the list when it has played */
      function scan(anew) {
        if (CK || !cand.length || tab !== "find") return; var n = run, lim = plan(), L = cand; cand = [];
        CK = check(L, lim, function (x, way) { if (n !== run) return; seen++; if (way) { good++; grow(x); } line2(); }, function (why, rest) { if (n !== run) return; CK = null; cand = rest;
          if (why === "mum" && !good) { mum = true; cand = []; L.forEach(grow); } if (NOGO.media) { note = esc(wallSay()); tell(""); cand = []; seen = 0; return list(); } if (why === "off") note = esc(T("You're offline. Radio needs the internet.")); else note = ""; if (!found.length) list(); line2(); }, anew);
        line2();
      }
      /* favorites and starter stations: a mark on the ones that don't play now. They stay */
      function favs(anew) {
        if (FK || tab !== "fav" || walled() || !online()) return; var n = run, L = star.list().filter(function (x) { return anew || verdict(x) === undefined && !asked[x.id]; }); if (!L.length) return line2(); fn = 0; fm = L.length; L.forEach(function (x) { asked[x.id] = 1; });
        FK = check(L, { all: L.length, want: L.length + 1 }, function (x, way) { fn++; if (way === "") dead[x.id] = 1; else delete dead[x.id]; mark(); line2(); }, function () { FK = null; if (n === run) { mark(); line2(); } }, anew); line2();
      }
      function mark() {
        [].forEach.call(host.querySelectorAll("[data-t]"), function (b) { b.setAttribute("aria-selected", b.dataset.t === tab ? "true" : "false"); if (b.dataset.t === "fav") b.textContent = star.name + " (" + star.list().length + ")"; }); [].forEach.call(host.querySelectorAll("[data-g]"), function (b) { b.setAttribute("aria-pressed", tab === "find" && b.dataset.g === genre ? "true" : "false"); });
        [].forEach.call(U.children, function (li) { var x = showing[+li.dataset.i]; if (!x) return; var on = live(x), f = star.list().some(function (s) { return s.id === x.id; }), a = li.querySelector("[data-r=fav]"), b = li.querySelector("[data-r=one]"), go = on && (st === "playing" || st === "connecting"); var no = tab === "fav" && !on && isBad(x), sm = li.querySelector(".rd-t small"), say2 = no ? T("Doesn't play right now") : sub(x); if (sm.textContent !== say2) sm.textContent = say2; li.className = on ? "on" : no ? "off" : "";
          put(b, on ? ppHtml() : ic("play")); var t = (go ? T("Pause") : T("Play")); b.title = t; b.setAttribute("aria-label", t + ": " + x.name); a.setAttribute("aria-pressed", f ? "true" : "false"); a.title = f ? star.rem : star.add; a.setAttribute("aria-label", a.title + ": " + x.name); });
      }
      function sub(x) { return [x.tags, x.cc, x.kbps ? x.kbps + " kbps" : ""].filter(Boolean).join(" \u00b7 "); }
      function row(x, i) { return '<li data-i="' + i + '"><span class="rd-a" aria-hidden="true">' + esc((Array.from ? Array.from(x.name) : x.name.split(""))[0].toUpperCase()) + '</span><div class="rd-t"><b>' + esc(x.name) + "</b><small>" + esc(sub(x)) + '</small></div><button type="button" class="rd-b i q" data-r="fav">' + ic("star", 18) + '</button><button type="button" class="rd-b i" data-r="one"></button></li>'; }
      function grow(x) { found.push(x); if (tab !== "find") return; if (found.length === 1) U.innerHTML = ""; U.insertAdjacentHTML("beforeend", row(x, found.length - 1)); mark(); }
      function list() {
        showing = tab === "fav" ? star.list().slice() : found;
        U.innerHTML = showing.length ? showing.map(row).join("") : '<li class="rd-n">' + (tab === "fav" ? esc(star.none) : note || esc(T("No stations found. Try another word or genre."))) + "</li>"; U.scrollTop = 0; mark(); line2();
      }
      function go() {
        halt(); tab = "find"; first = false; found = []; cand = []; seen = good = 0; mum = false; var n = ++run; note = '<span class="rd-w"></span> ' + esc(T("Finding stations...")); list(); var bad = function (m) { note = esc(m); list(); };
        if (walled()) return bad(wallSay()); if (!online()) return bad(T("You're offline. Radio needs the internet."));
        find({ name: word, tag: genre, cc: P.cc }).then(function (L) { if (n !== run) return; note = ""; if (!L.length) return list(); if (hangs()) L = L.filter(function (x) { return kind(x) !== "audio/mpeg"; }).slice(0, 12).concat(L).filter(function (x, i, Q) { return Q.indexOf(x) === i; }); note = '<span class="rd-w"></span> ' + esc(T("Finding stations...")); every = L; cand = L.slice(); scan(); }, function () { setTimeout(function () { if (n !== run) return; bad(NOGO.net ? wallSay() : online() ? T("The station directory didn't answer. Try again in a moment.") : T("You're offline. Radio needs the internet.")); }, 60); });
      }
      host.addEventListener("click", function (e) {
        var b = e.target.closest("button"); if (!b || !host.contains(b)) return; var li = b.closest("li"), x = li && showing[+li.dataset.i];
        if (b.dataset.r === "go") { word = q("input").value.trim(); genre = ""; go(); }
        else if (b.dataset.g) { q("input").value = word = ""; genre = b.dataset.g; go(); }
        else if (b.dataset.t) { halt(); tab = b.dataset.t; if (tab === "find" && first) { genre = "Jazz"; go(); } else { list(); if (tab === "fav") favs(); else if (good < plan().want && !mum && seen < plan().all) scan(); } }
        else if (b.dataset.r === "more") scan();
        else if (b.dataset.r === "again") { if (tab === "fav") favs(true); else { cand = every.slice(); found = []; seen = good = 0; note = '<span class="rd-w"></span> ' + esc(T("Finding stations...")); list(); scan(true); } }
        else if (b.dataset.r === "any") { q("select").value = P.cc = ""; save(); go(); }
        else if (b.dataset.r === "clean") { star.list().filter(isBad).forEach(star.flip); list(); }
        else if (x && b.dataset.r === "one") { if (live(x) && (st === "playing" || st === "connecting")) pause(); else play(x, showing); }
        else if (x && b.dataset.r === "fav") { star.flip(x); mark(); }
      });
      host.addEventListener("keydown", function (e) { if (e.key === "Enter" && e.target === q("input")) { e.preventDefault(); word = q("input").value.trim(); genre = ""; go(); } });
      q("select").addEventListener("change", function () { P.cc = this.value; save(); if (tab === "find" || word) go(); });
      function sync(k) { if (k !== "vol") mark(); }
      views.push(sync); if (tab === "fav" || walled()) { if (walled()) go(); else { list(); favs(); } } else { genre = "Jazz"; go(); }
      return { off: function () { halt(); run++; views = views.filter(function (v) { return v !== sync; }); }, list: list };
    }

    /* ---------- the panel ---------- */
    var PN = null, from = null, ends = [];
    function away(e) { if (PN && !PN.contains(e.target) && !(o.btn && o.btn.contains(e.target)) && !(o.mini && o.mini.contains(e.target))) shut(); }
    function keys(e) { if (e.key === "Escape" && PN) { e.stopPropagation(); e.preventDefault(); shut(true); } }
    function place() { if (!PN || o.sheet) return; var b = [o.btn, o.mini].map(function (x) { return x && x.getBoundingClientRect ? x.getBoundingClientRect() : null; }).filter(function (r) { return r && r.width; })[0], vw = W.innerWidth || 1024, vh = W.innerHeight || 700, w = Math.min(400, vw - 24), t = b && b.height ? b.bottom + 8 : 60, l = b && b.width ? Math.min(Math.max(12, b.right - w), vw - w - 12) : vw - w - 12; PN.style.top = Math.round(t) + "px"; PN.style.left = Math.round(l) + "px"; PN.style.maxHeight = Math.max(260, Math.min(640, vh - t - 12)) + "px"; }
    function open() {
      if (PN) return; css(); from = D.activeElement; PN = D.createElement("section"); PN.className = "rd rd-panel" + (o.sheet ? " rd-sheet" : ""); PN.id = "rdPanel"; PN.setAttribute("role", "dialog"); PN.setAttribute("aria-label", T("Radio"));
      PN.innerHTML = '<div class="rd-hd">' + ic("radio", 20) + "<b>" + esc(T("Radio")) + '</b><button type="button" class="rd-b i q" data-r="shut" title="' + esc(T("Close. The music keeps playing.")) + '" aria-label="' + esc(T("Close. The music keeps playing.")) + '">' + ic("x") + '</button></div><div class="rd-1"></div><div class="rd-2" style="display:contents"></div><p class="rd-n">' + esc(T("Stations come from the free Radio Browser directory. Only your search words are sent there. Each station is tried for a moment without sound before it is listed.")) + "</p>";
      D.body.appendChild(PN); tone(PN); place(); var br = browse(PN.querySelector(".rd-2")); ends = [nowBox(PN.querySelector(".rd-1")), br.off]; PN.querySelector("[data-r=shut]").onclick = function () { shut(true); };
      D.addEventListener("pointerdown", away, true); D.addEventListener("keydown", keys, true); W.addEventListener("resize", place); if (o.btn) o.btn.setAttribute("aria-expanded", "true"); var f = PN.querySelector(o.sheet ? "[data-r=shut]" : "input[type=search]"); if (f) f.focus(); btnSync();
    }
    function shut(focus) { if (!PN) return; ends.forEach(function (f) { f(); }); ends = []; PN.remove(); PN = null; D.removeEventListener("pointerdown", away, true); D.removeEventListener("keydown", keys, true); W.removeEventListener("resize", place); if (o.btn) o.btn.setAttribute("aria-expanded", "false"); if (focus) { var t = from && from.isConnected && from !== D.body ? from : o.btn; if (t && t.focus) t.focus(); } btnSync(); }

    /* ---------- the button and the small player ---------- */
    function btnSync() { var b = o.btn; if (!b) return; b.classList.toggle("rd-live", st === "playing" || st === "connecting"); b.title = st === "playing" && now ? T("Radio") + ": " + now.name : o.tip || T("Radio"); }
    function miniSync(k) {
      var m = o.mini; if (!m) return; var on = !!now && st !== "idle"; if (k === "vol") { var r = m.querySelector("[data-r=v]"); if (r && +r.value !== P.vol) r.value = P.vol; return; }
      if (!on) { if (!m.hidden) { m.hidden = true; if (o.onmini) o.onmini(false); } return; }
      if (!m.firstChild) {
        css(); m.classList.add("rd", "rd-mini"); m.setAttribute("role", "group"); m.innerHTML = '<button type="button" class="rd-o" data-r="open"><span class="rd-e" style="display:inline-flex"></span><span></span></button><button type="button" data-r="pp"></button><span class="rd-v"><button type="button" data-r="vol" aria-expanded="false">' + ic(o.sheet ? "spk" : "vol", o.sheet ? 20 : 14) + '</button><input type="range" data-r="v" min="0" max="1" step="0.05" value="' + P.vol + '"></span>' + (o.close ? '<button type="button" data-r="stop">' + ic("x") + "</button>" : "");
        m.addEventListener("click", function (e) { var b = e.target.closest("[data-r]"), v = m.querySelector(".rd-v"); if (!b) return; var r = b.dataset.r; if (r === "pp") press(); else if (r === "stop") { shut(); stop(); } else if (r === "open") { if (PN) shut(true); else open(); } else if (r === "vol") { v.classList.toggle("open"); b.setAttribute("aria-expanded", v.classList.contains("open") ? "true" : "false"); if (v.classList.contains("open")) v.querySelector("input").focus(); } });
        m.addEventListener("input", function (e) { if (e.target.dataset.r === "v") vol(e.target.value); });
        D.addEventListener("pointerdown", function (e) { var v = m.querySelector(".rd-v"); if (v.classList.contains("open") && !v.contains(e.target)) { v.classList.remove("open"); v.querySelector("button").setAttribute("aria-expanded", "false"); } }, true);
        m.addEventListener("keydown", function (e) { var v = m.querySelector(".rd-v"); if (e.key === "Escape" && v.classList.contains("open")) { e.stopPropagation(); v.classList.remove("open"); v.querySelector("button").focus(); } });
      }
      m.setAttribute("data-st", st); m.classList.toggle("rd-novol", !volOk); m.setAttribute("aria-label", T("Radio")); var n = m.querySelector(".rd-o"), nm = now.name; put(m.querySelector(".rd-e"), EQ); n.lastChild.textContent = nm; n.title = nm + ". " + say(); n.setAttribute("aria-label", T("Radio") + ": " + nm + ". " + say());
      var b = m.querySelector("[data-r=pp]"); put(b, ppHtml()); b.title = ppSay(); b.setAttribute("aria-label", ppSay()); m.querySelector("[data-r=v]").setAttribute("aria-label", T("Volume")); var v = m.querySelector("[data-r=vol]"); v.title = T("Volume"); v.setAttribute("aria-label", T("Volume")); var x = m.querySelector("[data-r=stop]"); if (x) { x.title = T("Stop"); x.setAttribute("aria-label", T("Stop")); }
      if (m.hidden) { m.hidden = false; tone(m); if (o.onmini) o.onmini(true); }
    }
    views.push(function (k) { if (k !== "vol") btnSync(); miniSync(k); });
    css(); if (o.mini) o.mini.hidden = true; if (o.btn) { o.btn.setAttribute("aria-haspopup", "dialog"); o.btn.setAttribute("aria-expanded", "false"); btnSync(); }
    return { open: open, shut: shut, toggle: function () { if (PN) shut(true); else open(); }, play: play, pause: pause, stop: stop, vol: vol, quietWhile: quietWhile, browse: browse, nowBox: nowBox, tone: tone, retone: function () { if (PN) tone(PN); if (o.mini && !o.mini.hidden) tone(o.mini); }, icon: ic, words: function () { views.forEach(function (v) { v(); }); },
      state: function () { return { st: st, now: now, say: say(), vol: P.vol, fav: P.fav, back: back, open: !!PN, list: line }; }, audio: function () { return A; } };
  }
  return { make: make, tidy: tidy, tidyAll: tidyAll, fromDir: fromDir, probe: probe, feed: feed, canFeed: canFeed, limits: TEST, link: link, text: text, icon: ic };
})();

/* ---------- the radio in a web app: a button on the app's bar and a small player along the bottom while music is on ----------
   Goes out as part of radio.js, only when the app has a radio. It starts with the app and changes nothing in the app's engine. */
(function () {
  "use strict";
  var W = window, D = document, boot = TABRT.boot;
  function start(a, c) {
    var I = a.I, R = null, cf = I.A.cfg, hex = function (v, d) { return /^#[0-9a-f]{6}$/i.test(v || "") ? v : d; }, bg = hex(cf.color, "#0B3A63"), fg = hex(cf.textcolor, "#ffffff"), dk = !!c.dark;
    var strip = D.createElement("div"), idle = D.createElement("button"), mini = D.createElement("div"), btn = D.createElement("button"), last = "";
    strip.className = "rd rd-strip"; strip.hidden = true; idle.type = btn.type = "button"; idle.className = "rd-idle"; btn.className = "rd-bar"; btn.innerHTML = TABRADIO.icon("radio", 22); strip.appendChild(idle); strip.appendChild(mini); D.body.appendChild(strip);
    var css = ".rd{" + (dk ? "--rd-bg:#1C1F26;--rd-2:#2A2F38;--rd-ink:#E8EAED;--rd-sub:#A9B0BA;--rd-line:#424956" : "--rd-bg:#fff;--rd-2:#F1F4F7;--rd-ink:#1E2328;--rd-sub:#5B6470;--rd-line:#C9CED5") + ";--rd-acc:" + hex(cf.act && cf.act.m, bg) + "}.rd-panel{z-index:45;font-family:inherit" + (dk ? ";color-scheme:dark" : "") + "}" +
      ".rd-strip{position:fixed;left:0;right:0;bottom:0;z-index:40;max-width:960px;margin:0 auto;padding:4px 8px calc(4px + env(safe-area-inset-bottom,0px));background:" + bg + ";color:" + fg + ";box-shadow:0 -1px 5px rgba(0,0,0,.22)}.rd-strip .rd-mini{display:flex;width:100%;gap:4px}.rd-strip .rd-mini button{min-width:44px;height:44px}.rd-strip .rd-mini .rd-o{flex:1 1 0;justify-content:flex-start;font-size:15px;padding:0 8px;text-align:left}.rd-strip .rd-v input{width:90px}" +
      ".rd-idle{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:44px;border:0;background:transparent;color:inherit;font-weight:600;cursor:pointer}.rd-bar{display:inline-flex;align-items:center;justify-content:center;flex:none;width:44px;height:36px;margin:-6px 0;border:0;border-radius:8px;background:transparent;color:inherit;cursor:pointer}.rd-bar.rd-live{background:rgba(127,127,127,.35)}.rd-bar:focus-visible{outline:2px solid currentColor}" +
      "html.rd-on .tabapp{padding-bottom:calc(52px + env(safe-area-inset-bottom,0px))}html.rd-on .ta-toast{bottom:76px}@media (pointer:coarse){html.rd-type .rd-strip{display:none!important}}@media print{.rd-bar{display:none!important}}";
    /* a one-time link and a guest at an event get the record and nothing else */
    function solo() { return !!(I.inv || I.acc && I.acc.guest); }
    function place() {
      var no = solo(), b = I.el.querySelector(".ta-bar"), on = !mini.hidden;
      if (no) { btn.remove(); if (R.state().st !== "idle") R.stop(); strip.hidden = true; }
      else { if (b && btn.parentNode !== b) b.insertBefore(btn, b.querySelector(".ta-test") || b.querySelector(".ta-spin")); idle.hidden = !!b || on; strip.hidden = !on && !!b; }
      D.documentElement.classList.toggle("rd-on", !strip.hidden); mini.classList.toggle("sm", (W.innerWidth || 375) < 480); mini.classList.add("up");
      if (last !== I.lang) { last = I.lang; R.words(); var t = I.lang === "es" ? "M\u00fasica mientras trabaja" : I.lang === "fr" ? "Musique pendant le travail" : "Music while you work"; idle.innerHTML = TABRADIO.icon("radio", 18) + "<span>Radio</span>"; idle.title = t; btn.setAttribute("aria-label", "Radio"); }
    }
    R = TABRADIO.make({ key: "tabapp-" + I.ns + "-radio", seed: c.list, lang: function () { return I.lang; }, btn: btn, mini: mini, sheet: true, close: true, css: css, onmini: function () { if (R) place(); } });
    idle.onclick = btn.onclick = function () { R.toggle(); };
    if (typeof MutationObserver === "function") new MutationObserver(place).observe(I.el, { childList: true });
    W.addEventListener("resize", place); D.addEventListener("focusin", function (e) { if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) && e.target.type !== "range") D.documentElement.classList.add("rd-type"); }); D.addEventListener("focusout", function () { D.documentElement.classList.remove("rd-type"); });
    place(); a.radio = R; return R;
  }
  TABRT.boot = function (APP, el, opts) { var a = boot.apply(TABRT, arguments), c = APP && APP.cfg && APP.cfg.radio; if (c && !(opts && opts.test)) try { start(a, c); } catch (e) { if (W.console) W.console.warn("Radio", e); } return a; };
})();
