(function(){const C={"g": "femme", "lang": "fr", "fields": [["M_TourTaille", "Tour de taille", "cm", 60, 140, 75], ["M_TailleDos", "Tour de taille, partie dos", "cm", 28, 70, 38], ["M_TourBassin", "Tour de bassin", "cm", 80, 150, 101], ["M_BassinDos", "Tour de bassin, partie dos", "cm", 40, 80, 52], ["M_TailleBassin", "Taille-bassin", "cm", 18, 35, 25], ["M_TailleHautCuisse", "Taille-haut de cuisse", "cm", 22, 45, 28.5], ["M_TailleGenou", "Taille-genou", "cm", 48, 78, 60], ["M_Enfourchure", "Longueur d’enfourchure", "cm", 62, 115, 74], ["M_EnfourchureDevant", "Enfourchure, partie devant", "cm", 26, 55, 37], ["P_Rallonge", "Ajustement (+ / −)", "cm", -3, 3, 0]], "groups": [["corps", ["Dos", "Devant", "Fond de poche de côté"]], ["ceinture", ["Ceinture côté patte", "Ceinture côté braguette", "Passants"]], ["braguette", ["Sous-patte", "Patte de braguette"]], ["thermo", ["Entoilage ceinture côté patte", "Entoilage ceinture côté braguette", "Entoilage patte de braguette", "Entoilage sous-patte"]]], "pn": {"Dos": "Dos", "Devant": "Devant", "Ceinture côté patte": "Ceinture côté patte", "Ceinture côté braguette": "Ceinture côté braguette", "Entoilage ceinture côté patte": "Entoilage ceinture côté patte", "Entoilage ceinture côté braguette": "Entoilage ceinture côté braguette", "Passants": "Passants", "Sous-patte": "Sous-patte", "Patte de braguette": "Patte de braguette", "Entoilage patte de braguette": "Entoilage patte de braguette", "Entoilage sous-patte": "Entoilage sous-patte", "Fond de poche de côté": "Fond de poche de côté"}, "pg": "poches-plaquees.html", "err_range": "Entre %a et %b%u.", "err_bad": "Cette combinaison de valeurs ne donne pas un patron réalisable\u00a0: modifiez les mesures.", "err_fix": "Corrigez les valeurs signalées en rouge.", "err_none": "Choisissez au moins un groupe de pièces.", "tc": "Tissu principal", "thermo": "Thermocollant", "qty": "Couper %n", "qtyf": "Couper %n, sur le pli du tissu", "dec": ",", "pdf": "Bermuda saharienne - patron A4 1:1", "pdf1": "Bermuda saharienne - patron en une page 1:1", "file": "patron-bermuda-femme.pdf", "file1": "patron-bermuda-femme-une-page.pdf", "ptitle": "Bermuda saharienne", "ctrl": "Le calcul des coutures ne converge pas avec ces mesures\u00a0: modifiez-les légèrement.", "pocket": "Poches cargo et poche arrière\u00a0: elles se dessinent avec le module <a href=\"%s\">Poches plaquées</a>\u00a0; la page s’ouvre avec les dimensions calculées pour ce bermuda (cargo %s × %s cm)."};
const $=id=>document.getElementById(id),D=window.BERMUDA_DATA,E=PatternEngine;
E.setBevel(0.34);
const r2=v=>Math.round(v*100)/100,dec=s=>String(s).replace('.',C.dec);
const SEL=['P_Coupe','P_Plis','P_AuDessusGenou'];
const V$=id=>$('v_'+id).value;
function croquis(){if(!window.CroquisBermuda)return;try{const o={genre:C.g==='femme'?'f':'h',coupe:V$('P_Coupe')==='1'?'ajustee':'confort',plis:V$('P_Plis')==='1',longueur:parseFloat(V$('P_AuDessusGenou')),bas:V$('bas'),
 cargo:{type:V$('cq_ct'),rabat:V$('cq_cr')==='1',forme:V$('cq_cf'),pli:V$('cq_cp')},arriere:{type:V$('cq_at'),rabat:V$('cq_ar')==='1',forme:V$('cq_af'),pli:V$('cq_ap')}};
 CroquisBermuda.draw($('cq_f'),Object.assign({vue:'face'},o));CroquisBermuda.draw($('cq_d'),Object.assign({vue:'dos'},o))}catch(e){}}
function val(n){const e=$('v_'+n),v=e?parseFloat(e.value):NaN;return v}
function check(){const m={};C.fields.forEach(([n,,u,lo,hi])=>{const v=val(n);if(String(($('v_'+n)||{}).value).trim()==='')m[n]='';else if(!(v>=lo-1e-9&&v<=hi+1e-9))m[n]=C.err_range.replace('%a',dec(lo)).replace('%b',dec(hi)).replace('%u',' '+u)});
 const s=val('seam');if(!(s>=0&&s<=3))m.seam=C.err_range.replace('%a','0').replace('%b','3').replace('%u',' cm');return m}
function showErrors(m){document.querySelectorAll('.err').forEach(e=>e.textContent='');document.querySelectorAll('.row input').forEach(i=>i.classList.remove('bad'));
 Object.keys(m).forEach(k=>{const e=$('e_'+k),i=$('v_'+k);if(e)e.textContent=m[k];if(i&&m[k])i.classList.add('bad')});return Object.keys(m).length>0}
function segX(a,b,c,d){const o=(p,q,r)=>(q.x-p.x)*(r.y-p.y)-(q.y-p.y)*(r.x-p.x);return o(a,b,c)*o(a,b,d)<-1e-9&&o(c,d,a)*o(c,d,b)<-1e-9}
function selfX(P){const n=P.length,L=[0];for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n];L.push(L[i]+Math.hypot(b.x-a.x,b.y-a.y))}const T=L[n];for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n];for(let j=i+2;j<n;j++){if(i===0&&j===n-1)continue;const d=Math.min(L[j]-L[i+1],T-(L[j+1]-L[i]));if(d<=0.8)continue;if(segX(a,b,P[j],P[(j+1)%n]))return true}}return false}
let CACHE=null;
function compute(){const bad=check();if(showErrors(bad)){const e=new Error('');e.fieldErrors=true;throw e}
 const ov={};C.fields.forEach(([n])=>{ov['#'+n]=val(n)});SEL.forEach(n=>{ov['#'+n]=parseFloat($('v_'+n).value)});ov['#P_Genre']=C.g==='femme'?1:0;
 const seam=val('seam');
 const key=JSON.stringify(ov);let o2;
 if(CACHE&&CACHE.key===key)o2=CACHE.o2;else{o2=ajusterBermuda(E,D,ov);CACHE={key,o2}}
 const ctrl=o2.__controle||{},o=Object.assign({},o2);delete o.__controle;
 if(Object.values(ctrl).some(v=>!(Math.abs(v)<0.1)))throw new Error(C.ctrl);
 const res=E.computeBlock(D,0,o,{chain:true});window.BERM_VARS=res.vars||{};const out=E.computePieces(res,{seamWidth:seam});
 const keep=out;for(const p of keep){if(p.poly.some(q=>!isFinite(q.x+q.y))||selfX(p.poly))throw new Error(C.err_bad)}
 window.BERM_PCS=out;window.BERM_OV=o;return {pieces:keep,seam,ov:o}}
