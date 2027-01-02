/* ---------- Timers in the web app (only in apps that have one) ----------
   Every time is kept as the moments it started and stopped, never counted up, so a locked phone, a closed app or no signal changes nothing.
   A field's timer sits beside its answer as <Field>_tm; what a person may want to read later (paused time, in range or not, changed by hand...)
   sits in plain answers of its own, named in cfg.timers.f[field].k. Two lists on the device: which timers run in which record, for the bar and
   the alarms, and how far the phone's clock is off.
   cfg.timers = {f: {field: {t: sw | wait | rep, ...}}, cd: [for countdown buttons], auto, place: bottom | pill (top without it), awake, away} */
var TABWATCH = (function (W) {
  "use strict";
  var ES = { "Start": "Iniciar", "Pause": "Pausar", "Resume": "Seguir", "Stop": "Detener", "Lap": "Vuelta", "Start over": "Empezar de nuevo", "Change the time": "Cambiar el tiempo", "Running": "En marcha", "Paused": "En pausa", "Target": "Objetivo", "or more": "o m\u00e1s", "or less": "o menos", "In range": "Dentro del rango", "Too short": "Muy corto", "Too long": "Muy largo", "Paused time": "Tiempo en pausa", "Changed by hand": "Cambiado a mano", "Why was it paused?": "\u00bfPor qu\u00e9 se paus\u00f3?", "Other": "Otro", "Hours": "Horas", "Minutes": "Minutos", "Seconds": "Segundos", "Save": "Guardar", "Cancel": "Cancelar", "Go back": "Volver", "Set the time": "Poner el tiempo", "Start the alarm": "Iniciar la alarma", "Done at": "Termina a las", "left": "restante", "The time was up at": "El tiempo termin\u00f3 a las", "Opened early": "Abierto antes de tiempo", "Open early": "Abrir antes", "Why open it before the time is up?": "\u00bfPor qu\u00e9 abrirlo antes de tiempo?", "Type a reason first.": "Escriba primero el motivo.", "This part opens at": "Esta parte se abre a las", "This part opens after": "Esta parte se abre despu\u00e9s de", "Start it first.": "In\u00edcielo primero.", "Start the checks": "Iniciar las revisiones", "Stop the checks": "Detener las revisiones", "Check": "Revisi\u00f3n", "of": "de", "Next check in": "Pr\u00f3xima revisi\u00f3n en", "Checks are over": "Revisiones terminadas", "On time": "A tiempo", "Late": "Tarde", "Missed": "Perdida", "Due": "Pendiente", "due now": "pendiente ahora", "Time's up": "Se acab\u00f3 el tiempo", "A check is due": "Toca una revisi\u00f3n", "Longer than the target": "M\u00e1s largo que el objetivo", "Snooze": "Posponer", "min": "min", "OK": "Aceptar", "Go to it": "Ir", "Turn the sound on": "Activar el sonido", "Tap to turn the alarm sound on": "Toque para activar el sonido de la alarma", "ago": "atr\u00e1s", "Starts by itself when this is filled in:": "Empieza solo cuando se llene:", "Type a time.": "Escriba un tiempo.", "At least": "Al menos", "At most": "Como m\u00e1ximo", "Laps": "Vueltas", "Still running": "Sigue en marcha", "Stop and go on": "Detener y seguir", "Keep it running": "Dejarlo en marcha", "Not over yet": "A\u00fan no termina", "Send anyway": "Enviar de todos modos", "Stop the checks and go on": "Detener las revisiones y seguir", "checks still to come": "revisiones por venir", "Time": "Tiempo", "Time, paused": "Tiempo, en pausa", "Show the timers": "Mostrar los tiempos", "Tap to make it smaller or larger. Drag it, or press the up and down arrows, to move it.": "Toque para hacerlo m\u00e1s peque\u00f1o o m\u00e1s grande. Arr\u00e1strelo, o use las flechas arriba y abajo, para moverlo.", "Alert me when the phone is locked": "Av\u00edseme con el tel\u00e9fono bloqueado", "Alerts when the phone is locked": "Avisos con el tel\u00e9fono bloqueado", "Start over? The time so far is erased.": "\u00bfEmpezar de nuevo? Se borra el tiempo actual.", "Your running timers are back.": "Sus tiempos en marcha est\u00e1n de vuelta.", "The phone's clock was changed while this ran. The time was corrected.": "El reloj del tel\u00e9fono cambi\u00f3 durante la medici\u00f3n. El tiempo se corrigi\u00f3.", "The phone's clock was changed while the app was closed. Check this time.": "El reloj del tel\u00e9fono cambi\u00f3 con la app cerrada. Revise este tiempo.", "Timers": "Tiempos", "Closed until the time is up": "Cerrado hasta que termine el tiempo", "Close": "Cerrar" };
  var FR = { "Start": "D\u00e9marrer", "Pause": "Pause", "Resume": "Reprendre", "Stop": "Arr\u00eater", "Lap": "Tour", "Start over": "Recommencer", "Change the time": "Modifier le temps", "Running": "En cours", "Paused": "En pause", "Target": "Objectif", "or more": "ou plus", "or less": "ou moins", "In range": "Dans la plage", "Too short": "Trop court", "Too long": "Trop long", "Paused time": "Temps de pause", "Changed by hand": "Modifi\u00e9 \u00e0 la main", "Why was it paused?": "Pourquoi cette pause\u00a0?", "Other": "Autre", "Hours": "Heures", "Minutes": "Minutes", "Seconds": "Secondes", "Save": "Enregistrer", "Cancel": "Annuler", "Go back": "Retour", "Set the time": "R\u00e9gler le temps", "Start the alarm": "Lancer l'alarme", "Done at": "Fini \u00e0", "left": "restant", "The time was up at": "Temps \u00e9coul\u00e9 \u00e0", "Opened early": "Ouvert en avance", "Open early": "Ouvrir en avance", "Why open it before the time is up?": "Pourquoi ouvrir avant la fin\u00a0?", "Type a reason first.": "Indiquez d'abord la raison.", "This part opens at": "Cette partie s'ouvre \u00e0", "This part opens after": "Cette partie s'ouvre apr\u00e8s", "Start it first.": "D\u00e9marrez-le d'abord.", "Start the checks": "Lancer les contr\u00f4les", "Stop the checks": "Arr\u00eater les contr\u00f4les", "Check": "Contr\u00f4le", "of": "sur", "Next check in": "Prochain contr\u00f4le dans", "Checks are over": "Contr\u00f4les termin\u00e9s", "On time": "\u00c0 l'heure", "Late": "En retard", "Missed": "Manqu\u00e9", "Due": "\u00c0 faire", "due now": "\u00e0 faire maintenant", "Time's up": "Temps \u00e9coul\u00e9", "A check is due": "Contr\u00f4le \u00e0 faire", "Longer than the target": "Plus long que l'objectif", "Snooze": "Rappeler dans", "min": "min", "OK": "OK", "Go to it": "Y aller", "Turn the sound on": "Activer le son", "Tap to turn the alarm sound on": "Touchez pour activer le son de l'alarme", "ago": "plus t\u00f4t", "Starts by itself when this is filled in:": "D\u00e9marre tout seul une fois rempli\u00a0:", "Type a time.": "Indiquez un temps.", "At least": "Au moins", "At most": "Au plus", "Laps": "Tours", "Still running": "Encore en cours", "Stop and go on": "Arr\u00eater et continuer", "Keep it running": "Le laisser tourner", "Not over yet": "Pas encore fini", "Send anyway": "Envoyer quand m\u00eame", "Stop the checks and go on": "Arr\u00eater les contr\u00f4les et continuer", "checks still to come": "contr\u00f4les \u00e0 venir", "Time": "Temps", "Time, paused": "Temps, en pause", "Show the timers": "Afficher les minuteurs", "Tap to make it smaller or larger. Drag it, or press the up and down arrows, to move it.": "Touchez pour le r\u00e9duire ou l'agrandir. Faites-le glisser, ou utilisez les fl\u00e8ches haut et bas, pour le d\u00e9placer.", "Alert me when the phone is locked": "M'avertir t\u00e9l\u00e9phone verrouill\u00e9", "Alerts when the phone is locked": "Alertes t\u00e9l\u00e9phone verrouill\u00e9", "Start over? The time so far is erased.": "Recommencer\u00a0? Le temps actuel est effac\u00e9.", "Your running timers are back.": "Vos minuteurs en cours sont de retour.", "The phone's clock was changed while this ran. The time was corrected.": "L'horloge du t\u00e9l\u00e9phone a chang\u00e9 pendant la mesure. Le temps a \u00e9t\u00e9 corrig\u00e9.", "The phone's clock was changed while the app was closed. Check this time.": "L'horloge du t\u00e9l\u00e9phone a chang\u00e9 app ferm\u00e9e. V\u00e9rifiez ce temps.", "Timers": "Minuteurs", "Closed until the time is up": "Ferm\u00e9 jusqu'\u00e0 la fin du temps", "Close": "Fermer" };
  Object.assign(ES, { "How the alarm reaches you": "C\u00f3mo le llega la alarma", "With this app open, the alarm rings here.": "Con esta app abierta, la alarma suena aqu\u00ed.", "A locked phone or a closed app needs a notification or a text. It needs a signal when the timer starts.": "Con el tel\u00e9fono bloqueado o la app cerrada hace falta una notificaci\u00f3n o un mensaje de texto, y se\u00f1al al iniciar el tiempo.", "Notifications on this phone": "Notificaciones en este tel\u00e9fono", "Turn on": "Activar", "Turn off": "Desactivar", "On": "Activado", "Off": "Desactivado", "On an iPhone, first add this app to the home screen (Share, Add to Home Screen) and open it from there.": "En un iPhone, primero agregue esta app a la pantalla de inicio (Compartir, Agregar a inicio) y \u00e1brala desde ah\u00ed.", "This browser blocks notifications for the app. Allow them in the phone's settings.": "Este navegador bloquea las notificaciones de la app. Perm\u00edtalas en los ajustes del tel\u00e9fono.", "This browser can't show notifications.": "Este navegador no puede mostrar notificaciones.", "Text this number": "Enviar texto a este n\u00famero", "A text goes out one minute after the alarm, if nobody answers it here.": "El texto sale un minuto despu\u00e9s de la alarma, si nadie la atiende aqu\u00ed.", "The alert for a locked phone couldn't be set. Keep the app open.": "No se pudo programar el aviso. Deje la app abierta.", "That isn't a phone number.": "Eso no es un n\u00famero de tel\u00e9fono.", "Test the sound": "Probar el sonido", "Notifications couldn't be turned on.": "No se pudieron activar las notificaciones.", "Don't rely on an alert alone where a missed time could hurt someone.": "No dependa solo de un aviso si pasarse del tiempo puede lastimar a alguien." });
  Object.assign(FR, { "How the alarm reaches you": "Comment l'alarme vous parvient", "With this app open, the alarm rings here.": "App ouverte, l'alarme sonne ici.", "A locked phone or a closed app needs a notification or a text. It needs a signal when the timer starts.": "T\u00e9l\u00e9phone verrouill\u00e9 ou app ferm\u00e9e, il faut une notification ou un SMS, et du r\u00e9seau au d\u00e9marrage.", "Notifications on this phone": "Notifications sur ce t\u00e9l\u00e9phone", "Turn on": "Activer", "Turn off": "D\u00e9sactiver", "On": "Activ\u00e9", "Off": "D\u00e9sactiv\u00e9", "On an iPhone, first add this app to the home screen (Share, Add to Home Screen) and open it from there.": "Sur iPhone, ajoutez d'abord l'app \u00e0 l'\u00e9cran d'accueil (Partager, Sur l'\u00e9cran d'accueil) et ouvrez-la de l\u00e0.", "This browser blocks notifications for the app. Allow them in the phone's settings.": "Ce navigateur bloque les notifications de l'app. Autorisez-les dans les r\u00e9glages.", "This browser can't show notifications.": "Ce navigateur ne peut pas afficher de notifications.", "Text this number": "Envoyer un SMS \u00e0 ce num\u00e9ro", "A text goes out one minute after the alarm, if nobody answers it here.": "Un SMS part une minute apr\u00e8s l'alarme si personne n'y r\u00e9pond ici.", "The alert for a locked phone couldn't be set. Keep the app open.": "L'alerte n'a pas pu \u00eatre programm\u00e9e. Gardez l'app ouverte.", "That isn't a phone number.": "Ce n'est pas un num\u00e9ro de t\u00e9l\u00e9phone.", "Test the sound": "Tester le son", "Notifications couldn't be turned on.": "Impossible d'activer les notifications.", "Don't rely on an alert alone where a missed time could hurt someone.": "Ne comptez pas sur une seule alerte si un retard peut blesser quelqu'un." });

  function two(n) { return (n < 10 ? "0" : "") + n; }
  /* 75000 > 1:15, 3661000 > 1:01:01 */
  function clock(ms) { var s = Math.max(0, Math.floor(ms / 1000 + 0.001)), h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60); return (h ? h + ":" + two(m) : m) + ":" + two(s % 60); }
  function secs(v) { var s = String(v === undefined || v === null ? "" : v).trim(), p; if (s === "") return null; if (s.indexOf(":") > 0) { p = s.split(":").map(Number); return p.some(isNaN) ? null : p.reduce(function (a, b) { return a * 60 + b; }, 0); } return isFinite(+s) ? Math.abs(+s) : null; }
  function rid(n) { var a = new Uint8Array(n || 10), s = ""; (W.crypto || crypto).getRandomValues(a); for (var i = 0; i < a.length; i++) s += "abcdefghijkmnpqrstuvwxyz23456789"[a[i] % 32]; return s; }
  function cp(o) { return JSON.parse(JSON.stringify(o)); }
  function sum(L, now) { return (L || []).reduce(function (t, x) { return t + Math.max(0, (x[1] || now) - x[0]); }, 0); }
  function ran(tm, now) { return sum(tm.a, now); }
  /* every moment kept in a timer moves along when the phone's clock was moved */
  function moveTm(tm, d) { (tm.a || []).concat(tm.p || []).forEach(function (x) { x[0] += d; if (x[1]) x[1] += d; }); ["t0", "due", "sn", "up", "ack"].forEach(function (k) { if (tm[k]) tm[k] += d; }); }

  /* ---------- the alarm sound: made by the browser, no sound file. Phones let a page make sound only after a tap, so every tap on a timer opens the way ---------- */
  var TONE = { chime: [[880, 0, .3], [1174.7, .28, .5]], beep: [[1000, 0, .14], [1000, .24, .14], [1000, .48, .14]], bell: [[659.3, 0, 1.1], [1318.5, 0, .7], [1975.5, 0, .4]], alarm: [[740, 0, .28], [988, .3, .28], [740, .6, .28], [988, .9, .28], [740, 1.2, .28]] }, AC = null;
  function audio() { if (!AC) { var C = W.AudioContext || W.webkitAudioContext; if (!C) return null; try { AC = new C(); } catch (e) { return null; } } return AC; }
  function unlock() { var a = audio(); if (a && a.state !== "running" && a.resume) try { a.resume().catch(function () { }); } catch (e) { } return a; }
  function soundOn() { return !!(AC && AC.state === "running"); }
  /* on an iPhone the silent switch also silences pages, unless the page says it plays something the person asked for */
  function loud(on) { try { if (W.navigator.audioSession) W.navigator.audioSession.type = on ? "playback" : "auto"; } catch (e) { } }
  function beep(kind) {
    var L = TONE[kind], a = L && audio(); if (!a || a.state !== "running") return false; var t = a.currentTime + .02;
    L.forEach(function (n) { try { var o = a.createOscillator(), g = a.createGain(); o.type = kind === "beep" || kind === "alarm" ? "square" : "sine"; o.frequency.value = n[0]; g.gain.setValueAtTime(.0001, t + n[1]); g.gain.exponentialRampToValueAtTime(o.type === "square" ? .35 : .8, t + n[1] + .015); g.gain.exponentialRampToValueAtTime(.0001, t + n[1] + n[2]); o.connect(g); g.connect(a.destination); o.start(t + n[1]); o.stop(t + n[1] + n[2] + .05); } catch (e) { } }); return true;
  }

  var IC = { play: '<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>', pause: '<path d="M8 5v14M16 5v14" stroke-width="3.4"/>', stop: '<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/>', lap: '<path d="M5 21V4M5 5h13l-3 4 3 4H5"/>', lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>', bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 21h4"/>', ok: '<path d="M5 13l4.5 4.5L19 7"/>', watch: '<circle cx="12" cy="13.5" r="7.5"/><path d="M12 13.5V9M9.5 2.5h5M12 2.5V6"/>', edit: '<path d="M4 20l4-1 11-11-3-3L5 16z"/>', back: '<path d="M4 12a8 8 0 1 0 2.6-5.9M4 4v4.5h4.5"/>' };
  function ic(k, n) { return '<svg aria-hidden="true" width="' + (n || 20) + '" height="' + (n || 20) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + IC[k] + "</svg>"; }

  function attach(I, T) {
    var cfg = I.A.cfg.timers, D = W.document, mem = !!(I.opts.test || I.opts.memory), LS = "tabapp-" + I.ns + "-tm", X = { cfg: cfg, f: cfg.f || {}, stop: {}, T: T }, esc = T.esc, auto = cfg.auto || {};
    I.tm = X; /* a countdown button has no answer of its own: its timer goes by the name the builder put on it, which stays the same when a Hand Off step leaves pages out */
    (function () { var dg = []; (I.A.form.cmds || []).forEach(function (c, i) { if (!c) return; if (c.cmd === "dataGroupStart") dg.push(c.arrayname || c.groupPath || ("Group" + i)); else if (c.cmd === "dataGroupEnd") dg.pop(); else if (c.cmd === "countdown" && c._cd && X.f[c._cd]) { X.f[c._cd].cd = 1; X.f[c._cd].an = dg[0] || ""; X.f[c._cd].tx = c.text; } }); })();
    var grp = function (f) { return I.groupOf[f] || (X.f[f] || {}).an || ""; };
    [["es", ES], ["fr", FR]].forEach(function (x) { Object.keys(x[1]).forEach(function (k) { if (!T.words[x[0]][k]) T.words[x[0]][k] = x[1][k]; }); });
    var w = function (s) { return T.tr(I, s); }, now = function () { return X.now ? X.now() : Date.now(); }, pf = function () { return X.pf ? X.pf() : W.performance && performance.now ? performance.now() : 0; };
    /* ---------- what this device keeps ---------- */
    var K = { L: [], off: 0, d: null, dv: "", seen: 0, away: {} };
    function kRead() { if (mem) return; try { var o = JSON.parse(localStorage.getItem(LS) || "null"); if (o && Array.isArray(o.L)) K = Object.assign(K, o); } catch (e) { } }
    var kLast = ""; function kSave(force) { K.seen = now(); if (mem) return; var s = JSON.stringify([K.L, K.off, K.d, K.away, K.dv]); if (!force && s === kLast) return; kLast = s; try { localStorage.setItem(LS, JSON.stringify(K)); } catch (e) { } }
    kRead(); if (!K.dv) K.dv = rid(8); X.K = K;
    function online() { return !(W.navigator && W.navigator.onLine === false); }
    function hhmm(t) { try { return new Date(t).toLocaleTimeString(I.lang || [], { hour: "numeric", minute: "2-digit" }); } catch (e) { return new Date(t).toLocaleTimeString(); } }
    function stamp(t) { return T.stamp(new Date(t)); }
    function store(row) { return row ? row.r : I.rec.data; }
    function get(f, row) { var v = store(row)[f + "_tm"]; return v && typeof v === "object" ? v : null; }
    function put(f, row, tm) { if (tm) { tm.rid = I.rec.id; tm.dv = K.dv; tm.o = K.off; tm.r = K.d === null ? null : K.off + K.d; store(row)[f + "_tm"] = tm; } else delete store(row)[f + "_tm"]; I.rec.dirty = true; }
    function say(f, row, k, v) { var n = (X.f[f].k || {})[k], o = store(row); if (!n) return; if (v === "" || v === null || v === undefined) delete o[n]; else o[n] = String(v); }
    function told(f, row, k) { var n = (X.f[f].k || {})[k]; return n ? store(row)[n] : ""; }
    function name(f, row) { var c = I.fields[f] || {}, x = X.f[f], l = T.plain(c.text || x.tx || f, I.lang), b = row && x.by ? String(row.r[x.by] === undefined ? "" : row.r[x.by]).trim() : ""; if (b && x.by && (I.fields[x.by] || {}).list) I.fields[x.by].list.forEach(function (o) { if (String(o.value) === b) b = T.plain(o.text === undefined || o.text === "" ? o.value : o.text, I.lang) || b; }); return row ? (b ? b + ": " + l : l + " " + (row.i + 1)) : l; }
    /* every timer of the open record: fn(field, row, its settings) */
    function each(fn) { if (!I.rec) return; Object.keys(X.f).forEach(function (f) { var an = grp(f); if (!an) return fn(f, null, X.f[f]); (Array.isArray(I.rec.data[an]) ? I.rec.data[an] : []).slice().forEach(function (r) { var i = I.rec.data[an].indexOf(r); if (r && i >= 0) fn(f, { an: an, i: i, r: r }, X.f[f]); }); }); }
    function can(f) { var c = I.fields[f]; return !I.ro && ((X.f[f] || {}).cd || c && c.readonly !== "Y" && !c._ih); }
    /* the answer itself. The app's own handlers run, as with anything a person fills in */
    function answer(f, row, v) { var c = I.fields[f]; if (c) T.setV(I, c, row, v); }

    /* ---------- keeping it: at every press, so a phone that dies a second later loses nothing ---------- */
    function solo() { return I.inv ? "solo-" + I.inv.token.slice(0, 24) : I.acc && I.acc.guest ? "solo-guest" : ""; }
    function keep() {
      list(); if (!I.rec || I.ro) return; if (I.flow && I.flow.link) { if (I.flow.hold) I.flow.hold(); return; } var s = solo();
      if (s) { I.store.put({ id: s, state: "solo", rid: I.rec.id, created: new Date(now()).toISOString(), updated: new Date(now()).toISOString(), data: cp(I.rec.data) }); return; } T.save(I);
    }
    X.fresh = function () { /* a one-time link or a guest at an event has no drafts to come back to, so what was being timed comes back by itself */
      var s = solo(), rec = I.rec; if (!s || mem) return; I.store.get(s).then(function (k) { if (!k || !k.data || I.rec !== rec) return; if (now() - new Date(k.updated) > 6048e5) { I.store.del(s); return; } I.rec.id = k.rid; Object.keys(k.data).forEach(function (f) { I.rec.data[f] = k.data[f]; }); T.used(I); X.cur = null; T.paint(I); T.toast(I, w("Your running timers are back."), 4000); });
    };
    X.gone = function (id) { var n = K.L.length; K.L = K.L.filter(function (e) { return e.rid !== id; }); if (n !== K.L.length) { kSave(); quiet(); send(); } var s = solo(); if (s && !mem) I.store.del(s); };
    /* the list of drafts was just read: timers of records that are gone go too */
    X.prune = function (L) { var on = {}; L.forEach(function (r) { if (r.state === "draft") on[r.id] = 1; }); if (I.rec) on[I.rec.id] = 1; if (solo() || I.flow && I.flow.link) return; var n = K.L.length; K.L = K.L.filter(function (e) { return on[e.rid]; }); if (n !== K.L.length) { kSave(); quiet(); send(); } };

    /* ---------- the list of what runs, for the bar and the alarms ---------- */
    function entry(f, row, x, tm) {
      var o = { id: tm.id, rid: I.rec.id, f: f, an: row ? row.an : "", t: x.t, nm: name(f, row), ti: T.title(I, I.rec), s: tm.s, snd: x.snd, vib: x.vib, snz: x.snz, msg: x.msg ? T.plain(x.msg, I.lang) : "", away: x.away ? 1 : 0, ack: tm.ack || 0, sn: tm.sn || 0 };
      if (x.t === "sw") { o.a = tm.a; if (x.max && x.beep && tm.s === "run") o.due = tm.a[tm.a.length - 1][0] + x.max * 1000 - sum(tm.a.slice(0, -1), 0); o.max = x.max || 0; o.min = x.min || 0; }
      if (x.t === "wait") { o.due = tm.due; o.t0 = tm.t0; } if (x.t === "rep") { o.t0 = tm.t0; o.ev = tm.ev; o.n = tm.n; o.fs = tm.fs ? 1 : 0; } return o;
    }
    function list() {
      if (I.rec && !I.ro) { var L = K.L.filter(function (e) { return e.rid !== I.rec.id; }); each(function (f, row, x) { var tm = get(f, row); if (tm && (tm.s === "run" || tm.s === "pause" || tm.s === "up" && !tm.ack)) L.push(entry(f, row, x, tm)); }); K.L = L; }
      kSave(); send();
    }
    /* when check j is due */
    function at(tm, j) { return tm.t0 + (tm.fs ? j : j + 1) * tm.ev; }
    /* the moment this entry rings for, or 0. An older one that was answered doesn't ring again */
    function ringAt(e, t) { var d = e.t === "rep" ? (function () { var j = Math.floor((t - e.t0) / e.ev) - (e.fs ? 0 : 1); j = Math.min(j, e.n - 1); return j < 0 ? 0 : at(e, j); })() : e.due || 0; if (!d || d > t || e.s === "pause") return 0; if (e.sn && e.sn > t) return 0; if (e.ack >= d && !(e.sn && e.sn > e.ack)) return 0; return d; }

    /* ---------- the phone's clock ----------
       Moved back while the app is open: seen at once. Any other change: seen by asking the app's own web address for the time, which needs a signal. */
    function shift(d, sure) { K.off -= d; K.L.forEach(function (e) { ["t0", "due", "sn", "ack"].forEach(function (k) { if (e[k]) e[k] += d; }); (e.a || []).forEach(function (x) { x[0] += d; if (x[1]) x[1] += d; }); }); each(function (f, row) { var tm = get(f, row); if (!tm || !/^(run|pause|up)$/.test(tm.s)) return; moveTm(tm, d); tm.o = K.off; tm.c = 1; if (sure) delete tm.bad; }); if (X.last) X.last += d; if (X.at) X.at += d; kLast = ""; kSave(); if (I.rec) T.paint(I); }
    X.ask = function () {
      if (mem && !X.head || !online() || X.asking || !X.head && !(W.location && W.location.protocol === "https:" && W.fetch)) return Promise.resolve(); X.asking = 1; var p0 = pf(), t0 = now(), off0 = K.off;
      return (X.head ? X.head() : W.fetch(W.location.pathname + "?clock=" + t0, { method: "HEAD", cache: "no-store" }).then(function (r) { return +r.headers.get("age") > 0 ? "" : r.headers.get("date"); })).then(function (h) {
        X.asking = 0; var rt = pf() - p0, s = h ? new Date(h).getTime() : NaN; if (isNaN(s) || rt > 4000 || K.off !== off0) return; var o = s + 500 - (t0 + rt / 2); if (K.d === null) { K.d = o - K.off; kSave(); known(); return; } known(); var j = K.off + K.d - o; if (Math.abs(j) > 5000) shift(j, true); else each(function (f, row) { var tm = get(f, row); if (tm && tm.bad) { delete tm.bad; I.rec.dirty = true; } });
      }, function () { X.asking = 0; });
    };
    /* the server's time is known now: running timers note it, and one from another phone is brought to this phone's clock */
    function known() { settle(); each(function (f, row) { var tm = get(f, row); if (tm && tm.dv === K.dv && /^(run|pause|up)$/.test(tm.s) && (tm.r === null || tm.r === undefined)) { tm.r = K.off + K.d; I.rec.dirty = true; } }); if (I.rec && I.view === "form") { list(); T.paint(I); } }
    function guard() { var t = now(), p = pf(); if (X.gt) { var d = t - X.gt - (p - X.gp); if (d < -2000) shift(d, true); else if (d > 5000) X.ask(); } X.gt = now(); X.gp = p; }
    /* a record from another phone, or from before the clock was moved, is brought to this phone's clock */
    function settle() {
      each(function (f, row, x) {
        var tm = get(f, row); if (!tm) return; if (tm.rid && tm.rid !== I.rec.id) { if (tm.s === "run" || tm.s === "pause") { wipe(f, row, x); return; } tm.rid = I.rec.id; if (tm.s === "up") tm.ack = tm.ack || now(); } /* a copy of another record keeps its finished times, and nothing in it runs */
        if (!/^(run|pause|up)$/.test(tm.s) || tm.dv !== K.dv && tm.r !== null && tm.r !== undefined && K.d === null && online()) return; var d = tm.dv === K.dv ? (tm.o || 0) - K.off : tm.r !== null && tm.r !== undefined && K.d !== null ? tm.r - (K.off + K.d) : 0; if (Math.abs(d) > (tm.dv === K.dv ? 0 : 5000)) { moveTm(tm, d); if (Math.abs(d) > 2000 && tm.dv === K.dv) tm.c = 1; }
        tm.dv = K.dv; tm.o = K.off; tm.r = K.d === null ? null : K.off + K.d; var last = Math.max(tm.t0 || 0, tm.a ? tm.a[tm.a.length - 1][0] : 0); if (now() < last - 2000 || X.back0) tm.bad = 1;
      });
      var A = auto.k && I.rec.data[auto.k.tm]; if (A && A.rid !== I.rec.id) { delete I.rec.data[auto.k.tm]; [auto.k.w, auto.k.t, auto.k.s, auto.k.g].forEach(function (k) { delete I.rec.data[k]; }); }
    }
    /* wipes a timer and what it said */
    function wipe(f, row, x, stay) { var tm = get(f, row), o = store(row); put(f, row, null); Object.keys(x.k || {}).forEach(function (k) { if (k !== stay) delete o[x.k[k]]; }); if (tm) { [x.lap && x.lap.g, x.g].forEach(function (g) { if (g && Array.isArray(I.rec.data[g])) I.rec.data[g] = I.rec.data[g].filter(function (r) { return !(r && r[f + "_tm"] && r[f + "_tm"].of === tm.id); }); }); [x.lap && x.lap.g, x.g].forEach(function (g) { if (g && Array.isArray(I.rec.data[g]) && !I.rec.data[g].length) I.rec.data[g].push({}); }); } if (I.fields[f] && String(o[f] === undefined ? "" : o[f]) !== "") o[f] = ""; I.rec.dirty = true; }

    /* ---------- the stopwatch ---------- */
    var A = {};
    A.start = function (f, row, x) {
      if (x.t === "wait") return x.user ? setTime(f, row, x) : A.go(f, row, x, x.sec); if (x.t === "rep") return A.checks(f, row, x); var t = now();
      put(f, row, { id: rid(), s: "run", a: [[t, 0]], p: [], l: [] }); say(f, row, "start", stamp(t)); keep(); X.ask(); T.paint(I); T.look(I);
    };
    A.pause = function (f, row, x) { var tm = get(f, row), t = now(); if (!tm || tm.s !== "run") return; tm.a[tm.a.length - 1][1] = t; tm.p.push([t, 0, ""]); tm.s = "pause"; put(f, row, tm); keep(); T.paint(I); if (x.why) reason(w("Why was it paused?"), x.whys, w("Save"), false, function (r) { var q = tm.p[tm.p.length - 1]; q[2] = r; keep(); T.paint(I); }); };
    A.resume = function (f, row) { var tm = get(f, row), t = now(); if (!tm || tm.s !== "pause") return; tm.p[tm.p.length - 1][1] = t; tm.a.push([t, 0]); tm.s = "run"; put(f, row, tm); keep(); T.paint(I); };
    A.lap = function (f, row, x) {
      var tm = get(f, row); if (!tm || tm.s !== "run" || !x.lap) return; var e = ran(tm, now()), was = tm.l.length ? tm.l[tm.l.length - 1] : 0, one = Math.round(e / 1000) - Math.round(was / 1000), g = !row && x.lap.g, r; tm.l.push(e); put(f, row, tm);
      if (g && I.groups[g]) { var L = I.rec.data[g] = (I.rec.data[g] || []).filter(function (q) { return !T.unused(I, g, q); }); r = {}; r[f + "_tm"] = { of: tm.id }; if (x.lap.n) r[x.lap.n] = String(tm.l.length); if (x.lap.t) r[x.lap.t] = String(one); if (x.lap.s) r[x.lap.s] = String(Math.round(e / 1000)); L.push(r); (I.rec.set = I.rec.set || {})[g] = 1; }
      laps(f, row, tm); keep(); T.paint(I);
    };
    function laps(f, row, tm) { var b = 0; say(f, row, "laps", tm.l.map(function (e) { var s = Math.round(e / 1000), o = clock((s - b) * 1000); b = s; return o; }).join(", ")); }
    A.stop = function (f, row, x, when) {
      var tm = get(f, row), t = when || now(); if (!tm || tm.s === "done") return; if (tm.s === "run") tm.a[tm.a.length - 1][1] = t; else if (tm.p.length) tm.p[tm.p.length - 1][1] = t; tm.s = "done"; put(f, row, tm);
      var s = Math.round(ran(tm, t) / 1000); say(f, row, "end", stamp(t)); pauses(f, row, tm, t); range(f, row, x, s); if (tm.c || tm.bad) say(f, row, "clock", tm.bad ? "The phone's clock was changed while the app was closed" : "The phone's clock was changed while this ran; the time was corrected"); answer(f, row, String(s)); keep(); hush(tm.id); T.paint(I);
    };
    function pauses(f, row, tm, t) { var p = Math.round(sum(tm.p, t) / 1000); say(f, row, "paused", tm.p.length ? p : ""); say(f, row, "why", tm.p.map(function (q) { return (q[2] ? q[2] + " " : "") + clock((q[1] || t) - q[0]); }).join("; ")); }
    function band(x, s) { return x.max && s > x.max ? "Too long" : x.min && s < x.min ? "Too short" : x.min || x.max ? "In range" : ""; }
    function range(f, row, x, s) { say(f, row, "range", band(x, s)); }
    A.over = function (f, row, x) { T.ask(I, "", w("Start over? The time so far is erased."), [w("Start over"), w("Cancel")]).then(function (n) { if (n !== 1) return; var tm = get(f, row), was = told(f, row, "ed"), old = store(row)[f]; hush(tm && tm.id); wipe(f, row, x); if (x.t === "wait" && tm) say(f, row, "ed", (was ? was + "; " : "") + "Started over, the first time was " + clock((tm.sec || 0) * 1000)); else if (old && was) say(f, row, "ed", was + "; started over"); keep(); T.paint(I); }); };
    A.edit = function (f, row, x) {
      var old = secs(store(row)[f]) || 0; pick(w("Change the time"), old, w("Save"), 0, 0, function (s) { if (s === old) return; var tm = get(f, row); if (tm) { tm.ed = (tm.ed || []).concat([[now(), old, s, I.user || ""]]); put(f, row, tm); }
        say(f, row, "ed", (told(f, row, "ed") ? told(f, row, "ed") + "; " : "") + clock(old * 1000) + " changed to " + clock(s * 1000) + (I.user ? " by " + I.user : "") + ", " + stamp(now())); range(f, row, x, s); answer(f, row, String(s)); keep(); T.paint(I); });
    };

    /* ---------- the alarm: a wait that ends at a set moment ---------- */
    A.go = function (f, row, x, s) { var t = now(); put(f, row, { id: rid(), s: "run", t0: t, sec: s, due: t + s * 1000 }); say(f, row, "start", stamp(t)); say(f, row, "set", s); keep(); X.ask(); T.paint(I); T.look(I); };
    function setTime(f, row, x) { pick(w("Set the time"), x.sec || 0, w("Start the alarm"), x.lo || 1, x.hi || 0, function (s) { A.go(f, row, x, s); }); }
    A.early = function (f, row, x, then) { var tm = get(f, row); reason(w("Why open it before the time is up?"), x.lock && x.lock.whys, w("Open early"), true, function (r) { opened(f, row, tm || { id: rid(), t0: 0, sec: x.sec || 0, due: 0 }, r); if (then) then(true); }, function () { if (then) then(false); }); };
    function opened(f, row, tm, why, st) { var t = now(), left = tm.due ? Math.max(0, tm.due - t) : tm.sec * 1000; tm.s = st || "early"; tm.end = t; tm.why = why; put(f, row, tm); say(f, row, "early", why + " (" + clock(left) + (tm.due ? " before the time was up" : ", never started") + (I.user ? ", " + I.user : "") + ")"); hush(tm.id); answer(f, row, stamp(t)); keep(); T.paint(I); }

    /* ---------- repeating checks: a row at each due time ---------- */
    A.checks = function (f, row, x) { var t = now(); put(f, row, { id: rid(), s: "run", t0: t, ev: x.every * 1000, n: x.n, fs: x.first ? 1 : 0, i: 0 }); say(f, row, "start", stamp(t)); catchUp(); keep(); X.ask(); T.paint(I); };
    A.nomore = function (f, row, x) { var tm = get(f, row); T.ask(I, w("Stop the checks"), (tm.n - tm.i) + " " + w("checks still to come") + ".", [w("Stop the checks"), w("Go back")]).then(function (n) { if (n === 1) ended(f, row, x, tm, true); }); };
    function mine(tm, f, x) { return (I.rec.data[x.g] || []).filter(function (r) { return r && r[f + "_tm"] && r[f + "_tm"].of === tm.id; }); }
    function grace(x, tm) { return x.grace ? x.grace * 1000 : tm.ev; }
    function count(tm, f, x) { var o = { "On time": 0, Late: 0, Missed: 0, Due: 0 }; mine(tm, f, x).forEach(function (r) { o[r[f + "_tm"].st]++; }); return o; }
    function tally(tm, f, x) { var o = count(tm, f, x); return ["On time", "Late", "Missed"].map(function (k) { return o[k] + " " + k.toLowerCase(); }).join(", "); }
    function ended(f, row, x, tm, early) { mine(tm, f, x).forEach(function (r) { var q = r[f + "_tm"]; if (q.st === "Due") { q.st = "Missed"; if (x.st) r[x.st] = "Missed"; } }); tm.s = "done"; put(f, row, tm); hush(tm.id); answer(f, row, tally(tm, f, x) + (early ? ", stopped after " + tm.i + " of " + tm.n : "")); say(f, row, "end", stamp(now())); keep(); T.paint(I); }
    function checkRow(f, x, tm, j, t) {
      var L = I.rec.data[x.g] = (I.rec.data[x.g] || []).filter(function (r) { return !T.unused(I, x.g, r); }), r = {}, d = at(tm, j), late = t > d + grace(x, tm); r[f + "_tm"] = { of: tm.id, j: j, due: d, st: late ? "Missed" : "Due" }; if (x.no) r[x.no] = String(j + 1); if (x.due) r[x.due] = stamp(d); if (x.st) r[x.st] = r[f + "_tm"].st; L.push(r); (I.rec.set = I.rec.set || {})[x.g] = 1;
    }
    /* a missed check has nothing to fill in, so what it leaves out doesn't hold the record back */
    X.skip = function (an, r) { return Object.keys(X.f).some(function (f) { return X.f[f].t === "rep" && X.f[f].g === an && r && r[f + "_tm"] && /^(Missed)$/.test(r[f + "_tm"].st); }); };

    /* what happened by itself since the last look: a wait that ended, checks that came due */
    function catchUp() {
      if (!I.rec || I.ro || X.inUp || I.view !== "form") return false; var t = now(), did = false; X.inUp = 1;
      try { each(function (f, row, x) {
        var tm = get(f, row); if (!tm || tm.s !== "run") return;
        if (x.t === "wait" && t >= tm.due) { tm.s = "up"; put(f, row, tm); if (can(f)) answer(f, row, stamp(tm.due)); did = true; }
        if (x.t === "rep") {
          var n0 = tm.i; while (tm.i < tm.n && at(tm, tm.i) <= t) { checkRow(f, x, tm, tm.i, t); tm.i++; } if (tm.i !== n0) { put(f, row, tm); did = true; }
          var open = 0; mine(tm, f, x).forEach(function (r) { var q = r[f + "_tm"]; if (q.st !== "Due") return; if (t > q.due + grace(x, tm)) { q.st = "Missed"; if (x.st) r[x.st] = "Missed"; did = true; } else open++; });
          if (tm.i >= tm.n && !open) { ended(f, row, x, tm); did = true; }
        }
      }); } finally { X.inUp = 0; } if (did) keep(); return did;
    }
    /* someone filled something in: a check that was due is done now, and an alarm may start by itself */
    X.changed = function (c, row) {
      if (!I.rec || I.ro) return; var f1 = c.groupPath, t = now(), v = store(row)[f1], full = v !== undefined && v !== null && String(v).trim() !== "";
      Object.keys(X.f).forEach(function (f) {
        var x = X.f[f]; if (x.t === "rep" && row && row.an === x.g && full && [x.no, x.due, x.at, x.st].indexOf(f1) < 0) { var q = row.r[f + "_tm"]; if (q && !q.at) { q.at = t; q.st = t <= q.due + (x.grace ? x.grace * 1000 : x.every * 1000) ? "On time" : "Late"; if (x.at) row.r[x.at] = stamp(t); if (x.st) row.r[x.st] = q.st; var top = I.rec.data[f + "_tm"]; if (top) { top.ack = Math.max(top.ack || 0, q.due); if (top.s === "done") I.rec.data[f] = tally(top, f, x); } keep(); quiet(); } }
        if (x.by0 === f1 && full && x.t !== "rep" && can(f) && grp(f) === (row ? row.an : "") && !get(f, row) && String(store(row)[f] || "") === "") { if (x.t === "wait") A.go(f, row, x, x.sec); else A.start(f, row, x); }
      });
    };

    /* ---------- small windows ---------- */
    function win(title, inner, btns, on) {
      var d = T.sheet(I, title, inner, btns); d.classList.add("tm-win"); var b = d.querySelector(".ta-box"); b.setAttribute("role", "dialog"); b.setAttribute("aria-modal", "true"); if (title) b.setAttribute("aria-label", title); var was = D.activeElement;
      d.addEventListener("click", function (e) { var q = e.target.closest("button[data-n]"); if (q && on(+q.dataset.n, d) !== false) shut(); }); d.addEventListener("keydown", function (e) { if (e.key === "Escape") { on(-1, d); shut(); } if (e.key === "Enter" && e.target.tagName === "INPUT") { e.preventDefault(); d.querySelector("button.pri").click(); } });
      function shut() { d.remove(); try { if (was && was.isConnected) was.focus(); } catch (e) { } } return d;
    }
    function pick(title, s, go, lo, hi, fn) {
      var v = [Math.floor(s / 3600), Math.floor(s % 3600 / 60), s % 60], d = win(title, '<div class="tm-hms">' + ["Hours", "Minutes", "Seconds"].map(function (n, i) { return "<label>" + esc(w(n)) + '<input type="number" inputmode="numeric" min="0" max="' + (i ? 59 : 999) + '" class="ta-in" data-h="' + i + '" value="' + (v[i] || "") + '" placeholder="0"></label>'; }).join("") + '</div><p class="tm-say" role="alert"></p>', [[w("Cancel")], [go, 1]], function (n, d) {
        if (n !== 1) return; var L = [].map.call(d.querySelectorAll("[data-h]"), function (e) { return Math.max(0, Math.floor(+e.value || 0)); }), t = L[0] * 3600 + L[1] * 60 + L[2], bad = !t && lo ? w("Type a time.") : lo && t < lo ? w("At least") + " " + clock(lo * 1000) : hi && t > hi ? w("At most") + " " + clock(hi * 1000) : ""; if (bad) { d.querySelector(".tm-say").textContent = bad; return false; } unlock(); fn(t);
      }); var i = d.querySelector('[data-h="1"]'); i.focus(); try { i.select(); } catch (e) { }
    }
    function reason(title, L, go, must, fn, no) {
      L = (L || []).filter(Boolean); var d = win(title, (L.length ? '<div class="tm-chips">' + L.map(function (r, i) { return '<button type="button" class="tm-chip" aria-pressed="false" data-r="' + i + '">' + esc(T.plain(r, I.lang)) + "</button>"; }).join("") + "</div>" : "") + '<input type="text" class="ta-in" maxlength="200" placeholder="' + esc(w("Other")) + '" aria-label="' + esc(title) + '"><p class="tm-say" role="alert"></p>', must ? [[w("Cancel")], [go, 1]] : [[go, 1]], function (n, d) {
        if (must && n !== 1) { if (no) no(); return; } var on = d.querySelector('[aria-pressed="true"]'), t = [on ? L[+on.dataset.r] : "", d.querySelector("input").value.trim()].filter(Boolean).join(": "); if (must && !t) { d.querySelector(".tm-say").textContent = w("Type a reason first."); d.querySelector("input").focus(); return false; } fn(t);
      }); d.addEventListener("click", function (e) { var b = e.target.closest(".tm-chip"); if (!b) return; [].forEach.call(d.querySelectorAll(".tm-chip"), function (q) { q.setAttribute("aria-pressed", String(q === b && q.getAttribute("aria-pressed") !== "true")); }); }); (d.querySelector(".tm-chip") || d.querySelector("input")).focus();
    }

    /* ---------- drawing ---------- */
    function btn(a, f, row, icon, t, cl) { return '<button type="button" class="tm-b' + (cl ? " " + cl : "") + '" data-tmb="' + a + '" data-tmf="' + esc(f) + '">' + (icon ? ic(icon, 18) : "") + "<span>" + esc(w(t)) + "</span></button>"; }
    function live(f, row, kind, first) { return '<span class="tm-t" data-tmt="' + kind + '" data-tmf="' + esc(f) + '">' + first + "</span>"; }
    function target(x) { return x.min && x.max ? w("Target") + " " + clock(x.min * 1000) + " - " + clock(x.max * 1000) : x.min ? w("Target") + " " + clock(x.min * 1000) + " " + w("or more") : x.max ? w("Target") + " " + clock(x.max * 1000) + " " + w("or less") : ""; }
    /* short of the target: neutral, in it: green, close to the end of it: amber, over: red */
    function tint(x, s) { return x.max && s > x.max ? "tm-red" : x.max && s > x.max * .9 ? "tm-amb" : x.min && s < x.min ? "" : x.min || x.max ? "tm-grn" : ""; }
    function notes(f, row, x) { var L = [], p = told(f, row, "paused"), r = told(f, row, "range"); if (r) L.push('<b class="tm-tag ' + (r === "In range" ? "tm-grn" : r === "Too long" ? "tm-red" : "tm-amb") + '">' + esc(w(r)) + "</b>"); if (p) L.push(esc(w("Paused time")) + " " + clock(p * 1000)); if (told(f, row, "laps") && (row || !(x.lap && x.lap.g))) L.push(esc(w("Laps")) + ": " + esc(told(f, row, "laps"))); if (told(f, row, "early")) L.push(esc(w("Opened early")) + ": " + esc(told(f, row, "early"))); if (told(f, row, "ed")) L.push('<b class="tm-tag tm-amb">' + esc(w("Changed by hand")) + "</b> " + esc(told(f, row, "ed"))); var tm = get(f, row); if (tm && tm.bad) L.push(esc(w("The phone's clock was changed while the app was closed. Check this time."))); else if (tm && tm.c) L.push(esc(w("The phone's clock was changed while this ran. The time was corrected."))); return L.length ? '<div class="tm-n">' + L.map(function (s) { return "<span>" + s + "</span>"; }).join("") + "</div>" : ""; }
    function ring(p) { return '<svg class="tm-ring" aria-hidden="true" viewBox="0 0 44 44" width="54" height="54"><circle cx="22" cy="22" r="19" fill="none" stroke="currentColor" stroke-opacity=".18" stroke-width="5"/><circle data-tmr="1" cx="22" cy="22" r="19" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-dasharray="' + (Math.max(0, Math.min(1, p)) * 119.4).toFixed(1) + ' 200" transform="rotate(-90 22 22)"/></svg>'; }
    X.body = function (c, row, look) {
      var f = c.groupPath, x = X.f[f], tm = get(f, row), v = store(row)[f], has = v !== undefined && v !== null && String(v) !== "", ro = !can(f), t = now(), st = tm && tm.s, B = "", h = "";
      if (x.t === "sw") {
        if (st === "run" || st === "pause") { var e = ran(tm, t); h = '<div class="tm-now ' + tint(x, e / 1000) + '" data-tmbox="1">' + live(f, row, "up", clock(e)) + '<span class="tm-s">' + esc(w(st === "run" ? "Running" : "Paused")) + (st === "pause" ? " " + live(f, row, "hold", clock(t - tm.p[tm.p.length - 1][0])) + (tm.p[tm.p.length - 1][2] ? " (" + esc(tm.p[tm.p.length - 1][2]) + ")" : "") : "") + "</span></div>"; if (!ro) B = (st === "run" ? (x.pause ? btn("pause", f, row, "pause", "Pause") : "") + (x.lap ? btn("lap", f, row, "lap", "Lap") : "") : btn("resume", f, row, "play", "Resume", "pri")) + btn("stop", f, row, "stop", "Stop", st === "run" ? "pri" : ""); }
        else if (has) { var s = secs(v); h = look || '<div class="tm-now ' + tint(x, s) + '"><span class="tm-t">' + (s === null ? esc(v) : clock(s * 1000)) + "</span></div>"; if (!ro) B = (x.edit === 0 ? "" : btn("edit", f, row, "edit", "Change the time", "sm")) + btn("over", f, row, "back", "Start over", "sm"); }
        else { h = ro ? '<div class="tm-now tm-off"><span class="tm-t">0:00</span></div>' : ""; if (!ro) B = btn("start", f, row, "play", "Start", "pri big"); }
        h += target(x) && !has ? '<p class="tm-h">' + esc(target(x)) + "</p>" : "";
      } else if (x.t === "wait") {
        if (st === "run") { h = '<div class="tm-now tm-wait">' + ring((tm.due - t) / (tm.sec * 1000)) + "<div>" + live(f, row, "down", clock(up(tm.due - t))) + '<span class="tm-s">' + esc(w("Done at") + " " + hhmm(tm.due)) + "</span></div></div>"; if (!ro) B = (x.lock && x.lock.early !== 0 ? btn("early", f, row, "lock", "Open early", "sm") : "") + btn("over", f, row, "back", "Start over", "sm"); }
        else if (has || st) { h = '<div class="tm-now tm-done ' + (st === "early" || st === "left" ? "tm-amb" : "tm-grn") + '">' + ic(st === "early" || st === "left" ? "lock" : "ok", 22) + '<span class="tm-s">' + esc(st === "early" || st === "left" ? w("Opened early") : w("The time was up at") + " " + (tm && tm.due ? hhmm(tm.due) : v)) + "</span></div>"; if (!ro) B = btn("over", f, row, "back", "Start over", "sm"); }
        else { if (!ro) B = '<button type="button" class="tm-b pri big" data-tmb="start" data-tmf="' + esc(f) + '">' + ic(x.user ? "watch" : "play", 18) + "<span>" + esc(w(x.user ? "Set the time" : "Start")) + (x.user ? "" : " " + clock(x.sec * 1000)) + "</span></button>" + (x.lock && x.lock.early !== 0 ? btn("early", f, row, "lock", "Open early", "sm") : ""); if (x.by0) h = '<p class="tm-h">' + esc(w("Starts by itself when this is filled in:") + " " + T.plain((I.fields[x.by0] || {}).text || x.by0, I.lang)) + "</p>"; }
      } else {
        if (st === "run") { var o = count(tm, f, x), nx = tm.i < tm.n ? at(tm, tm.i) : 0; h = '<div class="tm-now' + (o.Due ? " tm-amb" : "") + '"><div>' + (nx ? '<span class="tm-s">' + esc(w("Next check in")) + "</span>" + live(f, row, "next", clock(up(nx - t))) : "") + '<span class="tm-s">' + esc(w("Check") + " " + tm.i + " " + w("of") + " " + tm.n + (o.Due ? ", " + w("due now") : "")) + "</span></div></div>" + '<p class="tm-h">' + ["On time", "Late", "Missed"].map(function (k) { return esc(w(k)) + " " + o[k]; }).join(" &middot; ") + "</p>"; if (!ro) B = btn("nomore", f, row, "stop", "Stop the checks", "sm"); }
        else if (has) { h = '<div class="tm-now tm-done ' + (/ 0 missed|, 0 missed/.test(" " + v) ? "tm-grn" : "tm-amb") + '">' + ic("ok", 22) + '<span class="tm-s">' + esc(w("Checks are over")) + "<br>" + esc(v) + "</span></div>"; if (!ro) B = btn("over", f, row, "back", "Start over", "sm"); }
        else { h = '<p class="tm-h">' + x.n + " &times; " + clock(x.every * 1000) + "</p>"; if (!ro) B = btn("start", f, row, "play", "Start the checks", "pri big"); }
      }
      if (st === "run" && x.away && cfg.away && !ro) B += btn("away", f, row, "bell", "Alert me when the phone is locked", "sm" + (away() ? " on" : ""));
      return '<div class="tm" data-tmc="' + esc(f) + '">' + h + (B ? '<div class="tm-bs">' + B + "</div>" : "") + notes(f, row, x) + "</div>";
    };
    /* a countdown shows the second it is in, so it reads 0:01 until it is over */
    function up(ms) { return Math.max(0, Math.ceil(ms / 1000)) * 1000; }

    /* ---------- the time lock ---------- */
    function closed(f, row) { var x = X.f[f]; if (!x || x.t !== "wait" || !x.lock) return false; var tm = get(f, row); if (!tm) return String(store(row)[f] || "") === ""; return tm.s === "run" && now() < tm.due; }
    function panel(f, row) { var x = X.f[f], tm = get(f, row), n = name(f, row), ro = !can(f); return '<div class="cell tm-lock" style="grid-column:1/-1" role="note">' + ic("lock", 24) + "<div><b>" + esc(tm ? w("This part opens at") + " " + hhmm(tm.due) : w("This part opens after") + " \"" + n + "\"") + "</b><span>" + (tm ? live(f, row, "down", clock(up(tm.due - now()))) + " " + esc(w("left") + " (" + n + ")") : esc(w("Start it first."))) + "</span>" + (ro || x.lock.early === 0 ? "" : '<div class="tm-bs">' + btn("early", f, row, "", "Open early", "sm") + "</div>") + "</div></div>"; }
    X.begin = function () { X.stop = {}; };
    /* after a field that locks what follows: the lock's own panel, once, and nothing more on this page or in this row */
    X.after = function (f, row) { var x = X.f[f]; if (I.ro || !x || !x.lock || x.lock.page || !closed(f, row)) return ""; X.stop[row ? row.an + "|" + row.i : ""] = 1; return panel(f, row); };
    X.halt = function (row) { return !!(X.stop[row ? row.an + "|" + row.i : ""]); };
    X.page = function (text) { var p = T.plain(text || "", "en"); return Object.keys(X.f).filter(function (f) { var x = X.f[f]; return x.lock && x.lock.page && x.lock.page.indexOf(p) >= 0 && !grp(f) && closed(f, null) && T.seen(I, f); })[0] || ""; };
    X.pageHtml = function (text) { var f = X.page(text); return f ? '<div class="g" style="--c:1">' + panel(f, null) + "</div>" : ""; };

    /* ---------- the bar ---------- */
    X.strip = function () {
      if (I.view === "invite" || I.view === "door") return ""; var t = now(), P = place(), mine = auto.show && I.rec && !I.ro && I.view === "form", n = 0, H = K.L.map(function (e) { var k = tick(e, t); if (k) n++; return k ? '<button type="button" class="tm-c ' + k[1] + '" data-tmgo="' + esc(e.id) + '" aria-label="' + esc(e.nm) + '"><span class="tm-cn">' + esc(e.nm) + '</span><b data-tme="' + esc(e.id) + '">' + k[0] + "</b></button>" : ""; }).join("");
      if (mine && P !== "pill") H = '<span class="tm-c tm-cf' + (X.rest ? " tm-hold" : "") + '" role="timer">' + own() + "</span>" + H; if (!H && !mine) return "";
      var mute = !soundOn() && K.L.some(function (e) { return e.snd && e.snd !== "none" && (e.due || e.t === "rep") && e.s === "run"; }) && !!(W.AudioContext || W.webkitAudioContext) ? '<button type="button" class="tm-c tm-mute" data-tmb="sound">' + ic("bell", 16) + esc(w("Tap to turn the alarm sound on")) + "</button>" : "", lab = '" role="region" aria-label="' + esc(w("Timers")) + '">'; if (P !== "pill") return '<div class="tm-strip' + (P === "bottom" ? " tm-bot" : "") + lab + H + mute + "</div>";
      var sm = pill().m && !X.dock || X.am; return '<div class="tm-strip tm-pill' + (X.dock ? " tm-dock" : sm ? " tm-sm" : "") + (pill().s === "l" ? " tm-l" : "") + lab + '<button type="button" class="tm-p ' + worst(t) + '" data-tmb="pill" title="' + esc(w("Tap to make it smaller or larger. Drag it, or press the up and down arrows, to move it.")) + '" aria-expanded="' + !sm + '"' + (sm ? ' aria-label="' + esc(w("Show the timers")) + '"' : "") + ">" + ic("watch", 22) + (mine ? own() : '<span class="tm-cn">' + esc(w("Timers")) + "</span>") + (n ? '<i class="tm-nr" aria-hidden="true">' + n + "</i>" : "") + "</button>" + H + mute + "</div>";
    };
    function tick(e, t) {
      if (e.t === "sw") { var r = sum(e.a, t); return [clock(r), e.s === "pause" ? "tm-hold" : tint(e, r / 1000)]; } if (e.t === "wait") return e.due > t ? [clock(up(e.due - t)), ""] : [clock(0), "tm-red"];
      var j = Math.floor((t - e.t0) / e.ev) + (e.fs ? 1 : 0); return j < e.n ? [clock(up(at(e, j) - t)), ringAt(e, t) ? "tm-red" : ""] : [clock(0), ringAt(e, t) ? "tm-red" : ""];
    }
    /* the color of the timer that is furthest along, for the pill */
    function worst(t) { var L = K.L.map(function (e) { return (tick(e, t) || [])[1] || ""; }); return L.indexOf("tm-red") >= 0 ? "tm-red" : L.indexOf("tm-amb") >= 0 ? "tm-amb" : ""; }
    /* ---------- where the timers stand ----------
       cfg.place: "bottom", "pill", or nothing for the top. The same strip every time; the style sheet puts it at the bottom with order, so the page's own markup stays as it is.
       The bottom bar is the last thing on the page and sticks: at the end of a page it lies under Submit, never over it. With the phone's keyboard open it steps aside, and so does the pill.
       The pill is where its person put it (kept on this phone: side, height, small or not). When something to press is under it, it moves to the nearest free spot, makes itself small, or,
       on a page that is all buttons, lies down as a bar at the bottom until there is room again. An app on somebody's website is as tall as its content, so there it is always the top. */
    var DE = D.documentElement, drag = null, pz = {}, moveT = 0, scrolling = 0;
    var HARD = "button,a[href],summary,label,input,select,textarea,[role=button],[role=tab],[role=radio],[role=checkbox],[role=switch],[role=slider],[data-a],[data-go],[data-bi],[data-step],[data-z],[data-open],.tile,.bl,.stepb,.submit,.ta-sig,.ta-pr,.ta-prt,.ta-mapc", SOFT = ".inp,.lab,.tm-now";
    function place() { return DE.classList.contains("ev") ? "top" : cfg.place === "bottom" || cfg.place === "pill" ? cfg.place : "top"; }
    function pill() { var p = K.pill; return p && typeof p === "object" ? p : { s: "r", y: 1, m: 0 }; }
    function own() { return '<span class="tm-cn" data-tmlab="1">' + esc(w(X.rest ? "Time, paused" : "Time")) + '</span><b data-tmform="1">' + clock(worked()) + "</b>"; }
    /* room for what sticks, so that nothing a person jumps to lands under it */
    function pads(t, b) { var S = DE.style, x = t ? t + "px" : "", y = b ? b + "px" : ""; if (S.scrollPaddingTop !== x) S.scrollPaddingTop = x; if (S.scrollPaddingBottom !== y) S.scrollPaddingBottom = y; if (S.getPropertyValue("--tmb") !== y) { if (y) S.setProperty("--tmb", y); else S.removeProperty("--tmb"); } DE.classList.toggle("tm-hasb", !!b); }
    function bar0() { var b = I.el.querySelector(".ta-bar,.ta-slim"); return b && b.offsetHeight || 0; }
    function low(s) { return s.classList.contains("tm-bot") || s.classList.contains("tm-dock"); }
    function mark(again) {
      var s = I.el.querySelector(".tm-strip"), P = s ? place() : ""; if (s === X.se && again !== true) return; X.se = s; if (!s) { pads(0, 0); return; }
      if (P === "top") s.style.top = bar0() + "px"; keys(); if (P === "pill") lay(); pads(P === "top" ? bar0() + s.offsetHeight : 0, low(s) ? s.offsetHeight : 0);
      if (X.foc) { var b = s.querySelector(".tm-p"); if (b && (!D.activeElement || D.activeElement === D.body)) b.focus({ preventScroll: true }); }
    }
    X.placed = function () { mark(true); };
    /* the phone's keyboard: a box has the cursor and the screen got much shorter */
    function keys() {
      var v = W.visualViewport, h = v ? v.height * (v.scale || 1) : W.innerHeight, a = D.activeElement, s = X.se; if (X.vw !== W.innerWidth) { X.vw = W.innerWidth; X.vh = 0; } if (h > (X.vh || 0)) X.vh = h;
      X.kb = !!(a && (/^(TEXTAREA|SELECT)$/.test(a.tagName) || a.tagName === "INPUT" && !/^(checkbox|radio|button|submit|file|range|color)$/.test(a.type) || a.isContentEditable) && h < X.vh * .8); if (s) s.classList.toggle("tm-kb", X.kb && place() !== "top");
    }
    /* the box someone types in stays clear of the strip, above or below it */
    function clearOf() {
      var s = X.se, e = I.edit && I.edit.el; if (!s || !s.isConnected || !e || !e.isConnected || !W.scrollBy) return; var r = e.getBoundingClientRect(), q = s.getBoundingClientRect(), d = 0, P = place();
      if (P === "top") { if (r.top < q.bottom + 6 && r.bottom > q.top) d = r.top - q.bottom - 6; } else if (low(s) && !X.kb && r.bottom > q.top - 6 && r.top < q.bottom) d = Math.min(r.bottom - q.top + 6, r.top - bar0() - 6); if (d) W.scrollBy(0, d);
    }
    function boxes(sel, A, s) { return [].map.call(I.el.querySelectorAll(sel), function (e) { if (s.contains(e)) return null; var r = e.getBoundingClientRect(); return r.width && r.height && r.bottom > A.t && r.top < A.b ? r : null; }).filter(Boolean); }
    function area(s) { var cs = W.getComputedStyle ? parseFloat(W.getComputedStyle(s).scrollMarginBottom) || 0 : 0, b = I.el.querySelector(".ta-bar,.ta-slim"), t = b ? Math.max(0, b.getBoundingClientRect().bottom) : 0; return { t: t + 8, b: Math.max(t + 60, W.innerHeight - 10 - cs), l: 10, r: (DE.clientWidth || W.innerWidth) - 10 }; }
    /* the free place nearest to where the person wants it. Never over something to press; over a box or its name only when there is no better one near */
    function spot(z, A, hard, soft, want, ok) {
      var best = null; ["r", "l"].forEach(function (sd) {
        var x0 = sd === "r" ? A.r - z[0] : A.l, x1 = x0 + z[0], on = function (r) { return r.right > x0 - 6 && r.left < x1 + 6; }, H = hard.filter(on), F = soft.filter(on), Y = [want.y], y; for (y = A.b - z[1]; y >= A.t; y -= 8) Y.push(y);
        Y.forEach(function (y) { if (y < A.t || y + z[1] > A.b + 1 || ok && !ok(y) || H.some(function (r) { return r.bottom > y - 6 && r.top < y + z[1] + 6; })) return; var a = 0; F.forEach(function (r) { a += Math.max(0, Math.min(r.right, x1) - Math.max(r.left, x0)) * Math.max(0, Math.min(r.bottom, y + z[1]) - Math.max(r.top, y)); }); var c = Math.abs(y - want.y) + (sd === want.s ? 0 : 160) + a / (z[0] * z[1] || 1) * 90; if (!best || c < best.c) best = { s: sd, y: y, c: c }; });
      }); return best;
    }
    function sizes(s) { if (s.classList.contains("tm-dock")) return; var was = s.className; s.classList.remove("tm-sm"); pz.full = [s.offsetWidth, s.offsetHeight]; s.classList.add("tm-sm"); pz.min = [s.offsetWidth, s.offsetHeight]; s.className = was; }
    function at0(A, z, p) { return A.t + Math.max(0, Math.min(1, +p.y || 0)) * Math.max(0, A.b - A.t - z[1]); }
    function lay(ok, want) {
      var s = X.se, p = pill(), A, hard, soft, q, am = false, z; if (!s || !s.isConnected || !s.classList.contains("tm-pill") || drag && drag.on || X.kb) return null; sizes(s); if (!pz.min) return null;
      A = area(s); hard = boxes(HARD, A, s); soft = boxes(SOFT, A, s); z = p.m ? pz.min : pz.full; q = spot(z, A, hard, soft, want || { s: p.s, y: at0(A, z, p) }, ok); if (ok && !q) return null;
      if (!q && !p.m) { am = true; z = pz.min; q = spot(z, A, hard, soft, { s: p.s, y: at0(A, z, p) }); }
      var dock = !q; if (dock !== s.classList.contains("tm-dock")) { s.classList.toggle("tm-dock", dock); pads(0, dock ? s.offsetHeight : 0); } X.dock = dock; X.am = !dock && am; s.classList.toggle("tm-sm", !dock && (am || !!p.m)); s.classList.toggle("tm-l", !dock && q.s === "l");
      s.style.top = dock ? "" : Math.round(q.y) + "px"; s.style.left = !dock && q.s === "l" ? A.l + "px" : ""; s.style.right = !dock && q.s === "r" ? ((W.innerWidth || 0) - A.r) + "px" : ""; s.style.bottom = dock ? "" : "auto"; name1(s); if (q) { q.A = A; q.z = z; } return q;
    }
    function name1(s) { var b = s.querySelector(".tm-p"), sm = s.classList.contains("tm-sm"); if (!b) return; b.setAttribute("aria-expanded", sm ? "false" : "true"); if (sm) b.setAttribute("aria-label", w("Show the timers")); else b.removeAttribute("aria-label"); }
    function again(ms) { clearTimeout(moveT); moveT = setTimeout(function () { scrolling = 0; var s = X.se; if (s) s.classList.add("tm-mv"); lay(); }, ms); }
    function keepPill(o) { K.pill = Object.assign({}, pill(), o); kSave(true); }
    X.small = function () { var s = X.se, m = pill().m ? 0 : 1; if (s && X.am && m) { /* it made itself small: a tap shows what runs, as a bar, for a while */ s.classList.remove("tm-sm"); s.classList.add("tm-dock"); s.style.cssText = ""; X.dock = true; X.open = Date.now() + 6000; pads(0, s.offsetHeight); name1(s); clearTimeout(moveT); moveT = setTimeout(function () { lay(); }, 6000); return; } keepPill({ m: m }); lay(); };
    I.el.addEventListener("pointerdown", function (e) { var b = e.target.closest && e.target.closest(".tm-p"), s = X.se; if (!b || !s || e.button > 0) return; var r = (s.classList.contains("tm-dock") ? b : s).getBoundingClientRect(); drag = { id: e.pointerId, x: e.clientX, y: e.clientY, dx: e.clientX - r.left, dy: e.clientY - r.top, b: b }; }, true);
    D.addEventListener("pointermove", function (e) {
      var g = drag, s = X.se, A; if (!g || e.pointerId !== g.id || !s) return; if (!g.on) { if (Math.abs(e.clientX - g.x) + Math.abs(e.clientY - g.y) < 8) return; g.on = 1; I.hold = true; clearTimeout(moveT); try { g.b.setPointerCapture(g.id); } catch (x) { } s.classList.remove("tm-dock", "tm-mv"); s.classList.add("tm-drag"); pads(0, 0); s.style.right = "auto"; s.style.bottom = "auto"; }
      A = area(s); g.l = Math.max(A.l, Math.min(A.r - s.offsetWidth, e.clientX - g.dx)); g.t = Math.max(A.t, Math.min(A.b - s.offsetHeight, e.clientY - g.dy)); s.style.left = g.l + "px"; s.style.top = g.t + "px"; if (e.cancelable) e.preventDefault();
    });
    function drop(e) {
      var g = drag, s = X.se; if (!g || e.pointerId !== g.id) return; drag = null; if (!g.on) return; I.hold = false; X.moved = 1; setTimeout(function () { X.moved = 0; }, 350);
      if (s) { var A = area(s), h = s.offsetHeight, side = g.l + s.offsetWidth / 2 < (A.l + A.r) / 2 ? "l" : "r"; s.classList.remove("tm-drag"); keepPill({ s: side, y: Math.max(0, Math.min(1, (g.t - A.t) / Math.max(1, A.b - A.t - h))) }); lay(); } if (I.due) T.paint(I);
    }
    D.addEventListener("pointerup", drop); D.addEventListener("pointercancel", drop);
    /* without a finger: the arrow keys move it, always to a free place */
    I.el.addEventListener("keydown", function (e) {
      var b = e.target.closest && e.target.closest(".tm-p"), d = { ArrowUp: -1, ArrowDown: 1 }[e.key], sd = { ArrowLeft: "l", ArrowRight: "r" }[e.key], s = X.se; if (!b || !s || !d && !sd || e.altKey || e.ctrlKey || e.metaKey) return; e.preventDefault(); var p = pill(), A = area(s), z = p.m || !pz.full ? pz.min || [48, 48] : pz.full, y = s.classList.contains("tm-dock") ? A.b - z[1] : s.getBoundingClientRect().top;
      if (sd) { keepPill({ s: sd }); lay(); return; } var q = lay(function (v) { return d > 0 ? v >= y + 16 : v <= y - 16; }, { s: p.s, y: y + d * 24 }); if (q) keepPill({ s: q.s, y: Math.max(0, Math.min(1, (q.y - q.A.t) / Math.max(1, q.A.b - q.A.t - q.z[1]))) });
    });
    if (cfg.place === "pill" && W.addEventListener) { W.addEventListener("scroll", function () { scrolling = 1; again(170); }, { passive: true, capture: true }); I.el.addEventListener("click", function () { again(260); }); }
    if (W.addEventListener) W.addEventListener("resize", function () { keys(); if (X.se) { if (place() === "top") X.se.style.top = bar0() + "px"; again(80); } setTimeout(clearOf, 60); });
    if (W.visualViewport && W.visualViewport.addEventListener) W.visualViewport.addEventListener("resize", function () { keys(); setTimeout(function () { clearOf(); if (!X.kb) lay(); }, 60); });
    D.addEventListener("focusin", function (e) { X.foc = !!(e.target.closest && e.target.closest(".tm-p")); keys(); if (X.se && I.edit) setTimeout(function () { clearOf(); lay(); }, 120); }); D.addEventListener("focusout", function () { setTimeout(function () { var k = X.kb; keys(); if (k && !X.kb) lay(); }, 60); });
    /* the page was drawn again, wherever that came from: the strip gets its place before anybody sees it */
    if (W.MutationObserver) {
      new W.MutationObserver(function () { mark(); if (I.fd && X.se && place() === "pill") lay(); /* long parts fold after the strip got its place */ }).observe(I.el, { childList: true });
      /* a part opens or closes, by a tap or because something in it is looked for: other buttons stand under the pill now */
      if (cfg.place === "pill") new W.MutationObserver(function (L) { if (I.fd && X.se && L.some(function (r) { return r.target.nodeType === 1 && !X.se.contains(r.target); })) again(120); }).observe(I.el, { subtree: true, attributes: true, attributeFilter: ["class"] });
    }
    function draw() {
      var t = now(); [].forEach.call(I.el.querySelectorAll("[data-tme]"), function (n) { var e = K.L.filter(function (q) { return q.id === n.dataset.tme; })[0], k = e && tick(e, t); if (!k) return; if (n.textContent !== k[0]) n.textContent = k[0]; var c = "tm-c " + k[1]; if (n.parentNode.className !== c) n.parentNode.className = c; });
      var g = I.el.querySelector("[data-tmform]"); if (g && I.rec) { var s = clock(worked()), o = I.el.querySelector("[data-tmlab]"), l = w(X.rest ? "Time, paused" : "Time"); if (g.textContent !== s) g.textContent = s; if (o && o.textContent !== l) { o.textContent = l; g.parentNode.classList.toggle("tm-hold", !!X.rest); } } g = I.el.querySelector(".tm-p"); if (g) { var wc = "tm-p " + worst(t) + (X.rest ? " tm-hold" : ""); if (g.className !== wc) g.className = wc; }
      if (I.rec) [].forEach.call(I.el.querySelectorAll("[data-tmt]"), function (n) {
        var f = n.dataset.tmf, row = T.rowFor(I, n.closest("[data-row]")), x = X.f[f], tm = x && get(f, row), k = n.dataset.tmt, s; if (!tm) return;
        if (k === "up") { var e = ran(tm, t), box = n.closest("[data-tmbox]"); s = clock(e); if (box) { var c = "tm-now " + tint(x, e / 1000); if (box.className !== c) box.className = c; } } else if (k === "down") { s = clock(up(tm.due - t)); var r = n.closest(".tm-now") && n.closest(".tm-now").querySelector("[data-tmr]"); if (r) r.setAttribute("stroke-dasharray", (Math.max(0, Math.min(1, (tm.due - t) / (tm.sec * 1000))) * 119.4).toFixed(1) + " 200"); } else if (k === "hold") s = clock(t - tm.p[tm.p.length - 1][0]); else s = tm.i < tm.n ? clock(up(at(tm, tm.i) - t)) : "0:00";
        if (n.textContent !== s) n.textContent = s;
      });
    }

    /* ---------- the alarm on the screen ---------- */
    var AL = null, alT = 0, alSig = "", alSince = 0; X.ringing = function () { return !!AL; };
    function due() { var t = now(); return K.L.map(function (e) { var d = ringAt(e, t); return d ? { e: e, d: d } : null; }).filter(Boolean); }
    function alarm() {
      var R = due(), sig = R.map(function (r) { return r.e.id + "@" + r.d + "@" + (r.e.sn || 0); }).join(); if (sig === alSig) { if (AL) R.forEach(function (r) { var n = AL.querySelector('[data-tmago="' + r.e.id + '"]'); if (n) n.textContent = since(r.d); }); return; } alSig = sig; if (AL) { AL.remove(); AL = null; } if (!R.length) { clearInterval(alT); alT = 0; loud(false); try { if (W.navigator.vibrate) W.navigator.vibrate(0); } catch (e) { } return; }
      var was = D.activeElement; AL = D.createElement("div"); AL.className = "tm-al"; AL.setAttribute("role", "alertdialog"); AL.setAttribute("aria-modal", "true"); AL.setAttribute("aria-label", w("Time's up"));
      AL.innerHTML = '<div class="tm-alb">' + R.map(function (r) { var e = r.e, here = I.rec && I.rec.id === e.rid; return '<section data-tmal="' + esc(e.id) + '"><div class="tm-bell">' + ic("bell", 44) + "</div><h2>" + esc(w(e.t === "rep" ? "A check is due" : e.t === "sw" ? "Longer than the target" : "Time's up")) + '</h2><p class="tm-aln">' + esc(e.nm) + "</p>" + (e.msg ? "<p>" + esc(e.msg) + "</p>" : "") + '<p class="tm-als">' + (here || !e.ti ? "" : esc(e.ti) + "<br>") + esc(hhmm(r.d)) + ' <span data-tmago="' + esc(e.id) + '">' + since(r.d) + '</span></p><div class="tm-bs"><button type="button" class="tm-b pri big" data-al="ok">' + esc(w("OK")) + "</button>" + (e.snz ? '<button type="button" class="tm-b big" data-al="snz">' + esc(w("Snooze") + " " + e.snz + " " + w("min")) + "</button>" : "") + (here && I.view === "form" ? "" : '<button type="button" class="tm-b big" data-al="go">' + esc(w("Go to it")) + "</button>") + "</div></section>"; }).join("") + (R.some(function (r) { return r.e.snd && r.e.snd !== "none"; }) && !soundOn() && (W.AudioContext || W.webkitAudioContext) ? '<button type="button" class="tm-b" data-al="snd">' + ic("bell", 18) + esc(w("Turn the sound on")) + "</button>" : "") + "</div>";
      AL.addEventListener("click", function (ev) { unlock(); var b = ev.target.closest("[data-al]"); if (!b) return; if (b.dataset.al === "snd") { setTimeout(function () { b.remove(); noise(); }, 120); return; } var id = b.closest("[data-tmal]").dataset.tmal, r = R.filter(function (q) { return q.e.id === id; })[0]; if (b.dataset.al === "snz") hear(id, r.d, now() + r.e.snz * 60000); else hear(id, r.d, 0); try { if (was && was.isConnected) was.focus(); } catch (e) { } if (b.dataset.al === "go" || b.dataset.al === "ok" && r.e.t === "rep") X.go(id, r.e); });
      D.body.appendChild(AL); var ok = AL.querySelector('[data-al="ok"]'); if (ok) ok.focus(); alSince = now(); if (I.radio && !X.hushed) { X.hushed = 1; try { I.radio.quietWhile(function () { return !!AL; }); } catch (e) { } setTimeout(function () { X.hushed = 0; }, 1000); }
      clearInterval(alT); alT = setInterval(noise, 2200); noise();
    }
    function since(d) { var m = Math.floor((now() - d) / 60000); return m < 1 ? "" : "(" + (m < 120 ? m + " " + w("min") : clock(m * 60000).replace(/:00$/, "") + " h") + " " + w("ago") + ")"; }
    /* it sounds for five minutes. The notice stays until someone answers it */
    function noise() { if (!AL || now() - alSince > 300000) return; var R = due(), s = R.map(function (r) { return r.e.snd; }).filter(function (k) { return TONE[k]; })[0]; if (s) { loud(true); beep(s); } if (R.some(function (r) { return r.e.vib !== 0; })) try { if (W.navigator.vibrate) W.navigator.vibrate([400, 150, 400, 150, 400]); } catch (e) { } }
    function quiet() { alarm(); }
    /* answered: d is the moment it rang for. In the open record it goes with the record, in another one it is written there */
    function hear(id, d, sn) {
      var set = function (tm) { if (sn) { tm.sn = sn; tm.nsn = (tm.nsn || 0) + 1; } else { tm.sn = 0; tm.ack = tm.a ? 9e15 : Math.max(d, tm.ack || 0); } }, hit = false, t = now();
      each(function (f, row, x) { var tm = get(f, row); if (!tm || tm.id !== id) return; hit = true; set(tm); if (!sn && x.t === "wait") say(f, row, "ans", stamp(t)); I.rec.dirty = true; });
      var e = K.L.filter(function (q) { return q.id === id; })[0]; if (e) { e.sn = sn || 0; if (!sn) e.ack = e.t === "sw" ? 9e15 : Math.max(d, e.ack || 0); }
      if (hit) keep(); else if (e) { I.store.edit(e.rid, function (r) { find(r.data, id, function (o, f, tm) { set(tm); var n = !sn && X.f[f] && X.f[f].t === "wait" && (X.f[f].k || {}).ans; if (n) o[n] = stamp(t); }); }); if (!sn && e.t === "wait") K.L = K.L.filter(function (q) { return q !== e; }); kSave(); send(); } quiet(); if (I.view === "form") T.paint(I); else restrip();
    }
    function find(d, id, fn) { Object.keys(d || {}).forEach(function (k) { var v = d[k]; if (/_tm$/.test(k) && v && v.id === id) fn(d, k.slice(0, -3), v); else if (Array.isArray(v)) v.forEach(function (r) { if (r && typeof r === "object") Object.keys(r).forEach(function (q) { if (/_tm$/.test(q) && r[q] && r[q].id === id) fn(r, q.slice(0, -3), r[q]); }); }); }); }
    function hush(id) { K.L = K.L.filter(function (e) { return e.id !== id; }); kSave(); alarm(); }
    function restrip() { var s = I.el.querySelector(".tm-strip"), h = X.strip(); if (s) { if (h) s.outerHTML = h; else s.remove(); } else if (h) { var b = I.el.querySelector(".ta-bar,.ta-slim"); if (b) b.insertAdjacentHTML("afterend", h); } mark(true); }
    /* to the timer, wherever it is: the record, the page, the field */
    X.go = function (id, had) {
      var e = had || K.L.filter(function (q) { return q.id === id; })[0], there = function () { var hit = null; each(function (f, row) { var tm = get(f, row); if (tm && tm.id === id) hit = [f, row]; }); if (!hit) return; var x = X.f[hit[0]]; I.stack = T.path(I, x.t === "rep" ? x.g : hit[0]); T.paint(I); var c = [].filter.call(I.el.querySelectorAll('[data-tmc="' + hit[0] + '"]'), function (n) { var r = T.rowFor(I, n.closest("[data-row]")); return hit[1] ? r && r.r === hit[1].r : !r; })[0]; if (c && I.fd) I.fd.show(c); if (c && c.scrollIntoView) c.scrollIntoView({ block: "center" }); };
      var mineToo = false; each(function (f, row) { var tm = get(f, row); if (tm && tm.id === id) mineToo = true; }); if (mineToo) { I.view = "form"; there(); return Promise.resolve(); } if (!e) return Promise.resolve(); return (I.rec && !I.ro && I.view === "form" ? T.save(I) || Promise.resolve() : Promise.resolve()).then(function () { return T.open(I, e.rid); }).then(function () { if (I.rec && I.rec.id === e.rid) there(); });
    };

    /* ---------- how long the record and each stage take ----------
       One line for each stage, phone and arrival, so two people at one stage never overwrite each other. */
    function step() { var F = I.flow; return F && F.cfg && F.cfg.on ? { id: F.step || "", n: ((F.link && F.v ? F.v.flow.step : (F.cfg.steps || {})[F.cfg.first]) || {}).n || "" } : { id: "", n: "" }; }
    function arrived() { var F = I.flow; if (!F || !F.link || !F.v) return ""; var h = (F.v.log || []).filter(function (l) { return /^(routed|back|sent|given)$/.test(l.act); })[0]; return h ? h.at : ""; }
    function line() { if (!auto.k || !I.rec || I.ro) return null; var A = I.rec.data[auto.k.tm], s = step(), k = [s.id, K.dv, arrived()].join("|"); if (!A || typeof A !== "object") A = I.rec.data[auto.k.tm] = { rid: I.rec.id, v: {} }; if (!A.v[k]) A.v[k] = { s: s.id, n: s.n, p: I.user || "", a: arrived(), t0: now(), t1: now(), w: 0, c: 0 }; if (I.user) A.v[k].p = I.user; return A.v[k]; }
    /* Time counts while the app is open on the screen. A break longer than the limit doesn't, whether the phone was put away or the app lay open and nobody touched it: when nothing was
       touched for that long, the minutes since the last touch come off again and the timer says it's paused, until the next touch. A stopwatch that runs in this record, or a video that plays, is work. */
    function busy() { return K.L.some(function (e) { return e.t === "sw" && e.s === "run" && e.rid === I.rec.id; }) || [].some.call(D.querySelectorAll("video"), function (v) { return v.paused === false && !v.ended && !v.loop; }); }
    function beat() {
      if (!auto.k || !I.rec || I.ro || I.view !== "form" || D.hidden) return; var t = now(), l = line(), lim = (auto.gap || 300) * 1000, d = X.last ? t - X.last : 0; if (!l) return;
      if (!X.last) { l.c++; X.at = t; X.rest = X.run = 0; } else if (X.rest) { X.last = t; if (!busy()) return; wake(l, t); } else if (d > lim) { l.c++; l.w = Math.max(0, l.w - X.run); X.at = t; X.run = 0; } else if (d > 0) { l.w += d; X.run += d; }
      X.last = t; l.t1 = t; if (busy()) { X.at = t; X.run = 0; } else if (X.run > lim) { l.w = Math.max(0, l.w - X.run); l.t1 = X.at; X.run = 0; X.rest = 1; }
    }
    function wake(l, t) { X.rest = X.run = 0; X.at = X.last = l.t1 = t; l.c++; }
    /* somebody is there */
    function touch() { if (!auto.k || !I.rec || I.ro || I.view !== "form" || !X.last) return; var t = now(); if (!X.rest && t - X.at < 1000 && t >= X.at) return; beat(); var l = line(); if (!l) return; if (X.rest) { wake(l, t); draw(); } else { X.at = t; X.run = 0; } }
    X.touch = touch; if (auto.k) ["pointerdown", "pointermove", "keydown", "wheel", "touchmove", "input"].forEach(function (k) { D.addEventListener(k, touch, { passive: true, capture: true }); });
    function worked() { var l = I.rec && auto.k && I.rec.data[auto.k.tm]; if (!l) return 0; var m = line(); return m ? m.w : 0; }
    function total() {
      if (!auto.k || !I.rec) return; beat(); var d = I.rec.data, A = d[auto.k.tm]; if (!A) return; var L = Object.keys(A.v).map(function (k) { return A.v[k]; }).sort(function (a, b) { return a.t0 - b.t0; }), t0 = Math.min.apply(null, L.map(function (l) { return l.t0; })), t1 = Math.max.apply(null, L.map(function (l) { return l.t1; })), iso = function (t) { return t ? new Date(t).toISOString() : ""; };
      if (auto.form) { d[auto.k.s] = stamp(t0); d[auto.k.w] = String(Math.round(L.reduce(function (a, l) { return a + l.w; }, 0) / 1000)); d[auto.k.t] = String(Math.round((t1 - t0) / 1000)); }
      if (auto.stage && L.some(function (l) { return l.s; })) d[auto.k.g] = L.map(function (l) { return { StageId: l.s, Stage: l.n, Person: l.p, Arrived: l.a || "", Opened: iso(l.t0), Finished: iso(l.t1), Worked: String(Math.round(l.w / 1000)), Waited: l.a ? String(Math.max(0, Math.round((l.t0 - new Date(l.a)) / 1000))) : "", Visits: String(l.c) }; });
    }
    /* someone else saved the same record in the meantime: their lines and these are kept side by side */
    X.join = function (theirs) { if (!auto.k || !I.rec) return; var a = theirs && theirs[auto.k.tm], b = I.rec.data[auto.k.tm]; if (a && a.v) { if (!b || !b.v) I.rec.data[auto.k.tm] = cp(a); else Object.keys(a.v).forEach(function (k) { if (!b.v[k] || k.split("|")[1] !== K.dv) b.v[k] = cp(a.v[k]); }); } };

    /* ---------- before it is sent ---------- */
    X.before = function () {
      if (!I.rec) return Promise.resolve(false); catchUp(); var run = [], on = {}; each(function (f, row, x) { var tm = get(f, row); if (tm && (tm.s === "run" || tm.s === "pause")) { run.push([f, row, x, tm]); on[f] = 1; } else if (x.lock && closed(f, row) && (row || T.seen(I, f)) && !(row && T.unused(I, row.an, row.r))) run.push([f, row, x, null]); });
      if (!(I.flow && I.flow.skip()) && T.problems(I).some(function (p) { return !on[p.c.groupPath]; }) && !run.some(function (r) { return closed(r[0], r[1]); })) return Promise.resolve(true);
      var hand = !!(I.flow && I.flow.rule && I.flow.rule());
      return run.reduce(function (p, r) { return p.then(function (go) { if (!go) return false; var f = r[0], row = r[1], x = r[2], tm = r[3], n = name(f, row), t = now();
        if (x.t === "sw") return T.ask(I, w("Still running"), n + ": " + clock(ran(tm, t)), [w("Stop and go on")].concat(hand ? [w("Keep it running")] : [], [w("Go back")])).then(function (k) { if (k === 1) { A.stop(f, row, x, t); return true; } return hand && k === 2; });
        if (x.t === "rep") return T.ask(I, n, (tm.n - tm.i) + " " + w("checks still to come") + ".", [w("Stop the checks and go on"), w("Go back")]).then(function (k) { if (k !== 1) return false; ended(f, row, x, tm, true); return true; });
        var left = tm ? up(tm.due - now()) : 0; if (tm && left <= 0) { catchUp(); return true; } if (hand && tm && !x.lock || hand && tm && x.lock && !x.lock.page) { answer(f, row, stamp(tm.due)); return true; } /* the wait goes on at the next step */
        if (x.lock) return T.ask(I, w("Not over yet"), tm ? n + ": " + clock(left) + " " + w("left") : n + ". " + w("Start it first."), [w("Go back")].concat(x.lock.early === 0 ? [] : [w("Open early")])).then(function (k) { return k === 2 ? new Promise(function (res) { A.early(f, row, x, function () { res(false); }); }) : false; });
        return T.ask(I, w("Not over yet"), n + ": " + clock(left) + " " + w("left"), [w("Go back"), w("Send anyway")]).then(function (k) { if (k !== 2) return false; opened(f, row, tm, "Sent before the time was up", "left"); return true; });
      }); }, Promise.resolve(true)).then(function (go) { if (go) total(); return go; });
    };

    /* ---------- a locked phone or a closed app: the client's own Supabase sends a notification or a text ---------- */
    function away() { return !!(cfg.away && (K.away.sub || K.away.tel)); }
    function call(b) { var a = cfg.away; return W.fetch(a.helper, { method: "POST", headers: { "Content-Type": "text/plain" }, body: JSON.stringify(Object.assign({ token: a.token, form: a.form }, b)) }).then(function (r) { return r.json(); }); }
    /* what should be waiting at the server, and what is. t: seconds from now, so the phone's clock doesn't matter */
    function wants() { var t = now(), o = {}; if (!away()) return o; K.L.forEach(function (e) { if (!e.away || e.s !== "run") return; var put1 = function (d, n) { if (d > t - 1000 && !(e.ack >= d)) o[e.id + "-" + d] = { d: d, n: n }; }; if (e.t === "rep") { for (var j = 0, c = 0; j < e.n && c < 48; j++) { var d = at(e, j); if (d > t - 1000) { put1(d, e.nm); c++; } } } else if (e.due) put1(e.sn && e.sn > t ? e.sn : e.due, e.nm); }); return o; }
    var sendT = 0; function send() { if (!cfg.away || mem && !X.calls) return; clearTimeout(sendT); sendT = setTimeout(sendNow, 300); }
    function sendNow() {
      if (X.sending || !online()) return Promise.resolve(); var A1 = K.away, want = wants(), have = A1.have || {}, add = Object.keys(want).filter(function (k) { return !have[k] || Math.abs(have[k] - want[k].d) > 2000; }), del = Object.keys(have).filter(function (k) { return !want[k]; }); if (!add.length && !del.length) return Promise.resolve(); X.sending = 1; var t = now(), gone = del.filter(function (k) { return have[k] < t - 90000; }); /* those went out already */
      return call({ action: "alarms", set: add.map(function (k) { return { id: k, secs: Math.max(0, Math.round((want[k].d - t) / 1000)), name: want[k].n.slice(0, 80) }; }), drop: del.filter(function (k) { return gone.indexOf(k) < 0; }), app: I.A.cfg.name, url: W.location.href.replace(/[?#].*$/, ""), sub: A1.sub || null, tel: A1.tel || "", lang: I.lang }).then(function (j) {
        X.sending = 0; if (!j || !j.ok) throw new Error(j && j.error || "no"); A1.have = {}; Object.keys(want).forEach(function (k) { A1.have[k] = want[k].d; }); A1.err = ""; X.retry = 0; kSave(true); send();
      }).catch(function (e) { X.sending = 0; A1.err = String(e && e.message || e); X.retry = (X.retry || 0) + 1; if (X.retry === 1 && add.length) T.toast(I, w("The alert for a locked phone couldn't be set. Keep the app open."), 5000); if (X.retry < 6) setTimeout(sendNow, 20000 * X.retry); });
    }
    X.sendNow = sendNow;
    /* a tap on a notification comes back here; and a phone can drop or renew its notification address by itself, so the one kept is compared at every start */
    if (cfg.away && W.navigator && W.navigator.serviceWorker) try {
      W.navigator.serviceWorker.addEventListener("message", function (e) { var id = String(e && e.data && e.data.tm || "").replace(/[^a-z0-9]/g, ""); if (id && X.go) X.go(id); });
      if (K.away.sub && !mem) W.navigator.serviceWorker.ready.then(function (r) { return r.pushManager.getSubscription(); }).then(function (q) { var was = JSON.stringify(K.away.sub), is = q ? q.toJSON() : null; if (is && JSON.stringify(is) === was) return; if (is) K.away.sub = is; else delete K.away.sub; K.away.have = {}; kSave(true); if (is) send(); else restrip(); }).catch(function () { });
    } catch (e) { }
    function iphone() { var n = W.navigator || {}; return /iPhone|iPad|iPod/.test(n.userAgent || "") || n.platform === "MacIntel" && n.maxTouchPoints > 1; }
    function home() { return !!(W.navigator.standalone || W.matchMedia && W.matchMedia("(display-mode: standalone)").matches); }
    function awaySheet() {
      var a = cfg.away, can1 = "serviceWorker" in W.navigator && "PushManager" in W && "Notification" in W, no = W.Notification && Notification.permission === "denied", why = !can1 ? (iphone() && !home() ? "On an iPhone, first add this app to the home screen (Share, Add to Home Screen) and open it from there." : "This browser can't show notifications.") : no ? "This browser blocks notifications for the app. Allow them in the phone's settings." : "";
      var h = "<p>" + esc(w("With this app open, the alarm rings here.")) + " " + esc(w("A locked phone or a closed app needs a notification or a text. It needs a signal when the timer starts.")) + '</p><div class="tm-aw"><b>' + esc(w("Notifications on this phone")) + '</b><span data-aws="1">' + esc(w(K.away.sub ? "On" : "Off")) + "</span>" + (why ? '<p class="tm-h">' + esc(w(why)) + "</p>" : '<button type="button" class="tm-b sm" data-awp="1">' + esc(w(K.away.sub ? "Turn off" : "Turn on")) + "</button>") + "</div>" + (a.sms ? '<div class="tm-aw"><label for="tmTel"><b>' + esc(w("Text this number")) + '</b></label><input id="tmTel" type="tel" class="ta-in" autocomplete="tel" value="' + esc(K.away.tel || "") + '" placeholder="+1 312 555 0100"><p class="tm-h">' + esc(w("A text goes out one minute after the alarm, if nobody answers it here.")) + "</p></div>" : "") + '<p class="tm-h">' + esc(w("Don't rely on an alert alone where a missed time could hurt someone.")) + '</p><p class="tm-say" role="alert"></p>';
      var d = win(w("Alerts when the phone is locked"), h, [[w("Test the sound")], [w("OK"), 1]], function (n, d) {
        if (n === 0) { unlock(); setTimeout(function () { loud(true); beep("chime"); setTimeout(function () { if (!AL) loud(false); }, 1500); }, 100); return false; } var i = d.querySelector("#tmTel"); if (i) { var v = i.value.trim(); if (v && v.replace(/\D/g, "").length < 8) { d.querySelector(".tm-say").textContent = w("That isn't a phone number."); return n < 0 ? undefined : false; } if (v !== (K.away.tel || "")) { K.away.tel = v; K.away.have = {}; kSave(true); send(); T.paint(I); } }
      });
      d.addEventListener("click", function (e) { var b = e.target.closest("[data-awp]"); if (!b) return; b.disabled = true; (K.away.sub ? subOff() : subOn()).then(function () { b.disabled = false; b.textContent = w(K.away.sub ? "Turn off" : "Turn on"); d.querySelector("[data-aws]").textContent = w(K.away.sub ? "On" : "Off"); K.away.have = {}; kSave(true); send(); T.paint(I); }, function () { b.disabled = false; d.querySelector(".tm-say").textContent = w("Notifications couldn't be turned on."); }); });
    }
    function subOn() { return Promise.resolve(Notification.requestPermission()).then(function (p) { if (p !== "granted") throw new Error("no"); return call({ action: "alarmkey" }); }).then(function (j) { if (!j || !j.ok || !j.key) throw new Error("no key"); var s = atob(j.key.replace(/-/g, "+").replace(/_/g, "/")), k = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) k[i] = s.charCodeAt(i); return W.navigator.serviceWorker.ready.then(function (r) { return r.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: k }); }); }).then(function (s) { K.away.sub = JSON.parse(JSON.stringify(s)); }); }
    function subOff() { var end = function () { delete K.away.sub; }; return W.navigator.serviceWorker.ready.then(function (r) { return r.pushManager.getSubscription(); }).then(function (s) { return s ? s.unsubscribe() : 0; }).then(end, end); }
    /* a phone that sleeps can't ring here, so while someone waits the screen may stay on */
    function awake() { var p = cfg.awake || "short", t = now(), want = !D.hidden && p !== "never" && K.L.some(function (e) { if (e.s !== "run") return false; var d = e.t === "rep" ? (function () { var j = Math.floor((t - e.t0) / e.ev) + (e.fs ? 1 : 0); return j < e.n ? at(e, j) : 0; })() : e.due; return d && d > t && (p === "always" || d - t <= 900000); }); if (want && !X.wl && !X.wlb && W.navigator && W.navigator.wakeLock) { X.wlb = 1; W.navigator.wakeLock.request("screen").then(function (l) { X.wl = l; X.wlb = 0; l.addEventListener("release", function () { X.wl = null; }); }, function () { setTimeout(function () { X.wlb = 0; }, 60000); }); } if (!want && X.wl) { try { X.wl.release(); } catch (e) { } X.wl = null; } }

    /* ---------- taps ---------- */
    I.el.addEventListener("click", function (e) {
      var b = e.target.closest && e.target.closest("[data-tmb],[data-tmgo]"); if (!b) return; e.stopPropagation(); e.preventDefault(); if (b.dataset.tmb === "pill") { I.press = false; unlock(); if (!X.moved) X.small(); return; } if (I.edit) { I.press = true; try { I.edit.end(); } catch (x) { } } I.press = false; unlock();
      if (b.dataset.tmgo) { X.go(b.dataset.tmgo); return; } var a = b.dataset.tmb, f = b.dataset.tmf; if (a === "sound") { setTimeout(function () { beep("chime"); restrip(); }, 150); return; } if (a === "away") { awaySheet(); return; } if (!f || !I.rec || I.ro || !X.f[f] || !A[a]) return; A[a](f, T.rowFor(I, b.closest("[data-row]")), X.f[f]);
    }, true);
    X.tap = function (f, row) { var x = X.f[f]; if (x.t === "sw" && x.edit !== 0 && can(f) && String(store(row)[f] || "") !== "" && !/^(run|pause)$/.test((get(f, row) || {}).s)) A.edit(f, row, x); };
    X.act = function (a, f, row) { return A[a](f, row || null, X.f[f]); };

    /* ---------- once a second, and whenever the app comes back to the front ---------- */
    X.look = function () { /* a record was opened, or drawn again */ if (X.cur === I.rec) return; X.cur = I.rec; X.last = 0; if (I.ro) return; settle(); setTimeout(function () { if (X.cur === I.rec) X.tick(); }, 0); };
    X.tick = function () {
      guard(); if (I.view !== "form" || !I.rec) X.last = 0; beat(); var n = K.L.length, did = catchUp(); if (I.rec && !I.ro && I.view === "form") { var s0 = K.L.map(function (e) { return e.id + e.s; }).join(); list(); if (did) T.paint(I); else if (s0 !== K.L.map(function (e) { return e.id + e.s; }).join()) restrip(); }
      draw(); alarm(); awake(); if (cfg.place === "pill" && !scrolling && !((X.nt = (X.nt || 0) + 1) % 4) && !(X.open > Date.now())) lay(); Object.keys(X.f).forEach(function (f) { if (X.f[f].lock) { var c = closedNow(f); if (X.f[f]._c !== undefined && X.f[f]._c !== c) T.paint(I); X.f[f]._c = c; } });
    };
    function closedNow(f) { var o = ""; if (!I.rec) return o; each(function (g, row) { if (g === f) o += closed(f, row) ? 1 : 0; }); return o; }
    X.back0 = K.seen && now() < K.seen - 2000; if (!mem || I.opts.memory) X.ask().then(function () { X.back0 = false; });
    if (!X.manual) X.iv = setInterval(function () { X.tick(); }, 500);
    if (D.addEventListener) D.addEventListener("visibilitychange", function () { if (D.hidden) { beat(); if (I.rec && !I.ro && I.view === "form" && I.rec.dirty && (auto.k || K.L.some(function (e) { return e.rid === I.rec.id; }))) keep(); kSave(true); return; } X.ask(); X.tick(); touch(); });
    if (W.addEventListener) { W.addEventListener("online", function () { X.ask(); send(); }); W.addEventListener("pagehide", function () { kSave(true); }); if (!mem) W.addEventListener("storage", function (e) { if (e.key !== LS || !e.newValue) return; try { var o = JSON.parse(e.newValue), me = I.rec && !I.ro ? I.rec.id : ""; K.L = K.L.filter(function (q) { return q.rid === me; }).concat(o.L.filter(function (q) { return q.rid !== me; })); alarm(); restrip(); } catch (x) { } }); }
    /* a notification was tapped: #tm=<timer> */
    X.link = function () { var m = /^#tm=([a-z0-9]{6,20})/.exec(String(W.location && W.location.hash || "")); if (!m) return false; try { W.history.replaceState(null, "", W.location.pathname + W.location.search); } catch (e) { } return X.go(m[1]); };
    if (!mem) { setTimeout(X.link, 400); if (W.addEventListener) W.addEventListener("hashchange", X.link); }
    X.away = away; X.awaySheet = awaySheet; X.worked = worked; X.total = total; X.list = list; X.catchUp = catchUp; X.ringAt = ringAt; X.shift = shift; X.kept = function () { return K; }; return X;
  }
  /* what is sent and kept for good: the plain answers, without the working notes of the timers */
  function clean(d) { var o = {}; Object.keys(d || {}).forEach(function (k) { var v = d[k]; if (/_tm$/.test(k) && v && typeof v === "object") return; if (Array.isArray(v)) v = v.map(function (r) { if (!r || typeof r !== "object" || Array.isArray(r) || !Object.keys(r).some(function (q) { return /_tm$/.test(q) && r[q] && typeof r[q] === "object"; })) return r; var n = {}; Object.keys(r).forEach(function (q) { if (!(/_tm$/.test(q) && r[q] && typeof r[q] === "object")) n[q] = r[q]; }); return n; }); o[k] = v; }); return o; }
  return { attach: attach, clean: clean, clock: clock, secs: secs, beep: beep, unlock: unlock, TONE: TONE, ES: ES, FR: FR };
})(typeof window !== "undefined" ? window : globalThis);
if (typeof module !== "undefined") module.exports = TABWATCH;
