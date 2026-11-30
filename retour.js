/* Petite pièce ouverte depuis un patron (paramètre d'adresse « from ») : lien « ← Retour à … » en haut de page.
   Il ramène à l'onglet d'origine s'il est encore ouvert, sinon il rouvre la page du patron (qui retrouve ses réglages). */
(function () {
  var q = new URLSearchParams(location.search), f = q.get('from');
  var EN = /^en/i.test(document.documentElement.lang || '');
  var M = {
    saharienne: ['saharienne.html', 'la saharienne', 'the safari jacket'],
    doublee: ['saharienne-doublee.html', 'la saharienne doublée', 'the lined safari jacket'],
    femme: ['saharienne-femme.html', 'la saharienne femme', 'the women’s safari jacket'],
    robe: ['robe-saharienne.html', 'la robe saharienne', 'the safari dress'],
    'robe-bea': ['robe-bea.html', 'la robe Béa', 'the Béa dress'],
    'bermuda-homme': ['bermuda-homme.html', 'le bermuda homme', 'the men’s Bermuda shorts'],
    'bermuda-femme': ['bermuda-femme.html', 'le bermuda femme', 'the women’s Bermuda shorts']
  };
  var m = M[f]; if (!m) return;
  var main = document.querySelector('main'); if (!main) return;
  var p = document.createElement('p'); p.className = 'wz-back';
  var a = document.createElement('a'); a.href = m[0]; a.textContent = (EN ? '← Back to ' : '← Retour à ') + (EN ? m[2] : m[1]);
  a.addEventListener('click', function (e) {
    try {
      if (window.opener && !window.opener.closed) {
        e.preventDefault(); window.opener.focus(); window.close();
        setTimeout(function () { location.href = m[0]; }, 400);
      }
    } catch (x) { }
  });
  p.appendChild(a); main.insertBefore(p, main.firstChild);
})();
