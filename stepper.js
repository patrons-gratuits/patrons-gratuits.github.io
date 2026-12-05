/* Boutons – et + sur tous les champs numériques (mesures, aisance, réglages avancés, dimensions des petites pièces).
   Un appui = un pas (attribut step, 0,5 cm pour les mesures) ; appui long = défilement de plus en plus rapide ; bornes min/max respectées.
   La valeur est écrite comme à la frappe (événements input puis change), le champ reste saisissable.
   En pouces, le pas est de 1/8 in (sous 2 in) ou 1/4 in, comme l'affichage de units.js. */
(function () {
  'use strict';
  var EN = /^en/i.test(document.documentElement.lang || '');
  var LBL = EN ? { m: 'Decrease', p: 'Increase' } : { m: 'Diminuer', p: 'Augmenter' };
  var coarse = false; try { coarse = window.matchMedia('(pointer:coarse)').matches; } catch (e) { }
  var proto = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');

  function num(x) { var v = parseFloat(String(x).replace(',', '.')); return isFinite(v) ? v : null; }
  function decs(st) { var s = String(st), i = s.indexOf('.'); return i < 0 ? 0 : s.length - i - 1; }
  function inchMode() { return !!(window.UNITS && window.UNITS.mode && window.UNITS.mode() === 'in'); }
  function stepOnce(inp, dir) {
    var min = num(inp.min), max = num(inp.max), st = num(inp.step), cur = num(proto.get.call(inp)), v, d;
    var inIn = inchMode() && inp.__uin && inp.style.display === 'none';   /* champ affiché en pouces */
    if (inIn) {
      var K = inp.id === 'v_meas' ? 25.4 : 2.54, ci = cur === null ? (min !== null ? min : 0) / K : cur / K, s = Math.abs(ci) < 2 ? 0.125 : 0.25;
      var ni = (dir > 0 ? Math.ceil(ci / s + 1e-9) : Math.floor(ci / s - 1e-9)) * s;   /* graduation suivante (ou précédente) */
      v = Math.round(ni * K * 1e6) / 1e6; d = 6;
    } else {
      if (!st || st <= 0) st = 0.5;
      d = decs(st);
      if (cur === null) cur = min !== null ? min - (dir > 0 ? st : 0) : 0;
      v = Math.round((cur + dir * st) * Math.pow(10, d + 2)) / Math.pow(10, d + 2);
      /* alignement sur la grille du pas, à partir de min */
      var base = min !== null ? min : 0, k = Math.round((v - base) / st);
      if (Math.abs(base + k * st - v) > 1e-9) v = dir > 0 ? base + Math.ceil((cur - base) / st + 1e-9) * st : base + Math.floor((cur - base) / st - 1e-9) * st;
      v = Math.round(v * Math.pow(10, d)) / Math.pow(10, d);
    }
    if (min !== null && v < min) v = min;
    if (max !== null && v > max) v = max;
    if (cur !== null && Math.abs(v - cur) < 1e-9) return false;
    inp.value = String(v);   /* le setter de units.js met à jour l'affichage en pouces */
    var ev = new Event('input', { bubbles: true }); ev.fromStepper = true; inp.dispatchEvent(ev);
    return true;
  }
  function attach(inp) {
    if (inp.__stp || inp.type !== 'number' || inp.hasAttribute('data-nostep') || inp.closest('[data-nostep]')) return;
    if (!inp.parentNode || inp.type === 'hidden') return;
    inp.__stp = true;
    var m = mk('−', -1, LBL.m), p = mk('+', 1, LBL.p);
    inp.parentNode.insertBefore(m, inp);
    var u = inp.nextElementSibling; while (u && u.classList.contains('uin')) u = u.nextElementSibling;
    var after = (u && u.classList.contains('u')) ? u : (inp.__uin && inp.nextElementSibling && inp.nextElementSibling.classList.contains('uin') ? inp.nextElementSibling : inp);
    after.parentNode.insertBefore(p, after.nextSibling);
    inp.parentNode.classList.add('stp-row');
    function mk(t, dir, label) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'stp-b ' + (dir < 0 ? 'stp-m' : 'stp-p'); b.textContent = t; b.setAttribute('aria-label', label + ' – ' + (inp.getAttribute('aria-label') || ((document.querySelector('label[for="' + inp.id + '"]') || {}).textContent || '').trim()));
      var tm = null, iv = null, fired = false;
      function stop() { clearTimeout(tm); clearTimeout(iv); tm = iv = null; if (fired) { fired = false; inp.dispatchEvent(new Event('change', { bubbles: true })); } }
      function loop(delay) { iv = setTimeout(function () { if (!stepOnce(inp, dir)) { stop(); return; } fired = true; loop(Math.max(25, delay * 0.86)); }, delay); }
      b.addEventListener('pointerdown', function (e) {
        if (e.button > 0) return; e.preventDefault();
        try { b.setPointerCapture(e.pointerId); } catch (x) { }
        if (stepOnce(inp, dir)) fired = true;
        tm = setTimeout(function () { loop(170); }, 420);
      });
      ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (t) { b.addEventListener(t, stop); });
      b.addEventListener('contextmenu', function (e) { e.preventDefault(); });
      b.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (!e.repeat) { stepOnce(inp, dir); inp.dispatchEvent(new Event('change', { bubbles: true })); } } });
      return b;
    }
  }
  function scan(root) { Array.prototype.forEach.call((root || document).querySelectorAll('input[type="number"]'), attach); }
  /* clavier ouvert sur téléphone : le champ remonte en haut de l'écran pour rester visible */
  document.addEventListener('focusin', function (e) {
    var t = e.target; if (!t || t.tagName !== 'INPUT') return;
    if (!(t.type === 'number' || t.classList.contains('uin'))) return;
    var small = coarse || window.innerWidth < 760; if (!small) return;
    setTimeout(function () {
      if (document.activeElement !== t) return;
      /* en haut de l'écran, sous l'aperçu collant éventuel (il reste visible : on voit le croquis bouger) */
      var off = 12, el = document.querySelector('.wz-pv');
      if (el) { var cs = getComputedStyle(el); if (cs.position === 'sticky' || cs.position === 'fixed') off = el.getBoundingClientRect().bottom + 8; }
      var r = (t.closest('.row') || t).getBoundingClientRect(), dy = r.top - off;
      try { window.scrollBy({ top: dy, behavior: 'smooth' }); } catch (x) { window.scrollBy(0, dy); }
    }, 280);
  });
  function init() {
    scan(document);
    var tm = null;
    try { new MutationObserver(function () { if (tm) return; tm = setTimeout(function () { tm = null; scan(document); }, 80); }).observe(document.body, { childList: true, subtree: true }); } catch (e) { }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
