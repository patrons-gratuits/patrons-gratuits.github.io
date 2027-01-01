{
const gc=()=>{try{window.goatcounter?.count?.({path:'machine-a-nerfs-partie',title:'Machine à nerfs : partie commencée',event:true})}catch{}};
const $=i=>document.getElementById(i),jeu=$('jeu'),cv=$('scene'),c=cv.getContext('2d'),TAU=Math.PI*2;
const calme=matchMedia('(prefers-reduced-motion:reduce)').matches;
const lire=(k,d)=>{try{return localStorage.getItem(k)??d}catch{return d}},ecrire=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
// scores à atteindre pour une, deux et trois étoiles
const BUTS=[[15e3,35e3,65e3],[3e4,6e4,11e4],[45e3,75e3,13e4],[1e5,15e4,2e5],[15e4,26e4,4e5],[1e5,17e4,24e4]];
const COUPS={
 plume:{nom:'Plumeau',v:.7,f:1.9,pts:50,av:.1,ret:.2,mots:['GUILI\u00a0!','ATCHOUM\u00a0!','HI HI\u00a0!']},
 claque:{nom:'Ruban',v:.6,f:5.6,pts:100,av:.15,ret:.18,mots:['CLAC\u00a0!','SCHLAC\u00a0!','ZIP\u00a0!']},
 poing:{nom:'Coussin',v:.75,f:6.4,pts:100,av:.06,ret:.15,mots:['PIQUE\u00a0!','OUILLE\u00a0!','TOC\u00a0!']},
 pied:{nom:'Pédale',v:1.05,f:9.5,pts:250,av:.13,ret:.42,mots:['CHTONK\u00a0!','VROUM\u00a0!','TACATAC\u00a0!']},
 geant:{nom:'Fer',v:1.2,f:11,pts:400,av:.27,ret:.46,mots:['PSCHHH\u00a0!','KABOUM\u00a0!','REPASSÉE\u00a0!']},
 decoud:{nom:'Découd-vite',v:1,f:8,pts:300,av:.1,ret:.24,mots:['SCRIIITCH\u00a0!','CRAC\u00a0!','DÉCOUSUE\u00a0!']}};
const CLES=Object.keys(COUPS),NIV=[
 ['Canette vide','le plumeau',.75],['Fil cassé','le mètre ruban',.85],['Aiguille tordue','le coussin à épingles',1],['Bourrage','le coup de pédale',1.15],['Coup de chaud','le fer géant',1.3],['Tout à découdre','le découd-vite',1.5]].map(([nom,neuf,vit],i)=>({nom,neuf,vit,but:BUTS[i]}));
let e={score:0,coup:'claque',son:lire('mn-son','1')!=='0',cible:'ballon',voix:'vrai'},record=+lire('mn-record',0)||0;
let W=400,H=700,k=1,fond,rire=false,combo=0,tCombo=0,nb=0,ko=0,touche=0,cote=1,secousse=0,cligne=0,eclat=0,msg='',tMsg=0,duel=null,suite=0,dernier=0,palier=10000;
const av_=()=>duel?.type==='aventure',vit=()=>av_()?NIV[duel.niv].vit:1;
let th=.12,om=0,sq=0,sv=0,T=0;
const membres={'-1':null,'1':null},parts=[],mots=[];
const base=()=>({x:200,y:H-175}),L=()=>Math.min(300,base().y-250);
const tete=()=>({x:200+Math.sin(th)*60+Math.sin(th*.34)*150,y:H-178-165,r:116});
const sac=()=>e.cible==='sac',axe=u=>{const b=base(),l=L()+45;return{x:b.x+Math.sin(th)*l*u**1.3,y:b.y+8-l*u*Math.cos(th*.8),r:66}};
const haut=m=>m?.c==='pied'?(m.bas?.36:.6):.7,cible=m=>sac()?axe(haut(m)):tete();let uTouche=.7;

/* ---------- sons fabriqués, sans fichier ---------- */
let A,sortie,bruit,vol=1;
function audio(){
 if(!e.son)return;
 try{if(!A){try{navigator.audioSession.type='playback'}catch{}A=new(window.AudioContext||webkitAudioContext)();const g=A.createDynamicsCompressor();sortie=A.createGain();sortie.gain.value=.75;sortie.connect(g);g.connect(A.destination);
  bruit=A.createBuffer(1,A.sampleRate,A.sampleRate);const d=bruit.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
 if(A.state!=='running')A.resume();preparer()}catch{}}
/* extraits enregistrés : décodés au premier son, silence de tête retiré */
const SONS=window.SONS||{},tampon={};let charge=false;
function debut(b){const d=b.getChannelData(0);let i=0;while(i<d.length&&Math.abs(d[i])<.015)i++;return i<d.length?Math.max(0,i/b.sampleRate-.004):0}
const decoder=a=>new Promise((ok,non)=>A.decodeAudioData(a,ok,non)).then(b=>({b,o:debut(b)}));
function preparer(){if(charge)return;charge=true;
 for(const k in SONS)decoder(Uint8Array.from(atob(SONS[k]),x=>x.charCodeAt(0)).buffer).then(x=>tampon[k]=x).catch(()=>{});}
function jouer(x,v=1,taux=1,max=0){if(typeof x==='string')x=tampon[x];if(!x||!pret())return null;const s=A.createBufferSource(),g=A.createGain(),t=A.currentTime,d=Math.min(max||9,x.b.duration-x.o);s.buffer=x.b;s.playbackRate.value=taux;g.gain.value=v*vol;
 if(max&&x.b.duration-x.o>max){g.gain.setValueAtTime(v*vol,t+(max-.15)/taux);g.gain.linearRampToValueAtTime(0,t+max/taux)}
 s.connect(g);g.connect(sortie);s.start(t,x.o,d);return{s,g,t}}
let voix_=null,sacCris=[],derW=-99,derT=-99;const vrai=()=>e.voix!=='toon',alea=()=>.95+Math.random()*.1;
// une seule voix à la fois : le nouveau cri coupe l'ancien en douceur
function parler(x,v=1,taux=1,max=0){if(voix_&&pret()){const t=A.currentTime;try{voix_.g.gain.cancelScheduledValues(t);voix_.g.gain.setTargetAtTime(0,t,.02);voix_.s.stop(t+.12)}catch{}}voix_=jouer(x,v,taux,max);return voix_}
function pioche(l){sacCris=sacCris.filter(x=>l.includes(x));if(!sacCris.length){const der=pioche.d;sacCris=[...l].sort(()=>Math.random()-.5);if(l.length>1&&sacCris[0]===der)sacCris.push(sacCris.shift())}return pioche.d=sacCris.shift()}
const ALT=['a1','a2','a3','a4','a5','argh'];
function crier(m,contre){
 if(!vrai())return cris[Math.random()*4|0]();
 if(voix_&&pret()&&!voix_.doux&&A.currentTime-voix_.t<(voix_.p||(m==='claque'?.3:.55)))return;
 if((m==='geant'||contre)&&T-derW>8){derW=T;return void parler('w',1.1)}
 if(contre&&T-derT>7&&Math.random()<.5){derT=T;return void parler('tiens',1)}
 parler(pioche(ALT),1,alea())}
const pret=()=>e.son&&A&&A.state==='running';
function env(v,t,d,a=.003){const g=A.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v*vol,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+d);g.connect(sortie);return g}
function note(f1,f2,d,v,type='sine',t=0){if(!pret())return;t+=A.currentTime;const o=A.createOscillator();o.type=type;o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(f2,t+d);o.connect(env(v,t,d));o.start(t);o.stop(t+d+.02)}
function souffle(type,f,q,d,v,t=0){if(!pret())return;t+=A.currentTime;const s=A.createBufferSource(),b=A.createBiquadFilter();s.buffer=bruit;b.type=type;b.frequency.value=f;b.Q.value=q;s.connect(b);b.connect(env(v,t,d,.001));s.start(t,Math.random()*.5,d+.05)}
function voix(h1,h2,d,a,b,v=.5,t=0){if(!pret())return;t+=A.currentTime;const o=A.createOscillator(),l=A.createOscillator(),lg=A.createGain(),g=env(v*3,t,d,.02);
 o.type='sawtooth';o.frequency.setValueAtTime(h1,t);o.frequency.exponentialRampToValueAtTime(h2,t+d);l.frequency.value=9;lg.gain.value=h1*.05;l.connect(lg);lg.connect(o.frequency);
 for(const i of[0,1]){const p=A.createBiquadFilter();p.type='bandpass';p.Q.value=7;p.frequency.setValueAtTime(a[i],t);p.frequency.linearRampToValueAtTime(b[i],t+d);o.connect(p);p.connect(g)}
 o.start(t);l.start(t);o.stop(t+d+.05);l.stop(t+d+.05)}
const AA=[850,1400],II=[330,2400],OU=[330,800],OO=[480,950];
const cris=[()=>voix(420,300,.34,AA,II),()=>voix(330,210,.3,OU,OO),()=>voix(520,390,.26,OO,OU),()=>voix(300,560,.32,AA,AA)];
const rires=(n=4)=>{for(let i=0;i<n;i++)voix(560-i*25,470-i*25,.09,II,AA,.3,i*.12)};
const pleurs=()=>{if(vrai()&&tampon.pleurs){parler('pleurs',1.1);if(voix_)voix_.p=2.8;return}for(let i=0;i<5;i++)voix(520-i*35,350-i*25,.27,OU,AA,.42,i*.3)};
const cloche=(f,t=0)=>{note(f,f*.995,.35,.16,'triangle',t);note(f*2.76,f*2.75,.18,.06,'sine',t)};
const fanfare=()=>[523,659,784,1047,784,1047,1319].forEach((f,i)=>{note(f,f,.13,.1,'square',i*.09);cloche(f*2,i*.09)});
function gong(f=430,v=1){ // partiels d'une cloche : les aigus s'éteignent vite, le grave résonne
 souffle('highpass',3800,.6,.03,1.6*v);souffle('bandpass',2400,2.5,.07,1.5*v);note(150,48,.16,.8*v);
 [[.5,1.5,.3],[1,1.25,.5],[1.19,1,.24],[1.5,.8,.2],[2,.75,.3],[2.76,.5,.26],[4.07,.3,.18],[5.43,.2,.14],[8.1,.1,.1]].forEach(([k,d,g])=>{note(f*k,f*k*.997,d,g*v);note(f*k*1.006,f*k*1.003,d*.9,g*v*.5)})}
function coupSon(m){
 if(m==='pied'){gong(405+Math.random()*60);return}
 if(m==='decoud'){note(2300,1700,.12,.35,'triangle');souffle('bandpass',1500,.9,.06,1.4);for(let i=0;i<9;i++)souffle('bandpass',1600+i*330,1.4,.035,1.5-i*.07,.04+i*.026);note(130,50,.14,.7);if(tampon.dech)jouer('dech',1.2,alea());return}
 if(m==='claque'&&vrai()&&tampon.fouet){if(lance){lance=false;return}jouer('fouet',1.25,1);return}
 if(m==='claque'){souffle('highpass',3500,.6,.07,.7);note(1800,300,.08,.25,'triangle')}
 if(m==='poing')note(820,1500,.09,.3,'triangle',.03);
 if(m==='geant'){if(vrai()&&tampon.train&&!parti)siffler();parti=false;souffle('highpass',2300,.4,1.15,1,.1);souffle('bandpass',5200,.6,.9,.9,.14)}
 if(vrai()&&tampon.poing&&m!=='plume'){
  if(m==='claque')jouer('c'+(Math.random()*8|0),1.1,alea());
  else if(m==='poing'){jouer('poing',1.2,alea());note(170,60,.12,.35)}
  else if(m==='gant'){jouer('gant',1.15,alea());note(140,45,.18,.5)}
  else if(m==='pied'){jouer('gant',1.2,.72*alea());jouer('poing',.7,.6);note(110,32,.3,.9)}
  else{jouer('gant',1.2,.5*alea());jouer('c3',.7,.6);note(90,24,.5,1.2);note(300,1300,.35,.12,'sine',.3)}
  return}
 if(m==='plume'){souffle('highpass',4200,.5,.16,.5);souffle('bandpass',6500,1,.1,.4,.08)}
 else if(m==='geant'){souffle('lowpass',700,.7,.35,2);note(95,24,.5,1.5);note(900,180,.4,.25,'triangle',.05);note(300,1300,.35,.16,'sine',.3)}
 else if(m==='claque'){souffle('bandpass',2300,.8,.09,1.6);souffle('highpass',4500,.5,.04,.8);note(320,120,.07,.4)}
 else if(m==='poing'){souffle('lowpass',1500,.8,.1,1.3);note(190,55,.16,1)}
 else if(m==='gant'){souffle('lowpass',650,.7,.13,1.5);note(150,42,.22,1.1)}
 else{souffle('lowpass',900,.7,.2,1.8);note(120,30,.35,1.4);note(260,90,.1,.5,'triangle')}}
// aiguille qui s'emballe : tintement, puis six claquements
let parti=false,sif=null;const siffler=()=>{if(sif){try{sif.g.gain.setTargetAtTime(0,A.currentTime,.02);sif.s.stop(A.currentTime+.12)}catch{}}sif=jouer('train',.9,1.08+Math.random()*.16)};
let derA=-1,jus=0,arcs=[];
const courtjus=(f=1)=>{if(vengeance>.7)return;if(tampon.arc0){let i;do i=Math.random()*3|0;while(i===derA);derA=i;jouer('arc'+i,2*Math.max(.6,f),alea());return}
 let t=.05;while(t<.5*f){const d=.02+Math.random()*.045;souffle('bandpass',1800+Math.random()*3800,.6,d,2.6,t);note(720+Math.random()*900,240,d,.55,'square',t);t+=d*.8+Math.random()*.05}note(1200,300,.12,.6,'sawtooth',.5*f)};
function etincelles(x,y,n,duree){jus=Math.max(jus,duree);for(let i=0;i<n;i++){const a=Math.random()*TAU,v=220+Math.random()*420;parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-160,t:.25+Math.random()*.4,r:4,k:'etincelle',a:0,f:['#fff','#ffe14d','#9fe8ff'][i%3]})}}
let lance=false,aig=null,derM=-1;
const moteur=(k,v,t=1)=>{if(aig){try{aig.g.gain.setTargetAtTime(0,A.currentTime,.015);aig.s.stop(A.currentTime+.1)}catch{}}aig=jouer(k,v,t)};
const tacatac=(d=.14)=>{if(tampon.m0){if(ko>.3||vengeance>.7)return;note(640,610,.4,.45,'triangle',.02);note(1490,1440,.25,.18,'sine',.02);let i;do i=Math.random()*4|0;while(i===derM);derM=i;return moteur('m'+i,1.25,1.02+Math.random()*.16+Math.min(.25,combo*.006))}note(640,610,.4,.5,'triangle',.02);note(1490,1440,.25,.2,'sine',.02);for(let i=0;i<6;i++){const t=d+i*.075;souffle('bandpass',i%2?2600:1700,.7,.05,2.2,t);note(i%2?210:150,90,.05,.75,'square',t)}};
const rebond=()=>{tacatac();if(sac()){note(105,72,.4,.8);note(150,240,.35,.2,'triangle',.04)}else note(210,330,.3,.2,'triangle',.05)};
function bruitage(m,contre){
 coupSon(m);rebond();cloche([784,880,988,1175,1319][combo%5]);if(contre){cloche(1568,.07);cloche(2093,.14)}
 if(m!=='plume'&&voix_?.doux)parler();
 if(m==='plume'&&vrai()&&tampon.rire){if(!voix_||A.currentTime-voix_.t>(voix_.p||1)){parler('rire',2.3,.96+Math.random()*.12);if(voix_){voix_.p=2.3;voix_.doux=true}}}
 else if((m==='claque'||m==='decoud')&&vrai()){const q=vol;setTimeout(()=>{vol=q;crier(m,contre);vol=1},m==='decoud'?520:110)}
 else if(m==='plume'){if(combo>8?combo%5===0:Math.random()<.35)rires(combo>8?9:4)}
 else if(m==='pied'||m==='geant'||Math.random()<.3+mult()*.06)crier(m,contre)}

