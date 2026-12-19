/* Coupe de la robe saharienne : trois niveaux (cintrée, confortable, ample) et aisances en cm.
   Le patron garde ses réglages internes (aisance de taille et de poitrine en %, réduction de la pince de taille du devant) :
   ce module convertit une aisance finie visée (cm) en ces réglages, avec le moteur du patron.
   Utilisable dans le navigateur (window.Coupe) et dans Node (module.exports), pour les tests. */
(function (root) {
  'use strict';
  var CAP = 7;            /* pince du devant : ouverture maximale à la taille (cm) */
  var BASE_DEF = 0.20;    /* aisance de taille de base par défaut (fraction du tour de taille) */
  var BUST_DEF = 0.14;    /* aisance de poitrine par défaut (fraction du tour de poitrine) */
  var BASE_MAX = 0.30;
  var SEASON = 4;         /* cm ajoutés à la taille et à la poitrine en demi-saison */
  var CINT = { w: 5, b: 8 };         /* cintrée : aisance de taille finie et de poitrine (cm, été) */
  var AMPLE = { w: 5, b: 3.5 };      /* ample : écart avec le défaut, à la taille et à la poitrine (cm) */
  var BUST_MIN = 6, BUST_MAX = 24;   /* limites de l'aisance de poitrine (cm) */
  var WMIN = 2.5;                    /* aisance de taille finie minimale (cm) */
  function r3(x) { return Math.round(x * 10000) / 10000; }
  function dist(a, b) { return Math.hypot(a.x - b.x, a.y - b.y); }

  /* E : moteur (PatternEngine), D : données de la robe, ovBase : fonction qui renvoie les réglages du patron (hors aisances de taille et de poitrine et hors pince) */
  function create(E, D, ovBase) {
    function geo(m, R, baseFrac, bustFrac, season) {
      var ov = ovBase(m, season);
      ov['#P_ReductionPinceTaille'] = R; ov['#B_AisanceTaille'] = baseFrac; ov['#B_AisancePoitrine'] = bustFrac;
      var res = E.computeBlock(D, 0, ov, { chain: true }), g = function (k) { return res.names.get(k); };
      var fh = Math.abs(g('FwaistS').x - g('FcfWaist').x), fd = dist(g('Fdart1'), g('Fdart2'));
      var bh = Math.abs(g('Dwaist').x - g('DcbWaist').x), bd = dist(g('Ddart1'), g('Ddart2'));
      var D0 = dist(g('Fdart1S'), g('Fdart2'));   /* ouverture de la pince du devant à réduction 0 */
      return { fh: fh, fd: fd, bh: bh, bd: bd, D0: D0 };
    }
    function meas(m) { return { TT: m.M_TourTaille, BX: m.M_PoitrineDevant + m.M_TourPoitrineHaut - m.M_PoitrineHautDevant }; }
    /* aisance de taille finie (cm) et pince du devant pour des réglages donnés */
    function finished(m, R, baseFrac, bustFrac, season) {
      var M = meas(m), g = geo(m, R, baseFrac, bustFrac, season);
      return { w: 2 * ((g.fh - g.fd) + (g.bh - g.bd)) - M.TT, fd: g.fd, bd: g.bd };
    }
    /* réglages internes pour une aisance de taille finie w et de poitrine b (cm) */
    function solve(m, w, b, season) {
      var M = meas(m), TT = M.TT, bustFrac = b / M.BX;
      function at(baseCm) {   /* à réduction 0 : largeur du devant, ouverture de pince, besoin de pince */
        var g = geo(m, 0, baseCm / TT, bustFrac, season);
        var Fn = (TT + w) / 2 - (TT + baseCm) / 4;
        return { fh: g.fh, D0: g.D0, need: g.fh - Fn };
      }
      var base = BASE_DEF * TT, a = at(base), notes = [];
      if (a.need < 0) {   /* taille plus ample que la réduction maximale : on augmente l'aisance de base */
        var tries = 0;
        while (a.need < -0.005 && tries++ < 6 && base < BASE_MAX * TT) {
          base = Math.min(BASE_MAX * TT, base + (-a.need) * 4); a = at(base);
        }
        if (a.need < 0) notes.push('max');
      } else if (a.need > Math.min(CAP, a.D0)) {   /* trop serrée pour la pince : on réduit l'aisance de base */
        var lo = 0, hi = base, a0 = at(0);
        if (a0.need > Math.min(CAP, a0.D0) + 1e-6) { base = 0; a = a0; notes.push('min'); }
        else {
          for (var i = 0; i < 18; i++) { var mid = (lo + hi) / 2, am = at(mid); if (am.need <= Math.min(CAP, am.D0)) lo = mid; else hi = mid; }
          base = lo; a = at(base);
        }
      }
      var d = Math.max(0, Math.min(a.need, Math.min(CAP, a.D0)));
      var R = a.D0 > 0 ? Math.max(0, Math.min(1, 1 - d / a.D0)) : 1;
      var res = finished(m, R, base / TT, bustFrac, season);
      return { baseFrac: r3(base / TT), R: r3(R), bustFrac: r3(bustFrac), w: res.w, fd: res.fd, bd: res.bd, notes: notes };
    }
    /* niveaux : aisance de taille finie et de poitrine visées (cm) pour une saison (0 : été, 1 : demi-saison) */
    function levels(m, season) {
      var M = meas(m), s = season ? SEASON : 0;
      var def = finished(m, 0.2, BASE_DEF, BUST_DEF, season), bd = BUST_DEF * M.BX;
      return {
        c: { w: CINT.w + s, b: CINT.b + s },
        m: { w: def.w + s, b: bd + s },
        a: { w: def.w + AMPLE.w + s, b: bd + AMPLE.b + s }
      };
    }
    function levelSolve(m, key, season) { var L = levels(m, season)[key]; var s = solve(m, L.w, L.b, season); s.target = L; return s; }
    /* niveau correspondant à une aisance (tolérance 0,3 cm), ou '' */
    function match(m, w, b, season) {
      var L = levels(m, season), k, best = '';
      for (k in L) if (Math.abs(L[k].w - w) <= 0.3 && Math.abs(L[k].b - b) <= 0.3) best = k;
      return best;
    }
    /* aisance de taille minimale et maximale pour une aisance de poitrine donnée */
    function limits(m, b, season) {
      var lo = solve(m, -50, b, season), hi = solve(m, 200, b, season);
      return { wmin: Math.max(WMIN, lo.w), wmax: hi.w, bmin: BUST_MIN, bmax: BUST_MAX };
    }
    return { geo: geo, finished: finished, solve: solve, levels: levels, levelSolve: levelSolve, match: match, limits: limits, meas: meas };
  }
  var api = { create: create, CAP: CAP, BASE_DEF: BASE_DEF, BUST_DEF: BUST_DEF, SEASON: SEASON, BUST_MIN: BUST_MIN, BUST_MAX: BUST_MAX, WMIN: WMIN };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.Coupe = api;
})(typeof window !== 'undefined' ? window : this);
