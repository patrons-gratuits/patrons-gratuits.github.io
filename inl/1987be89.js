(function(){var b=document.getElementById('partager'),e=document.getElementById('etat'),m='My sewing machine had it coming. REVENGE! Your turn:',u='https://patrons-gratuits.fr/en/sewing-rage.html';
b.onclick=function(){if(navigator.share&&matchMedia('(pointer:coarse)').matches){navigator.share({title:'Sewing Rage',text:m,url:u}).catch(function(){});return}
var t=m+' '+u;function voir(){e.textContent='Copy this message:'+' ';var i=document.createElement('input');i.id='texte';i.readOnly=true;i.value=t;e.appendChild(i);i.select()}
if(navigator.clipboard)navigator.clipboard.writeText(t).then(function(){e.textContent='Message copied: paste it anywhere you like.'},voir);else voir()}})();