function selected(){return [...document.querySelectorAll('.grp:checked')].flatMap(c=>C.groups.find(g=>g[0]===c.value)[1])}
function foldEdge(p){let best=-1,bl=0;const n=p.poly.length;for(let i=0;i<n;i++){const a=p.poly[i],b=p.poly[(i+1)%n];if(a.wa===0&&b.wb===0){const l=Math.hypot(b.x-a.x,b.y-a.y);if(l>bl){bl=l;best=i}}}return best<0?0:best}
function prepare(r){const names=selected();return r.pieces.filter(p=>names.includes(p.name)).map(p=>{const th=/^Entoilage/.test(p.name),q=p.quantity||1;
 return Object.assign({},p,{key:p.name,eng:p.name,quantity:q,grainTop:false,nograin:!(p.name==='Dos'||p.name==='Devant'),name:C.pn[p.name]||p.name,lbl:C.pn[p.name]||p.name,fold:p.onFold,foldEdge:p.onFold?foldEdge(p):0,
  ann:(th?C.thermo:C.tc)+' - '+(p.onFold?C.qtyf:C.qty).replace('%n',q),note:''})})}
const TPAGE={s:'poches-simple.html',l:'poches-soufflets-lateraux.html',c:'poches-soufflet-central.html',d:'poches-double-soufflet.html'},RMAP={r:'round',c:'cut',d:'rect'};
function pq(pre,w,h){const t=V$('cq_'+pre+'t');if(!TPAGE[t])return null;const q=['L_poche='+w,'H_poche='+h];
 if(V$('cq_'+pre+'r')!=='1')q.push('rabat=none');else if(RMAP[V$('cq_'+pre+'f')])q.push('rabat='+RMAP[V$('cq_'+pre+'f')]);
 if(t==='c'||t==='d')q.push('pli='+V$('cq_'+pre+'p'));return TPAGE[t]+'?'+q.join('&')}
function pockets(){const v=window.BERM_VARS||{},L=v['#P_PocheCargoL'],H=v['#P_PocheCargoH'];if(!(L>0&&H>0))return;
 const f=x=>Math.round(x*10)/10;
 const a=$('pk1'),b=$('pk2');[[a,pq('c',f(L),f(H))],[b,pq('a',13,14)]].forEach(([el,u])=>{if(!el)return;el.hidden=!u;if(el.nextSibling&&el.nextSibling.tagName==='BR')el.nextSibling.hidden=!u;if(u)el.href=u});
 const p=$('pk').querySelector('p');if(p)p.innerHTML=C.pocket.replace('%s',C.pg).replace('%s',dec(f(L))).replace('%s',dec(f(H)));if(window.BERM_DIMS_REFRESH)window.BERM_DIMS_REFRESH()}
