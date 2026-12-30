/* note 85 : sur ordinateur, la 3D et le patron restent épinglés ensemble si le bloc tient dans la fenêtre ; sinon seule la 3D reste épinglée (note 84) */
(function(){var rc=document.querySelector('.card.rc'),pv=document.getElementById('prev'),t=0;if(!rc)return;
function pin(){t=0;if(innerWidth<=760){rc.classList.remove('rc-pin');return}rc.classList.add('rc-pin');if(rc.offsetHeight>innerHeight-16)rc.classList.remove('rc-pin')}
function q(){if(!t)t=setTimeout(pin,60)}
addEventListener('resize',q);addEventListener('load',q);if(window.MutationObserver&&pv)new MutationObserver(q).observe(pv,{childList:true,subtree:true,attributes:true});
document.addEventListener('input',q,true);document.addEventListener('change',q,true);q()})();
