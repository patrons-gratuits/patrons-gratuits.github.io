(function(){const C={"h1": "Reversible bucket hat", "sub": "Enter your head circumference and the hat settings. A reversible bucket hat, with a different fabric on each side: two sun hats for the price of one. The 3D preview lets you test your settings in real time and get the bob shape you want. Then download the pattern as A4 pages at 1:1 scale, or as a single page for video projection. For a man's, woman's or child's bucket hat: the pattern is calculated from your head circumference, so no size chart is needed.", "hs": "Bucket hat preview (cross-section)", "cbold": "Bucket hat schematic cross-section preview, updates with your measurements", "hr": "Settings", "hf": "Sidewall and brim in 1 or 2 panels", "f1": "In 1 panel (1 seam at the back)", "f2": "In 2 panels (2 seams at the sides)", "hseam": "Seam allowance", "seam": "Seam allowance", "seamhint": "", "hcal": "Print calibration", "cal": "Side of the test square measured on your printout", "calh": "(leave 50 if exact)", "caln": "If your printer shrinks the page despite “100 %” (e.g. a 48 mm square), enter the measured value: the PDF will be enlarged to compensate.", "dl": "Download the A4 PDF", "dl1": "One-page PDF for projectors", "note1": "All pieces at 1:1 scale, no tiling, no taping. For projection (with Pattern Projector or another app).", "print_": "For a successful print or projection, see <a href=\"imprimer.html\"><b>Printing and sharing</b></a>.", "foot": "", "err_range": "Between %a and %b%u.", "err_bad": "This combination does not give a workable hat: the sidewall is too wide for this angle and head size, so the crown becomes too small. Reduce the sidewall width or increase the angle.", "err_fix": "Correct the values shown in red.", "cr": "Crown", "ca": "Sidewall", "bo": "Brim", "head": "Head", "title": "Bucket hat", "rdim": "Settings", "pdf": "Bucket hat - A4 pattern 1:1", "pdf1": "Bucket hat - one-page pattern 1:1", "file": "bucket-hat-pattern.pdf", "file1": "bucket-hat-pattern-one-page.pdf", "ann": "Cut %n: %t", "lay": "main fabric and lining", "lay2": "main fabric and lining, %n in total", "info0": "Crown diameter", "info1": "Sidewall height", "info2": "Outer brim diameter", "dec": ".", "fields": [["TT", "Head circumference", "cm", 20, 62, 58], ["EASE", "Ease", "cm", 0, 4, 2], ["DC", "Sidewall width", "cm", 3, 15, 12], ["ANA", "Sidewall angle", "°", 70, 85, 76], ["ANB", "Brim angle", "°", 30, 60, 53], ["EB", "Brim width", "cm", 1.5, 9, 6.2]]};
const $=id=>document.getElementById(id),E=PatternEngine,r2=v=>Math.round(v*100)/100,dec=s=>String(s).replace('.',C.dec),RAD=Math.PI/180;
function val(n){const e=$('v_'+n);return e?parseFloat(e.value):NaN}
function check(){const m={};C.fields.forEach(([n,,u,lo,hi])=>{const v=val(n);if(!(v>=lo-1e-9&&v<=hi+1e-9))m[n]=C.err_range.replace('%a',dec(lo)).replace('%b',dec(hi)).replace('%u',u?' '+u:'')});
 const s=val('seam');if(!(s>=0&&s<=3))m.seam=C.err_range.replace('%a','0').replace('%b','3').replace('%u',' cm');return m}
function showErrors(m){document.querySelectorAll('.err').forEach(e=>e.textContent='');document.querySelectorAll('.row input').forEach(i=>i.classList.remove('bad'));
 Object.keys(m).forEach(k=>{const e=$('e_'+k),i=$('v_'+k);if(e)e.textContent=m[k];if(i)i.classList.add('bad')});return Object.keys(m).length>0}
// géométrie : B = diamètre de la tête avec aisance ; A = couronne ; calotte = cône tronqué (D = génératrice) ; bord = cône tronqué (EB)
function model(){const TT=val('TT'),B=(TT+val('EASE'))/Math.PI,a=val('ANA')*RAD,b=val('ANB')*RAD,EB=val('EB'),D=val('DC');
 const A=B-2*D*Math.cos(a),Cd=B+2*EB*Math.cos(b);
 return {TT,B,A,a,b,EB,D,Cd,H:D*Math.sin(a),drop:EB*Math.sin(b),R1:B/(2*Math.cos(a)),R3:B/(2*Math.cos(b)),th1:360*Math.cos(a),th3:360*Math.cos(b)}}
function ok(M){return isFinite(M.D)&&M.D>0.5&&M.H>0.5&&M.A>4&&M.R1-M.D>0.5}
// secteur d'anneau (rayons R extérieur, r intérieur, angle th en degrés, pointe en haut, y vers le bas)
function sector(R,r,th,notchFr){const n=Math.max(8,Math.ceil(th/2)),pts=[],h=th/2;
 for(let i=0;i<=n;i++){const f=-h+th*i/n;pts.push({x:R*Math.sin(f*RAD),y:R*Math.cos(f*RAD),wa:null,wb:null})}
 for(let i=n;i>=0;i--){const f=-h+th*i/n;pts.push({x:r*Math.sin(f*RAD),y:r*Math.cos(f*RAD),wa:null,wb:null})}
 const nt=[];notchFr.forEach(fr=>{const f=(-h+th*fr)*RAD,s=Math.sin(f),c=Math.cos(f);nt.push({x:R*s,y:R*c,nx:s,ny:c,len:0.8,w:1});nt.push({x:r*s,y:r*c,nx:-s,ny:-c,len:0.8,w:1})});
 return {poly:pts,notches:nt}}
function circle(R){const pts=[];for(let i=0;i<180;i++){const f=2*Math.PI*i/180;pts.push({x:R*Math.cos(f),y:R*Math.sin(f),wa:null,wb:null})}
 const nt=[];for(let k=0;k<4;k++){const f=k*Math.PI/2,c=Math.cos(f),s=Math.sin(f);nt.push({x:R*c,y:R*s,nx:c,ny:s,len:0.8,w:1})}return {poly:pts,notches:nt}}
function pieces(M,np,seam){const out=[],add=(name,o,q,extra)=>{const sa=seam>0?E.offsetPolygon(o.poly,seam):null;
  const nt=o.notches.map(n=>Object.assign({},n,{w:seam}));out.push({name,lbl:name,poly:o.poly,sa,notches:seam>0?nt:nt.map(n=>Object.assign(n,{w:0})),internal:[],quantity:q,ann:C.ann.replace('%n',q).replace('%t',q>2?C.lay2.replace('%n',q):C.lay),onFold:false,note:''})};
 // sens : on place le sommet des secteurs vers le haut ; la couture éventuelle (pièce unique) est au milieu du dos
 add(C.cr,circle(M.A/2),2);
 const fr1=np===1?[0.25,0.5,0.75]:[0.5],th1=M.th1/np,th3=M.th3/np;
 add(C.ca,sector(M.R1,M.R1-M.D,th1,fr1),2*np);
 add(C.bo,sector(M.R3+M.EB,M.R3,th3,fr1),2*np);
 return out}
function section(M){ // demi-coupe en cm, même style que l'aperçu du béret : contour fin, axe et niveau de la tête en pointillés
 const H=M.H,X=M.Cd/2,rd=Math.PI/180;
 const f=(x,y,s)=>(s*x).toFixed(2)+','+(-y).toFixed(2),pts=s=>f(0,H,s)+' '+f(M.A/2,H,s)+' '+f(M.B/2,0,s)+' '+f(M.Cd/2,-M.drop,s);
 const st='fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" vector-effect="non-scaling-stroke"',ds='fill="none" stroke="var(--fold)" stroke-width="1" stroke-dasharray="5 4" vector-effect="non-scaling-stroke"';
 const K=Math.min(1,M.Cd/26),nb=v=>String(r2(v)).replace('.',C.dec),FS=1.05*K;
 const txt=(x,y,s,a,rot)=>'<text x="'+x.toFixed(2)+'" y="'+y.toFixed(2)+'" font-size="'+FS+'" text-anchor="'+(a||'start')+'" fill="currentColor" stroke="var(--card)" stroke-width="'+(.45*K).toFixed(2)+'" paint-order="stroke"'+(rot?' transform="rotate('+rot.toFixed(1)+' '+x.toFixed(2)+' '+y.toFixed(2)+')"':'')+'>'+s+'</text>';
 let o='<polyline points="'+pts(1)+'" '+st+'/><polyline points="'+pts(-1)+'" '+st+'/>';
 o+='<line x1="0" y1="'+(-H-K).toFixed(2)+'" x2="0" y2="'+(M.drop+K).toFixed(2)+'" '+ds+'/><line x1="'+(-M.B/2).toFixed(2)+'" y1="0" x2="'+(M.B/2).toFixed(2)+'" y2="0" '+st+'/><line x1="'+(-M.Cd/2).toFixed(2)+'" y1="'+M.drop.toFixed(2)+'" x2="'+(M.Cd/2).toFixed(2)+'" y2="'+M.drop.toFixed(2)+'" '+st+'/>';
 const C1=[M.A/2,-H],B0=[M.B/2,0],E0=[M.Cd/2,M.drop];
 const along=(p,q,off0,label)=>{const off=off0*K;const dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy)||1;let ang=Math.atan2(dy,dx)/rd;if(ang>90||ang<-90)ang+=180;return txt((p[0]+q[0])/2+off*dy/l,(p[1]+q[1])/2-off*dx/l+FS/3,label,'middle',ang)};
 o+=txt(M.A/4,-H-0.7*K,C.cr,'middle')+along(C1,B0,1.1,C.ca+' '+nb(M.D)+' cm')+along(B0,E0,-1.1,C.bo+' '+nb(M.EB)+' cm');
 const ra=2.4*K,rb=3.2*K,ar=(r,t1,t2)=>{const g=t=>(B0[0]+r*Math.cos(t)).toFixed(2)+','+(B0[1]-r*Math.sin(t)).toFixed(2);return '<path d="M'+g(t1)+' A'+r+' '+r+' 0 0 '+(t2>t1?0:1)+' '+g(t2)+'" fill="none" stroke="currentColor" stroke-width="1" vector-effect="non-scaling-stroke"/>'};
 o+=ar(ra,Math.PI,Math.PI-M.a)+txt(B0[0]-ra-0.4*K,-0.5*K,nb(val('ANA'))+'°','end')+ar(rb,0,-M.b)+txt(B0[0]+rb+0.4*K,rb*Math.sin(M.b)/2+FS/2,nb(val('ANB'))+'°');
 o+=txt(0,FS*1.9,C.head+' ⌀ '+nb(M.B)+' cm','middle');
 const x0=-X-2.5*K,x1=X+5*K,y0=-H-2.2*K,y1=M.drop+3.2*K;
 $('sec').setAttribute('viewBox',x0.toFixed(2)+' '+y0.toFixed(2)+' '+(x1-x0).toFixed(2)+' '+(y1-y0).toFixed(2));$('sec').innerHTML=o}
function draw(){labels3();const bad=check();if(showErrors(bad)){$('msg').textContent=C.err_fix;$('dl').disabled=$('dl1').disabled=true;return null}
 const M=model();if(!ok(M)){$('msg').textContent=C.err_bad;$('dl').disabled=$('dl1').disabled=true;return null}
 $('msg').textContent='';$('dl').disabled=$('dl1').disabled=false;h3d(M);
 const np=+document.querySelector('input[name=np]:checked').value,ps=pieces(M,np,val('seam'));
 let x=0,y=0,rowH=0,out='',W=100;const G=3;
 ps.forEach(p=>{const b=E.bbox(p.sa||p.poly);if(x>0&&x+b.w>W){x=0;y+=rowH+G;rowH=0}const dx=x-b.x0,dy=y-b.y0,P=a=>a.map(q=>(q.x+dx).toFixed(2)+','+(q.y+dy).toFixed(2)).join(' ');
  out+='<polygon points="'+P(p.poly)+'" fill="none" stroke="currentColor" stroke-width="1.5" vector-effect="non-scaling-stroke"/>';
  if(p.sa)out+='<polygon points="'+P(p.sa)+'" fill="none" stroke="var(--cut)" stroke-width="2" vector-effect="non-scaling-stroke"/>';
  p.notches.forEach(n=>{out+='<line x1="'+(n.x+dx).toFixed(2)+'" y1="'+(n.y+dy).toFixed(2)+'" x2="'+(n.x-n.nx*n.len+dx).toFixed(2)+'" y2="'+(n.y-n.ny*n.len+dy).toFixed(2)+'" stroke="currentColor" stroke-width="1.5" vector-effect="non-scaling-stroke"/>'});
  out+='<text x="'+(x+b.w/2).toFixed(1)+'" y="'+(y+b.h+2.4).toFixed(1)+'" font-size="'+Math.min(2.4,Math.max(1.1,b.w/4.6)).toFixed(2)+'" text-anchor="middle" fill="currentColor">'+p.name+'</text>';
  const two=np===2&&(p.name===C.ca||p.name===C.bo);   // note 83 : en 2 parties, « × 2 » sous Calotte et Bord (rien en 1 partie)
  if(two)out+='<text x="'+(x+b.w/2).toFixed(1)+'" y="'+(y+b.h+2.4+6.6).toFixed(1)+'" font-size="6" font-weight="700" text-anchor="middle" fill="var(--fu,#a35a40)">× 2</text>';
  x+=b.w+G;rowH=Math.max(rowH,b.h+(two?11:4))});
 $('prev').setAttribute('viewBox','-1 -1 '+(W+2)+' '+(y+rowH+2).toFixed(1));$('prev').innerHTML=out;return {M,ps,np}}
function build(single){const r=draw();if(!r)return;
 let m=val('meas');if(Math.abs(m-50)<0.2)m=50;const sc=(!single&&m>=40&&m<=60)?50/m:1;
 const d=new Date(),dt=String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0')+'/'+d.getFullYear();
 const M=r.M,info=C.fields.map(q=>q[1].toLowerCase()+' '+dec(r2(val(q[0])))+(q[2]==='°'?'°':q[2]?' '+q[2]:'')).join(', ');
 const res=PatternPDF.build(r.ps,{title:single?C.pdf1:C.pdf,lines:[info],scale:sc,date:dt,single:single,recap:{title:C.title,params:[[C.rdim,info]],mode:'auto'}});window.PRINT.done(res,single);
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([res.bytes],{type:'application/pdf'}));a.download=single?C.file1:C.file;a.click()}
function labels3(){const I=window.UNITS&&UNITS.mode()==='in';document.querySelectorAll('.fld input[type=range]').forEach(r=>{const o=$('o_'+r.id.slice(2)),cm=/cm/.test(r.dataset.u||'');if(o)o.textContent=I&&cm?UNITS.fmtCm(r.value):dec(r.value)+(r.dataset.u||'');const h=$('h_'+r.id.slice(2));if(h&&cm){if(h.dataset.o===undefined)h.dataset.o=h.innerHTML;h.innerHTML=I?UNITS.conv(h.dataset.o):h.dataset.o}})}document.addEventListener('unitschange',labels3);
function dim3d(b){document.querySelectorAll('.view3d .stage').forEach(e=>e.style.opacity=b?'.3':'')}
let RV=false,LM=null;
// note 83 : deux vues côte à côte (dessus +14°, dessous −14°), chapeau à échelle constante (tour de tête de référence 58 + aisance 2), cadre commun
function vues(M,v1,v2){
 const k=60/Math.PI/M.B,m={};
 ['A','B','Cd','H','drop'].forEach(n=>m[n]=M[n]*k);
 [[v1,14],[v2,-14]].forEach(([v,e])=>Chapeau3D.bob(v,m,{azim:18,elev:e,sansTete:true}));
 const b=[v1,v2].map(v=>v.getBBox());
 const h=Math.max(15,
  ...b.map(q=>Math.max(-q.x,q.x+q.width)+0.8),
  ...b.map(q=>-q.y/0.97+0.3),
  ...b.map(q=>(q.y+q.height)/0.6+0.3));
 [v1,v2].forEach(v=>v.setAttribute('viewBox',[-h,-0.97*h,2*h,1.57*h].map(n=>n.toFixed(2)).join(' ')));
}
function bobDims(){const e=document.getElementById('bobdims');if(!e||!LM||!(LM.A>0.5))return;let inch=false;try{const s=document.querySelector('select.units-sel');inch=s?s.value==='in':false}catch(x){}const k=inch?2.54:1,u=inch?'in':'cm',f=v=>(Math.round(v/k*10)/10).toFixed(1).replace('.','.'),a=f(LM.A),c=f(LM.Cd);e.textContent='Finished hat: crown \u00d8\u00a0'+a+'\u00a0'+u+' \u00b7 brim \u00d8\u00a0'+c+'\u00a0'+u}
document.addEventListener('unitschange',()=>setTimeout(bobDims,0));window.addEventListener('load',()=>{setTimeout(bobDims,400);setTimeout(bobDims,1500)});
function h3d(M){if(M)LM=M;bobDims();if(!LM||!(LM.A>0.5)||!window.Chapeau3D)return;try{vues(LM,$('bv1'),$('bv2'))}catch(e){}}
// note 83 : six formes de départ. Largeurs recalculées avec le tour de tête tant que la forme est active ; dès qu'on touche un curseur : personnalisé
const FORMES=[{"k": "classique", "DC": 9, "ANA": 76, "EB": 6.2, "ANB": 53}, {"k": "bas", "DC": 6.5, "ANA": 76, "EB": 4.5, "ANB": 45}, {"k": "soleil", "DC": 9, "ANA": 80, "EB": 9, "ANB": 30}, {"k": "cloche", "DC": 13, "ANA": 80, "EB": 4, "ANB": 60}, {"k": "abat-jour", "DC": 11, "ANA": 70, "EB": 9, "ANB": 60}, {"k": "etroit", "DC": 10, "ANA": 85, "EB": 2.5, "ANB": 45}];
const NOMS=["Classic bucket hat", "Low bucket hat", "Sun hat", "Cloche style", "Lampshade", "Narrow brim"],CUSTOM="custom";
const FK=['DC','ANA','EB','ANB'];
function formeVals(f,TT){return{DC:Math.min(15,Math.max(3,Math.round(f.DC*TT/58/0.5)*0.5)),ANA:f.ANA,EB:Math.min(9,Math.max(1.5,Math.round(f.EB*TT/58*10)/10)),ANB:f.ANB}}
let ACT='classique',dtm=null;
function ttOk(){const t=val('TT');return t>=20&&t<=62?t:58}
function fSync(){document.querySelectorAll('.wz-forme').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===ACT?'true':'false'))}
function fApply(k){const f=FORMES.find(x=>x.k===k);if(!f)return;const v=formeVals(f,ttOk());
 if(window.WZ_ARM)window.WZ_ARM();
 FK.forEach(id=>{const e=$('v_'+id);e.value=v[id];e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))});
 ACT=k;fSync()}
