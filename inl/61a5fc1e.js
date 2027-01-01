(function(){const C={"hr": "Réglages", "hseam": "Marge de couture", "seam": "Marge de couture", "seamhint": "", "h1": "Béret à pétales", "sub": "Un béret traditionnel à pétales. 6 pétales pour une taille standard, 8 pour une taille XXL, pour femme, homme ou enfant, réversible ou non. Différents réglages de mon outil de conception s’offrent à vous pour composer un béret sur mesure, à la forme de votre choix.</p><p class='sub'>Un doute sur <a href='beret-styles.html#style'>le modèle</a> et ses <a href='beret-styles.html#options'>options / réglages</a>\u00a0? Consultez mon guide <a href='beret-styles.html'><b>Style du béret</b></a>.", "hcal": "Étalonnage d’impression", "cal": "Côté du carré de contrôle mesuré sur votre impression", "calh": "(laisser 50 si exact)", "caln": "Si votre imprimante réduit malgré « 100 % » (ex. carré de 48 mm), saisissez la valeur mesurée\u00a0: le PDF sera agrandi pour compenser.", "dl": "Télécharger le PDF A4", "dl1": "PDF d’une page pour vidéoprojection", "note1": "Toutes les pièces à l’échelle 1:1, ni découpage ni assemblage. Pour projection (avec Pattern Projector ou autre).", "pdf1": "Béret - patron en une page 1:1", "file1": "patron-beret-une-page.pdf", "print_": "Pour une impression ou une projection réussie, consultez <a href=\"imprimer.html\"><b>Impression et partage</b></a>.", "foot": "", "err_range": "Entre %a et %b%u.", "err_bad": "Cette combinaison de valeurs ne donne pas un patron réalisable\u00a0: modifiez les valeurs.", "err_fix": "Corrigez les valeurs signalées en rouge.", "hprof": "Aperçu du béret (coupe)", "cbold": "Aperçu schématique en coupe du béret, mis à jour avec vos mesures", "cdim": "Diamètre ≈ {d} cm · hauteur ≈ {h} cm", "names": {"Petale": "Pétale", "Ruban": "Bandeau"}, "rdim": "Dimensions", "npet": "Nombre de pétales", "npeth": "6 pour un béret classique, 8 pour un XXL", "npetl": "pétales", "lW": "Larg.", "lH": "Haut.", "lL": "Long.", "lA": "Pointe", "cotes": "Cotes en cm, mesurées sur la ligne de couture (sans la marge).", "title": "Béret", "pdf": "Béret - patron A4 1:1", "file": "patron-beret.pdf", "main": "Tissu principal", "qty": "Couper %n", "qtyf": "Couper %n, sur le pli du tissu", "dec": ",", "d6": [1.5, 2, 1.75], "d8": [1.75, 2.5, 2.1], "from": "de", "to": "à", "dtxt": "diamètre du béret mesuré sur le dessus plat, au niveau du bord\u00a0; plus il est grand, plus le béret est ample", "dlink": "reprendre la valeur conseillée ({v} cm)", "n_test": "Pétale test (tour de tête)", "test_ann": "Tissu principal et doublure - Couper %n dans chacun, à assembler en anneau pour essayer le tour de tête.", "n_band2a": "Bandeau principal", "n_band2b": "Bandeau secondaire", "sec": "Tissu secondaire (doublure ou autre)", "alt_note": "assembler les deux bandes sur une longueur", "fields": [["M_TourTete", "Tour de tête", "cm", 43, 62], ["Diam", "Diamètre du béret", "cm", 0, 0], ["A_TourTete", "Aisance", "cm", 1, 4], ["P_HauteurRuban", "Hauteur du bandeau", "cm", 2.5, 4.5], ["E_Carre", "Épaisseur du bord", "cm", 1, 3]]};
const $=id=>document.getElementById(id),D=window.BERET_DATA,E=PatternEngine,r2=v=>Math.round(v*100)/100,dec=s=>String(s).replace('.',C.dec);
const val=n=>{const e=$('v_'+n);return e?parseFloat(e.value):NaN};
const NP=()=>parseInt($('v_NbPet').value)||6,dr=()=>NP()===8?C.d8:C.d6;
const hd=()=>val('M_TourTete')/Math.PI;
function dbounds(){const r=dr(),h=hd();return [Math.ceil(r[0]*h-1e-9),Math.floor(r[1]*h+1e-9),Math.round(r[2]*h*2)/2]}
let dTouched=false;
function updD(force){const b=dbounds(),i=$('v_Diam'),h=$('h_Diam');if(!b.every(isFinite))return;i.min=Math.ceil(b[0]*10-1e-9)/10;i.max=Math.floor(b[1]*10+1e-9)/10;if(force||!dTouched){i.value=b[2];dTouched=false}
 if(h){h.textContent='('+C.from+' '+dec(b[0])+' '+C.to+' '+dec(b[1])+' cm) — '+C.dtxt;
  if(dTouched&&Math.abs(val('Diam')-b[2])>1e-9){const a=document.createElement('a');a.href='#';a.id='dreset';a.textContent=C.dlink.replace('{v}',dec(b[2]));h.appendChild(document.createTextNode(' · '));h.appendChild(a);a.onclick=e=>{e.preventDefault();updD(true);draw()}}}}
function check(){const m={};C.fields.forEach(([n,,u,lo0,hi0])=>{let lo=lo0,hi=hi0;if(n==='Diam'){const b=dbounds();lo=b[0];hi=b[1]}const v=val(n);if(!(v>=lo-1e-9&&v<=hi+1e-9))m[n]=C.err_range.replace('%a',dec(lo)).replace('%b',dec(hi)).replace('%u',u?' '+u:'')});
 const s=val('seam');if(!(s>=0&&s<=3))m.seam=C.err_range.replace('%a','0').replace('%b','3').replace('%u',' cm');return m}
function showErrors(m){document.querySelectorAll('.err').forEach(e=>e.textContent='');document.querySelectorAll('.row input').forEach(i=>i.classList.remove('bad'));
 Object.keys(m).forEach(k=>{const e=$('e_'+k),i=$('v_'+k);if(e)e.textContent=m[k];if(i)i.classList.add('bad')});return Object.keys(m).length>0}
function segX(a,b,c,d){const o=(p,q,r)=>(q.x-p.x)*(r.y-p.y)-(q.y-p.y)*(r.x-p.x);return o(a,b,c)*o(a,b,d)<-1e-9&&o(c,d,a)*o(c,d,b)<-1e-9}
function selfX(P){const n=P.length,st=Math.max(1,Math.floor(n/300)),q=[];for(let i=0;i<n;i+=st)q.push(P[i]);const m=q.length;for(let i=0;i<m;i++)for(let j=i+2;j<m;j++){if(i===0&&j===m-1)continue;if(segX(q[i],q[(i+1)%m],q[j],q[(j+1)%m]))return true}return false}
function bottomEdge(p){const n=p.poly.length;let ym=-1e9;p.poly.forEach(q=>{ym=Math.max(ym,q.y)});let best=0,bl=-1;for(let i=0;i<n;i++){const a=p.poly[i],b=p.poly[(i+1)%n];if(Math.abs(a.y-ym)<1e-6&&Math.abs(b.y-ym)<1e-6){const l=Math.hypot(b.x-a.x,b.y-a.y);if(l>bl){bl=l;best=i}}}return best}
const NL=0.6;
/* note 42 : « pétale test (tour de tête) » : la base du pétale, coupée droite à 4 cm de hauteur, avec une marge de couture de chaque côté. À couper autant de fois qu'il y a de pétales, dans le tissu principal et dans la doublure. */
function petaleTest(ov,seam,pt){const w=seam,H=4;if(!pt)return [];const ym=Math.max(...pt.poly.map(q=>q.y)),bx=pt.poly.filter(q=>q.y>ym-0.01).map(q=>q.x),Wb=Math.max(...bx)-Math.min(...bx);
 const poly=[{x:0,y:0},{x:Wb,y:0},{x:Wb,y:H},{x:0,y:H}],sa=[{x:-w,y:0},{x:Wb+w,y:0},{x:Wb+w,y:H},{x:-w,y:H}];
 return [{name:C.n_test,lbl:C.n_test,poly,sa,notches:[],internal:[],internalKind:[],quantity:ov['#NbPet'],nograin:true,ann:C.test_ann.replace('%n',ov['#NbPet']),note:'',band:true}]}
function bandes(ov,seam){const w=seam,T=ov['#M_TourTete']+ov['#A_TourTete'],Wd=ov['#P_HauteurRuban'],L=T+4,Y0=2;
 const mk=(name,ann,tab)=>{const bp=[{x:0,y:0},{x:Wd,y:0},{x:Wd,y:L},{x:0,y:L}],bn=[],ln=[[{x:0,y:Y0},{x:Wd,y:Y0}],[{x:0,y:Y0+T},{x:Wd,y:Y0+T}]],kd=[{},{color:'green'}],ym=Y0+T/2;
  [Y0,Y0+T].forEach(y=>bn.push({x:0,y,nx:-1,ny:0,len:NL,w},{x:Wd,y,nx:1,ny:0,len:NL,w}));
  /* rempli du milieu, pour fermer l'ouverture : 7 cm, d'un côté sur la bande principale, de l'autre sur la secondaire */
  const xe=tab==='R'?Wd:0,sg=tab==='R'?1:-1;ln.push([{x:xe,y:ym-7},{x:xe,y:ym}]);kd.push({});
  if(w>0)[ym-7,ym].forEach(yy=>{ln.push([{x:xe,y:yy},{x:xe+sg*w,y:yy}]);kd.push({color:'darkRed'})});
  const sa=tab==='R'?[{x:-w,y:0},{x:Wd+w,y:0},{x:Wd+w,y:ym-7},{x:Wd+2,y:ym-7},{x:Wd+2,y:ym},{x:Wd+w,y:ym},{x:Wd+w,y:L},{x:-w,y:L}]:[{x:-w,y:0},{x:Wd+w,y:0},{x:Wd+w,y:L},{x:-w,y:L},{x:-w,y:ym},{x:-2,y:ym},{x:-2,y:ym-7},{x:-w,y:ym-7}];
  return {name,lbl:name,poly:bp,sa,notches:bn,internal:ln,internalKind:kd,quantity:1,nograin:true,ann,note:'',band:true}};
 return [mk(C.n_band2a,C.main+' - '+C.qty.replace('%n',1)+' - '+C.alt_note,'L'),mk(C.n_band2b,C.sec+' - '+C.qty.replace('%n',1)+' - '+C.alt_note,'R')]}
function compute(){const bad=check();if(showErrors(bad)){const e=new Error('');e.fieldErrors=true;throw e}
 const ov={};C.fields.forEach(([n])=>{ov['#'+n]=val(n)});ov['#NbPet']=NP();ov['#P_Diametre']=ov['#Diam']/(ov['#M_TourTete']/Math.PI);const seam=val('seam');
 const raw=E.computePieces(E.computeBlock(D,0,ov),{seamWidth:seam}),ps=raw.filter(p=>p.name!=='Ruban').concat(petaleTest(ov,seam,raw.find(p=>p.name==='Petale'))).concat(bandes(ov,seam));
 for(const p of ps){if(p.poly.some(q=>!isFinite(q.x+q.y))||selfX(p.poly)||(p.sa&&selfX(p.sa)))throw new Error(C.err_bad)}return {ps,ov,seam}}
function prep(r){return r.ps.map(p=>{const nm=C.names[p.name]||p.name,q=p.name==='Petale'?NP():(p.quantity||1);return Object.assign({},p,{quantity:q,name:nm,lbl:nm,fold:p.onFold,foldEdge:p.onFold?bottomEdge(p):0,ann:p.band?p.ann:C.main+' - '+(p.onFold?C.qtyf:C.qty).replace('%n',q),note:''})})}
function coupe(ov){const EN=location.pathname.indexOf('/en/')>=0,LB=EN?{d:'Diameter',e:'Edge',b:'Headband'}:{d:'Diamètre',e:'Bord',b:'Bandeau'},num=v=>dec(Math.round(v*10)/10);
 const mob=window.matchMedia('(max-width:760px)').matches,rd=Math.PI/180,T=ov['#M_TourTete'],D=ov['#P_Diametre'],N=ov['#NbPet'],A=ov['#A_TourTete'],H=ov['#P_HauteurRuban'],Ec=ov['#E_Carre'];
 const L=(T/N+0.4)+A/N,r1=T/Math.PI/2,r2=r1*D,x11=L/2-r2*Math.PI/N,a10x=L/2+r2*Math.cos(89.9049*rd);
 const l1=Math.hypot(a10x-x11,r2*Math.sin(89.9049*rd)),l2=Math.hypot(x11,r2-r1);
 const pt=(p,l,a)=>[p[0]+l*Math.cos(a*rd),p[1]+l*Math.sin(a*rd)];
 const Bref=pt(pt(pt([0,0],l1,350),3,270),l2,190),b2y=Bref[1]-l2*Math.sin(190*rd)+2,b1y=b2y+Ec,sl=Math.asin(Math.max(.03,Math.min(.7,-b1y/l1)))/rd,dl=10-sl,
 B=[0,0],B1=pt(B,l1,360-sl),B2=pt(B1,Ec,270),B3=pt(B2,l2,190),B4=pt(B3,H-1,270);
 const k=Math.min(1,Ec/3),m=.4+.6*k,sx=r2/B1[0];
 const cs=[[B,pt(B,3.60236,2.70137),pt(B1,1.90631*m,147.157+dl),B1],[B1,pt(B1,1.00879*k,344.368+dl),pt(B2,0.839085*k,15.0837),B2],[B2,pt(B2,1.54746*m,207.129),pt(B3,1.33179,3.36957),B3]];
 let mx=0,my=0;cs.forEach(c=>{for(let i=0;i<=24;i++){const t=i/24,u=1-t,x=u*u*u*c[0][0]+3*u*u*t*c[1][0]+3*u*t*t*c[2][0]+t*t*t*c[3][0],y=u*u*u*c[0][1]+3*u*u*t*c[1][1]+3*u*t*t*c[2][1]+t*t*t*c[3][1];mx=Math.max(mx,x*sx);my=Math.max(my,y)}});
 /* note 88 : même style que la coupe du béret basque (galette #cd977f, bandeau #c1846c, contour #5e3426), mêmes unités (cm) que la 3D */
 const f=(p,s)=>(s*sx*p[0]).toFixed(2)+','+(-p[1]).toFixed(2),CO='#5e3426',AC='#b0533a',bw=B3[0]*sx,by=-B3[1],bh=H-1;
 const d='M'+f(B,1)+cs.map(c=>'C'+f(c[1],1)+' '+f(c[2],1)+' '+f(c[3],1)).join('')+'L'+f(B3,-1)+cs.slice().reverse().map(c=>'C'+f(c[2],-1)+' '+f(c[1],-1)+' '+f(c[0],-1)).join('')+'Z';
 const band='<rect x="'+(-bw).toFixed(2)+'" y="'+by.toFixed(2)+'" width="'+(2*bw).toFixed(2)+'" height="'+bh.toFixed(2)+'" fill="#c1846c" stroke="'+CO+'" stroke-width=".4" stroke-linejoin="round"/>';
 const body='<path d="'+d+'" fill="#cd977f" stroke="'+CO+'" stroke-width=".4" stroke-linejoin="round"/>';
 const bot=by+bh,sv=$('coupe');let o=band+body,vb;
 if(mob){vb=[-mx-.6,-my-.6,2*mx+1.2,my+bot+1.2]}   /* téléphone : silhouette seule, sans cotes, cadrée au plus près */
 else{const FS=1.6,tx=(x,y,s,a)=>'<text x="'+x.toFixed(2)+'" y="'+y.toFixed(2)+'" text-anchor="'+a+'" font-size="'+FS+'" font-weight="700" fill="'+AC+'" font-family="Arial, sans-serif">'+s+'</text>',
  ex=mx+.8,ey1=-B1[1],ey2=-B2[1],bx=bw+.8,cote=(x,y1,y2)=>'<path d="M'+(x-.4).toFixed(2)+','+y1.toFixed(2)+' h.8 M'+x.toFixed(2)+','+y1.toFixed(2)+' V'+y2.toFixed(2)+' M'+(x-.4).toFixed(2)+','+y2.toFixed(2)+' h.8" stroke="'+AC+'" stroke-width=".12" fill="none"/>';
  o+=tx(0,-my-1,LB.d+' '+num(ov['#Diam'])+' cm','middle')+cote(ex,ey1,ey2)+tx(ex+.9,(ey1+ey2)/2+FS*.35,LB.e+' '+num(Ec)+' cm','start')+cote(bx,by,bot)+tx(bx+.9,(by+bot)/2+FS*.35,LB.b+' '+num(H)+' cm','start');
  vb=[-mx-1,-my-3.2,2*mx+2+0,my+bot+4.4];
  const wide=Math.max(mx+.8+.9+FS*(EN?11:11)+.5,bw+.8+.9+FS*(EN?11:11)+.5);vb=[-mx-1,-my-3.2,Math.max(2*mx+2,mx+wide+1),my+bot+4.4]}
 sv.setAttribute('viewBox',vb.map(v=>v.toFixed(2)).join(' '));sv.innerHTML=o;sv.style.opacity='';sv.dataset.mx=mx.toFixed(3);sv.dataset.vx=vb[0].toFixed(3);sv.dataset.vw=vb[2].toFixed(3);fitCoupe()}
/* ordinateur : la coupe a la même échelle que la 3D (1 cm = même longueur), centrée sous le béret 3D et remontée d'environ 35 px */
function fitCoupe(){const sv=$('coupe'),v3=$('v3');if(!sv||!v3)return;if(window.matchMedia('(max-width:760px)').matches){sv.style.width=sv.style.marginLeft=sv.style.marginTop='';return}
 try{const m=v3.getScreenCTM(),vw=+sv.dataset.vw,vx=+sv.dataset.vx;if(!m||!vw||!isFinite(m.a)||m.a<=0)return;const par=sv.parentNode,pr=par.getBoundingClientRect(),pl=pr.left+(parseFloat(getComputedStyle(par).paddingLeft)||0);
  sv.style.width=(vw*m.a).toFixed(1)+'px';sv.style.flex='none';sv.style.marginLeft=(m.e+vx*m.a-pl).toFixed(1)+'px';sv.style.marginRight='0';sv.style.marginTop='-35px'}catch(e){}}
const r2s=v=>Math.round(v*10)/10;
function draw(){labels3();let r;try{r=compute()}catch(e){$('msg').textContent=e.fieldErrors?C.err_fix:e.message;$('dl').disabled=$('dl1').disabled=true;$('prev').innerHTML='';dim3d(true);return null}
 $('msg').textContent='';$('dl').disabled=$('dl1').disabled=false;const ps=prep(r);let x=0,y=0,rowH=0,out='',W=100,Wv=100,bandX=-1,bandY=0,afterBand=false,petBot=0;const G=3,BM=8.5,TX='font-size="2.2" fill="currentColor"';
 const nb=v=>dec(r2(v));
 const ord=[...ps.filter(p=>!p.band),...ps.filter(p=>p.band&&(p.name===C.n_band2a||p.name===C.n_band2b)),...ps.filter(p=>p.band&&p.name!==C.n_band2a&&p.name!==C.n_band2b)];   /* note 88 : bandeaux à droite du pétale, pétale test dessous */
 ord.forEach(p=>{const bd=p.name===C.n_band2a||p.name===C.n_band2b,rt=a=>bd?a.map(q=>({x:-q.y,y:q.x})):a,pl=rt(p.poly),sa=p.sa&&rt(p.sa),il=(p.internal||[]).map(rt);   /* note 87 : bandeaux à l'horizontale à l'écran seulement (le PDF ne change pas) */
  const b=E.bbox(sa||pl),q=E.bbox(pl);const sh=q.h<10,LM=sh?15:(p.band?11:5);let sx0=x,sy0=y;if(bd){if(bandX<0){bandX=x;bandY=y}x=bandX;y=bandY}else if(afterBand){const bot=y+rowH;x=0;y=petBot+G;rowH=bot-y;afterBand=false;sx0=x;sy0=y}   /* le pétale test se range sous le pétale, dans le vide à gauche des bandeaux */else if(x>0&&x+LM+b.w>W){x=0;y+=rowH+G;rowH=0;sx0=x;sy0=y}const dx=x+LM-b.x0,dy=y-b.y0,P=a=>a.map(q=>(q.x+dx).toFixed(2)+','+(q.y+dy).toFixed(2)).join(' ');
  out+='<polygon points="'+P(pl)+'" fill="none" stroke="currentColor" stroke-width="1.5" vector-effect="non-scaling-stroke"/>';
  if(sa)out+='<polygon points="'+P(sa)+'" fill="none" stroke="var(--cut)" stroke-width="2" vector-effect="non-scaling-stroke"/>';
  il.forEach(l=>out+='<polyline points="'+P(l)+'" fill="none" stroke="var(--fold)" stroke-width="1" stroke-dasharray="5 4" vector-effect="non-scaling-stroke"/>');
  const L='stroke="currentColor" stroke-width=".8" vector-effect="non-scaling-stroke" opacity=".7"';
  const x0=q.x0+dx,x1=x0+q.w,y0=q.y0+dy,y1=y0+q.h,yb=y+b.h+1.8,xl=sh?x+LM-2.2:x+1.2;
  out+='<line x1="'+x0.toFixed(2)+'" y1="'+yb.toFixed(2)+'" x2="'+x1.toFixed(2)+'" y2="'+yb.toFixed(2)+'" '+L+'/><line x1="'+x0.toFixed(2)+'" y1="'+(yb-.8).toFixed(2)+'" x2="'+x0.toFixed(2)+'" y2="'+(yb+.8).toFixed(2)+'" '+L+'/><line x1="'+x1.toFixed(2)+'" y1="'+(yb-.8).toFixed(2)+'" x2="'+x1.toFixed(2)+'" y2="'+(yb+.8).toFixed(2)+'" '+L+'/>';
  out+='<text x="'+((x0+x1)/2).toFixed(2)+'" y="'+(yb+2.8).toFixed(2)+'" text-anchor="middle" '+TX+'>'+(bd?C.lL:C.lW)+' '+nb(q.w)+' cm</text>';
  out+='<line x1="'+xl.toFixed(2)+'" y1="'+y0.toFixed(2)+'" x2="'+xl.toFixed(2)+'" y2="'+y1.toFixed(2)+'" '+L+'/><line x1="'+(xl-.8).toFixed(2)+'" y1="'+y0.toFixed(2)+'" x2="'+(xl+.8).toFixed(2)+'" y2="'+y0.toFixed(2)+'" '+L+'/><line x1="'+(xl-.8).toFixed(2)+'" y1="'+y1.toFixed(2)+'" x2="'+(xl+.8).toFixed(2)+'" y2="'+y1.toFixed(2)+'" '+L+'/>';
  const ty=(y0+y1)/2;out+=(sh?'<text x="'+(xl-1.2).toFixed(2)+'" y="'+(ty+.8).toFixed(2)+'" text-anchor="end" '+TX+'>':'<text x="'+(xl-.6).toFixed(2)+'" y="'+ty.toFixed(2)+'" text-anchor="middle" transform="rotate(-90 '+(xl-.6).toFixed(2)+' '+ty.toFixed(2)+')" '+TX+'>')+(bd?C.lW:(p.band?C.lL:C.lH))+' '+nb(q.h)+' cm</text>';
  {const lx=(x+LM+b.w/2).toFixed(1),ly=(y+b.h+BM-.4).toFixed(1),sp=bd?p.name.indexOf(' '):-1,t1=sp>0?p.name.slice(0,sp):p.name+' ×'+(p.quantity||1),t2=sp>0?p.name.slice(sp+1)+' ×'+(p.quantity||1):'';
   if(!p.band){const vx=(x+LM+b.w+3.4).toFixed(1),vy=(y+b.h/2).toFixed(1);out+='<text x="'+vx+'" y="'+vy+'" font-size="2.4" font-weight="600" text-anchor="middle" fill="currentColor" transform="rotate(90 '+vx+' '+vy+')">'+t1+'</text>'}   /* note 88 : légende du pétale sur le côté (gain de hauteur) */
   else if(!bd){const sx=(x+LM+b.w+3).toFixed(1),sy=(y+b.h/2-.6).toFixed(1),k=p.name.indexOf(' ('),l1=k>0?p.name.slice(0,k):p.name+' ×'+(p.quantity||1),l2=k>0?p.name.slice(k+1)+' ×'+(p.quantity||1):'';out+='<text x="'+sx+'" y="'+sy+'" font-size="2.4" font-weight="600" text-anchor="start" fill="currentColor">'+l1+(l2?'<tspan x="'+sx+'" dy="2.9">'+l2+'</tspan>':'')+'</text>'}   /* légende du pétale test sur le côté */
   else out+='<text x="'+lx+'" y="'+ly+'" font-size="2.4" font-weight="600" text-anchor="middle" fill="currentColor">'+t1+(t2?'<tspan x="'+lx+'" dy="2.7">'+t2+'</tspan>':'')+'</text>'}
  if(bd){Wv=Math.max(Wv,x+LM+b.w);bandY=y+b.h+BM+1+3+G;rowH=Math.max(rowH,bandY-G-sy0);x=sx0;y=sy0;afterBand=true}else{if(!p.band)petBot=y+b.h+6;x+=LM+b.w+G+(p.band?0:5);rowH=Math.max(rowH,b.h+6)}});
 $('prev').setAttribute('viewBox','-1 -1 '+(Wv+2)+' '+(y+rowH+2).toFixed(1));$('prev').innerHTML=out;coupe(r.ov);h3dSoon();return {r,ps}}
function build(single){const d0=draw();if(!d0)return;let m=val('meas');if(Math.abs(m-50)<0.2)m=50;const sc=(!single&&m>=40&&m<=60)?50/m:1;
 const d=new Date(),dt=String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0')+'/'+d.getFullYear();
 const info=C.fields.map(q=>q[1].toLowerCase()+' '+dec(r2(val(q[0])))+(q[2]?' '+q[2]:'')).join(', ')+', '+C.npetl+' '+NP();
 const res=PatternPDF.build(d0.ps,{redLabel:'Rempli d’ouverture',title:single?C.pdf1:C.pdf,lines:[info],scale:sc,date:dt,single:single,recap:{title:C.title,params:[[C.rdim,info]],mode:'auto'}});window.PRINT.done(res,single);
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([res.bytes],{type:'application/pdf'}));a.download=single?C.file1:C.file;a.click()}
function labels3(){const I=window.UNITS&&UNITS.mode()==='in';document.querySelectorAll('.fld input[type=range]').forEach(r=>{const o=$('o_'+r.id.slice(2)),cm=/cm/.test(r.dataset.u||'');if(o)o.textContent=I&&cm?UNITS.fmtCm(r.value):dec(r.value)+(r.dataset.u||'');const h=$('h_'+r.id.slice(2));if(h&&cm){if(h.dataset.o===undefined)h.dataset.o=h.innerHTML;h.innerHTML=I?UNITS.conv(h.dataset.o):h.dataset.o}})}document.addEventListener('unitschange',labels3);
function dim3d(b){document.querySelectorAll('.view3d .stage').forEach(e=>e.style.opacity=b?'.3':'')}
const V3={az:0,el:8,e0:-35,e1:50,nodrag:true};
function h3d(){if(!window.Chapeau3D)return;const P={R:val('Diam')/2,r:(val('M_TourTete')+val('A_TourTete'))/(2*Math.PI),d:0,H:2.5+val('E_Carre'),dome:4.2,arrondi:1,Hb:val('P_HauteurRuban'),E:val('E_Carre'),petales:NP()};
 dim3d(false);[['v3',V3.az]].forEach(q=>{try{Chapeau3D.beret($(q[0]),P,{sansTete:true,opaque:true,dessousClair:true,demiCercle:true,elev:V3.el,azim:q[1],alterne:['#c1846c','#e8dcc4'],bouton:'#c1846c',boutonD:3,rapide:Chapeau3DUI.fast})}catch(e){}});fitCoupe()}
window.HatReset=()=>{dTouched=false;updD(true);draw()};   /* note 81 : le diamètre par défaut dépend du tour de tête */
Chapeau3DUI.bind('v3',V3,h3d);window.addEventListener('resize',fitCoupe);window.matchMedia('(max-width:760px)').addEventListener('change',()=>{try{draw()}catch(e){}});
/* à chaque réglage, aperçu allégé tout de suite (le tissu écossais est lourd, surtout sur téléphone), aperçu complet quand la saisie s'arrête */
let H3T=null,H3F=true;
function h3dSoon(){if(H3F){H3F=false;h3d();return}Chapeau3DUI.fast=true;try{h3d()}finally{Chapeau3DUI.fast=false}clearTimeout(H3T);H3T=setTimeout(h3d,300)}
document.querySelectorAll('.fld input,#v_seam').forEach(i=>i.addEventListener('input',()=>{if(i.id==='v_Diam')dTouched=true;if(i.id==='v_Diam'||i.id==='v_M_TourTete')updD();draw()}));$('v_NbPet').addEventListener('change',()=>{updD();draw()});$('dl').onclick=()=>build(false);$('dl1').onclick=()=>build(true);updD();draw();
})();
