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
