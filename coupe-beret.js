/* Coupe du béret basque – fichier de référence (note 86)
   Dessine la vue en coupe dans l'axe du décalage, à partir des mêmes grandeurs que le patron.
   Usage : drawCoupeBeret(svgElement, {T, D, H, P, Hb}, {lang:'fr'|'en', compact:false|true})
     T  = tour de tête + aisance (cm)       D  = diamètre du béret (cm)
     H  = hauteur (cm)                     P  = décalage en % (0–80), comme le curseur
     Hb = hauteur du bandeau (cm)
   compact = true sur écran étroit (< 600 px) : 3 cotes seulement, textes x2, cadrage serré.
   Géométrie identique à geom()/sidePoly() de la page : r = T/2π, R = D/2, d = P/100·(R − r).
   Les deux longueurs affichées sont les largeurs de la pièce « Côté » dans l'axe du décalage. */
function drawCoupeBeret(svg, p, o) {
  o = o || {};
  const bare = !!o.bare;   // note 88 : téléphone, silhouette seule (ni cotes, ni axe, ni pointillés)
  const en = o.lang === 'en', compact = !!o.compact;
  const L = en ? { D: 'Diameter', H: 'Height', O: 'Offset', B: 'Headband' }
               : { D: 'Diamètre', H: 'Hauteur', O: 'Décalage', B: 'Bandeau' };
  const fmt = v => { const s = String(Math.round(v * 10) / 10); return en ? s : s.replace('.', ','); };
  const r = p.T / (2 * Math.PI), R = p.D / 2, H = p.H, d = p.P / 100 * Math.max(0, R - r), Hb = p.Hb;
  const Y = z => -z, dome = 1, C = '#5e3426', F = '#cd977f', A = '#b0533a', G = '#6b7a82', B = '#3a6fc4';
  const xs = d + r, xl = d - r;                         // bords du bandeau
  const lg = Math.hypot(R + xl, H), ct = Math.hypot(R - xs, H); // largeurs du côté (gauche / droite)
  const K = compact ? 2 : 1;                            // facteur de taille des textes
  // dessus : galette presque plate (quadratique, flèche 1 cm)
  const N = 80, dp = [];
  for (let i = 0; i <= N; i++) { const u = i / N; dp.push([(2 * u - 1) * R, (1 - u) * (1 - u) * H + 2 * u * (1 - u) * (H + 2 * dome) + u * u * H]); }
  const pts = [[xl, 0], ...dp, [xs, 0]];
  const cut = (a, b, l) => { const dx = b[0] - a[0], dz = b[1] - a[1], n = Math.hypot(dx, dz); return [a[0] + dx * l / n, a[1] + dz * l / n]; };
  // arrondi de chaque bord proportionnel à la largeur du côté correspondant (identique si décalage 0)
  const rad = l => Math.max(0.6, Math.min(3, 0.22 * l)), aL = rad(lg), aR = rad(ct), step = 2 * R / N;
  const iL = 1, iR = pts.length - 2, nL = Math.max(1, Math.round(aL / step)), nR = Math.max(1, Math.round(aR / step));
  const pL0 = cut(pts[iL], pts[0], Math.min(aL, lg * .45)), pL1 = pts[iL + nL];
  const pR0 = cut(pts[iR], pts[iR + 1], Math.min(aR, ct * .45)), pR1 = pts[iR - nR];
  let path = `M${xl},${Y(0)} L${pL0[0]},${Y(pL0[1])} Q${pts[iL][0]},${Y(pts[iL][1])} ${pL1[0]},${Y(pL1[1])}`;
  for (let i = iL + nL + 1; i < iR - nR; i++) path += ` L${pts[i][0]},${Y(pts[i][1])}`;
  path += ` L${pR1[0]},${Y(pR1[1])} Q${pts[iR][0]},${Y(pts[iR][1])} ${pR0[0]},${Y(pR0[1])} L${xs},${Y(0)}`;
  const t = (x, y, s, a, c, w, fs) => `<text x="${x}" y="${y}" text-anchor="${a || 'middle'}" font-size="${(fs || 1.15) * K}" font-weight="${w || 400}" fill="${c || G}" font-family="Arial, sans-serif">${s}</text>`;
  let s = bare ? '' : `<line x1="0" y1="0.6" x2="0" y2="${Y(H + dome + 0.6)}" stroke="${G}" stroke-width=".07" stroke-dasharray=".4 .3"/>`;
  s += `<path d="${path} Z" fill="${F}"/><path d="${path}" fill="none" stroke="${C}" stroke-width=".4" stroke-linejoin="round" stroke-linecap="round"/>`;
  if (!bare) s += `<line x1="${xl}" y1="0" x2="${xs}" y2="0" stroke="${B}" stroke-width=".12" stroke-dasharray=".5 .4"/>`;
  s += `<rect x="${xl}" y="${Y(Hb)}" width=".45" height="${Hb}" rx=".2" fill="${C}"/><rect x="${xs - .45}" y="${Y(Hb)}" width=".45" height="${Hb}" rx=".2" fill="${C}"/>`;
  if (!bare) {
  // cotes
  s += t(0, Y(H + dome) - 0.9 * K, `${L.D} ${fmt(2 * R)} cm`, 'middle', A, 700);
  const hx = -R - (compact ? 1.3 : 4.5);
  s += `<path d="M${hx - .4},0 h.8 M${hx},0 V${Y(H)} M${hx - .4},${Y(H)} h.8" stroke="${A}" stroke-width=".09" fill="none"/>`;
  s += t(hx - .5, Y(H / 2) - .2 * K, L.H, 'end', A, 700) + t(hx - .5, Y(H / 2) + 1.1 * K, `${fmt(H)} cm`, 'end', A, 700);
  if (!compact) {
    s += t((xl - R) / 2 - 1.2, Y(H / 2) + .9, `${fmt(lg)} cm`, 'end', C, 700);   // largeur du côté, gauche
    s += t((xs + R) / 2 + 1.2, Y(H / 2) + .9, `${fmt(ct)} cm`, 'start', C, 700); // largeur du côté, droite
    s += t(d, Y(Hb / 2) + .5, `${L.B} ${fmt(Hb)} cm`, 'middle', A, 700);         // bandeau, à l'intérieur
  }
  const zy = 1.6;
  s += `<path d="M0,${zy - .4} v.8 M0,${zy} H${d} M${d},${zy - .4} v.8" stroke="${A}" stroke-width=".09" fill="none"/>`;
  s += t(d + .7, zy + .4 * K, `${L.O} ${fmt(d)} cm`, 'start', A, 700);
  }
  svg.innerHTML = s;
  // cadrage : échelle fixe sur ordinateur (une coupe plus grande s'affiche plus grande) ;
  // sur mobile, cadrage serré sur le dessin pour garder les textes lisibles
  if (bare) { const b = svg.getBBox(); svg.setAttribute('viewBox', `${b.x - .5} ${b.y - .5} ${b.width + 1} ${b.height + 1}`); }
  else if (compact) { const b = svg.getBBox(); svg.setAttribute('viewBox', `${b.x - .8} ${b.y - .8} ${b.width + 1.6} ${b.height + 1.6}`); }
  else svg.setAttribute('viewBox', '-31 -12.5 59 17');
}