/* ---------- règles ---------- */
const mult=()=>Math.min(9,1+(combo>>3));
function annonce(t,d=1.1){msg=t;tMsg=d;cligne=Math.max(cligne,d)}
function taper(s){
 audio();if(pause()||(duel&&duel.phase!=='jeu'))return;
 const m=membres[s];if(m){if(m.t<COUPS[m.c].av)impact(m);else if(COUPS[m.c].ret>.4&&m.t<COUPS[m.c].av+.16)return}
 if(e.coup==='claque'&&vrai()&&tampon.fouet){vol=Math.min(1.2,.75+.06*(mult()-1));jouer('fouet',1.25,1);vol=1;lance=true}
 if(e.coup==='geant'&&vrai()&&tampon.train){vol=Math.min(1.2,.85+.05*(mult()-1));siffler();vol=1;parti=true}
 membres[s]={s,c:e.coup,t:0,fait:false,bas:Math.random()<.5}}
function impact(m){
 if(m.fait)return;m.fait=true;m.t=Math.max(m.t,COUPS[m.c].av);
 const q=COUPS[m.c],d=-m.s,contre=om*d<(sac()?-1:-2.2)*vit()*(m.c==='plume'?.35:1),b=cible(m),f=q.f*(sac()?.42:1)*vit();suite=m.s===dernier?suite+1:0;dernier=m.s;rire=m.c==='plume';const usure=Math.max(.2,1-.25*suite);uTouche=haut(m);
 om=Math.max(-16,Math.min(16,om*.35+d*f*(contre?1.35:1)));sq=Math.max(sq,rire?.02:.1);sv+=Math.min(10,q.f)*(contre?1.5:1.1);
 touche=.38;cote=m.s;if(m.c==='decoud'||m.c==='geant'&&Math.random()<.5){etincelles(b.x+m.s*b.r*.8,b.y+10,m.c==='decoud'?16:10,.42);vol=m.c==='decoud'?1.05:.7;courtjus();vol=1}if(m.c==='decoud'){plaie=2.2;plaies.push([m.s<0?-98+Math.random()*14:84+Math.random()*16,-186+Math.random()*70,(Math.random()-.5)*1.2]);if(plaies.length>6)plaies.shift()}combo++;nb++;tCombo=1.2;secousse=calme?0:q.f*(contre?1.3:.8);
 const g=Math.round(q.pts*mult()*(contre?2:1)*usure/10)*10,av=e.score;e.score+=g;
 vol=Math.min(1.35,q.v*(.6+.06*(mult()-1))*(contre?1.3:1)*(av_()?.75+duel.niv*.07:1))*(vengeance>.7?.3:1);bruitage(m.c,contre);try{navigator.vibrate?.(Math.round(12+vol*45))}catch{}vol=1;
 const x=b.x+m.s*b.r*.9,y=b.y;
 for(let i=0;i<(m.c==='geant'?22:contre?13:rire?7:8);i++){const a=Math.random()*TAU,v=120+Math.random()*260;parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-80,t:.6,r:5+Math.random()*7,k:m.c==='decoud'?(i%3?'point':'duvet'):m.c==='geant'&&i%2?'vapeur':m.c==='plume'?'duvet':i%4===3?'etoile':'bouton',f:['#e23b2e','#1f9ad6','#ffe14d','#fff1d6'][i%4],a})}
 mots.push({x:Math.max(90,Math.min(310,x+m.s*15)),y:y-95-Math.random()*45,t:.65,s:usure<.6?'ALTERNEZ\u00a0!':contre?'CONTRE\u00a0!':q.mots[Math.random()*3|0],a:(Math.random()-.5)*.35,g,contre});if(mots.length>3)mots.shift();
 if(combo%40===0){e.score+=5000;ko=4.9;vengeance=2.1;annonce('VENGEANCE!',2.6);setTimeout(fanfare,1150);{const q=vol;vol=1;parler('vengeance',2.6);vol=q;if(voix_)voix_.p=1.7}setTimeout(pleurs,3900);if(tampon.mko)setTimeout(()=>{if(ko>0)moteur('mko',1,1.2)},1200)}
 else if(e.score>=palier){while(e.score>=palier)palier*=2;if(!av_()){annonce('BRAVO\u00a0!',1.4);fanfare()}}
 eclat=.12;
 if(av_()){const n=NIV[duel.niv].but.filter(x=>e.score>=x).length;if(n>duel.et){duel.et=n;annonce(['ETOILE\u00a0!','2 ETOILES','3 ETOILES'][n-1],1.4);cloche(1319);cloche(1568,.1);cloche(2093,.2)}}
 if(!duel&&e.score>record){record=e.score;ecrire('mn-record',record)}}

