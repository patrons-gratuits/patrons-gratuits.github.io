/* Menu du bandeau sur téléphone : une seule ligne (logo, langue, bouton Menu) ; les rubriques s'ouvrent dessous.
   Sans JavaScript, le menu reste affiché comme avant (la classe "js" n'est posée que par ce script). */
(function () {
  var d = document, n = d.querySelector('header nav'), b = d.querySelector('.burger');
  if (!n || !b) return;
  d.documentElement.classList.add('js'); b.setAttribute('aria-label', b.textContent);
  b.addEventListener('click', function () {
    var o = !n.classList.contains('open');
    n.classList.toggle('open', o); b.setAttribute('aria-expanded', String(o));
  });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && n.classList.contains('open')) { n.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); b.focus(); } });
})();

/* Pattern Projector : chaque mention devient un lien (nouvel onglet), y compris dans les messages créés par script */
(function () {
  var RE = /Pattern Projector/, URL = 'https://www.patternprojector.com', SKIP = /^(A|SCRIPT|STYLE|TITLE|TEXTAREA|IFRAME|NOSCRIPT|OPTION|BUTTON)$/;
  function walk(root) {
    if (!root || root.nodeType !== 1 || SKIP.test(root.nodeName)) return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n, list = [];
    while ((n = w.nextNode())) { if (RE.test(n.nodeValue) && !(n.parentNode.closest && n.parentNode.closest('a,script,style,title,textarea,button,option'))) list.push(n); }
    list.forEach(function (t) {
      var parts = t.nodeValue.split('Pattern Projector'), f = document.createDocumentFragment();
      parts.forEach(function (p, i) {
        if (i) { var a = document.createElement('a'); a.href = URL; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Pattern Projector'; f.appendChild(a); }
        if (p) f.appendChild(document.createTextNode(p));
      });
      t.parentNode.replaceChild(f, t);
    });
  }
  function go() { walk(document.body); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  var busy = false;
  new MutationObserver(function (ms) {
    if (busy) return; busy = true;
    ms.forEach(function (m) { Array.prototype.forEach.call(m.addedNodes, function (x) { if (x.nodeType === 1) walk(x); else if (x.nodeType === 3 && x.parentNode) walk(x.parentNode); }); });
    busy = false;
  }).observe(document.documentElement, { childList: true, subtree: true });
})();

/* Lien « Proposer un patron » du pied de page : ouvre l'e-mail prérédigé (photo.js est chargé à la demande). Sans JavaScript, le lien mène à la section de la page À propos. */
(function () {
  var sc = document.currentScript || (function () { var l = document.getElementsByTagName('script'); for (var i = l.length - 1; i >= 0; i--) if (/menu\.js/.test(l[i].src)) return l[i]; })();
  var base = sc ? sc.src.replace(/menu\.js.*$/, '') : '';
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('footer a[href$="apropos.html#proposer"]');
    if (!a || e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
    e.preventDefault();
    function go() { window.PG_MAIL.open('proposal', a, true); }
    if (window.PG_MAIL) return go();
    var s = document.createElement('script'); s.src = base + 'photo.js'; s.onload = go;
    s.onerror = function () { location.href = a.href; };
    document.head.appendChild(s);
  });
})();

/* Noms automatiques des PDF (note 40) : sans accents ni espaces.
   Vêtement : <vetement>_<personne>_<format>_<date>.pdf ; pièce : <piece>_<HxL>cm_<option>_<format>_<date>.pdf
   Les pages de pièces posent window.PGHINT = {piece, h, l, opt} juste avant le clic de téléchargement. */
(function () {
  if (window.PGNAME) return;
  var EN = /^en/i.test(document.documentElement.lang || '');
  function slug(t) { return String(t == null ? '' : t).replace(/[’']/g, '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^A-Za-z0-9.]+/g, '-').replace(/^-+|-+$/g, ''); }
  function num(v) { v = Math.round(parseFloat(v) * 10) / 10; return isFinite(v) ? String(v) : ''; }
  var MAP = {
    'patron-saharienne': ['saharienne-homme', 'safari-jacket-men'], 'patron-saharienne-doublee': ['saharienne-homme-doublee', 'lined-safari-jacket-men'],
    'patron-saharienne-femme': ['saharienne-femme', 'safari-jacket-women'], 'patron-robe-saharienne': ['robe-saharienne', 'safari-dress'],
    'patron-robe-bea': ['robe-bea', 'bea-dress'], 'patron-bermuda-homme': ['bermuda-homme', 'bermuda-men'], 'patron-bermuda-femme': ['bermuda-femme', 'bermuda-women'],
    'patron-bob': ['bob', 'bob-hat'], 'patron-beret': ['beret', 'beret'], 'patron-beret-basque': ['beret-basque', 'basque-beret'], 'patron-ruban-paphat': ['ruban-paphat', 'paphat-hatband'],
    'patron-epaulette': ['epaulette', 'epaulette'], 'patron-patte-manche': ['patte-manche', 'sleeve-tab'], 'patron-poche': ['poche', 'pocket'],
    'patron-poche-passepoilee': ['poche-passepoilee', 'welt-pocket'], 'petites-pieces': ['petites-pieces', 'small-pieces'],
    'cartouchiere-simplifiee': ['cartouchiere-simplifiee', 'pen-and-glasses-holder-simplified'], 'cartouchiere-avec-poche': ['cartouchiere-avec-poche', 'pen-and-glasses-holder-with-pocket']
  };
  var EN2FR = { 'safari-jacket-pattern': 'patron-saharienne', 'lined-safari-jacket-pattern': 'patron-saharienne-doublee', 'womens-safari-jacket-pattern': 'patron-saharienne-femme',
    'safari-dress-pattern': 'patron-robe-saharienne', 'pattern-bea-dress': 'patron-robe-bea', 'pattern-bermuda-homme': 'patron-bermuda-homme', 'pattern-bermuda-femme': 'patron-bermuda-femme',
    'epaulette-pattern': 'patron-epaulette', 'sleeve-tab-pattern': 'patron-patte-manche', 'pocket-pattern': 'patron-poche', 'welt-pocket-pattern': 'patron-poche-passepoilee', 'small-parts': 'petites-pieces',
    'pen-and-glasses-holder-simplified': 'cartouchiere-simplifiee', 'pen-and-glasses-holder-with-pocket': 'cartouchiere-avec-poche' };
  var PAGE = { 'saharienne': 'patron-saharienne', 'saharienne-doublee': 'patron-saharienne-doublee', 'saharienne-femme': 'patron-saharienne-femme', 'robe-saharienne': 'patron-robe-saharienne',
    'robe-bea': 'patron-robe-bea', 'bermuda-homme': 'patron-bermuda-homme', 'bermuda-femme': 'patron-bermuda-femme', 'bob': 'patron-bob', 'beret': 'patron-beret', 'beret-basque': 'patron-beret-basque', 'ruban-chapeau-paphat': 'patron-ruban-paphat', 'paphat-hatband': 'patron-ruban-paphat',
    'cartouchiere': 'cartouchiere-avec-poche' };
  function iso() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function person() { try { var n = window.ALIAS && window.ALIAS.name ? window.ALIAS.name() : ''; return slug(n); } catch (e) { return ''; } }
  function build(orig, hint) {
    var single = /(^|-)(une-page|one-page)(\.pdf)?$/.test(orig.replace(/\.pdf$/, '')) || /(une-page|one-page)/.test(orig);
    var key = orig.replace(/\.pdf$/i, '').replace(/-(une-page|one-page)$/, '');
    key = EN2FR[key] || key;
    var isFiche = key === 'fiche'; if (isFiche) { var pgk = (location.pathname.split('/').pop() || '').replace(/\.html$/, ''); key = PAGE[pgk] || slug(pgk); }   /* note 67 : fiche récapitulative = même modèle de nom que les autres PDF */
    var small = key === 'petites-pieces';
    var m = MAP[key], base = m ? m[EN ? 1 : 0] : slug(key.replace(/^patron-/, '').replace(/^pattern-|-pattern$/g, ''));
    var fmt = isFiche ? 'fiche' : single ? '1-page' : 'A4', parts;
    if (hint && hint.piece) {
      base = hint.piece;
      parts = [base]; if (hint.h && hint.l) parts.push(num(hint.h) + 'x' + num(hint.l) + 'cm'); else if (hint.l) parts.push(num(hint.l) + 'cm');
      if (hint.opt) parts.push(slug(hint.opt).toLowerCase());
      parts.push(fmt, iso());
    } else if (small) {
      var pg = (location.pathname.split('/').pop() || '').replace(/\.html$/, '').replace(/-(couture|mesures|guide)$/, '');
      var gk = PAGE[pg]; var gb = gk && MAP[gk] ? MAP[gk][EN ? 1 : 0] : slug(pg);
      parts = [gb, person(), base, single ? '1-page' : 'A4', iso()];
    } else {
      var pieceKeys = { 'patron-epaulette': 1, 'patron-patte-manche': 1, 'patron-poche': 1, 'patron-poche-passepoilee': 1, 'cartouchiere-simplifiee': 1, 'cartouchiere-avec-poche': 1 };
      parts = pieceKeys[key] ? [base, fmt, iso()] : [base, person(), fmt, iso()];
    }
    return parts.filter(function (x) { return x; }).join('_') + '.pdf';
  }
  /* note 69 : compter les téléchargements dans GoatCounter (événement anonyme : ni mesure ni option, seulement le nom).
     nom : pdf/<patron>/<format>[/en] ; format : a4, projection, petites-pieces ou fiche ; patron : nom de la page « Créer » sans .html. */
  function count(orig) {
    try {
      var single = /(une-page|one-page)/.test(orig), key = orig.replace(/\.pdf$/i, '').replace(/-(une-page|one-page)$/, '');
      key = EN2FR[key] || key;
      var pg = (location.pathname.split('/').pop() || '').replace(/\.html$/, ''), fmt;
      if (key === 'fiche') fmt = 'fiche';
      else if (key === 'petites-pieces') { fmt = 'petites-pieces'; pg = pg.replace(/-(couture|mesures|guide|options|styles|mode-emploi)$/, ''); }
      else fmt = single ? 'projection' : 'a4';
      var patron = pg;
      if (/^cartouchiere/.test(key) || pg === 'cartouchiere') patron = key === 'cartouchiere-simplifiee' ? 'cartouchiere-simplifiee' : 'cartouchiere-poche';
      var lib = { a4: 'A4', projection: EN ? 'projection' : 'projection', 'petites-pieces': EN ? 'small pieces' : 'petites pièces', fiche: EN ? 'summary sheet' : 'fiche' }[fmt];
      var path = 'pdf/' + patron + '/' + fmt + (EN ? '/en' : '');
      if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: path, title: (EN ? 'Download – ' : 'Téléchargement – ') + patron + ' – ' + lib, event: true });
    } catch (e) {}
  }
  window.PGNAME = { build: build, slug: slug };
  var orig = HTMLAnchorElement.prototype.click;
  HTMLAnchorElement.prototype.click = function () {
    try {
      var n = this.getAttribute('download');
      if (n && /\.pdf$/i.test(n) && /^blob:/.test(this.href) && !/_patrons-gratuits\.pdf$/.test(n)) {
        var h = window.PGHINT; window.PGHINT = null;
        count(n);   /* note 69 : événement GoatCounter anonyme, un par téléchargement */
        this.setAttribute('download', build(n, h));
      }
    } catch (e) {}
    return orig.apply(this, arguments);
  };
})();
