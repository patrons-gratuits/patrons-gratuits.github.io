/* Rendu « toile de lin » des croquis (note 61, 18 décembre 2026).
   Une texture de tissu discrète est posée sur les SEULES zones de tissu des croquis (les remplissages var(--fabric) et var(--fabric2)) :
   les contours, le mannequin et les boutons restent lisses. La couleur de chaque modèle vient de couleurs-modeles.css.
   Aucun dessin n'est modifié : ce script repère les croquis déjà tracés (et les retraite s'ils sont redessinés).

   ──────────────  RÉGLAGES (les seuls à toucher)  ──────────────
   force  : intensité générale de la texture. 1 = première version validée (18/12 matin) ; 0,6 = actuelle, atténuée ; 0 = aucune texture ; 2 = plus marquée.
   fils   : netteté des fils (quadrillage du tissage), en plus de « force ». 1 = validé.
   irreg  : irrégularité (légers nuages clairs/foncés du tissu), en plus de « force ». 1 = validé.
   fin    : finesse du tissage. 1 = validé ; 1,5 = fils plus fins ; 0,7 = fils plus gros.
   modeles: réglages propres à un modèle, par exemple { 'robe-bea': { fin: 1.8, force: 0.35, irreg: 0.3 } } pour un tissu plus fin sur la robe Béa (force, fils, irreg, fin acceptés).
   Pour couper la texture partout, mettre force à 0 (ou retirer ce script des pages). */
(function () {
  'use strict';
  var CFG = { force: 0.6, fils: 1, irreg: 1, fin: 1, modeles: { 'robe-bea': { fin: 1.8, force: 0.35, irreg: 0.3 } } };   /* modeles : réglages propres à un modèle (ici la robe Béa : tissu plus fin) */
  window.CqToile = { cfg: CFG, apply: apply };

  var NS = 'http://www.w3.org/2000/svg', XL = 'http://www.w3.org/1999/xlink', TILE = 256, uid = 0;
  var IMG_FILS = '/images/toile-fils.webp', IMG_IRREG = '/images/toile-irreg.webp';   /* tuiles raccordables, 256 × 256 */
  var FILLS = { 'var(--fabric)': 1, 'var(--fabric2)': 2 };

  function el(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) { if (k === 'href') e.setAttributeNS(XL, 'xlink:href', attrs[k]); e.setAttribute(k, attrs[k]); }
    if (parent) parent.appendChild(e);
    return e;
  }
  function clamp(x) { return Math.max(0, Math.min(1, x)); }

  function apply(sv) {
    if (!sv || sv.tagName.toLowerCase() !== 'svg') return;
    var old = sv.querySelector('defs[data-toile]');
    if (old) { if (sv.__toileN === sv.getElementsByTagName('*').length) return; old.remove(); }   /* déjà traité et inchangé */
    if (CFG.force <= 0) return;
    var nodes = [].filter.call(sv.querySelectorAll('[fill="var(--fabric)"],[fill="var(--fabric2)"]'), function (e) { return e.tagName.toLowerCase() !== 'circle'; });   /* boutons : restent unis */
    if (!nodes.length) return;
    var mh = sv.closest ? sv.closest('[data-modele]') : null, mc = (mh && CFG.modeles[mh.getAttribute('data-modele')]) || {};
    var K = function (k) { return mc[k] !== undefined ? mc[k] : CFG[k]; };
    var id = ++uid, sz = TILE / (K('fin') || 1);
    var defs = el('defs', { 'data-toile': '1' });
    [1, 2].forEach(function (n) {
      var p = el('pattern', { id: 'cq-toile-' + id + '-' + n, patternUnits: 'userSpaceOnUse', width: sz, height: sz }, defs);
      el('rect', { width: sz, height: sz, fill: n === 1 ? 'var(--fabric)' : 'var(--fabric2)' }, p);
      el('image', { href: IMG_IRREG, width: sz, height: sz, opacity: clamp(K('force') * K('irreg')), preserveAspectRatio: 'none' }, p);
      el('image', { href: IMG_FILS, width: sz, height: sz, opacity: clamp(K('force') * K('fils')), preserveAspectRatio: 'none' }, p);
    });
    sv.insertBefore(defs, sv.firstChild);
    [].forEach.call(nodes, function (e) {
      e.setAttribute('fill', 'url(#cq-toile-' + id + '-' + FILLS[e.getAttribute('fill')] + ')');
    });
    sv.__toileN = sv.getElementsByTagName('*').length;
  }

  var queued = false;
  function scan() {
    queued = false;
    [].forEach.call(document.querySelectorAll('svg'), function (s) {
      if (s.querySelector('[fill="var(--fabric)"],[fill="var(--fabric2)"]')) apply(s);
    });
  }
  function queue() { if (!queued) { queued = true; (window.requestAnimationFrame || setTimeout)(scan); } }
  function start() {
    new MutationObserver(queue).observe(document.documentElement, { childList: true, subtree: true });
    queue();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