function draw(){let r;try{r=compute()}catch(e){$('msg').textContent=e.fieldErrors?C.err_fix:e.message;$('dl').disabled=$('dl1').disabled=true;$('prev').innerHTML='';return}
 const ps=prepare(r);$('dl').disabled=$('dl1').disabled=!ps.length;$('msg').textContent=ps.length?'':C.err_none;pockets();
 if(!ps.length){$('prev').innerHTML='';return}
 const G=3,bs=ps.map(p=>{const b=E.bbox((p.sa||p.poly));return Object.assign({},b,{lw:Math.max(b.w,String(p.name).length*1.1)})});
 function lay(W){let x=0,y=0,rowH=0;const pos=bs.map(b=>{if(x>0&&x+b.lw>W){x=0;y+=rowH+G;rowH=0}const o={x:x+(b.lw-b.w)/2,y};x+=b.lw+G;rowH=Math.max(rowH,b.h+3);return o});return {pos,H:y+rowH}}
 const wide=window.innerWidth>760,cw=($('prev').parentNode.clientWidth||600)-28,ch=wide?Math.max(300,window.innerHeight-90):1e9;
 let W=170,best=0,minW=Math.max(...bs.map(b=>b.lw)),tot=bs.reduce((s,b)=>s+b.lw+G,0);
 if(wide)for(let w=Math.ceil(minW);w<=tot+1;w+=Math.max(2,Math.round(minW/20))){const L=lay(w),sc=Math.min(cw/(w+2),ch/(L.H+2));if(sc>best){best=sc;W=w}}
 const LY=lay(W);let out='';
 ps.forEach((p,i)=>{const b=bs[i],x=LY.pos[i].x,y=LY.pos[i].y;
  const dx=x-b.x0,dy=y-b.y0,P=a=>a.map(q=>(q.x+dx).toFixed(2)+','+(q.y+dy).toFixed(2)).join(' ');
  out+='<polygon points="'+P(p.poly)+'" fill="none" stroke="currentColor" stroke-width="1.5" vector-effect="non-scaling-stroke"/>';
  if(p.sa)out+='<polygon points="'+P(p.sa)+'" fill="none" stroke="var(--cut)" stroke-width="2" vector-effect="non-scaling-stroke"/>';
  (p.internal||[]).forEach((l,k)=>{const kd=(p.internalKind||[])[k]||{};out+='<polyline points="'+P(l)+'" fill="none" stroke="'+(kd.color==='darkRed'?'#D97306':'var(--fold)')+'" stroke-width="'+(kd.color==='darkRed'?2.5:1)+'" stroke-dasharray="'+(kd.color==='darkRed'?'none':'5 4')+'" vector-effect="non-scaling-stroke"/>'});
  out+='<text x="'+(x+b.w/2).toFixed(1)+'" y="'+(y+b.h+2.2).toFixed(1)+'" font-size="2" text-anchor="middle" fill="currentColor">'+p.name+'</text>';});
 const H=LY.H;$('prev').setAttribute('viewBox','-1 -1 '+(W+2)+' '+(H+2).toFixed(1));$('prev').innerHTML=out}
function build(single){let r;try{r=compute()}catch(e){$('msg').textContent=e.fieldErrors?C.err_fix:e.message;return}
 const ps=prepare(r);if(!ps.length){$('msg').textContent=C.err_none;return}
 let m=val('meas');if(Math.abs(m-50)<0.2)m=50;const sc=(!single&&m>=40&&m<=60)?50/m:1;
 const d=new Date(),dt=String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0')+'/'+d.getFullYear();
 const f=v=>dec(r2(v)),o=r.ov;
 const info=C.fields.map(q=>q[1].toLowerCase()+' '+f(o['#'+q[0]])).join(', ');
 const res=PatternPDF.build(ps,{title:single?C.pdf1:C.pdf,lines:[info],scale:sc,date:dt,single:single,recap:{title:C.ptitle,params:[['',info]],mode:'auto'}});window.PRINT.done(res,single);
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([res.bytes],{type:'application/pdf'}));a.download=single?C.file1:C.file;a.click()}
window.addEventListener('resize',()=>draw());
document.querySelectorAll('#form .fld input,#form .fld select,#v_seam,.grp').forEach(i=>{i.addEventListener('input',draw);i.addEventListener('change',draw)});
document.querySelectorAll('#cqcard select,#cqcard input,.fld select').forEach(i=>{i.addEventListener('input',()=>{croquis();pockets()});i.addEventListener('change',()=>{croquis();pockets()})});croquis();
$('dl').onclick=()=>build(false);$('dl1').onclick=()=>build(true);draw();
window.BERM_COMPUTE=function(){const r=compute();return prepare(r)};

})();
