/* Schéma dynamique du bob : coupe transversale + 4 curseurs (guide de style) */
(function(){
var host=document.getElementById('bob-coupe-dyn'); if(!host) return;
var NS='http://www.w3.org/2000/svg';
var EN=/^en/.test(document.documentElement.lang||''),TT=EN?{DC:'Sidewall width',ANA:'Sidewall angle',EB:'Brim width',ANB:'Brim angle',tt:'Head circumference',l1:'Sidewall',l2:'width',a1:'Sidewall',a2:'angle',lb:'Brim width',ab:'Brim angle'}:{DC:'Largeur de la calotte',ANA:'Angle de la calotte',EB:'Largeur du bord',ANB:'Angle du bord',tt:'Tour de tête',l1:'Largeur',l2:'de la calotte',a1:'Angle',a2:'de la calotte',lb:'Largeur du bord',ab:'Angle du bord'};
function dec(x){x=String(x);return EN?x:x.replace('.',',');}
var R=[['DC',TT.DC,3,15,0.5,9,' cm'],['ANA',TT.ANA,70,85,1,76,'°'],['EB',TT.EB,1.5,9,0.1,6.2,' cm'],['ANB',TT.ANB,30,60,1,53,'°']];
var v={};
var f=document.createElement('div'); f.className='bcd-f';
R.forEach(function(r){v[r[0]]=r[5];
 var l=document.createElement('label'); l.innerHTML=r[1]+' <output></output><input type="range" min="'+r[2]+'" max="'+r[3]+'" step="'+r[4]+'" value="'+r[5]+'">';
 var i=l.querySelector('input'),o=l.querySelector('output');
 function u(){v[r[0]]=+i.value;o.textContent=dec(i.value)+r[6];draw();}
 i.addEventListener('input',u); o.textContent=dec(r[5])+r[6]; f.appendChild(l);});
var W=1000,H=520,svg=document.createElementNS(NS,'svg');svg.setAttribute('viewBox','0 135 1000 310');svg.setAttribute('class','bcd-s');svg.setAttribute('role','img');svg.setAttribute('aria-label',EN?'Bucket hat cut: crown width and angle, brim width and angle':'Coupe du bob\u00a0: largeur et angle de la calotte, largeur et angle du bord');
host.appendChild(svg);host.appendChild(f);
var C=60,R0=C/2/Math.PI,k=17,cx=470,y0=330,rad=Math.PI/180;
function X(r){return cx+r*k}function Y(h){return y0-h*k}
function draw(){
 var a=v.ANA*rad,b=v.ANB*rad,R1=R0-v.DC*Math.cos(a),Hh=v.DC*Math.sin(a),R2=R0+v.EB*Math.cos(b),D=v.EB*Math.sin(b);
 var F='#cd977f',S='#5e3426',G='#555',A='#fbf1e4',K='#222',CR='#fbf1e4',T='font:26px Arial,sans-serif;';
 var s='<defs><marker id="bcdm" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="'+G+'"/></marker></defs>';
 s+='<line x1="'+X(-R2-1)+'" y1="'+Y(0)+'" x2="'+X(R2+2.5)+'" y2="'+Y(0)+'" stroke="#3a6fc4" stroke-width="2.5" stroke-dasharray="9 7"/>';
 s+='<polygon points="'+X(-R0)+','+Y(0)+' '+X(R0)+','+Y(0)+' '+X(R2)+','+Y(-D)+' '+X(-R2)+','+Y(-D)+'" fill="'+F+'" stroke="'+S+'" stroke-width="5" stroke-linejoin="round"/>';
 s+='<polygon points="'+X(-R0)+','+Y(0)+' '+X(-R1)+','+Y(Hh)+' '+X(R1)+','+Y(Hh)+' '+X(R0)+','+Y(0)+'" fill="'+F+'" stroke="'+S+'" stroke-width="5" stroke-linejoin="round"/>';
 s+='<text x="'+cx+'" y="'+(Y(0)+40)+'" text-anchor="middle" style="'+T+'fill:'+CR+'">'+TT.tt+'</text>';
 function ar(x1,y1,x2,y2,c){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+(c||G)+'" stroke-width="3" marker-start="url(#bcdm)" marker-end="url(#bcdm)"/>';}
 var e=0.6,o1=1.6,nx=Math.sin(a),ny=Math.cos(a);
 var x1=X(R0-e*Math.cos(a)+nx*o1),y1=Y(e*Math.sin(a)+ny*o1),x2=X(R1+nx*o1),y2=Y(Hh+ny*o1);
 s+=ar(x1,y1,x2,y2)+'<text x="'+((x1+x2)/2+22)+'" y="'+((y1+y2)/2)+'" style="'+T+'fill:#333">'+TT.l1+'</text><text x="'+((x1+x2)/2+22)+'" y="'+((y1+y2)/2+30)+'" style="'+T+'fill:#333">'+TT.l2+'</text>';
 var mx=Math.sin(b),my=Math.cos(b),o2=1.3;
 x1=X(R0+e*Math.cos(b)+mx*o2);y1=Y(-e*Math.sin(b)+my*o2);x2=X(R2+mx*o2);y2=Y(-D+my*o2);
 s+=ar(x1,y1,x2,y2)+'<text x="'+((x1+x2)/2+30)+'" y="'+((y1+y2)/2+10)+'" style="'+T+'fill:#333">'+TT.lb+'</text>';
 var px=X(-R0),py=Y(0);
 function arc(r,t0,t1,c){var p0=[px+r*Math.cos(t0*rad),py-r*Math.sin(t0*rad)],p1=[px+r*Math.cos(t1*rad),py-r*Math.sin(t1*rad)];
  return '<path d="M'+p0+' A'+r+','+r+' 0 0 '+(t1>t0?0:1)+' '+p1+'" fill="none" stroke="'+(c||A)+'" stroke-width="3.5"/>';}
 s+=arc(62,0,v.ANA)+'<text x="'+(px+48)+'" y="'+(py-80)+'" style="'+T+'fill:'+A+'">'+TT.a1+'</text><text x="'+(px+48)+'" y="'+(py-50)+'" style="'+T+'fill:'+A+'">'+TT.a2+'</text>';
 s+=arc(70,180,180+v.ANB,K)+'<text x="'+(px-70)+'" y="'+(py+58)+'" text-anchor="end" style="'+T+'fill:'+K+'">'+TT.ab+'</text>';
 svg.innerHTML=s;
 var bb=svg.getBBox(),vy0=Math.min(135,bb.y-14),vy1=Math.max(445,bb.y+bb.height+14),vh=vy1-vy0,vw=vh*1000/310;
 svg.setAttribute('viewBox',[500-vw/2,vy0,vw,vh].join(' '));}
draw();
})();
