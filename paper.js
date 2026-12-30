/* Choix d'impression (note 15) : « 1 page à taille réelle (vidéoprojection ou grand format) » ou « Pages à assembler » (+ format A4 / Letter, sans présélection).
   Le bloc est fabriqué ici (PRINT.build) et placé par etapes.js sous la marge de couture ; il pilote les boutons de téléchargement et transmet le format aux
   générateurs PDF. Choix et format sont mémorisés (stockage local). Le PDF d'une page n'est pas concerné par le format. Les calculs restent en cm. */
(function () {
  'use strict';
  var EN = (document.documentElement.lang || 'fr').toLowerCase().indexOf('en') === 0, KEY = 'paper_size';
  var MKEY = 'print_mode';
  /* Format présélectionné (note 23) : 1. choix mémorisé ; 2. fuseau horaire ; 3. langue du navigateur. L'utilisateur peut toujours changer ; seul son choix est mémorisé. */
  var A4_AMERICA = /^America\/(Argentina\/|Buenos_Aires|Cordoba|Catamarca|Jujuy|Mendoza|Rosario|Sao_Paulo|Bahia|Belem|Boa_Vista|Campo_Grande|Cuiaba|Eirunepe|Fortaleza|Maceio|Manaus|Noronha|Porto_Velho|Recife|Rio_Branco|Santarem|Araguaina|Montevideo|Asuncion|La_Paz|Lima|Guayaquil|Guyana|Paramaribo|Cayenne|Martinique|Guadeloupe|St_Barthelemy|Marigot|Miquelon|Nuuk|Godthab|Danmarkshavn|Scoresbysund|Thule|Havana)/;
  var LETTER_LANG = /^(en-us|en-ca|en-ph|fr-ca|es-us|es-mx|es-co|es-cl|es-ve|es-cr|es-gt|es-pa|es-do|es-pr|es-sv|es-hn|es-ni|fil)(-|$)/;
  function detect() {
    var tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    if (tz) { if (/^America\//.test(tz)) return A4_AMERICA.test(tz) ? 'a4' : 'letter'; if (tz === 'Pacific/Honolulu' || tz === 'Asia/Manila') return 'letter'; return 'a4'; }
    var l = ((navigator.languages && navigator.languages[0]) || navigator.language || '').toLowerCase();
    return LETTER_LANG.test(l) ? 'letter' : 'a4';
  }
  function get() { try { var v = localStorage.getItem(KEY); if (v === 'a4' || v === 'letter') return v; } catch (e) {} return detect(); }
  function getMode() { try { var v = localStorage.getItem(MKEY); if (v === 'one' || v === 'tile') return v; } catch (e) {} return 'tile'; }
  var cur = get(), mode = getMode();
  window.PAPER_CHOICE = cur; window.PRINT_MODE = mode;
  var FACT = 50.8 / 50; // le carré de contrôle de la page Letter fait 2 in = 50,8 mm
  /* injecte le format dans les appels aux générateurs */
  function wrap(obj, name) {
    if (!obj || !obj[name] || obj[name].__paper) return;
    var o = obj[name];
    var w = function (a, b, c) {
      var opts = (name === 'layout') ? null : Object.assign({}, b || {});
      if (name === 'layout') { if (obj.setPaper) obj.setPaper(window.PAPER_CHOICE); return o.apply(this, arguments); }
      if (!opts.paper) opts.paper = window.PAPER_CHOICE;
      /* PDF 1 page des grandes pièces : le récapitulatif (page 2) ajoute les petites pièces choisies, avec leurs dimensions */
      if (name === 'build' && opts.single && opts.recap && !opts.recap.noSm && window.WZ_SMALLS_NOW) { try { var sr = window.WZ_SMALLS_NOW(); if (sr.length) opts.recap = Object.assign({}, opts.recap, { params: (opts.recap.params || []).concat(sr) }); } catch (e) { } }
      if (opts.paper === 'letter' && opts.title && !opts.single) opts.title = String(opts.title).replace(/\bA4\b/g, 'Letter');
      if (opts.paper === 'letter' && !opts.single && !opts.proj && opts.scale && opts.scale > 0.5 && opts.scale < 2) { opts.scale = opts.scale * FACT; if (Math.abs(opts.scale - 1) < 1e-6) opts.scale = 1; }
      return o.call(this, a, opts, c);
    };
    w.__paper = true; obj[name] = w;
  }
  function install() {
    if (window.PatternPDF) { wrap(window.PatternPDF, 'build'); wrap(window.PatternPDF, 'layout'); }
    if (window.PatternSheet) { wrap(window.PatternSheet, 'build'); wrap(window.PatternSheet, 'count'); wrap(window.PatternSheet, 'plan'); }
  }
  install();
  document.addEventListener('DOMContentLoaded', install);
  window.addEventListener('load', install);

  var T = EN
    ? { lab: 'Format', a4: 'A4', letter: 'Letter (US, Canada)', none: '— choose A4 or Letter —', hint: '(leave %v if exact)', title: 'Print option', one: '1 full-size page (projector or large format)', tile: 'Pages to assemble', need: 'Choose the paper size first (A4 or Letter).',
        how: '<a href="videoprojection.html"><u>How to project?</u></a> This PDF can also be printed as is in <b>large format</b> (plotter, on roll paper) by a <a href="imprimer.html#large-format"><u>print service</u></a>.' }
    : { lab: 'Format', a4: 'A4', letter: 'Letter (États-Unis, Canada)', none: '— choisissez A4 ou Letter —', hint: '(laisser %v si exact)', title: 'Choix d’impression', one: '1 page à taille réelle (vidéoprojection ou grand format)', tile: 'Pages à assembler', need: 'Choisissez d’abord le format (A4 ou Letter).',
        how: '<a href="videoprojection.html"><u>Comment projeter\u00a0?</u></a> Ce PDF peut aussi être imprimé tel quel en <b>grand format</b> (traceur, sur rouleau) par un <a href="imprimer.html#grand-format"><u>service d’impression</u></a>.' };
  window.PRINT_T = T;
  var nodes = []; // {n: nœud texte, t: texte d'origine}
  function pn() { return cur === 'letter' ? 'Letter' : 'A4'; }
  function collect(el) {
    var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) if (/\bA4\b/.test(n.nodeValue) && !(n.parentNode && n.parentNode.nodeName === 'OPTION') && !nodes.some(function (x) { return x.n === n; })) nodes.push({ n: n, t: n.nodeValue });
  }
  function meas() { return document.getElementById('v_meas'); }
  function applyMeas(prev) {
    var m = meas(); if (!m) return;
    var inch = parseFloat(m.max) < 10, was = inch ? (prev === 'letter' ? '2' : '1.97') : (prev === 'letter' ? '50.8' : '50'), now = inch ? (cur === 'letter' ? '2' : '1.97') : (cur === 'letter' ? '50.8' : '50');
    var vv = parseFloat(m.value);
    if (vv === parseFloat(was) || (arguments[1] === 'norm' && (vv === 50 || vv === 50.8 || vv === 2 || vv === 1.97))) { m.value = now; m.dispatchEvent(new Event('input', { bubbles: true })); }
    if (!inch) m.step = '0.1';
    var lab = document.querySelector('label[for=v_meas] small');
    if (lab && !inch) lab.textContent = T.hint.replace('%v', cur === 'letter' ? (EN ? '50.8' : '50,8') : '50');
  }
  function gated() { return mode === 'tile' && !cur; }   /* « Pages à assembler » sans format : téléchargements inactifs */
  function render() {
    nodes.forEach(function (x) { x.n.nodeValue = x.t.replace(/\bA4\b/g, pn()); });
    document.querySelectorAll('select.paper-sel').forEach(function (s) { s.value = cur; });
  }
  /* boutons de téléchargement : « pages à assembler » (#dl, .cdl) ou « 1 page » (#dl1, .cdl1) ; un seul est visible */
  function showBtn(b, on) { b.hidden = !on; var p = b.closest('p'); if (p) p.hidden = !on && p.querySelectorAll('button:not([hidden])').length === 0; }
  function need(b) {
    var p = b.closest('p') || b, n = p.nextElementSibling;
    if (!n || !n.classList.contains('pc-need')) { n = document.createElement('p'); n.className = 'pc-need'; n.setAttribute('role', 'status'); n.textContent = T.need; p.parentNode.insertBefore(n, p.nextSibling); }
    return n;
  }
  function apply() {
    document.querySelectorAll('.print-choice').forEach(function (bx) {
      [].forEach.call(bx.querySelectorAll('input[name="pc-mode"]'), function (r) { r.checked = r.value === mode; });
      bx.querySelector('.pc-fmt').hidden = mode !== 'tile'; bx.querySelector('.pc-one').hidden = mode !== 'one';
    });
    document.querySelectorAll('#dl, .cdl').forEach(function (b) {
      if (!b.__gate) {   /* les pages (dés)activent le bouton à chaque calcul : on garde leur état et on y ajoute le blocage « sans format » */
        b.__gate = true; b.__own = b.disabled;
        Object.defineProperty(b, 'disabled', { configurable: true, get: function () { return this.hasAttribute('disabled'); }, set: function (v) { this.__own = !!v; this.toggleAttribute('disabled', !!v || gated()); } });
      }
      b.toggleAttribute('disabled', !!b.__own || gated());
      showBtn(b, mode === 'tile'); var n = need(b); n.hidden = !(mode === 'tile' && gated()); });
    document.querySelectorAll('#dl1, .cdl1').forEach(function (b) { showBtn(b, mode === 'one'); });
    document.querySelectorAll('select.paper-sel').forEach(function (s) { s.value = cur; });
    document.dispatchEvent(new CustomEvent('printchange', { detail: { mode: mode, paper: cur } }));
  }
  function change(v) {
    var prev = cur; cur = v; window.PAPER_CHOICE = v;
    try { if (v) localStorage.setItem(KEY, v); } catch (e) {}
    render(); if (v) applyMeas(prev || 'a4'); apply();
    document.dispatchEvent(new CustomEvent('paperchange', { detail: v }));
  }
  function setMode(m) { mode = m; window.PRINT_MODE = m; try { localStorage.setItem(MKEY, m); } catch (e) {} apply(); }
  var seq = 0;
  /* le bloc « Choix d'impression » (placé par etapes.js) */
  function build() {
    var id = 'pc' + (++seq) + Math.random().toString(36).slice(2, 6), bx = document.createElement('div'); bx.className = 'print-choice';
    bx.innerHTML = '<h3>' + T.title + '</h3>' +
      '<div class="pc-opt"><label><input type="radio" name="pc-mode' + id + '" value="one"> <span>' + T.one + '</span></label><p class="pc-one vp-how" hidden>' + T.how + '</p></div>' +
      '<div class="pc-opt"><label><input type="radio" name="pc-mode' + id + '" value="tile"> <span>' + T.tile + '</span></label>' +
      '<p class="paper-line pc-fmt"><label for="' + id + '">' + T.lab + (EN ? ':' : '\u00a0:') + ' </label><select class="paper-sel" id="' + id + '"><option value="">' + T.none + '</option><option value="a4">' + T.a4 + '</option><option value="letter">' + T.letter + '</option></select></p></div>';
    [].forEach.call(bx.querySelectorAll('input[type=radio]'), function (r) { r.name = 'pc-mode'; r.addEventListener('change', function () { if (r.checked) setMode(r.value); }); });
    bx.querySelector('select').addEventListener('change', function () { change(this.value); });
    collect(bx);
    setTimeout(function () { apply(); }, 0);
    return bx;
  }

  /* note 84 : message d'information après téléchargement (style neutre, jamais rouge) ; effacé dès qu'un réglage change */
  var M = EN ? { one: 'Pattern downloaded: 1 full-size page, followed by the summary.', tile: 'Pattern downloaded: %N %P pages to assemble.', tile1: 'Pattern downloaded: 1 %P page.' }
             : { one: 'Patron téléchargé\u00a0: 1 page à taille réelle, suivie du récapitulatif.', tile: 'Patron téléchargé\u00a0: %N pages %P à assembler.', tile1: 'Patron téléchargé\u00a0: 1 page %P.' };
  var okText = null;
  function msgEl() { return document.getElementById('msg') || document.querySelector('.cmsg'); }
  function done(res, single) {
    var el = msgEl(); if (!el) return;
    var P = window.PAPER_CHOICE === 'letter' ? 'Letter' : 'A4', n = (res && (res.sheets != null ? res.sheets : res.pages)) || 1;
    var t = single ? M.one : (n > 1 ? M.tile : M.tile1).replace('%N', n).replace('%P', P);
    var w = (res && res.warnings) || []; if (w.length) t += ' ' + w.join(' ');
    el.classList.add('ok'); okText = t; el.textContent = t;
  }
  function clearMsg() { var el = msgEl(); if (el && el.classList.contains('ok')) { el.classList.remove('ok'); okText = null; el.textContent = ''; } }
  ['input', 'change'].forEach(function (ev) { document.addEventListener(ev, clearMsg, true); });
  document.addEventListener('printchange', clearMsg); document.addEventListener('paperchange', clearMsg);
  /* un texte posé par la page (erreur) retire le style neutre */
  function watch() { var el = msgEl(); if (!el || el.__w) return; el.__w = 1; new MutationObserver(function () { if (el.classList.contains('ok') && el.textContent !== okText) el.classList.remove('ok'); }).observe(el, { childList: true, characterData: true, subtree: true }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watch); else watch();
  window.PRINT = { build: build, apply: apply, gated: gated, done: done, mode: function () { return mode; }, paper: function () { return cur; } };
  function ui() {
    collect(document.querySelector('main') || document.body);
    render(); apply(); applyMeas(cur || 'a4', 'norm'); setTimeout(function () { applyMeas(cur || 'a4', 'norm'); apply(); }, 600); window.addEventListener('load', function () { applyMeas(cur || 'a4', 'norm'); apply(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ui); else ui();
})();
