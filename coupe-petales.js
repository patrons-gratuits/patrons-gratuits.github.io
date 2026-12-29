/* Note 89 : coupe du béret à pétales pour les pages de style (même calcul que la coupe du configurateur, beret.html).
   CoupePetales.draw(svg, {T,A,N,D,H,Ec}, {en:bool, fs:taille du texte en cm}) dessine en cm (1 unité = 1 cm), centré sur x = 0,
   et renvoie {minx,maxx,miny,maxy} (étendue du dessin, étiquettes comprises). */
(function(){
function draw(svg,P,o){o=o||{};var en=!!o.en,fs=o.fs||2.24,rd=Math.PI/180,
 LB=en?{d:'Diameter',e:'Edge',b:'Headband'}:{d:'Diamètre',e:'Bord',b:'Bandeau'},
 dec=en?'.':',',num=function(v){return String(Math.round(v*10)/10).replace('.',dec)+' cm'};
 var T=P.T,N=P.N,A=P.A,H=P.H,Ec=P.Ec,D=P.D/(T/Math.PI);
 var L=(T/N+0.4)+A/N,r1=T/Math.PI/2,r2=r1*D,x11=L/2-r2*Math.PI/N,a10x=L/2+r2*Math.cos(89.9049*rd);
 var l1=Math.hypot(a10x-x11,r2*Math.sin(89.9049*rd)),l2=Math.hypot(x11,r2-r1);
 function pt(p,l,a){return[p[0]+l*Math.cos(a*rd),p[1]+l*Math.sin(a*rd)];}
 var Bref=pt(pt(pt([0,0],l1,350),3,270),l2,190),b2y=Bref[1]-l2*Math.sin(190*rd)+2,b1y=b2y+Ec,
 sl=Math.asin(Math.max(.03,Math.min(.7,-b1y/l1)))/rd,dl=10-sl,
 B=[0,0],B1=pt(B,l1,360-sl),B2=pt(B1,Ec,270),B3=pt(B2,l2,190),B4=pt(B3,H-1,270);
 var k=Math.min(1,Ec/3),m=.4+.6*k,sx=r2/B1[0];
 var cs=[[B,pt(B,3.60236,2.70137),pt(B1,1.90631*m,147.157+dl),B1],[B1,pt(B1,1.00879*k,344.368+dl),pt(B2,0.839085*k,15.0837),B2],[B2,pt(B2,1.54746*m,207.129),pt(B3,1.33179,3.36957),B3]];
 var mx=0,my=0;cs.forEach(function(c){for(var i=0;i<=24;i++){var t=i/24,u=1-t,x=u*u*u*c[0][0]+3*u*u*t*c[1][0]+3*u*t*t*c[2][0]+t*t*t*c[3][0],y=u*u*u*c[0][1]+3*u*u*t*c[1][1]+3*u*t*t*c[2][1]+t*t*t*c[3][1];mx=Math.max(mx,x*sx);my=Math.max(my,y);}});
 function f(p,s){return(s*sx*p[0]).toFixed(2)+','+(-p[1]).toFixed(2);}
 var CO='#5e3426',AC='#b0533a',bw=B3[0]*sx,by=-B3[1],bh=H-1,bot=by+bh;
 var d='M'+f(B,1)+cs.map(function(c){return'C'+f(c[1],1)+' '+f(c[2],1)+' '+f(c[3],1);}).join('')+'L'+f(B3,-1)+cs.slice().reverse().map(function(c){return'C'+f(c[2],-1)+' '+f(c[1],-1)+' '+f(c[0],-1);}).join('')+'Z';
 var o2='<rect x="'+(-bw).toFixed(2)+'" y="'+by.toFixed(2)+'" width="'+(2*bw).toFixed(2)+'" height="'+bh.toFixed(2)+'" fill="#c1846c" stroke="'+CO+'" stroke-width=".4" stroke-linejoin="round"/>'+
  '<path d="'+d+'" fill="#cd977f" stroke="'+CO+'" stroke-width=".4" stroke-linejoin="round"/>';
 function tx(x,y,s,a){return'<text x="'+x.toFixed(2)+'" y="'+y.toFixed(2)+'" text-anchor="'+a+'" font-size="'+fs+'" font-weight="700" fill="'+AC+'" font-family="Arial, sans-serif">'+s+'</text>';}
 function cote(x,y1,y2){return'<path d="M'+(x-.4).toFixed(2)+','+y1.toFixed(2)+' h.8 M'+x.toFixed(2)+','+y1.toFixed(2)+' V'+y2.toFixed(2)+' M'+(x-.4).toFixed(2)+','+y2.toFixed(2)+' h.8" stroke="'+AC+'" stroke-width=".12" fill="none"/>';}
 var ex=-(mx+.8),bx=-(bw+.8),e1=-B1[1],e2=-B2[1],
  ty1=(e1+e2)/2+fs*.35,ty2=Math.max((by+bot)/2+fs*.35,by+fs*.9,ty1+fs*1.3);   /* écart minimal entre « Bord » et « Bandeau » */
 var dyT=-my-1,s1=LB.e+' '+num(Ec),s2=LB.b+' '+num(H),s0=LB.d+' '+num(P.D);
 o2+=tx(0,dyT,s0,'middle')+cote(ex,e1,e2)+tx(ex-.9,ty1,s1,'end')+cote(bx,by,bot)+tx(bx-.9,ty2,s2,'end');
 svg.innerHTML=o2;
 var cw=.6*fs; /* largeur approchée d'un caractère */
 return{minx:Math.min(-mx-.5,ex-.9-cw*s1.length,bx-.9-cw*s2.length)-.3,maxx:mx+.5,miny:dyT-fs-.2,maxy:Math.max(bot,ty2)+.6,mx:mx,my:my,bot:bot};}
window.CoupePetales={draw:draw};
})();
