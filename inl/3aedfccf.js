(function(){const C={"err_range": "Entre %a et %b%u.", "err_bad": "Cette combinaison de valeurs ne donne pas un patron réalisable : modifiez les valeurs.", "err_fix": "Corrigez les valeurs signalées en rouge.", "locked": "Saisissez le tour de votre chapeau et la largeur de votre boucle pour télécharger le patron. Le dessin ci-contre n’est qu’un exemple.", "lL": "Long.", "pdf": "Ruban PapHat - patron A4 1:1", "pdf1": "Ruban PapHat - patron en une page 1:1", "file": "patron-ruban-paphat.pdf", "file1": "patron-ruban-paphat-une-page.pdf", "rdim": "Dimensions", "dec": ",", "info": "tour du chapeau %tc cm, boucle %lb cm (ruban fini %rw cm)", "info_bow": "nœud %ln × %lw cm", "info_nobow": "sans nœud", "vnote_ex": "Exemple affiché avec un tour de chapeau de 58 cm et une boucle de 3,2 cm : saisissez vos mesures pour obtenir votre patron.", "vnote_ok": "L’aperçu suit vos réglages.", "title": "Ruban PapHat", "names": {"band": "Ruban", "bow": "Nœud papillon", "loop": "Boucle du nœud"}, "ann": {"band": "Tissu principal, ou deux tissus pour un ruban réversible - Couper %n - rempli de 1,5 cm à chaque bout", "bow": "Tissu principal ou fantaisie - Couper %n", "loop": "Tissu principal ou fantaisie - Couper %n, dans le biais - sans marge : les plis la remplacent"}, "fields": [["TC", "Tour du chapeau", "cm", 50, 66], ["lBR", "Largeur de la boucle", "cm", 2.5, 4.5], ["LNP", "Longueur du nœud", "cm", 9.5, 12.5], ["lNp", "Largeur du nœud", "cm", 4.5, 7.5]]};
const $=id=>document.getElementById(id),D=window.PAPHAT_DATA,E=PatternEngine,r2=v=>Math.round(v*100)/100,dec=s=>String(s).replace('.',C.dec);
const val=n=>{const e=$('v_'+n);return e?parseFloat(String(e.value).replace(',','.')):NaN};
const EX={TC:58,lBR:3.2};   /* valeurs d'exemple : elles servent seulement à afficher le patron avant la saisie des mesures */
const LS='paphat_tc_v1';
let tcTouched=(function(){try{return localStorage.getItem(LS)==='1'}catch(e){return false}})();
const knot=()=>$('v_Noeud').value==='1';
function check(){const m={};C.fields.forEach(([n,,u,lo,hi])=>{if((n==='LNP'||n==='lNp')&&!knot())return;const e=$('v_'+n);if(n==='lBR'&&String(e.value).trim()==='')return;const v=val(n);if(!(v>=lo-1e-9&&v<=hi+1e-9))m[n]=C.err_range.replace('%a',dec(lo)).replace('%b',dec(hi)).replace('%u',u?' '+u:'')});
 const s=val('seam');if(!(s>=0&&s<=3))m.seam=C.err_range.replace('%a','0').replace('%b','3').replace('%u',' cm');return m}
function showErrors(m){document.querySelectorAll('.err').forEach(e=>e.textContent='');document.querySelectorAll('.row input').forEach(i=>i.classList.remove('bad'));
 Object.keys(m).forEach(k=>{const e=$('e_'+k),i=$('v_'+k);if(e)e.textContent=m[k];if(i)i.classList.add('bad')});return Object.keys(m).length>0}
function complete(){const e=$('v_lBR');return tcTouched&&String(e.value).trim()!==''}
function compute(){const bad=check();if(showErrors(bad)){const e=new Error('');e.fieldErrors=true;throw e}
 const lb=String(($('v_lBR')||{}).value||'').trim()===''?EX.lBR:val('lBR');
 const ov={'#TC':val('TC'),'#lBR':lb,'#LNP':knot()?val('LNP'):11,'#lNp':knot()?val('lNp'):6};const seam=val('seam');
 const raw=E.computePieces(E.computeBlock(D,0,ov),{seamWidth:seam});
 const ps=raw.filter(p=>knot()||p.name==='Ruban');
 for(const p of ps){if(p.poly.some(q=>!isFinite(q.x+q.y)))throw new Error(C.err_bad)}return {ps,ov,seam}}
const KEY={'Ruban':'band','Noeud papillon':'bow','Boucle du noeud':'loop'};
function prep(r){return r.ps.map(p=>{const k=KEY[p.name],nm=C.names[k],q=p.quantity||1;return Object.assign({},p,{quantity:q,name:nm,lbl:nm,fold:false,nograin:true,ann:C.ann[k].replace('%n',q),note:''})})}
function draw(){let r;try{r=compute()}catch(e){$('msg').textContent=e.fieldErrors?C.err_fix:e.message;$('dl').disabled=$('dl1').disabled=true;$('prev').innerHTML='';return null}
 const ok=complete();$('dl').disabled=$('dl1').disabled=!ok;$('msg').textContent=ok?'':C.locked;const vn=$('vnote');if(vn)vn.textContent=ok?C.vnote_ok:C.vnote_ex;
 const ps=prep(r),nb=v=>dec(r2(v)),G=4,TX='font-size="2.2" fill="currentColor"',L='stroke="currentColor" stroke-width=".8" vector-effect="non-scaling-stroke" opacity=".7"';
 let out='',y=0,W=10,rows=[];
 const band=ps.find(p=>p.name===C.names.band),others=ps.filter(p=>p.name!==C.names.band);
 const place=(p,x0,y0)=>{const pl=p.poly,sa=p.sa,il=p.internal||[],b=E.bbox(sa||pl),q=E.bbox(pl),LM=9,dx=x0+LM-b.x0,dy=y0-b.y0,P=a=>a.map(z=>(z.x+dx).toFixed(2)+','+(z.y+dy).toFixed(2)).join(' ');
  let s='<polygon points="'+P(pl)+'" fill="none" stroke="currentColor" stroke-width="1.5" vector-effect="non-scaling-stroke"/>';
  if(sa)s+='<polygon points="'+P(sa)+'" fill="none" stroke="var(--cut)" stroke-width="2" vector-effect="non-scaling-stroke"/>';
  il.forEach(l=>s+='<polyline points="'+P(l)+'" fill="none" stroke="var(--fold)" stroke-width="1" stroke-dasharray="5 4" vector-effect="non-scaling-stroke"/>');
  const xa=q.x0+dx,xb=xa+q.w,ya=q.y0+dy,yb=ya+q.h,yy=y0+b.h+1.6,xl=x0+7;
  s+='<line x1="'+xa.toFixed(2)+'" y1="'+yy.toFixed(2)+'" x2="'+xb.toFixed(2)+'" y2="'+yy.toFixed(2)+'" '+L+'/><line x1="'+xa.toFixed(2)+'" y1="'+(yy-.8).toFixed(2)+'" x2="'+xa.toFixed(2)+'" y2="'+(yy+.8).toFixed(2)+'" '+L+'/><line x1="'+xb.toFixed(2)+'" y1="'+(yy-.8).toFixed(2)+'" x2="'+xb.toFixed(2)+'" y2="'+(yy+.8).toFixed(2)+'" '+L+'/>';
  s+='<text x="'+((xa+xb)/2).toFixed(2)+'" y="'+(yy+2.9).toFixed(2)+'" text-anchor="middle" '+TX+'>'+C.lL+' '+nb(q.w)+' cm</text>';
  s+='<line x1="'+xl.toFixed(2)+'" y1="'+ya.toFixed(2)+'" x2="'+xl.toFixed(2)+'" y2="'+yb.toFixed(2)+'" '+L+'/><line x1="'+(xl-.8).toFixed(2)+'" y1="'+ya.toFixed(2)+'" x2="'+(xl+.8).toFixed(2)+'" y2="'+ya.toFixed(2)+'" '+L+'/><line x1="'+(xl-.8).toFixed(2)+'" y1="'+yb.toFixed(2)+'" x2="'+(xl+.8).toFixed(2)+'" y2="'+yb.toFixed(2)+'" '+L+'/>';
  const ty=(ya+yb)/2;s+='<text x="'+(xl-1.2).toFixed(2)+'" y="'+(ty+.8).toFixed(2)+'" text-anchor="end" '+TX+'>'+nb(q.h)+' cm</text>';
  s+='<text x="'+((xa+xb)/2).toFixed(2)+'" y="'+(y0-2.2).toFixed(2)+'" font-size="2.4" font-weight="600" text-anchor="middle" fill="currentColor">'+p.name+' ×'+p.quantity+'</text>';
  return {s,w:LM+b.w,h:b.h}};
 if(band){const o=place(band,0,3);out+=o.s;W=Math.max(W,o.w);y=3+o.h+9}
 let x=0,rh=0;others.forEach(p=>{const o=place(p,x,y+3);out+=o.s;x+=o.w+G+8;rh=Math.max(rh,o.h);W=Math.max(W,x-G-8)});
 const H=y+3+rh+9;$('prev').setAttribute('viewBox','-1 -1 '+(W+2)+' '+(H+2).toFixed(1));$('prev').innerHTML=out;return {r,ps}}
function build(single){const d0=draw();if(!d0||!complete())return;let m=val('meas');if(Math.abs(m-50)<0.2)m=50;const sc=(!single&&m>=40&&m<=60)?50/m:1;
 const d=new Date(),dt=String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0')+'/'+d.getFullYear();
 const info=C.info.replace('%tc',dec(r2(val('TC')))).replace('%lb',dec(r2(val('lBR')))).replace('%rw',dec(r2(val('lBR')-0.2)))+(knot()?', '+C.info_bow.replace('%ln',dec(r2(val('LNP')))).replace('%lw',dec(r2(val('lNp')))):', '+C.info_nobow);
 const res=PatternPDF.build(d0.ps,{title:single?C.pdf1:C.pdf,lines:[info],scale:sc,date:dt,single:single,recap:{title:C.title,params:[[C.rdim,info]],mode:'auto'}});window.PRINT.done(res,single);
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([res.bytes],{type:'application/pdf'}));a.download=single?C.file1:C.file;a.click()}
function labels3(){const I=window.UNITS&&UNITS.mode()==='in';document.querySelectorAll('.fld input[type=range]').forEach(r=>{const o=$('o_'+r.id.slice(2)),cm=/cm/.test(r.dataset.u||'');if(o)o.textContent=I&&cm?UNITS.fmtCm(r.value):dec(r.value)+(r.dataset.u||'');const h=$('h_'+r.id.slice(2));if(h&&cm){if(h.dataset.o===undefined)h.dataset.o=h.innerHTML;h.innerHTML=I?UNITS.conv(h.dataset.o):h.dataset.o}})}document.addEventListener('unitschange',labels3);
function knotUI(){const k=knot();['w_LNP','w_lNp'].forEach(i=>{const e=$(i);if(e)e.hidden=!k})}
function segSync(){const k=knot();document.querySelectorAll('#w_Noeud .seg button').forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.v==='1')===k)))}
function go(){labels3();knotUI();segSync();draw()}
window.HatReset=()=>{$('v_Noeud').value='1';$('v_LNP').value=11;$('v_lNp').value=6;go()};
document.querySelectorAll('.fld input,#v_seam').forEach(i=>i.addEventListener('input',e=>{if(i.id==='v_TC'&&(e.isTrusted||e.fromStepper)){tcTouched=true;try{localStorage.setItem(LS,'1')}catch(x){}}go()}));
$('v_Noeud').addEventListener('change',go);document.querySelectorAll('#w_Noeud .seg button').forEach(b=>b.addEventListener('click',()=>{const s=$('v_Noeud');if(s.value!==b.dataset.v){s.value=b.dataset.v;s.dispatchEvent(new Event('change',{bubbles:true}))}}));$('dl').onclick=()=>build(false);$('dl1').onclick=()=>build(true);
if(Math.abs(val('TC')-EX.TC)>1e-9)tcTouched=true;go();
})();
