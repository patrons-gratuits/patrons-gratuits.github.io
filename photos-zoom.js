/* photos-zoom.js — note 92 : agrandir une photo de réalisation au toucher, SUR TÉLÉPHONE SEULEMENT (≤ 600 px).
   Toucher la photo : plein écran sur fond sombre, légende = texte alt ; toucher n'importe où, ou la croix, referme. */
(function () {
  var en = /^en/.test(document.documentElement.lang || '') || location.pathname.indexOf('/en/') >= 0;
  var st = document.createElement('style');
  st.textContent = '@media(max-width:600px){.toolph img,.ecole-tech img{cursor:zoom-in}}#__lb{position:fixed;inset:0;background:rgba(20,28,32,.92);display:flex;flex-direction:column;align-items:center;justify-content:center;z-index:9999;padding:16px}#__lb img{max-width:100%;max-height:78vh;border-radius:8px}#__lb p{color:#fff;font-size:14px;text-align:center;margin:10px 8px 0;max-width:600px}#__lb button{position:absolute;top:10px;right:12px;width:44px;height:44px;border-radius:22px;border:0;background:rgba(255,255,255,.15);color:#fff;font-size:26px;cursor:pointer}';
  document.head.appendChild(st);
  function close() { var d = document.getElementById('__lb'); if (d) d.remove(); document.removeEventListener('keydown', key); }
  function key(e) { if (e.key === 'Escape') close(); }
  document.addEventListener('click', function (e) {
    var im = e.target.closest && e.target.closest('.toolph img, .rb .grille img, .ecole-tech img');   /* note 96 : galeries de rubans, tous écrans */
    if (!im || (!im.closest('.rb') && !window.matchMedia('(max-width:600px)').matches) || document.getElementById('__lb')) return;
    var d = document.createElement('div'); d.id = '__lb'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true');
    var b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', en ? 'Close' : 'Fermer'); b.textContent = '×';
    var i = document.createElement('img'); i.src = im.getAttribute('data-full') || im.currentSrc || im.src; i.alt = '';
    var p = document.createElement('p'); p.textContent = im.alt || '';
    d.appendChild(b); d.appendChild(i); d.appendChild(p);
    d.addEventListener('click', close); document.body.appendChild(d); document.addEventListener('keydown', key);
  });
})();
