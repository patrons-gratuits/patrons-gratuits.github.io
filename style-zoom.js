/* style-zoom.js — note 105 : page de style PapHat, agrandissement des photos au clic (toutes les photos .sgal de la page),
   légende = texte alternatif, flèches ‹ › et touches ← →, Échap / croix / clic à côté pour fermer, glisser du doigt sur téléphone. */
(function () {
  var en = /^en/.test(document.documentElement.lang || '');
  var st = document.createElement('style');
  st.textContent = '#lb{position:fixed;inset:0;background:rgba(20,25,30,.88);display:none;align-items:center;justify-content:center;flex-direction:column;gap:12px;z-index:9999;cursor:zoom-out}#lb.on{display:flex}#lb img{max-width:92vw;max-height:82vh;border-radius:6px;background:#fff}#lb p{color:#fff;max-width:80vw;text-align:center;margin:0;font-size:15px}#lb button{position:absolute;width:48px;height:48px;min-width:0;margin:0;padding:0;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.45);border:0;color:#fff;font-size:30px;line-height:1;border-radius:50%;cursor:pointer}#lb .x{top:12px;right:14px}#lb .pv{left:12px;top:46%}#lb .nx{right:12px;top:46%}';
  document.head.appendChild(st);
  var imgs = [].slice.call(document.querySelectorAll('.sgal img'));
  if (!imgs.length) return;
  var lb = document.createElement('div'); lb.id = 'lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true');
  lb.innerHTML = '<img alt=""><p></p><button type="button" class="x" aria-label="' + (en ? 'Close' : 'Fermer') + '">×</button><button type="button" class="pv" aria-label="' + (en ? 'Previous photo' : 'Photo précédente') + '">‹</button><button type="button" class="nx" aria-label="' + (en ? 'Next photo' : 'Photo suivante') + '">›</button>';
  document.body.appendChild(lb);
  var big = lb.querySelector('img'), cap = lb.querySelector('p'), k = 0, x0 = null;
  function show(i) { k = (i + imgs.length) % imgs.length; var im = imgs[k]; big.src = (im.currentSrc || im.src).replace('-480.webp', '.webp'); big.alt = im.alt; cap.textContent = im.alt; lb.classList.add('on'); }
  function close() { lb.classList.remove('on'); big.removeAttribute('src'); }
  imgs.forEach(function (im, i) { im.addEventListener('click', function () { show(i); }); });
  lb.addEventListener('click', function (e) { if (e.target.classList.contains('pv')) return show(k - 1); if (e.target.classList.contains('nx')) return show(k + 1); close(); });
  document.addEventListener('keydown', function (e) { if (!lb.classList.contains('on')) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') show(k + 1); if (e.key === 'ArrowLeft') show(k - 1); });
  lb.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) show(dx < 0 ? k + 1 : k - 1); x0 = null; });
})();