function fDeduce(){const TT=ttOk(),m=FORMES.find(f=>{const v=formeVals(f,TT);return FK.every(id=>Math.abs(val(id)-v[id])<1e-6)});ACT=m?m.k:null;fSync()}
document.addEventListener('input',e=>{const id=e.target&&e.target.id;if(!id)return;
 if(e.isTrusted||e.fromStepper){   // note 84 : les boutons − et + du tour de tête (stepper.js) valent une saisie
  if(id==='v_DC'||id==='v_ANA'||id==='v_EB'||id==='v_ANB'){ACT=null;fSync();return}
  if(id==='v_TT'&&ACT){const t=parseFloat(e.target.value);if(t>=20&&t<=62){const v=formeVals(FORMES.find(x=>x.k===ACT),t);$('v_DC').value=v.DC;$('v_EB').value=v.EB}}   // avant le redessin : les largeurs suivent le tour de tête
 }else if(id==='v_DC'||id==='v_ANA'||id==='v_EB'||id==='v_ANB'||id==='v_TT'){clearTimeout(dtm);dtm=setTimeout(fDeduce,0)}   // chargement, lien partagé, reprise : la forme se déduit des valeurs
},true);
function silh(f){const B=(58+2)/Math.PI/2,a=f.ANA*RAD,b=f.ANB*RAD,A=B-f.DC*Math.cos(a),Cc=B+f.EB*Math.cos(b),H=f.DC*Math.sin(a),z=f.EB*Math.sin(b),p=a=>a.map(q=>q[0].toFixed(2)+','+q[1].toFixed(2)).join(' ');
 return '<svg viewBox="-18 -13.5 36 22" aria-hidden="true" focusable="false"><polygon points="'+p([[-B,0],[B,0],[Cc,z],[-Cc,z]])+'" fill="#6d9fb0" stroke="#2f5867" stroke-width=".7" stroke-linejoin="round"/><polygon points="'+p([[-B,0],[-A,-H],[A,-H],[B,0]])+'" fill="#498195" stroke="#2f5867" stroke-width=".7" stroke-linejoin="round"/></svg>'}
window.HatFormes=function(box){box.innerHTML='';FORMES.forEach((f,i)=>{const b=document.createElement('button');b.type='button';b.className='wz-forme';b.dataset.k=f.k;b.setAttribute('aria-pressed',f.k===ACT?'true':'false');
 b.innerHTML=silh(f)+'<span>'+NOMS[i]+'</span>';b.addEventListener('click',()=>fApply(f.k));box.appendChild(b)})};
window.HAT_FORME=()=>{const i=FORMES.findIndex(f=>f.k===ACT);return i<0?CUSTOM:NOMS[i]};
{const q=new URLSearchParams(location.search).get('forme');   // lien « Créer ce chapeau » : la forme demandée remplace les réglages gardés dans le navigateur, mais pas le tour de tête
 if(q&&FORMES.some(f=>f.k===q))window.addEventListener('load',()=>setTimeout(()=>fApply(q),0));}
document.querySelectorAll('.fld input,#v_seam,input[name=np]').forEach(i=>i.addEventListener('input',draw));document.querySelectorAll('input[name=np]').forEach(i=>i.addEventListener('change',draw));
$('dl').onclick=()=>build(false);$('dl1').onclick=()=>build(true);fDeduce();draw();
})();
