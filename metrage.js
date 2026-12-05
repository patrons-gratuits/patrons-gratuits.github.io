/* Bloc « Métrage de tissu estimé » (étape Impression des vêtements : sahariennes, robes, bermudas).
   La page fournit window.FAB_COMPUTE() -> { pieces: [...pièces préparées, avec .key = nom d'origine...], extras: [rectangles {w,h,n}] }.
   Méthode : placement réel des pièces (bermuda-metrage.js), tissu plié en deux, 140 cm (136 utiles) ; thermocollant à plat sur 90 cm.
   Marge de sécurité de 10 %, puis arrondi aux 10 cm supérieurs. */
(function () {
  'use strict';
  var EN = /^en/i.test(document.documentElement.lang || '');
  var W_FAB = 140, W_FUSE = 90, SELV = 4, SAFE = 1.1;   /* 2 cm de lisière de chaque côté */
  var T = EN ? {
    title: 'Estimated fabric needed', main: 'Main fabric', sec: 'Secondary fabric (facings, decoration)', lin: 'Lining',
    fuse: 'Fusible interfacing (%w wide)', note: 'For %w wide fabric, including seam allowances and a 10% safety margin.', wait: 'Calculating…'
  } : {
    title: 'Métrage de tissu estimé', main: 'Tissu principal', sec: 'Tissu secondaire (parementures, décors)', lin: 'Doublure',
    fuse: 'Thermocollant (en %w de large)', note: 'Pour un tissu de %w de large, marges de couture et 10 % de sécurité compris.', wait: 'Calcul…'
  };
  function grp(p) {
    var ks = p.key ? String(p.key) : [String(p.eng || ''), String(p.name || '')].join('|');   /* nom d'origine (français) : même classement dans les deux langues */
    if (/thermo|entoilage|interfacing/i.test(ks)) return 'fuse';
    if (/(^|[|\- ])(doublure|lining)/i.test(ks)) return 'lin';
    if (/(^|[|\- ])(parementure|deco|facing)/i.test(ks)) return 'sec';
    return 'main';
  }
  function inch() { return !!(window.UNITS && window.UNITS.mode && window.UNITS.mode() === 'in'); }
  function dec(x) { return String(x).replace('.', EN ? '.' : ','); }
  function wTxt(cm, short) { return inch() ? (short ? Math.round(cm / 2.54) + ' in' : Math.round(cm / 2.54) + ' in (' + cm + ' cm)') : cm + ' cm'; }
  function lenTxt(cm) {
    if (inch()) return dec(Math.round(Math.ceil(cm / 91.44 * 8) / 8 * 1000) / 1000) + ' yd';
    return dec((cm / 100).toFixed(2)) + ' m';
  }
  function rnd10(h) { return Math.ceil(Math.round(h * SAFE * 100) / 100 / 10) * 10; }   /* 1,72 m -> 1,89 m -> 1,90 m */
  /* estimation : { main, sec, lin, fuse } en cm (clés absentes si rien à découper) */
  function estimate(c) {
    var BM = window.BermMetrage, g = { main: [], sec: [], lin: [], fuse: [] }, gr = { main: [], sec: [], lin: [], fuse: [] }, rotd = {}, res = {};
    if (!BM || !BM.raw) return res;
    var half = (W_FAB - SELV) / 2;
    function rot(poly) { return poly && poly.map(function (q) { return { x: q.y, y: q.x }; }); }
    function bw(poly) { var xs = poly.map(function (q) { return q.x; }), ys = poly.map(function (q) { return q.y; }); return [Math.max.apply(null, xs) - Math.min.apply(null, xs), Math.max.apply(null, ys) - Math.min.apply(null, ys)]; }
    (c.pieces || []).forEach(function (p) {
      if (!p.poly || p.poly.length < 3) return;
      var k = grp(p), d = bw(p.sa || p.poly);
      /* variante : bande trop large pour le demi-tissu (ceinture, passants) : coupée dans le sens de la lisière, donc tournée d'un quart de tour */
      g[k].push(p);
      if (k !== 'fuse' && !p.onFold && d[0] > half && d[1] <= half) { gr[k].push(Object.assign({}, p, { poly: rot(p.poly), sa: p.sa ? rot(p.sa) : p.sa })); rotd[k] = true; } else gr[k].push(p);
    });
    ['main', 'sec', 'lin'].forEach(function (k) {
      var ex = k === 'main' ? (c.extras || []) : [];
      if (!g[k].length && !ex.length) return;
      var h = BM.raw(g[k], ex, W_FAB - SELV, { fold: true, flat: true });
      if (rotd[k]) { var h2 = BM.raw(gr[k], ex, W_FAB - SELV, { fold: true, flat: true }); if (h2 !== null && (h === null || h2 < h)) h = h2; }   /* le tissu peut aussi être coupé à plat (pièces plus larges que le demi-tissu, petites quantités) */
      if (h !== null) res[k] = rnd10(h);
    });
    if (g.fuse.length) { var hf = BM.raw(g.fuse, [], W_FUSE - SELV, { fold: false, flat: true }); if (hf !== null) res.fuse = rnd10(hf); }
    return res;
  }
  function html() {
    var c; try { c = window.FAB_COMPUTE && window.FAB_COMPUTE(); } catch (e) { return ''; }
    if (!c || !c.pieces || !c.pieces.length) return '';
    var r = estimate(c), rows = '';
    [['main', T.main], ['sec', T.sec], ['lin', T.lin], ['fuse', T.fuse.replace('%w', wTxt(W_FUSE, true))]].forEach(function (x) {
      if (r[x[0]]) rows += '<tr><th scope="row">' + x[1] + '</th><td>' + lenTxt(r[x[0]]) + '</td></tr>';
    });
    if (!rows) return '';
    return '<h3>' + T.title + '</h3><table class="wz-t"><tbody>' + rows + '</tbody></table><p class="wz-note">' + T.note.replace('%w', wTxt(W_FAB)) + '</p>';
  }
  window.FABRIC = { html: html, estimate: estimate, group: grp, round: rnd10 };
})();
