/* poche-composer.js — menu des pages de poches plaquées « dans l'ordre de construction » (note 38).
   S'appuie sur poches.js (FR) / en/poches.js (EN) : les champs, les boutons radio et le calcul restent ceux de poches.js ;
   ce fichier ajoute les sections qui se referment (une seule ouverte à la fois), les pastilles Entrée et Soufflet,
   les résumés des bandeaux fermés, le niveau de difficulté qui suit la réalisation, et le changement de soufflet
   (passage à l'adresse correspondante, réglages conservés dans l'adresse). */
(function () {
  'use strict';
  var EN = /^en/i.test(document.documentElement.lang || '');
  var $ = function (i) { return document.getElementById(i); };
  var S = EN ? {
    sec: { taille: 'Size', entree: 'Opening', souf: 'Gusset', revers: 'Facing', bas: 'Pocket bottom', rabat: 'Flap' },
    droite: 'Straight', inclinee: 'Slanted', sdroite: 'straight', sinclinee: 'slanted',
    pills: { none: 'No gusset', lat: 'Side gussets', dbl: 'Double gusset', cen: 'Centre pleat' },
    sum: { none: 'none', lat: 'side gussets', one: ', one piece', dbl: 'double', cen: 'centre pleat', ext: 'outside pleat', int: 'inside pleat', rap: ', applied gussets' },
    sans: 'no flap', cm: 'cm', inch: 'in',
    expl: {
      lat: 'Standard: a strip runs around the sides and bottom. One piece: the face and the gusset pleats on the same piece, facing included.',
      dbl: 'Standard: a strip runs around the sides and bottom. Applied: gussets cut separately, longer but neater.',
      cen: 'The facing is a separate piece, sewn on.'
    },
    lvl: { simple: ['●○○○', 'Beginner'], cen: ['●●○○', 'Easy'], lat: ['●●○○', 'Easy'], sou1: ['●●●○', 'Intermediate'], dbl: ['●●●○', 'Intermediate'], sou2: ['●●●●', 'Advanced'] }
  } : {
    sec: { taille: 'Taille', entree: 'Entrée', souf: 'Soufflet', revers: 'Revers', bas: 'Bas de poche', rabat: 'Rabat' },
    droite: 'Droite', inclinee: 'Inclinée', sdroite: 'droite', sinclinee: 'inclinée',
    pills: { none: 'Pas de soufflet', lat: 'Soufflets latéraux', dbl: 'Double soufflet', cen: 'Soufflet central' },
    sum: { none: 'aucun', lat: 'latéraux', one: ', en une pièce', dbl: 'double', cen: 'central', ext: 'pli extérieur', int: 'pli intérieur', rap: ', soufflets rapportés' },
    sans: 'sans rabat', cm: 'cm', inch: 'in',
    expl: {
      lat: 'Standard : une bande fait le tour des côtés et du fond. En une pièce : la face et les plis des soufflets sur la même pièce, revers intégré.',
      dbl: 'Standard : une bande fait le tour des côtés et du fond. Rapportés : soufflets coupés à part, plus long mais plus net.',
      cen: 'Le revers est rapporté.'
    },
    lvl: { simple: ['●○○○', 'Débutant'], cen: ['●●○○', 'Facile'], lat: ['●●○○', 'Facile'], sou1: ['●●●○', 'Intermédiaire'], dbl: ['●●●○', 'Intermédiaire'], sou2: ['●●●●', 'Confirmé'] }
  };
  var FAM = { simple: 'none', lat: 'lat', sou1: 'lat', cen: 'cen', dbl: 'dbl', sou2: 'dbl' };
  var PAGE = { none: 'poches-simple.html', lat: 'poches-soufflets-lateraux.html', dbl: 'poches-double-soufflet.html', cen: 'poches-soufflet-central.html' };
  var ORDER = ['taille', 'entree', 'souf', 'revers', 'bas', 'rabat'];
  var secs = {}, built = false, lastA = 0;

  function fv(n) { var e = $('v_' + n); if (!e || e.value === '') return ''; var v = parseFloat(e.value); if (isNaN(v)) return ''; return U === 'cm' ? fm(v) : r2(v); }
  function unit() { return U === 'cm' ? S.cm : S.inch; }
  function inclined() { var e = $('v_A_biseau_entree'); return !!e && parseFloat(e.value) > 0; }
  function pliI() { var r = document.querySelector('.pl:checked'); return r && r.value === 'i'; }

  function summary(k) {
    var fam = FAM[cur], t;
    switch (k) {
      case 'taille': return fv('H_poche') + ' × ' + fv('L_poche') + ' ' + unit();
      case 'entree': return inclined() ? S.sinclinee + ', ' + fv('A_biseau_entree') + '°' : S.sdroite;
      case 'souf':
        if (fam === 'none') return S.sum.none;
        t = S.sum[fam];
        if (fam === 'dbl' || fam === 'cen') t += ', ' + (pliI() ? S.sum.int : S.sum.ext);
        if (cur === 'sou1') t += S.sum.one;
        if (cur === 'sou2') t += S.sum.rap;
        return t;
      case 'revers': return fv('H_revers') + ' ' + unit();
      case 'bas': { var c = document.querySelector('.pc:checked'), f = c && TYPES[cur].forms.find(function (x) { return x.id === c.value; }); return f ? f.label.toLowerCase() : ''; }
      case 'rabat': { var rb = rabId(); return rb ? RAB[rb][1].toLowerCase() + ', ' + fv('Prop_H_rabat') + ' ' + unit() : S.sans; }
    }
    return '';
  }
  function title(k) { var d = secs[k]; return d.querySelector('summary'); }
  function upd(k) { var d = secs[k]; if (!d) return; var s = d.querySelector('summary'); s.textContent = d.open ? S.sec[k] : S.sec[k] + ' : ' + summary(k); }

  function pillBtn(txt, key) { var b = document.createElement('button'); b.type = 'button'; b.className = 'p'; b.dataset.k = key; b.textContent = txt; b.setAttribute('aria-pressed', 'false'); return b; }

  function build() {
    ORDER.forEach(function (k) {
      var d = $('cs_' + k); if (!d) return; secs[k] = d;
      d.addEventListener('toggle', function () { if (d.open) ORDER.forEach(function (o) { if (o !== k && secs[o] && secs[o].open) secs[o].open = false; }); upd(k); });
    });
    /* Entrée : Droite | Inclinée */
    var eb = $('entbox');
    if (eb) {
      eb.innerHTML = '<div class="opts h" role="group"></div>'; var g = eb.firstChild;
      var bd = pillBtn(S.droite, 'd'), bi = pillBtn(S.inclinee, 'i'); g.appendChild(bd); g.appendChild(bi);
      bd.onclick = function () { var e = $('v_A_biseau_entree'); if (!e) return; var v = parseFloat(e.value); if (v > 0) lastA = v; setA(0); };
      bi.onclick = function () {
        var e = $('v_A_biseau_entree'); if (!e || inclined()) return;
        var H = parseFloat($('v_H_poche').value), L = parseFloat($('v_L_poche').value), a = lastA > 0 ? lastA : 15;
        if (U !== 'cm') { H = toCm(H); L = toCm(L); }
        if (H > 0 && L > 0) { var mx = Math.floor(Math.atan(0.5 * H / L) * 180 / Math.PI); a = Math.max(1, Math.min(a, mx, 25)); }
        setA(a);
      };
    }
    /* Soufflet : liste de pastilles (l'adresse change avec le soufflet) */
    var sb = $('soufbox');
    if (sb) {
      sb.innerHTML = '<div class="opts v" role="group" id="soufpills"></div>'; var sg = sb.firstChild;
      ['none', 'lat', 'dbl', 'cen'].forEach(function (k) { var b = pillBtn(S.pills[k], k); b.onclick = function () { goSouf(k); }; sg.appendChild(b); });
    }
    var ve = document.createElement('p'); ve.className = 'hint'; ve.id = 'vexpl'; var vb = $('varbox'); if (vb) vb.parentNode.appendChild(ve);
    document.addEventListener('change', function (ev) { if (ev.target && ev.target.classList && ev.target.classList.contains('vr')) sync(); });
    var o = null; try { o = sessionStorage.getItem('cp_open'); sessionStorage.removeItem('cp_open'); } catch (e) { }
    var first = (o && secs[o.replace(/^cs_/, '')]) ? o.replace(/^cs_/, '') : 'taille';
    secs[first].open = true;
    built = true; sync();
    if (o && secs[first]) { try { secs[first].scrollIntoView({ block: 'start' }); } catch (e) { } }
  }
  function setA(a) { var e = $('v_A_biseau_entree'); if (!e) return; e.value = String(a); e.dispatchEvent(new Event('input', { bubbles: true })); }

  function goSouf(k) {
    if (FAM[cur] === k) return;
    var p = new URLSearchParams();
    FIELDS.forEach(function (f) {
      var n = f[0], e = $('v_' + n); if (!e || e.value === '' || isNaN(parseFloat(e.value))) return;
      if (PROPCM[n] ? !touched[n] : Math.abs(parseFloat(e.value) - fromCm(dv(n))) < 1e-6) return;   /* valeurs d'origine : celles de la nouvelle page */
      p.set(n, e.value);
    });
    var pc = document.querySelector('.pc:checked'); if (pc) p.set('forme', pc.value);
    var rb = rabId(); if (rb) p.set('rabat', rb);
    var pl = document.querySelector('.pl:checked'); if (pl) p.set('pli', pl.value);
    var sd = document.querySelector('.sd:checked'); if (sd && inclined()) p.set('cote', sd.value);
    var sm = $('v_seam'); if (sm && sm.value !== '') p.set('marge', sm.value);
    try { sessionStorage.setItem('cp_open', 'cs_souf'); } catch (e) { }
    location.href = PAGE[k] + (p.toString() ? '?' + p.toString() : '');
  }

  function sync() {
    if (!built) return;
    var inc = inclined(), a = $('v_A_biseau_entree');
    if (inc && a) lastA = parseFloat(a.value);
    var w = $('w_A_biseau_entree'); if (w) w.style.display = inc ? '' : 'none';
    [].forEach.call(document.querySelectorAll('#entbox button.p'), function (b) { var on = (b.dataset.k === 'i') === inc; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
    var fam = FAM[cur], act = null;
    [].forEach.call(document.querySelectorAll('#soufpills>button.p'), function (b) { var on = b.dataset.k === fam; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); if (on) act = b; });
    var pb = $('plibox'); if (pb && act && (fam === 'dbl' || fam === 'cen') && pb.previousElementSibling !== act) act.after(pb);
    var ex = $('vexpl'); if (ex) ex.textContent = S.expl[fam] || '';
    var lv = S.lvl[cur], lp = document.querySelector('p.lvl'); if (lv && lp) { var sp = lp.querySelector('.lvw'); if (sp) { sp.textContent = lv[1]; if (lp.firstChild && lp.firstChild.nodeType === 3) lp.firstChild.nodeValue = lv[0] + ' '; } }
    ORDER.forEach(upd);
  }
  window.CP = { sync: sync };
  build();
})();