/* ---------- duel ---------- */
const svgE=n=>'<div class="et">'+[0,1,2].map(i=>`<svg viewBox="0 0 24 24"><path d="M12 1.8l3.1 6.7 7.2.9-5.3 5 1.4 7.2L12 18l-6.4 3.6L7 14.4l-5.3-5 7.2-.9z" fill="${i<n?'#ffcf2e':'#ffffff40'}" stroke="#170d19" stroke-width="1.8" stroke-linejoin="round"/></svg>`).join('')+'</div>';
let etoiles=[0,0,0,0,0,0];try{const v=JSON.parse(lire('mn-etoiles','[]'));if(v.length===7)v.splice(3,1);etoiles=etoiles.map((_,i)=>Math.max(0,Math.min(3,v[i]|0)))}catch{}
const fr=n=>n.toLocaleString('fr-FR'),ouvert=i=>i===0||etoiles[i-1]>0;let auClic=()=>{};
const noms=[1,2].map(i=>{const x=$('nom'+i);x.value=lire('mn-nom'+i,'');x.oninput=()=>ecrire('mn-nom'+i,x.value);x.onblur=()=>setTimeout(taille,300);x.onkeydown=v=>{if(v.key==='Enter')i===1?$('nom2').focus():x.blur()};return()=>x.value.trim()||'Joueur '+i});
function panneau(t,p,b,o={}){$('noms').hidden=!o.noms;$('gagne').innerHTML=o.et==null?'':svgE(o.et);$('titre').textContent=t;$('texte').textContent=p;$('partir').textContent=b;auClic=o.go||commencer;$('panneau').hidden=false}
function remise(){e.score=0;combo=0;ko=0;nb=0;suite=0;dernier=0;palier=10000;membres[-1]=membres[1]=null;mots.length=parts.length=0;msg='';tMsg=0}
function commencer(){document.activeElement?.blur?.();gc();if(duel.type==='duel')duel.n??=noms.map(f=>f());remise();duel.reste=duel.duree;duel.phase='jeu';$('panneau').hidden=true}
function menu(){
 let vu=false;$('niveaux').innerHTML=NIV.map((n,i)=>{const o=ouvert(i),x=o&&!etoiles[i]&&!vu;if(x)vu=true;return`<button id="n-${i}" ${o?'':'disabled'} class="${x?'suivant':''}">${i+1}. ${n.nom}${o?svgE(etoiles[i]):'<span class="et"><svg viewBox="0 0 24 24"><path d="M7 11V8a5 5 0 0110 0v3" fill="none" stroke="currentColor" stroke-width="3"/><rect x="4" y="11" width="16" height="11" rx="2" fill="currentColor"/></svg></span>'}</button>`}).join('');
 NIV.forEach((_,i)=>$('n-'+i).onclick=()=>{audio();niveau(i)});
 $('reprendre').hidden=!(duel?duel.phase==='jeu':nb>0);$('panneau').hidden=true;$('pmenu').hidden=false}
function niveau(i){
 const n=NIV[i];remise();duel={type:'aventure',niv:i,phase:'attente',duree:45,reste:45,et:0};e.coup=CLES[i];e.cible='ballon';th=.12;om=0;boutons();decor();$('pmenu').hidden=true;
 panneau('Niveau '+(i+1)+'\n'+n.nom,(etoiles[i]?'':'Nouveau\u00a0: '+n.neuf+'.\n')+'45 secondes, à partir du premier coup.\nPremière étoile à '+fr(n.but[0])+' points.','Frapper\u00a0!')}
function libre(){duel=null;gc();remise();boutons();decor();$('pmenu').hidden=$('panneau').hidden=true}
function lancerDuel(){remise();duel={type:'duel',j:1,phase:'attente',s:[0,0],duree:30,reste:30};boutons();decor();$('pmenu').hidden=true;
 panneau('Duel','30 secondes chacun, à partir du premier coup. Le joueur 1 commence, puis laisse la place au joueur 2.','Frapper\u00a0!',{noms:true})}
function finTour(){
 duel.phase='attente';
 if(av_()){
  const i=duel.niv,b=NIV[i].but,n=duel.et,neuf=n&&!etoiles[i]&&i<NIV.length-1;if(n>etoiles[i]){etoiles[i]=n;ecrire('mn-etoiles',JSON.stringify(etoiles))}
  if(n)fanfare();else pleurs();
  const t=fr(e.score)+' points.\n'+(n<3?(n?'Étoile suivante':'Première étoile')+' à '+fr(b[n])+'.':'Toutes les étoiles\u00a0!')+(neuf?'\nVous débloquez\u00a0: '+NIV[i+1].neuf+'.':'');
  if(n&&i<NIV.length-1)panneau('Niveau réussi\u00a0!',t,'Niveau suivant',{et:n,go:()=>niveau(i+1)});
  else panneau(n?'Quel défouloir\u00a0!':'Presque\u00a0!',t,'Rejouer',{et:n,go:()=>niveau(i)});return}
 duel.s[duel.j-1]=e.score;fanfare();
 if(duel.j===1){duel.j=2;panneau(duel.n[1]+', à vous\u00a0!','Score à battre\u00a0: '+fr(duel.s[0])+' points.','Frapper\u00a0!')}
 else{const[a,b]=duel.s;panneau(a===b?'Égalité\u00a0!':duel.n[a>b?0:1]+' gagne\u00a0!',duel.n[0]+' : '+fr(a)+' points\n'+duel.n[1]+' : '+fr(b)+' points','La revanche',{go:lancerDuel});setTimeout(pleurs,900)}}
$('partir').onclick=()=>{audio();auClic()};
for(const i of['quitter','menu'])$(i).onclick=()=>{audio();menu()};
$('libre').onclick=()=>{audio();libre()};$('duel').onclick=()=>{audio();lancerDuel()};$('reprendre').onclick=()=>$('pmenu').hidden=true;
$('coups').innerHTML=Object.entries(COUPS).map(([i,q])=>`<button id="c-${i}">${q.nom}</button>`).join('');
const boutons=()=>{CLES.forEach((i,n)=>{$('c-'+i).setAttribute('aria-pressed',i===e.coup);$('c-'+i).disabled=av_()&&n>duel.niv});$('b-sac').disabled=av_()&&duel.niv<4;$('sons').textContent=e.son?'Son\u00a0: oui':'Son\u00a0: non';for(const i of['ballon','sac'])$('b-'+i).setAttribute('aria-pressed',i===e.cible)};
const viser=i=>{e.cible=i;if(i==='sac')e.coup='pied';th=.12;om=0;boutons();audio()};$('b-ballon').onclick=()=>viser('ballon');$('b-sac').onclick=()=>viser('sac');
$('sons').onclick=()=>{e.son=!e.son;ecrire('mn-son',e.son?1:0);if(e.son){audio();setTimeout(()=>pret()&&cloche(988),60)}else A?.suspend();boutons()};
for(const i in COUPS)$('c-'+i).onclick=()=>{e.coup=i;boutons();audio();cloche2()};
const cloche2=()=>pret()&&cloche(988);
let doigt=-1e4;cv.addEventListener('mousedown',v=>{v.preventDefault();if(performance.now()-doigt<800)return;const r=cv.getBoundingClientRect();taper(v.clientX-r.left<r.width/2?-1:1)});
cv.addEventListener('pointerdown',v=>{if(v.pointerType==='mouse')return;doigt=performance.now();v.preventDefault();const r=cv.getBoundingClientRect();taper(v.clientX-r.left<r.width/2?-1:1)});
for(const x of['pointerup','touchend','click'])addEventListener(x,audio);
addEventListener('contextmenu',v=>v.preventDefault());
addEventListener('keydown',v=>{if(v.target.matches?.('input'))return;const q=/^(?:Digit|Numpad)([1-6])$/.exec(v.code);if(q&&!v.ctrlKey&&!v.altKey&&!v.metaKey){$('c-'+CLES[q[1]-1]).click();return}const s={ArrowLeft:-1,ArrowRight:1}[v.key];if(s&&!v.repeat){v.preventDefault();taper(s)}});

const photo=null,autocollant=()=>{};

