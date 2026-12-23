/* Açılış: tek yöne çalışan terazi. Terazi.kur({tuval, kaydirici, degis(v)}) */
(function(){const {R,TAU,bas,kutu,daire,cok,cizgi,taraf,insan}=C,cl=(v,a,b)=>v<a?a:v>b?b:v,lp=(a,b,t)=>a+(b-a)*t;
const sakin=matchMedia('(prefers-reduced-motion:reduce)').matches,rn=K.rng(11),SAC=[];for(let i=0;i<400;i++)SAC.push(rn());
function kur(o){const cv=o.tuval,c=cv.getContext('2d');let W,H,d,v=0,hed=0,vis=0,raf=0,gor=true,tut=null,tepki=0,ilk=true,bagir=0;
 function boy(){d=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d}
 function geo(){const mob=W<720,px=W*.5,py=H*(mob?.13:.15),L=mob?W*.28:Math.min(W*.29,430),a=vis*.36+.02,s=mob?Math.min(W/790,H/760):Math.min(H/690,W/1300);
  const lx=px-Math.cos(a)*L,ly=py+Math.sin(a)*L,rx=px+Math.cos(a)*L,ry=py-Math.sin(a)*L;return{mob,px,py,L,a,s,lx,ly,rx,ry,ulkeY:lp(py+H*(mob?.40:.45),H*(mob?.86:.87)+12*s,vis),kuleY:ry+H*(mob?.5:.62)-vis*H*.1,deniz:H*(mob?.86:.85)}}
 const SAL=[0,1.3,2.1,3.4,4.4,5.2,.7,2.8];
 function ulke(g,t){const y0=g.ulkeY,bat=y0-g.deniz;c.save();c.translate(g.lx,y0);c.rotate(Math.sin(t*.9)*.012+(tut?.03:0));c.scale(g.s,g.s);const w=g.mob?170:215;
  // ipler
  c.restore();cizgi(c,[g.lx,g.ly,g.lx-w*g.s*.92,y0],2.2);cizgi(c,[g.lx,g.ly,g.lx+w*g.s*.92,y0],2.2);c.save();c.translate(g.lx,y0);c.rotate(Math.sin(t*.9)*.012);c.scale(g.s,g.s);
  // toprak
  bas(c,c=>{c.moveTo(-w,0);c.lineTo(w,0);c.lineTo(w-26,26);c.lineTo(w-70,34);c.lineTo(w*.4,62);c.lineTo(w*.12,50);c.lineTo(-w*.1,84);c.lineTo(-w*.36,52);c.lineTo(-w*.62,56);c.lineTo(-w+34,24);c.closePath()},R.yesil);
  for(let i=0;i<9;i++)cizgi(c,[-w+50+i*40,14+(i%3)*6,-w+62+i*40,14+(i%3)*6],2);
  // binalar
  const bin=(x,bw,bh,renk,kat,sut)=>{bas(c,kutu(x,-bh,bw,bh),renk);const cw=bw/(sut+.6);for(let i=0;i<kat;i++)for(let j=0;j<sut;j++){const isik=SAC[(i*7+j*3+x+500)%400]>vis*1.05;c.fillStyle=isik?R.sari:R.m;c.fillRect(x+cw*(j+.42),-bh+10+i*(bh-14)/kat,cw*.55,(bh-14)/kat*.52)}};
  const yam=vis*.1;c.save();c.rotate(-yam*.5);bin(-w+18,46,96,R.beyaz,5,3);c.restore();bin(-w+70,38,70,R.pembe,4,2);
  // okul
  c.save();c.translate(-w+122,0);bas(c,kutu(0,-44,74,44),R.sari);bas(c,cok(-5,-44,37,-68,79,-44),R.kase);c.fillStyle=R.m;c.fillRect(29,-24,16,24);c.font="700 11px 'Schibsted Grotesk Variable'";c.fillText('okul',26,-31);if(vis>.45){cizgi(c,[2,-8,70,-36],4,R.m);cizgi(c,[2,-36,70,-8],4,R.m)}c.restore();
  // ağaç → otel
  for(let i=0;i<4;i++){const x=w-172+i*26,k=cl(1-(vis-.12-i*.09)*8,0,1);if(k>0){cizgi(c,[x,0,x,-22*k],4);bas(c,c=>{c.moveTo(x-15*k,-16*k);c.lineTo(x,-62*k);c.lineTo(x+15*k,-16*k);c.closePath()},'#5FA878')}else{cizgi(c,[x-5,0,x-5,-7],3);cizgi(c,[x+5,0,x+5,-7],3);cizgi(c,[x-5,-7,x+5,-7],3)}}
  const ot=cl((vis-.42)*4,0,1);if(ot>0){bas(c,kutu(w-186,-94*ot,108,94*ot),R.mavi);if(ot>.9){c.fillStyle=R.m;for(let i=0;i<4;i++)for(let j=0;j<5;j++)c.fillRect(w-179+j*20,-84+i*19,12,9);c.font="800 14px 'Schibsted Grotesk Variable'";c.fillText('★★★★★',w-172,-99)}}
  // hastane
  c.save();c.translate(w-62,0);bas(c,kutu(0,-58,50,58),R.beyaz);c.fillStyle=R.kase;c.fillRect(20,-50,10,26);c.fillRect(12,-42,26,10);c.fillStyle=R.m;c.fillRect(18,-15,14,15);c.restore();
  // halk
  const suda=bat>-46*g.s;const HL=[[-w+34,R.pembe,'kasket'],[-w+104,R.mavi,'topuz'],[-14,R.sari,'yok'],[14,R.yesil,'kasket'],[40,R.pembe,'bere'],[62,R.beyaz,'topuz'],[-w+206,R.kase,'yok'],[w-92,R.mavi,'yok']];
  HL.forEach((h,i)=>{const pan=cl((vis-.2)*1.6,0,1)*(sakin?0:1);insan(c,h[0]+Math.sin(t*(3+i%3)+SAL[i])*3*pan,-Math.abs(Math.sin(t*(4+i%2)+SAL[i]))*5*pan,.98,{renk:h[1],sapka:h[2],snorkel:suda&&i%4!==3,kol:i===3?1:pan*Math.sin(t*6+SAL[i]),telefon:i===3})});
  if(vis>.3){c.font="700 13px 'Schibsted Grotesk Variable'";const s=['çok şükür','bu da geçer','yayın var, bi dk'][Math.floor(t/2.6)%3];const tw=c.measureText(s).width;bas(c,c=>c.roundRect(20,-78,tw+18,24,5),R.beyaz,2,0);cizgi(c,[34,-54,28,-42],2);c.fillStyle=R.m;c.fillText(s,29,-61)}
  c.restore();return bat}
 function kule(g,t){const s=g.s,y=g.kuleY,kw=g.mob?96:122,kat=Math.round(6+vis*(g.mob?20:23)),kh=g.mob?17:19;
  cizgi(c,[g.rx,g.ry,g.rx-118*s,y],2.2);cizgi(c,[g.rx,g.ry,g.rx+118*s,y],2.2);c.save();c.translate(g.rx,y);c.scale(s,s);
  bas(c,cok(-132,0,132,0,112,20,-112,20),R.gri);
  const top=-kat*kh-30;bas(c,kutu(-kw/2-14,-34,kw+28,34),R.m,2.4,0);c.fillStyle=R.sari;for(let i=0;i<5;i++)c.fillRect(-kw/2-4+i*(kw+8)/5,-26,(kw+8)/5-7,20);
  bas(c,kutu(-kw/2,top,kw,-top-34),R.beyaz);for(let i=0;i<kat-1;i++){const fy=top+6+i*kh;c.fillStyle=R.m;c.fillRect(-kw/2,fy+kh-5,kw,1.6);for(let j=0;j<6;j++){c.fillStyle=SAC[(i*5+j*11+Math.floor(t*.5+j))%400]>.24?R.sari:R.m;c.fillRect(-kw/2+6+j*(kw-8)/6,fy,(kw-8)/6-4,kh-8)}}
  // iştirak tabelaları
  const TB=[['fondip',R.yesil],['kayyum express',R.kase],['buzla',R.mavi],['rozetmatik',R.pembe],['çamsız resort',R.yesil],['butlansan',R.sari],['trolsan',R.mavi]];c.font="800 12.5px 'Schibsted Grotesk Variable'";TB.forEach((b,i)=>{const fy=-62-i*kh*3.2;if(fy-14<top+8)return;const w=c.measureText(b[0]).width+16,sag=i%2,x=sag?kw/2-10:-kw/2-w+10;bas(c,kutu(x,fy,w,20),b[1],2,2);c.fillStyle=b[1]===R.kase?'#fff':R.m;c.fillText(b[0],x+8+1.5,fy+15.5)});
  // çatı: vinç + jet
  c.save();c.translate(0,top);cizgi(c,[-kw/2+14,0,-kw/2+14,-46],4);cizgi(c,[-kw/2-14,-40,kw/2+18,-40],3.4);cizgi(c,[-kw/2+14,-52,kw/2+6,-40],1.8);cizgi(c,[kw/2+6,-40,kw/2+6,-20+Math.sin(t)*4],1.8);bas(c,kutu(kw/2-3,-20+Math.sin(t)*4,18,12),R.sari,2,1.5);
  const ek=cl((vis-.5)*3,0,1);if(ek>0){c.save();c.translate(6,-8);c.scale(ek,ek);bas(c,c=>{c.moveTo(-26,0);c.quadraticCurveTo(-26,-11,-8,-12);c.lineTo(22,-12);c.lineTo(31,-22);c.lineTo(34,-22);c.lineTo(31,-3);c.quadraticCurveTo(28,0,20,0);c.closePath()},R.beyaz,2,1.5);c.fillStyle=R.m;for(let i=0;i<4;i++)c.fillRect(-12+i*8,-9,4,3.4);cizgi(c,[-2,-3,12,5],3);c.restore()}c.restore();
  c.restore();
  // güvenlik: Kuruduk
  K.asker(c,g.rx-92*s,y-1,.56*s,{tip:'kayisi',t,yuru:.35});c.save();c.translate(g.rx+94*s,y-1);c.scale(-1,1);K.asker(c,0,0,.56*s,{tip:'incir',t:t+1,yuru:.35});c.restore();return{top:y+top*s}}
 function adalet(g,t){const s=g.s*(g.mob?1.0:1.12),yer=g.deniz-6;c.save();c.translate(g.px,yer);c.scale(s,s);const boy=(yer-g.py)/s,kol=-boy,om=-Math.min(boy*.62,300);
  bas(c,cok(-66,40,-54,0,54,0,66,40),R.gri);c.fillStyle=R.m;c.font="750 13px 'Schibsted Grotesk Variable'";c.textAlign='center';c.fillText('tarafsız bölge',1,24);c.textAlign='left';
  // direk kol
  cizgi(c,[20,om+20,30,(om+kol)/2,2,kol+8],15);cizgi(c,[20,om+20,30,(om+kol)/2,2,kol+8],9.5,R.beyaz);
  // elbise
  bas(c,c=>{c.moveTo(-26,om+8);c.quadraticCurveTo(-30,om*.5,-50,0);c.lineTo(50,0);c.quadraticCurveTo(32,om*.5,27,om+8);c.quadraticCurveTo(0,om-6,-26,om+8);c.closePath()},R.beyaz);
  for(const q of[-26,-9,10,28])cizgi(c,[q*.6,om*.46,q*1.3,-6],1.8);cizgi(c,[-27,om*.62,28,om*.62],5,R.kase);
  // öbür kol: arkadan zarf
  const z=cl((vis-.18)*1.9,0,1);cizgi(c,[-22,om+20,-50,om*.72,-40,om*.52],15);cizgi(c,[-22,om+20,-50,om*.72,-40,om*.52],9.5,R.beyaz);if(z>0){c.save();c.translate(-42,om*.5);c.rotate(-.25);c.scale(.5+z*.9,.5+z*.9);bas(c,kutu(-25,-10,38,25),R.sari,2,2);cizgi(c,[-25,-10,-6,5,13,-10],2);c.restore()}
  // baş
  c.save();c.translate(0,om-24);c.rotate(vis*.14);bas(c,c=>{c.ellipse(0,0,21,25,0,0,TAU)},R.beyaz);c.fillStyle=R.m;c.beginPath();c.moveTo(-22,-2);c.quadraticCurveTo(-26,-32,0,-31);c.quadraticCurveTo(26,-32,22,-2);c.quadraticCurveTo(12,-19,0,-18);c.quadraticCurveTo(-12,-19,-22,-2);c.fill();c.beginPath();c.arc(0,-35,10,0,TAU);c.fill();
  // göz bandı kayar
  const bn=vis*13;cizgi(c,[-20,-3,20,-3-bn],12,R.kase);cizgi(c,[-20,-3,-38,8+Math.sin(t*2)*3],6,R.kase);cizgi(c,[-21,-5,-34,18+Math.sin(t*2+1)*3],5,R.kase);
  if(vis>.22){const ac=cl((vis-.22)*4,0,1);c.fillStyle='#fff';c.beginPath();c.ellipse(9,2,6.5,5*ac,0,0,TAU);c.fill();c.strokeStyle=R.m;c.lineWidth=1.8;c.stroke();c.fillStyle=R.m;c.beginPath();c.arc(11.5,2,2.7*ac,0,TAU);c.fill()}
  cizgi(c,vis<.3?[-6,14,7,14]:[-7,12,2,16,10,10],2.4);c.restore();c.restore()}
 function deniz(g,t){const y=g.deniz;c.fillStyle=R.m;c.beginPath();c.moveTo(0,H);c.lineTo(0,y);for(let x=0;x<=W+18;x+=18)c.lineTo(x,y+Math.sin(x*.021+t*1.5)*5+Math.sin(x*.047-t)*2.5);c.lineTo(W+18,H);c.lineTo(0,H);c.globalAlpha=.93;c.fill();
  c.fillStyle=R.mavi;c.globalAlpha=.55;c.font="700 "+(g.mob?13:15)+"px 'Schibsted Grotesk Variable'";for(let i=0;i<7;i++){const x=((i*241+t*13)%(W+160))-90;c.fillText(['borç','faiz','aidat','garanti ödemesi','ek süre','dosya masrafı','üstü kalsın'][i],x,y+30+(i%3)*((H-y-34)/3)+Math.sin(t+i)*3)}c.globalAlpha=1}
 function ciz(t){const g=geo();c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,W,H);
  // güneş-kaşe
  const gx=W*(g.mob?.16:.13),gy=H*(g.mob?.2:.26),gr=g.mob?44:74;c.save();c.translate(gx,gy);c.rotate(-.2);c.strokeStyle=c.fillStyle=R.kase;c.lineWidth=gr*.06;c.globalAlpha=.92;for(const q of[1,.7]){c.beginPath();c.arc(0,0,gr*q,0,TAU);c.stroke()}c.font="800 "+gr*.2+"px 'Schibsted Grotesk Variable'";c.textAlign='center';const T='memleket holding ★ uygundur ★  ';for(let i=0;i<T.length;i++){c.save();c.rotate(i/T.length*TAU);c.fillText(T[i],0,-gr*.78);c.restore()}c.font="800 "+gr*.27+"px 'Schibsted Grotesk Variable'";c.fillText('görüldü',0,-gr*.02);c.fillText(vis>.6?'unutuldu':'geçildi',0,gr*.29);c.restore();
  // terazi kolu
  const dn=x=>{};cizgi(c,[g.lx,g.ly,g.rx,g.ry],11);cizgi(c,[g.lx,g.ly,g.rx,g.ry],5,R.sari);for(const q of[[g.lx,g.ly],[g.rx,g.ry],[g.px,g.py]])bas(c,daire(q[0],q[1],8),R.kase,2.4,0);
  const kl=kule(g,t);adalet(g,t);ulke(g,t);deniz(g,t);return g}
 let t0=0,T=0;function don(ms){raf=0;if(!gor||document.hidden)return;const dt=Math.min(.05,(ms-t0)/1000||.016);t0=ms;T+=dt;const ipu=ilk&&!sakin&&!tut?Math.max(0,Math.sin(T*1.25))*.07:0;vis+=(v+ipu-vis)*Math.min(1,dt*7);ciz(T);o.degis&&o.degis(vis,v);raf=requestAnimationFrame(don)}
 function ayarla(n,kaynak){n=cl(n,0,1);if(n<v-.004){o.geri&&o.geri();if(o.kaydirici)o.kaydirici.value=v*100;return}ilk=false;v=Math.max(v,n);if(o.kaydirici)o.kaydirici.value=v*100}
 cv.addEventListener('pointerdown',e=>{const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,g=geo();if(Math.abs(x-g.lx)<240*g.s&&y>g.ly&&y<g.ulkeY+110*g.s){tut={y:e.clientY,v};cv.setPointerCapture(e.pointerId);cv.style.cursor='grabbing';e.preventDefault()}});
 cv.addEventListener('pointermove',e=>{const g=geo(),r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;if(tut)ayarla(tut.v+(e.clientY-tut.y)/(H*.36));else cv.style.cursor=Math.abs(x-g.lx)<230*g.s&&y>g.ly&&y<g.ulkeY+90*g.s?'grab':''});
 const bir=()=>{tut=null;cv.style.cursor=''};cv.addEventListener('pointerup',bir);cv.addEventListener('pointercancel',bir);
 cv.addEventListener('touchstart',e=>{const r=cv.getBoundingClientRect(),x=e.touches[0].clientX-r.left,y=e.touches[0].clientY-r.top,g=geo();if(Math.abs(x-g.lx)<200*g.s&&y>g.ly+40&&y<g.ulkeY+70*g.s&&v<.98)e.preventDefault()},{passive:false});
 if(o.kaydirici)o.kaydirici.addEventListener('input',e=>ayarla(e.target.value/100));
 const bas0=()=>{if(!raf&&gor&&!document.hidden){t0=performance.now();raf=requestAnimationFrame(don)}};new IntersectionObserver(e=>{gor=e[0].isIntersecting;bas0()}).observe(cv);document.addEventListener('visibilitychange',bas0);boy();let z;new ResizeObserver(()=>{clearTimeout(z);z=setTimeout(boy,60)}).observe(cv);bas0();
 return{ayarla,get v(){return v}}}
window.Terazi={kur}})();
