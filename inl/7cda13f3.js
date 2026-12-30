(function(){var g='h';try{if(/[?&]coupe=femme/.test(location.search))g='f';}catch(e){}
function dr(){if(window.SchemaBermuda)[].forEach.call(document.querySelectorAll('svg[data-schema]'),function(s){try{SchemaBermuda.draw(s,s.dataset.schema,{genre:g})}catch(e){}});}
function upd(){dr();[].forEach.call(document.querySelectorAll('[data-g]'),function(e){if(e.tagName!=='BUTTON')e.hidden=e.dataset.g!==g;else e.setAttribute('aria-pressed',String(e.dataset.g===g));});
try{history.replaceState(null,'',g==='f'?'?coupe=femme':location.pathname)}catch(e){}}
document.querySelector('.gsel').addEventListener('click',function(e){var b=e.target.closest('button');if(b){g=b.dataset.g;upd();}});upd();})();
