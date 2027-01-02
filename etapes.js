/* Formulaire par étapes (patrons à plusieurs mesures) et réglages avancés repliés (petits patrons).
   Les champs ne sont pas recréés : ils sont déplacés, donc le calcul et l'aperçu restent ceux de la page d'origine.
   Les mesures sont gardées uniquement dans ce navigateur (localStorage). Rien n'est envoyé. */
(function () {
  'use strict';
  var EN = /^en/i.test(document.documentElement.lang || '');
  var L = EN ? {
    prev: 'Previous', next: 'Next', start: 'Start', see: 'See the summary', toPrint: 'Next: print', back: 'Back to the summary',
    intro: 'Before you start', recap: 'Summary', adv: 'Advanced settings (optional)', advB: 'Advanced settings: length and ease (optional)', advLead: 'Rarely changed: you can skip straight to the next step.', advIntro: 'Pre-filled', lenCalc: 'Calculated from your measurements', lenAdj: 'Adjustment (+ / −)', lenFinal: 'Final length', lenAdjSuffix: ' – adjustment', prop: 'Suggested', yours: 'Your value',
    ais: 'Ease allowances', pcs: 'Main pieces', print: 'Print', seam: 'Seam allowance', cal: 'Print calibration', calQ: 'Is the printed check square the wrong size? Adjust the calibration', mes: 'Measurements', edit: 'Edit', fill: 'To fill in', none: 'none', yes: 'yes', no: 'no',
    priv: 'Your measurements are kept only in this browser, on this device. Nothing is sent to the site.', clear: 'Clear my measurements',
    resume: 'Continue with your measurements from ', restart: 'Start over', nextM: 'Next: measurements', resumeS: 'Resume your measurements from ', hint: 'Tap the preview to enlarge or shrink it.', showPcs: 'Show the pattern pieces', hidePcs: 'Hide the pattern pieces',
    one: 'Your measurement', kofn: function (k, n) { return 'Measurement ' + k + ' of ' + n; },
    advSum: 'Advanced settings (optional): seam allowance, print calibration', advSumCal: 'Advanced settings (optional): print calibration',
    smTitle: 'Small pieces', smMod: '(edit)', smBtn: '⬇ PDF Small pieces', smBtn1: '⬇ PDF Small pieces', bigBtn: '⬇ PDF Main pieces', bigBtn1: '⬇ PDF Main pieces', dlPat: 'Download the pattern', smNote: 'Parts to design differently (shapes, sizes): see their own pages, in the Pockets, Epaulettes, Sleeve tabs and Pen and glasses holders menus.', smErr: 'unavailable', smPdf: 'Small parts - A4 1:1 pattern', smPdf1: 'Small parts - one-page 1:1 pattern', smFile: 'small-parts.pdf', smFile1: 'small-parts-one-page.pdf',
    stp: ['Style', 'Measurements', 'Printing'], stpH: ['Head size', 'The model', 'Printing'], stpAria: 'Steps', showMes: 'Show my measurements', dlDone: '✓ downloaded', mobSend: 'To print, send yourself this pattern and open it on your computer.',
    b1: '1. Ready-to-wear: your standard size', sizeL: 'Your usual size (French, UK or US)', statL: 'Your height', fill: 'Fill in my measurements',
    b2a: '2. Fitted: %n measurements to check (recommended)', b2ok: '2. Fitted: ✓ measurements checked', b1for: function (n) { return 'Measurements for ' + n; },
    b2: '2. Fitted: the 4 measurements to check first', b2p: 'Pre-filled from your size: correct them if needed.', b3: '3. Made to measure: the other measurements', b3p: 'Change the one you want',
    needSize: 'Please choose your size and height first.', autoAsk: 'Size %s worked out from your %m. Now choose your height: the other measurements will be pre-filled.', autoDone: 'Size %s worked out from your %m: the other measurements are pre-filled, correct them if needed.', chk: '', vfd: 'checked', modif: 'modified', pick: 'Choose',
    stat: { petite: 'Petite', short: 'Short', moyenne: 'Average', grande: 'Tall' },
    pinceSupp: { back: 'Waist dart (back)', front: 'Waist dart (front)', side: 'Side dart', bust: 'Bust dart' }, pinceOut: 'removed (under 1 cm)',
    recapStd: function (sz, st, n, lv) { return 'Pattern based on size ' + sz + ', ' + st + ' height, with ' + (n ? n + ' personal measurement' + (n > 1 ? 's' : '') : 'no personal measurement') + ': ' + ['ready-to-wear', 'fitted', 'made to measure'][lv] + '.'; },
    stdAfter: 'Choose your size and height to pre-fill your measurements, then correct any you wish. The pattern updates with every change.',
    introLv: function (a, b, k) { var w = k === 'robe' ? 'dress' : k === 'berm' ? 'shorts' : 'jacket'; return '<p class="wz-lvh"><b>3 possible levels:</b></p><ul class="wz-lv"><li><b>Ready-to-wear:</b> choose your size and height, that\u2019s all.</li><li><b>Fitted:</b> ' + a + ' key measurements fit the ' + w + ' to your figure.</li><li><b>Made to measure:</b> the other ' + b + ' for true made-to-measure.</li></ul>'; },
    introTape: '<b>Each measurement has a diagram.</b><br>A tape measure and about 10 minutes; help from another person is a plus. Measure in underwear or very thin clothing, with the tape flat against the body, not tight.', introBra: 'Bra on for bust measurements.'
  } : {
    prev: 'Précédent', next: 'Suivant', start: 'Commencer', see: 'Voir le récapitulatif', toPrint: 'Suivant\u00a0: l’impression', back: 'Retour au récapitulatif',
    intro: 'Avant de commencer', recap: 'Récapitulatif', adv: 'Réglages avancés (facultatif)', advB: 'Réglages avancés\u00a0: longueur et aisances (facultatif)', advLead: 'Rarement modifiés\u00a0: vous pouvez passer directement à la suite.', advIntro: 'Pré-remplis', lenCalc: 'Calculée d’après vos mesures', lenAdj: 'Ajustement (+ / −)', lenFinal: 'Longueur finale', lenAdjSuffix: '\u00a0: ajustement', prop: 'Proposée', yours: 'Votre valeur',
    ais: 'Aisances', pcs: 'Grandes pièces', print: 'Impression', seam: 'Marge de couture', cal: 'Étalonnage d’impression', calQ: 'Le carré de contrôle imprimé n’a pas la bonne taille\u00a0? Régler l’étalonnage', mes: 'Mesures', edit: 'Modifier', fill: 'À renseigner', none: 'aucune', yes: 'oui', no: 'non',
    priv: 'Vos mesures sont gardées uniquement dans ce navigateur, sur cet appareil. Rien n’est envoyé au site.', clear: 'Effacer mes mesures',
    resume: 'Reprendre avec vos mesures du ', restart: 'Recommencer', nextM: 'Suivant\u00a0: les mesures', resumeS: 'Reprendre vos mesures du ', hint: 'Touchez l’aperçu pour l’agrandir ou le réduire.', showPcs: 'Voir les pièces du patron', hidePcs: 'Masquer les pièces du patron',
    one: 'Votre mesure', kofn: function (k, n) { return 'Mesure ' + k + ' sur ' + n; },
    advSum: 'Réglages avancés (facultatif)\u00a0: marge de couture, étalonnage d’impression', advSumCal: 'Réglages avancés (facultatif)\u00a0: étalonnage d’impression',
    smTitle: 'Petites pièces', smMod: '(modifier)', smBtn: '⬇ PDF Petites pièces', smBtn1: '⬇ PDF Petites pièces', bigBtn: '⬇ PDF Grandes pièces', bigBtn1: '⬇ PDF Grandes pièces', dlPat: 'Télécharger le patron', smNote: 'Pièces à composer autrement (formes, dimensions)\u00a0: voir leurs pages, menus Poches, Épaulettes, Pattes de manches, Cartouchières.', smErr: 'indisponible', smPdf: 'Petites pièces - patron A4 1:1', smPdf1: 'Petites pièces - patron en une page 1:1', smFile: 'petites-pieces.pdf', smFile1: 'petites-pieces-une-page.pdf',
    stp: ['Style', 'Mesures', 'Impression'], stpH: ['Tour de tête', 'Le modèle', 'Impression'], stpAria: 'Étapes', showMes: 'Voir le détail de mes mesures', dlDone: '✓ téléchargé', mobSend: 'Pour imprimer, envoyez-vous ce patron et ouvrez-le sur votre ordinateur.',
    b1: '1. Prêt-à-porter\u00a0: votre taille standard', sizeL: 'Votre taille habituelle (française)', statL: 'Votre stature', fill: 'Préremplir mes mesures',
    b2a: '2. Ajusté\u00a0: %n mesures à vérifier (recommandé)', b2ok: '2. Ajusté\u00a0: ✓ mesures vérifiées', b1for: function (n) { return 'Mesures ' + (window.ALIAS && window.ALIAS.de ? window.ALIAS.de(n) : 'de ' + n); },
    b2: '2. Ajusté\u00a0: les 4 mesures à vérifier en priorité', b2p: 'Préremplies d’après votre taille\u00a0: corrigez-les si utile.', b3: '3. Sur-mesure\u00a0: les autres mesures', b3p: 'Modifiez celle que vous souhaitez',
    needSize: 'Choisissez d’abord votre taille et votre stature.', autoAsk: 'Taille %s déduite de votre %m. Choisissez maintenant votre stature\u00a0: les autres mesures seront préremplies.', autoDone: 'Taille %s déduite de votre %m\u00a0: les autres mesures sont préremplies, corrigez-les si utile.', chk: '', vfd: 'vérifiée', modif: 'modifiée', pick: 'Choisir',
    stat: { petite: 'Petite', short: 'Petite', moyenne: 'Moyenne', grande: 'Grande' },
    pinceSupp: { back: 'Pince de taille (dos)', front: 'Pince de taille (devant)', side: 'Pince de côté', bust: 'Pince de poitrine' }, pinceOut: 'supprimée (moins de 1 cm)',
    recapStd: function (sz, st, n, lv) { return 'Patron établi à partir de la taille ' + sz + ', stature ' + st + ', ' + (n ? 'avec ' + n + ' mesure' + (n > 1 ? 's' : '') + ' personnalisée' + (n > 1 ? 's' : '') : 'sans mesure personnalisée') + ' : ' + ['prêt-à-porter', 'ajusté', 'sur-mesure'][lv] + '.'; },
    stdAfter: 'Choisissez votre taille et votre stature pour préremplir vos mesures, puis corrigez celles que vous souhaitez. Le patron se modifie à chaque réglage.',
    introLv: function (a, b, k) { var w = k === 'robe' ? 'la robe' : k === 'berm' ? 'le bermuda' : 'la veste', f = k === 'robe' ? 'une robe' : k === 'berm' ? 'un bermuda' : 'une veste'; return '<p class="wz-lvh"><b>3 niveaux possibles\u00a0:</b></p><ul class="wz-lv"><li><b>Prêt-à-porter\u00a0:</b> choisissez votre taille et votre stature, c\u2019est tout.</li><li><b>Ajusté\u00a0:</b> ' + a + ' mesures à vérifier en priorité ajustent ' + w + ' à votre silhouette.</li><li><b>Sur-mesure\u00a0:</b> ' + b + ' autres pour un vrai sur-mesure.</li></ul>'; },
    introTape: '<b>Un schéma illustre chaque mesure.</b><br>Un mètre ruban et environ 10 minutes\u00a0; l’aide d’une autre personne est un plus. Mesures en sous-vêtements ou vêtements très fins, le mètre ruban à plat contre le corps, sans serrer.', introBra: 'Soutien-gorge pour les mesures de poitrine.'
  };
  var $ = function (id) { return document.getElementById(id); };
  var C = window.WZ_CFG;
  var form = $('form');

  /* --- nœuds « marge de couture » et « étalonnage », quelle que soit la page --- */
  function seamNodes(withH) {
    var sl = document.querySelector('label[for="v_seam"]'); if (!sl) return [];
    if (sl.parentNode.id === 'seamwrap') return [sl.parentNode];
    var out = [], h = sl.previousElementSibling; if (withH && h && h.tagName === 'H2') out.push(h);
    var n = sl, err = $('e_seam');
    while (n) { out.push(n); if (n === err) break; n = n.nextElementSibling; }
    return out;
  }
  function calNodes(ml, withH) {
    var out = [], h = ml.previousElementSibling; if (withH && h && /^H[23]$/.test(h.tagName)) out.push(h);
    var n = ml, passed = false;
    while (n) {
      out.push(n);
      if (n.querySelector && n.querySelector('input[type="number"]')) passed = true;
      else if (passed && n.tagName === 'SMALL') break;
      else if (passed || n.tagName === 'BUTTON') { if (n.tagName === 'BUTTON' || n.tagName === 'P') out.pop(); break; }
      n = n.nextElementSibling;
    }
    return out;
  }


  /* --- petites pièces (poches, épaulettes, pattes de manches, cartouchière) : même bloc « Impression » que les vêtements --- */
  function printBlock() {
    if (!/(?:^|\/)(poches-simple|poches-soufflets-lateraux|poches-soufflet-central|poches-double-soufflet|poches-passepoilees|epaulettes|pattes-manches|cartouchiere)(?:\.html)?\/?$/.test(location.pathname)) return false;
    var plain = /cartouchiere/.test(location.pathname);   /* le rempli tient lieu de marge ; poches plaquées : la ligne suit hasSeam() (voir poches.js) */
    var dl = $('dl') || document.querySelector('.cdl'); if (!dl) return false;
    var dl1 = $('dl1') || document.querySelector('.cdl1'), msg = $('msg') || document.querySelector('.cmsg');
    var dlP = dl.closest('p'); if (!dlP || (dl1 && dlP.contains(dl1))) { var w = document.createElement('p'); dl.parentNode.insertBefore(w, dl); w.appendChild(dl); dlP = w; }
    var dl1P = dl1 ? (dl1.closest('p') || dl1.parentNode) : null;
    var tip = document.querySelector('.dltip');
    var consult = null; Array.prototype.forEach.call(document.querySelectorAll('a[href$="imprimer.html"]'), function (a) { var p = a.closest('p'); if (p && !a.closest('nav,header,footer,.menu')) consult = p; });
    var ml = document.querySelector('label[for="v_meas"],label[for^="ccal_"]');
    var calN = ml ? calNodes(ml, false) : [], hs = [];
    if (ml) { var hp = ml.previousElementSibling; if (hp && /^H[23]$/.test(hp.tagName)) hs.push(hp); }
    var sn = seamNodes(false);
    var sl = document.querySelector('label[for="v_seam"]');
    if (sl && sl.parentNode.id !== 'seamwrap') { var q = sl.previousElementSibling; if (q && q.tagName === 'H2') hs.push(q); }
    if (sl && sl.firstChild && sl.firstChild.nodeType === 3) sl.firstChild.nodeValue = sl.firstChild.nodeValue.replace(/^\s*(Marge de couture|Seam allowance)\s*/, '');
    var anchor = tip || dlP;
    var blk = document.createElement('div'); blk.className = 'wz-dls wz-print'; blk.setAttribute('data-small', '1');
    blk.innerHTML = '<h2 class="wz-printh">' + L.print + '</h2>';
    if (plain) { var hid = document.createElement('div'); hid.hidden = true; sn.forEach(function (n) { hid.appendChild(n); }); blk.appendChild(hid); }
    else if (sn.length === 1 && sn[0].id === 'seamwrap') { sn[0].insertAdjacentHTML('afterbegin', '<h3>' + L.seam + '</h3>'); blk.appendChild(sn[0]); }   /* titre dans le conteneur : il apparaît et disparaît avec la ligne */
    else if (sn.length) { blk.insertAdjacentHTML('beforeend', '<h3>' + L.seam + '</h3>'); sn.forEach(function (n) { blk.appendChild(n); }); }
    if (window.PRINT) blk.appendChild(window.PRINT.build());   /* choix d'impression : sous la marge de couture (ou en tête s'il n'y en a pas) */
    dl.textContent = L.dlPat; if (dl1) dl1.textContent = L.dlPat;
    if (anchor.parentNode.insertBefore) anchor.parentNode.insertBefore(blk, anchor);
    if (tip) blk.appendChild(tip);
    blk.appendChild(dlP); if (dl1P) blk.appendChild(dl1P); if (msg) blk.appendChild(msg);
    var calBox = document.createElement('details'); calBox.className = 'wz-cal'; calBox.innerHTML = '<summary>' + L.calQ + '</summary>'; calN.forEach(function (n) { calBox.appendChild(n); });
    blk.appendChild(calBox);   /* ordre : téléchargement, étalonnage, aide à l’impression, puis Partager (ajouté en dernier par partage.js) */
    if (consult) blk.appendChild(consult);
    hs.forEach(function (h) { h.remove(); });
    var cb = document.getElementById('cdlblk'); if (cb) { var h3 = cb.querySelector(':scope > h3'); if (h3) h3.remove(); }
    calBox.addEventListener('input', function () { if (calBox.querySelector('.err:not(:empty)')) calBox.open = true; });
    return true;
  }

  /* --- petits patrons : réglages avancés repliés --- */
  function small() {
    var cals = Array.prototype.slice.call(document.querySelectorAll('label[for="v_meas"],label[for^="ccal_"]'));
    cals.forEach(function (ml, idx) {
      var cn = calNodes(ml, false), sn = idx === 0 ? seamNodes(false) : [];
      var det = document.createElement('details'); det.className = 'wz-adv';
      var sm = document.createElement('summary'); sm.textContent = sn.length ? L.advSum : L.advSumCal; det.appendChild(sm);
      var hs = [], pp = ml.previousElementSibling; if (pp && /^H[23]$/.test(pp.tagName)) hs.push(pp);
      if (idx === 0) { var sl = document.querySelector('label[for="v_seam"]'); if (sl && sl.parentNode.id !== 'seamwrap') { var q = sl.previousElementSibling; if (q && q.tagName === 'H2') hs.push(q); } }
      cn[0].parentNode.insertBefore(det, cn[0]);
      sn.concat(cn).forEach(function (n) { det.appendChild(n); });
      hs.forEach(function (h) { h.remove(); });
      det.addEventListener('input', function () { if (det.querySelector('.err:not(:empty)')) det.open = true; });
    });
  }
  /* image d'accueil (photo ou deux dessins côte à côte) : affichée à la place du schéma jusqu'au premier choix de l'utilisateur */
  (function () {
    var host = document.getElementById('sketchcard') || document.querySelector('.card.sticky');
    var duo = document.querySelector('figure.duo-hero');
    if (!host || !duo) return;
    var dcard = document.createElement('div'); dcard.className = 'wz-duo'; dcard.appendChild(duo);
    host.appendChild(dcard); host.classList.add('wz-duoon');
    dcard.addEventListener('click', function (ev) { ev.stopPropagation(); });
    var duoOff = function (ev) {
      if (!ev.isTrusted || !dcard.parentNode) return;
      var t = ev.target; if (!t || !t.closest || !t.closest('#form,form,.cp,.cq-form,.wz-step') || !t.closest('input,select,button,summary,label,a')) return;
      host.classList.remove('wz-duoon'); dcard.parentNode.removeChild(dcard);
      document.removeEventListener('click', duoOff, true); document.removeEventListener('change', duoOff, true);
    };
    document.addEventListener('click', duoOff, true); document.addEventListener('change', duoOff, true);
  })();

  if (!form || !C) { if (!printBlock()) small(); document.documentElement.classList.add('wz-ready'); return; }   /* pas d'assistant sur cette page : <main> doit être affiché tout de suite (et exposé comme repère principal) */

  /* --- formulaire par étapes --- */
  var KEY = C.key;
  form.classList.add('wz');
  var AL = window.ALIAS || null;   /* alias « Pour qui ? » : la mémoire de ce patron est propre à l'alias en cours (alias.js) */
  function lsGet() { try { var s = AL ? AL.get(KEY) : localStorage.getItem(KEY); return s ? JSON.parse(s) : null; } catch (e) { return null; } }
  function lsSet(o) { try { if (AL) AL.set(KEY, JSON.stringify(o)); else localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) { } }
  function lsDel() { try { if (AL) AL.del(KEY); else localStorage.removeItem(KEY); } catch (e) { } }

  var fld = function (id) { return $('w_' + id); };
  var inputs = function () { return Array.prototype.slice.call(form.querySelectorAll('input[id^="v_"],select[id^="v_"]')); };
  var colUpd = [], userTouched = {}, syncRight = function () {}, opened = {};
  var defaults = {}; inputs().forEach(function (i) { defaults[i.id] = i.value; });
  var STD = (C.std && window.TAILLES_STD && window.TAILLES_STD[C.std.genre]) ? C.std : null, stdState = null;
  if (STD) C.measures.forEach(function (id) { defaults['v_' + id] = ''; });
  var defGroups = {}; form.querySelectorAll('.grp').forEach(function (c) { defGroups[c.value] = c.checked; });
  var cbx = $('opt_epaule'), defCbx = cbx ? false : null;   /* note 61 : pièce d'épaule absente au départ (la remise à zéro la décoche) */
  var rad = form.querySelector('input[type="radio"][name="np"]'), defRad = rad ? form.querySelector('input[name="np"]:checked').value : null;

  var dl = $('dl'), dl1 = $('dl1'), npg = $('npg'), msg = $('msg');
  var dlP = dl.closest('p') || dl, dl1P = dl1.closest('p') || dl1, npgP = npg ? npg.closest('p') : null;
  var lastP = msg.nextElementSibling;
  var piecesDiv = $('pieces') && $('pieces').querySelector('.grp') ? $('pieces') : null;
  var seamN = seamNodes(false), calN = calNodes(document.querySelector('label[for="v_meas"]'), false);
  (function () { var sl = document.querySelector('label[for="v_seam"]'); if (sl && sl.firstChild && sl.firstChild.nodeType === 3) sl.firstChild.nodeValue = sl.firstChild.nodeValue.replace(/^\s*(Marge de couture|Seam allowance)\s*/, ''); })();   /* le titre de section suffit */

  var LBC = {};
  function labelText(id) { var l = form.querySelector('label[for="v_' + id + '"]'); if (!l) return LBC[id] || id; var c = l.cloneNode(true); c.querySelectorAll('small').forEach(function (s) { s.remove(); }); return c.textContent.replace(/\s+/g, ' ').trim(); }
  (C.measures || []).forEach(function (id) { var l = form.querySelector('label[for="v_' + id + '"]'); if (l) { var c = l.cloneNode(true); c.querySelectorAll('small').forEach(function (x) { x.remove(); }); LBC[id] = c.textContent.replace(/\s+/g, ' ').trim(); } });
  function unitOf(id) { var u = $('v_' + id).parentNode.querySelector('.u'); return u ? u.textContent.trim() : ''; }
  function fmt(id) { var e = $('v_' + id); if (e.tagName === 'SELECT') return e.options[e.selectedIndex].textContent.trim(); if (e.value.trim() === '') return ''; if (window.UNITS && window.UNITS.active(e)) return window.UNITS.fmtCm(e.value); if (window.UNITS && window.UNITS.activeMm && window.UNITS.activeMm(e)) return window.UNITS.fmtMm(e.value); var v = EN ? e.value.replace(',', '.') : e.value.replace('.', ','); var u = unitOf(id); return v + (u ? (u === '°' || u === '%' ? '' : ' ') + u : ''); }
  function nodeOf(t) {
    if (typeof t !== 'string') return null;
    if (t.charAt(0) === '#') return $(t.slice(1));
    if (t.charAt(0) === '@') { var e = $(t.slice(1)); return e ? e.closest('.pieces') : null; }
    if (t.charAt(0) === '+') { var e2 = $(t.slice(1)); var b = e2 ? e2.closest('.pieces') : null; return b ? b.nextElementSibling : null; }
    if (t.charAt(0) === '~') { var r = form.querySelector('input[name="' + t.slice(1) + '"]'); return r ? r.closest('.pieces') : null; }
    return fld(t);
  }

  var steps = [];
  var top = document.createElement('div'); top.className = 'wz-top'; top.innerHTML = '<div class="wz-prog" role="progressbar" aria-valuemin="0" aria-valuemax="100"><div class="wz-bar"></div></div><p class="wz-count" aria-live="polite"></p>';
  /* note 41 : vêtements (étape « Style » présente) — la barre de progression est remplacée par le repère ① Style › ② Mesures › ③ Impression */
  var TRK = null;
  var HAT = !window.SAH_STYLE_UI && !!(C && C.model);   /* note 65 : chapeaux — mêmes repères nommés que les vêtements : ① Tour de tête › ② Le modèle › ③ Impression */
  if (window.SAH_STYLE_UI || HAT) {
    top.innerHTML = '<ol class="wz-trk" aria-label="' + L.stpAria + '">' + (HAT ? (C.stpH || L.stpH) : L.stp).map(function (t, i) { return '<li class="wz-t' + (i + 1) + '"><span class="wz-pt">' + (i + 1) + '</span><span class="wz-tl">' + t + '</span></li>'; }).join('<li class="wz-sep" aria-hidden="true">›</li>') + '</ol>';
    top.appendChild(document.createElement('div')).className = 'wz-prog'; top.lastChild.hidden = true; top.lastChild.innerHTML = '<div class="wz-bar"></div>';
    var cntX = document.createElement('p'); cntX.className = 'wz-count'; cntX.hidden = true; top.appendChild(cntX);
    TRK = top.querySelector('.wz-trk');
  }
  var stage = document.createElement('div'); stage.className = 'wz-stage';
  var nav = document.createElement('div'); nav.className = 'wz-nav';
  nav.innerHTML = '<button type="button" class="wz-prev">' + L.prev + '</button><button type="button" class="wz-next">' + L.next + '</button>';
  var priv = document.createElement('p'); priv.className = 'wz-priv'; priv.innerHTML = '<small>' + L.priv + ' <a href="#" id="wz-clear">' + L.clear + '</a></small>';

  function step(key, title, count, kind) { var s = document.createElement('section'); s.className = 'wz-step'; s.dataset.k = key; s.dataset.title = title; s.dataset.count = count || ''; s.dataset.kind = kind || ''; s.setAttribute('tabindex', '-1'); var h = document.createElement('h2'); h.textContent = title; s.appendChild(h); stage.appendChild(s); steps.push(s); return s; }

  /* étape « Style » (saharienne) : premier écran, avant l'accueil des mesures */
  var UI = window.SAH_STYLE_UI || null, sS = null;
  if (UI) { sS = step('style', UI.title, UI.title, 'style'); UI.build(sS); }
  if (UI) document.documentElement.classList.add('wz-hasstyle');   /* note 36 : la description du vêtement ne s'affiche qu'à l'écran Style (masquée par le CSS, pas retirée de la page) */
  var i0 = UI ? 1 : 0;

  /* 0. accueil */
  var s0 = step('intro', L.intro, '', 'intro');
  
  var mids = C.measures, nM = STD ? 1 : mids.length;
  var ul = (C.intro.list && nM > 1 && !STD) ? '<ol class="wz-list">' + mids.map(function (id) { return '<li>' + labelText(id) + '</li>'; }).join('') + '</ol>' : '';
  var pth = document.body.getAttribute('data-modele') || location.pathname, gk = /robe/.test(pth) ? 'robe' : /bermuda/.test(pth) ? 'berm' : 'veste';
  var bust = STD && /femme/.test(STD.genre) && C.measures.some(function (id) { return /poitrine|bust/i.test(labelText(id)); });   /* soutien-gorge : seulement si le vêtement femme a une mesure de poitrine */
  s0.insertAdjacentHTML('beforeend', (STD ? L.introLv(STD.prio.length, C.measures.length - STD.prio.length, gk) + '<p>' + L.introTape + (STD.tapeExtra || '') + '</p>' + (bust ? '<p>' + L.introBra + '</p>' : '') : C.intro.lead + ul + C.intro.after) + (UI ? '' : '<div class="wz-resume" hidden></div>'));
  if (UI) sS.insertAdjacentHTML('beforeend', '<div class="wz-resume" hidden></div>');

  /* mesures */
  var figEl = null, figPlace = null, fldEl = {};
  function buildStd() {
    var T = window.TAILLES_STD[STD.genre], statKeys = Object.keys(T.statures), sizes = Object.keys(T.tailles[T.statures[statKeys[0]]]);
    var s = step('m0', L.mes, L.mes, 'mes');
    var GK = T.kind || STD.genre, EQ = (window.TAILLES_STD.equivalences || {})[STD.genre] || {};
    var sizeLabel = function (z) { var q = EN && EQ[z]; if (!q) return z; return GK === 'homme' ? z + ' (UK/US ' + q.UK_US_poitrine_pouces + ')' : z + ' (UK ' + q.UK + ' · US ' + q.US + ')'; };
    var statLabel = function (k) { var nm = (EN && GK === 'homme' && k === 'petite') ? L.stat.short : L.stat[k]; return nm + ' (' + T.statures[k] + ' cm)'; };
    var chartHref = (/bermuda/.test(STD.genre) ? 'bermuda-mesures.html' : 'saharienne-mesures.html') + '#' + (EN ? (/femme/.test(STD.genre) ? 'size-chart-women' : 'size-chart-men') : (/femme/.test(STD.genre) ? 'tailles-femme' : 'tailles-homme'));
    var h = '<details class="wz-blk wz-adv wz-acc wz-b1" open><summary>' + L.b1 + '</summary><p class="wz-stdsee">' + (EN ? 'See the <a href="' + chartHref + '">size chart</a>.' : 'Voir le <a href="' + chartHref + '">tableau des tailles</a>.') + '</p><div class="wz-stdrow"><label for="wz-size">' + L.sizeL + '</label><select id="wz-size"><option value="">' + L.pick + '</option>' + sizes.map(function (z) { return '<option value="' + z + '">' + sizeLabel(z) + '</option>'; }).join('') + '</select>' +
      '<label for="wz-stat">' + L.statL + '</label><select id="wz-stat"><option value="">' + L.pick + '</option>' + statKeys.map(function (k) { return '<option value="' + k + '">' + statLabel(k) + '</option>'; }).join('') + '</select></div>' +
      '<p class="wz-stdmsg" id="wz-stdmsg" role="status" aria-live="polite"></p></details>';
    s.insertAdjacentHTML('beforeend', h);
    /* accordéons : seul le bloc 1 est ouvert à l'arrivée ; les valeurs préremplies s'appliquent même fermées ; ouvrir un bloc ne referme pas les autres */
    var b1 = s.querySelector('.wz-b1');
    var b2 = document.createElement('details'); b2.className = 'wz-blk wz-adv wz-acc wz-b2'; b2.innerHTML = '<summary>' + L.b2a.replace('%n', STD.prio.length) + '</summary><p class="wz-smintro">' + L.b2p + '</p>';
    var b3 = document.createElement('details'); b3.className = 'wz-blk wz-adv wz-acc wz-b3'; b3.innerHTML = '<summary>' + L.b3 + '</summary><p class="wz-smintro">' + L.b3p + '</p>';
    s.appendChild(b2); s.appendChild(b3);
    var verified = false, seen = {};
    function allSeen() { return STD.prio.every(function (id) { return seen[id]; }); }
    function isSt(ev) { return ev.isTrusted || ev.fromStepper; }   /* une saisie ou un bouton – / +, pas un événement synthétique (préremplissage, contrôle de l'étape) */
    function updAcc() {
      b2.querySelector('summary').innerHTML = verified ? L.b2ok.replace('✓', '<span class="wz-tick">✓</span>') : L.b2a.replace('%n', STD.prio.length); b2.classList.toggle('wz-ok', verified);
      var who = (AL && !AL.nosave() && AL.has() && AL.name && AL.name()) ? AL.name() : '';
      b1.querySelector('summary').textContent = L.b1;
    }
    var accLoaded = false, accDone = false;
    window.WZ_ACC_RESET = function () { accDone = false; };
    window.WZ_ACC = function (first) {   /* à l'arrivée sur l'étape : personne déjà enregistrée = tout fermé, bandeau « Mesures de … » */
      if (!accDone) {
        accDone = true;
        accLoaded = !!(AL && !AL.nosave() && AL.has() && (Object.keys(AL.measures ? AL.measures() : {}).length || stdState));
        b1.open = !accLoaded; b2.open = false; b3.open = false;
        seen = {};
        STD.prio.forEach(function (id) { var e = $('v_' + id); if (!e || e.value === '') return; if (stdState && stdState.base) { if (String(e.value) !== stdState.base[id] && parseFloat(e.value) !== parseFloat(stdState.base[id])) seen[id] = true; } else if (accLoaded) seen[id] = true; });
        verified = allSeen();
      }
      updAcc();
    };
    s.addEventListener('input', function (ev) {
      var t = ev.target, m = t && /^v_(.+)$/.exec(t.id || ''); if (!m || STD.prio.indexOf(m[1]) < 0 || !isSt(ev)) return;
      seen[m[1]] = true; var v0 = verified; verified = allSeen(); if (verified !== v0) updAcc();
    }, true);

    var guideOf = {}; C.measures.forEach(function (id, k) { guideOf[id] = (C.guide && C.guide[k]) || {}; });
    var colJobs = [];
    var ids = STD.prio.concat(C.measures.filter(function (id) { return STD.prio.indexOf(id) < 0; })), els = {};
    ids.forEach(function (id) { els[id] = fld(id); });
    ids.forEach(function (id) {
      var f = els[id], pr = STD.prio.indexOf(id) >= 0;
      if (pr) { var lb = f.querySelector('label'); lb.insertAdjacentHTML('beforeend', ' <small class="wz-chk">' + L.chk + '</small>'); }
      f.dataset.mid = id; (pr ? b2 : b3).appendChild(f); fldEl[id] = f;
      var lbc = f.querySelector('label').cloneNode(true); lbc.querySelectorAll('small,.hint').forEach(function (x) { x.remove(); });
      colJobs.push(function () {
        collapseFld(f, id, lbc.textContent.replace(/\s+/g, ' ').trim(), {
          row: true, chk: pr, seen: function () { return !!(opened[id] || (pr && seen[id])); }, val: function () { return curVal(id); },
          mod: function () { var e = $('v_' + id), v = e ? parseFloat(String(e.value).replace(',', '.')) : NaN; if (!isFinite(v)) return false; var bs = stdState && stdState.base && stdState.base[id]; if (bs !== undefined) return Math.abs(v - parseFloat(bs)) > 1e-9; return !!userTouched[id]; },
          touch: function () { userTouched[id] = true; }, onOpen: function () { opened[id] = true; if (pr) { seen[id] = true; var v0 = verified; verified = allSeen(); if (verified !== v0) updAcc(); } if (figPlace && guideOf[id] && guideOf[id].img) figPlace(id); }
        });
      });
    });
    figEl = document.createElement('figure'); figEl.className = 'wz-fig'; figEl.innerHTML = '<img alt=""><figcaption></figcaption>';
    function showFig(id) {
      var g = guideOf[id]; if (!g || !g.img) return;
      var im = figEl.querySelector('img'); im.src = g.img; im.alt = g.alt || ''; figEl.querySelector('figcaption').innerHTML = (g.text || '');
      Array.prototype.forEach.call(s.querySelectorAll('.fld.wz-sel'), function (x) { x.classList.remove('wz-sel'); });
      figEl.dataset.mid = id;
      var f = fldEl[id];
      f.classList.add('wz-sel'); f.appendChild(figEl);
    }
    figPlace = showFig;
    /* grand dessin dans le cadre de droite tant que l'aperçu du patron est vide */
    var pv = $('prev'), bigEl = null;
    if (pv && pv.parentNode) {
      bigEl = document.createElement('figure'); bigEl.id = 'wz-big'; bigEl.innerHTML = '<img alt=""><figcaption></figcaption>';
      pv.parentNode.insertBefore(bigEl, pv);
      var syncBig = function () { bigEl.classList.toggle('on', pv.childElementCount === 0); };
      new MutationObserver(syncBig).observe(pv, { childList: true }); syncBig();
    }
    var showFig0 = showFig;
    showFig = function (id) {
      showFig0(id);
      var g = guideOf[id];
      if (bigEl) bigEl.classList.remove('wz-nofig');
      if (bigEl && g && g.img) { bigEl.querySelector('img').src = g.img; bigEl.querySelector('img').alt = g.alt || ''; bigEl.querySelector('figcaption').innerHTML = '<b>' + labelText(id) + '</b>\u00a0: ' + (g.text || ''); }
    };
    figPlace = showFig;
    s.addEventListener('focusin', function (ev) { var f = ev.target.closest && ev.target.closest('.fld'); if (f && f.dataset.mid) showFig(f.dataset.mid); });
    showFig(STD.prio[0]); if (bigEl) bigEl.classList.add('wz-nofig');
    colJobs.forEach(function (j) { j(); });
    syncRight = function () {   /* aucune mesure ouverte : retour au dessin du vêtement dans le cadre de droite */
      if (!bigEl) return;
      var any = Array.prototype.some.call(s.querySelectorAll('.wz-rowf[data-mid]:not(.wz-col)'), function (x) { var d = x.closest('details'); return !d || d.open; });
      bigEl.classList.toggle('wz-nofig', !any);
    };
    s.addEventListener('toggle', function () { syncRight(); }, true);
    var zs = s.querySelector('#wz-size'), zt = s.querySelector('#wz-stat'), msg = s.querySelector('#wz-stdmsg');
    function fill() {
      if (!zs.value || !zt.value) return;
      msg.textContent = '';
      var vals = T.tailles[T.statures[zt.value]][zs.value], base = {};
      Object.keys(vals).forEach(function (id) { var e = $('v_' + id); if (e) { e.value = vals[id]; base[id] = String(vals[id]); } });
      stdState = { size: zs.value, stat: zt.value, base: base };
      armed = true;   /* choisir une taille est une saisie : l'état de cet alias doit être enregistré */
      if (autoSel && autoKey && autoVal !== '') { var ke = $('v_' + autoKey); if (ke) ke.value = autoVal; }   /* la mesure saisie reste la vôtre */
      C.measures.forEach(function (id) { var e = $('v_' + id); if (e) e.dispatchEvent(new Event('input', { bubbles: true })); });
      save();
    }
    /* Taille déduite du tour de poitrine (ou de bassin) saisi, si aucune taille n'a été choisie à la main */
    var autoSel = false, autoKey = ['M_TourPoitrine', 'M_TourPoitrineHaut', 'M_TourBassin'].filter(function (id) { return STD.prio.indexOf(id) >= 0; })[0] || STD.prio[0], autoVal = '';
    document.addEventListener('change', function (ev) {
      var autoIn = ev.target; if (!autoIn || autoIn.id !== 'v_' + autoKey) return;
      if (zs.value && !autoSel) return;
      var v = parseFloat(String(autoIn.value).replace(',', '.'));
      if (!(v > 0)) { if (autoSel) { autoSel = false; autoVal = ''; zs.value = ''; msg.textContent = ''; } return; }
      var st = T.statures[zt.value] ? zt.value : 'moyenne', tb = T.tailles[T.statures[st]] || T.tailles[T.statures.moyenne];
      if (!autoSel && C.measures.some(function (id) { var e = $('v_' + id); return id !== autoKey && e && String(e.value).trim() !== ''; })) return;   /* d'autres mesures déjà saisies : on n'y touche pas */
      var best = null, bd = 1e9;
      Object.keys(tb).forEach(function (z) { var x = tb[z][autoKey]; if (typeof x === 'number' && Math.abs(x - v) < bd) { bd = Math.abs(x - v); best = z; } });
      if (best === null) return;
      autoSel = true; autoVal = autoIn.value; zs.value = best;
      var txt = (zt.value ? L.autoDone : L.autoAsk).replace('%s', best).replace('%m', labelText(autoKey).toLowerCase().replace(/poitrine haut$/, 'poitrine haute'));
      fill(); msg.textContent = txt;
    });
    [zs, zt].forEach(function (e) { e.addEventListener('change', function (ev) { if (ev.target === zs) { autoSel = false; autoVal = ''; } msg.textContent = (zs.value && zt.value) ? '' : L.needSize; fill(); }); });
    zt.addEventListener('change', function () { if (autoSel && zs.value && zt.value) msg.textContent = L.autoDone.replace('%s', zs.value).replace('%m', labelText(autoKey).toLowerCase().replace(/poitrine haut$/, 'poitrine haute')); });
    /* une seule section ouverte à la fois (note 50) */
    s.addEventListener('toggle', function (ev) { var d = ev.target; if (!d || !d.classList || !d.classList.contains('wz-acc') || !d.open) return; Array.prototype.forEach.call(s.querySelectorAll('details.wz-acc[open]'), function (x) { if (x !== d) x.open = false; }); }, true);
    s.dataset.std = '1';
    return s;
  }
  if (STD) buildStd();
  if (!STD) mids.forEach(function (id, k) {
    var g = (C.guide && C.guide[k]) || {};
    var s = step('m' + k, labelText(id), nM > 1 ? L.kofn(k + 1, nM) : L.one, 'mes');
    var wrap = document.createElement('div'); wrap.className = 'wz-mes';
    if (g.img) wrap.insertAdjacentHTML('beforeend', '<img src="' + g.img + '" alt="' + (g.alt || '') + '">');
    var side = document.createElement('div'); side.className = 'wz-side';
    if (g.text) side.insertAdjacentHTML('beforeend', '<p class="wz-expl">' + g.text + '</p>');
    side.appendChild(fld(id));
    ((C.companions && C.companions[id]) || []).forEach(function (c) { var cf = fld(c); if (cf) side.appendChild(cf); });   /* champs affichés sous cette mesure (ex. aisance sous le tour de tête) */
    wrap.appendChild(side); s.appendChild(wrap);
  });

  function pinceWord(id) { var e = $('v_' + id), v = e ? parseFloat(String(e.value).replace(',', '.')) : NaN; return !isFinite(v) ? '' : v <= 0 ? (EN ? 'fitted' : 'cintrée') : v >= 1 ? (EN ? 'straight' : 'droite') : (EN ? 'slightly fitted' : 'légèrement cintrée'); }
  /* valeur affichée d'un champ replié (virgule décimale en français, unités) */
  function curVal(id) {
    var e = $('v_' + id); if (!e) return ''; var v = parseFloat(String(e.value).replace(',', '.')); if (!isFinite(v)) return '';
    if (window.UNITS && window.UNITS.active && window.UNITS.active(e)) return window.UNITS.fmtCm(v);
    var u = unitOf(id), t = String(Math.round(v * 100) / 100); if (!EN) t = t.replace('.', ',');
    return t + (u ? (u === '°' || u === '%' ? '' : ' ') + u : '');
  }
  /* réglages préremplis repliés (note 46) : libellé + « ✎ modifier » ; un clic ouvre le champ avec ses boutons − et + ; la pince de taille affiche son état en mots */
  function collapseFld(f, id, nm, o) {
    if (!f || f.classList.contains('wz-colf')) return;
    o = o || {};
    var inp = f.querySelector('input[type=number]'), err = f.querySelector('.err');
    var cl = document.createElement('p'); cl.className = 'wz-cl';
    var nmS = document.createElement('span'); nmS.className = 'wz-cln'; nmS.textContent = String(nm).replace(/\s*\([^)]*\)\s*$/, '').trim();
    var stS = document.createElement('span'); stS.className = 'wz-cls';
    var bt = document.createElement('button'); bt.type = 'button'; bt.className = 'wz-edit'; bt.setAttribute('aria-expanded', 'false'); bt.textContent = EN ? '✎ edit' : '✎ modifier';
    if (o.row) {   /* note 48 : une ligne par réglage = libellé + valeur par défaut en petit, bouton « ✎ modifier » à droite */
      cl.classList.add('wz-clrow'); f.classList.add('wz-rowf');
      var tx = document.createElement('span'); tx.className = 'wz-clt'; var vS = document.createElement('small'); vS.className = 'wz-clv';
      tx.appendChild(nmS); tx.appendChild(vS); cl.appendChild(tx); cl.appendChild(bt);
      stS = { set textContent(t) {} };
      var vUpd = function () {
        var txt = o.val ? o.val() : '', mod = o.mod ? o.mod() : false, h = '';
        if (txt) h = txt.replace(/&/g, '&amp;').replace(/</g, '&lt;');
        if (mod) h += (h ? ' · ' : '') + '<b class="wz-modd">' + L.modif + '</b>'; else if (h) { var sn = o.seen && o.seen(); if (o.chk) h += ' · ' + (sn ? L.vfd : L.chk); else if (sn) h += ' · ' + L.vfd; }
        vS.innerHTML = h;
        var cb = o.chk ? f.querySelector('.wz-chk') : null;   /* étiquette sous le champ ouvert */
        if (cb) { cb.textContent = mod ? L.modif : L.chk; cb.classList.toggle('wz-chk-mod', !!mod); }
        else if (o.mod && !o.chk && o.badge !== false) {   /* mesures facultatives : étiquette « modifiée » seulement quand la valeur change */
          if (!o.xb) { o.xb = document.createElement('small'); o.xb.className = 'wz-chk wz-chk-mod'; o.xb.textContent = L.modif; var ad = f.querySelector('.wz-aid'); if (ad) ad.appendChild(o.xb); else if (inp) inp.closest('.row').insertAdjacentElement('afterend', o.xb); }
          o.xb.hidden = !mod;
        }
      };
      o.vUpd = vUpd;
    } else { cl.appendChild(nmS); cl.appendChild(stS); cl.appendChild(document.createTextNode(' ')); cl.appendChild(bt); }
    f.classList.add('wz-colf', 'wz-col'); f.insertBefore(cl, f.firstChild);
    f._close = function () { f.classList.add('wz-col'); bt.setAttribute('aria-expanded', 'false'); upd(); syncRight(); };
    function open() {
      if (o.row) { var st = f.closest('.wz-step'); if (st) Array.prototype.forEach.call(st.querySelectorAll('.wz-rowf:not(.wz-col)'), function (x) { if (x !== f && x._close) x._close(); }); }
      f.classList.remove('wz-col'); if (o.onOpen) o.onOpen(); syncRight(); bt.setAttribute('aria-expanded', 'true'); var i = f.querySelector('input:not([type=hidden])'); var t = inp && inp.offsetParent ? inp : f.querySelector('input.uin'); try { (t && t.offsetParent ? t : inp).focus({ preventScroll: true }); } catch (e) {} }
    cl.addEventListener('click', function (e) { e.preventDefault(); open(); });
    function upd() {
      if (id === 'P_ReductionPinceTaille' && inp) {
        var v = parseFloat(String(inp.value).replace(',', '.'));
        var w = !isFinite(v) ? '' : v <= 0 ? (EN ? 'fitted' : 'cintrée') : v >= 1 ? (EN ? 'straight' : 'droite') : (EN ? 'slightly fitted' : 'légèrement cintrée');
        stS.textContent = w ? (EN ? ': ' : ' : ') + w : '';
      }
      if (o.vUpd) o.vUpd();
      if (err && err.textContent.trim()) f.classList.remove('wz-col');
    }
    colUpd.push(upd); upd();
    if (inp) {
      ['input', 'change'].forEach(function (ev) { inp.addEventListener(ev, function (e) { if (o.touch && e && (e.isTrusted || e.fromStepper)) o.touch(); upd(); setTimeout(upd, 0); }); });
    }
  }

  /* modèle */
  var sM = null;
  if (C.model) {
    sM = step('modele', C.model.title, C.model.title, 'model');
    if (C.model.text) sM.insertAdjacentHTML('beforeend', '<p>' + C.model.text + '</p>');
    var FREE = !!C.model.free, freeRows = [], freeIds = [];   /* note 81 : chapeaux, curseurs toujours ouverts, sans « ✎ modifier » ni textes d'aide */
    if (FREE) sM.classList.add('wz-hat');
    /* un réglage « libre » : titre + valeur en direct, curseur pleine largeur, repères éventuels aux extrémités (window.HAT_SCALE) */
    function freeFld(f, id, nm) {
      if (!f || f.classList.contains('wz-hatf')) return;
      var inp = f.querySelector('input[type=range]'), sel = f.querySelector('select'), lb = f.querySelector('label'), aid = f.querySelector('.wz-aid');
      var keep = C.model.aid && Object.prototype.hasOwnProperty.call(C.model.aid, id) ? C.model.aid[id] : undefined;   /* null : garder l'aide existante ; texte : la remplacer */
      var cl = document.createElement('p'); cl.className = 'wz-cl wz-clrow wz-clfree';
      var tx = document.createElement('span'); tx.className = 'wz-clt';
      var nmS = document.createElement('span'); nmS.className = 'wz-cln'; nmS.textContent = nm;
      var vS = document.createElement('small'); vS.className = 'wz-clv'; tx.appendChild(nmS); if (inp) tx.appendChild(vS);
      cl.appendChild(tx);
      if (C.model.sub && C.model.sub[id]) { var cs = document.createElement('small'); cs.className = 'wz-cls'; cs.textContent = C.model.sub[id]; cl.appendChild(cs); }   /* note 83 : une ligne explicative sous le nom du réglage */
      f.classList.add('wz-hatf'); f.insertBefore(cl, f.firstChild);
      if (lb) lb.className = 'wz-sr';
      if (aid) { if (keep === undefined) aid.parentNode.removeChild(aid); else if (keep) { aid.innerHTML = ''; var sp = document.createElement('span'); sp.className = 'wz-rg'; sp.textContent = keep; aid.appendChild(sp); } }
      var sc = null;
      if (inp && window.HAT_SCALE && window.HAT_SCALE[id]) {
        sc = document.createElement('div'); sc.className = 'wz-scale'; sc.innerHTML = '<span></span><span></span>';
        var rw2 = f.querySelector('.row'); if (rw2) rw2.parentNode.insertBefore(sc, rw2.nextSibling);
      }
      function upd() {
        if (!inp) return;
        var t = '';
        try { t = window.HAT_VAL && window.HAT_VAL[id] ? window.HAT_VAL[id]() : ''; } catch (e) { t = ''; }
        if (!t) { var oo = document.getElementById('o_' + id); t = (oo ? oo.textContent.replace(/\s+/g, ' ').trim() : '') || curVal(id); }
        vS.textContent = t;
        if (sc) { var q = null; try { q = window.HAT_SCALE[id](); } catch (e) {} if (q) { sc.firstChild.textContent = q[0]; sc.lastChild.textContent = q[1]; } }
      }
      freeRows.push(upd); colUpd.push(upd); upd();
      if (inp) ['input', 'change'].forEach(function (ev) { inp.addEventListener(ev, function () { upd(); setTimeout(upd, 0); }); });
    }
    function refreshFree() { freeRows.forEach(function (u) { u(); }); }
    if (FREE) { ['input', 'change'].forEach(function (ev) { document.addEventListener(ev, function () { setTimeout(refreshFree, 0); }); }); }
    C.model.nodes.forEach(function (t) {
      if (t && typeof t === 'object' && t.reset) {   /* bouton « Revenir aux réglages par défaut » : remet les réglages placés avant lui */
        var rb = document.createElement('button'); rb.type = 'button'; rb.className = 'wz-reset'; rb.textContent = t.reset;
        var ids = freeIds.slice();
        rb.addEventListener('click', function () {
          ids.forEach(function (id) { var e = $('v_' + id); if (e && defaults['v_' + id] !== undefined) { e.value = defaults['v_' + id]; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); } });
          if (window.HatReset) { try { window.HatReset(); } catch (e) {} }
          refreshFree(); setTimeout(refreshFree, 0);
        });
        var wr = document.createElement('div'); wr.className = 'wz-resetw'; wr.appendChild(rb); sM.appendChild(wr); return;
      }
      if (t && typeof t === 'object' && t.formes) {   /* note 83 : boutons des formes de départ ; la page les dessine (window.HatFormes) */
        var fw = document.createElement('div'); fw.className = 'wz-formesw'; fw.innerHTML = '<h3>' + t.formes + '</h3><div class="wz-formes" role="group" aria-label="' + t.formes.replace(/"/g, '') + '"></div>'; sM.appendChild(fw);
        if (window.HatFormes) { try { window.HatFormes(fw.querySelector('.wz-formes')); } catch (e) {} }
        return;
      }
      if (t && typeof t === 'object') { sM.insertAdjacentHTML('beforeend', '<h3>' + t.h3 + '</h3>'); return; }
      var n = nodeOf(t);
      if (n && FREE && /^[A-Za-z]/.test(t) && n.classList.contains('fld')) {
        sM.appendChild(n); var lb0 = n.querySelector('label'), lc0 = lb0 ? lb0.cloneNode(true) : null; if (lc0) lc0.querySelectorAll('small,.hint,output').forEach(function (x) { x.remove(); });
        freeIds.push(t); freeFld(n, t, lc0 ? lc0.textContent.replace(/\s+/g, ' ').trim() : labelText(t)); return;
      }
      if (n) { sM.appendChild(n); if (/^[A-Za-z]/.test(t) && n.classList.contains('fld')) { var lb = n.querySelector('label'), lc = lb ? lb.cloneNode(true) : null; if (lc) lc.querySelectorAll('small,.hint,output').forEach(function (x) { x.remove(); }); collapseFld(n, t, lc ? lc.textContent.replace(/\s+/g, ' ').trim() : labelText(t), { row: true, badge: false, val: function () { if (t === 'P_ReductionPinceTaille') return pinceWord(t); var oo = document.getElementById('o_' + t), ot = oo ? oo.textContent.replace(/\s+/g, ' ').trim() : ''; return ot || curVal(t); } }); } }   /* note 65 : valeur affichée une seule fois, avec son unité */
    });
  }

  /* avancé : seulement les aisances ; pièces à télécharger et marge de couture vont avec les boutons de téléchargement */
  var sA = null;
  /* modèle commun des réglages avancés : longueur (calculée, ajustement, finale) puis les autres réglages (proposée, votre valeur) */
  var advUpd = [];
  function numV(id) { var e = $('v_' + id), v = e ? parseFloat(String(e.value).replace(',', '.')) : NaN; return v; }
  var LENF = {
    'sah-h': function () { var a = numV('M_LongueurDevantTaille'), b = numV('M_TailleHanche'); return (a > 0 && b > 0) ? (a + b) * 1.46078 : NaN; },
    'sah-f': function () { var a = numV('M_LongueurDevantTaille'), b = numV('M_TailleHautCuisse'); return (a > 0 && b > 0) ? a + b : NaN; },
    'robe-sah': function () { var a = numV('M_LongueurDevantTaille'); return a > 0 ? a * (1 + ((window.SAH_STYLE && window.SAH_STYLE.len === 'midi') ? 1.55 : 1)) : NaN; },
    'bea': function () { var a = numV('M_LongueurDevantTaille'), k = (window.ROBE_K || {})[(window.ROBE_STYLE || {}).longueur || 'mini']; return (a > 0 && k > 0) ? a * (1 + k) : NaN; },
    'berm': function () { var g = numV('M_TailleGenou'), h = numV('P_AuDessusGenou'); return (g > 0 && h >= 0) ? g - h : NaN; }
  };
  function fmtCm1(v) { if (!isFinite(v)) return '—'; if (window.UNITS && window.UNITS.mode && window.UNITS.mode() === 'in') return window.UNITS.fmtCm(v); var t = (Math.round(v * 10) / 10).toFixed(1); return (EN ? t : t.replace('.', ',')) + ' cm'; }
  function advField(id) {
    var f = fld(id); if (!f) return null;
    var lab = f.querySelector('label'), hint = lab ? lab.querySelector('.hint') : null, row = f.querySelector('.row'), err = f.querySelector('.err');
    var isLen = !!(C.len && id === 'P_Rallonge');
    var nm = isLen ? C.len.name : labelText(id);
    if (hint) hint.remove();
    if (lab) { lab.textContent = isLen ? nm + L.lenAdjSuffix : nm; lab.className = 'wz-sr'; }   /* nom lisible par les lecteurs d'écran et repris dans le récapitulatif */
    f.classList.add('wz-adv'); if (isLen) f.classList.add('wz-adv-len');
    var h = document.createElement('h3'); h.className = 'wz-advn'; h.textContent = nm;
    var mk = function (cls, html) { var p = document.createElement('p'); p.className = cls; p.innerHTML = html; return p; };
    var frag = document.createDocumentFragment(); frag.appendChild(h);
    var calc = null, fin = null;
    if (isLen) {
      calc = mk('wz-advl', L.lenCalc + '\u00a0: <b class="wz-lenb"></b>'); frag.appendChild(calc);
      frag.appendChild(mk('wz-advh', '(' + C.len.what + ')'));
      frag.appendChild(mk('wz-advl wz-advq', L.lenAdj));
    } else {
      calc = mk('wz-advl', L.prop + '\u00a0: <b class="wz-lenb"></b>'); frag.appendChild(calc);
      frag.appendChild(mk('wz-advl wz-advq', L.yours));
    }
    f.insertBefore(frag, f.firstChild);
    if (lab) f.appendChild(lab);
    if (row) f.appendChild(row);
    if (hint) { hint.classList.add('wz-advh'); hint.textContent = hint.textContent.replace(/^\s*—\s*/, ''); f.appendChild(hint); }
    if (err) f.appendChild(err);
    if (isLen) { fin = mk('wz-advl wz-advf', L.lenFinal + '\u00a0: <b class="wz-lenf"></b>'); f.appendChild(fin); }
    var prop = defaults['v_' + id];
    advUpd.push(function () {
      var b = calc.querySelector('.wz-lenb');
      if (isLen) {
        var base = (LENF[C.len.kind] || function () { return NaN; })(), adj = numV('P_Rallonge'); if (!isFinite(adj)) adj = 0;
        b.textContent = fmtCm1(base); fin.querySelector('.wz-lenf').textContent = fmtCm1(base + adj);
      } else {
        var pv = parseFloat(String(prop).replace(',', '.')), e = $('v_' + id), u = unitOf(id);
        b.textContent = !isFinite(pv) ? '—' : ((window.UNITS && e && window.UNITS.active(e)) ? window.UNITS.fmtCm(pv) : ((EN ? pv.toFixed(1) : pv.toFixed(1).replace('.', ',')) + (u ? (u === '°' || u === '%' ? '' : ' ') + u : '')));
      }
    });
    return f;
  }
  function advCollapse(a, id) {   /* note 48 : ligne titre + valeur par défaut sous le titre, « ✎ modifier » à droite */
    var isLen = !!(C.len && id === 'P_Rallonge'), prop = parseFloat(String(defaults['v_' + id]).replace(',', '.'));
    collapseFld(a, id, a.querySelector('.wz-advn').textContent, {
      row: true,
      val: function () { return isLen ? (a.querySelector('.wz-lenf') || {}).textContent.replace('—', '') : curVal(id); },
      mod: function () { var e = $('v_' + id), v = e ? parseFloat(String(e.value).replace(',', '.')) : NaN; if (!isFinite(v)) return false; return isLen ? Math.abs(v) > 1e-9 : (isFinite(prop) && Math.abs(v - prop) > 1e-9); }
    });
  }
  var bA = null;   /* sahariennes, robes, bermudas : réglages avancés = 4e bloc fermé de l'étape Mesures (plus d'étape à part) */
  if (C.aisances && C.aisances.length) {
    var mStep = STD ? steps.filter(function (x) { return x.dataset.k === 'm0'; })[0] : null;
    if (mStep) {
      bA = document.createElement('details'); bA.className = 'wz-blk wz-adv wz-acc wz-b4';
      bA.innerHTML = '<summary>' + L.advB + '</summary><p class="wz-advintro">' + L.advIntro + '</p>';
      C.aisances.forEach(function (id) { var a = advField(id); if (a) { bA.appendChild(a); advCollapse(a, id); } });
      mStep.appendChild(bA);
      bA.addEventListener('toggle', function () { if (bA.open) updAdv(); });
    } else {
      sA = step('avance', L.adv, L.adv, 'adv');
      sA.insertAdjacentHTML('beforeend', '<p class="wz-advintro">' + L.advIntro + '</p>');
      C.aisances.forEach(function (id) { var a = advField(id); if (a) { sA.appendChild(a); advCollapse(a, id); } });
    }
  }
  /* pour la fiche récapitulative : longueur calculée / ajustement / longueur finale (null si la page n'a pas ce réglage) */
  window.WZ_LENROWS = function () {
    if (!C.len || !$('v_P_Rallonge')) return null;
    var base = (LENF[C.len.kind] || function () { return NaN; })(), adj = numV('P_Rallonge'); if (!isFinite(adj)) adj = 0;
    var fa = (window.UNITS && window.UNITS.mode && window.UNITS.mode() === 'in') ? window.UNITS.fmtCm(adj) : (adj > 0 ? '+' : '') + fmtCm1(adj).replace(/^(-?)/, function (m) { return m ? '−' : ''; });
    return { suffix: L.lenAdjSuffix, modelTitle: C.model ? C.model.title : '', rows: [[EN ? 'Length calculated from your measurements' : 'Longueur calculée d’après vos mesures', fmtCm1(base)], [L.lenAdj, fa], [L.lenFinal, fmtCm1(base + adj)]] };
  };
  function updAdv() { advUpd.forEach(function (fn) { fn(); }); colUpd.forEach(function (f) { f(); }); }
  ['input', 'change'].forEach(function (t) { document.addEventListener(t, updAdv); });
  ['unitschange', 'sah-style'].forEach(function (t) { document.addEventListener(t, updAdv); window.addEventListener(t, updAdv); });
  /* étalonnage : on ne connaît la valeur qu'après une première impression, donc il vient avec le téléchargement (étape finale) */
  var calBox = document.createElement('details'); calBox.className = 'wz-cal'; calBox.innerHTML = '<summary>' + L.calQ + '</summary>'; calN.forEach(function (n) { calBox.appendChild(n); });

  /* récapitulatif */
  var sR = step('recap', L.print, L.print, 'recap');
  var recap = document.createElement('div'); recap.className = 'wz-recap'; sR.appendChild(recap);
  var dls = document.createElement('div'); dls.className = 'wz-dls';
  var pdfLine = document.createElement('p'); pdfLine.className = 'wz-pdfline'; pdfLine.hidden = true;   /* phrase « Ce PDF contient… » supprimée : les sous-titres la remplacent */
  dls.insertAdjacentHTML('beforeend', '<h3>' + L.seam + '</h3>'); seamN.forEach(function (n) { dls.appendChild(n); });   /* marge de couture : juste sous « Impression », elle vaut pour les grandes et les petites pièces */
  var hasSm = !!(piecesDiv || (UI && UI.smalls)), bigLab = hasSm ? L.bigBtn : L.dlPat; dl.textContent = bigLab; dl1.textContent = bigLab;   /* libellés courts ; « A4 » devient « Letter » selon le papier (paper.js) */
  if (window.PRINT) dls.appendChild(window.PRINT.build());   /* choix d'impression : juste sous la marge de couture, vaut pour les grandes et les petites pièces */
  var pcsH = document.createElement('h3'); pcsH.textContent = L.pcs; dls.appendChild(pcsH); if (piecesDiv) dls.appendChild(piecesDiv); if (!hasSm) pcsH.hidden = true;   /* chapeaux : pas de petites pièces, donc pas de titre « Grandes pièces » */
  var tipP = dlP.previousElementSibling; if (tipP && tipP.classList.contains('dltip')) dls.appendChild(tipP); dls.appendChild(dlP); if (npgP) dls.appendChild(npgP); dls.appendChild(dl1P); dls.appendChild(msg);
  var mobSend = document.createElement('p'); mobSend.className = 'wz-mobsend'; mobSend.innerHTML = '<button type="button" class="wz-link">' + L.mobSend + '</button>'; mobSend.hidden = true; dls.appendChild(mobSend);
  var smallBox = document.createElement('div'); smallBox.className = 'wz-smallbox'; dls.appendChild(smallBox);
  dls.appendChild(calBox); if (lastP) dls.appendChild(lastP);   /* étalonnage juste sous le téléchargement, puis le lien d’aide à l’impression */
  sR.insertBefore(dls, recap);
  /* métrage de tissu estimé : juste sous le titre « Impression » (vêtements seulement ; la page fournit FAB_COMPUTE, voir metrage.js) */
  var fab = document.createElement('div'); fab.className = 'wz-fab'; fab.hidden = true;
  var fabTimer = null;
  function refreshFab() {
    if (!window.FAB_COMPUTE || !window.FABRIC) return;
    var h = ''; try { h = window.FABRIC.html(); } catch (e) { h = ''; }
    fab.innerHTML = h; fab.hidden = !h;
  }
  function laterFab(ms) { if (!window.FAB_COMPUTE) return; clearTimeout(fabTimer); fabTimer = setTimeout(refreshFab, ms); }
  if (window.FAB_COMPUTE) {
    sR.insertBefore(fab, dls);
    ['input', 'change'].forEach(function (t) { sR.addEventListener(t, function () { laterFab(600); }); });
    ['unitschange', 'sah-style'].forEach(function (t) { document.addEventListener(t, function () { laterFab(300); }); window.addEventListener(t, function () { laterFab(300); }); });
  }
  /* « Un problème ? » et « Vous avez réalisé ce modèle ? » : seulement à l’étape de téléchargement */
  var pbN = document.querySelector('p.note'); var cuN = document.getElementById('cpuserP'); if (cuN) sR.appendChild(cuN); if (pbN && (pbN.querySelector('#cpset') || pbN.id === 'cpanchor')) sR.appendChild(pbN);

  Array.prototype.slice.call(form.children).forEach(function (n) { n.remove(); });
  form.appendChild(top); form.appendChild(stage); form.appendChild(nav); form.appendChild(priv);
  if (cbx && !document.body.contains(cbx)) form.appendChild(cbx);   /* case cachée « pièce d’épaule » (pages femme et robe) : elle était retirée avec le reste du formulaire */

  var iR = steps.length - 1, iA = iR - 1, iM = C.model ? (sA ? iR - 2 : iR - 1) : iR - 3;

  /* --- navigation --- */
  var cur = -1, returnTo = -1;
  var bar = top.querySelector('.wz-bar'), count = top.querySelector('.wz-count'), prog = top.querySelector('.wz-prog');
  var bPrev = nav.querySelector('.wz-prev'), bNext = nav.querySelector('.wz-next');

  function stepErrors(s) {
    var bad = false;
    Array.prototype.slice.call(s.querySelectorAll('input[id^="v_"]')).forEach(function (i) {
      i.dispatchEvent(new Event('input', { bubbles: true }));
      var e = $('e_' + i.id.slice(2)); if (e && e.textContent.trim()) { bad = true; var dd = i.closest('details'); if (dd) dd.open = true; }   /* un champ en erreur ne reste pas caché dans un bloc fermé */
    });
    return bad;
  }
  var trkReach = 1;
  function go(n, opts) {
    if (n < 0 || n >= steps.length) return;
    if (n !== 0 && AL && !AL.has()) return;   /* aucun alias : on ne peut pas commencer */
    returnTo = opts && opts.from !== undefined ? opts.from : -1;
    cur = n;
    steps.forEach(function (s, i) { s.classList.toggle('on', i === n); });
    colUpd.forEach(function (f) { f(); });
    document.documentElement.setAttribute('data-wz-step', steps[n].dataset.k);
    priv.hidden = n !== 0;
    document.documentElement.classList.toggle('wz-first', n === 0);
    if (n === iR) buildRecap();
    if (steps[n].dataset.k === 'm0' && window.WZ_ACC) window.WZ_ACC();
    if (sA && steps[n] === sA) updAdv();
    if (bA && steps[n].dataset.k === 'm0') updAdv();
    if (TRK) { var ph = phaseOf(n); Array.prototype.forEach.call(TRK.querySelectorAll('li[class^="wz-t"]'), function (li, i) { var k = i + 1, on = k === ph, done = k < ph; li.className = 'wz-t' + k + (on ? ' on' : done ? ' done' : ' todo'); if (on) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current'); li.querySelector('.wz-pt').textContent = done ? '✓' : k; }); }
    if (TRK) { var ph2 = phaseOf(n); trkReach = Math.max(trkReach, ph2);   /* note 60 : les repères des étapes atteintes sont des raccourcis */
      Array.prototype.forEach.call(TRK.querySelectorAll('li[class^="wz-t"]'), function (li, i) { var k2 = i + 1, ok = k2 <= trkReach && k2 !== ph2; li.classList.toggle('wz-clk', ok); if (ok) { li.setAttribute('role', 'button'); li.setAttribute('tabindex', '0'); } else { li.removeAttribute('role'); li.removeAttribute('tabindex'); } if (k2 === ph2) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current'); }); }
    var pct = Math.round(100 * n / iR);
    bar.style.width = pct + '%'; prog.setAttribute('aria-valuenow', pct);
    var s = steps[n];
    count.textContent = (s.dataset.kind === 'mes' && nM > 1) ? s.dataset.count : '';   /* le nom de l'étape n'est plus répété : seul le titre reste ; on garde « Mesure 3 sur 12 » */
    bPrev.hidden = n === 0;
    bNext.hidden = n === iR;
    bNext.textContent = returnTo >= 0 ? L.back : (n === i0 ? L.start : (n === iR - 1 ? L.toPrint : (UI && n === 0 ? L.nextM : L.next)));
    var rs = UI && document.querySelector('.wz-resume'); if (rs) rs.hidden = !(n === 0 && rs.dataset.has);
    nav.classList.toggle('single', !UI && n === 0);
    if (!opts || !opts.quiet) { try {
        var anc = TRK || prog || s, hs = 0; Array.prototype.slice.call(document.querySelectorAll('.card.wz-pv')).forEach(function (c) { var cs = getComputedStyle(c); if (cs.position === 'sticky' && c.offsetHeight) hs = Math.max(hs, c.offsetHeight + 10); });
        var tp = anc.getBoundingClientRect().top + (window.pageYOffset || 0) - hs - 8; window.scrollTo({ top: Math.max(0, tp), behavior: 'smooth' });
      } catch (e) { } var f = s.querySelector('input[type="number"]'); if (f && n > i0 && n <= iM && !s.dataset.std && !(window.matchMedia && window.matchMedia('(pointer:coarse)').matches)) { try { f.focus({ preventScroll: true }); f.select(); } catch (e) { } } }
  }
  if (TRK) {
    var trkGo = function (li) { if (!li || !li.classList.contains('wz-clk')) return; var p = /wz-t(\d)/.exec(li.className); if (!p) return; var t = +p[1], q = -1;
      if (t === 1) { for (var z = 0; z < steps.length; z++) if (steps[z].dataset.k === (HAT ? 'm0' : 'style')) { q = z; break; } } else if (t === 2) { for (var z2 = 0; z2 < steps.length; z2++) if (steps[z2].dataset.k === (HAT ? 'modele' : 'intro')) { q = z2; break; } } else q = iR;
      if (q >= 0) go(q); };
    TRK.addEventListener('click', function (e) { trkGo(e.target.closest('li')); });
    TRK.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); trkGo(e.target.closest('li')); } });
  }
  function phaseOf(n) { var k = steps[n].dataset.k; if (HAT) return n === iR ? 3 : (k === 'modele' ? 2 : 1); return k === 'style' ? 1 : (n === iR ? 3 : 2); }
  window.WZ_RECAP = function () { go(iR); };
  window.WZ_FIRST = function () { go(0); };
  window.WZ_BUILD_RECAP = function () { buildRecap(); return recap; };
  bNext.addEventListener('click', function () {
    if (steps[cur].dataset.std) {
      var empty = Array.prototype.slice.call(steps[cur].querySelectorAll('input[id^="v_"]')).some(function (i) { return !i.closest('.wz-b4') && i.value.trim() === ''; });
      if (empty) { var sm = $('wz-stdmsg'); if (sm) { sm.textContent = L.needSize; try { var b1d = steps[cur].querySelector('.wz-b1'); if (b1d && b1d.tagName === 'DETAILS') b1d.open = true; b1d.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) { } } return; }
    }
    if (stepErrors(steps[cur])) return;
    if (returnTo >= 0) { go(iR); return; }
    go(cur + 1);
  });
  bPrev.addEventListener('click', function () { returnTo = -1; go(cur - 1); });
  form.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.tagName === 'INPUT' && e.target.type === 'number') { e.preventDefault(); bNext.click(); } });

  /* --- récapitulatif : chaque ligne a son bouton Modifier --- */
  function rowsOf(s, idx) {
    var rows = [], seen = {};
    function add(l, v) { if (v === '' || v == null) v = '<span class="wz-empty">' + L.fill + '</span>'; rows.push('<tr><th scope="row">' + l + '</th><td>' + v + '</td><td><button type="button" class="wz-mod" data-s="' + idx + '" aria-label="' + L.edit + ' : ' + l.replace(/"/g, '') + '">' + L.edit + '</button></td></tr>'); }
    Array.prototype.slice.call(s.querySelectorAll('input,select')).forEach(function (e) {
      if (!s.classList.contains('wz-b4') && e.closest('.wz-b4')) return;   /* les réglages avancés ont leur propre tableau */
      if (e.id && e.id.indexOf('v_') === 0) { add(labelText(e.id.slice(2)), fmt(e.id.slice(2))); }
      else if (e.id === 'opt_epaule') { if (true) return; add(e.parentNode.textContent.replace(/\s+/g, ' ').trim(), e.checked ? L.yes : L.no); }
      else if (e.type === 'radio') { if (seen[e.name]) return; seen[e.name] = 1; var ch = s.querySelector('input[name="' + e.name + '"]:checked'); var h3 = (C.radio && C.radio[e.name]) || e.name; add(h3, ch ? ch.parentNode.textContent.replace(/\s+/g, ' ').trim() : ''); }
    });
    return rows.join('');
  }
  function styleRecap() {
    var rows = UI.recap().map(function (x) { return '<tr><th scope="row">' + x[0] + '</th><td>' + x[1] + '</td><td><button type="button" class="wz-mod" data-s="0" aria-label="' + L.edit + ' : ' + x[0].replace(/"/g, '') + '">' + L.edit + '</button></td></tr>'; }).join('');
    return '<h3>' + UI.title + '</h3><table class="wz-t"><tbody>' + rows + '</tbody></table>';
  }
  /* --- sous les boutons de téléchargement : les petites pièces (cases à cocher), un seul PDF pour toutes --- */
  var smOn = {}, smCache = {}, smSeq = 0;
  function smSeam() { var e = $('v_seam'); return e && e.value !== '' ? e.value : null; }
  function smUnit() { try { return window.UNITS && UNITS.mode ? UNITS.mode() : 'cm'; } catch (e) { return 'cm'; } }
  /* calcule les pièces d'une petite pièce : page de la pièce chargée en cadre invisible (ses réglages, son calcul), sans mise en page */
  /* pourquoi une petite pièce est refusée : champ(s) en erreur de la page de la pièce, valeur et limite (« longueur d’épaule 17,9 cm, au-delà de la limite de 20 cm ») */
  function smWhy(w) {
    var d = w.document, out = [];
    [].forEach.call(d.querySelectorAll('input.bad, select.bad'), function (i) {
      var n = (i.id || '').replace(/^v_/, ''), fld = i.closest('.fld'), lb = fld && fld.querySelector('label'), em = d.getElementById('e_' + n), un = fld && fld.querySelector('.ucm');
      var lab = lb && lb.firstChild ? lb.firstChild.textContent.replace(/\s+/g, ' ').trim().toLowerCase() : n, u = un ? un.textContent.trim() : '', msg = em ? em.textContent.replace(/\s+/g, ' ').trim() : '';
      var v = parseFloat(String(i.value).replace(',', '.')), vt = isFinite(v) ? String(Math.round(v * 10) / 10) : i.value, rg = /(-?\d+(?:[.,]\d+)?)\D+?(-?\d+(?:[.,]\d+)?)/.exec(msg), t;
      if (EN === false) vt = vt.replace('.', ',');
      if (rg && isFinite(v)) {
        var a = parseFloat(rg[1].replace(',', '.')), b = parseFloat(rg[2].replace(',', '.')), sp = function (x) { return String(x).replace('.', EN ? '.' : ',') + (u ? ' ' + u : ''); };
        if (v > b) t = EN ? 'beyond the ' + sp(b) + ' limit' : 'au-delà de la limite de ' + sp(b);
        else if (v < a) t = EN ? 'below the ' + sp(a) + ' limit' : 'en deçà de la limite de ' + sp(a);
      }
      out.push(lab + ' ' + vt + (u ? ' ' + u : '') + ', ' + (t || msg.replace(/\.$/, '').toLowerCase() || L.smErr));
    });
    return out.join(' ; ');
  }
  var smRes = {}, smLast = [];
  /* nomenclature des petites pièces (note 30) : « Emplacement – Pièce », quantité pour le vêtement entier ; les modules ne connaissent pas l'emplacement */
  function smDeco(named, it) {
    if (!it || !it.loc) return named;
    return named.map(function (p) {
      var part = p.rlabel || p.name, full = part === it.loc ? part : it.loc + ' – ' + part;
      return Object.assign({}, p, { name: full, rlabel: full, lbl: (p.lbl || part) === it.loc ? it.loc : it.loc + ' – ' + (p.lbl || part), rqty: (p.rqty || p.quantity || 1) * (it.qty || 1) });
    });
  }
  function smKey(x) { return (x.act || x.href) + '|' + smSeam() + '|' + smUnit(); }
  function smLoad(x) {
    var key = smKey(x);
    if (smCache[key]) return smCache[key];
    var pr = new Promise(function (ok, ko) {
      if (x.act === 'cart') { UI.cartExport(function (e, r) { if (e) ko(e); else ok(r); }); return; }
      var f = document.createElement('iframe'), done = false, n = 0;
      f.setAttribute('aria-hidden', 'true'); f.tabIndex = -1; f.style.cssText = 'position:fixed;left:-9999px;top:0;width:1100px;height:800px;border:0;visibility:hidden';
      var end = function (e, r) { if (done) return; done = true; try { f.remove(); } catch (z) { } if (e) ko(e); else ok(r); };
      var tryGet = function () {
        var w = f.contentWindow; n++;
        try {
          if (w && w.PG_EXPORT) { end(null, w.PG_EXPORT({ seam: smSeam() })); return; }
        } catch (e) { try { e.reason = smWhy(w); } catch (z) { } end(e); return; }
        if (n < 40) setTimeout(tryGet, 150); else end(new Error('export'));
      };
      f.onload = function () { setTimeout(tryGet, 50); };
      f.onerror = function () { end(new Error('load')); };
      f.src = x.href; document.body.appendChild(f);
    });
    smCache[key] = pr; pr.then(function (r) { smRes[key] = r; }, function () { delete smCache[key]; });
    return pr;
  }
  function paperName() { return window.PAPER_CHOICE === 'letter' ? 'Letter' : 'A4'; }
  document.addEventListener('visibilitychange', function () {   /* retour d'une petite pièce modifiée dans un autre onglet : on recalcule la liste */
    if (document.visibilityState === 'visible' && cur === iR && Object.keys(smCache).length) { smCache = {}; buildSmalls(); }
  });
  function smMap(sm) {
    var fromKey = location.pathname.replace(/^.*\//, '').replace(/\.html$/, '');
    var withFrom = function (h) { return h ? h + (h.indexOf('?') < 0 ? '?' : '&') + 'from=' + encodeURIComponent(fromKey) : h; };   /* la pièce sait de quel patron elle vient : lien de retour et réglages repris */
    return sm.items.map(function (x) { return { key: x.act ? 'act:' + x.act : x.href, act: x.act, href: withFrom(x.href), label: x.label, grp: x.grp, desc: x.desc, loc: x.loc, qty: x.qty }; });
  }
  /* réglages « (modifier) » des petites pièces, gardés par retour.js sous « pgr:page?options » : clés de la liste actuelle (pour le lien de partage) */
  window.WZ_SMKEYS = function () {
    var o = []; if (!UI || !UI.smalls) return o;
    try { smMap(UI.smalls()).forEach(function (x) { if (!x.href) return; var u = new URL(x.href, location.href), q = new URLSearchParams(u.search); q.delete('from'); q.sort(); o.push(u.pathname.replace(/^.*\//, '') + '?' + q.toString()); }); } catch (e) { }
    return o;
  };
  /* dimensions réellement transmises aux modules de petites pièces : lignes [nom, description ; dimensions] (fiche et page 2 du PDF 1 page) */
  function smRows(get) {
    var out = [];
    smLast.forEach(function (x) { if (smOn[x.key] === false) return; var r = get(x); if (!r) return; var t = r.err ? L.smErr + ' : ' + r.err : [x.desc, r.info || r.dim || ''].filter(Boolean).join(' ; '); if (t) out.push([x.label, t]); });
    return out;
  }
  window.WZ_SMALLS_NOW = function () { return smRows(function (x) { return smRes[smKey(x)]; }); };
  window.WZ_SMALLS = function () {
    return Promise.all(smLast.map(function (x) { return smOn[x.key] === false ? null : smLoad(x).then(function (r) { return r; }, function (e) { return { err: (e && e.reason) || L.smErr }; }); })).then(function (rs) { return smRows(function (x) { return rs[smLast.indexOf(x)]; }); });
  };
  function buildSmalls() {
    var sm = UI && UI.smalls ? UI.smalls() : null;
    var line = UI && UI.pdfLine ? UI.pdfLine() : '';
    pdfLine.hidden = !line; pdfLine.textContent = line;
    mobSend.hidden = false;
    var my = ++smSeq;
    if (!sm || !sm.items.length) { smallBox.innerHTML = ''; return; }
    var items = smMap(sm); smLast = items;
    var esc = function (t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); };
    var lastGrp = null;
    smallBox.innerHTML = '<h3>' + L.smTitle + '</h3><ul class="wz-small">' + items.map(function (x, k) {
      var head = ''; if (sm.groups && x.grp && x.grp !== lastGrp) { lastGrp = x.grp; head = '<li class="wz-smh"><b>' + esc(sm.groups[x.grp] || '') + '</b></li>'; }
      var mod = x.href ? '<a class="wz-smmod" href="#">' + L.smMod + '</a>' : '';
      return head + '<li class="wz-smi"><div class="wz-smrow"><label><input type="checkbox" data-k="' + k + '"' + (smOn[x.key] === false ? '' : ' checked') + '> <span class="wz-smn">' + esc(x.label) + '</span> <small class="wz-smd"></small></label>' + (x.desc ? '' : mod) + '</div>' + (x.desc ? '<div class="wz-smx">' + esc(x.desc) + ' ' + mod + '</div>' : '') + '</li>';
    }).join('') + '</ul>' +
      '<p><button type="button" class="wz-smdl"></button></p><p class="pc-need" role="status" hidden></p>' +
      '<p class="wz-smerr" role="alert"></p>';
    [].forEach.call(smallBox.querySelectorAll('.wz-smmod'), function (a) { a.addEventListener('click', function (e) { e.preventDefault(); for (var q = 0; q < steps.length; q++) if (steps[q].dataset.k === 'style') { go(q); break; } }); });   /* note 60 : « modifier » ramène au choix des options */
    var boxes = [].slice.call(smallBox.querySelectorAll('input[type=checkbox]')), btns = [].slice.call(smallBox.querySelectorAll('.wz-smdl'));
    var errP = smallBox.querySelector('.wz-smerr'), ok = items.map(function () { return null; });
    var gate = function () { return !!(window.PRINT && window.PRINT.gated()); }, needP = smallBox.querySelector('.pc-need');
    btns[0].textContent = L.smBtn; if (window.PRINT_T) needP.textContent = window.PRINT_T.need;
    document.addEventListener('printchange', function () { if (my === smSeq) upd(); });
    var upd = function () { var any = boxes.some(function (b, k) { return b.checked && ok[k] !== false; }); btns.forEach(function (b) { b.disabled = !any || gate(); }); needP.hidden = !gate(); };
    boxes.forEach(function (b, k) { b.addEventListener('change', function () { smOn[items[k].key] = b.checked; upd(); }); });
    items.forEach(function (x, k) {
      smLoad(x).then(function (r) {
        if (my !== smSeq) return; ok[k] = true; var d = smallBox.querySelectorAll('.wz-smd')[k]; if (d) d.textContent = ''; upd();
      }, function (e) {
        if (my !== smSeq) return; ok[k] = false; boxes[k].disabled = true; boxes[k].checked = false; var d = smallBox.querySelectorAll('.wz-smd')[k]; if (d) d.textContent = '— ' + ((e && e.reason) || L.smErr) + '.'; upd();
      });
    });
    upd();
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        var single = !!(window.PRINT && window.PRINT.mode() === 'one'), sel = items.filter(function (x, k) { return boxes[k].checked && ok[k] !== false; });
        if (!sel.length) return; errP.textContent = ''; b.disabled = true;
        Promise.all(sel.map(smLoad)).then(function (rs) {
          var named = [], prm = [], dims = [];
          rs.forEach(function (r, k) { named = named.concat(smDeco(r.named, sel[k])); prm.push([sel[k].label, r.info || r.dim || '']); dims.push(sel[k].label); });
          var m = parseFloat(window.SAH_MEAS); if (Math.abs(m - 50) < 0.2) m = 50;
          var sc = (!single && m >= 40 && m <= 60) ? 50 / m : 1, d = new Date();
          var dt = String(d.getDate()).padStart(2, '0') + '/' + String(d.getMonth() + 1).padStart(2, '0') + '/' + d.getFullYear();
          var o = window.PatternPDF.build(named, { title: single ? L.smPdf1 : L.smPdf, lines: [dims.join(', ')], scale: sc, date: dt, single: single, recap: { title: L.smTitle, params: prm, mode: 'auto', noSm: true } });
          if (o.warnings && o.warnings.length) errP.textContent = o.warnings.join(' ');
          var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([o.bytes], { type: 'application/pdf' })); a.download = single ? L.smFile1 : L.smFile; a.click();
          b.disabled = false; upd();
        }, function (e) { errP.textContent = (e && e.message) || L.smErr; b.disabled = false; upd(); });
      });
    });
  }
  mobSend.querySelector('button').addEventListener('click', function () {
    var b = $('cpshare'); if (b) { window.PARTAGE_SELF = true; try { b.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) { } b.click(); }
  });
  function stdLine() {
    if (!stdState) return '';
    var n = 0, ch = {}; Object.keys(stdState.base).forEach(function (id) { var e = $('v_' + id); if (e && e.value !== stdState.base[id] && parseFloat(e.value) !== parseFloat(stdState.base[id])) { n++; ch[id] = 1; } });
    var allP = STD.prio.every(function (id) { return ch[id]; }), allM = C.measures.every(function (id) { return ch[id]; }), lv = allM ? 2 : (allP ? 1 : 0);
    var T = window.TAILLES_STD[STD.genre], nm = (EN && (T.kind || STD.genre) === 'homme' && stdState.stat === 'petite') ? L.stat.short : L.stat[stdState.stat];
    return '<p class="wz-stdline">' + L.recapStd(stdState.size, nm.toLowerCase(), n, lv) + '</p>';
  }
  function pincesLine() {
    try { if (window.FAB_COMPUTE) window.FAB_COMPUTE(); } catch (e) { return ''; }
    var sp = window.PINCES_SUPP || [];
    return sp.length ? '<ul class="wz-pinces">' + sp.map(function (k) { return '<li>' + L.pinceSupp[k] + ' : ' + L.pinceOut + '</li>'; }).join('').replace(/ : /g, EN ? ': ' : ' : ') + '</ul>' : '';
  }
  function formeRow() {   /* note 83 : chapeaux à formes de départ : « Forme : nom » ou « personnalisée » */
    if (!(C.model && C.model.formeLabel && window.HAT_FORME)) return '';
    var nm = ''; try { nm = window.HAT_FORME(); } catch (e) { }
    return nm ? '<tr><th scope="row">' + C.model.formeLabel + '</th><td>' + nm + '</td><td><button type="button" class="wz-mod" data-s="' + iM + '" aria-label="' + L.edit + ' : ' + C.model.formeLabel.replace(/"/g, '') + '">' + L.edit + '</button></td></tr>' : '';
  }
  function buildRecap() {
    var html = '<h3 class="wz-rech3">' + L.recap + '</h3>' + (UI ? styleRecap() : '') + pincesLine() + stdLine() + '<details class="wz-mesd"><summary>' + L.showMes + '</summary><table class="wz-t"><tbody>' + steps.slice(i0 + 1, i0 + 1 + nM).map(function (s, k) { return rowsOf(s, i0 + 1 + k); }).join('') + '</tbody></table></details>' +
      (C.model ? '<h3>' + C.model.title + '</h3><table class="wz-t"><tbody>' + formeRow() + rowsOf(sM, iM) + '</tbody></table>' : '') +
      (sA ? '<h3>' + L.adv.replace(/ \(.*\)$/, '') + '</h3><table class="wz-t"><tbody>' + rowsOf(sA, iA) + '</tbody></table>' : '') +
      (bA ? '<h3>' + L.adv.replace(/ \(.*\)$/, '') + '</h3><table class="wz-t"><tbody>' + rowsOf(bA, steps.indexOf(bA.closest('.wz-step'))).replace(/class="wz-mod"/g, 'class="wz-mod" data-open="b4"') + '</tbody></table>' : '');
    var wasOpen = recap.querySelector('.wz-mesd[open]');
    recap.innerHTML = html; if (wasOpen) recap.querySelector('.wz-mesd').open = true; buildSmalls();
    laterFab(40);
    Array.prototype.slice.call(recap.querySelectorAll('[data-act="cart"]')).forEach(function (b) { b.addEventListener('click', function () { UI.cartPdf(); }); });
    Array.prototype.slice.call(recap.querySelectorAll('.wz-mod')).forEach(function (b) { b.addEventListener('click', function () { go(+b.dataset.s, { from: iR }); if (b.dataset.open) { var d = steps[+b.dataset.s].querySelector('.wz-' + b.dataset.open); if (d) { d.open = true; try { d.scrollIntoView({ block: 'start', behavior: 'smooth' }); } catch (e) { } } } }); });
  }

  /* --- mémorisation --- */
  var tm = null, armed = false, touched = false;   /* armed : rien n'est enregistré avant une saisie, une reprise ou un lien reçu (le chargement ne doit pas écraser la mémoire) */
  form.addEventListener('input', function (e) { if (e.isTrusted) { armed = true; touched = true; } }, true);
  form.addEventListener('change', function (e) { if (e.isTrusted) { armed = true; touched = true; } }, true);
  window.WZ_ARM = function () { armed = true; };
  function save() { clearTimeout(tm); tm = setTimeout(doSave, 300); }
  window.WZ_FLUSH = function () { if (tm) { clearTimeout(tm); tm = null; doSave(); } };
  function doSave() {
    tm = null; if (!armed) return;
    {
      var v = {}; inputs().forEach(function (i) { v[i.id] = i.value; });
      var g = {}; form.querySelectorAll('.grp').forEach(function (c) { g[c.value] = c.checked; });
      var o = { t: Date.now(), v: v, g: g };
      if (stdState) o.std = stdState;
      if (cbx) o.c = cbx.checked; if (rad) { var r = form.querySelector('input[name="np"]:checked'); if (r) o.r = r.value; }
      lsSet(o);
      if (AL && !AL.nosave()) {   /* mesures communes à tous les patrons de l'alias (celles issues d'une taille standard et inchangées n'en font pas partie) */
        var mm = {}; (C.measures || []).forEach(function (id) { var e = $('v_' + id); if (!e) return; var x = e.value; if (stdState && stdState.base && stdState.base[id] !== undefined && x === stdState.base[id]) return; if (x === '' && !touched) return; mm[id] = x; });
        AL.setMeasures(mm);
      }
    }
  }
  form.addEventListener('input', save); form.addEventListener('change', save);
  function fire() {
    var ins = inputs(); var list = C.touchAll ? ins : [ins[0]];
    ins.forEach(function (i) { if (i.tagName === 'SELECT') i.dispatchEvent(new Event('change', { bubbles: true })); });
    list.forEach(function (i) { if (i.tagName !== 'SELECT') i.dispatchEvent(new Event('input', { bubbles: true })); });
    if (cbx) cbx.dispatchEvent(new Event('change', { bubbles: true }));
  }
  function apply(o) {
    if (STD) { stdState = o.std || null; var zs = $('wz-size'), zt = $('wz-stat'); if (zs && stdState) { zs.value = stdState.size; zt.value = stdState.stat; } }
    Object.keys(o.v || {}).forEach(function (id) { var i = $(id); if (i && id !== 'v_meas') i.value = (/^v_cq_[ca]f$/.test(id) && o.v[id] === 'p') ? 'c' : o.v[id]; });   /* ancienne forme de rabat « en pointe » -> « angles coupés » */
    Object.keys(o.g || {}).forEach(function (k) { var c = form.querySelector('.grp[value="' + k + '"]'); if (c) c.checked = !!o.g[k]; });
    if (cbx && typeof o.c === 'boolean') cbx.checked = o.c;
    if (rad && o.r) { var r = form.querySelector('input[name="np"][value="' + o.r + '"]'); if (r) r.checked = true; }
    overlayMeasures(); armed = true;
    fire();
  }
  /* mesures de l'alias en cours : elles passent d'un patron à l'autre (même nom de mesure = même valeur) ; une mesure absente garde la valeur du patron */
  function overlayMeasures() {
    var m = AL ? AL.measures() : {}, any = false;
    (C.measures || []).forEach(function (id) { var e = $('v_' + id); if (e && m[id] !== undefined && m[id] !== '') { e.value = m[id]; any = true; } });
    return any;
  }
  function reset() {
    if (STD) { stdState = null; var zs = $('wz-size'), zt = $('wz-stat'), sm = $('wz-stdmsg'); if (zs) { zs.value = ''; zt.value = ''; sm.textContent = ''; } }
    Object.keys(defaults).forEach(function (id) { $(id).value = defaults[id]; });
    form.querySelectorAll('.grp').forEach(function (c) { c.checked = defGroups[c.value]; });
    if (cbx) cbx.checked = defCbx;
    if (rad) { var r = form.querySelector('input[name="np"][value="' + defRad + '"]'); if (r) r.checked = true; }
    fire();
  }
  $('wz-clear').addEventListener('click', function (e) { e.preventDefault(); lsDel(); reset(); if (UI) UI.reset(); go(0); var r = document.querySelector('.wz-resume'); r.hidden = true; r.dataset.has = ''; });
  if (STD) { reset(); }
  var saved = lsGet();
  var aliasOn = !!(AL && !AL.nosave() && AL.has());   /* avec un alias : ses mesures, réglages et options pour ce vêtement sont repris tels quels, sans bouton « Reprendre… » */
  if (overlayMeasures()) fire();
  if (saved && saved.v && !aliasOn) {
    var d = new Date(saved.t), ds = ('0' + d.getDate()).slice(-2) + '/' + ('0' + (d.getMonth() + 1)).slice(-2) + '/' + d.getFullYear();
    var r0 = document.querySelector('.wz-resume'); r0.hidden = false;
    if (UI) {
      r0.dataset.has = '1'; r0.innerHTML = '<p><button type="button" class="wz-alt" id="wz-resume">' + L.resumeS + ds + '</button></p>';
      nav.parentNode.insertBefore(r0, nav.nextSibling);
      $('wz-resume').addEventListener('click', function () { apply(saved); go(iR); });
    } else {
      r0.innerHTML = '<p><button type="button" class="wz-big" id="wz-resume">' + L.resume + ds + '</button></p>';
      $('wz-resume').addEventListener('click', function () { apply(saved); go(iR); });
    }
  }

  if (aliasOn && saved && saved.v) apply(saved);   /* l'alias choisi recharge toutes ses mesures, ses réglages avancés et ses options pour ce vêtement */
  /* « Pour qui ? » : en tête de la première étape ; tant qu'aucun alias n'existe, le reste de la page reste verrouillé */
  if (AL && !AL.nosave()) {
    /* écran Style : on reste sur l'écran, devant les options ; autre vêtement (béret) : écran suivant */
    var toOpts = function () { try { var ds = steps[0].querySelectorAll('details'), d = null; Array.prototype.forEach.call(ds, function (x) { if (!d && x.open && !x.closest('.al-panel')) d = x; }); if (!d) { d = ds[0]; if (d) d.open = true; } if (d) d.scrollIntoView({ block: 'start', behavior: 'smooth' }); } catch (er) { } };
    var forW = null;
    var alp = AL.panel(function () { armed = true; save(); AL.refreshTitle(); if (forW) forW.upd(); if (window.WZ_ACC_RESET) window.WZ_ACC_RESET(); }, UI ? toOpts : function () { setTimeout(function () { bNext.click(); }, 0); }, !!UI);
    steps[0].insertBefore(alp, steps[0].firstChild);
    if (!UI) {   /* chapeaux : la ligne « Pour : … (changer) » reste au-dessus de la première étape de mesure (note 52) */
      var m0s = steps.filter(function (x) { return x.dataset.k === 'm0'; })[0] || steps[1];
      if (m0s) { forW = AL.forLine(function () { go(0); }); m0s.insertBefore(forW, m0s.firstChild); }
    }
  }
  if (AL) AL.refreshTitle();
  try { if (AL && !AL.nosave() && UI && sessionStorage.getItem('pg_al_stay') === '1') { sessionStorage.removeItem('pg_al_stay'); setTimeout(function () { if (AL.has()) toOpts(); }, 300); } } catch (er) { }
  try { if (AL && !AL.nosave() && sessionStorage.getItem('pg_al_next') === '1') { sessionStorage.removeItem('pg_al_next'); setTimeout(function () { if (AL.has()) bNext.click(); }, 0); } } catch (er) { }

  /* --- aperçu mobile : réduit en haut, s'agrandit au toucher --- */
  var pv = document.querySelector('.card.sticky');
  Array.prototype.slice.call(document.querySelectorAll('.card.sticky')).forEach(function (p) { p.classList.add('wz-pv'); p.insertAdjacentHTML('afterbegin', '<p class="wz-pvhint"><small>' + L.hint + '</small></p>'); p.addEventListener('click', function (ev) { if (ev.target.closest && ev.target.closest('button')) return; if (window.innerWidth <= 760) p.classList.toggle('zoom'); }); });

  /* composition : le croquis et l'aperçu des pièces sont groupés ; sur téléphone, les pièces sont repliées par défaut */
  if (UI) {
    var sk = document.getElementById('sketchcard'), pc = document.querySelector('.card.sticky:not(#sketchcard)');
    if (sk && pc) {
      var pair = document.createElement('div'); pair.className = 'wz-pair'; sk.parentNode.insertBefore(pair, sk); pair.appendChild(sk); pair.appendChild(pc);
      pc.classList.add('folded');
      var fb = document.createElement('button'); fb.type = 'button'; fb.className = 'wz-fold'; fb.textContent = L.showPcs; pc.insertAdjacentElement('afterbegin', fb);
      fb.addEventListener('click', function (ev) { ev.stopPropagation(); var f = pc.classList.toggle('folded'); fb.textContent = f ? L.showPcs : L.hidePcs; });
    }
  }

  /* chapeaux : sur téléphone, la coupe schématique reste collée en haut pendant la saisie */
  var prof = document.querySelector('.card.rc .prof');
  if (prof && !pv) {
    var home = prof.parentNode, nextSib = prof.nextSibling;
    var box = document.createElement('div'); box.className = 'card wz-pv wz-prof';
    var mn = document.querySelector('main') || form.parentNode, gridEl = form.closest ? form.closest('.grid') : null; mn.insertBefore(box, gridEl && gridEl.parentNode === mn ? gridEl : mn.firstChild);   /* note 65 : après onglets, titre, niveau et introduction (puis collé en haut pendant les réglages) */
    var mq = window.matchMedia('(max-width:760px)');
    var place = function () {
      if (mq.matches) { if (prof.parentNode !== box) { box.appendChild(prof); if (!prof.querySelector('#coupe')) box.insertAdjacentHTML('afterbegin', '<p class="wz-pvhint"><small>' + L.hint + '</small></p>'); }   /* note 88 : bérets, une seule taille d'aperçu, pas de phrase d'agrandissement */ }
      else if (prof.parentNode === box) { home.insertBefore(prof, nextSib); box.innerHTML = ''; box.classList.remove('zoom'); }
    };
    box.addEventListener('click', function (ev) { if (ev.target.closest && ev.target.closest('button,.incl')) return; if (mq.matches && !prof.querySelector('#coupe')) box.classList.toggle('zoom'); });
    if (mq.addEventListener) mq.addEventListener('change', place); else mq.addListener(place);
    place();
  }

  /* téléphone : le croquis collé se réduit dès qu'on fait défiler (seuils différents pour éviter les à-coups) */
  (function () {
    var cards = Array.prototype.slice.call(document.querySelectorAll('.card.wz-pv')); if (!cards.length) return;
    function upd() {
      var small = window.innerWidth <= 760, y = window.pageYOffset || 0;
      cards.forEach(function (c) { if (c.querySelector('#coupe')) return; var on = c.classList.contains('shrunk'); if (!small) { if (on) c.classList.remove('shrunk'); return; } if (!on && y > 140) c.classList.add('shrunk'); else if (on && y < 40) c.classList.remove('shrunk'); });
    }
    window.addEventListener('scroll', upd, { passive: true }); window.addEventListener('resize', upd); upd();
  })();

  /* clavier tactile : l'aperçu collé suit la partie réellement visible de l'écran et se réduit */
  var vv = window.visualViewport, pvs = Array.prototype.slice.call(document.querySelectorAll('.wz-pv'));
  if (vv && pvs.length) {
    var adj = function () {
      var small = window.innerWidth <= 760, kb = window.innerHeight - vv.height > 120;
      pvs.forEach(function (e) {
        e.style.transform = small && vv.offsetTop > 1 ? 'translateY(' + Math.round(vv.offsetTop) + 'px)' : '';
        e.classList.toggle('kb', small && kb);
      });
    };
    vv.addEventListener('resize', adj); vv.addEventListener('scroll', adj);
  }

  /* aides sous chaque champ de mesure : fourchette et « à vérifier » sur une seule ligne ; pente d'épaule : conseil */
  Array.prototype.slice.call(document.querySelectorAll('.wz-step .fld')).forEach(function (f) {
    var lb = f.querySelector('label'), row = f.querySelector('.row'); if (!lb || !row) return;
    var h = lb.querySelector('small.hint'), c = lb.querySelector('small.wz-chk'); if (!h && !c) return;
    var kA, hatF = f.classList.contains('wz-hatf');   /* note 81 : chapeaux, pas d'aide sous les curseurs sauf celles listées dans model.aid (null : texte d'origine ; texte : remplacé) */
    if (hatF) { var i0 = f.id.replace(/^w_/, ''); if (C.model && C.model.aid && Object.prototype.hasOwnProperty.call(C.model.aid, i0)) kA = C.model.aid[i0]; else { if (h) h.parentNode.removeChild(h); if (c) c.parentNode.removeChild(c); return; } }
    var d = document.createElement('div'); d.className = 'wz-aid';
    if (h) { var sp = document.createElement('span'); sp.className = 'wz-rg'; sp.textContent = h.textContent.replace(/^\s*[—–-]\s*/, ''); d.appendChild(sp); h.parentNode.removeChild(h); }
    if (c) { d.appendChild(c); }
    var anc = hatF && f.querySelector('.wz-scale') || row;
    anc.parentNode.insertBefore(d, anc.nextSibling);
    if (hatF && typeof kA === 'string') { var sp0 = d.querySelector('.wz-rg'); if (sp0) sp0.textContent = kA; }
    if (/PenteEpaule$/.test(f.id)) { var t = document.createElement('div'); t.className = 'wz-aid wz-aid2'; t.textContent = EN ? 'If you are not sure, keep the suggested value.' : 'Si vous ne savez pas, gardez la valeur proposée.'; d.parentNode.insertBefore(t, d.nextSibling); }
  });
  if (window.UNITS && window.UNITS.aid) window.UNITS.aid();
  go(0, { quiet: true });
  document.documentElement.classList.add('wz-ready');   /* l'assistant est construit : la page peut s'afficher (voir etapes.css) */
})();
