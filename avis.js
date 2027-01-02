/* note 85 : encadré « Votre avis m'est précieux » (script commun à toutes les pages de patrons, de style et de guides, FR + EN).
   - un grand encadré en haut de page, sous l'introduction ;
   - sur les patrons à étapes, un petit encadré « Une difficulté à l'impression ? » sous « Partager et garder une trace » ;
   - les boutons sont des liens mailto: construits au clic : objet = « Patrons gratuits – » + titre de la page, texte prérempli, adresse de la page sans « ? ». */
(function () {
  'use strict';
  var EN = /^en/i.test(document.documentElement.lang || '');
  var main = document.querySelector('main'); if (!main) return;
  var h1 = main.querySelector('h1'); if (!h1) return;
  var AT = String.fromCharCode(64), ADDR = ['contact', 'patrons-gratuits.fr'].join(AT);
  var T = EN ? {
    t: 'Your feedback means a lot to me', q: ': a problem, an idea, a photo of what you made? ', r: 'I reply to every message.', b: 'Write to me', o: 'or write to ',
    imp: 'Trouble printing?',
    hello: 'Hello Eric,', msg: '(Your message: a problem, an idea… For a screenshot or a photo, simply attach it to this message.)', ph: 'If you send a photo, may I show it on the site? Yes / No', pg: 'Page: '
  } : {
    t: 'Votre avis m’est précieux', q: '\u00a0: une difficulté, une idée, une photo de votre réalisation\u00a0? ', r: 'Je réponds à tous les messages.', b: 'Écrivez-moi', o: 'ou écrivez à ',
    imp: 'Une difficulté à l’impression\u00a0?',
    hello: 'Bonjour Eric,', msg: '(Votre message\u00a0: une difficulté, une idée… Pour une copie d’écran ou une photo, joignez-la simplement à ce message.)', ph: 'Si vous envoyez une photo, puis-je la montrer sur le site\u00a0? Oui / Non', pg: 'Page\u00a0: '
  };
  var css = '.rappel-rubans{display:block;text-decoration:none;color:#3b2f22;background:#e9dcc3;border-radius:12px;padding:6px 12px;margin:12px 0 0;line-height:1.3}body.th a.rappel-rubans{color:#3b2f22;text-decoration:none}.rappel-rubans b:first-child{font-family:Caladea,serif}.rappel-rubans .go{font-weight:700;white-space:nowrap}.rappel-rubans+.avis{margin-top:8px}' +
    '.avis{display:flex;gap:16px;align-items:center;justify-content:space-between;margin:12px 0 14px;padding:10px 18px;border:2px solid var(--ac,#3d6f81);border-radius:12px;background:var(--avis-bg,#f3f9fb)}' +
    '.avis-t{margin:0;flex:1 1 auto;line-height:1.45}' +
    '.avis-a{flex:0 0 auto;text-align:center}' +
    'body.th a.avis-b,a.avis-b{display:inline-block;padding:7px 18px;border-radius:8px;background:var(--ac,#3d6f81);color:#fff;font-weight:700;text-decoration:none;border:2px solid var(--ac,#3d6f81);white-space:nowrap}' +
    'a.avis-b:hover,a.avis-b:focus-visible{filter:brightness(1.12)}' +
    '.avis-s{display:block;margin:6px 0 0;font-size:.8rem;color:var(--mut,#666)}' +
    'body:not(.home) .avis-a{display:flex;flex-direction:row;gap:12px;align-items:center;text-align:left}body:not(.home) .avis-s{margin:0;line-height:1.1}' +
    '.avis-imp{display:flex;gap:12px;align-items:center;justify-content:space-between}' +
    '.avis-imp p{margin:0;font-size:14px}' +
    'body.th .avis-imp a.avis-b{background:#fff;color:#2f5867;border:2px solid #3d6f81;padding:7px 14px;font-weight:600}' +
    '@media(prefers-color-scheme:dark){.avis{--avis-bg:#18262b}body.th a.avis-b{color:#06222b}body.th .avis-imp a.avis-b{background:#fff;color:#2f5867}}' +
    '@media(max-width:600px){.avis{flex-direction:column;align-items:stretch}.avis-a{text-align:left}.avis-imp{flex-direction:column;align-items:stretch}body:not(.home) .avis{gap:6px;padding-top:5px;margin-bottom:12px}body:not(.home) .avis-t{font-size:14px;line-height:1.4}body:not(.home) .avis-a{gap:10px;min-width:0}body:not(.home) a.avis-b{padding:7px 14px}body:not(.home) .avis-s{font-size:.75rem}}';
  var st = document.createElement('style'); st.id = 'avis-css'; st.textContent = css; document.head.appendChild(st);

  function title() { return (h1.textContent || '').replace(/\s+/g, ' ').trim(); }
  function pageUrl() { return location.origin + location.pathname; }   /* sans « ? » ni « # » */
  function mailto() {
    var subject = 'Patrons gratuits – ' + title();
    var body = [T.hello, T.msg, T.ph, T.pg + pageUrl()].join('\n');
    return 'mailto:' + ADDR + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body).replace(/%0A/g, '%0D%0A');
  }
  function link(small) {
    var a = document.createElement('a'); a.className = 'avis-b'; a.textContent = T.b; a.href = 'mailto:' + ADDR;
    var set = function () { a.href = mailto(); };
    ['pointerdown', 'mousedown', 'touchstart', 'focus', 'click', 'keydown'].forEach(function (ev) { a.addEventListener(ev, set, true); });
    return a;
  }

  /* --- grand encadré, sous l'introduction (avant le sommaire s'il y en a un) --- */
  function bigBox() {
    var box = document.createElement('aside'); box.className = 'avis'; box.id = 'avis-box'; box.setAttribute('aria-label', T.t);
    var p = document.createElement('p'); p.className = 'avis-t';
    p.innerHTML = '<b></b><span></span><b></b>';
    p.children[0].textContent = T.t; p.children[1].textContent = T.q; p.children[2].textContent = T.r;
    var a = document.createElement('div'); a.className = 'avis-a'; a.appendChild(link());
    var s = document.createElement('small'); s.className = 'avis-s'; s.appendChild(document.createTextNode(T.o)); s.appendChild(document.createElement('br')); var ad = document.createElement('span'); ad.style.whiteSpace = 'nowrap'; ad.textContent = ADDR; s.appendChild(ad); a.appendChild(s);
    box.appendChild(p); box.appendChild(a); return box;
  }
  /* note 96 : bandeau « Fun ! ruban gratuit », juste au-dessus de l'encadré (pages de patrons uniquement, pas l'accueil) */
  function rubansBand() {
    var a = document.createElement('a'); a.className = 'rappel-rubans'; a.id = 'rappel-rubans'; a.href = EN ? 'hatbands.html' : 'rubans.html';
    var b = document.createElement('b'); b.textContent = EN ? 'Fun!' : 'Fun\u00a0!';
    var g = document.createElement('span'); g.className = 'go'; g.textContent = EN ? 'See my hatbands\u00a0\u203a' : 'Découvrir mes rubans\u00a0\u203a';
    a.appendChild(b); a.appendChild(document.createTextNode(EN ? ' A free hatband, no shipping costs, for a photo of what you made. ' : ' Un ruban de chapeau gratuit, sans frais, contre la photo de votre réalisation. ')); a.appendChild(g);
    return a;
  }
  function place() {
    if (document.getElementById('avis-box')) return;
    var ph0 = document.getElementById('avis-home'), sansBandeau = !!((ph0 && ph0.hasAttribute('data-sans-bandeau')) || document.querySelector('main[data-sans-bandeau]'));   /* note 101 : pages du jeu, encadré en bas sans le bandeau rubans */
    place0();
    var bx = document.getElementById('avis-box');
    if (bx && !sansBandeau && !document.body.classList.contains('home') && !document.getElementById('rappel-rubans')) bx.parentNode.insertBefore(rubansBand(), bx);
  }
  function place0() {
    var ph = document.getElementById('avis-home');   /* note 90 : accueil, emplacement prévu sous le texte d'Eric */
    if (ph) { ph.parentNode.replaceChild(bigBox(), ph); return; }
    var box = bigBox(), n = h1.nextElementSibling, last = h1, toc = null;
    for (var e = h1.nextElementSibling; e; e = e.nextElementSibling) {   /* sommaire avant la première section ? */
      if (/^H[23]$/.test(e.tagName)) break;
      if (e.matches && e.matches('nav.toc')) { toc = e; break; }
    }
    if (toc) {   /* figure flottante placée juste avant le sommaire (note 86) : l'encadré passe au-dessus d'elle */
      var ref = toc; while (ref.previousElementSibling && ref.previousElementSibling.matches('figure.sfig, div.gal')) ref = ref.previousElementSibling;
      ref.parentNode.insertBefore(box, ref); return;
    }
    for (; n; n = n.nextElementSibling) {
      var tg = n.tagName;
      if (tg === 'SCRIPT' || tg === 'STYLE') continue;
      if (tg === 'P' || (n.classList && (n.classList.contains('desc') || n.classList.contains('intro-ph')))) { last = n; continue; }
      break;
    }
    last.parentNode.insertBefore(box, last.nextSibling);
  }

  /* --- petit encadré à l'étape Impression (patrons à étapes) --- */
  var tries = 0;
  function small() {
    var fb = document.getElementById('shx-fbox');
    if (!fb) { if (++tries < 60) setTimeout(small, 250); return; }
    var dls = fb.closest('.wz-dls'); if (!dls || dls.hasAttribute('data-small') || document.getElementById('avis-imp')) return;
    var bx = document.createElement('div'); bx.className = 'shx-fbox avis-imp'; bx.id = 'avis-imp';
    var p = document.createElement('p'); var b = document.createElement('b'); b.textContent = T.imp; p.appendChild(b);
    bx.appendChild(p); bx.appendChild(link());
    fb.parentNode.insertBefore(bx, fb.nextSibling);
  }

  function start() { place(); if (document.querySelector('.wz-dls, #wz-root, [data-wz]') || window.WZ_CFG) small(); }
  if (document.readyState === 'complete') start(); else window.addEventListener('load', start);
})();
