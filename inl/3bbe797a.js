(function(){
var E=window.PatternEngine,D=window.BERET_DATA,TERRE='#c1846c',cur=null,anim=null,EN=false,DEC=',',TX_ALT="Le béret assemblé\u00a0: %n pétales identiques cousus ensemble, le bandeau et le bouton",TT=57,AA=2;
function $(i){return document.getElementById(i);}
function N(){return +document.querySelector('.parts input[name=np]:checked').value;}
function mob(){return window.matchMedia('(max-width:600px)').matches;}
function fm(v){return String(v).replace('.',DEC)+' cm';}
function petale(n,diam,ec,hb){var ov={'#M_TourTete':TT,'#A_TourTete':AA,'#P_HauteurRuban':hb,'#E_Carre':ec,'#NbPet':n,'#Diam':diam};ov['#P_Diametre']=diam/(TT/Math.PI);
 var p=E.computePieces(E.computeBlock(D,0,ov),{seamWidth:0,only:['Petale']})[0].poly;
 var k0=0;p.forEach(function(q,i){if(q.y<p[k0].y)k0=i;});p=p.slice(k0).concat(p.slice(0,k0));p.push(p[0]);
 var L=[0];for(var i=1;i<p.length;i++)L.push(L[i-1]+Math.hypot(p[i].x-p[i-1].x,p[i].y-p[i-1].y));
 var r=[],s=0,M=240;for(var k=0;k<M;k++){var t=L[L.length-1]*k/M;while(s<p.length-2&&L[s+1]<t)s++;var u=(t-L[s])/((L[s+1]-L[s])||1);r.push([p[s].x+(p[s+1].x-p[s].x)*u,p[s].y+(p[s+1].y-p[s].y)*u]);}
 var cx=r[0][0];return r.map(function(q){return[q[0]-cx,q[1]];});}
/* même échelle pour les trois dessins : k3 = pixels par cm du béret 3D */
function fit(){var sv=$('bv'),m=sv.getScreenCTM();if(!m||!(m.a>0))return;var k3=m.a,pv=$('pv'),bc=$('bc'),cr=bc.getBoundingClientRect();
 var pa=pv.querySelector('path');if(pa){var pb=pa.getBBox();pv.setAttribute('viewBox',[pb.x-1,pb.y-1,pb.width+2,pb.height+2].map(function(v){return v.toFixed(2);}).join(' '));
  if(mob()){pv.style.width='';pv.style.height='';}else{pv.style.width=((pb.width+2)*k3).toFixed(1)+'px';pv.style.height=((pb.height+2)*k3).toFixed(1)+'px';}}
 if(bc.dataset.y0!==undefined&&cr.width>0){var w=cr.width/k3,y0=+bc.dataset.y0,y1=+bc.dataset.y1;bc.setAttribute('viewBox',[-(m.e-cr.left)/k3,y0,w,y1-y0].map(function(v){return v.toFixed(2);}).join(' '));bc.style.height=((y1-y0)*k3).toFixed(1)+'px';}}
function dessinePetale(P){var sv=$('pv');sv.innerHTML='<path d="M'+P.map(function(q){return q[0].toFixed(2)+','+q[1].toFixed(2);}).join(' L')+' Z" fill="'+TERRE+'" stroke="#704d3f" stroke-width=".18" stroke-linejoin="round"/>';fit();}
function animePetale(Pn){if(anim)cancelAnimationFrame(anim);if(!cur){cur=Pn;dessinePetale(cur);return;}
 var P0=cur,t0=performance.now();(function step(now){var u=Math.min(1,(now-t0)/450),e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;
  cur=P0.map(function(q,i){return[q[0]+(Pn[i][0]-q[0])*e,q[1]+(Pn[i][1]-q[1])*e];});dessinePetale(cur);if(u<1)anim=requestAnimationFrame(step);else{cur=Pn;fit();}})(t0);}
function upd(){var n=N(),d=+$('d').value,ec=+$('ec').value,hb=+$('hb').value;
 $('od').textContent=fm(d);$('oec').textContent=fm(ec);$('ohb').textContent=fm(hb);
 $('bv').setAttribute('aria-label',TX_ALT.replace('%n',n));
 try{Chapeau3D.beret($('bv'),{R:d/2,r:(TT+AA)/(2*Math.PI),d:0,H:2.5+ec,dome:4.2,arrondi:1,Hb:hb,E:ec,petales:n},{sansTete:true,opaque:true,dessousClair:true,demiCercle:true,elev:+$('el').value,azim:0,alterne:['#c1846c','#e8dcc4'],bouton:'#c1846c',boutonD:3});}catch(e){}
 var bc=$('bc'),r=CoupePetales.draw(bc,{T:TT,A:AA,N:n,D:d,H:hb,Ec:ec},{en:EN,fs:2.24});bc.dataset.y0=r.miny.toFixed(2);bc.dataset.y1=r.maxy.toFixed(2);
 fit();animePetale(petale(n,d,ec,hb));requestAnimationFrame(function(){fit();});}
document.querySelectorAll('.parts input').forEach(function(i){i.addEventListener('input',upd);});window.addEventListener('resize',fit);upd();
})();
