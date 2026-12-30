/* Coupe de la robe saharienne : interface.
   Trois niveaux (cintrée, confortable, ample) à l'étape « Style », deux aisances en cm (taille, poitrine) à l'étape « Le modèle ».
   Les réglages internes du patron (B_AisanceTaille %, B_AisancePoitrine %, P_ReductionPinceTaille) restent la référence enregistrée
   (mémoire du navigateur, liens partagés) ; ce module les calcule d'après la cible en cm (coupe.js) et affiche l'aisance qui en résulte. */
(function () {
  'use strict';
  var CFG = window.ROBESAH_CFG || window.SAHF_CFG, D = window.ROBESAH_DATA || window.SAHF_DATA, Co = window.Coupe, OV = window.ROBE_OV || window.SAHF_OV;
  if (!CFG || !D || !Co || !window.PatternEngine || !OV) return;
  var EN = CFG.lang === 'en', $ = function (id) { return document.getElementById(id); };
  var form = document.getElementById('form');
  var TX = EN ? { w: 'Waist ease', b: 'Bust ease', from: 'from', to: 'to', cm: 'cm', lim: 'Value adjusted: possible range' }
    : { w: 'Aisance de taille', b: 'Aisance de poitrine', from: 'de', to: 'à', cm: 'cm', lim: 'Valeur ajustée\u00a0: plage possible' };
  /* limites des réglages internes : l'aisance en cm est la seule réglable à la main */
  CFG.fields.forEach(function (f) { if (f[0] === 'B_AisanceTaille' || f[0] === 'B_AisancePoitrine') { f[3] = 0; f[4] = 40; f[6] = 0.01; } });
  ['B_AisanceTaille', 'B_AisancePoitrine'].forEach(function (n) { var e = $('v_' + n); if (e) { e.min = '0'; e.max = '40'; e.step = 'any'; } });

  /* champs en cm (ajoutés au formulaire, placés par etapes.js dans « Le modèle ») */
  function mk(id, lab, hint) {
    var d = document.createElement('div'); d.className = 'fld'; d.id = 'w_' + id;
    d.innerHTML = '<label for="v_' + id + '">' + lab + ' <small class="hint">' + hint + '</small></label><div class="row"><input type="number" id="v_' + id + '" value="" step="0.5" inputmode="decimal"><span class="u">cm</span></div><div class="err" id="e_' + id + '"></div>';
    return d;
  }
  var anchor = $('w_P_ReductionPinceTaille') || (form && form.firstChild);
  if (!anchor || !anchor.parentNode) return;
  var fW = mk('C_AisanceTaille', TX.w, ''), fB = mk('C_AisancePoitrine', TX.b, '');
  anchor.parentNode.insertBefore(fW, anchor); anchor.parentNode.insertBefore(fB, anchor);
  /* réglages internes : hors du formulaire (donc ni étape, ni mémoire) ; la référence enregistrée est l'aisance en cm */
  var hid = document.createElement('div'); hid.hidden = true; hid.id = 'coupe-int'; document.body.appendChild(hid);
  ['w_B_AisanceTaille', 'w_B_AisancePoitrine', 'w_P_ReductionPinceTaille'].forEach(function (id) { var n = $(id); if (n) hid.appendChild(n); });
  var iW = $('v_C_AisanceTaille'), iB = $('v_C_AisancePoitrine');

  var K = Co.create(PatternEngine, D, function (m, season) { var ov = OV(); ov['#P_Saison'] = season; return ov; });
  var ST = { mode: 'level', key: 'm' }, shown = '|', sig = '', busy = false, LIM = null, CUR = null, te = null;
  function num(id) { var e = $('v_' + id), v = e ? parseFloat(String(e.value).replace(',', '.')) : NaN; return v; }
  function readM() { var m = {}; CFG.fields.forEach(function (f) { if (/^M_/.test(f[0])) m[f[0]] = num(f[0]); }); return m; }
  function okM(m) { return m.M_TourTaille > 20 && m.M_PoitrineDevant > 0 && m.M_TourPoitrineHaut > 20 && m.M_PoitrineHautDevant > 0; }
  function season() { return +(window.SAH_STYLE && window.SAH_STYLE.sea) || 0; }
  function cVals() { return iW.value + '|' + iB.value; }
  function r1(x) { return Math.round(x * 10) / 10; }
  function fmt(x) { var t = r1(x).toFixed(1); return EN ? t : t.replace('.', ','); }
  function setV(n, v) { var e = $('v_' + n); if (e) e.value = v; }
  function fire(n) { var e = $('v_' + n); if (e) e.dispatchEvent(new Event('input', { bubbles: true })); }
  function putInt(r) {
    busy = true;
    setV('B_AisanceTaille', (r.baseFrac * 100).toFixed(2)); setV('B_AisancePoitrine', (r.bustFrac * 100).toFixed(2)); setV('P_ReductionPinceTaille', r.R.toFixed(3));
    ['B_AisanceTaille', 'B_AisancePoitrine', 'P_ReductionPinceTaille'].forEach(fire);
    busy = false;
  }
  function show(m, s) {
    var b = num('B_AisancePoitrine') / 100 * K.meas(m).BX, f = K.finished(m, num('P_ReductionPinceTaille'), num('B_AisanceTaille') / 100, num('B_AisancePoitrine') / 100, s);
    LIM = K.limits(m, b, s); CUR = { w: f.w, b: b, fd: f.fd };
    iW.value = r1(f.w); iB.value = r1(b); shown = cVals();
    var lw = fmt(Math.ceil(LIM.wmin * 10) / 10) + ' ' + TX.to + ' ' + fmt(Math.floor(LIM.wmax * 10) / 10), lb = fmt(LIM.bmin) + ' ' + TX.to + ' ' + fmt(LIM.bmax);
    var hw = fW.querySelector('.hint'), hb = fB.querySelector('.hint');
    if (hw) hw.textContent = '— ' + TX.from + ' ' + lw + ' ' + TX.cm; if (hb) hb.textContent = '— ' + TX.from + ' ' + lb + ' ' + TX.cm;
    iW.title = TX.from + ' ' + lw + ' ' + TX.cm; iB.title = TX.from + ' ' + lb + ' ' + TX.cm;
    LIM.txtW = lw; LIM.txtB = lb;
    iW.min = Math.ceil(LIM.wmin * 10) / 10; iW.max = Math.floor(LIM.wmax * 10) / 10; iB.min = LIM.bmin; iB.max = LIM.bmax;
    ['v_C_AisanceTaille', 'v_C_AisancePoitrine'].forEach(function (id) { $(id).dispatchEvent(new Event('input', { bubbles: true })); });
    document.dispatchEvent(new Event('coupe-change'));
  }
  function apply(m, s) {
    var r = ST.mode === 'level' ? K.levelSolve(m, ST.key, s) : K.solve(m, ST.w, ST.b, s);
    putInt(r); show(m, s);
  }
  /* état à partir des aisances saisies (valeurs rétablies depuis la mémoire ou un lien), ou du niveau confortable par défaut */
  function derive(m, s) {
    var w = parseFloat(iW.value), b = parseFloat(iB.value);
    if (isFinite(w) && isFinite(b)) { var k = K.match(m, w, b, s); ST = k ? { mode: 'level', key: k } : { mode: 'custom', w: w, b: b }; }
    apply(m, s);
  }
  var tm = null;
  function tick() {
    if (busy || te) return;
    var m = readM(); if (!okM(m)) return;
    var s = season(), sg = JSON.stringify([m, s]);
    try {
      if (ST && cVals() === shown) { if (sg !== sig) { sig = sg; apply(m, s); } return; }
      sig = sg; derive(m, s);
    } catch (e) { }
  }
  function later() { clearTimeout(tm); tm = setTimeout(tick, 150); }
  if (form) {
    form.addEventListener('input', function (e) { if (e.target === iW || e.target === iB) return; later(); });
    form.addEventListener('change', function (e) { if (e.target === iW || e.target === iB) return; later(); });
  }
  /* saisie à la main d'une aisance : on retient la valeur demandée (ramenée dans les limites) et on en déduit les réglages */
  function edited(e) {
    if (!(e.isTrusted || e.fromStepper)) return;
    if (window.WZ_ARM) window.WZ_ARM();
    clearTimeout(te); te = setTimeout(function () { te = null; commit(); }, e.type === 'change' ? 0 : 500);
  }
  function commit() {
    var m = readM(); if (!okM(m)) return;
    var s = season(), w = parseFloat(String(iW.value).replace(',', '.')), b = parseFloat(String(iB.value).replace(',', '.'));
    if (!isFinite(w)) w = CUR ? CUR.w : 18; if (!isFinite(b)) b = CUR ? CUR.b : 12;
    var w0 = w, b0 = b;
    b = Math.max(Co.BUST_MIN, Math.min(Co.BUST_MAX, b));
    var L = K.limits(m, b, s); w = Math.max(Math.ceil(L.wmin * 10) / 10, Math.min(Math.floor(L.wmax * 10) / 10, w));
    var k = K.match(m, w, b, s);
    ST = k ? { mode: 'level', key: k } : { mode: 'custom', w: w, b: b };
    try { apply(m, s); } catch (e) { return; }
    msg(fW, w0 !== w ? TX.lim + ' ' + TX.from + ' ' + LIM.txtW + ' ' + TX.cm + '.' : '');
    msg(fB, b0 !== b ? TX.lim + ' ' + TX.from + ' ' + LIM.txtB + ' ' + TX.cm + '.' : '');
  }
  function msg(f, t) { var e = f.querySelector('.err'); if (e) e.textContent = t; }
  [iW, iB].forEach(function (i) { i.addEventListener('input', edited); i.addEventListener('change', edited); });

  window.COUPE_UI = {
    level: function () { return ST && ST.mode === 'level' ? ST.key : ''; },
    set: function (k) { var m = readM(); ST = { mode: 'level', key: k }; if (window.WZ_ARM) window.WZ_ARM(); if (!okM(m)) { document.dispatchEvent(new Event('coupe-change')); return; } sig = JSON.stringify([m, season()]); try { apply(m, season()); } catch (e) { document.dispatchEvent(new Event('coupe-change')); } },
    ease: function () { return CUR; },
    /* position du dessin : 0 = cintrée, 0,2 = confortable, 0,6 = ample (interpolation entre les niveaux) */
    pseudo: function () {
      var m = readM(); if (!okM(m) || !CUR) return ST && ST.mode === 'level' ? { c: 0, m: 0.2, a: 0.6 }[ST.key] : 0.2;
      var L = K.levels(m, season()), w = CUR.w, a = [[L.c.w, 0], [L.m.w, 0.2], [L.a.w, 0.6]], i;
      if (w <= a[0][0]) return 0; if (w >= a[2][0]) return 0.6;
      for (i = 0; i < 2; i++) if (w <= a[i + 1][0]) return a[i][1] + (a[i + 1][1] - a[i][1]) * (w - a[i][0]) / (a[i + 1][0] - a[i][0]);
      return 0.2;
    },
    sync: tick
  };
  setTimeout(tick, 0); window.addEventListener('load', function () { setTimeout(tick, 50); });
})();