/* ---------- dessin ---------- */
const N='#14100f';
function forme(f,rempl,ep=5){c.beginPath();f();if(rempl){c.fillStyle=rempl;c.fill()}if(ep){c.lineWidth=ep;c.strokeStyle=N;c.lineJoin=c.lineCap='round';c.stroke()}}
const rond=(x,y,a,b=a,r=0)=>c.ellipse(x,y,a,b,r,0,TAU);
function decor(){
 fond=document.createElement('canvas');fond.width=cv.width;fond.height=cv.height;const s=c,g=fond.getContext('2d');g.scale(k,k);
 const sol=H-222;let q=g.createLinearGradient(0,0,0,sol);q.addColorStop(0,'#c4606a');q.addColorStop(1,'#a8465a');g.fillStyle=q;g.fillRect(0,0,W,sol);
 g.fillStyle='#ffffff12';for(let x=0;x<W;x+=40)g.fillRect(x,0,20,sol);
 const o=(f,col,l=4)=>{g.beginPath();f();if(col){g.fillStyle=col;g.fill()}if(l){g.lineWidth=l;g.strokeStyle='#3a1826';g.lineJoin=g.lineCap='round';g.stroke()}};
 // fenêtre de lumière
 q=g.createRadialGradient(200,H*.36,30,200,H*.42,250);q.addColorStop(0,'#ffe9c477');q.addColorStop(1,'#ffe9c400');g.fillStyle=q;g.fillRect(0,0,W,sol);
 // étagère et bobines
 const ey=218;o(()=>g.rect(112,ey,178,11),'#8a5a3a');[['#1f9ad6',134],['#ffe14d',168],['#5bc4b1',202],['#f2ead9',236],['#8f3fa8',268]].forEach(([c2,x])=>{o(()=>g.roundRect(x-13,ey-36,26,30,4),c2,3);g.strokeStyle='#0003';g.lineWidth=2;for(let i=0;i<4;i++){g.beginPath();g.moveTo(x-11,ey-30+i*6);g.lineTo(x+11,ey-27+i*6);g.stroke()}o(()=>g.roundRect(x-15,ey-40,30,6,2),'#e0b27a',3);o(()=>g.roundRect(x-15,ey-7,30,6,2),'#e0b27a',3)});
 // mannequin de couture
 g.save();g.translate(50,212);o(()=>{g.moveTo(0,150);g.lineTo(0,sol-212)},null,8);o(()=>g.roundRect(-9,-30,18,20,5),'#8a5a3a',3);
 o(()=>{g.moveTo(-10,-12);g.quadraticCurveTo(-40,-6,-40,22);g.quadraticCurveTo(-34,58,-24,82);g.quadraticCurveTo(-38,112,-38,150);g.lineTo(38,150);g.quadraticCurveTo(38,112,24,82);g.quadraticCurveTo(34,58,40,22);g.quadraticCurveTo(40,-6,10,-12);g.closePath()},'#e6cda6');
 g.setLineDash([5,5]);o(()=>{g.moveTo(0,-10);g.lineTo(0,148);g.moveTo(-25,82);g.lineTo(25,82)},null,2);g.setLineDash([]);o(()=>{g.moveTo(-14,-10);g.quadraticCurveTo(-24,40,-13,70);g.moveTo(14,-10);g.quadraticCurveTo(24,40,12,96)},null,9);o(()=>{g.moveTo(-14,-10);g.quadraticCurveTo(-24,40,-13,70);g.moveTo(14,-10);g.quadraticCurveTo(24,40,12,96)},'#0000',0);g.strokeStyle='#ffe14d';g.lineWidth=5;g.beginPath();g.moveTo(-14,-10);g.quadraticCurveTo(-24,40,-13,70);g.moveTo(14,-10);g.quadraticCurveTo(24,40,12,96);g.stroke();g.restore();
 // patron punaisé
 g.save();g.translate(344,232);g.rotate(.05);o(()=>g.rect(-38,-58,76,116),'#fff6e2',3);o(()=>{g.moveTo(-20,-30);g.quadraticCurveTo(-10,-18,0,-34);g.lineTo(20,-26);g.quadraticCurveTo(10,-4,20,6);g.lineTo(20,34);g.lineTo(-20,34);g.closePath()},'#f6c9bd',3);g.setLineDash([3,4]);o(()=>{g.moveTo(-13,-16);g.lineTo(-13,28);g.lineTo(13,28)},null,1.5);g.setLineDash([]);g.fillStyle='#3a1826';g.textAlign='center';g.font='15px Bangers,Impact';g.fillText('MON PATRON',0,51);o(()=>g.arc(0,-52,4,0,TAU),'#e23b2e',2);g.restore();
 // table
 q=g.createLinearGradient(0,sol,0,H);q.addColorStop(0,'#c98d57');q.addColorStop(1,'#7d4d30');g.fillStyle=q;g.fillRect(0,sol,W,H-sol);g.strokeStyle='#5d351f55';g.lineWidth=2;for(let i=0;i<5;i++){g.beginPath();g.moveTo(0,sol+18+i*22);g.bezierCurveTo(120,sol+10+i*24,260,sol+30+i*20,400,sol+16+i*22);g.stroke()}g.fillStyle='#3a1826';g.fillRect(0,sol-4,W,5);
 // mètre ruban
 for(const[l,c2]of[[17,'#3a1826'],[12,'#ffe14d']]){g.lineWidth=l;g.strokeStyle=c2;g.beginPath();g.moveTo(-5,H-150);g.bezierCurveTo(90,H-128,300,H-128,405,H-152);g.stroke()}g.lineWidth=1.8;g.strokeStyle='#3a1826';for(let i=0;i<34;i++){const x=6+i*12,y=H-134-((x-200)/200)**2*15;g.beginPath();g.moveTo(x,y-6);g.lineTo(x,y-(i%5?1:-4));g.stroke()}
 q=g.createRadialGradient(200,H*.5,150,200,H*.5,H*.62);q.addColorStop(0,'#0000');q.addColorStop(1,'#2b0f2499');g.fillStyle=q;g.fillRect(0,0,W,H);
 const ch=av_()?[0,.06,.14,.26,.42,.6][duel.niv]:.06;g.globalCompositeOperation='overlay';g.fillStyle='rgba(255,60,20,'+ch+')';g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over'}
function pied(){
 const b=base(),h=tete();
 c.fillStyle='#0006';c.beginPath();rond(b.x+Math.sin(th)*20,b.y+34,98,18);c.fill();
 const dx=h.x-b.x,dy=h.y-b.y,mx=b.x+dx*.18,my=b.y+dy*.55;
 const tige=()=>{c.moveTo(b.x,b.y-14);c.quadraticCurveTo(mx,my,h.x,h.y+50)};
 forme(tige,null,20);c.lineWidth=11;c.strokeStyle='#aab4b8';c.stroke();c.lineWidth=3;c.strokeStyle='#f3f7f8';c.save();c.translate(-2.5,0);c.beginPath();tige();c.stroke();c.restore();
 for(let i=0;i<6;i++){const y=b.y-16-i*9,x=b.x+dx*.02*i;forme(()=>rond(x,y,19-i*.8,5.5,th*.5),i%2?'#d5dcdf':'#8d999e',3)}
 const g=c.createLinearGradient(110,0,290,0);g.addColorStop(0,'#5b6a70');g.addColorStop(.3,'#3a464b');g.addColorStop(1,'#171e21');
 forme(()=>{c.moveTo(108,b.y+34);c.bezierCurveTo(112,b.y-22,288,b.y-22,292,b.y+34);c.quadraticCurveTo(200,b.y+52,108,b.y+34)},g);
 c.lineWidth=5;c.strokeStyle='#d8392d';c.beginPath();c.moveTo(122,b.y+17);c.quadraticCurveTo(200,b.y+33,278,b.y+17);c.stroke();
 if(photo){c.save();c.translate(b.x,b.y+9);c.scale(.62,.5);forme(()=>rond(0,2,66,54),'#e23b2e',6);visage(60);c.restore()}}
function balle(){
 const h=tete(),r=h.r;c.save();c.translate(h.x,h.y);c.rotate(th*.95);const s=Math.max(-.22,Math.min(photo?.07:.36,sq));c.scale(1-s,1+s*.7);
 forme(()=>c.roundRect(-24,r-8,48,26,8),'#2b3438');
 const g=c.createRadialGradient(-26,-38,8,0,0,r*1.25);g.addColorStop(0,'#ff8a63');g.addColorStop(.35,'#e4452f');g.addColorStop(.8,'#b32821');g.addColorStop(1,'#7c1718');
 forme(()=>{c.moveTo(0,-r*1.12);c.bezierCurveTo(r*.72,-r*1.12,r*1.04,-r*.5,r,.02*r);c.bezierCurveTo(r*.96,r*.7,r*.5,r,0,r);c.bezierCurveTo(-r*.5,r,-r*.96,r*.7,-r,.02*r);c.bezierCurveTo(-r*1.04,-r*.5,-r*.72,-r*1.12,0,-r*1.12)},g,6);
 for(const d of[-1,1])for(const[f,l,t]of[['#6d1416',3,[]],['#ffd9b0',2,[5,6]]]){c.setLineDash(t);c.strokeStyle=f;c.lineWidth=l;c.beginPath();const o=t.length?4*d:0;c.moveTo(d*15+o,-r*1.08);c.bezierCurveTo(d*66+o,-r*.5,d*66+o,r*.5,d*15+o,r*.97);c.stroke()}
 c.setLineDash([]);c.fillStyle='#ffffff70';c.beginPath();rond(-36,-50,17,8,-.7);c.fill();
 if(!photo)visage(r);c.restore();if(photo)autocollant(h.x,h.y-4,th*.95,64,72);
 if(ko>0)for(let i=0;i<5;i++){const a=T*4+i*TAU/5;etoile(h.x+Math.cos(a)*78,h.y-88+Math.sin(a)*17,10,a,'#ffe14d')}}
function gonflable(){
 const b=base(),n=44,P=[];c.fillStyle='#0006';c.beginPath();rond(200+Math.sin(th)*24,b.y+38,122,20);c.fill();
 for(let i=0;i<=n;i++){const u=i/n,p=axe(u),q=axe(u+.01),l=Math.hypot(q.x-p.x,q.y-p.y),v=Math.max(0,(u-.9)/.1),w=66*Math.pow(Math.max(0,1-v**3),.4)*(1+.05*Math.sin(u*Math.PI)),cr=Math.max(-.1,Math.min(photo?.16:.4,sq))*105*Math.exp(-(((u-uTouche)/.13)**2));
  P.push({x:p.x,y:p.y,nx:-(q.y-p.y)/l,ny:(q.x-p.x)/l,g:w-(cote<0?cr:-cr*.25),d:w-(cote>0?cr:-cr*.25)})}
 const pt=(p,o)=>{const w=o<0?p.g:p.d;return[p.x+p.nx*o*w,p.y+p.ny*o*w]};
 const bande=(u1,u2,o1,o2)=>()=>{const a=Math.round(u1*n),z=Math.round(u2*n);for(let i=a;i<=z;i++)c.lineTo(...pt(P[i],o1));for(let i=z;i>=a;i--)c.lineTo(...pt(P[i],o2));c.closePath()};
 forme(bande(0,1,-1,1),'#f6b62f',0);forme(bande(0,.2,-1,1),'#1f6f9f',0);forme(bande(.2,.235,-1,1),'#fff1d6',0);forme(bande(.84,.87,-1,1),'#fff1d6',0);forme(bande(.87,1,-1,1),'#1f6f9f',0);
 const f=axe(.4),a=th*.9;c.save();c.translate(f.x,f.y);c.rotate(a);c.scale(1-Math.max(0,sq)*.4,1);if(!photo)etoile(0,0,33,-Math.PI/2,'#e23b2e',5,.45,5);c.restore();
 forme(bande(0,.99,.58,1),'#7a2b0c45',0);forme(bande(.06,.88,-.82,-.66),'#ffffff80',0);forme(bande(0,1,-1,1),null,6);
 const g=c.createLinearGradient(80,0,320,0);g.addColorStop(0,'#59686e');g.addColorStop(.3,'#36434a');g.addColorStop(1,'#151c1f');
 forme(()=>c.roundRect(84,b.y-20,232,62,31),g,6);c.lineWidth=5;c.strokeStyle='#ffffff50';c.beginPath();c.moveTo(112,b.y-7);c.lineTo(196,b.y-7);c.stroke();forme(()=>c.roundRect(262,b.y+4,20,14,5),'#e23b2e',4);
 const h=axe(.7);c.save();c.translate(h.x,h.y);c.rotate(a);if(photo){c.restore();{const q=axe(.72);autocollant(q.x-cote*Math.max(0,Math.min(.16,sq))*30,q.y,a,61,73)};c.save();{const q=axe(.31);c.translate(q.x,q.y)};c.rotate(a);c.scale(.68*(1-Math.max(0,sq)*.5),.72)}else c.scale(.92*(1-Math.max(0,sq)*.5),.98);visage(60);c.restore();
 if(ko>0){const t=axe(1);for(let i=0;i<5;i++){const a=T*4+i*TAU/5;etoile(t.x+Math.cos(a)*74,t.y-4+Math.sin(a)*17,10,a,'#ffe14d')}}}
function nuage(p){const q=p.k==='duvet';c.save();c.globalAlpha=Math.min(.9,p.t*2.2);if(q)forme(()=>rond(p.x,p.y,p.r*.55,p.r*.3,p.a*.4),'#fff',1.5);else{c.fillStyle='#fff';c.beginPath();rond(p.x,p.y,p.r*2.6*(1.3-p.t));c.fill()}c.restore()}
function feu(p){const x=p.x-p.vx*.03,y=p.y-p.vy*.03;c.lineCap='round';for(const[l,f]of[[6,'#ff9a1f'],[2.8,p.f]]){c.lineWidth=l;c.strokeStyle=f;c.beginPath();c.moveTo(x,y);c.lineTo(p.x,p.y);c.stroke()}}
function eclairs(){ // petits arcs localisés, sans flash de tout l'écran
 if(jus<=0)return;if(!arcs.length||T-arcs.t>.09){arcs=[];arcs.t=T;for(let i=0;i<3;i++){const x=-100+Math.random()*200,y=[-216,-104,-34][i],l=[];for(let k=0;k<5;k++)l.push([x+k*(13+Math.random()*8)*(i%2?1:-1),y+(k%2?1:-1)*(6+Math.random()*13)]);arcs.push(l)}}
 c.lineJoin='miter';c.lineCap='round';for(const l of arcs)for(const[w,f]of[[8,'#2a62c9'],[4.5,'#9fe8ff'],[2,'#fff']]){c.lineWidth=w;c.strokeStyle=f;c.beginPath();for(const q of l)c.lineTo(...q);c.stroke()}}
function point(p){c.save();c.translate(p.x,p.y);c.rotate(p.a);for(const[l,f]of[[6,N],[3,p.f]]){c.lineWidth=l;c.strokeStyle=f;c.lineCap='round';c.beginPath();c.moveTo(-p.r,0);c.quadraticCurveTo(0,-p.r*.9,p.r,0);c.stroke()}c.restore()}
function bouton(p){c.save();c.translate(p.x,p.y);c.rotate(p.a);c.scale(1,.45+.55*Math.abs(Math.cos(p.a*.8)));const f=p.f,r=p.r*1.05;forme(()=>rond(0,0,r),f,3);c.fillStyle=N;for(const[x,y]of[[-1,-1],[1,-1],[-1,1],[1,1]]){c.beginPath();rond(x*r*.28,y*r*.28,r*.13);c.fill()}c.restore()}
let plaie=0,vengeance=0;const plaies=[];
function machine(){
 const by=H-172,s=Math.max(-.14,Math.min(.2,sq)),a=th*.34,cl='#8fdccf',om_='#5fb3a8',haut=touche>0&&!rire;
 c.fillStyle='#3a182670';c.beginPath();rond(200+Math.sin(th)*50,by+3,150-Math.abs(a)*120,15);c.fill();
 c.save();c.translate(200+Math.sin(th)*60+(jus>0&&!calme?Math.sin(T*95)*2.5:0),by);const p=Math.sign(a)*118;c.translate(p,0);c.rotate(a);c.translate(-p,0);c.scale(1.12*(1-s*.6),1.12*(1+s*.7));
 // tissu coincé
 forme(()=>{c.moveTo(-160,-36);c.bezierCurveTo(-140,-58,-128,-30,-112,-48);c.bezierCurveTo(-98,-64,-84,-40,-66,-50);c.bezierCurveTo(-40,-60,-30,-38,10,-37);c.lineTo(10,-28);c.lineTo(-150,-24);c.quadraticCurveTo(-172,-14,-160,-36)},'#f07fa0',4.5);
 // volant
 forme(()=>rond(119,-150,13,34),'#e23b2e');forme(()=>rond(125,-150,7,22),'#ff8a63',4);c.save();c.translate(125,-150);forme(()=>rond(0,Math.sin(T*(haut?40:3))*15,4,4),'#fff1d6',3);c.restore();
 // colonne et socle
 forme(()=>c.roundRect(46,-140,68,112,8),om_);
 forme(()=>c.roundRect(-126,-32,246,34,11),cl);c.fillStyle='#ffffff80';c.beginPath();c.roundRect(-112,-26,150,5,3);c.fill();forme(()=>c.roundRect(-104,-38,52,9,3),'#cfd8da',4);
 // aiguille
 const pi=haut?Math.sin(T*70)*9:Math.sin(T*2.4)*2;c.lineWidth=12;c.strokeStyle=N;c.lineCap='round';c.beginPath();c.moveTo(-78,-82);c.lineTo(-78,-62+pi);c.stroke();c.lineWidth=5;c.strokeStyle='#cfd8da';c.stroke();c.lineWidth=4;c.strokeStyle=N;c.beginPath();c.moveTo(-78,-58+pi);c.lineTo(-78,-40+pi*.6);c.stroke();
 forme(()=>{c.moveTo(-68,-76);c.lineTo(-68,-50);c.lineTo(-92,-44);c.lineTo(-92,-39);c.lineTo(-58,-39);c.lineTo(-58,-76)},'#cfd8da',4);
 // bobine et fil
 const sb=haut?-Math.abs(Math.sin(touche*16))*24:0;c.save();c.translate(70,-216+sb);c.rotate(haut?Math.sin(T*30)*.2:0);c.lineWidth=5;c.strokeStyle=N;c.beginPath();c.moveTo(0,16);c.lineTo(0,-34);c.stroke();forme(()=>c.roundRect(-15,-26,30,30,3),'#ffe14d',4.5);c.lineWidth=2;c.strokeStyle='#c79a1a';for(let i=0;i<4;i++){c.beginPath();c.moveTo(-12,-20+i*7);c.lineTo(12,-17+i*7);c.stroke()}forme(()=>c.roundRect(-18,-31,36,7,3),'#e0b27a',4);forme(()=>c.roundRect(-18,2,36,7,3),'#e0b27a',4);c.restore();
 // bras et tête
 forme(()=>{c.moveTo(-122,-66);c.lineTo(-122,-186);c.quadraticCurveTo(-122,-212,-96,-212);c.lineTo(90,-212);c.quadraticCurveTo(116,-212,116,-186);c.lineTo(116,-112);c.quadraticCurveTo(116,-104,106,-104);c.lineTo(-40,-104);c.quadraticCurveTo(-48,-104,-48,-94);c.lineTo(-48,-74);c.quadraticCurveTo(-48,-64,-58,-64);c.lineTo(-114,-64);c.closePath()},cl,6);
 c.fillStyle='#ffffff90';c.beginPath();c.roundRect(-104,-204,170,7,4);c.fill();c.fillStyle=om_+'';c.beginPath();c.roundRect(-119,-78,68,11,4);c.fill();
 for(const[x,f]of[[82,'#e23b2e'],[101,'#ffe14d']])forme(()=>rond(x,-122,7),f,3.5);c.fillStyle='#2f7f78';c.font='13px Bangers,Impact';c.textAlign='center';c.fillText('ZIGZAG 3000',76,-180);
 const lx=Math.sin(T*9)*(haut?7:1.5);c.lineWidth=3;c.strokeStyle='#c79a1a';c.beginPath();c.moveTo(56,-226+sb);c.bezierCurveTo(10,-244+lx,-60,-236-lx,-90,-212);c.stroke();
 if(haut||ko>0){c.lineWidth=3;c.strokeStyle='#ffcf2e';c.beginPath();for(let i=0;i<46;i++){const u=i*.62;c.lineTo(-84+Math.cos(u*1.3+T*3)*(14+i*.5),-52+Math.sin(u*1.7)*(9+i*.22))}c.stroke()}
 eclairs();if(plaie>0)for(const q of plaies){c.save();c.translate(q[0],q[1]);c.rotate(q[2]);c.globalAlpha=Math.min(1,plaie*2);c.lineWidth=4;c.strokeStyle=N;c.beginPath();c.moveTo(-17,0);c.lineTo(17,0);c.stroke();c.lineWidth=3;c.strokeStyle='#e23b2e';for(let i=-1;i<2;i++){c.beginPath();c.moveTo(i*11-3,-7);c.lineTo(i*11+3,7);c.stroke()}c.restore()}
 c.save();c.translate(-12,-156);c.scale(.8,.8);visage(60);c.restore();c.restore();
 if(ko>0){const h=tete();for(let i=0;i<5;i++){const b=T*4+i*TAU/5;bouton({x:h.x+Math.cos(b)*105,y:H-440+Math.sin(b)*17,a:b,r:12,f:['#ffe14d','#e23b2e','#1f9ad6','#fff1d6','#8f3fa8'][i]})}}}
function visage(r){
 const aie=touche>0,R=Math.cos(T*2.1);
 if(aie){c.fillStyle='#ff9d8a99';c.beginPath();rond(cote*47,14,17,12);c.fill()}
 for(const d of[-1,1]){const x=d*24,y=-20;
  if(ko>0){forme(()=>rond(x,y,19,21),'#fff',4);c.lineWidth=3;c.beginPath();for(let a=0;a<14;a+=.4){const q=a*1.1;c.lineTo(x+Math.cos(a+T*7)*q,y+Math.sin(a+T*7)*q)}c.stroke()}
  else if(aie&&rire){c.lineWidth=7;c.strokeStyle=N;c.lineCap='round';c.beginPath();c.arc(x,y+6,14,Math.PI*1.1,Math.PI*1.9);c.stroke()}
  else if(aie){c.lineWidth=7;c.strokeStyle=N;c.lineCap=c.lineJoin='round';c.beginPath();c.moveTo(x+d*13,y-13);c.lineTo(x-d*11,y);c.lineTo(x+d*13,y+12);c.stroke()}
  else{const cl=(T%3.4)<.12;forme(()=>rond(x,y,18,cl?3:21),'#fff',4);if(!cl){c.fillStyle=N;c.beginPath();rond(x+R*6,y+4,7.5,9);c.fill();c.fillStyle='#fff';c.beginPath();rond(x+R*6-2.5,y,2.6);c.fill()}
   c.lineWidth=7;c.strokeStyle=N;c.beginPath();c.moveTo(x-d*13,y-(d>0?22:20));c.lineTo(x+d*17,y-(d>0?36:28));c.stroke()}}
 if(aie&&rire&&ko<=0){forme(()=>{c.moveTo(-26,20);c.quadraticCurveTo(0,28,26,20);c.quadraticCurveTo(20,52,0,52);c.quadraticCurveTo(-20,52,-26,20)},'#4a0d12',5);c.fillStyle='#ff8f93';c.beginPath();rond(0,44,12,6);c.fill()}
 else if(aie||ko>0){const o=ko>0?13+Math.sin(T*9)*5:21;forme(()=>rond(cote*-4,33,21,o),'#4a0d12',5);c.save();c.beginPath();rond(cote*-4,33,19,o-2);c.clip();c.fillStyle='#ff8f93';c.beginPath();rond(cote*-4,33+o*.75,14,o*.55);c.fill();c.restore()}
 else{c.lineWidth=6;c.beginPath();c.moveTo(-22,28);c.quadraticCurveTo(4,45,27,22);c.stroke();c.lineWidth=5;c.beginPath();c.moveTo(22,16);c.quadraticCurveTo(31,20,30,28);c.stroke()}
 if(ko>0||(rire&&combo>8&&touche>-.6))for(const d of[-1,1])for(let i=0;i<2;i++){const p=(T*1.6+i*.5)%1;c.fillStyle='#8fdcff';c.beginPath();rond(d*(38+p*22),-2+p*55,5,8);c.fill()}}
function etoile(x,y,r,a,f,n=5,int=.45,ep=3){forme(()=>{for(let i=0;i<n*2;i++){const q=i%2?r*int:r,b=a+i*Math.PI/n;c.lineTo(x+Math.cos(b)*q,y+Math.sin(b)*q)}c.closePath()},f,ep)}
const PEAU='#e2a06f',OMBRE='#bd7747';
// chaque membre pointe vers la droite, centré sur le point de contact
function tenir(x,y,z=.74){c.save();c.translate(x,y);c.scale(z,z);nue('poing');c.restore()}
function main(m){
 if(m==='plume'){ // plumeau
  c.lineWidth=15;c.strokeStyle=N;c.lineCap='round';c.beginPath();c.moveTo(-118,0);c.lineTo(-40,0);c.stroke();c.lineWidth=7;c.strokeStyle='#c98d57';c.stroke();
  const t=T*9,P=[];for(let i=0;i<11;i++){const a=i/11*TAU;P.push([-6+Math.cos(a)*(38+Math.sin(t+i*2)*3),Math.sin(a)*(29+Math.cos(t+i)*3)])}
  for(const[l,f]of[[31,N],[23,'#c9a2ea']]){c.lineWidth=l;c.strokeStyle=c.fillStyle=f;c.lineJoin='round';for(const[x,y]of P){c.beginPath();rond(x,y,l/2);c.fill()}if(l<30){c.beginPath();rond(-6,0,38,29);c.fill()}}
  c.lineWidth=3;c.strokeStyle='#9a6cc4';for(let i=0;i<6;i++){const a=-1.2+i*.48;c.beginPath();c.moveTo(-34,Math.sin(a)*6);c.quadraticCurveTo(-4,Math.sin(a)*16,20+Math.cos(a)*14,Math.sin(a)*30);c.stroke()}
  forme(()=>c.roundRect(-52,-11,17,22,5),'#ffe14d',4);tenir(-84,0,.68)}
 else if(m==='claque'){ // mètre ruban
  const f=u=>[-60+u*106,Math.sin(u*7-T*15)*17*(1-u*.55)],n=26;
  for(const[l,k]of[[27,N],[19,'#ffe14d']]){c.lineWidth=l;c.strokeStyle=k;c.lineCap='butt';c.lineJoin='round';c.beginPath();for(let i=0;i<=n;i++)c.lineTo(...f(i/n));c.stroke()}
  c.lineWidth=2.4;c.strokeStyle=N;for(let i=2;i<n;i++){const[x,y]=f(i/n);c.beginPath();c.moveTo(x,y-9);c.lineTo(x,y-(i%4?2:-5));c.stroke()}
  const[x,y]=f(1);forme(()=>c.roundRect(x-6,y-14,13,28,3),'#cfd8da',4);tenir(-60,0,.8)}
 else if(m==='poing'){ // coussin à épingles, porté au poignet
  tenir(-40,2,.92);
  const E=[[14,-30,.9],[34,-14,.35],[38,6,-.1],[28,26,-.55],[-6,-38,1.35]],K=['#ffe14d','#1f9ad6','#fff1d6','#8f3fa8','#5bc4b1'];
  E.forEach(([x,y,a],i)=>{const X=x+Math.cos(a)*16-14,Y=y-Math.sin(a)*16;c.lineWidth=5;c.strokeStyle=N;c.beginPath();c.moveTo(-14,0);c.lineTo(X,Y);c.stroke();c.lineWidth=2;c.strokeStyle='#e8eef0';c.stroke();forme(()=>rond(X,Y,7),K[i],3.5)});
  const g=c.createRadialGradient(-26,-18,4,-14,0,46);g.addColorStop(0,'#ff8a63');g.addColorStop(.5,'#e23b2e');g.addColorStop(1,'#a3221d');forme(()=>rond(-14,0,33,36),g);
  c.lineWidth=3;c.strokeStyle='#8c1b18';for(const d of[-1,0,1]){c.beginPath();c.moveTo(-14,-34);c.quadraticCurveTo(-14+d*30,0,-14,34);c.stroke()}
  forme(()=>{for(let i=0;i<10;i++){const a=i*TAU/10,q=i%2?5:15;c.lineTo(-14+Math.cos(a)*q,-2+Math.sin(a)*q)}c.closePath()},'#4d9a4a',3.5)}
 else if(m==='gant'){ // moufle de repassage
  forme(()=>c.roundRect(-108,-31,38,62,9),'#e23b2e');c.fillStyle='#fff1d6';c.fillRect(-96,-28,6,56);
  const q=()=>{c.moveTo(-76,-32);c.bezierCurveTo(-52,-52,-10,-52,6,-36);c.bezierCurveTo(18,-20,18,18,6,34);c.bezierCurveTo(-12,50,-54,48,-76,31);c.closePath()};
  forme(q,'#a9c7ea');c.save();c.beginPath();q();c.clip();c.lineWidth=3;c.strokeStyle='#6d93c4';for(let i=-9;i<9;i++){c.beginPath();c.moveTo(-90+i*17,-60);c.lineTo(20+i*17,60);c.moveTo(20+i*17,-60);c.lineTo(-90+i*17,60);c.stroke()}c.restore();forme(q,null);
  forme(()=>{c.moveTo(-66,-20);c.bezierCurveTo(-64,-62,-28,-66,-22,-46);c.bezierCurveTo(-20,-30,-38,-22,-44,-8)},'#a9c7ea',5);c.strokeStyle='#fff';c.lineWidth=3;c.setLineDash([6,5]);c.beginPath();c.moveTo(-68,24);c.quadraticCurveTo(-30,42,0,26);c.stroke();c.setLineDash([])}
 else if(m==='decoud'){ // la pointe entre dans la machine
  forme(()=>{c.moveTo(-112,-9);c.quadraticCurveTo(-118,0,-112,9);c.lineTo(-52,11);c.quadraticCurveTo(-44,0,-52,-11);c.closePath()},'#1f9ad6');c.fillStyle='#ffffff90';c.beginPath();c.roundRect(-70,-6,18,4,2);c.fill();
  forme(()=>c.roundRect(-50,-6,30,12,3),'#cfd8da',4);
  forme(()=>{c.moveTo(-22,-7);c.lineTo(-10,-9);c.lineTo(34,-11);c.lineTo(-4,-1);c.quadraticCurveTo(-9,3,-2,7);c.lineTo(9,9);c.lineTo(9,14);c.lineTo(-10,12);c.lineTo(-22,7);c.closePath()},'#e8eef0',4);
  forme(()=>rond(13,11,7),'#e23b2e',4);tenir(-84,0,.8)}
 else{ // fer à repasser géant : la semelle regarde la machine
  c.lineWidth=7;c.strokeStyle=N;c.beginPath();c.moveTo(-74,-34);c.bezierCurveTo(-110,-60,-120,-20,-150,-30);c.stroke();
  forme(()=>{c.moveTo(-58,-42);c.lineTo(-86,-38);c.quadraticCurveTo(-98,-36,-98,-22);c.lineTo(-98,24);c.quadraticCurveTo(-98,38,-84,40);c.lineTo(-56,42);c.lineTo(-56,26);c.lineTo(-78,24);c.lineTo(-78,-20);c.lineTo(-58,-24);c.closePath()},'#2b3438');
  const g=c.createLinearGradient(-60,0,0,0);g.addColorStop(0,'#c62f26');g.addColorStop(1,'#ff6a52');forme(()=>{c.moveTo(-10,-66);c.quadraticCurveTo(-52,-54,-62,-36);c.lineTo(-62,40);c.quadraticCurveTo(-60,50,-48,50);c.lineTo(-10,50);c.closePath()},g);
  forme(()=>rond(-37,14,13),'#fff1d6',4);c.lineWidth=4;c.strokeStyle='#e23b2e';c.beginPath();c.moveTo(-37,14);c.lineTo(-30,6);c.stroke();c.fillStyle='#ffffff80';c.beginPath();c.roundRect(-50,-34,7,30,4);c.fill();
  forme(()=>{c.moveTo(-12,-72);c.quadraticCurveTo(6,-60,6,-44);c.lineTo(6,50);c.quadraticCurveTo(4,56,-12,55);c.closePath()},'#dfe7ea');c.fillStyle='#8b999e';for(let i=0;i<6;i++){c.beginPath();rond(0,-38+i*15,2.4);c.fill()}
  tenir(-92,2,.8)}}
function nue(m){
 if(m==='plume'){
  c.lineWidth=5;c.strokeStyle=N;c.lineCap='round';c.beginPath();c.moveTo(-82,2);c.quadraticCurveTo(-30,-6,40,0);c.stroke();
  forme(()=>{c.moveTo(-58,0);c.bezierCurveTo(-50,-34,0,-40,46,-10);c.quadraticCurveTo(56,0,42,6);c.bezierCurveTo(4,24,-44,22,-58,0)},'#fff1d6',4);
  c.lineWidth=3;c.strokeStyle='#e08fb0';c.beginPath();c.moveTo(-58,0);c.quadraticCurveTo(-10,-10,42,-2);for(let i=0;i<5;i++){const x=-38+i*16;c.moveTo(x,-3-i*.4);c.lineTo(x+13,-19+i*2);c.moveTo(x,-3-i*.4);c.lineTo(x+13,10-i)}c.stroke();
  c.translate(-70,2);c.scale(.72,.72);main('poing');return}
 if(m==='gant'||m==='geant'){
  forme(()=>c.roundRect(-106,-27,38,54,9),'#fff1d6');c.fillStyle='#d8392d';c.fillRect(-94,-24,9,48);
  const g=c.createLinearGradient(0,-48,0,46);g.addColorStop(0,'#5cc6f5');g.addColorStop(.45,'#1f9ad6');g.addColorStop(1,'#0f5e92');
  forme(()=>{c.moveTo(-74,-28);c.bezierCurveTo(-55,-52,-15,-54,2,-40);c.bezierCurveTo(16,-26,16,20,2,34);c.bezierCurveTo(-14,48,-56,44,-74,28);c.closePath()},g);
  forme(()=>{c.moveTo(-64,-12);c.bezierCurveTo(-60,-34,-22,-30,-16,-14);c.bezierCurveTo(-12,2,-38,6,-48,2)},'#2aa6e2',4);c.fillStyle='#ffffff90';c.beginPath();rond(-26,-39,15,5,.05);c.fill()}
 else if(m==='poing'){
  forme(()=>c.roundRect(-96,-21,36,42,8),'#f4efe4',4);c.lineWidth=2.5;c.strokeStyle='#b6ad9b';for(let i=0;i<3;i++){c.beginPath();c.moveTo(-88+i*10,-19);c.lineTo(-82+i*10,19);c.stroke()}
  forme(()=>c.roundRect(-66,-35,56,70,18),PEAU);for(let i=0;i<4;i++)forme(()=>c.roundRect(-30,-36+i*18,34,19,9),i>2?OMBRE:PEAU,4);
  forme(()=>{c.moveTo(-58,-6);c.quadraticCurveTo(-34,-20,-14,-4);c.quadraticCurveTo(-8,10,-24,10);c.quadraticCurveTo(-40,6,-54,16)},PEAU,4)}
 else{
  forme(()=>c.roundRect(-92,-19,44,38,10),PEAU,4);
  [[-24,-22,-.24],[-18,-8,-.07],[-18,7,.08],[-24,20,.24]].forEach(([x,y,a],i)=>{c.save();c.translate(x,y);c.rotate(a);forme(()=>c.roundRect(-14,-8.5,[52,60,56,44][i],17,9),PEAU,4.5);c.restore()});
  c.save();c.translate(-50,-22);c.rotate(-.95);forme(()=>c.roundRect(-6,-9,42,18,9),PEAU,4.5);c.restore();
  forme(()=>c.roundRect(-64,-31,52,62,22),PEAU,0);c.lineWidth=5;c.strokeStyle=N;c.beginPath();c.moveTo(-20,30);c.quadraticCurveTo(-50,38,-62,18);c.stroke();c.lineWidth=3;c.strokeStyle=OMBRE;c.beginPath();c.moveTo(-22,-14);c.quadraticCurveTo(-40,-4,-42,22);c.stroke()}}
function chaussure(){
 // câble et pédale de la machine, sous la semelle
 c.lineWidth=9;c.strokeStyle=N;c.lineCap='round';c.beginPath();c.moveTo(24,44);c.bezierCurveTo(-10,110,-150,60,-300,120);c.stroke();c.lineWidth=4;c.strokeStyle='#5b6a70';c.stroke();
 c.save();c.translate(14,-12);c.rotate(.06);forme(()=>c.roundRect(-4,-72,24,136,10),'#4a5a62');forme(()=>c.roundRect(12,-60,15,112,7),'#8fdccf',4.5);c.strokeStyle='#2f7f78';c.lineWidth=3;for(let i=0;i<7;i++){c.beginPath();c.moveTo(16,-46+i*14);c.lineTo(23,-46+i*14);c.stroke()}c.restore();
 forme(()=>{c.moveTo(-26,30);c.lineTo(-290,58);c.lineTo(-290,-34);c.lineTo(-30,-18);c.closePath()},'#24393f');c.strokeStyle='#fff1d6';c.lineWidth=5;c.beginPath();c.moveTo(-60,3);c.lineTo(-290,12);c.stroke();
 const g=c.createLinearGradient(-50,0,10,0);g.addColorStop(0,'#c62f26');g.addColorStop(1,'#f0533d');
 forme(()=>{c.moveTo(-62,-22);c.lineTo(-34,-24);c.bezierCurveTo(-30,-48,-26,-72,-8,-74);c.lineTo(-2,-70);c.lineTo(-2,42);c.bezierCurveTo(-20,48,-52,44,-62,36);c.closePath()},g);
 forme(()=>c.roundRect(-6,-78,17,126,7),'#fff1d6');c.lineWidth=3;c.strokeStyle='#b8a888';for(let i=0;i<8;i++){c.beginPath();c.moveTo(5,-66+i*14);c.lineTo(10,-66+i*14);c.stroke()}
 c.strokeStyle='#fff';c.lineWidth=5;for(let i=0;i<3;i++){c.beginPath();c.moveTo(-31+i*2,-22-i*13);c.lineTo(-17+i*2,-16-i*13);c.stroke()}}
const mix=(a,b,t)=>a+(b-a)*t;
function membre(s){
 const m=membres[s],h=cible(m),n=m?.c??e.coup,q=COUPS[n];let p=0;
 if(m)p=m.t<q.av?(m.t/q.av)**2:1-Math.min(1,(m.t-q.av)/q.ret)**.8;
 // la garde reste en bas ; pour le pied, la jambe surgit du côté
 const jambe=n==='pied',gros=n==='geant';if(jambe&&!m)return garde(s,'poing');if(jambe)garde(s,'poing');
 const r0=jambe?{x:s>0?640:-240,y:h.y+190,a:-.55}:{x:200+s*150,y:H-168+Math.sin(T*2.4+s)*4,a:n==='claque'?-1.35:-1.05};
 const cx=h.x+s*(h.r*(1-Math.max(0,sq)*.8)+(jambe?34:gros?6:n==='decoud'?-6:n==='plume'?-26:n==='claque'?4:n==='poing'?14:2)),cy=h.y+(jambe?12:4),a1=jambe?-.12:n==='claque'?-.5:-.12;
 const x=mix(r0.x,cx,p),y=mix(r0.y,cy,p)-Math.sin(p*Math.PI)*(n==='claque'?46:0),a=mix(r0.a,a1,p)+(n==='plume'&&p?Math.sin(T*38)*.22:0);
 trace(s,n,x,y,a,p,gros?1+p:1)}
function garde(s,n){trace(s,n,200+s*165,H-150+Math.sin(T*2.4+s)*4,-1.05,0)}
function trace(s,n,x,y,a,p,g=1){
 if(n!=='pied'){ // avant-bras
  const px=x+s*Math.cos(a)*76*g,py=y-Math.sin(a)*76*g,ex=200+s*(p?235:205),ey=H+10;
  for(const[l,f]of[[46,N],[36,PEAU]]){c.lineWidth=l;c.strokeStyle=f;c.lineCap='round';c.beginPath();c.moveTo(px,py);c.lineTo(ex,ey);c.stroke()}}
 c.save();c.translate(x,y);c.scale(-s*g,g);c.rotate(a);n==='pied'?chaussure():main(n);c.restore()}
function onomatopee(o){
 const q=1-o.t/.65,z=Math.min(1,q*7)*(1+(1-Math.min(1,q*5))*.5);c.save();c.globalAlpha=Math.min(1,o.t*6);c.translate(o.x,o.y-q*22);c.rotate(o.a);c.scale(z,z);
 etoile(0,-4,o.contre?86:72,.2,o.contre?'#fff':'#ffe14d',12,.68,5);c.textAlign='center';c.lineJoin='round';
 c.font=(o.s.length>8?27:34)+'px Bangers,Impact';c.lineWidth=8;c.strokeStyle=N;c.strokeText(o.s,0,4);c.fillStyle=o.contre?'#e23b2e':'#fff';c.fillText(o.s,0,4);
 c.font='21px Bangers,Impact';c.lineWidth=5;c.strokeText('+'+o.g,0,27);c.fillStyle='#ffe14d';c.fillText('+'+o.g,0,27);c.restore()}
const souris=matchMedia('(hover:hover) and (pointer:fine)').matches;
function crierVengeance(){
 if(vengeance<=0)return;const q=2.1-vengeance,z=Math.min(1,q*6)*(1+Math.max(0,.35-q)*1.2),b=calme?0:Math.sin(T*42)*Math.max(0,1.3-q)*2.4;
 c.save();c.globalAlpha=Math.min(1,vengeance*4);c.translate(200+b,H-480);c.rotate(-.07);c.scale(z,z);etoile(0,0,178,T*.25,'#e23b2e',18,.74,7);etoile(0,0,140,-T*.2,'#ffe14d',16,.8,4);
 c.textAlign='center';c.lineJoin='round';const t='VENGEANCE\u00a0!';let f=68;c.font=f+'px Bangers,Impact';f=Math.min(68,f*318/c.measureText(t).width);c.font=f+'px Bangers,Impact';c.lineWidth=15;c.strokeStyle=N;c.strokeText(t,0,16);c.fillStyle='#fff';c.fillText(t,0,16);
 c.font='32px Bangers,Impact';c.lineWidth=7;c.strokeText('+5000',0,58);c.fillStyle='#ffe14d';c.fillText('+5000',0,58);c.restore()}
function indices(){
 if(nb>3||pause()||(duel&&duel.phase!=='jeu'))return;const y=H-262;
 for(const s of[-1,1]){const x=200+s*124;c.save();c.translate(x,y+Math.sin(T*5)*4);c.textAlign='center';c.font='27px Bangers,Impact';c.lineJoin='round';c.lineWidth=7;c.strokeStyle=N;c.fillStyle='#fff';const t=souris?(s<0?'Cliquez ici':'ou ici'):s<0?'Tapez ici':'ou ici';c.strokeText(t,0,0);c.fillText(t,0,0);c.restore()}}

/* ---------- afficheur à points, 128 x 32 ---------- */
const dm=$('dmd').getContext('2d'),pt=document.createElement('canvas');pt.width=128;pt.height=32;const pc=pt.getContext('2d',{willReadFrequently:true});let sig='';
function dmd(){
 const but=av_()?(NIV[duel.niv].but[duel.et]??NIV[duel.niv].but[2]):0,jauge=but?Math.round(128*Math.min(1,e.score/but)):0;
 const on=calme||cligne<=0||Math.floor(cligne/.18)%2===0,vif=eclat>0,l1=tMsg>0?msg:String(e.score).padStart(2,'0');
 const l2=av_()?'N'+(duel.niv+1)+' '+'*'.repeat(duel.et):duel?(duel.n?duel.n[duel.j-1].replace('Joueur ','J').slice(0,8).toUpperCase():''):'x'+mult(),l3=duel?'x'+mult()+' '+Math.ceil(duel.reste)+'s':combo>2?combo+' COUPS':'REC '+record,n=l1+l2+l3+jauge+on+vif+fontes;if(n===sig)return;sig=n;
 pc.fillStyle='#000';pc.fillRect(0,0,128,32);pc.fillStyle='#fff';pc.textBaseline='top';pc.font='16px "Press Start 2P",monospace';pc.textAlign='right';if(l1.length>9)pc.font='12px "Press Start 2P",monospace';else if(l1.length>8)pc.font='14px "Press Start 2P",monospace';if(on)pc.fillText(l1.slice(0,10),128,2);if(but){pc.fillRect(0,19,jauge,2);pc.fillRect(127,19,1,2)}
 pc.font='8px "Press Start 2P",monospace';pc.fillText(l3.slice(0,13),128,23);pc.textAlign='left';pc.fillText(l2,0,23);
 const d=pc.getImageData(0,0,128,32).data;dm.fillStyle='#1b1210';dm.fillRect(0,0,768,192);
 for(const f of[0,1]){dm.fillStyle=f?(vif?'#ffd9a8':'#ff7a3c'):'#3d211a';dm.beginPath();for(let y=0;y<32;y++)for(let x=0;x<128;x++)if((d[(y*128+x)*4]>110)==!!f){dm.moveTo(x*6+5.3,y*6+3);dm.arc(x*6+3,y*6+3,2.4,0,TAU)}dm.fill()}}
let fontes=0;

/* ---------- boucle ---------- */
function pas(d){
 T+=d;const w=vit();om+=(sac()?-58*w*w*Math.sin(th)-2.5*w*om:-88*w*w*Math.sin(th)-2.1*w*om)*d;th+=om*d;const mx=sac()?.42:.7;if(Math.abs(th)>mx){th=Math.sign(th)*mx;om*=-.3}
 sv+=(-620*sq-15*sv)*d;sq+=sv*d;
 for(const s of[-1,1]){const m=membres[s];if(m){m.t+=d;if(!m.fait&&m.t>=COUPS[m.c].av)impact(m);if(m.t>COUPS[m.c].av+COUPS[m.c].ret)membres[s]=null}}}
const pause=()=>!$('pmenu').hidden;
function avance(d){
 for(let r=d;r>0;r-=.004)pas(Math.min(.004,r));
 touche-=d;ko-=d;cligne-=d;eclat-=d;vengeance-=d;jus-=d;plaie-=d;if(ko>0&&Math.random()<d*2.2){etincelles(200+(Math.random()-.5)*190,H-300-Math.random()*90,9,.25);if(Math.random()<.4){vol=.5;courtjus(.5);vol=1}}if(plaie<=0)plaies.length=0;tMsg-=d;secousse*=Math.exp(-d*14);if((tCombo-=d)<0)combo=0;
 if(duel?.phase==='jeu'&&nb>0&&!pause()){const a=Math.ceil(duel.reste);duel.reste-=d;if(duel.reste<=0){duel.reste=0;finTour()}else if(a<=6&&Math.ceil(duel.reste)<a&&pret())cloche(660)}
 for(const p of parts){p.t-=d;p.vy+=(p.k==='vapeur'?-260:p.k==='duvet'?60:620)*d;p.x+=p.vx*d;p.y+=p.vy*d;p.a+=6*d}for(const o of mots)o.t-=d;
 for(const l of[parts,mots])for(let i=l.length;i--;)if(l[i].t<=0)l.splice(i,1)}
function boucle(d){
 avance(d);
 c.setTransform(1,0,0,1,0,0);c.drawImage(fond,0,0);c.setTransform(k,0,0,k,(Math.random()-.5)*secousse*k,(Math.random()-.5)*secousse*k);
 machine();for(const s of[-1,1])membre(s);
 for(const p of parts)p.k==='bouton'?bouton(p):p.k==='vapeur'||p.k==='duvet'?nuage(p):p.k==='point'?point(p):p.k==='etincelle'?feu(p):p.k==='confetti'?forme(()=>c.rect(p.x,p.y,p.r*1.2,p.r*(.3+Math.abs(Math.sin(p.a*2)))),p.f,2):p.k==='etoile'?etoile(p.x,p.y,p.r,p.a,'#ffe14d',5,.45,2.5):forme(()=>rond(p.x,p.y,p.r*.5,p.r*.75,.3),'#a9e4ff',2);
 mots.forEach(onomatopee);crierVengeance();indices();dmd()}
function taille(){if(document.activeElement?.matches?.('input')&&fond)return;const h=innerHeight,w=Math.min(innerWidth,h*.62);jeu.style.width=w+'px';const z=Math.min(2,devicePixelRatio||1);cv.width=w*z;cv.height=h*z;k=cv.width/W;H=cv.height/k;decor()}
addEventListener('resize',taille);
let av=0;const tour=t=>{const d=Math.min(.05,(t-av)/1000||0);av=t;boucle(d);requestAnimationFrame(tour)};
function depart(s){if(s?.coup&&COUPS[s.coup])e={...e,...s};boutons();taille();menu();requestAnimationFrame(tour)}
depart();
Promise.all(['16px "Press Start 2P"','20px Bangers'].map(f=>document.fonts.load(f))).then(()=>{fontes=1;decor()}).catch(()=>{});
}
