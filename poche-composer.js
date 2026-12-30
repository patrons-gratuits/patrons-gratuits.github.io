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
    sec: { taille: 'Size', entree: 'Opening', souf: 'Gusset', soufT: { lat: 'Side gusset', cen: 'Centre gusset', dbl: 'Double gusset' }, revers: 'Facing', bas: 'Pocket bottom', rabat: 'Flap' },
    droite: 'Straight', inclinee: 'Slanted', sdroite: 'straight', sinclinee: 'slanted',
    sum: { none: 'none', std: ', standard', one: ', one piece', rap: ', applied gussets', ext: 'outward', int: 'inward', lat: 'side', pli: 'pleat' },
    sans: 'no flap', cm: 'cm', inch: 'in',
    expl: {
      lat: 'Standard: a strip runs around the sides and bottom. One piece: the face and the gusset pleats on the same piece, facing included.',
      dbl: 'Standard: a strip runs around the sides and bottom. Applied: gussets cut separately, longer but neater.',
      cen: ''
    },
    rev: 'The facing is a separate piece, sewn on.', pli: 'Pleat',
    lvl: { simple: ['●○○○', 'Beginner'], cen: ['●●○○', 'Easy'], lat: ['●●○○', 'Easy'], sou1: ['●●●○', 'Intermediate'], dbl: ['●●●○', 'Intermediate'], sou2: ['●●●●', 'Advanced'] }
  } : {
    sec: { taille: 'Taille', entree: 'Entrée', souf: 'Soufflet', soufT: { lat: 'Soufflet latéral', cen: 'Soufflet central', dbl: 'Double soufflet' }, revers: 'Revers', bas: 'Bas de poche', rabat: 'Rabat' },
    droite: 'Droite', inclinee: 'Inclinée', sdroite: 'droite', sinclinee: 'inclinée',
    sum: { none: 'aucun', std: ', standard', one: ', en une pièce', rap: ', soufflets rapportés', ext: 'externe', int: 'interne', lat: 'latéral', pli: 'pli' },
    sans: 'sans rabat', cm: 'cm', inch: 'in',
    expl: {
      lat: 'Standard\u00a0: une bande fait le tour des côtés et du fond. En une pièce\u00a0: la face et les plis des soufflets sur la même pièce, revers intégré.',
      dbl: 'Standard\u00a0: une bande fait le tour des côtés et du fond. Rapportés\u00a0: soufflets coupés à part, plus long mais plus net.',
      cen: ''
    },
    rev: 'Le revers est rapporté.', pli: 'Pli',
    lvl: { simple: ['●○○○', 'Débutant'], cen: ['●●○○', 'Facile'], lat: ['●●○○', 'Facile'], sou1: ['●●●○', 'Intermédiaire'], dbl: ['●●●○', 'Intermédiaire'], sou2: ['●●●●', 'Confirmé'] }
  };
  var FAM = { simple: 'none', lat: 'lat', sou1: 'lat', cen: 'cen', dbl: 'dbl', sou2: 'dbl' };
  var PAGE = { none: 'poches-simple.html', lat: 'poches-soufflets-lateraux.html', dbl: 'poches-double-soufflet.html', cen: 'poches-soufflet-central.html' };
  var ORDER = ['taille', 'entree', 'souf', 'revers', 'bas', 'rabat'];
  var secs = {}, built = false, lastA = 0;

  function imp() { return !!(window.UNITS && window.UNITS.mode && window.UNITS.mode() === 'in'); }
  function fv(n) { var e = $('v_' + n); if (!e || e.value === '') return ''; var v = parseFloat(e.value); if (isNaN(v)) return ''; if (imp()) return window.UNITS.fmt(v); return U === 'cm' ? fm(v) : r2(v); }
  function fa(n) { var e = $('v_' + n); if (!e || e.value === '') return ''; var v = parseFloat(e.value); return isNaN(v) ? '' : fm(v); }
  function unit() { return imp() ? S.inch : (U === 'cm' ? S.cm : S.inch); }
  function inclined() { var e = $('v_A_biseau_entree'); return !!e && parseFloat(e.value) > 0; }
  function pliI() { var r = document.querySelector('.pl:checked'); return r && r.value === 'i'; }

  function summary(k) {
    var fam = FAM[cur], t;
    switch (k) {
      case 'taille': return fv('H_poche') + ' × ' + fv('L_poche') + ' ' + unit();
      case 'entree': return inclined() ? S.sinclinee + ', ' + fa('A_biseau_entree') + '°' : S.sdroite;
      case 'souf':
        var L = fv('Prof_soufflet_lat'), C = fv('Prof_pli_central'), u = ' ' + unit(), side = pliI() ? S.sum.int : S.sum.ext, real = cur === 'sou1' ? S.sum.one : cur === 'sou2' ? S.sum.rap : S.sum.std;
        if (fam === 'lat') return L + u + real;
        if (fam === 'cen') return side + ', ' + C + u;
        if (fam === 'dbl') return side + ', ' + S.sum.lat + ' ' + L + u + ', ' + S.sum.pli + ' ' + C + u + real;
        return S.sum.none;
      case 'revers': return fv('H_revers') + ' ' + unit();
      case 'bas': { var c = document.querySelector('.pc:checked'), f = c && TYPES[cur].forms.find(function (x) { return x.id === c.value; }); return f ? f.label.toLowerCase() : ''; }
      case 'rabat': { var rb = rabId(); return rb ? RAB[rb][1].toLowerCase() + ', ' + fv('Prop_H_rabat') + ' ' + unit() : S.sans; }
    }
    return '';
  }
  function title(k) { var d = secs[k]; return d.querySelector('summary'); }
  function nm(k) { return k === 'souf' ? (S.sec.soufT[FAM[cur]] || S.sec.souf) : S.sec[k]; }
  function upd(k) { var d = secs[k]; if (!d) return; var s = d.querySelector('summary'); s.textContent = d.open ? nm(k) : nm(k) + ' : ' + summary(k); }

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
    /* Soufflet : la page est verrouillée sur son type (note 39) ; la section n'existe pas sur la poche simple */
    if (FAM[cur] === 'none' && $('cs_souf')) { var cs = $('cs_souf'); cs.hidden = true; cs.style.display = 'none'; delete secs.souf; ORDER = ORDER.filter(function (x) { return x !== 'souf'; }); }
    var ve = document.createElement('p'); ve.className = 'hint'; ve.id = 'vexpl'; var vb = $('varbox'); if (vb) vb.parentNode.appendChild(ve);
    /* note 59 : « Le revers est rapporté » se lit dans la section Revers (poches à soufflet central et à double soufflet) */
    var rvb = $('cs_revers') && $('cs_revers').querySelector('.cp-b');
    if (rvb && (FAM[cur] === 'cen' || FAM[cur] === 'dbl')) { var rx = document.createElement('p'); rx.className = 'hint'; rx.id = 'rexpl'; rvb.appendChild(rx); }
    /* note 59 : double soufflet — Soufflet central (pli, profondeur) puis Soufflet latéral (réalisation, profondeur) */
    var sb = $('cs_souf') && $('cs_souf').querySelector('.cp-b');
    if (sb && FAM[cur] === 'dbl' && $('plibox') && $('w_Prof_pli_central') && $('w_Prof_soufflet_lat') && $('varbox')) {
      var h1 = document.createElement('p'); h1.className = 'cp-sub'; h1.textContent = S.sec.soufT.cen || '';
      var h2 = document.createElement('p'); h2.className = 'cp-sub'; h2.textContent = S.sec.soufT.lat || '';
      var gl = document.createElement('label'); gl.className = 'gl'; gl.textContent = S.pli; $('plibox').insertBefore(gl, $('plibox').firstChild);
      [h1, $('plibox'), $('w_Prof_pli_central'), h2, $('varbox'), $('vexpl'), $('w_Prof_soufflet_lat')].forEach(function (n) { if (n) sb.appendChild(n); });
    }
    document.addEventListener('change', function (ev) { if (ev.target && ev.target.classList && ev.target.classList.contains('vr')) sync(); });
    var o = null; try { o = sessionStorage.getItem('cp_open'); sessionStorage.removeItem('cp_open'); } catch (e) { }
    var first = (o && secs[o.replace(/^cs_/, '')]) ? o.replace(/^cs_/, '') : 'taille';
    secs[first].open = true;
    built = true; sync();
    if (o && secs[first]) { try { secs[first].scrollIntoView({ block: 'start' }); } catch (e) { } }
  }
  function setA(a) { var e = $('v_A_biseau_entree'); if (!e) return; e.value = String(a); e.dispatchEvent(new Event('input', { bubbles: true })); }

  function sync() {
    if (!built) return;
    var inc = inclined(), a = $('v_A_biseau_entree');
    if (inc && a) lastA = parseFloat(a.value);
    var w = $('w_A_biseau_entree'); if (w) w.style.display = inc ? '' : 'none';
    [].forEach.call(document.querySelectorAll('#entbox button.p'), function (b) { var on = (b.dataset.k === 'i') === inc; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
    var fam = FAM[cur];
    var ex = $('vexpl'); if (ex) ex.textContent = S.expl[fam] || '';
    var rxx = $('rexpl'); if (rxx) rxx.textContent = S.rev;
    var lv = S.lvl[cur], lp = document.querySelector('p.lvl'); if (lv && lp) { var sp = lp.querySelector('.lvw'); if (sp) { sp.textContent = lv[1]; if (lp.firstChild && lp.firstChild.nodeType === 3) lp.firstChild.nodeValue = lv[0] + ' '; } }
    ORDER.forEach(upd);
  }
  document.addEventListener('unitschange', function () { setTimeout(sync, 0); });
  window.CP = { sync: sync };
  build();
})();

/* note 40 : sur téléphone, l'aperçu collé en haut se réduit dès qu'on fait défiler les réglages */
(function () {
  var p = null, on = false;
  function upd() {
    p = p || document.querySelector('.card.sticky'); if (!p) return;
    var small = window.matchMedia && matchMedia('(max-width:760px)').matches;
    var want = small && (window.pageYOffset || document.documentElement.scrollTop) > 160;
    if (want !== on) { on = want; p.classList.toggle('pcol', want); }
  }
  window.addEventListener('scroll', upd, { passive: true }); window.addEventListener('resize', upd);
})();
