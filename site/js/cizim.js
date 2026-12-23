/* Baskı işi çizim: mürekkep kontur + kaymış renk (kopya kâğıdı nüshaları) */
(function(){
const R={m:'#17183B',mavi:'#A8CBE8',pembe:'#F3A6B8',sari:'#F7D03C',yesil:'#9FCFA0',beyaz:'#FFFFFF',kase:'#D9202B',gri:'#C5C8D4'};
const TAU=Math.PI*2;
/* kaymış baskı: önce renk (3px kayık), sonra kontur */
function bas(c,yol,renk,k,kay){k=k===undefined?2.4:k;kay=kay===undefined?2.6:kay;if(renk){c.save();c.translate(kay,kay);c.beginPath();yol(c);c.fillStyle=renk;c.fill();c.restore()}if(k){c.beginPath();yol(c);c.strokeStyle=R.m;c.lineWidth=k;c.lineJoin='round';c.lineCap='round';c.stroke()}}
const kutu=(x,y,w,h)=>c=>c.rect(x,y,w,h),daire=(x,y,r)=>c=>c.arc(x,y,r,0,TAU),cok=(...p)=>c=>{c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.closePath()};
function cizgi(c,p,w,col){c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.strokeStyle=col||R.m;c.lineWidth=w||2.4;c.lineCap='round';c.lineJoin='round';c.stroke()}
function taraf(c,x,y,w,h,ad,col){c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.beginPath();for(let i=-h;i<w;i+=ad){c.moveTo(x+i,y+h);c.lineTo(x+i+h,y)}c.strokeStyle=col||R.m;c.lineWidth=1.3;c.stroke();c.restore()}
/* vatandaş: opt{renk, sapka:'kasket|yok|topuz|bere', snorkel, kol:-1..1, telefon} ayak (x,y), boy~34*s */
function insan(c,x,y,s,o){o=o||{};c.save();c.translate(x,y);c.scale(s,s);
 cizgi(c,[-3,0,-3,-9],2.6);cizgi(c,[3,0,3,-9],2.6);bas(c,c=>{c.moveTo(-6,-8);c.lineTo(-5,-20);c.quadraticCurveTo(0,-24,5,-20);c.lineTo(6,-8);c.closePath()},o.renk||R.sari,1.8,1.4);
 const k=o.kol||0;cizgi(c,[-5,-19,-10,-14-k*9],2.2);cizgi(c,[5,-19,10,-14-(o.kol2===undefined?k:o.kol2)*9],2.2);if(o.telefon){c.fillStyle=R.m;c.fillRect(8,-29,5,8)}
 bas(c,daire(0,-28,5.4),R.beyaz,1.8,1);c.fillStyle=R.m;c.fillRect(-2.6,-29,1.7,2);c.fillRect(1.4,-29,1.7,2);
 if(o.sapka==='kasket'){c.beginPath();c.moveTo(-6,-30.5);c.quadraticCurveTo(0,-38,6,-30.5);c.lineTo(9,-30.5);c.closePath();c.fill()}else if(o.sapka==='topuz'){c.beginPath();c.arc(0,-30,5.6,Math.PI,0);c.fill();c.beginPath();c.arc(0,-36.5,2.7,0,TAU);c.fill()}else if(o.sapka==='bere'){bas(c,c=>{c.moveTo(-6,-30);c.quadraticCurveTo(0,-41,6,-30);c.closePath()},R.kase,1.6,.8)}else{c.beginPath();c.arc(0,-30,5.7,Math.PI*1.05,-.1);c.fill()}
 if(o.snorkel){bas(c,c=>c.roundRect(-5,-31,10,5,2),R.mavi,1.5,0);cizgi(c,[5,-25,8.5,-25,8.5,-42],2.2,R.kase)}
 c.restore()}
window.C={R,TAU,bas,kutu,daire,cok,cizgi,taraf,insan};
})();
