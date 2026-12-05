/* poche-manche.js — Rabat ou revers de la poche de manche sur le croquis (saharienne homme/femme, robe saharienne).
   Usage : SahPocheManche(D.spocket, forme)  — forme : 'c' angles coupés, 'a' arrondi, 'd' droit, '0' sans rabat.
   Le croquis pré-calculé (D.spocket) contient, pour chaque manche (2 groupes de 4 éléments) :
   poche (polygon), surpiqûre (polyline), rabat (polygon), bouton (circle).
   On repère les 4 coins du rabat d'origine, puis on redessine la forme demandée dans ce quadrilatère
   (la perspective de la manche est donc respectée). */
(function () {
  function P(e) { return e.match(/points="([^"]*)"/)[1].trim().split(/\s+/).map(function (q) { var a = q.split(','); return [+a[0], +a[1]]; }); }
  function S(pl) { return pl.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '); }
  function inter(a, b, c, d) { // intersection des droites ab et cd
    var x1 = a[0], y1 = a[1], x2 = b[0], y2 = b[1], x3 = c[0], y3 = c[1], x4 = d[0], y4 = d[1];
    var den = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4);
    var t = ((x1 - x3) * (y3 - y4) - (y1 - y3) * (x3 - x4)) / den;
    return [x1 + t * (x2 - x1), y1 + t * (y2 - y1)];
  }
  function corners(f) { // indices des changements de direction > 15°
    var k = [];
    for (var i = 0; i < f.length; i++) {
      var a = f[(i - 1 + f.length) % f.length], b = f[i], c = f[(i + 1) % f.length];
      var d = (Math.atan2(c[1] - b[1], c[0] - b[0]) - Math.atan2(b[1] - a[1], b[0] - a[0])) * 180 / Math.PI;
      d = ((d + 540) % 360) - 180; if (Math.abs(d) > 15) k.push(i);
    }
    return k; // [TL, TR, BR, début du biseau, fin du biseau]
  }
  function dist(a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1]); }
  function walk(pts, d) { // point et index atteints après une longueur d le long de la polyligne
    for (var i = 1, acc = 0; i < pts.length; i++) {
      var l = dist(pts[i - 1], pts[i]);
      if (acc + l >= d) { var t = (d - acc) / l; return { p: [pts[i - 1][0] + t * (pts[i][0] - pts[i - 1][0]), pts[i - 1][1] + t * (pts[i][1] - pts[i - 1][1])], i: i }; }
      acc += l;
    }
    return { p: pts[pts.length - 1], i: pts.length };
  }
  function len(pts) { for (var i = 1, a = 0; i < pts.length; i++) a += dist(pts[i - 1], pts[i]); return a; }
  function revers(f) { // bande en haut de la poche (≈ 20 % de sa hauteur) + surpiqûre
    var k = corners(f), right = f.slice(k[1], k[2] + 1), left = [f[0]].concat(f.slice(k[3]).reverse());
    var d = 0.2 * (len(right) + len(left)) / 2;
    var r = walk(right, d), l = walk(left, d), r2 = walk(right, d * 0.78), l2 = walk(left, d * 0.78);
    var band = f.slice(0, k[1] + 1).concat(right.slice(1, r.i), [r.p, l.p], left.slice(1, l.i).reverse());
    return '<polygon points="' + S(band) + '" fill="var(--fabric)" stroke="var(--ink)" stroke-width="1.6" stroke-linejoin="round"/>' +
      '<polyline points="' + S([l2.p, r2.p]) + '" fill="none" stroke="var(--stitch)" stroke-width="1" stroke-dasharray="4 3"/>';
  }
  function shape(sh, rv, ru, i) { // contour en coordonnées (u,v) du carré unité ; i = retrait
    var x0 = i * ru / rv, x1 = 1 - x0, y0 = i, y1 = 1 - i, r = Math.max(rv - i, 0.05), q = r * ru / rv;
    if (sh === 'd') return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
    if (sh === 'a') {
      var pl = [[x0, y0], [x1, y0], [x1, y1 - r]], t, k;
      for (k = 1; k < 9; k++) { t = k / 8 * Math.PI / 2; pl.push([x1 - q + q * Math.cos(t), y1 - r + r * Math.sin(t)]); }
      for (k = 0; k < 9; k++) { t = Math.PI / 2 + k / 8 * Math.PI / 2; pl.push([x0 + q + q * Math.cos(t), y1 - r + r * Math.sin(t)]); }
      return pl;
    }
    return [[x0, y0], [x1, y0], [x1, y1 - r], [x1 - q, y1], [x0 + q, y1], [x0, y1 - r]]; // 'c' (et 'p')
  }
  window.SahPocheManche = function (str, sh) {
    var els = str.match(/<(polygon|polyline|circle)[^>]*\/>/g), out = [];
    for (var g = 0; g + 3 < els.length; g += 4) {
      out.push(els[g], els[g + 1]);
      if (sh === '0') { out.push(revers(P(els[g]))); continue; }   // sans rabat : revers imposé
      var f = P(els[g + 2]), k = corners(f);
      if (k.length < 5) { out.push(els[g + 2], els[g + 3]); continue; }   // structure inattendue : on garde le dessin d'origine
      var TL = f[k[0]], TR = f[k[1]], BR0 = f[k[2]], BL0 = inter(BR0, f[k[3]], f[k[4]], TL);
      // Bas du rabat parallèle au haut : droite passant par le milieu du bas d'origine, direction TL->TR.
      var mid = [(BL0[0] + BR0[0]) / 2, (BL0[1] + BR0[1]) / 2], mid2 = [mid[0] + TR[0] - TL[0], mid[1] + TR[1] - TL[1]];
      var BL = inter(TL, BL0, mid, mid2), BR = inter(TR, BR0, mid, mid2);
      var W = (dist(TL, TR) + dist(BL, BR)) / 2, H = (dist(TL, BL) + dist(TR, BR)) / 2;
      var rv = 0.30, ru = rv * H / W;                 // biseau / arrondi : 30 % de la hauteur du rabat
      function M(p) { var u = p[0], v = p[1];          // carré unité -> quadrilatère du rabat
        return [(1 - u) * (1 - v) * TL[0] + u * (1 - v) * TR[0] + u * v * BR[0] + (1 - u) * v * BL[0],
                (1 - u) * (1 - v) * TL[1] + u * (1 - v) * TR[1] + u * v * BR[1] + (1 - u) * v * BL[1]]; }
      var ins = 0.09;                                 // surpiqûre du rabat, comme sur les autres poches
      out.push(els[g + 2].replace(/points="[^"]*"/, 'points="' + S(shape(sh, rv, ru, 0).map(M)) + '"'));
      out.push('<polygon points="' + S(shape(sh, rv, ru, ins).map(M)) + '" fill="none" stroke="var(--stitch)" stroke-width="1" stroke-linejoin="round" stroke-dasharray="4 3"/>');
      var B = M([0.1, sh === 'p' ? 0.62 : 0.58]);     // bouton décalé vers le bord extérieur de la manche (u petit = côté extérieur, sur les deux manches)
      out.push(els[g + 3].replace(/cx="[^"]*"/, 'cx="' + B[0].toFixed(1) + '"').replace(/cy="[^"]*"/, 'cy="' + B[1].toFixed(1) + '"'));
    }
    return out.join('');
  };
})();
