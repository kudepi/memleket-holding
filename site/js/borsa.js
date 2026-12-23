/* Hisse grafiği ve faaliyet raporu. Fiyat kurgu, olaylar gerçek. */
(function(){const{$,$$,sakin,SR,kay}=Y,AY=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
const AL={iktidar:'İktidar',muhalefet:'Muhalefet',medya:'Medya',para:'Para',adalet:'Adalet',dış:'Dış işler',spor:'Spor','gündelik':'Gündelik hayat'},DU={kesin:'',iddia:'İddia',dava:'Dava sürüyor'};
const tarih=t=>{const[y,a]=t.split('-');return a?AY[a-1]+' '+y:y},yuz=y=>(y<0?'−%':'%')+Math.abs(y).toLocaleString('tr-TR');
Y.tarih=tarih;Y.yuz=yuz;
/* seriler */
let p=10,m=10;const aylik={};OLAY.forEach(o=>{const[y,a]=o.t.split('-'),k=y+'-'+(a||'06');(aylik[k]=aylik[k]||[]).push(o)});
Object.keys(aylik).sort().forEach(k=>{const[y,a]=k.split('-').map(Number);aylik[k].forEach((o,i)=>{o.x=y+(a-1+(i+.5)/aylik[k].length)/12;p*=1+Math.min(18,o.y)*.0022+.004;m*=1-.0068;o.p=p;o.m=m})});const O=OLAY.slice().sort((a,b)=>a.x-b.x),SON=O[O.length-1];Y.fiyat=SON.p*10;
const sirketEt=(id,yz)=>{const s=SR[id];return`<button class="olay-sirket" data-s="${id}" style="--z:${s.z};--y:${s.y};--v:${s.v}"><span>${LOGO(id)}</span>${yz===0?'':s.ad}</button>`};
const satir=(o,z)=>`<div class="satir">${z?`<time>${tarih(o.t)}</time>`:sirketEt(o.s)}<div><h4>${z?'':tarih(o.t)+', '}${o.b}${DU[o.d]?` <span class="durum">${DU[o.d]}</span>`:''}</h4><q>${o.e}</q><p>${o.o}${o.c?' <b>Şerh:</b> '+o.c:''} ${kay(o.k)}</p></div><span class="olay-yuz${o.y<0?' eksi':''}">${yuz(o.y)}</span></div>`;
Y.satir=satir;
function borsa(){const g=$('#grafik'),kart=$('#olay');let sec=O.length-1,alan='',W,H,X,YY;
 const uygun=o=>!alan||o.a===alan;
 function ciz(){W=g.clientWidth;H=g.clientHeight;const mob=W<620,L=6,R=W-(mob?16:24),T=44,B=H-62;const mn=2016.4,mx=2027.05,pm=SON.p*1.04;X=x=>L+(x-mn)/(mx-mn)*(R-L);YY=v=>B-(Math.sqrt(v)-1)/(Math.sqrt(pm)-1)*(B-T);
  const yol=k=>{let d=`M${X(mn)} ${YY(10)}`;O.forEach(o=>{const x=X(o.x).toFixed(1);d+=`H${x}V${YY(o[k]).toFixed(1)}`});return d+`H${R}`};
  let s='';for(const v of mob?[50,150]:[25,75,150])if(v<pm)s+=`<path d="M${L} ${YY(v)}H${R}" stroke="rgba(23,24,59,.14)"/><text x="${L}" y="${YY(v)-6}">${(v*10).toLocaleString('tr-TR')}</text>`;
  for(let y=2017;y<=2026;y+=mob?3:1)s+=`<text x="${X(y)}" y="${H-10}" text-anchor="middle">${y}</text>`;
  s+=`<path d="${yol('m')}" fill="none" stroke="#17183B" stroke-width="2.500"/><path d="${yol('p')}" fill="none" stroke="#D9202B" stroke-width="3.500"/>`;
  s+=`<g id="serit">${O.map((o,i)=>`<path d="M${X(o.x).toFixed(1)} ${H-50}v18" stroke="#17183B" stroke-width="${mob?1.4:2}" data-i="${i}" opacity="${uygun(o)?1:.13}"/>`).join('')}</g>`;
  s+=`<text class="cizgi-et" x="${R-4}" y="${YY(SON.p)-14}" text-anchor="end">Memleket Holding</text><text class="cizgi-et" x="${mob?L+4:X(2017.1)}" y="${YY(10)-12}">Memleket</text>`;
  s+=`<g id="im"><path d="M0 ${T-20}V${H-30}" stroke="#17183B" stroke-width="1.500"/><circle r="8" fill="#D9202B" stroke="#fff" stroke-width="3"/><path d="M0 ${H-54}v26" stroke="#D9202B" stroke-width="5"/></g>`;
  g.innerHTML=`<svg aria-hidden="true">${s}</svg>`;imle()}
 function imle(){const o=O[sec],im=$('#im',g);im.setAttribute('transform',`translate(${X(o.x)} 0)`);$('circle',im).setAttribute('cy',YY(o.p))}
 function goster(i){sec=i;const o=O[i],s=SR[o.s];imle();const L=O.filter(uygun);
  kart.innerHTML=`<div class="olay-ust">${sirketEt(o.s)}<span class="olay-yuz${o.y<0?' eksi':''}">${yuz(o.y)}</span></div><h3>${o.b}</h3><blockquote>${o.e}</blockquote><p class="olay-olgu"><b>${tarih(o.t)}.</b> ${DU[o.d]?`<span class="durum">${DU[o.d]}</span> `:''}${o.o}${o.c?` <b>Şerh:</b> ${o.c}`:''}</p><div class="olay-alt">${kay(o.k,'Kaynağı oku')}<div><button class="ikon" aria-label="Önceki olay"><svg viewBox="0 0 24 24"><path d="M15 4l-8 8 8 8"/></svg></button><button class="ikon" aria-label="Sonraki olay"><svg viewBox="0 0 24 24"><path d="M9 4l8 8-8 8"/></svg></button></div></div>`;
  const b=$$('.olay-alt button',kart);b[0].onclick=()=>git(-1);b[1].onclick=()=>git(1)}
 function git(y){let i=sec;for(let n=0;n<O.length;n++){i=(i+y+O.length)%O.length;if(uygun(O[i]))break}goster(i)}Y.olayaGit=id=>{alan='';suz();goster(O.findIndex(o=>o.i===id))};
 const bul=e=>{const x=e.clientX-g.getBoundingClientRect().left;let b=sec,m=1e9;O.forEach((o,i)=>{if(!uygun(o))return;const q=Math.abs(X(o.x)-x);if(q<m){m=q;b=i}});if(b!==sec)goster(b)};
 g.addEventListener('pointermove',bul);g.addEventListener('pointerdown',bul);g.addEventListener('touchmove',e=>bul(e.touches[0]),{passive:true});g.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();git(e.key==='ArrowRight'?1:-1)}});
 const k=$('#alanlar'),A=['',...Object.keys(AL)];k.innerHTML=A.map(a=>`<button data-a="${a}">${a?AL[a]:'Hepsi'}<small>${a?O.filter(o=>o.a===a).length:O.length}</small></button>`).join('');
 function suz(){$$('button',k).forEach(b=>b.setAttribute('aria-pressed',b.dataset.a===alan));ciz();if(!uygun(O[sec]))git(-1);if(!$('#rapor').hidden)rapor()}$$('button',k).forEach(b=>b.onclick=()=>{alan=b.dataset.a;suz()});
 let aranan='';function rapor(){const r=$('#rapor');if(!r.dataset.k){r.dataset.k=1;r.innerHTML='<div class="rapor-ara"><input aria-label="Raporda ara" placeholder="Raporda ara: diploma, soğan, hakem…"><span id="raporSay"></span></div><div id="raporIc"></div>';$('input',r).oninput=e=>{aranan=e.target.value.toLocaleLowerCase('tr');rapor()}}
  const L=O.filter(o=>uygun(o)&&(!aranan||(o.b+o.e+o.o+SR[o.s].ad).toLocaleLowerCase('tr').includes(aranan))).reverse();$('#raporSay').textContent=L.length+' olay';const Yl=[...new Set(L.map(o=>o.t.slice(0,4)))];$('#raporIc').innerHTML=L.length?Yl.map(y=>`<section class="rapor-yil"><h3>${y}</h3><div>${L.filter(o=>o.t.startsWith(y)).map(o=>satir(o)).join('')}</div></section>`).join(''):`<p style="padding:24px 0">Bu kelimeyle kayıt yok. Yaşanmadığından değil, biz bulamadık.${alan?' Şu an yalnızca “'+AL[alan]+'” süzgecine bakıyorsunuz.':''}</p>`}
 $('#raporAc').onclick=e=>{const r=$('#rapor'),a=r.hidden;r.hidden=!a;e.target.setAttribute('aria-expanded',a);e.target.textContent=a?'Faaliyet raporunu kapat':'On yıllık faaliyet raporunu aç';if(a)rapor()};
 document.addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(b)Y.sirketAc(b.dataset.s)});
 suz();goster(O.findIndex(o=>o.i==='c76'));new ResizeObserver(()=>requestAnimationFrame(()=>{if(g.clientWidth!==W||g.clientHeight!==H)ciz()})).observe(g)}
window.BORSA=borsa})();
