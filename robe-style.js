/* Étape « Style » de la robe Béa : croquis qui change avec les choix.
   Les choix de style (jamais des mesures) sont gardés dans ce navigateur (localStorage). Rien n'est envoyé.
   Fournit window.SAH_STYLE_UI (lu par etapes.js) et window.ROBE_STYLE (lu par robe-bea.js). */
(function () {
  'use strict';
  var EN = /^en/i.test(document.documentElement.lang || '');
  var KEY = 'robe_bea_style_v1';
  var T = EN ? {
    title: 'Your style', lead: 'Build your dress in 3 steps: 1. Style, 2. Measurements, 3. Print.',
    len: 'Length', mini: 'Mini', moy: 'Midi', lon: 'Maxi',
    rall: 'Starting length (no adjustment): %b, from the top of the shoulder to the hem. With your setting: %t.', rall0: 'no adjustment',
    lenInfo: '%n: %d, from the top of the shoulder to the hem', lenHint: 'In the advanced measurement settings, you will be able to change the length of your dress.',
    neck: 'Necklines', ed: 'Front neckline', eb: 'Back neckline', orig: 'as designed', low: 'lowered by %d', rai: 'raised by %d',
    bra: 'If you wear a bra, do not lower the back neckline by more than about 6 cm, or the strap will show.',
    poc: 'Pockets', pc: 'In the side seams', pp: 'Welt pockets', nb: 'Number', n1: 'One', n2: 'Two', cote: 'Side', cd: 'Right', cg: 'Left',
    ang: 'Opening', a0: 'Horizontal', a1: 'Slanted', a2: 'Steeply slanted', a3: 'Vertical', ppHint: 'Trickier to sew: a video guides you step by step.', ppTxt: 'Welt pockets are cut and sewn with the Welt pocket pattern. This button opens it already set for your dress: single welt, 14 cm opening angled at %a°, %c, 14 cm deep. On the dress front, the pattern marks where the opening goes: place the frame template there, with both ends of its window on the two short marks.', ppBtn: 'Create the pocket pattern', ppPair: 'a pair', ppOne: 'one pocket, on the right side when worn',
    face: 'Front', dos: 'Back', leg: 'Dynamic schematic drawing: it follows the options you choose.', alt: 'Sketch of the dress',
    nf: 'Front', nbk: 'Back', dec: 'Decrease', inc: 'Increase', rl_: 'Length', re: 'Front neckline', rb: 'Back neckline', rp: 'Pockets', cm: 'cm'
  } : {
    title: 'Votre style', lead: 'Composez votre robe en 3 étapes\u00a0: 1. Style, 2. Mesures, 3. Impression.',
    len: 'Longueur', mini: 'Mini', moy: 'Midi', lon: 'Maxi',
    rall: 'Longueur de départ (sans rallonge)\u00a0: %b, du haut de l’épaule au bas de la robe. Avec votre réglage\u00a0: %t.', rall0: 'sans rallonge',
    lenInfo: '%n\u00a0: %d, du haut de l’épaule au bas de la robe', lenHint: 'Dans les réglages de mesures avancés, vous aurez la possibilité de modifier la hauteur de votre robe.',
    neck: 'Encolures', ed: 'Encolure devant', eb: 'Encolure dos', orig: 'd’origine', low: 'descendue de %d', rai: 'remontée de %d',
    bra: 'Si vous portez un soutien-gorge, ne descendez pas l’encolure dos de plus de 6 cm environ\u00a0: l’attache deviendrait visible.',
    poc: 'Poches', pc: 'Dans les coutures de côté', pp: 'Passepoilées', nb: 'Nombre', n1: 'Une', n2: 'Deux', cote: 'Côté', cd: 'Droite', cg: 'Gauche',
    ang: 'Ouverture', a0: 'Horizontale', a1: 'Inclinée', a2: 'Très inclinée', a3: 'Verticale', ppHint: 'Plus délicates à coudre\u00a0: une vidéo vous guide pas à pas.', ppTxt: 'Les poches passepoilées se coupent et se cousent avec le patron Poches passepoilées. Ce bouton l’ouvre déjà réglé pour votre robe\u00a0: un passepoil, ouverture de 14 cm inclinée à %a°, %c, profondeur 14 cm. Sur le devant de la robe, le patron marque l’emplacement de l’ouverture\u00a0: posez-y le cache du cadre, les deux bouts de sa fenêtre sur les deux petits traits.', ppBtn: 'Créer le patron des poches', ppPair: 'une paire', ppOne: 'une poche, côté droit une fois la robe portée',
    face: 'Face', dos: 'Dos', leg: 'Dessin schématique dynamique\u00a0: il suit vos choix d’options.', alt: 'Croquis de la robe',
    nf: 'Devant', nbk: 'Dos', dec: 'Diminuer', inc: 'Augmenter', rl_: 'Longueur', re: 'Encolure devant', rb: 'Encolure dos', rp: 'Poches', cm: 'cm'
  };
  var K = { mini: 1, moyenne: 1.55, longue: 2.3 };
  var ANG = { 0: T.a0, 41.3: T.a1, 65: T.a2, 90: T.a3 };
  var DEF = { longueur: 'mini', ed: 0, eb: 0, poche: 'cote', nb: 1, ang: 41.3, cote: 'd' };
  function lsGet() { try { var s = window.ALIAS ? window.ALIAS.get(KEY) : localStorage.getItem(KEY); return s ? JSON.parse(s) : null; } catch (e) { return null; } }   /* mémoire propre à l'alias en cours (alias.js) */
  function lsSet(o) { try { if (window.ALIAS) window.ALIAS.set(KEY, JSON.stringify(o)); else localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) { } }
  function lsDel() { try { if (window.ALIAS) window.ALIAS.del(KEY); else localStorage.removeItem(KEY); } catch (e) { } }
  var st = {}; Object.keys(DEF).forEach(function (k) { st[k] = DEF[k]; });
  var saved = lsGet(); if (saved) Object.keys(DEF).forEach(function (k) { if (saved[k] !== undefined) st[k] = saved[k]; });
  window.ROBE_STYLE = st; window.ROBE_K = K;

  var root = null, view = 'face';
  var $ = function (id) { return (root && root.querySelector('[id="' + id + '"]')) || document.getElementById(id); };
  function dist(cm) {
    cm = Math.abs(cm);
    if (window.UNITS && window.UNITS.mode() === 'in') return window.UNITS.fmtCm(cm);
    return String(cm).replace('.', EN ? '.' : ',') + ' ' + T.cm;
  }
  function neckTxt(v) { v = +v; return v === 0 ? T.orig : (v > 0 ? T.low : T.rai).replace('%d', dist(v)); }
  function chips(name, list) {
    return '<div class="chips">' + list.map(function (x) {
      return '<label class="chip"><input type="radio" name="st-' + name + '" id="st-' + name + '-' + x[0] + '" value="' + x[0] + '"><span>' + x[1] + '</span></label>';
    }).join('') + '</div>';
  }
  function slider(id, label, mn, mx) {
    return '<div class="rb-sl"><label for="st-' + id + '"><span>' + label + '</span> <output id="st-' + id + '-v"></output></label>' +
      '<input type="range" id="st-' + id + '" min="' + mn + '" max="' + mx + '" step="1" value="0"></div>';
  }
  function lenLabel() {
    var e = document.getElementById('v_M_LongueurDevantTaille'), m = e ? parseFloat(e.value) : NaN; if (!(m > 0)) m = 40;
    var r = document.getElementById('v_P_Rallonge'), ra = r ? parseFloat(r.value) : 0; if (!isFinite(ra)) ra = 0;
    var tot = Math.round((m * (1 + K[st.longueur]) + ra) * 10) / 10;   /* une décimale */
    var nm = ({ mini: T.mini, moyenne: T.moy, longue: T.lon })[st.longueur];
    var d = (window.UNITS && window.UNITS.mode() === 'in') ? window.UNITS.fmtCm(tot) : (EN ? String(tot.toFixed(1)) : tot.toFixed(1).replace('.', ',')) + ' ' + T.cm;
    return T.lenInfo.replace('%n', nm).replace('%d', d);
  }

  function rallHint() {   /* l'ancienne phrase « Longueur de départ… » est remplacée par le bloc « Longueur » commun des réglages avancés (etapes.js) */
    var o = document.getElementById('st-rallhint'); if (o) o.remove();
  }
  var sk = document.createElement('div');
  sk.className = 'card sticky cq'; sk.id = 'sketchcard'; sk.setAttribute('data-modele', 'robe-bea');   /* couleur du modèle : couleurs-modeles.css */
  sk.innerHTML = '<div class="cq-views" role="group"><button type="button" id="st-vf" aria-pressed="true">' + T.face + '</button><button type="button" id="st-vd" aria-pressed="false">' + T.dos + '</button></div>' +
    '<svg id="st-svg" class="cq-svg rb-svg" viewBox="230 -10 340 720" role="img" aria-label="' + T.alt + '"></svg><div class="cq-leg" id="st-leg"></div>';
  var prevCard = document.querySelector('.grid > .card.sticky');
  if (prevCard) prevCard.parentNode.insertBefore(sk, prevCard);

  function build(sec) {
    var h = '<div class="cq-form">' +
      '<fieldset><legend>' + T.len + '</legend>' + chips('long', [['mini', T.mini], ['moyenne', T.moy], ['longue', T.lon]]) + '<p class="hint" id="st-lenv"></p><p class="hint">' + T.lenHint + '</p></fieldset>' +
      '<fieldset><legend>' + T.neck + '</legend>' + slider('ed', T.ed, -5, 4) + slider('eb', T.eb, -12, 8) + '<p class="hint">' + T.bra + '</p></fieldset>' +
      '<fieldset><legend>' + T.poc + '</legend>' + chips('poc', [['cote', T.pc], ['passepoil', T.pp]]) +
      '<div id="st-pp"><p class="hint">' + T.ppHint + '</p><h3>' + T.nb + '</h3>' + chips('nb', [['1', T.n1], ['2', T.n2]]) + '<h3>' + T.cote + '</h3>' + chips('cote', [['d', T.cd], ['g', T.cg]]) +
      '<h3>' + T.ang + '</h3>' + chips('ang', [['0', T.a0], ['41.3', T.a1], ['65', T.a2], ['90', T.a3]]) + '</div></fieldset></div>';
    root = sec;
    sec.insertAdjacentHTML('beforeend', h);
    sec.addEventListener('change', onChange);
    sec.addEventListener('input', onInput);
    $('st-vf').onclick = function () { setView('face'); };
    $('st-vd').onclick = function () { setView('dos'); };
    buildNui(sec.querySelector('.cq-form'));
    applyDom(); render();
  }

  /* ---------- écran Style en pastilles (note 35B), même modèle que les autres vêtements ----------
     S'appuie sur les champs d'origine (masqués par le CSS) : une pastille clique le vrai bouton radio, un bouton – / + déplace le vrai curseur,
     donc le croquis, le patron, les alias et les liens de partage suivent sans autre changement. */
  var NR = [], NS = [], nuiOn = false;
  var lc = function (x) { return String(x).charAt(0).toLowerCase() + String(x).slice(1); };
  function pill(txt, k) { var b = document.createElement('button'); b.type = 'button'; b.className = 'p'; b.dataset.k = k; b.textContent = txt; b.setAttribute('aria-pressed', 'false'); return b; }
  function nsec(title, solo, sumFn) {
    var d = document.createElement('details'); d.className = 'wz-blk wz-adv wz-acc cq-sec';
    d.innerHTML = '<summary></summary>'; var body = document.createElement('div'); body.className = 'cq-body'; d.appendChild(body);
    var rec = { d: d, body: body, title: title, solo: solo, sum: sumFn };
    NS.push(rec);
    d.addEventListener('toggle', function () { if (d.open) NS.forEach(function (x) { if (x !== rec && x.d.open) x.d.open = false; }); nuiSum(rec); });
    return rec;
  }
  function nuiAdvance(rec) {
    var i = NS.indexOf(rec), nx = NS[i + 1]; rec.d.open = false;
    if (nx) { nx.d.open = true; try { nx.d.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { } }
  }
  function nq(parent, label, opts, cls, pick, cur, showIf, solo, rec, after) {
    var r = document.createElement('div'); var noLbl = solo || (after && after.noLbl); r.className = 'q' + (noLbl ? ' solo' : '');
    r.innerHTML = '<div class="ql">' + (noLbl ? '' : label) + '</div>';
    var o = document.createElement('div'); o.className = 'opts ' + cls; o.setAttribute('role', 'group'); o.setAttribute('aria-label', label);
    opts.forEach(function (op) {
      var b = pill(op[1], op[0]); b.onclick = function () { pick(op[0]); if (solo) nuiAdvance(rec); }; o.appendChild(b);
      if (after && after.k === op[0]) { o.appendChild(after.el); }
    });
    r.appendChild(o); parent.appendChild(r);
    NR.push(function () {
      r.style.display = (!showIf || showIf()) ? '' : 'none'; var c = String(cur());
      [].forEach.call(o.querySelectorAll(':scope>button'), function (x) { var on = x.dataset.k === c; x.classList.toggle('on', on); x.setAttribute('aria-pressed', String(on)); });
    });
    return r;
  }
  function sgn(v) { v = +v; return v === 0 ? T.orig : (v > 0 ? '+' : '−') + dist(v); }
  function stepper(parent, label, id, mn, mx) {
    var r = document.createElement('div'); r.className = 'q';
    r.innerHTML = '<div class="ql">' + label + '</div><div class="stp-row nu-stp"><button type="button" class="stp-b stp-m" aria-label="' + T.dec + '">−</button><output class="nu-val"></output><button type="button" class="stp-b stp-p" aria-label="' + T.inc + '">+</button></div>';
    var m = r.querySelector('.stp-m'), p = r.querySelector('.stp-p'), out = r.querySelector('output');
    function go(d) { var inp = $('st-' + id), v = Math.max(mn, Math.min(mx, (+inp.value || 0) + d)); if (v === +inp.value) return; inp.value = String(v); inp.dispatchEvent(new Event('input', { bubbles: true })); }
    m.onclick = function () { go(-1); }; p.onclick = function () { go(1); };
    parent.appendChild(r);
    NR.push(function () { var v = +$('st-' + id).value; out.textContent = sgn(v); m.disabled = v <= mn; p.disabled = v >= mx; });
  }
  function hintEl(id, txt) { var p = document.createElement('p'); p.className = 'hint'; if (id) p.id = id; if (txt !== undefined) p.textContent = txt; return p; }
  function buildNui(form) {
    var ui = document.createElement('div'); ui.id = 'nui'; form.insertBefore(ui, form.firstChild);
    var click = function (id) { var i = $(id); if (i && !i.checked) i.click(); };
    var LON = [['mini', T.mini], ['moyenne', T.moy], ['longue', T.lon]];
    var r1 = nsec(T.len, true, function () { return T.len + ' : ' + lc(({ mini: T.mini, moyenne: T.moy, longue: T.lon })[st.longueur]); });
    ui.appendChild(r1.d);
    nq(r1.body, T.len, LON, 'v', function (k) { click('st-long-' + k); }, function () { return st.longueur; }, null, true, r1);
    r1.body.appendChild(hintEl('', T.lenHint));   /* note 61 : plus de longueur en cm ici */
    var r2 = nsec(T.neck, false, function () { return T.neck + ' : ' + lc(T.nf) + ' ' + sgn(st.ed) + ', ' + lc(T.nbk) + ' ' + sgn(st.eb); });
    ui.appendChild(r2.d);
    stepper(r2.body, T.nf, 'ed', -5, 4); stepper(r2.body, T.nbk, 'eb', -12, 8);
    r2.body.appendChild(hintEl('', T.bra));
    var r3 = nsec(T.poc, false, function () {
      return T.poc + ' : ' + (st.poche === 'cote' ? lc(T.pc) : lc(T.pp) + ', ' + lc(st.nb === 2 ? T.n2 : T.n1 + ' ' + (st.cote === 'g' ? lc(T.cg) : lc(T.cd))) + ', ' + lc(ANG[st.ang] || ''));
    });
    ui.appendChild(r3.d);
    var pph = hintEl('nu-pph', T.ppHint); pph.style.gridColumn = '1 / -1';
    nq(r3.body, T.poc, [['cote', T.pc], ['passepoil', T.pp]], 'v', function (k) { click('st-poc-' + k); }, function () { return st.poche; }, null, false, r3, { k: 'passepoil', el: pph, noLbl: true });
    NR.push(function () { pph.hidden = st.poche !== 'passepoil'; });
    var isPP = function () { return st.poche === 'passepoil'; };
    nq(r3.body, T.nb, [['1', T.n1], ['2', T.n2]], 'h', function (k) { click('st-nb-' + k); }, function () { return st.nb; }, isPP);
    nq(r3.body, T.cote, [['d', T.cd], ['g', T.cg]], 'h', function (k) { click('st-cote-' + k); }, function () { return st.cote; }, function () { return isPP() && st.nb === 1; });   /* note 61 : côté de la poche unique */
    nq(r3.body, T.ang, [['0', T.a0], ['41.3', T.a1], ['65', T.a2], ['90', T.a3]], 'v', function (k) { click('st-ang-' + k); }, function () { return st.ang; }, isPP);
    r1.d.open = true; nuiOn = true; nuiRefresh();
  }
  function nuiRefresh() {
    if (!nuiOn) return;
    NR.forEach(function (f) { f(); });
    var lv = $('nu-lenv'); if (lv) lv.textContent = lenLabel();
    NS.forEach(nuiSum);
  }
  function nuiSum(x) { x.d.querySelector('summary').textContent = x.d.open ? x.title : x.sum(); }
  function setView(v) { view = v; $('st-vf').setAttribute('aria-pressed', String(v === 'face')); $('st-vd').setAttribute('aria-pressed', String(v === 'dos')); render(); }
  function rad(n, v) { var e = $('st-' + n + '-' + v); if (e) e.checked = true; }
  function applyDom() {
    rad('long', st.longueur); rad('poc', st.poche); rad('nb', String(st.nb)); rad('cote', st.cote); rad('ang', String(st.ang));
    $('st-ed').value = st.ed; $('st-eb').value = st.eb;
  }
  function checked(n) { var e = root.querySelector('input[name="st-' + n + '"]:checked'); return e ? e.value : null; }
  function readDom() {
    st.longueur = checked('long') || 'mini'; st.poche = checked('poc') || 'cote';
    st.nb = +(checked('nb') || 1); st.cote = checked('cote') || 'd'; st.ang = +(checked('ang') || 41.3);
    st.ed = +$('st-ed').value; st.eb = +$('st-eb').value;
  }
  function onChange(e) {
    var t = e.target, n = t.name || '';
    if (n === 'st-poc' || n === 'st-nb' || n === 'st-cote' || n === 'st-ang' || n === 'st-long') view = 'face';
    render(true);
  }
  function onInput(e) {
    var t = e.target;
    if (t.id === 'st-eb') view = 'dos'; else if (t.id === 'st-ed') view = 'face'; else return;
    render(true);
  }
  /* encadré : lien vers le patron Poches passepoilées, déjà réglé (un passepoil, ouverture de 14 cm) */
  function ppHref() {
    var sm = document.getElementById('v_seam'), seam = sm && sm.value !== '' && !isNaN(parseFloat(sm.value)) ? parseFloat(sm.value) : 1;
    return 'poches-passepoilees.html?type=simple&L=14&ang=' + st.ang + '&cote=' + (st.nb === 2 ? 'paire' : (st.cote === 'g' ? 'gauche' : 'droite')) + '&lev=1.5&prof=14&seam=' + seam;
  }
  document.addEventListener('pinces-supp', function () { if (root) render(); });   /* pince supprimée ou rétablie par un changement de mesure : le croquis est redessiné (note 32) */
  function render(fromUser) {
    if (!root) return;
    readDom();
    $('st-pp').hidden = st.poche !== 'passepoil';
    $('st-ed-v').textContent = neckTxt(st.ed); $('st-eb-v').textContent = neckTxt(st.eb);
    $('st-lenv').textContent = lenLabel(); rallHint(); nuiRefresh();
    $('st-vf').setAttribute('aria-pressed', String(view === 'face')); $('st-vd').setAttribute('aria-pressed', String(view === 'dos'));
    lsSet(st);
    window.CroquisRobe.draw($('st-svg'), { vue: view, longueur: st.longueur, encolureDevant: st.ed, encolureDos: st.eb, poche: st.poche, nbPoches: st.nb, cote: st.cote, anglePoche: st.ang });
    var s = $('st-svg'); s.setAttribute('aria-label', T.alt + ' : ' + s.getAttribute('aria-label'));
    $('st-leg').innerHTML = '<small>' + T.leg + '</small>';
    if (fromUser) window.dispatchEvent(new Event('sah-style'));
  }
  document.addEventListener('input', function (ev) { var i = ev.target && ev.target.id; if (i === 'v_M_LongueurDevantTaille' || i === 'v_P_Rallonge') { if (root) { $('st-lenv').textContent = lenLabel(); rallHint(); nuiRefresh(); } } });
  document.addEventListener('unitschange', function () { if (root) render(); });

  window.SAH_STYLE_UI = {
    title: T.title, build: build, fromUrl: false,
    share: function () { return { v: st, d: DEF }; },
    setShare: function (s) { s = s || {}; Object.keys(DEF).forEach(function (k) { st[k] = s[k] !== undefined ? s[k] : DEF[k]; }); if (root) { applyDom(); render(true); } },
    reset: function () { lsDel(); Object.keys(DEF).forEach(function (k) { st[k] = DEF[k]; }); if (root) { applyDom(); render(true); } },
    recap: function () {
      var rows = [];
      rows.push([T.rl_, lenLabel().split(',')[0]]);
      rows.push([T.re, neckTxt(st.ed)]); rows.push([T.rb, neckTxt(st.eb)]);
      var p = st.poche === 'cote' ? T.pc : T.pp + ' : ' + (st.nb === 2 ? T.n2 : T.n1 + ' ' + (st.cote === 'g' ? T.cg : T.cd)).toLowerCase() + ', ' + (ANG[st.ang] || '').toLowerCase();
      rows.push([T.rp, p]);
      return rows;
    },
    links: function () { return []; },
    cartPdf: function () { },
    smalls: function () {
      if (st.poche !== 'passepoil') return { title: '', intro: '', dl: '', items: [] };
      return EN ? { title: 'Small parts', intro: 'Each piece opens on its own page, already set for your dress. If the setting suits you, just download the PDF. Otherwise, change the dimensions and shapes, then print the pattern of your choice.', dl: 'Customise', items: [{ href: ppHref(), label: 'Welt pockets', loc: 'Welt pocket', qty: 1 }] }
        : { title: 'Petites pièces', intro: 'Chaque pièce s’ouvre sur sa propre page, déjà réglée pour votre robe. Si ce réglage vous convient, il suffit de télécharger le PDF. Sinon, modifiez les dimensions et les formes, puis imprimez le patron de votre choix.', dl: 'Personnaliser', items: [{ href: ppHref(), label: 'Poches passepoilées', loc: 'Poche passepoilée', qty: 1 }] };
    },
    pdfLine: function () { return st.poche !== 'passepoil' ? '' : (EN ? 'This PDF contains the dress. Small part: below.' : 'Ce PDF contient la robe. Petite pièce\u00a0: ci-dessous.'); },
    sepLabel: ''
  };
})();
