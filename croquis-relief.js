/* Relief des croquis de vêtements (note 80, 24 décembre 2026).
   Post-traitement d'un croquis déjà tracé, appelé en fin de dessin par chaque générateur :  CqRelief.apply(svg, { gold: true|false, sc: 1, bermuda: true|false })
   Repères posés par les générateurs :
     <g data-cq="body" data-h="0|1" [data-fork="y"]>  demi-devant (ou dos entier) ;
     <g data-cq="pk" data-h="0|1" data-d="2.3|4.6|0"> une poche (data-d = débord toléré hors de la silhouette, en unités du croquis ; 0 = pas de découpe),
        qui peut contenir <g data-cq="flap"> (le rabat, son pointillé et son bouton) ;
     <g data-cq="sl"> les manches.
   Ce que fait le module (valeurs de la note 80, exprimées pour la robe saharienne, viewBox 569 × 914 ; « sc » les met à l'échelle) :
     1. relief : ombre douce des poches et des rabats (décalage 2,3 / 4, flou 3,5, #3c1e19 à 40 %) retenue sur le tissu du devant ;
        dégradé des bords extérieurs (− 15 %), indépendant pour le corps et pour chaque manche ; bermudas : côté intérieur de jambe (− 20 %) et ombre sous l'entrejambe ;
     2. poches : elles ne dépassent la silhouette que de « data-d » en suivant son contour (découpe parallèle, tracée du même trait) ;
     3. boutons : doré (femme) ou corne brune (homme), avec reflet et quatre trous.
   Réglages ci-dessous : R. */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg', uid = 0;
  var R = {
    shadowDx: 2.3, shadowDy: 4, shadowBlur: 3.5, shadowColor: '#3c1e19', shadowOpacity: 0.4,
    edge: 0.15,          /* assombrissement du bord extérieur (corps et manches) */
    inner: 0.20,         /* assombrissement du côté intérieur de la jambe (bermudas) */
    fork: 0.28,          /* ombre sous l'entrejambe (bermudas) */
    gold: { base: '#c4a046', hi: '#eed482', hole: '#967328' },
    horn: { base: '#6e482d', hi: '#966946', hole: '#50321e' }
  };
  window.CqRelief = { cfg: R, apply: apply };

  function el(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function bbox(poly) {
    var a = poly.getAttribute('points').trim().split(/\s+/), x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (var i = 0; i < a.length; i++) {
      var q = a[i].split(','), x = +q[0], y = +q[1];
      if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
    }
    return { x0: x0, y0: y0, x1: x1, y1: y1, w: x1 - x0, h: y1 - y0 };
  }
  function filled(g) {
    return [].filter.call(g.querySelectorAll('polygon'), function (p) {
      var f = p.getAttribute('fill');
      return f && f !== 'none' && p.getAttribute('points');
    });
  }
  function clone(p, attrs) {
    var c = el('polygon', { points: p.getAttribute('points') });
    for (var k in attrs) c.setAttribute(k, attrs[k]);
    return c;
  }
  function lg(defs, id, x1, x2, stops) {
    var g = el('linearGradient', { id: id, gradientUnits: 'userSpaceOnUse', x1: x1, y1: 0, x2: x2, y2: 0 }, defs);
    stops.forEach(function (s) { el('stop', { offset: s[0], 'stop-color': '#000', 'stop-opacity': s[1] }, g); });
  }

  function apply(sv, opt) {
    if (!sv || sv.tagName.toLowerCase() !== 'svg' || sv.querySelector('[data-rel]')) return;
    opt = opt || {};
    var sc = opt.sc || 1, id = 'rl' + (++uid) + '-', n = 0;
    var defs = el('defs', { 'data-rel': '1' });
    sv.insertBefore(defs, sv.firstChild);
    var BIG = 6000, bodies = [].slice.call(sv.querySelectorAll('g[data-cq="body"]'));
    var xmin = 1e9, xmax = -1e9;
    bodies.forEach(function (g) { filled(g).forEach(function (p) { var b = bbox(p); xmin = Math.min(xmin, b.x0); xmax = Math.max(xmax, b.x1); }); });
    var cx = (xmin + xmax) / 2;

    /* ---- 1b. dégradés du corps ---- */
    bodies.forEach(function (g) {
      var fork = g.getAttribute('data-fork');
      filled(g).forEach(function (p) {
        var b = bbox(p), bc = (b.x0 + b.x1) / 2, full = Math.abs(bc - cx) < 0.12 * b.w, gid = id + (++n);
        if (full) lg(defs, gid, b.x0, b.x1, [[0, R.edge], [0.25, 0], [0.75, 0], [1, R.edge]]);
        else if (bc < cx) lg(defs, gid, b.x0, b.x0 + b.w * 0.5, [[0, R.edge], [1, 0]]);
        else lg(defs, gid, b.x1, b.x1 - b.w * 0.5, [[0, R.edge], [1, 0]]);
        var ov = clone(p, { fill: 'url(#' + gid + ')', stroke: 'none', 'pointer-events': 'none', 'data-rel': 'g' });
        p.parentNode.insertBefore(ov, p.nextSibling);
        if (opt.bermuda && fork && !full) {
          var fy = +fork, vg = el('linearGradient', { id: id + 'v' + n, gradientUnits: 'userSpaceOnUse', x1: 0, y1: fy - 1, x2: 0, y2: fy + 14 * sc }, defs);
          el('stop', { offset: 0, 'stop-color': '#000' }, vg); el('stop', { offset: 1, 'stop-color': '#fff' }, vg);
          var cl = el('mask', { id: id + 'f' + n, maskUnits: 'userSpaceOnUse', x: b.x0 - 5, y: fy - 1, width: b.w + 10, height: b.y1 - fy + 6 }, defs);
          el('rect', { x: b.x0 - 5, y: fy - 1, width: b.w + 10, height: b.y1 - fy + 6, fill: 'url(#' + id + 'v' + n + ')' }, cl);
          var inx = bc < cx ? b.x1 : b.x0;          /* bord le plus proche du milieu */
          var legW = 0.5 * Math.max(b.w * 0.6, 40 * sc);
          var gi = id + 'i' + n;
          lg(defs, gi, inx, inx + (bc < cx ? -legW : legW), [[0, R.inner], [1, 0]]);
          var ov2 = clone(p, { fill: 'url(#' + gi + ')', stroke: 'none', 'pointer-events': 'none', mask: 'url(#' + id + 'f' + n + ')', 'data-rel': 'i' });
          ov.parentNode.insertBefore(ov2, ov.nextSibling);
          var gr = id + 'r' + n, rg = el('radialGradient', { id: gr, gradientUnits: 'userSpaceOnUse', cx: inx, cy: fy + 10 * sc, r: 26 * sc,
            gradientTransform: 'translate(' + inx + ' ' + (fy + 10 * sc) + ') scale(.7 1) translate(' + (-inx) + ' ' + (-(fy + 10 * sc)) + ')' }, defs);
          el('stop', { offset: 0, 'stop-color': '#000', 'stop-opacity': R.fork }, rg);
          el('stop', { offset: 1, 'stop-color': '#000', 'stop-opacity': 0 }, rg);
          var ov3 = clone(p, { fill: 'url(#' + gr + ')', stroke: 'none', 'pointer-events': 'none', mask: 'url(#' + id + 'f' + n + ')', 'data-rel': 'f' });
          ov2.parentNode.insertBefore(ov3, ov2.nextSibling);
        }
      });
    });

    /* ---- 1b'. dégradés des manches (indépendants) ---- */
    [].forEach.call(sv.querySelectorAll('g[data-cq="sl"]'), function (g) {
      filled(g).forEach(function (p) {
        var b = bbox(p);
        if (b.w < 8 || b.h < 8) return;
        var bc = (b.x0 + b.x1) / 2, gid = id + (++n);
        if (bc < cx) lg(defs, gid, b.x0, b.x0 + b.w * 0.6, [[0, R.edge], [1, 0]]);
        else lg(defs, gid, b.x1, b.x1 - b.w * 0.6, [[0, R.edge], [1, 0]]);
        p.parentNode.insertBefore(clone(p, { fill: 'url(#' + gid + ')', stroke: 'none', 'pointer-events': 'none', 'data-rel': 's' }), p.nextSibling);
      });
    });

    /* ---- 1a + 2. poches : ombres et silhouette ---- */
    var fl = el('filter', { id: id + 'blur', x: '-40%', y: '-40%', width: '180%', height: '180%' }, defs);
    el('feGaussianBlur', { stdDeviation: (R.shadowBlur / 2) * sc }, fl);
    function shadow(polys, clipId) {
      var o = el('g', { 'clip-path': 'url(#' + clipId + ')', 'data-rel': 'sh', 'pointer-events': 'none' });
      var i = el('g', { filter: 'url(#' + id + 'blur)', opacity: R.shadowOpacity, transform: 'translate(' + (R.shadowDx * sc) + ' ' + (R.shadowDy * sc) + ')' }, o);
      polys.forEach(function (p) { i.appendChild(clone(p, { fill: R.shadowColor })); });
      return o;
    }
    [].slice.call(sv.querySelectorAll('g[data-cq="pk"]')).forEach(function (pk) {
      var h = pk.getAttribute('data-h'), d = (+pk.getAttribute('data-d') || 0) * sc;
      var body = sv.querySelector('g[data-cq="body"][data-h="' + h + '"]');
      if (!body) return;
      var bp = filled(body), k = ++n;
      var cc = el('clipPath', { id: id + 'c' + k }, defs);
      bp.forEach(function (p) { cc.appendChild(clone(p, {})); });
      var flaps = [].slice.call(pk.querySelectorAll('g[data-cq="flap"]'));
      var fset = [];
      flaps.forEach(function (f) { fset = fset.concat(filled(f)); });
      var pp = filled(pk).filter(function (p) { return fset.indexOf(p) < 0; });
      /* ombre des flaps : juste avant chaque rabat (elle tombe sur la poche et le corps) */
      flaps.forEach(function (f) { var fp = filled(f); if (fp.length) f.parentNode.insertBefore(shadow(fp.slice(0, 1), id + 'c' + k), f); });
      /* ombre de la poche : tout au début du groupe */
      if (pp.length) pk.insertBefore(shadow(pp, id + 'c' + k), pk.firstChild);
      if (d > 0) {
        var mk = el('mask', { id: id + 'm' + k, maskUnits: 'userSpaceOnUse', x: -BIG, y: -BIG, width: 2 * BIG, height: 2 * BIG }, defs);
        bp.forEach(function (p) { mk.appendChild(clone(p, { fill: '#fff', stroke: '#fff', 'stroke-width': 2 * d, 'stroke-linejoin': 'round' })); });
        pk.setAttribute('mask', 'url(#' + id + 'm' + k + ')');
        /* tranche coupée : anneau de largeur 1,8 centré à la distance d du contour, limité à la silhouette de la poche */
        var rw = 0.9, rm = el('mask', { id: id + 'r' + k, maskUnits: 'userSpaceOnUse', x: -BIG, y: -BIG, width: 2 * BIG, height: 2 * BIG }, defs);
        bp.forEach(function (p) { rm.appendChild(clone(p, { fill: '#fff', stroke: '#fff', 'stroke-width': 2 * (d + rw), 'stroke-linejoin': 'round' })); });
        bp.forEach(function (p) { rm.appendChild(clone(p, { fill: '#000', stroke: '#000', 'stroke-width': 2 * Math.max(0, d - rw), 'stroke-linejoin': 'round' })); });
        var sm = el('mask', { id: id + 's' + k, maskUnits: 'userSpaceOnUse', x: -BIG, y: -BIG, width: 2 * BIG, height: 2 * BIG }, defs);
        filled(pk).forEach(function (p) { if (p.parentNode.closest && !p.closest('[data-rel]')) sm.appendChild(clone(p, { fill: '#fff' })); });
        var og = el('g', { mask: 'url(#' + id + 'r' + k + ')', 'data-rel': 'cut', 'pointer-events': 'none' });
        var q0 = 1e9, q1 = 1e9, q2 = -1e9, q3 = -1e9;
        filled(pk).forEach(function (p) { if (p.closest('[data-rel]')) return; var bb = bbox(p); q0 = Math.min(q0, bb.x0); q1 = Math.min(q1, bb.y0); q2 = Math.max(q2, bb.x1); q3 = Math.max(q3, bb.y1); });
        el('rect', { x: q0 - 4, y: q1 - 4, width: q2 - q0 + 8, height: q3 - q1 + 8, fill: 'var(--ink)', mask: 'url(#' + id + 's' + k + ')' }, og);
        pk.parentNode.insertBefore(og, pk.nextSibling);
      }
    });

    /* ---- 3. boutons ---- */
    if (opt.nobtn) return;
    var pal = opt.gold ? R.gold : R.horn, bg = id + 'btn';
    var rg = el('radialGradient', { id: bg, cx: 0.5, cy: 0.5, r: 0.5, fx: 0.34, fy: 0.3 }, defs);
    el('stop', { offset: 0, 'stop-color': pal.hi }, rg);
    el('stop', { offset: 0.55, 'stop-color': pal.base }, rg);
    el('stop', { offset: 1, 'stop-color': pal.base }, rg);
    [].slice.call(sv.querySelectorAll('circle[fill="var(--fabric2)"]')).forEach(function (c) {
      var x = +c.getAttribute('cx'), y = +c.getAttribute('cy'), r = +c.getAttribute('r');
      var g = el('g', { 'data-rel': 'btn' });
      el('circle', { cx: x, cy: y, r: r, fill: 'url(#' + bg + ')', stroke: c.getAttribute('stroke'), 'stroke-width': c.getAttribute('stroke-width') }, g);
      var o = r * 0.3, hr = Math.max(0.55, r * 0.12);
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (s) { el('circle', { cx: (x + s[0] * o).toFixed(2), cy: (y + s[1] * o).toFixed(2), r: hr.toFixed(2), fill: pal.hole }, g); });
      c.parentNode.replaceChild(g, c);
    });
  }
})();
