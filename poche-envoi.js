/* note 66 : sur téléphone, sous « Télécharger le patron » des pages de poches : « envoyez-vous ce patron » (ouvre la fenêtre Partager) */
(function () {
  'use strict';
  var EN = (document.documentElement.lang || 'fr').toLowerCase().indexOf('en') === 0;
  var tries = 0;
  function init() {
  var dl = document.getElementById('dl');
  if (!dl || !document.getElementById('cpshare')) { if (++tries < 40) setTimeout(init, 250); return; }
  if (document.querySelector('.pe-send')) return;
  var p = document.createElement('p'); p.className = 'pe-send';
  p.innerHTML = '<button type="button" class="pe-link">' + (EN ? 'To print, send yourself this pattern and open it on your computer.' : 'Pour imprimer, envoyez-vous ce patron et ouvrez-le sur votre ordinateur.') + '</button>';
  var host = dl.closest('p') || dl; host.parentNode.insertBefore(p, host.nextSibling);
  p.querySelector('button').addEventListener('click', function () {
    var b = document.getElementById('cpshare'); if (!b) return;
    window.PARTAGE_SELF = true; try { b.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) { } b.click();
  });
  }
  init();
})();
