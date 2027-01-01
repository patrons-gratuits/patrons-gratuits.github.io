(function(){const C={"dec": ",", "err_range": "Entre %a et %b%u.", "err_bad": "Cette combinaison de valeurs ne donne pas un patron réalisable\u00a0: modifiez les valeurs.", "err_fix": "Corrigez les valeurs signalées en rouge.", "err_hmin": "Trop bas avec ces réglages\u00a0: au moins %a cm, sinon les marges de couture se chevauchent aux extrémités du côté.", "hmin_txt": "Minimum avec ces réglages\u00a0: %a cm.", "err_diam": "Trop petit pour ce tour de tête\u00a0: au moins %a cm.", "main": "Tissu principal", "qty": "Couper %n", "fold_note": "plier en deux dans la longueur", "side_ann": "Couper 1 en tissu principal et 1 en doublure", "fab2": "Tissu principal et doublure", "n_top": "Dessus", "n_side": "Côté", "n_band1": "Bandeau", "n_band2a": "Bandeau principal", "n_band2b": "Bandeau secondaire", "sec": "Tissu secondaire (doublure ou autre)", "alt_note": "assembler les deux bandes sur une longueur", "m_dos": "dos", "m_long": "côté long", "m_devant": "devant", "m_court": "couture", "c_long": "côté long", "c_court": "côté court", "cdim": "Décalage {d} cm · débord du dessus\u00a0: {l} cm côté long, {c} cm côté court", "shift": "Décalage obtenu\u00a0: {d} cm (maximum possible\u00a0: {m} cm).", "title": "Béret basque", "rdim": "Dimensions", "pdf": "Béret basque - patron A4 1:1", "pdf1": "Béret basque - patron en une page 1:1", "file": "patron-beret-basque.pdf", "file1": "patron-beret-basque-une-page.pdf", "fields": [["M_TourTete", "Tour de tête", "cm", 43, 62], ["A_TourTete", "Aisance", "cm", 0, 4], ["P_Diametre", "Diamètre du béret", "cm", 22, 40], ["P_Hauteur", "Hauteur", "cm", 3, 8], ["P_Decalage", "Décalage", "%", 0, 80], ["P_HauteurBandeau", "Hauteur du bandeau", "cm", 2, 3.5]]};
const $=id=>document.getElementById(id),E=PatternEngine,dec=s=>String(s).replace('.',C.dec),r1=v=>Math.round(v*10)/10,r2=v=>Math.round(v*100)/100;
const val=n=>{const e=$('v_'+n);return e?parseFloat(e.value):NaN};
function check(){const m={};C.fields.forEach(([n,,u,lo,hi])=>{const v=val(n);if(!(v>=lo-1e-9&&v<=hi+1e-9))m[n]=C.err_range.replace('%a',dec(lo)).replace('%b',dec(hi)).replace('%u',u?' '+u:'')});
 const s=val('seam');if(!(s>=0&&s<=3))m.seam=C.err_range.replace('%a','0').replace('%b','3').replace('%u',' cm');
 if(!m.M_TourTete&&!m.A_TourTete&&!m.P_Diametre){const rr=(val('M_TourTete')+val('A_TourTete'))/(2*Math.PI);if(val('P_Diametre')/2-rr<1.5)m.P_Diametre=C.err_diam.replace('%a',dec(r1(2*rr+3)))}
 if(!Object.keys(m).length){const g=geom(),hm=Math.ceil(hmin(g)*10)/10,hh=$('h_hmin');if(hh)hh.textContent=(s=>window.UNITS&&UNITS.mode()==='in'?UNITS.conv(s):s)(C.hmin_txt.replace('%a',dec(hm)));
  if(g.H<hm-1e-9)m.P_Hauteur=C.err_hmin.replace('%a',dec(hm))}
 return m}
/* Hauteur minimale : quand le côté est trop plat, la pièce dépliée se referme presque sur elle-même
   et les marges de couture des deux bords droits se chevauchent. On cherche la plus petite hauteur
   pour laquelle les deux bandes de marge restent séparées (avec 2 mm de jeu) jusqu'au coin intérieur. */
function sideAngle(g,H,N){const A=[g.d/(1-g.k),0,-g.k*H/(1-g.k)];let phi=0,pv=null,pl=0,L0=0;
 for(let i=0;i<=N;i++){const t=2*Math.PI*i/N,v=[g.R*Math.cos(t)-A[0],g.R*Math.sin(t)-A[1],H-A[2]],L=Math.hypot(v[0],v[1],v[2]);
  if(pv)phi+=Math.acos(Math.max(-1,Math.min(1,(pv[0]*v[0]+pv[1]*v[1]+pv[2]*v[2])/(pl*L))));if(i===0)L0=L;pv=v;pl=L}
 return {phi,lin:g.k*L0}}
function hOk(g,H){const w=g.seam,a=sideAngle(g,H,240),gap=2*Math.PI-a.phi,rho=a.lin-w;if(gap<=0||rho<=0)return false;if(gap>=Math.PI)return true;return rho*Math.sin(gap/2)>=w+0.2}
function hmin(g){if(hOk(g,0))return 0;let lo=0,hi=20;for(let i=0;i<30;i++){const m=(lo+hi)/2;if(hOk(g,m))hi=m;else lo=m}return hi}
function showErrors(m){document.querySelectorAll('.err').forEach(e=>e.textContent='');document.querySelectorAll('.row input').forEach(i=>i.classList.remove('bad'));
 Object.keys(m).forEach(k=>{const e=$('e_'+k),i=$('v_'+k);if(e)e.textContent=m[k];if(i)i.classList.add('bad')});return Object.keys(m).length>0}
/* Géométrie : cône tronqué oblique entre le bord du dessus (rayon R, hauteur H) et le tour de tête (rayon r, plan z=0),
   dont le centre est décalé de d. Les deux cercles étant parallèles, la surface est un cône oblique, développable exactement :
   on déplie les génératrices issues du sommet en cumulant l'angle réel entre deux génératrices voisines. */
function geom(){const T=val('M_TourTete')+val('A_TourTete'),r=T/(2*Math.PI),R=val('P_Diametre')/2,H=val('P_Hauteur'),pc=val('P_Decalage')/100,dmax=R-r,d=pc*dmax,k=r/R;
 return {T,r,R,H,pc,dmax,d,k,Hb:val('P_HauteurBandeau'),seam:val('seam')}}
function sidePoly(g,N){const A=[g.d/(1-g.k),0,-g.k*g.H/(1-g.k)],out=[],inn=[];let phi=0,pv=null,pl=0;
 for(let i=0;i<=N;i++){const t=2*Math.PI*i/N,v=[g.R*Math.cos(t)-A[0],g.R*Math.sin(t)-A[1],g.H-A[2]],L=Math.hypot(v[0],v[1],v[2]);
  if(pv){const c=(pv[0]*v[0]+pv[1]*v[1]+pv[2]*v[2])/(pl*L);phi+=Math.acos(Math.max(-1,Math.min(1,c)))}
  out.push({x:L*Math.cos(phi),y:-L*Math.sin(phi)});inn.push({x:g.k*L*Math.cos(phi),y:-g.k*L*Math.sin(phi)});pv=v;pl=L}
 return {out,inn,phi}}
function nrm(pts,i,away){const a=pts[Math.max(i-1,0)],b=pts[Math.min(i+1,pts.length-1)];let nx=b.y-a.y,ny=-(b.x-a.x);const l=Math.hypot(nx,ny)||1;nx/=l;ny/=l;
 const p=pts[i];if((nx*p.x+ny*p.y>0)!==away){nx=-nx;ny=-ny}return {nx,ny}}
const NL=0.6;
function pieces(g){const ps=[],N=360,w=g.seam;
 // dessus : disque ; repères à 0° (couture du côté, côté court), 90° (dos), 180° (côté long), 270° (devant)
 const cp=[];for(let i=0;i<180;i++){const t=2*Math.PI*i/180;cp.push({x:g.R*Math.cos(t),y:-g.R*Math.sin(t)})}
 const cn=[0,90,180,270].map(a=>{const t=a*Math.PI/180,x=g.R*Math.cos(t),y=-g.R*Math.sin(t);return {x,y,nx:Math.cos(t),ny:-Math.sin(t),len:NL,w}});
 const cm=[[0,C.m_court],[90,C.m_dos],[180,C.m_long],[270,C.m_devant]].map(([a,t])=>{const q=a*Math.PI/180,rr=g.R-2.2;return {x:rr*Math.cos(q),y:-rr*Math.sin(q),t}});
 ps.push({name:C.n_top,lbl:C.n_top,poly:cp,sa:w>0?E.offsetPolygon(cp,w):null,notches:cn,quantity:2,nograin:true,ann:C.side_ann,rfab:C.fab2,note:''});
 // côté : couture au point le plus étroit (0°), dans l'axe des deux centres
 const s=sidePoly(g,N),poly=s.out.concat(s.inn.slice().reverse()),sn=[],sm=[];
 [[90,C.m_dos],[180,C.m_long],[270,C.m_devant]].forEach(([a,t])=>{const i=Math.round(a/360*N),o=nrm(s.out,i,true),q=nrm(s.inn,i,false);
  sn.push({x:s.out[i].x,y:s.out[i].y,nx:o.nx,ny:o.ny,len:NL,w},{x:s.inn[i].x,y:s.inn[i].y,nx:q.nx,ny:q.ny,len:NL,w});
  sm.push({x:(s.out[i].x+s.inn[i].x)/2,y:(s.out[i].y+s.inn[i].y)/2,t})});
 ps.push({name:C.n_side,lbl:C.n_side,poly,sa:w>0?E.offsetPolygon(poly,w):null,notches:sn,quantity:2,nograin:true,ann:C.side_ann,rfab:C.fab2,note:''});
 // bandeau (deux bandes) : longueur = tour de tête + aisance + 2 cm (rempli) + 2 cm (extrémité sans pli) ;
 // quatre repères alignés sur ceux du côté (jonction, dos, côté long, devant), le premier repère (jonction) étant au rempli, à 2 cm de l'extrémité
 const L=g.T+4,Y0=2,qt=g.T/4,rep=[[0,C.m_court],[1,C.m_dos],[2,C.m_long],[3,C.m_devant],[4,C.m_court]];
 const band=(Wd,name,ann,fold,tab)=>{const bp=[{x:0,y:0},{x:Wd,y:0},{x:Wd,y:L},{x:0,y:L}],bn=[],ln=[[{x:0,y:2},{x:Wd,y:2}],[{x:0,y:Y0+g.T},{x:Wd,y:Y0+g.T}]],kd=[{},{color:'green'}];
  rep.forEach(([q])=>{const y=Y0+q*qt;bn.push({x:0,y,nx:-1,ny:0,len:NL,w},{x:Wd,y,nx:1,ny:0,len:NL,w})});
  if(tab){const xe=tab==='R'?Wd:0,sg=tab==='R'?1:-1;ln.push([{x:xe,y:Y0+2*qt-7},{x:xe,y:Y0+2*qt}]);kd.push({});
   if(w>0)[Y0+2*qt-7,Y0+2*qt].forEach(yy=>{ln.push([{x:xe,y:yy},{x:xe+sg*w,y:yy}]);kd.push({color:'darkRed'})})}
  if(fold){ln.unshift([{x:Wd/2,y:0},{x:Wd/2,y:L}]);kd.unshift({})}
  return {name,lbl:name,poly:bp,sa:tab==='R'?[{x:-w,y:0},{x:Wd+w,y:0},{x:Wd+w,y:Y0+2*qt-7},{x:Wd+2,y:Y0+2*qt-7},{x:Wd+2,y:Y0+2*qt},{x:Wd+w,y:Y0+2*qt},{x:Wd+w,y:L},{x:-w,y:L}]:tab==='L'?[{x:-w,y:0},{x:Wd+w,y:0},{x:Wd+w,y:L},{x:-w,y:L},{x:-w,y:Y0+2*qt},{x:-2,y:Y0+2*qt},{x:-2,y:Y0+2*qt-7},{x:-w,y:Y0+2*qt-7}]:(w>0?[{x:-w,y:0},{x:Wd+w,y:0},{x:Wd+w,y:L},{x:-w,y:L}]:null),notches:bn,internal:ln,internalKind:kd,quantity:1,nograin:true,ann,note:''}};
 ps.push(band(g.Hb,C.n_band2a,C.main+' - '+C.qty.replace('%n',1)+' - '+C.alt_note,false,'L'));
 ps.push(band(g.Hb,C.n_band2b,C.sec+' - '+C.qty.replace('%n',1)+' - '+C.alt_note,false,'R'));
 return ps}
function compute(){const bad=check();if(showErrors(bad)){const e=new Error('');e.fieldErrors=true;throw e}
 const g=geom(),ps=pieces(g);for(const p of ps)if(p.poly.some(q=>!isFinite(q.x+q.y)))throw new Error(C.err_bad);return {g,ps}}
function coupe(g){const s=$('coupe');if(!s||!window.drawCoupeBeret)return;drawCoupeBeret(s,{T:g.T,D:2*g.R,H:g.H,P:g.pc*100,Hb:g.Hb},{lang:'fr',compact:matchMedia('(max-width:599px)').matches,bare:matchMedia('(max-width:760px)').matches})}
matchMedia('(max-width:760px)').addEventListener('change',()=>{try{draw()}catch(e){}});
function prevSvg(ps){let x=0,y=0,rowH=0,out='',prevBd=false;const W=100,G=4,TX='font-size="2.2" fill="currentColor"';
 ps.forEach(p=>{const bd=p.name===C.n_band2a||p.name===C.n_band2b,rt=a=>bd?a.map(q=>({x:-q.y,y:q.x})):a,pl=rt(p.poly),sa=p.sa&&rt(p.sa),il=(p.internal||[]).map(rt),nt=(p.notches||[]).map(n=>bd?{x:-n.y,y:n.x,nx:-n.ny,ny:n.nx,w:n.w}:n);   /* note 87 : bandeaux à l'horizontale à l'écran seulement (le PDF garde l'orientation du programme) */
  const b=E.bbox(sa||pl),cw=Math.max(b.w,27);if(x>0&&(x+cw>W||bd||prevBd)){x=0;y+=rowH+G;rowH=0}prevBd=bd;const dx=x+(cw-b.w)/2-b.x0,dy=y-b.y0,P=a=>a.map(q=>(q.x+dx).toFixed(2)+','+(q.y+dy).toFixed(2)).join(' ');
  out+='<polygon points="'+P(pl)+'" fill="none" stroke="currentColor" stroke-width="1.5" vector-effect="non-scaling-stroke"/>';
  if(sa)out+='<polygon points="'+P(sa)+'" fill="none" stroke="var(--cut)" stroke-width="2" vector-effect="non-scaling-stroke"/>';
  il.forEach((l,i)=>{const ik=(p.internalKind||[])[i]||{},gr=ik.color==='green',rd=ik.color==='darkRed';out+='<polyline points="'+P(l)+'" fill="none" stroke="'+(gr?'#1a8c40':rd?'#b8392b':'var(--fold)')+'" stroke-width="1"'+((gr||rd)?'':' stroke-dasharray="5 4"')+' vector-effect="non-scaling-stroke"/>'});
  nt.forEach(n=>out+='<line x1="'+(n.x+dx).toFixed(2)+'" y1="'+(n.y+dy).toFixed(2)+'" x2="'+(n.x+dx+n.nx*n.w).toFixed(2)+'" y2="'+(n.y+dy+n.ny*n.w).toFixed(2)+'" stroke="currentColor" stroke-width="1.2" vector-effect="non-scaling-stroke"/>');
  const q=E.bbox(pl);out+='<text x="'+(x+cw/2).toFixed(1)+'" y="'+(y+b.h+3.2).toFixed(1)+'" font-size="2.4" font-weight="600" text-anchor="middle" fill="currentColor">'+p.name+' ×'+p.quantity+'</text>';
  out+='<text x="'+(x+cw/2).toFixed(1)+'" y="'+(y+b.h+6).toFixed(1)+'" text-anchor="middle" '+TX+'>'+dec(r1(q.w))+' × '+dec(r1(q.h))+' cm</text>';
  x+=cw+G;rowH=Math.max(rowH,b.h+7)});
 $('prev').setAttribute('viewBox','-1 -1 '+(W+2)+' '+(y+rowH+2).toFixed(1));$('prev').innerHTML=out}
function draw(){labels3();const sh=$('h_cm');let r;try{r=compute()}catch(e){$('msg').textContent=e.fieldErrors?C.err_fix:e.message;$('dl').disabled=$('dl1').disabled=true;$('prev').innerHTML='';dim3d(true);if(sh)sh.textContent='';return null}
 $('msg').textContent='';$('dl').disabled=$('dl1').disabled=false;if(sh)sh.textContent=C.shift.replace('{d}',dec(r1(r.g.d))).replace('{m}',dec(r1(r.g.dmax)));
 prevSvg(r.ps);coupe(r.g);h3d();return r}
function build(single){const d0=draw();if(!d0)return;let m=val('meas');if(Math.abs(m-50)<0.2)m=50;const sc=(!single&&m>=40&&m<=60)?50/m:1;
 const d=new Date(),dt=String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0')+'/'+d.getFullYear();
 const info=C.fields.map(q=>q[1].toLowerCase()+' '+dec(r2(val(q[0])))+(q[2]?' '+q[2]:'')+(q[0]==='P_Decalage'?' ('+dec(r1(d0.g.d))+' cm)':'')).join(', ');
 const ps=d0.ps.map(p=>Object.assign({},p));
 const res=PatternPDF.build(ps,{redLabel:'Rempli d’ouverture',title:single?C.pdf1:C.pdf,lines:[info],scale:sc,date:dt,single:single,recap:{title:C.title,params:[[C.rdim,info]],mode:'auto'}});window.PRINT.done(res,single);
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([res.bytes],{type:'application/pdf'}));a.download=single?C.file1:C.file;a.click()}
function labels3(){const I=window.UNITS&&UNITS.mode()==='in';document.querySelectorAll('.fld input[type=range]').forEach(r=>{const o=$('o_'+r.id.slice(2)),cm=/cm/.test(r.dataset.u||'');if(o)o.textContent=I&&cm?UNITS.fmtCm(r.value):dec(r.value)+(r.dataset.u||'');const h=$('h_'+r.id.slice(2));if(h&&cm){if(h.dataset.o===undefined)h.dataset.o=h.innerHTML;h.innerHTML=I?UNITS.conv(h.dataset.o):h.dataset.o}})}document.addEventListener('unitschange',labels3);
function dim3d(b){document.querySelectorAll('.view3d .stage').forEach(e=>e.style.opacity=b?'.3':'')}
const V3={az:0,el:-12,e0:-35,e1:50,nodrag:true};
function h3d(){if(!window.Chapeau3D)return;const r=(val('M_TourTete')+val('A_TourTete'))/(2*Math.PI),R=val('P_Diametre')/2,H=val('P_Hauteur');
 dim3d(false);try{Chapeau3D.beret($('v3'),{R:R,r:r,d:val('P_Decalage')/100*Math.max(0,R-r),H:H,dome:H*0.4,Hb:val('P_HauteurBandeau')*0.35},{elev:V3.el,azim:V3.az,bandeauInterne:true,sansTete:true,montrerBandeau:true,hbReel:val('P_HauteurBandeau'),couturePourtour:true,raccordTombe:true,bordSerre:0.25})}catch(e){}}
/* note 81 : le décalage s'affiche en cm (valeur obtenue), avec 0 cm et le maximum atteignable aux extrémités du curseur */
window.HAT_VAL={P_Decalage:()=>{const g=geom();return isFinite(g.d)?dec(r1(g.d))+' cm':''}};
window.HAT_SCALE={P_Decalage:()=>{const g=geom(),i=$('v_P_Decalage');if(!isFinite(g.dmax))return null;return ['0 cm',dec(r1(Math.max(0,g.dmax)*(parseFloat(i.max)||80)/100))+' cm']}};
Chapeau3DUI.bind('v3',V3,h3d);
document.querySelectorAll('.fld input,.fld select,#v_seam').forEach(i=>i.addEventListener('input',draw));$('dl').onclick=()=>build(false);$('dl1').onclick=()=>build(true);draw();
})();
