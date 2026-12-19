/* accueil-familles.js — vignettes « Sahariennes » et « Robes » de la page d'accueil (FR et EN).
   Deux vêtements côte à côte, à la même échelle, alignés aux épaules, chacun dans sa couleur de page.
   À charger après croquis.js et croquis-robe.js. Remplace robe-mini-accueil.js
   et l'image images/famille-sahariennes.svg dans la vignette Sahariennes.
   Prototype testé le 4 décembre 2026 sur la page d'accueil en ligne. */
(function () {
  var NS = 'http://www.w3.org/2000/svg';

  // Recadre un croquis sur son contenu ; renvoie sa hauteur (unités du croquis).
  function fit(s) {
    s.removeAttribute('width'); s.removeAttribute('height');
    var b = s.getBBox();
    s.setAttribute('viewBox', (b.x - 4) + ' ' + (b.y - 4) + ' ' + (b.width + 8) + ' ' + (b.height + 8));
    return b.height + 8;
  }

  // Place deux croquis côte à côte ; ha et hb sont leurs hauteurs dans la même unité (cm × 8).
  function duo(ph, a, b, ha, hb) {
    var w = document.createElement('div');
    w.className = 'fam-duo';
    w.style.cssText = 'display:flex;align-items:flex-start;justify-content:center;gap:6%;height:88%;width:100%;margin-top:3%';
    ph.innerHTML = ''; ph.appendChild(w); w.appendChild(a); w.appendChild(b);
    var m = Math.max(ha, hb);
    a.style.height = (100 * ha / m) + '%'; a.style.width = 'auto';
    b.style.height = (100 * hb / m) + '%'; b.style.width = 'auto';
  }

  function svg(ph, label, vars) {
    var s = document.createElementNS(NS, 'svg');
    s.setAttribute('role', 'img'); s.setAttribute('aria-label', label);
    if (vars) s.setAttribute('style', vars);
    ph.appendChild(s);                      // doit être dans la page pour getBBox()
    return s;
  }

  var EN = (document.documentElement.lang || '').indexOf('en') === 0;
  var T = EN ? {
    bea: 'Béa dress, midi length, front view',
    rs: 'Safari dress, midi length, front view',
    h: 'Men’s safari jacket, front view',
    f: 'Women’s safari jacket, front view'
  } : {
    bea: 'Robe Béa, longueur midi, vue de face',
    rs: 'Robe saharienne, longueur midi, vue de face',
    h: 'Saharienne homme, vue de face',
    f: 'Saharienne femme, vue de face'
  };

  // ---------- Robes : Béa (gauche) + robe saharienne (droite), toutes deux en midi ----------
  try {
    var ph = document.querySelector('a[href$="robes.html"] .ph');
    if (ph && window.CroquisRobe && window.SahCroquis && SahCroquis.drawDress) {
      ph.innerHTML = '';
      var bea = svg(ph, T.bea, '--fabric:#f0c978;--fabric2:#ddb96e;--ink:#3b2f22;--stitch:#846f42');
      bea.setAttribute('data-modele', 'robe-bea');   /* texture plus fine (toile.js) */
      var rs = svg(ph, T.rs, '--fabric:#c8766b;--fabric2:#b86d62;--ink:#3b2f22;--stitch:#6e413b'); // fuchsia de la page Robes
      CroquisRobe.draw(bea, { vue: 'face', longueur: 'moyenne', poche: 'passepoil', nbPoches: 2, silhouette: false });
      bea.querySelectorAll('text').forEach(function (t) { t.remove(); });
      bea.setAttribute('aria-label', T.bea);   /* CroquisRobe.draw remet un texte alternatif français : on rétablit celui de la langue de la page */
      SahCroquis.drawDress(rs,
        { genre: 'f', man: 'c', epa: true, pat: false, pmc: false, emp: 0, fen: '0', same: 1, ps: 'p', psr: 1, pss: 'e', pb: 'p', pbr: 1, pbs: 'e' },
        'p', 'face',
        // = RLEN.midi de saharienne-style.js, sans silhouette (legs:0)
        { ext: 33, flare: 3.5, dChest: 2, dSpread: 1.5, dLow: 8, btnStop: 18, waist: 40, waistIn: 0.11, trueW: 1.35,
          slitSide: 12, slitBack: 18, flapOver: 0.25, belt: 0, legs: 0, floor: 137, knee: 93 });
      // Échelles : croquis-robe.js = 4 unités/cm, croquis.js = 8 unités/cm -> on double la hauteur de la Béa.
      duo(ph, bea, rs, fit(bea) * 2, fit(rs));
    }
  } catch (e) {}

  // ---------- Sahariennes : homme (gauche, bleu) + femme (droite, vert sauge) ----------
  try {
    var ps = document.querySelector('a[href$="sahariennes.html"] .ph');
    if (ps && window.SahCroquis) {
      ps.innerHTML = '';
      var base = { man: 'l', epa: true, pat: true, pmc: false, emp: 0, fen: '0', same: 1, ps: 'c', psr: 1, pss: 'i', pb: 'l', pbr: 1, pbs: 'i' };
      var h = svg(ps, T.h, '--fabric:#ae9e8a;--fabric2:#a0917f;--ink:#3b2f22;--stitch:#60574c');   // couleur de la page homme (note 61)
      var f = svg(ps, T.f, '--fabric:#688f95;--fabric2:#608489;--ink:#3b2f22;--stitch:#394f52');   // couleur de la page femme (note 61)
      SahCroquis.draw(h, Object.assign({}, base, { genre: 'h' }), 'p', 'face');
      SahCroquis.draw(f, Object.assign({}, base, { genre: 'f', ps: 'p', pss: 'e', pb: 'p', pbs: 'e' }), 'p', 'face');
      duo(ps, h, f, fit(h), fit(f));      // même échelle pour les deux (croquis.js)
    }
  } catch (e) {}
  // ---------- Page Sahariennes : une vignette par coupe (note 62), data-fam-sah="h|f" ----------
  try {
    var cards = document.querySelectorAll('.ph[data-fam-sah]');
    if (cards.length && window.SahCroquis) {
      var b0 = { man: 'l', epa: true, pat: true, pmc: false, emp: 0, fen: '0', same: 1, ps: 'c', psr: 1, pss: 'i', pb: 'l', pbr: 1, pbs: 'i' };
      [].forEach.call(cards, function (c) {
        var fem = c.getAttribute('data-fam-sah') === 'f';
        c.innerHTML = '';
        var sv = svg(c, fem ? T.f : T.h, fem ? '--fabric:#688f95;--fabric2:#608489;--ink:#3b2f22;--stitch:#394f52'
                                             : '--fabric:#ae9e8a;--fabric2:#a0917f;--ink:#3b2f22;--stitch:#60574c');
        SahCroquis.draw(sv, Object.assign({}, b0, fem ? { genre: 'f', ps: 'p', pss: 'e', pb: 'p', pbs: 'e' } : { genre: 'h' }), 'p', 'face');
        fit(sv); c.style.position = 'relative'; c.style.width = '100%'; sv.style.position = 'absolute'; sv.style.left = sv.style.top = '8px'; sv.style.width = sv.style.height = 'calc(100% - 16px)';
      });
    }
  } catch (e) {}
})();
