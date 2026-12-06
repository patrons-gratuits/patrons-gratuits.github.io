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
