/* Unités : cm / pouces (in).
   Le patron calcule toujours en cm : le champ d'origine (id v_…) garde la valeur exacte en cm, sans arrondi.
   En mode « pouces », un champ de saisie supplémentaire (classe uin) affiche et reçoit des pouces (fractions ¼ ½ ¾, ou huitièmes sous 2 in) ;
   chaque saisie est convertie une seule fois (× 2,54) dans le champ d'origine. */
(function () {
  'use strict';
  var K = 2.54, LANG = (document.documentElement.lang || 'fr').toLowerCase(), EN = LANG.indexOf('en') === 0, KEY = 'units_pref';
  var FR8 = ['', '⅛', '¼', '⅜', '½', '⅝', '¾', '⅞'];
  var T = EN ? { lab: 'Units', cm: 'cm', inch: 'in' } : { lab: 'Unités', cm: 'cm', inch: 'pouces' };

  var FIXED = document.documentElement.getAttribute('data-units'); if (FIXED !== 'cm' && FIXED !== 'in') FIXED = null;   /* note 98 : page à unité imposée (école des poches) : ni menu « Unités », ni mémorisation */
  function pref() {
    if (FIXED) return FIXED;
    try { var v = localStorage.getItem(KEY); if (v === 'cm' || v === 'in') return v; } catch (e) {}
    var l = ((navigator.languages && navigator.languages[0]) || navigator.language || '').toLowerCase();
    return (EN && l === 'en-us') ? 'in' : 'cm';
  }
  var mode = pref();

  /* ---------- conversions ---------- */
  function stepFor(inch) { return Math.abs(inch) < 2 ? 1 / 8 : 1 / 4; }
  function fracStr(x, st) { // x en pouces, déjà multiple de st
    if (x < -1e-9) return '-' + fracStr(-x, st);
    var n = Math.floor(x + 1e-9), f = Math.round((x - n) / (1 / 8));
    if (f === 8) { n++; f = 0; }
    var s = f ? FR8[f] : '';
    if (n === 0 && s) return s;
    return n + (s ? ' ' + s : '');
  }
  function fmtIn(inch) { var st = stepFor(inch), r = Math.round(inch / st) * st; return fracStr(r, st); }
  function fmtCm(cm) { var c = parseFloat(String(cm).replace(',', '.')); return isNaN(c) ? '' : fmtIn(c / K); }
  function inwardLo(cm) { var i = cm / K, st = stepFor(i); return fracStr(Math.ceil(i / st - 1e-9) * st, st); }
  function inwardHi(cm) { var i = cm / K, st = stepFor(i); return fracStr(Math.floor(i / st + 1e-9) * st, st); }
  var UF = { '⅛': 1 / 8, '¼': 1 / 4, '⅜': 3 / 8, '½': 1 / 2, '⅝': 5 / 8, '¾': 3 / 4, '⅞': 7 / 8 };
  function parseIn(s) { // → pouces (nombre) ou null
    s = String(s).trim().replace(',', '.'); if (!s) return null;
    var sign = 1; if (s.charAt(0) === '-') { sign = -1; s = s.slice(1).trim(); }
    var tot = 0, ok = false, m;
    s = s.replace(/[⅛¼⅜½⅝¾⅞]/g, function (c) { return ' ' + UF[c] + ' '; });
    s = s.replace(/-/g, ' ');
    var parts = s.split(/\s+/).filter(Boolean);
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i];
      if ((m = /^(\d+)\/(\d+)$/.exec(p))) { if (+m[2] === 0) return null; tot += +m[1] / +m[2]; ok = true; }
      else if (/^\d*\.?\d+$/.test(p) || /^\d+\.$/.test(p)) { tot += parseFloat(p); ok = true; }
      else return null;
    }
    return ok ? sign * tot : null;
  }

  /* carré de contrôle : le champ reste en mm ; en pouces on affiche des décimales (2 in = 50,8 mm ; 50 mm = 1,97 in) */
  var MM = 25.4;
  function fmtMmIn(mm) { var x = parseFloat(String(mm).replace(',', '.')); if (isNaN(x)) return ''; var t = String(Math.round(x / MM * 100) / 100); return EN ? t : t.replace('.', ','); }

  /* ---------- textes (aide, messages) ---------- */
  var NUM = '((?:(?<!\\d)[-\u2212+])?\\d+(?:[.,]\\d+)?)';   /* signe : trait d'union, moins typographique (\u2212) ou plus */
  function n(x) { return parseFloat(String(x).replace('\u2212', '-').replace('+', '').replace(',', '.')); }
  function sg(orig, conv) { orig = String(orig); conv = String(conv); if (orig.charAt(0) === '+' && conv.charAt(0) !== '-') return '+' + conv; if (orig.charAt(0) === '\u2212') return conv.replace(/^-/, '\u2212'); return conv; }
  function convertHint(str) { // plages : arrondi vers l'intérieur ; autres valeurs : arrondi au pas d'affichage
    var re = new RegExp(NUM + '\\s*(to|à|and|et)\\s*' + NUM + '\\s*cm\\b', 'g');
    str = str.replace(re, function (_, a, w, b) { return sg(a, inwardLo(n(a))) + ' ' + w + ' ' + sg(b, inwardHi(n(b))) + ' in'; });
    str = str.replace(new RegExp('(' + NUM + '(?:\\s*[×x]\\s*' + NUM + ')+)\\s*cm\\b', 'g'), function (_, list) { return list.split(/\s*[×x]\s*/).map(function (v) { return fmtCm(n(v)); }).join(' × ') + ' in'; });
    return str.replace(new RegExp(NUM + '\\s*cm\\b', 'g'), function (_, a) { return fmtCm(n(a)) + ' in'; });
  }
  function convertMsg(str) {
    var re = new RegExp(NUM + '\\s*(to|à|and|et)\\s*' + NUM + '\\s*cm\\b', 'g');
    str = str.replace(re, function (_, a, w, b) { return sg(a, inwardLo(n(a))) + ' ' + w + ' ' + sg(b, inwardHi(n(b))) + ' in'; });
    str = str.replace(new RegExp('(' + NUM + '(?:\\s*[×x]\\s*' + NUM + ')+)\\s*cm\\b', 'g'), function (_, list) { return list.split(/\s*[×x]\s*/).map(function (v) { return fmtCm(n(v)); }).join(' × ') + ' in'; });
    return str.replace(new RegExp(NUM + '\\s*cm\\b', 'g'), function (_, a) { return fmtCm(n(a)) + ' in'; });
  }

  /* ---------- champs ---------- */
  var fields = []; // {real, shadow, u, hint, hintOrig}
  function isCmField(inp) {
    if (!inp || inp.type !== 'number' || !/^v_/.test(inp.id) || inp.id === 'v_meas') return false;
    var u = inp.nextElementSibling; return !!(u && u.classList.contains('u') && u.textContent.trim() === 'cm');
  }
  var proto = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
  function refresh(f) {
    if (mode !== 'in') return;
    if (document.activeElement === f.shadow) return;
    f.shadow.value = f.mm ? fmtMmIn(proto.get.call(f.real)) : fmtCm(proto.get.call(f.real));
    f.shadow.classList.toggle('bad', f.real.classList.contains('bad'));
  }
  function setup(real, mm) {
    if (real.__uin) return; real.__uin = true;
    var u = real.nextElementSibling, sh = document.createElement('input');
    sh.type = 'text'; sh.className = 'uin'; sh.setAttribute('inputmode', 'decimal'); sh.setAttribute('autocomplete', 'off');
    sh.setAttribute('aria-label', (document.querySelector('label[for="' + real.id + '"]') || {}).textContent || real.id);
    sh.style.display = 'none'; sh.id = 'ui_' + real.id.slice(2);
    real.parentNode.insertBefore(sh, real.nextSibling);
    var fld = real.closest('.fld'), hint = fld && fld.querySelector('small.hint');
    var f = { real: real, shadow: sh, u: u, hint: hint, hintOrig: hint ? hint.innerHTML : '', mm: !!mm };
    fields.push(f);
    Object.defineProperty(real, 'value', { get: function () { return proto.get.call(this); }, set: function (v) { proto.set.call(this, v); refresh(f); }, configurable: true });
    sh.addEventListener('input', function () {
      var i = parseIn(sh.value);
      if (i === null) { proto.set.call(real, ''); }
      else { proto.set.call(real, mm ? String(Math.round(i * MM * 1000) / 1000) : String(Math.round(i * K * 1e6) / 1e6)); }
      real.dispatchEvent(new Event('input', { bubbles: true }));
    });
    sh.addEventListener('blur', function () { var i = parseIn(sh.value); if (i !== null) sh.value = mm ? fmtMmIn(i * MM) : fmtIn(i); });
    try { new MutationObserver(function () { sh.classList.toggle('bad', real.classList.contains('bad')); }).observe(real, { attributes: true, attributeFilter: ['class'] }); } catch (e) {}
    var lab = document.querySelector('label[for="' + real.id + '"]'); if (lab) lab.addEventListener('click', function (ev) { if (mode === 'in') { ev.preventDefault(); sh.focus(); } });
  }
  /* note 90 : l'aide « maximum 4 cm » de l'assistant (span .wz-rg) suit l'unité choisie */
  function convAid() { document.querySelectorAll('.wz-aid .wz-rg').forEach(function (s) { if (s.dataset.o === undefined) { if (!/\bcm\b/.test(s.textContent)) return; s.dataset.o = s.textContent; } s.textContent = mode === 'in' ? convertHint(s.dataset.o) : s.dataset.o; }); }
  function applyMode(noRedraw) {
    fields.forEach(function (f) {
      var inch = mode === 'in';
      f.real.style.display = inch ? 'none' : ''; f.shadow.style.display = inch ? '' : 'none';
      if (f.u) f.u.textContent = inch ? 'in' : (f.mm ? 'mm' : 'cm');
      if (f.hint) f.hint.innerHTML = inch ? convertHint(f.hintOrig) : f.hintOrig;
      if (inch) { f.shadow.value = f.mm ? fmtMmIn(proto.get.call(f.real)) : fmtCm(proto.get.call(f.real)); }
    });
    measTexts(); convAid();
    var sel = document.querySelectorAll('select.units-sel'); sel.forEach(function (s) { s.value = mode; });
    document.querySelectorAll('.err, .frac').forEach(fixErr);
    document.querySelectorAll('#wz-stat option').forEach(function (o) {
      if (!o.value) return;
      if (o.dataset.o === undefined) o.dataset.o = o.textContent;
      o.textContent = mode === 'in' ? o.dataset.o.replace(/\((\d+(?:[.,]\d+)?) cm\)/, function (_, a) { return '(' + fmtCm(a) + ' in)'; }) : o.dataset.o;
    });
    applyTables(); cotesNote();
    watchSvg(); document.querySelectorAll('main svg').forEach(fixSvg);
    if (!noRedraw && fields[0]) { fields[0].real.dispatchEvent(new Event('input', { bubbles: true })); }
  }
  /* note 101 : la note sous les dessins (« Dimensions in cm… ») suit l'unité choisie */
  function cotesNote() {
    document.querySelectorAll('main small').forEach(function (s) {
      if (s.dataset.o === undefined) { if (!/^(Dimensions in cm|Cotes en cm)/.test(s.textContent)) return; s.dataset.o = s.textContent; }
      s.textContent = mode === 'in' ? s.dataset.o.replace(/^Dimensions in cm/, 'Dimensions in inches').replace(/^Cotes en cm/, 'Cotes en pouces') : s.dataset.o;
    });
  }
  var measOrig = null;
  function measTexts() {
    var m = document.getElementById('v_meas'); if (!m || !m.__uin || !m.__uin) return;
    var lab = document.querySelector('label[for="v_meas"] small'), row = m.closest('.row'), help = row && row.nextElementSibling;
    if (help && help.tagName !== 'SMALL') help = null;
    if (!measOrig) measOrig = { help: help ? help.innerHTML : '' };
    var ps = document.querySelector('select.paper-sel'), letter = (window.PAPER_CHOICE || (ps && ps.value)) === 'letter', inch = mode === 'in';
    if (lab) {
      var v = inch ? (letter ? '2' : (EN ? '1.97' : '1,97')) : (letter ? (EN ? '50.8' : '50,8') : '50');
      lab.textContent = EN ? '(leave ' + v + ' if exact)' : '(laisser ' + v + ' si exact)';
    }
    if (help) help.innerHTML = inch ? measOrig.help.replace(/(\d+(?:[.,]\d+)?)\s*mm/, '1 7/8 in') : measOrig.help;
  }
  document.addEventListener('paperchange', function () { setTimeout(measTexts, 0); });
  function fixErr(e) { if (mode === 'in' && /cm\b/.test(e.textContent)) { var t = convertMsg(e.textContent); if (t !== e.textContent) e.textContent = t; } }
  function watchErrors() {
    document.querySelectorAll('.err, .frac').forEach(function (e) {
      try { new MutationObserver(function () { fixErr(e); }).observe(e, { childList: true, characterData: true, subtree: true }); } catch (x) {}
    });
  }
  /* étiquettes de cotes dans les schémas (SVG) */
  var svgBusy = false;
  function fixSvg(svg) {
    if (mode !== 'in' || svgBusy) return;
    svgBusy = true;
    try {
      svg.querySelectorAll('text, tspan').forEach(function (t) {
        if (t.children.length && t.tagName.toLowerCase() === 'text' && t.querySelector('tspan')) return;
        var v = t.textContent; if (/\bcm\b/.test(v)) t.textContent = convertMsg(v);
      });
    } finally { svgBusy = false; }
  }
  function watchSvg() {
    document.querySelectorAll('main svg').forEach(function (sv) {
      if (sv.__uw) return; sv.__uw = true;
      try { new MutationObserver(function () { fixSvg(sv); }).observe(sv, { childList: true, subtree: true, characterData: true }); } catch (x) {}
      fixSvg(sv);
    });
  }
  /* tableaux de tailles standard */
  var tables = [];
  function setupTables() {
    document.querySelectorAll('table.tstd').forEach(function (t) {
      if (t.__ut) return; t.__ut = true;
      var cap = t.querySelector('caption'), cells = [];
      var hs = Array.prototype.slice.call(t.querySelectorAll('thead th')).map(function (h) { return h.textContent; });
      t.querySelectorAll('tbody tr').forEach(function (tr) {
        Array.prototype.slice.call(tr.children).forEach(function (td, i) { if (i >= 1 && !/UK|US/.test(hs[i] || '')) cells.push({ td: td, o: td.textContent }); });
      });
      tables.push({ t: t, cap: cap, capO: cap ? cap.textContent : '', cells: cells });
    });
  }
  function applyTables() {
    tables.forEach(function (x) {
      var inch = mode === 'in';
      if (x.cap) x.cap.textContent = inch ? x.capO.replace(/\(cm\)/, '(in)') : x.capO;
      x.cells.forEach(function (c) { c.td.textContent = inch ? fmtCm(c.o) : c.o; });
    });
  }
  function selector(first) {
    if (FIXED) return;
    if (first.tagName === 'TABLE') {
      var w = first.parentNode, pp = document.createElement('p'), idt = 'units' + Math.random().toString(36).slice(2, 7);
      pp.className = 'units-line'; pp.style.cssText = 'margin:.4em 0 .8em';
      pp.innerHTML = '<label for="' + idt + '">' + T.lab + (EN ? ': ' : '\u00a0: ') + '</label><select class="units-sel" id="' + idt + '"><option value="cm">' + T.cm + '</option><option value="in">' + T.inch + '</option></select>';
      w.parentNode.insertBefore(pp, w);
      pp.querySelector('select').addEventListener('change', function () { setMode(this.value); });
      return;
    }
    var host = first.closest('.wz-step') || first.closest('form') || first.parentNode;
    var p = document.createElement('p'); p.className = 'units-line'; p.style.cssText = 'margin:.4em 0 .8em';
    var id = 'units' + Math.random().toString(36).slice(2, 7);
    p.innerHTML = '<label for="' + id + '">' + T.lab + (EN ? ': ' : '\u00a0: ') + '</label><select class="units-sel" id="' + id + '"><option value="cm">' + T.cm + '</option><option value="in">' + T.inch + '</option></select>';
    var vb = document.getElementById('vars');
    if (vb && vb.contains(first) && vb.parentNode) { vb.parentNode.insertBefore(p, vb); p.querySelector('select').addEventListener('change', function () { setMode(this.value); }); return; }
    var h = host.querySelector('h2'); if (h && h.parentNode === host) host.insertBefore(p, h.nextSibling); else host.insertBefore(p, host.firstChild);
    p.querySelector('select').addEventListener('change', function () { setMode(this.value); });
  }
  function setMode(m) {
    mode = m; if (!FIXED) try { localStorage.setItem(KEY, m); } catch (e) {}
    applyMode(); document.dispatchEvent(new CustomEvent('unitschange', { detail: m }));
  }
  function init() {
    var list = Array.prototype.slice.call(document.querySelectorAll('input[id^="v_"]')).filter(isCmField);
    setupTables();
    if (!list.length) {
      if (!tables.length) return;
      selector(tables[0].t); applyMode(true); return;
    }
    list.forEach(function (i) { setup(i); });
    var mq = document.getElementById('v_meas'); if (mq && mq.type === 'number' && !document.querySelector('script[src*="poches.js"]') && mq.nextElementSibling && mq.nextElementSibling.classList.contains('u')) setup(mq, true);
    selector(list[0]); watchErrors(); applyMode(true); if (mode === 'in' && document.querySelector('input[type=range][data-u]')) document.dispatchEvent(new CustomEvent('unitschange', { detail: mode })); setTimeout(measTexts, 0); setTimeout(measTexts, 400); setTimeout(measTexts, 1200);
    var tm = null;
    try {
      new MutationObserver(function () {
        if (tm) return;
        tm = setTimeout(function () {
          tm = null;
          var nw = Array.prototype.slice.call(document.querySelectorAll('input[id^="v_"]')).filter(function (i) { return !i.__uin && isCmField(i); });
          if (nw.length) { nw.forEach(setup); watchErrors(); applyMode(true); }
        }, 60);
      }).observe(document.querySelector('main') || document.body, { childList: true, subtree: true });
    } catch (e) {}
  }
  window.UNITS = {
    mode: function () { return mode; },
    active: function (inp) { return mode === 'in' && !!inp && !!inp.__uin && inp.id !== 'v_meas'; },
    activeMm: function (inp) { return mode === 'in' && !!inp && inp.id === 'v_meas' && !!inp.__uin; },
    fmtMm: function (mm) { return fmtMmIn(mm) + ' in'; },
    fmtCm: function (cm) { return fmtCm(cm) + ' in'; },
    aid: convAid,
    conv: convertHint,
    fmt: fmtCm, parse: parseIn, set: setMode
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

/* clavier décimal sur téléphone : « 40,5 » ou « 40.5 » selon la langue de l'appareil */
(function () {
  function mark(root) { try { Array.prototype.forEach.call((root.querySelectorAll ? root : document).querySelectorAll('input[type="number"]:not([inputmode])'), function (i) { i.setAttribute('inputmode', 'decimal'); }); } catch (e) { } }
  mark(document);
  try { new MutationObserver(function () { mark(document); }).observe(document.body, { childList: true, subtree: true }); } catch (e) { }
})();

/* virgule décimale : dans un champ numérique, « 40,5 » est lu « 40.5 » même quand le navigateur ignore la virgule (sinon « 405 ») */
(function () {
  function isNum(t) { return t && t.tagName === 'INPUT' && t.type === 'number'; }
  function put(txt) { try { return document.execCommand('insertText', false, txt); } catch (e) { return false; } }
  document.addEventListener('beforeinput', function (e) {
    if (!isNum(e.target) || e.data !== ',') return;
    e.preventDefault(); if (!put('.')) { var t = e.target; var v = t.value; t.value = v ? v + '.' : '0.'; t.dispatchEvent(new Event('input', { bubbles: true })); }
  }, true);
  document.addEventListener('paste', function (e) {
    if (!isNum(e.target)) return; var d = e.clipboardData && e.clipboardData.getData('text'); if (!d || d.indexOf(',') < 0) return;
    e.preventDefault(); put(d.replace(/\s/g, '').replace(',', '.'));
  }, true);
})();
