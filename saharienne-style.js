/* Étape « Style » du formulaire de la saharienne : croquis qui change avec les choix, présélection par l'adresse.
   Les choix de style (jamais des mesures) sont gardés dans ce navigateur (localStorage). Rien n'est envoyé. */
(function () {
  'use strict';
  var EN = /^en/i.test(document.documentElement.lang || '');
  var ROBE = !!window.SAH_ROBE;   /* robe saharienne : même composeur, avec longueur, ceinture et croquis de robe */
  var FEM = !!window.SAH_FEMME || ROBE;   /* saharienne femme (aperçu privé) : une seule page, version simple / doublée choisie ici, croquis femme */
  var PV = window.SAH_PAGE_VER === 'd' ? 'd' : 's';
  var NOSHORT = !FEM || ROBE;   /* note 67 : en version doublée, « Courtes » est indisponible (sahariennes, robe) ; seule la saharienne femme les garde */
  var KEY = ROBE ? 'robesah_style_v1' : FEM ? 'sahariennes_style_femme_v1' : 'sahariennes_style_v1';
  var VKEY = ROBE ? 'robesah_ver' : 'sahariennes_femme_ver';
  if (FEM) { try { if ((window.ALIAS ? window.ALIAS.get(VKEY) : localStorage.getItem(VKEY)) === 'd') PV = 'd'; } catch (e) { } }
  var T = EN ? {
    title: 'Your style', lead: 'Build your safari jacket in 3 steps: 1. Style, 2. Measurements, 3. Print.',
    ver: 'Version', sea: 'Season', se: 'Summer', sd: 'Mid-season', seah: 'Mid-season: more room for a shirt and a light sweater', s: 'Plain', d: 'Lined', hs: 'One layer of fabric: easier to sew and assemble', hd: '',
    sleeves: 'Sleeves and ease slits', ml: 'Long sleeves', mc: 'Short sleeves', mcn: 'Short sleeves are available on the plain jacket only.',
    slits: 'Ease slits', f0: 'None', fc: 'Side', fd: 'Back', soon: 'soon', pvTitle: 'Before downloading', pvSup: 'Stacked pieces', pvSupD: 'Linings, facings and interfacings are drawn on the piece they derive from. Fewer pages, slightly more to read.', pvSep: 'Separate pieces', pvSepD: 'Each piece has its own outline, including linings and interfacings. More pages, easier to read.', pvPlan: 'Assembly plan (page 1 of the PDF)', pvSepCap: 'Each piece is printed on its own pages.', pvTiles: 'Pieces too large for one page, to be assembled (numbers = PDF pages):', pvCancel: 'Cancel', pvGo: 'Download the PDF', pvWait: 'Calculating…', modeH: 'Pieces on the printed sheets', modeSup: 'Stacked pieces', modeSupD: 'fewer pages; linings, facings and interfacings are traced onto the piece they come from (recommended)', modeSep: 'Separate pieces', modeSepD: 'every piece is cut out directly, nothing to trace', pgw: 'pages',
    small: 'Small pieces', emp: 'Shoulder yoke', epa: 'Epaulettes', pat: 'Sleeve tabs', pmc: 'Sleeve pockets', empn: 'The shoulder yoke belongs to the lined jacket.',
    cart: 'Pen and glasses holder', cart_h: 'Replaces the chest pocket on that side.', cdg: 'left side', cdd: 'right side', pk: 'Pockets', cartline: 'Pen and glasses holder (chosen in Small pieces)', c0: 'None', cg: 'For right-handers (left side)', cd: 'For left-handers (right side)',
    chest: 'Chest pockets', same: 'Same choice on both sides', right: 'Right side, as worn', left: 'Left side, as worn', low: 'Lower pockets',
    t0: 'None', tp: 'No gusset', tc: 'Centre', tl: 'Side', td: 'Double', tk: 'Pen and glasses holder', flap: 'With flap',
    gus: 'Centre gusset', gi: 'inward', ge: 'outward',
    flaps: 'Flap shape', fdr: 'Straight', fa: 'Rounded', fcc: 'Cut corners', flaps_h: 'Flap shape when the flap option is selected below.',
    face: 'Front', dos: 'Back', leg: 'Dynamic schematic drawing: it follows the options you choose.', alt: 'Sketch of the safari jacket',
    sum: 'Your jacket:', simple: 'Plain jacket', lined: 'Lined jacket', long: 'long sleeves', short: 'short sleeves', noslit: 'no ease slits', sslit: 'side ease slits', bslit: 'back ease slit',
    yoke: 'shoulder yoke', epaul: 'epaulettes', tabs: 'sleeve tabs', spock: 'sleeve pockets', flapsOf: 'flaps ', fdn: 'straight', fan: 'rounded', fcn: 'with cut corners', rfl: { d: 'with straight flap', a: 'with rounded flap', c: 'with cut-corner flap' }, spockP: 'sleeve pockets: ', gP: 'Pockets', gO: 'Other small pieces',
    chestP: 'chest pockets: ', rchest: 'right chest: ', lchest: 'left chest: ', lowP: 'lower pockets: ', none: 'none', holder: 'pen and glasses holder', wflap: ' with flap', nflap: ' without flap', rflap: 'with flap', nrflap: 'without flap', facing: ', ', rRight: 'Right: ', rLeft: 'left: ',
    inw: ' inward', outw: ' outward',
    links: 'You will be able to customise each small piece at the end.', smTitle: 'Going further: customise each piece', smIntro: 'Each piece opens on its own page, already set for your jacket. If the setting suits you, just download the PDF. Otherwise, change the dimensions and shapes, then print the pattern of your choice.', smDl: 'Customise',
    lEpa: 'Epaulettes', nLoc: { chest: 'Chest pocket', low: 'Lower pocket', pmc: 'Sleeve pocket', epa: 'Epaulette', pat: 'Sleeve tab', cart: 'Pen and glasses holder' }, lPat: 'Sleeve tabs', lPmc: 'Sleeve pockets', lCart: 'Pen and glasses holder', lCh: 'Chest pockets', lChR: 'Right chest pocket', lChL: 'Left chest pocket', lLow: 'Lower pockets',
    rv: 'Version', rm: 'Sleeves', rf: 'Ease slits', rs: 'Small pieces', rr: 'Flaps', rch: 'Chest pockets', rlo: 'Lower pockets', rc: 'Pen and glasses holder',
    sep: 'To download separately:',
    nu: { cutT: 'Fit', cin: 'Fitted', dro: 'Straight', con: 'Comfort', amp: 'Relaxed', cuthR: 'To set the exact ease at the waist and bust, see “The model”.', cuth: 'For an in-between fit, adjust “Front waist dart” in “The model”.', sleevesT: 'Sleeves', yes: 'Yes', no: 'No', pocket: 'Pocket', flap: 'Flap', gusset: 'Gusset', ps0: 'None', pl: 'Side', pd: 'Double', pc: 'Centre', fi: 'Inward', fe: 'Outward', hold: 'Pen and glasses holder', none: 'None', rside: 'Right side', lside: 'Left side', chest: 'Chest pockets', low: 'Lower pockets', sleeve: 'Sleeve pockets', slB: 'Back', slS: 'Sides', cm: 'Short', cl: 'Long', ch: 'chest', lo: 'lower', sl: 'sleeves', wf: 'flap', nf: 'no flap' }
  } : {
    title: 'Votre style', lead: 'Composez votre saharienne en 3 étapes\u00a0: 1. Style, 2. Mesures, 3. Impression.',
    ver: 'Version', sea: 'Saison', se: 'Été', sd: 'Mi-saison', seah: 'Mi-saison\u00a0: plus d’ampleur pour une chemise et un pull léger', s: 'Simple', d: 'Doublée', hs: 'Une épaisseur de tissu\u00a0: plus facile à coudre et à assembler', hd: '',
    sleeves: 'Manches et fentes d’aisance', ml: 'Manches longues', mc: 'Manches courtes', mcn: 'Les manches courtes sont proposées pour la saharienne simple.',
    slits: 'Fentes d’aisance', f0: 'Aucune', fc: 'De côté', fd: 'De dos', soon: 'bientôt', pvTitle: 'Avant de télécharger', pvSup: 'Pièces superposées', pvSupD: 'Les doublures et entoilages sont tracés sur la pièce dont ils dérivent. Moins de pages, un peu plus de lecture.', pvSep: 'Pièces séparées', pvSepD: 'Chaque pièce a son propre tracé, y compris doublures et entoilages. Plus de pages, lecture simple.', pvPlan: 'Plan d’assemblage (page 1 du PDF)', pvSepCap: 'Chaque pièce est imprimée sur ses propres pages.', pvTiles: 'Pièces trop grandes pour une page, à assembler (numéros = pages du PDF)\u00a0:', pvCancel: 'Annuler', pvGo: 'Télécharger le PDF', pvWait: 'Calcul en cours…', modeH: 'Pièces sur les pages imprimées', modeSup: 'Pièces superposées', modeSupD: 'moins de pages\u00a0; doublures, parementures et entoilages sont à décalquer sur la pièce dont elles dérivent (conseillé)', modeSep: 'Pièces séparées', modeSepD: 'chaque pièce est à découper directement, rien à décalquer', pgw: 'pages',
    small: 'Petites pièces', emp: 'Pièce d’épaule', epa: 'Épaulettes', pat: 'Pattes de manches', pmc: 'Poches de manches', empn: 'La pièce d’épaule est propre à la saharienne doublée.',
    cart: 'Cartouchière', cart_h: 'Remplace la poche de poitrine de ce côté.', cdg: 'côté gauche', cdd: 'côté droit', pk: 'Poches', cartline: 'Cartouchière (choisie dans Petites pièces)', c0: 'Aucune', cg: 'Pour droitier (à gauche)', cd: 'Pour gaucher (à droite)',
    chest: 'Poches de poitrine', same: 'Même choix des deux côtés', right: 'Côté droit, une fois la veste portée', left: 'Côté gauche, une fois la veste portée', low: 'Poches basses',
    t0: 'Aucune', tp: 'Sans soufflet', tc: 'Central', tl: 'Latéral', td: 'Double', tk: 'Cartouchière', flap: 'Avec rabat',
    gus: 'Soufflet central', gi: 'interne', ge: 'externe',
    flaps: 'Forme des rabats', fdr: 'Droit', fa: 'Arrondi', fcc: 'Angles coupés', flaps_h: 'Forme du rabat lorsque l’option rabat est sélectionnée ci-dessous.',
    face: 'Face', dos: 'Dos', leg: 'Dessin schématique dynamique\u00a0: il suit vos choix d’options.', alt: 'Croquis de la saharienne',
    sum: 'Votre saharienne\u00a0:', simple: 'Saharienne simple', lined: 'Saharienne doublée', long: 'manches longues', short: 'manches courtes', noslit: 'sans fente d’aisance', sslit: 'fentes d’aisance de côté', bslit: 'fente d’aisance de dos',
    yoke: 'pièce d’épaule', epaul: 'épaulettes', tabs: 'pattes de manches', spock: 'poches de manches', flapsOf: 'rabats ', fdn: 'droits', fan: 'arrondis', fcn: 'à angles coupés', rfl: { d: 'avec rabat droit', a: 'avec rabat arrondi', c: 'avec rabat à angles coupés' }, spockP: 'poches de manches\u00a0: ', gP: 'Poches', gO: 'Autres petites pièces',
    chestP: 'poches de poitrine\u00a0: ', rchest: 'poitrine droite\u00a0: ', lchest: 'poitrine gauche\u00a0: ', lowP: 'poches du bas\u00a0: ', none: 'aucune', holder: 'cartouchière', wflap: ' à rabat', nflap: ' sans rabat', rflap: 'avec rabat', nrflap: 'sans rabat', facing: ', ', rRight: 'Droite\u00a0: ', rLeft: 'gauche\u00a0: ',
    inw: ' interne', outw: ' externe',
    links: 'Vous pourrez personnaliser chaque petite pièce à la fin.', smTitle: 'Aller plus loin\u00a0: personnaliser chaque pièce', smIntro: 'Chaque pièce s’ouvre sur sa propre page, déjà réglée pour votre saharienne. Si ce réglage vous convient, il suffit de télécharger le PDF. Sinon, modifiez les dimensions et les formes, puis imprimez le patron de votre choix.', smDl: 'Personnaliser',
    lEpa: 'Épaulettes', nLoc: { chest: 'Poche de poitrine', low: 'Poche basse', pmc: 'Poche de manche', epa: 'Épaulette', pat: 'Patte de manche', cart: 'Cartouchière' }, lPat: 'Pattes de manches', lPmc: 'Poches de manches', lCart: 'Cartouchière', lCh: 'Poches de poitrine', lChR: 'Poche de poitrine droite', lChL: 'Poche de poitrine gauche', lLow: 'Poches basses',
    rv: 'Version', rm: 'Manches', rf: 'Fentes d’aisance', rs: 'Petites pièces', rr: 'Rabats', rch: 'Poches de poitrine', rlo: 'Poches basses', rc: 'Cartouchière',
    sep: 'À télécharger séparément\u00a0:',
    nu: { cutT: 'Coupe', cin: 'Cintrée', dro: 'Droite', con: 'Confort', amp: 'Ample', cuthR: 'Pour régler l’aisance exacte à la taille et à la poitrine, voir « Le modèle ».', cuth: 'Pour une coupe intermédiaire, réglez « Pince de taille du devant » dans « Le modèle ».', sleevesT: 'Manches', yes: 'Oui', no: 'Non', pocket: 'Poche', flap: 'Rabat', gusset: 'Soufflet', ps0: 'Aucun', pl: 'Latéral', pd: 'Double', pc: 'Central', fi: 'Interne', fe: 'Externe', hold: 'Cartouchière', none: 'Aucune', rside: 'Côté droit', lside: 'Côté gauche', chest: 'Poches de poitrine', low: 'Poches basses', sleeve: 'Poches de manches', slB: 'Dos', slS: 'Côtés', cm: 'Courtes', cl: 'Longues', ch: 'poitrine', lo: 'basses', sl: 'manches', wf: 'rabat', nf: 'sans rabat' }
  };

  /* textes propres à la robe (les autres intitulés sont ceux de la saharienne) */
  var RLEN = { mini: { ext: 9.5, flare: 1.5, dChest: 2, dSpread: 1.5, dLow: 4, btnStop: 11, waist: 40, waistIn: 0.11, trueW: 1.35, slitSide: 12, slitBack: 12, flapOver: 0.25 },
               midi: { ext: 33, flare: 3.5, dChest: 2, dSpread: 1.5, dLow: 8, btnStop: 18, waist: 40, waistIn: 0.11, trueW: 1.35, slitSide: 12, slitBack: 18, flapOver: 0.25 } };
  Object.assign(T, EN ? { belt: 'Belt', b0: 'Without', b1: 'Tie belt', beltTxt: 'tie belt' } : { belt: 'Ceinture', b0: 'Sans', b1: 'À nouer', beltTxt: 'ceinture à nouer' });
  if (ROBE) {
    Object.assign(T, EN ? {
      lead: 'Build your dress in 3 steps: 1. Style, 2. Measurements, 3. Print.',
      len: 'Length', mini: 'Mini', midi: 'Midi', hs: 'One layer of fabric: easier to sew and assemble', hd: 'The top is lined down to the hips.',
      seah: 'Mid-season: a little more room for a long-sleeved T-shirt or a thin jumper underneath',
      empn: 'The shoulder yoke belongs to the lined dress.', belt: 'Belt', b0: 'Without', b1: 'Tie belt', hfen: 'For the midi, an ease slit makes walking easier.',
      alt: 'Sketch of the safari dress', sum: 'Your dress:', beltTxt: 'tie belt', rlen: 'Length',
      smTitle: 'Going further: customise each piece', smIntro: T.smIntro.replace(/your jacket/g, 'your dress')
    } : {
      lead: 'Composez votre robe en 3 étapes\u00a0: 1. Style, 2. Mesures, 3. Impression.',
      len: 'Longueur', mini: 'Mini', midi: 'Midi', hs: 'Une épaisseur de tissu\u00a0: plus facile à coudre et à assembler', hd: 'Le haut est doublé jusqu’aux hanches.',
      seah: 'Mi-saison\u00a0: un peu plus d’ampleur pour un T-shirt à manches longues ou un pull fin dessous',
      empn: 'La pièce d’épaule est propre à la robe doublée.', belt: 'Ceinture', b0: 'Sans', b1: 'À nouer', hfen: 'Pour la midi, une fente d’aisance aide à marcher.',
      alt: 'Croquis de la robe saharienne', sum: 'Votre robe\u00a0:', beltTxt: 'ceinture à nouer', rlen: 'Longueur',
      smIntro: T.smIntro.replace(/votre saharienne/g, 'votre robe')
    });
  }
  var root = null;
  var $ = function (id) { return (root && root.querySelector('[id="' + id + '"]')) || document.getElementById(id); };
  var I = function (id) { return $('st-' + id); };
  var val = function (n) { var e = (root || document).querySelector('input[name="st-' + n + '"]:checked'); return e ? e.value : null; };
  var TYPES = [['0', T.t0], ['p', T.tp], ['c', T.tc], ['l', T.tl], ['d', T.td]];
  var PAGES = { p: 'poches-simple.html', c: 'poches-soufflet-central.html', l: 'poches-soufflets-lateraux.html', d: 'poches-double-soufflet.html' };

  var DEF = { sea: '', man: 'l', fen: '0', emp: false, epa: false, pat: false, pmc: false, pmr: false, cart: '0', same: true, ps: '0', psr: true, pss: 'i', pd: '0', pdr: true, pds: 'i', pg: '0', pgr: true, pgs: 'i', pb: '0', pbr: true, pbs: 'i', rab: 'c' };   /* note 61 : on part d'un vêtement vierge (ni poches ni petites pièces) */
  DEF.belt = '0';   /* note 61 : pas de ceinture au départ (saharienne femme et robe) */
  if (ROBE) Object.assign(DEF, { len: 'mini', belt: '0', man: 'l', emp: false, epa: false, pat: false, pmc: false, ps: '0', pss: 'e', pd: '0', pds: 'e', pg: '0', pgs: 'e', pb: '0', pbs: 'e' });
  function lsGet() { try { var s = window.ALIAS ? window.ALIAS.get(KEY) : localStorage.getItem(KEY); return s ? JSON.parse(s) : null; } catch (e) { return null; } }   /* mémoire propre à l'alias en cours (alias.js) */
  function lsSet(o) { try { if (window.ALIAS) window.ALIAS.set(KEY, JSON.stringify(o)); else localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) { } }
  function lsDel() { try { if (window.ALIAS) window.ALIAS.del(KEY); else localStorage.removeItem(KEY); } catch (e) { } }

  var st = {}; Object.keys(DEF).forEach(function (k) { st[k] = DEF[k]; });
  var saved = lsGet(); if (saved) Object.keys(DEF).forEach(function (k) { if (saved[k] !== undefined) st[k] = saved[k]; });
  if (st.rab === 'p') st.rab = 'c';   /* l'ancienne forme « En pointe » n'existe plus : « Angles coupés » */
  /* la cartouchière ne se choisit plus que dans « Petites pièces » : un ancien réglage pg:'k' (côté gauche) = pour droitier, pd:'k' (côté droit) = pour gaucher */
  function normCart(o) {
    var c = o.pg === 'k' ? 'g' : o.pd === 'k' ? 'd' : (o.cart === 'g' || o.cart === 'd') ? o.cart : '0';
    o.cart = c; if (c === 'g') { o.pg = 'k'; if (o.pd === 'k') o.pd = o.ps || 'c'; } else if (c === 'd') { o.pd = 'k'; if (o.pg === 'k') o.pg = o.ps || 'c'; }
    if (c !== '0') o.same = false; return o;
  }
  /* poches de poitrine toujours identiques des deux côtés (note 27) : un ancien réglage « droite / gauche différentes » s'ouvre avec les choix de la
     droite pour les deux ; avec une cartouchière, le côté libre garde son choix, qui devient celui de la ligne « Poches de poitrine » */
  function unify(o) {
    if (o.cart === '0') { if (!o.same) { o.ps = (o.pd && o.pd !== 'k') ? o.pd : o.ps; o.psr = o.pdr; o.pss = o.pds; } o.same = true; }
    else { var f = o.cart === 'g' ? 'pd' : 'pg'; if (o[f] && o[f] !== 'k') { o.ps = o[f]; o.psr = o[f + 'r']; o.pss = o[f + 's']; } o.same = false; }
    return o;
  }
  normCart(st); unify(st);
  /* adresse : ?manches=courtes&cartouchiere=gauche&rabats=arrondi (des choix de style, jamais des mesures) */
  var fromUrl = false;
  try {
    var q = new URLSearchParams(location.search), m = q.get('manches'), c = q.get('cartouchiere'), r = q.get('rabats');
    if (m === 'courtes' || m === 'longues') { st.man = m === 'courtes' ? 'c' : 'l'; fromUrl = true; }
    if (c === 'gauche') { st.cart = 'g'; st.same = false; st.pg = 'k'; st.pd = st.ps; st.pdr = st.psr; st.pds = st.pss; fromUrl = true; }
    if (c === 'aucune') { st.cart = '0'; if (st.pg === 'k') st.pg = '0'; if (st.pd === 'k') st.pd = '0'; fromUrl = true; }
    var RB = { pointe: 'c', droit: 'd', arrondi: 'a', coupe: 'c' }; if (RB[r]) { st.rab = RB[r]; fromUrl = true; }
  } catch (e) { }
  unify(st);
  if (FEM) { if (PV !== 'd') st.emp = false; } else if (PV === 'd') st.man = 'l'; else st.emp = false;
  function seaVal() { return (st.sea === '0' || st.sea === '1') ? st.sea : (PV === 'd' ? '1' : '0'); }
  window.SAH_STYLE = { man: 'l', fen: '0', belt: st.belt };

  var view = 'face';
  var sk = document.createElement('div');
  sk.className = 'card sticky cq'; sk.id = 'sketchcard';
  sk.innerHTML = '<div class="cq-views" role="group"><button type="button" id="st-vf" aria-pressed="true">' + T.face + '</button><button type="button" id="st-vd" aria-pressed="false">' + T.dos + '</button></div>' +
    '<svg id="st-svg" class="cq-svg" viewBox="50 30 300 345" role="img" aria-label="' + T.alt + '"></svg><div class="cq-leg" id="st-leg"></div><p class="cq-cap" id="st-cap" aria-hidden="true"></p>';
  var prevCard = document.querySelector('.grid > .card.sticky');
  if (prevCard) prevCard.parentNode.insertBefore(sk, prevCard);

  function chips(name, list, extra) {
    return '<div class="chips">' + list.map(function (x) {
      return '<label class="chip"><input type="radio" name="st-' + name + '" id="st-' + name + '-' + x[0] + '" value="' + x[0] + '"' + (x[2] ? ' disabled' : '') + '><span>' + x[1] + '</span></label>';
    }).join('') + '</div>';
  }
  function side(key, title) {   /* côté droit / gauche : sous-option en retrait ; si la cartouchière est choisie de ce côté, une ligne grisée remplace les choix */
    return '<div class="sopt" id="st-sub-' + key + '"><h3>' + title + '</h3><div id="st-g-' + key + '">' + pocketGroup(key, '') + '</div><p class="cartline" id="st-cl-' + key + '" hidden>' + T.cartline + '</p></div>';
  }
  function pocketGroup(key, title) {
    var list = TYPES.slice();
    var souf = '<span class="souf" id="st-' + key + '-soufbox">' +
      '<label class="chip"><input type="radio" name="st-' + key + '-souf" id="st-' + key + '-souf-i" value="i"><span>' + T.gi + '</span></label>' +
      '<label class="chip"><input type="radio" name="st-' + key + '-souf" id="st-' + key + '-souf-e" value="e"><span>' + T.ge + '</span></label></span>';
    return '<div>' + (title ? '<h3>' + title + '</h3>' : '') + chips(key, list).replace(/<\/div>$/, souf + '</div>') +
      '<div class="chips" style="margin-top:6px"><label class="chip"><input type="checkbox" id="st-' + key + '-rab"><span>' + T.flap + '</span></label></div></div>';
  }
  function chk(id, label) { return '<label class="chip"><input type="checkbox" id="st-' + id + '"><span>' + label + '</span></label>'; }

  function build(sec) {
    var h = '<div class="cq-form">' +
      (ROBE ? '<fieldset><legend>' + T.len + '</legend>' + chips('len', [['mini', T.mini], ['midi', T.midi]]) + '</fieldset>' : '') +
      '<fieldset><legend>' + T.ver + '</legend>' + chips('ver', [['s', T.s], ['d', T.d]]) + '<p class="hint" id="st-verhint"></p></fieldset>' +
      '<fieldset><legend>' + T.sea + '</legend>' + chips('sea', [['0', T.se], ['1', T.sd]]) + '<p class="hint">' + T.seah + '</p></fieldset>' +
      '<fieldset><legend>' + T.sleeves + '</legend>' + chips('man', [['l', T.ml], ['c', T.mc]]) + '<p class="hint" id="st-manhint" hidden>' + T.mcn + '</p>' +
      '<div class="sub"><h3>' + T.slits + '</h3>' + chips('fen', [['0', T.f0], ['c', T.fc, 0], ['d', T.fd, 0]]) + (ROBE ? '<p class="hint" id="st-hfen" hidden>' + T.hfen + '</p>' : '') + '</div></fieldset>' +
      '<fieldset><legend>' + T.small + '</legend><div class="chips">' + chk('emp', T.emp) + chk('epa', T.epa) + chk('pat', T.pat) + chk('cartc', T.cart) + '</div><p class="hint" id="st-emphint" hidden>' + T.empn + '</p>' +
      '<div class="sopt" id="st-cartsub" hidden>' + chips('cart', [['g', T.cg], ['d', T.cd]]) + '<p class="hint">' + T.cart_h + '</p></div></fieldset>' +
      (FEM ? '<fieldset><legend>' + T.belt + '</legend>' + chips('belt', [['0', T.b0], ['1', T.b1]]) + '</fieldset>' : '') +
      '<fieldset class="cq-pk"><legend>' + T.pk + '</legend>' +
      '<div class="sub" id="st-flapfs"><h3>' + T.flaps + '</h3>' + chips('rab', [['c', T.fcc], ['a', T.fa], ['d', T.fdr]]) + '<p class="hint">' + T.flaps_h + '</p></div>' +
      '<div class="sub"><h3>' + T.chest + '</h3><label class="check" id="st-samel"><input type="checkbox" id="st-same"> ' + T.same + '</label>' +
      '<div id="st-pSame">' + pocketGroup('ps', '') + '</div><div id="st-pSides" hidden>' + side('pd', T.right) + side('pg', T.left) + '</div></div>' +
      '<div class="sub"><h3>' + T.low + '</h3>' + pocketGroup('pb', '') + '</div>' +
      '<div class="sub"><h3>' + T.pmc + '</h3>' + chips('pm', [['0', T.t0], ['p', T.tp]]) + '<div class="chips" style="margin-top:6px">' + chk('pmr', T.flap) + '</div></div></fieldset>' +
      '<p class="cq-links" id="st-links"></p></div>';
    root = sec; sec.insertAdjacentHTML('beforeend', h);
    buildNui(sec.querySelector('.cq-form'));
    sec.addEventListener('change', onChange);
    $('st-vf').onclick = function () { setView('face'); };
    $('st-vd').onclick = function () { setView('dos'); };
    var ob = $('opt_epaule'); if (ob) ob.addEventListener('change', function () { if (I('emp').checked !== ob.checked) { I('emp').checked = ob.checked; render(); } });
    applyDom(); render();
  }

  /* ---------- écran Style en pastilles (note 27) ----------
     Une question par ligne, choix en pastilles ; les sections se referment (une seule ouverte à la fois).
     L'écran s'appuie sur les champs d'origine (masqués, voir le CSS) : un clic sur une pastille clique le vrai bouton radio ou la vraie case,
     donc le croquis, le patron, les alias et le partage suivent sans autre changement. */
  var NR = [], NS = [], nuiOn = false;
  var lc = function (x) { return String(x).charAt(0).toLowerCase() + String(x).slice(1); };
  function clickIn(id) { var i = I(id); if (i && !i.checked) i.click(); }
  function setCb(id, v) { var i = I(id); if (i && i.checked !== v) i.click(); }
  function pill(txt, k, cls) { var b = document.createElement('button'); b.type = 'button'; b.className = 'p' + (cls ? ' ' + cls : ''); b.dataset.k = k; b.textContent = txt; b.setAttribute('aria-pressed', 'false'); return b; }
  /* opts : [[clé, libellé, masquée()?]] ; cls : 'h' (côte à côte) ou 'v' (l'une sous l'autre) ; sub : sous-pastilles juste sous l'option sub.after */
  function nq(parent, label, opts, cls, pick, cur, showIf, sub, solo) {
    var r = document.createElement('div'); r.className = 'q' + (solo ? ' solo' : '');
    r.innerHTML = '<div class="ql">' + (solo ? '' : label) + '</div>';
    var o = document.createElement('div'); o.className = 'opts ' + cls; o.setAttribute('role', 'group'); o.setAttribute('aria-label', label);
    opts.forEach(function (op) {
      var b = pill(op[1], op[0]); b.onclick = function () { pick(op[0]); nuiRefresh(); if (solo) nuiAdvance(r); }; o.appendChild(b);
      if (sub && [].concat(sub.after).indexOf(op[0]) >= 0) {
        var sp = document.createElement('div'); sp.className = 'sub2';
        sub.opts.forEach(function (so) { var sb = pill(so[1], so[0]); sb.onclick = function () { sub.pick(so[0]); nuiRefresh(); }; sp.appendChild(sb); });
        o.appendChild(sp);
        NR.push(function () { sp.style.display = sub.show(op[0]) ? '' : 'none'; [].forEach.call(sp.querySelectorAll('button'), function (x) { var on = x.dataset.k === sub.cur(); x.classList.toggle('on', on); x.setAttribute('aria-pressed', String(on)); }); });
      }
    });
    r.appendChild(o); parent.appendChild(r);
    NR.push(function () {
      r.style.display = (!showIf || showIf()) ? '' : 'none'; var c = cur();
      [].forEach.call(o.querySelectorAll(':scope>button'), function (x, i) { var on = x.dataset.k === c, hid = opts[i][2] && opts[i][2](); x.style.display = hid ? 'none' : ''; x.classList.toggle('on', on); x.setAttribute('aria-pressed', String(on)); });
    });
    return r;
  }
  function nsec(title, solo, sumFn, showIf) {
    var d = document.createElement('details'); d.className = 'wz-blk wz-adv wz-acc cq-sec';
    d.innerHTML = '<summary></summary>'; var body = document.createElement('div'); body.className = 'cq-body'; d.appendChild(body);
    var rec = { d: d, body: body, title: title, solo: solo, sum: sumFn, show: showIf };
    NS.push(rec);
    d.addEventListener('toggle', function () { if (d.open) NS.forEach(function (x) { if (x !== rec && x.d.open) x.d.open = false; }); nuiSum(rec); });   /* une seule section ouverte à la fois */
    return rec;
  }
  /* section à une seule question : elle se referme dès qu'on a cliqué et la suivante (visible) s'ouvre */
  function nuiAdvance(qEl) {
    var i = -1; NS.forEach(function (x, k) { if (x.body.contains(qEl)) i = k; }); if (i < 0) return;
    var nx = null; for (var k = i + 1; k < NS.length; k++) { if (!NS[k].show || NS[k].show()) { nx = NS[k]; break; } }
    NS[i].d.open = false; if (nx) { nx.d.open = true; try { nx.d.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { } }
  }
  function buildNui(form) {
    var N = T.nu, ON = [['o', N.yes], ['n', N.no]];
    var SOUF = [['p', N.ps0], ['l', N.pl], ['c', N.pc], ['d', N.pd]], PLI = [['i', N.fi], ['e', N.fe]];
    var ui = document.createElement('div'); ui.id = 'nui'; form.insertBefore(ui, form.firstChild);
    function add(rec) { ui.appendChild(rec.d); return rec.body; }
    var hint = function (body, id, txt) { var p = document.createElement('p'); p.className = 'hint'; p.id = id; p.textContent = txt || ''; body.appendChild(p); return p; };
    var one = function (title, opts, pick, cur, extra) { var rec = nsec(title, true, function () { return title + ' : ' + lc((opts.filter(function (x) { return x[0] === cur(); })[0] || ['', ''])[1]); }, extra && extra.show);
      var b = add(rec); nq(b, title, opts, extra && extra.cls || 'h', pick, cur, null, null, true); if (extra && extra.hint) extra.hint(b); return rec; };
    /* menu « Version » : version, saison, manches (et longueur pour la robe) dans un seul menu, sans résumé (note 61) */
    var vr = nsec(T.ver, false, function () { return T.ver; });
    var vb = add(vr);
    var q1 = nq(vb, T.ver, [['s', T.s], ['d', T.d]], 'h', function (k) { clickIn('ver-' + k); }, function () { return PV; }); q1.querySelector('.ql').textContent = '';
    nq(vb, T.sea, [['0', T.se], ['1', T.sd]], 'h', function (k) { clickIn('sea-' + k); }, function () { return seaVal(); });
    hint(vb, 'nu-seahint').innerHTML = T.seah;
    /* note 62 : saharienne femme, coupe cintrée (pince de taille du devant = 0) ou droite (= 1) ; le réglage fin reste dans « Le modèle » */
    if (FEM && window.COUPE_UI) {   /* robe et veste : trois niveaux ; les aisances en cm sont dans « Le modèle » */
      nq(vb, N.cutT, [['c', N.cin], ['m', N.con], ['a', N.amp]], 'h', function (k) { window.COUPE_UI.set(k); }, function () { return window.COUPE_UI.level(); });
      hint(vb, 'nu-cuthint', N.cuthR);
      document.addEventListener('coupe-change', function () { render(); });
    } else if (FEM && $('v_P_ReductionPinceTaille')) {
      var pf = $('v_P_ReductionPinceTaille'), CMAX = ROBE ? 0.6 : 1;   /* robe : l'échelle va de 0 (cintrée) à 0,6 (droite), défaut 0,2 ; saharienne : 0 à 1, défaut 0,6 */
      nq(vb, N.cutT, [['c', N.cin], ['d', N.dro]], 'h', function (k) { pf.value = k === 'c' ? '0' : String(CMAX); pf.dispatchEvent(new Event('input', { bubbles: true })); pf.dispatchEvent(new Event('change', { bubbles: true })); },
        function () { var v = parseFloat(String(pf.value).replace(',', '.')); return v === 0 ? 'c' : (v === CMAX ? 'd' : ''); });
      hint(vb, 'nu-cuthint', N.cuth);
      pf.addEventListener('input', function () { render(); });
    }
    nq(vb, N.sleevesT, [['c', N.cm, function () { return PV === 'd' && NOSHORT; }], ['l', N.cl]], 'h', function (k) { clickIn('man-' + k); }, function () { return val('man'); });
    hint(vb, 'nu-manhint');
    if (ROBE) nq(vb, T.len, [['mini', T.mini], ['midi', T.midi]], 'h', function (k) { clickIn('len-' + k); }, function () { return val('len'); });
    /* poches */
    var pkRec = nsec(T.pk, false, function () {
      var o = readDom(); if (o.ps === '0' && o.pd === '0' && o.pg === '0' && o.pb === '0' && !o.pmc) return T.pk + ' : ' + lc(N.none);
      var nm = function (t, r, sn) { return t === '0' ? lc(N.none) : lc(NAMES[t]) + (t === 'c' || t === 'd' ? ', ' + (sn === 'e' ? T.ge : T.gi) : '') + (r ? ', ' + N.wf : ''); };
      return T.pk + ' : ' + N.ch + ' ' + nm(o.ps, o.psr, o.pss) + ' ; ' + N.lo + ' ' + nm(o.pb, o.pbr, o.pbs) + ' ; ' + N.sl + ' ' + (o.pmc ? (o.pmr ? N.wf : N.nf) : lc(N.none));
    });
    var b = add(pkRec);
    var g = b;
    var h5 = function (t) { g = document.createElement('div'); g.className = 'grp'; var h = document.createElement('h5'); h.textContent = t; g.appendChild(h); b.appendChild(g); };   /* un cadre par groupe (note 29) */
    var lastPs = ROBE ? 'p' : 'c', lastPb = ROBE ? 'p' : 'l';
    NR.push(function () { if (val('ps') && val('ps') !== '0') lastPs = val('ps'); });   /* « Oui » après « Non » retrouve le dernier type choisi */
    nq(g, T.flaps, [['c', T.fcc], ['a', T.fa], ['d', T.fdr]], 'v', function (k) { clickIn('rab-' + k); }, function () { return val('rab'); }, function () { var o = readDom(), f = function (k) { return o[k] !== '0' && o[k] !== 'k' && o[k + 'r']; }; return f('pb') || (o.same ? f('ps') : (f('pd') || f('pg'))) || o.pmr; });   /* le rabat n'apparaît qu'avec une poche à rabat */   /* note 60 : Forme des rabats = premier réglage du menu Poches */
    h5(N.chest);
    nq(g, N.pocket, ON, 'h', function (k) { clickIn('ps-' + (k === 'n' ? '0' : lastPs)); }, function () { return val('ps') === '0' ? 'n' : 'o'; });
    nq(g, N.flap, ON, 'h', function (k) { setCb('ps-rab', k === 'o'); }, function () { return I('ps-rab').checked ? 'o' : 'n'; }, function () { return val('ps') !== '0'; });
    nq(g, N.gusset, SOUF, 'v', function (k) { lastPs = k; clickIn('ps-' + k); }, function () { return val('ps'); }, function () { return val('ps') !== '0'; },
      { after: ['c', 'd'], opts: PLI, pick: function (k) { clickIn('ps-souf-' + k); }, cur: function () { return val('ps-souf'); }, show: function (k) { return val('ps') === k; } });
    h5(N.low);
    NR.push(function () { if (val('pb') && val('pb') !== '0') lastPb = val('pb'); });
    nq(g, N.pocket, ON, 'h', function (k) { clickIn('pb-' + (k === 'n' ? '0' : lastPb)); }, function () { return val('pb') === '0' ? 'n' : 'o'; });
    nq(g, N.flap, ON, 'h', function (k) { setCb('pb-rab', k === 'o'); }, function () { return I('pb-rab').checked ? 'o' : 'n'; }, function () { return val('pb') !== '0'; });
    nq(g, N.gusset, SOUF, 'v', function (k) { lastPb = k; clickIn('pb-' + k); }, function () { return val('pb'); }, function () { return val('pb') !== '0'; },
      { after: ['c', 'd'], opts: PLI, pick: function (k) { clickIn('pb-souf-' + k); }, cur: function () { return val('pb-souf'); }, show: function (k) { return val('pb') === k; } });
    h5(N.sleeve);
    nq(g, N.pocket, ON, 'h', function (k) { clickIn('pm-' + (k === 'o' ? 'p' : '0')); }, function () { return val('pm') === '0' ? 'n' : 'o'; });
    nq(g, N.flap, ON, 'h', function (k) { setCb('pmr', k === 'o'); }, function () { return I('pmr').checked ? 'o' : 'n'; }, function () { return val('pm') !== '0'; });
    /* petites pièces */
    var sm = nsec(T.small, false, function () {
      var o = readDom(), l = [o.epa ? T.epa : '', o.pat ? T.pat : '', (o.emp && PV === 'd') ? T.emp : '', o.cart !== '0' ? T.cart + ' ' + (o.cart === 'g' ? T.cdg : T.cdd) : ''].filter(Boolean);
      return T.small + ' : ' + (l.length ? l.map(lc).join(', ') : lc(N.none));
    });
    var b = add(sm);
    nq(b, T.epa, ON, 'h', function (k) { setCb('epa', k === 'o'); }, function () { return I('epa').checked ? 'o' : 'n'; });
    nq(b, T.pat, ON, 'h', function (k) { setCb('pat', k === 'o'); }, function () { return I('pat').checked ? 'o' : 'n'; });
    nq(b, T.emp, ON, 'h', function (k) { setCb('emp', k === 'o'); }, function () { return I('emp').checked ? 'o' : 'n'; }, function () { return PV === 'd'; });
    nq(b, T.cart, [['0', N.none], ['d', N.rside], ['g', N.lside]], 'v',
      function (k) { if (k === '0') setCb('cartc', false); else { setCb('cartc', true); clickIn('cart-' + k); } },
      function () { return I('cartc').checked ? (val('cart') || 'g') : '0'; });
    var lkp = document.createElement('p'); lkp.className = 'hint'; lkp.id = 'nu-links'; b.appendChild(lkp);   /* note 60 : en bas du menu Petites pièces */
    var stl = $('st-links'); if (stl) stl.style.display = 'none';
    one(T.slits, [['0', N.none], ['d', N.slB], ['c', N.slS]], function (k) { clickIn('fen-' + k); }, function () { return val('fen'); }, { cls: 'v', hint: function (b) { if (ROBE) hint(b, 'nu-fenhint'); } });
    if (FEM) one(T.belt, [['0', T.b0], ['1', T.b1]], function (k) { clickIn('belt-' + k); }, function () { return val('belt'); });
    NS[0].d.open = true;   /* à l'arrivée : la première section est ouverte, les autres fermées avec leur résumé */
    nuiOn = true; nuiRefresh();
  }
  function nuiRefresh() {
    if (!nuiOn) return;
    NR.forEach(function (f) { f(); });
    var nl = $('nu-links'); if (nl) nl.textContent = lastSmall.length ? T.links : '';
    if (ROBE) { var lv = document.querySelector('p.lvl'), lw = lv && lv.querySelector('.lvw'); if (lv && lw) { var dbl = PV === 'd'; lv.firstChild.nodeValue = (dbl ? '●●●● ' : '●●●○ '); lw.textContent = EN ? (dbl ? 'Advanced' : 'Intermediate') : (dbl ? 'Confirmé' : 'Intermédiaire'); } }   /* note 67 : le niveau suit la version */
    var mh = $('nu-manhint'); if (mh) { mh.textContent = T.mcn; mh.hidden = !NOSHORT || PV !== 'd'; if (ROBE) mh.textContent = EN ? 'Short sleeves are available on the plain dress only.' : 'Les manches courtes sont proposées pour la robe simple.'; }
    var fh = $('nu-fenhint'); if (fh) { fh.textContent = T.hfen || ''; fh.hidden = val('len') !== 'midi'; }
    NS.forEach(function (x) { nuiSum(x); x.d.style.display = (!x.show || x.show()) ? '' : 'none'; });
  }
  /* bandeau : ouvert = le titre seul ; fermé = le titre et le choix en cours */
  function nuiSum(x) { x.d.querySelector('summary').textContent = x.d.open ? x.title : x.sum(); }
  function setView(v) { view = v; $('st-vf').setAttribute('aria-pressed', String(v === 'face')); $('st-vd').setAttribute('aria-pressed', String(v === 'dos')); render(); }

  function applyDom() {
    function rad(n, v) { var e = I(n + '-' + v); if (e) e.checked = true; }
    rad('ver', PV); if (ROBE) rad('len', st.len); if (FEM) rad('belt', st.belt); rad('sea', seaVal()); rad('man', st.man); rad('fen', st.fen); rad('cart', st.cart === 'd' ? 'd' : 'g'); I('cartc').checked = st.cart !== '0'; rad('pm', st.pmc ? 'p' : '0'); I('pmr').checked = !!st.pmr; rad('rab', st.rab);
    ['ps', 'pd', 'pg', 'pb'].forEach(function (k) { rad(k, st[k] === 'k' ? '0' : st[k]); rad(k + '-souf', st[k + 's']); I(k + '-rab').checked = !!st[k + 'r']; });
    ['emp', 'epa', 'pat', 'same'].forEach(function (k) { I(k).checked = !!st[k]; });
  }
  function readDom() {
    var o = { sea: st.sea || '', len: val('len') || 'mini', belt: val('belt') || '0', man: val('man') || 'l', fen: val('fen') || '0', cart: I('cartc').checked ? (val('cart') || 'g') : '0', rab: val('rab') || 'c', same: I('same').checked };
    ['emp', 'epa', 'pat'].forEach(function (k) { o[k] = I(k).checked; });
    o.pmc = val('pm') === 'p'; o.pmr = o.pmc && I('pmr').checked;
    ['ps', 'pd', 'pg', 'pb'].forEach(function (k) { o[k] = val(k) || '0'; o[k + 'r'] = I(k + '-rab').checked; o[k + 's'] = val(k + '-souf') || 'i'; });
    if (o.cart === 'g') o.pg = 'k'; else if (o.cart === 'd') o.pd = 'k';
    if (o.cart !== '0') o.same = false;
    return o;
  }
  var lastCart = st.cart;
  function onChange(e) {
    var t = e.target;
    /* bascule automatique : fente de dos -> Dos ; poches, rabats, cartouchière -> Face */
    if (t.name === 'st-sea') st.sea = t.value;
    var key = (t.name || t.id || '').replace(/^st-/, '');
    if (key === 'fen' && t.value === 'd') { if (view !== 'dos') setView('dos'); }
    else if (/^(ps|pd|pg|pb|cart|cartc|rab|same|belt|pm|pmr)/.test(key) && view !== 'face') setView('face');
    if (t.name === 'st-ver' && FEM) { PV = t.value; try { if (window.ALIAS) window.ALIAS.set(VKEY, PV); else localStorage.setItem(VKEY, PV); } catch (e) { } I('emp').checked = false; render(); return; }
    if (t.name === 'st-ver') { if (t.value !== PV) { persist(readDom()); location.href = t.value === 'd' ? 'saharienne-doublee.html' : 'saharienne.html'; } return; }
    if (t.name === 'st-cart' || t.id === 'st-cartc') {
      var c = I('cartc').checked ? (val('cart') || 'g') : '0', base = val('ps') || 'c', set = function (k, v) { I(k + '-' + v).checked = true; };
      if (c !== '0' && I('same').checked) { set('pd', base); set('pg', base); I('pd-rab').checked = I('ps-rab').checked; I('pg-rab').checked = I('ps-rab').checked; I('same').checked = false; }
      if (lastCart === 'g' && c !== 'g') set('pg', '0');   /* le côté libéré redevient « Aucune » */
      if (lastCart === 'd' && c !== 'd') set('pd', '0');
      lastCart = c;
    }
    render();
  }
  function persist(o) {
    var s = {}, prev = lsGet() || {}; Object.keys(DEF).forEach(function (k) { s[k] = o[k]; });
    /* les choix propres à l'autre version sont conservés quand on passe de l'une à l'autre */
    if (FEM) { } else if (PV === 's') s.emp = prev.emp !== undefined ? prev.emp : true; else s.man = prev.man !== undefined ? prev.man : 'l';
    lsSet(s);
  }
  var NAMES = { p: T.tp, c: T.tc, l: T.tl, d: T.td };
  /* la phrase sous le dessin reprend exactement les libellés du récapitulatif (pkR), en minuscules : une seule source */
  function pk(t, r, sn) { return pkR(t, r, sn).toLowerCase(); }
  var cap = function (x) { return x.charAt(0).toUpperCase() + x.slice(1); };
  /* libellés du récapitulatif : une majuscule en début de ligne, ordre naturel (« Central, externe, avec rabat ») */
  var curRab = 'c';
  function pkR(t, r, sn) {
    if (t === '0') return cap(T.none); if (t === 'k') return cap(T.holder);
    var n = cap(NAMES[t]);
    if (t === 'c' || t === 'd') n += T.facing + (sn === 'e' ? T.ge : T.gi);
    return n + ', ' + (r ? (T.rfl[curRab] || T.rflap) : T.nrflap);
  }
  var shortRead = null;
  /* cartouchière choisie : la seule poche de poitrine restante, du côté opposé, reprend les choix de la ligne « Poches de poitrine » */
  function mirrorFree() {
    if (!I('cartc').checked) { I('same').checked = true; return; }
    var free = (val('cart') || 'g') === 'd' ? 'pg' : 'pd', t = val('ps') || '0', sf = val('ps-souf') || 'i';
    I(free + '-' + t).checked = true; I(free + '-souf-' + sf).checked = true; I(free + '-rab').checked = I('ps-rab').checked;
  }
  document.addEventListener('pinces-supp', function () { if (root) render(); });   /* pince supprimée ou rétablie par un changement de mesure : le croquis est redessiné (note 32) */
  function render() {
    mirrorFree();
    var o = readDom(); curRab = o.rab;
    /* cohérence cartouchière / poches de poitrine */
    var cs = o.cart !== '0';
    I('cartc').checked = cs; $('st-cartsub').hidden = !cs; if (cs) I('cart-' + o.cart).checked = true;
    var sameI = I('same'); if (cs) sameI.checked = false; sameI.disabled = cs; $('st-samel').style.opacity = cs ? '.5' : '';
    ['pd', 'pg'].forEach(function (k) { var isK = o[k] === 'k'; $('st-g-' + k).hidden = isK; $('st-cl-' + k).hidden = !isK; });
    ['ps', 'pd', 'pg', 'pb'].forEach(function (k) { var t = val(k), isK = o[k] === 'k'; I(k + '-rab').disabled = (t === '0' || isK); var sb = I(k + '-soufbox'); sb.hidden = !(t === 'c' || t === 'd'); if (!sb.hidden) { var lab = I(k + '-' + t).closest('label'); if (lab.nextSibling !== sb) lab.after(sb); } });
    I('pmr').disabled = !o.pmc;
    var eff = function (k) { var t = val(k); return I(k + '-rab').checked && t !== '0' && o[k] !== 'k'; };
    var anyFlap = eff('pb') || (o.same ? eff('ps') : (eff('pd') || eff('pg'))) || o.pmr;   /* le choix de forme reste toujours visible */
    $('st-pSame').hidden = !I('same').checked; $('st-pSides').hidden = I('same').checked;
    /* version : simple / doublée */
    $('st-verhint').textContent = PV === 's' ? T.hs : T.hd;
    I('man-c').closest('label').hidden = PV === 'd' && !FEM; $('st-manhint').hidden = FEM || PV !== 'd';
    if (NOSHORT && PV === 'd' && o.man === 'c') { I('man-l').checked = true; o.man = 'l'; }
    I('emp').closest('label').hidden = PV === 's'; $('st-emphint').hidden = true;
    if (PV === 's' && o.emp) { I('emp').checked = false; o.emp = false; }
    var o2 = readDom(); o2.cart = o.cart; o = o2;
    o.ver = PV;
    /* lien avec le calcul du patron */
    var changed = window.SAH_STYLE.man !== o.man || window.SAH_STYLE.fen !== o.fen;
    var sv = seaVal(); I('sea-' + sv).checked = true;
    var seaChanged = window.SAH_STYLE.sea !== +sv; window.SAH_STYLE.sea = +sv; window.SAH_STYLE.seaTxt = sv === '0' ? T.se : T.sd;
    window.SAH_STYLE.man = o.man; window.SAH_STYLE.fen = o.fen; window.SAH_STYLE.ver = PV; if (FEM) { document.querySelectorAll('.tabs a[data-s], .see a[data-s]').forEach(function (a) { a.setAttribute('href', PV === 'd' ? a.getAttribute('data-d') : a.getAttribute('data-s')); var tt = a.getAttribute(PV === 'd' ? 'data-td' : 'data-ts'); if (tt) a.textContent = tt; }); }
    if (FEM) window.SAH_STYLE.belt = o.belt;
    if (ROBE) { window.SAH_STYLE.len = o.len; $('st-hfen').hidden = o.len !== 'midi'; }
    if (seaChanged && !FEM) { var g0 = document.querySelector('.grp'); if (g0) setTimeout(function () { g0.dispatchEvent(new Event('change', { bubbles: true })); }, 0); }
    var ob = $('opt_epaule'); if (PV === 'd' && ob && ob.checked !== o.emp) { ob.checked = o.emp; ob.dispatchEvent(new Event('change', { bubbles: true })); }
    var g = document.querySelector('.grp[value="manches"]');
    if (g) { var lab = g.parentNode, txt = o.man === 'c' ? window.SAH_LBL_SHORT : window.SAH_LBL_LONG; if (txt && lab.lastChild && lab.lastChild.nodeType === 3) lab.lastChild.textContent = ' ' + txt; if (changed) g.dispatchEvent(new Event('change', { bubbles: true })); }
    persist(o);
    nuiRefresh(o);
    if (FEM) o.genre = 'f';
    if (FEM) { var pf_ = $('v_P_ReductionPinceTaille'), cv_ = pf_ ? parseFloat(String(pf_.value).replace(',', '.')) : NaN, cm_ = ROBE ? 0.6 : 1, cr_ = ROBE ? 0.2 : 0.6; o.cutRef = cr_; o.cutMax = cm_; o.cut = isFinite(cv_) ? Math.max(0, Math.min(cm_, cv_)) : cr_; if (window.COUPE_UI) { o.cutRef = 0.2; o.cutMax = 0.6; o.cut = window.COUPE_UI.pseudo(); } }   /* note 65 : le dessin suit la pince de taille (0 = cintrée, 1 = droite) */
    if (ROBE) window.SahCroquis.drawDress($('st-svg'), o, o.rab, view, Object.assign({}, RLEN[o.len], { belt: +o.belt, legs: 0, vbExt: RLEN.midi.ext, floor: 137, knee: 93 }));
    else window.SahCroquis.draw($('st-svg'), o, o.rab, view);
    $('st-leg').innerHTML = '<small>' + T.leg + '</small>';
    /* résumé */
    var RB = { d: T.fdn, a: T.fan, c: T.fcn };
    var parts = [ROBE ? (EN ? (PV === 's' ? 'Plain ' : 'Lined ') + o.len + ' dress' : 'Robe ' + o.len + (PV === 's' ? ' simple' : ' doublée')) : PV === 's' ? T.simple : T.lined, (sv === '0' ? T.se : T.sd).toLowerCase(), o.man === 'l' ? T.long : T.short, o.fen === '0' ? T.noslit : (o.fen === 'c' ? T.sslit : T.bslit)];
    if (o.emp) parts.push(T.yoke); if (o.epa) parts.push(T.epaul); if (o.pat) parts.push(T.tabs);
    if (FEM && o.belt === '1') parts.push(T.beltTxt);
    if (anyFlap) parts.push(T.flapsOf + RB[o.rab]);
    var poit = o.same ? T.chestP + pk(o.ps, o.psr, o.pss) : T.rchest + pk(o.pd, o.pdr, o.pds) + ' ; ' + T.lchest + pk(o.pg, o.pgr, o.pgs);
    var sumTxt = parts.join(', ') + ' ; ' + poit + ' ; ' + T.lowP + pk(o.pb, o.pbr, o.pbs) + (o.pmc ? ' ; ' + T.spockP + pk('p', o.pmr, '') : '') + '.';
    $('st-cap').textContent = T.sum + ' ' + sumTxt.charAt(0).toLowerCase() + sumTxt.slice(1); $('st-svg').setAttribute('aria-label', T.alt + '. ' + T.sum + ' ' + sumTxt);
    last = { anyFlap: anyFlap, o: o, parts: parts, poit: poit, sum: sumTxt };
    /* petites pièces : boutons du récapitulatif (adresses complétées à l'affichage avec les dimensions du modèle) */
    var SM = [];
    function add(href, label, kind, grp, desc) { SM.push({ href: href, label: label, kind: kind || '', grp: grp, desc: desc || '' }); }
    var seen = {};
    function pq(t, r, sn) { var q = []; if (r) { var m = { d: 'rect', a: 'round', c: 'cut' }[o.rab]; if (m) q.push('rabat=' + m); } if ((t === 'c' || t === 'd') && sn) q.push('pli=' + (sn === 'e' ? 'e' : 'i')); return PAGES[t] + (q.length ? '?' + q.join('&') : ''); }
    /* groupe « Poches » : une seule case par poche, rabat compris ; descriptions = libellés du récapitulatif (pk) */
    function addP(t, r, sn, pre, kind) { if (!PAGES[t]) return; var h = pq(t, r, sn); if (seen[h + kind]) return; seen[h + kind] = 1; add(h, pre, kind, 'p', pk(t, r, sn)); }
    if (o.same) addP(o.ps, o.psr, o.pss, T.lCh, 'chest');
    else if (o.pd === o.pg && o.pdr === o.pgr && o.pds === o.pgs) addP(o.pd, o.pdr, o.pds, T.lCh, 'chest');
    else { addP(o.pd, o.pdr, o.pds, T.lChR, 'chest'); addP(o.pg, o.pgr, o.pgs, T.lChL, 'chest'); }
    addP(o.pb, o.pbr, o.pbs, T.lLow, 'low');
    if (o.pmc) add(pq('p', o.pmr, ''), T.lPmc, 'pmc', 'p', pk('p', o.pmr, ''));
    /* groupe « Autres petites pièces » */
    if (o.epa) add('epaulettes.html', T.lEpa, 'epa', 'o'); if (o.pat) add('pattes-manches.html', T.lPat, 'pat', 'o');
    if (o.cart !== '0') SM.push({ href: '', label: T.lCart, kind: 'cart', grp: 'o', desc: o.cart === 'g' ? T.cdg : T.cdd });
    lastLinks = []; lastSmall = SM;
    $('st-links').innerHTML = SM.length ? T.links : '';
    if (FEM) window.dispatchEvent(new Event('sah-style'));
  }
  var last = null, lastLinks = [], lastSmall = [];
  /* cartouchière : modèle affiché, PDF A4 1:1 direct (même étalonnage d'impression que le patron de la veste) */
  var CART_CF = {"fr":{"title":"Cartouchière","names":{"Principale":"Principale","Poche":"Poche","Ruban":"Ruban","Thermocollant pièce principale":"Thermocollant"},"ann":{"Principale":"Tissu principal ou fantaisie - 8 boutonnières (traits rouges) pour le passage du ruban","Poche":"Tissu principal ou fantaisie","Ruban":"Tissu principal ou fantaisie - à passer dans les boutonnières de la Principale","Thermocollant pièce principale":"Thermocollant (à repasser sur l’envers de la Principale)"},"info":"Dimensions fixes\u00a0: 12 x 12 cm, rempli 1,5 cm, sans marge (rempli)","pdf":"Cartouchière avec poche - patron A4 1:1","file":"cartouchiere-avec-poche.pdf"},"en":{"title":"Pen and glasses holder","names":{"Principale":"Main piece","Poche":"Pocket","Ruban":"Ribbon","Thermocollant pièce principale":"Fusible interfacing"},"ann":{"Principale":"Main or fancy fabric - 8 buttonholes (red lines) for the ribbon to pass through","Poche":"Main or fancy fabric","Ruban":"Main or fancy fabric - thread through the buttonholes of the Main piece","Thermocollant pièce principale":"Fusible interfacing (iron onto the wrong side of the Main piece)"},"info":"Fixed dimensions: 12 x 12 cm, fold-under allowance 1.5 cm, no seam allowance","pdf":"Pen and glasses holder with pocket - A4 pattern 1:1","file":"pen-and-glasses-holder-with-pocket.pdf"}};
  /* cartouchière : pièces calculées (même calcul que son PDF), sans mise en page */
  function cartExport(cb) {
    var cf = CART_CF[EN ? 'en' : 'fr'];
    function go() {
      try {
        var D = window.CART_DATA, E = window.PatternEngine, res = E.computeBlock(D, 0), all = E.computePieces(res, {});
        var pcs = ['Principale', 'Poche', 'Ruban', 'Thermocollant pièce principale'].map(function (n) { return all.find(function (p) { return p.name === n; }); }).filter(Boolean);
        var named = pcs.map(function (p) { return Object.assign({}, p, { name: cf.title + ' - ' + (cf.names[p.name] || p.name), note: cf.info, ann: cf.ann[p.name] || '', rlabel: cf.names[p.name] || p.name, rfab: (cf.ann[p.name] || '').split(' - ')[0].replace(/\s*\(.*$/, ''), fold: false }); });
        cb(null, { named: named, dim: cf.info.replace(/^[^:]*: /, '').replace(/,.*$/, ''), info: cf.info });
      } catch (e) { cb(e); }
    }
    if (window.CART_DATA) { go(); return; }
    var sc2 = document.createElement('script'); sc2.src = (EN ? '../' : '') + 'cart_data.js?v=202611172200'; sc2.onload = go;
    sc2.onerror = function () { cb(new Error('cart_data.js')); };
    document.head.appendChild(sc2);
  }
  function cartPdf() {
    var cf = CART_CF[EN ? 'en' : 'fr'], msg = $('msg');
    function go() {
      try {
        var D = window.CART_DATA, E = window.PatternEngine, res = E.computeBlock(D, 0), all = E.computePieces(res, {});
        var pcs = ['Principale', 'Poche', 'Ruban', 'Thermocollant pièce principale'].map(function (n) { return all.find(function (p) { return p.name === n; }); }).filter(Boolean);
        var named = pcs.map(function (p) { return Object.assign({}, p, { name: cf.title + ' - ' + (cf.names[p.name] || p.name), note: cf.info, ann: cf.ann[p.name] || '', rlabel: cf.names[p.name] || p.name, rfab: (cf.ann[p.name] || '').split(' - ')[0].replace(/\s*\(.*$/, ''), fold: false }); });
        var m = parseFloat(window.SAH_MEAS); if (Math.abs(m - 50) < 0.2) m = 50;
        var sc = (m >= 40 && m <= 60) ? 50 / m : 1, d = new Date();
        var dt = String(d.getDate()).padStart(2, '0') + '/' + String(d.getMonth() + 1).padStart(2, '0') + '/' + d.getFullYear();
        var o = window.PatternPDF.build(named, { title: cf.pdf, lines: [cf.info], scale: sc, date: dt, single: false, recap: { title: cf.title, params: [['', cf.info]], mode: 'auto' } });
        var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([o.bytes], { type: 'application/pdf' })); a.download = cf.file; a.click();
      } catch (e) { if (msg) msg.textContent = e.message; }
    }
    if (window.CART_DATA) { go(); return; }
    var sc2 = document.createElement('script'); sc2.src = (EN ? '../' : '') + 'cart_data.js?v=202611172200'; sc2.onload = go;
    sc2.onerror = function () { if (msg) msg.textContent = 'cart_data.js'; };
    document.head.appendChild(sc2);
  }
  /* dimensions des poches du modèle : lignes de repérage horizontales du Devant, hauteur par la proportion 14/13 */
  /* poche de manche (note 40) : même taille que l'ancienne poche de poitrine, soit la poche de poitrine actuelle ÷ 1,18 ;
     position : bas à 4 cm au-dessus du coude, centrée sur l'axe de l'épaule (repère tracé par les données du patron) */
  function sleevePocket() {
    function r1(v) { return Math.round(v * 10) / 10; }
    if (FEM) return window.SAH_POCKETS && window.SAH_POCKETS.sleeve ? window.SAH_POCKETS.sleeve : null;
    var d = pocketDims(); if (!d || !d.chest) return null;
    var w = d.chest.w / 1.18; return { w: r1(w), h: r1(w * 14 / 13) };
  }
  /* patte de manche longue (note 40) : longueur = 8 + (tour de poignet + aisance de poignet − 26) × 2/3, minimum 8 cm */
  function pattLen() {
    function g(n) { var e = document.getElementById('v_' + n), v = e ? parseFloat(e.value) : NaN; if (isNaN(v)) { var D = window.SAH_DATA || window.SAHF_DATA || window.ROBESAH_DATA; if (D) D.variables.forEach(function (x) { if (x.name === '#' + n) v = parseFloat(x.formula); }); } return v; }
    var t = g('M_TourPoignet'), a = g('A_Poignet'); if (!(t > 0) || !isFinite(a)) return 10;
    return Math.round(Math.max(8, 8 + (t + a - 26) * 2 / 3) * 10) / 10;
  }
  /* note 60 (collègue) : longueur de l'épaulette = ligne d'épaule du devant sur le patron calculé (HPS–A5 homme ; Fhps–Fshoulder femme/robe,
     avec ou sans pièce d'épaule) moins 5 cm (partie du col qui retombe sur l'épaule). Arrondi à 2 décimales. */
  function epaQ() {
    var sh = window.SAH_SHOULDER; if (!(sh > 0)) return '';
    var L = sh - 5; if (!(L > 0)) return '';
    return '?LongEp=' + (Math.round(L * 100) / 100);
  }
  function pocketDims() {
    if (FEM) return window.SAH_POCKETS ? { chest: window.SAH_POCKETS.chest, low: window.SAH_POCKETS.low } : null;
    var P = window.SAH_PCS, dv = null; if (!P) return null;
    P.forEach(function (p) { if (p.name === 'Devant' && !dv) dv = p; });
    if (!dv || !dv.internal) return null;
    var hs = [];
    dv.internal.forEach(function (l) { if (l.length === 2 && Math.abs(l[0].y - l[1].y) < 0.01) { var w = Math.abs(l[1].x - l[0].x); if (w > 5 && l[0].y < 70) hs.push({ y: l[0].y, w: w }); } });
    if (hs.length < 2) return null;
    hs.sort(function (a, b) { return a.y - b.y; });
    function r1(v) { return Math.round(v * 10) / 10; }
    var c = hs[0], b = hs[hs.length - 1];
    return { chest: { w: r1(c.w), h: r1(c.w * 14 / 13) }, low: { w: r1(b.w), h: r1(b.w * 14 / 13) } };
  }

  window.SAH_MODE = window.SAH_MODE || 'sup'; window.SAH_PG = T.pgw;
  function mode(parent, before) {
    var d = document.createElement('fieldset'); d.className = 'wz-mode';
    d.innerHTML = '<legend>' + T.modeH + '</legend>' +
      '<label class="wz-mopt"><input type="radio" name="st-mode" value="sup" checked> <span><b>' + T.modeSup + '</b> <small id="st-mode-sup-n"></small><br><small>' + T.modeSupD + '</small></span></label>' +
      '<label class="wz-mopt"><input type="radio" name="st-mode" value="sep"> <span><b>' + T.modeSep + '</b> <small id="st-mode-sep-n"></small><br><small>' + T.modeSepD + '</small></span></label>';
    d.addEventListener('change', function (e) { if (e.target && e.target.name === 'st-mode') { window.SAH_MODE = e.target.value; window.dispatchEvent(new Event('sah-mode')); } });
    parent.insertBefore(d, before || null);
  }
  function preview(o) {
    var old = document.getElementById('sah-pv'); if (old) old.remove();
    var ov = document.createElement('div'); ov.id = 'sah-pv'; ov.className = 'pv-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-labelledby', 'sah-pv-t');
    var cur = window.SAH_MODE === 'sep' ? 'sep' : 'sup';
    ov.innerHTML = '<div class="pv-dlg"><div class="pv-hd"><strong id="sah-pv-t">' + T.pvTitle + '</strong></div><div class="pv-bd"><fieldset class="pv-fs">' +
      '<label class="pv-opt"><input type="radio" name="pv-m" value="sup"><span>' + T.pvSup + ' <b id="pv-n-sup" class="pv-pg"></b><small>' + T.pvSupD + '</small></span></label>' +
      '<label class="pv-opt"><input type="radio" name="pv-m" value="sep"><span>' + T.pvSep + ' <b id="pv-n-sep" class="pv-pg"></b><small>' + T.pvSepD + '</small></span></label></fieldset>' +
      '<div class="pv-pv"><div class="pv-img" id="pv-img">' + T.pvWait + '</div><div class="pv-cap" id="pv-cap"></div></div></div>' +
      '<div class="pv-ft"><button type="button" class="pv-b2" id="pv-x">' + T.pvCancel + '</button><button type="button" class="pv-b1" id="pv-go">' + T.pvGo + '</button></div></div>';
    document.body.appendChild(ov);
    function close() { ov.remove(); document.removeEventListener('keydown', key); }
    function key(e) { if (e.key === 'Escape') close(); }
    document.addEventListener('keydown', key);
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    ov.querySelector('#pv-x').onclick = close;
    ov.querySelector('#pv-go').onclick = function () { window.SAH_MODE = cur; close(); o.go(); };
    /* note 61 : plan d'assemblage des pièces trop grandes pour une page (mode « pièces séparées ») ; numéros = pages du PDF (1 page de récapitulatif en tête) */
    function tilesHtml() {
      var tl = []; try { tl = (o.tiles && o.tiles()) || []; } catch (e) { }
      if (!tl.length) return '';
      var h = '<div style="text-align:left;font-size:.85rem"><p style="margin:0 0 8px"><b>' + T.pvTiles + '</b></p><div style="display:flex;flex-wrap:wrap;gap:14px">';
      tl.forEach(function (e) {
        h += '<div><div style="margin-bottom:3px">' + e.name + '</div><div style="display:grid;grid-template-columns:repeat(' + e.cols + ',28px);gap:2px">';
        for (var i = 0; i < e.cols * e.rows; i++) h += '<span style="border:1px solid currentColor;border-radius:2px;text-align:center;line-height:24px;font-size:.75rem;opacity:.9">' + (e.first + i + 2) + '</span>';
        h += '</div></div>';
      });
      return h + '</div></div>';
    }
    var plan = null;
    function show() {
      var im = ov.querySelector('#pv-img');
      var th = cur === 'sep' ? tilesHtml() : '';
      im.innerHTML = cur === 'sup' ? (plan ? plan.svg : T.pvWait) : th;
      im.style.display = (cur === 'sup' || th) ? '' : 'none';
      ov.querySelector('#pv-cap').textContent = cur === 'sup' ? T.pvPlan : T.pvSepCap;
    }
    ov.querySelectorAll('input[name=pv-m]').forEach(function (r) { r.checked = r.value === cur; r.onchange = function () { cur = r.value; show(); }; });
    show(); ov.querySelector('#pv-go').focus();
    setTimeout(function () {
      try { ov.querySelector('#pv-n-sep').textContent = o.sep() + ' ' + T.pgw; } catch (e) {}
      try { plan = o.sup(); ov.querySelector('#pv-n-sup').textContent = plan.pages + ' ' + T.pgw; show(); } catch (e) { ov.querySelector('#pv-img').textContent = ''; }
    }, 30);
  }
  window.SAH_STYLE_UI = {
    mode: mode, preview: preview,
    title: T.title, build: build, fromUrl: fromUrl,
    reset: function () { lsDel(); Object.keys(DEF).forEach(function (k) { st[k] = DEF[k]; }); if (PV === 'd' && !FEM) st.man = 'l'; applyDom(); render(); },
    recap: function () {
      var o = last.o, rows = [];
      var lw = function (x) { return x.charAt(0).toLowerCase() + x.slice(1); };
      if (ROBE) rows.push([T.rlen, o.len === 'midi' ? T.midi : T.mini]);
      rows.push([T.rv, ROBE ? (PV === 's' ? T.s : T.d) : PV === 's' ? T.simple : T.lined]);
      rows.push([T.sea, seaVal() === '0' ? T.se : T.sd]);
      rows.push([T.rm, o.man === 'l' ? T.ml : T.mc]);
      rows.push([T.rf, o.fen === '0' ? T.f0 : (o.fen === 'c' ? T.fc : T.fd)]);
      var sp = [o.emp ? T.emp : '', o.epa ? T.epa : '', o.pat ? T.pat : '', o.cart !== '0' ? T.cart + ' (' + (o.cart === 'g' ? T.cdg : T.cdd) + ')' : ''].filter(Boolean);
      rows.push([T.rs, sp.length ? cap(sp.map(function (x, k) { return k ? lw(x) : x; }).join(', ')) : cap(T.none)]);
      if (FEM) rows.push([T.belt, o.belt === '1' ? T.b1 : T.b0]);
      rows.push([T.flaps, ({ d: T.fdr, a: T.fa, c: T.fcc })[o.rab]]);
      rows.push([T.rch, o.same ? pkR(o.ps, o.psr, o.pss) : T.rRight + pkR(o.pd, o.pdr, o.pds) + ' ; ' + T.rLeft + pkR(o.pg, o.pgr, o.pgs)]);
      rows.push([T.rlo, pkR(o.pb, o.pbr, o.pbs)]);
      rows.push([T.pmc, o.pmc ? pkR('p', o.pmr, '') : cap(T.none)]);
      return rows;
    },
    pdfLine: function () { return EN ? 'This PDF contains the ' + (ROBE ? 'dress' : 'jacket') + '. Small parts: below.' : 'Ce PDF contient ' + (ROBE ? 'la robe' : 'la veste') + '. Petites pièces\u00a0: ci-dessous.'; },
    links: function () { return lastLinks.slice(); },
    cartPdf: function () { cartPdf(); }, cartExport: cartExport,
    share: function () { return { v: lsGet() || {}, d: DEF, ver: PV }; },
    setShare: function (s, ver) {
      s = s || {};
      if (FEM && (ver === 's' || ver === 'd')) { PV = ver; try { if (window.ALIAS) window.ALIAS.set(VKEY, PV); else localStorage.setItem(VKEY, PV); } catch (e) { } }
      Object.keys(DEF).forEach(function (k) { st[k] = s[k] !== undefined ? s[k] : DEF[k]; });
      if (st.rab === 'p') st.rab = 'c';
      normCart(st); unify(st); lastCart = st.cart;
      if (s.emp === undefined) st.emp = PV === 'd' && !ROBE;
      if (PV !== 'd') st.emp = false;
      if (root) { applyDom(); render(); }
    },
    smalls: function () {
      var d = pocketDims();
      var smLoc = function (k) { return ({ chest: T.nLoc.chest, low: T.nLoc.low, pmc: T.nLoc.pmc, epa: T.nLoc.epa, pat: T.nLoc.pat, cart: T.nLoc.cart })[k] || ''; };
      var smQty = function (k) { if (k === 'chest') return lastSmall.filter(function (y) { return y.kind === 'chest'; }).length > 1 ? 1 : (((last && last.o) || st).cart !== '0' ? 1 : 2); return 2; };   /* quantités pour le vêtement entier */
      return { title: T.smTitle, intro: T.smIntro, dl: T.smDl, groups: { p: T.gP, o: T.gO }, items: lastSmall.map(function (x) {
        if (x.kind === 'cart') return { href: '', label: x.label, act: 'cart', grp: x.grp, desc: x.desc, loc: smLoc('cart'), qty: 1 };
        var h = x.kind === 'epa' ? 'epaulettes.html' + epaQ() : x.href, sep = h.indexOf('?') < 0 ? '?' : '&';   /* longueur d'épaule recalculée à chaque appel : les mesures ont pu changer depuis le dernier dessin */
        if (x.kind === 'pat') h += sep + 'LongP=' + pattLen() + '&LarPDem=4.5&LaPFin=4.5';
        else if (x.kind === 'pmc') { var sp = sleevePocket(); if (sp) h += sep + 'H_poche=' + sp.h + '&L_poche=' + sp.w; }
        else if (d && d[x.kind]) h += sep + 'H_poche=' + d[x.kind].h + '&L_poche=' + d[x.kind].w;
        return { href: h, label: x.label, grp: x.grp, desc: x.desc, loc: smLoc(x.kind), qty: smQty(x.kind) };
      }) };
    },
    sepLabel: T.sep
  };
})();
