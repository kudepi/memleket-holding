/* Açılış, menü, arama, şirket pencereleri */
(function(){const{$,$$,sakin,kacir,SR}=Y;
$$('.amblem').forEach(a=>a.innerHTML=HOLDING);
/* iframe içinde çapa bağlantıları */
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const h=$(a.getAttribute('href'));if(h){e.preventDefault();menu(false);h.scrollIntoView();h.tabIndex=-1;h.focus({preventScroll:true})}});
function menu(a){$('#menu').classList.toggle('acik',a);$('#menuAc').setAttribute('aria-expanded',a)}$('#menuAc').onclick=()=>menu(!$('#menu').classList.contains('acik'));

/* başlık: MEMLEKET daralır, HOLDING genişler */
const s1=$('#soz1'),s2=$('#soz2'),h1=$('#baslik');let sonV=-1;
function en(el,wd,boy){el.style.fontVariationSettings=`'wdth' ${wd.toFixed(1)}`;if(boy)el.style.fontSize=boy+'px'}
function baslik(v,zor){if(!zor&&Math.abs(v-sonV)<.003)return;sonV=v;const cs=getComputedStyle(h1),W=h1.clientWidth-parseFloat(cs.paddingLeft)*2;
 if(innerWidth<=760){[[s1,62+78*v],[s2,140-72*v]].forEach(([el,w])=>{en(el,w,100);el.style.width='max-content';const g=el.getBoundingClientRect().width;el.style.fontSize=(100*W/g*.995)+'px'});return}
 const f=Math.min(innerWidth*.148,innerHeight*.27);en(s1,132-78*v,f);en(s2,54+78*v,f);const a=s1.getBoundingClientRect().width,b=s2.getBoundingClientRect().width,k=(W-f*.2)/(a+b);s1.style.fontSize=s2.style.fontSize=f*k+'px';h1.style.height=''}
const pm=$('#payM'),ph=$('#payH'),cek=$('#cek'),not=$('#geriNot');let nz,ng=0;const GN=['Bu terazi tek yöne çalışır.','Geri alma tuşu bu modelde yok.','Yukarı çekmek için hukuk bölümümüze yazın. Hukuk bölümümüz yok.','Israr etmeyin, yay kırık.'];
Terazi.kur({tuval:$('#terazi'),kaydirici:cek,degis(vis,v){baslik(Math.max(0,Math.min(1,vis)));const m=Math.round(50-49*vis);pm.textContent='%'+m;ph.textContent='%'+(100-m);cek.style.setProperty('--d',v*100+'%')},geri(){if(not.classList.contains('gor'))return;not.textContent=GN[ng++%4];not.classList.add('gor');clearTimeout(nz);nz=setTimeout(()=>not.classList.remove('gor'),2200)}});
document.fonts.ready.then(()=>baslik(Math.max(0,sonV),1));addEventListener('resize',()=>baslik(Math.max(0,sonV),1));

BOLUM.hepsi();BORSA();
/* kayan bant */
(function(){const L=OLAY.filter(o=>o.t>='2026-09').slice().reverse().filter((o,i)=>i%2===0).slice(0,16),h=L.map(o=>`<span>${LOGO(o.s)}${o.b}<b>${SR[o.s].ad}</b><i>${Y.yuz(o.y)}</i></span>`).join('');$('#bant').innerHTML=h+h})();
/* canlı hisse */
let f=Y.fiyat;const hz=()=>{$('#hisse').textContent=f.toLocaleString('tr-TR',{minimumFractionDigits:2,maximumFractionDigits:2})};hz();$('#hisseArtis').textContent='%35';setInterval(()=>{if(document.hidden)return;f+=Math.random()*1.9;hz()},1700);
/* menüde neredeyiz */
const ML=$$('#menu a'),IO=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting)ML.forEach(a=>a.getAttribute('href')==='#'+x.target.id?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))}),{rootMargin:'-45% 0px -50% 0px'});$$('main>section').forEach(s=>IO.observe(s));
new IntersectionObserver(e=>document.body.classList.toggle('sessiz',e[0].isIntersecting),{rootMargin:'-80px 0px -88% 0px'}).observe($('#isiksiz'));

/* şirket penceresi */
const D=$('#sirket');let temiz=null;const SI=SIRKET.map(s=>s.id);
Y.sirketAc=id=>{if($('#ara').open)$('#ara').close();const s=SR[id],i=SI.indexOf(id),ol=OLAY.filter(o=>o.s===id).slice().reverse();if(temiz){temiz();temiz=null}D.style.cssText=`--z:${s.z};--y:${s.y};--v:${s.v}`;const ok=y=>SI[(i+y+40)%40];
 D.innerHTML=`<header class="s-ust">${LOGO(id)}<div><b id="sirketAd">${s.ad}</b><i>${s.tur}</i></div><nav><button class="ikon" data-g="${ok(-1)}" aria-label="Önceki şirket: ${SR[ok(-1)].ad}"><svg viewBox="0 0 24 24"><path d="M15 4l-8 8 8 8"/></svg></button><button class="ikon" data-g="${ok(1)}" aria-label="Sonraki şirket: ${SR[ok(1)].ad}"><svg viewBox="0 0 24 24"><path d="M9 4l8 8-8 8"/></svg></button><button class="ikon" id="sKapat" aria-label="Kapat"><svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19"/></svg></button></nav></header>
 <div class="s-ana"><div><h2 class="dev" tabindex="-1" autofocus>${s.s}</h2><p class="s-metin">${s.t}</p></div><div class="alet"></div></div>
 <div class="s-urun">${s.u.map(u=>`<div><b>${u[0]}</b><p>${u[1]}</p></div>`).join('')}</div>
 <div class="s-yorum"><blockquote>${s.m[1]}</blockquote><cite>${s.m[0]}</cite></div>
 ${ol.length?`<div class="s-faal"><h3>Son faaliyetlerimiz</h3>${ol.map(o=>Y.satir(o,1)).join('')}</div>`:''}
 <p class="s-kucuk">${s.k}</p>`;
 if(!D.open){D.showModal();document.documentElement.style.overflow='hidden'}D.scrollTop=0;const r=ALET[s.a||'santral']($('.alet',D),s);temiz=typeof r==='function'?r:null;
 $('#sKapat').onclick=()=>D.close();$$('[data-g]',D).forEach(b=>b.onclick=()=>{const y=b.getAttribute('aria-label')[0]==='Ö'?0:1;Y.sirketAc(b.dataset.g);$$('[data-g]',D)[y].focus()})};
D.addEventListener('close',()=>{if(temiz){temiz();temiz=null}D.innerHTML='';document.documentElement.style.overflow=''});
D.addEventListener('keydown',e=>{if(e.target.matches('input,textarea'))return;if(e.key==='ArrowRight')$$('[data-g]',D)[1].click();if(e.key==='ArrowLeft')$$('[data-g]',D)[0].click()});

/* arama */
const A=$('#ara'),ak=$('#araKutu'),as=$('#araSon'),kucuk=s=>s.toLocaleLowerCase('tr');
function ara(){const q=kucuk(ak.value.trim()),S=SIRKET.filter(s=>!q||kucuk(s.ad+s.tur+s.s+s.t).includes(q)).slice(0,q?6:7),E=q?OLAY.filter(o=>kucuk(o.b+o.e+o.o).includes(q)).slice(-14).reverse():[];
 as.innerHTML=S.map(s=>`<button data-sa="${s.id}" style="--z:${s.z};--y:${s.y};--v:${s.v}"><span>${LOGO(s.id)}</span><div><b>${s.ad}</b><i>${s.s}</i></div></button>`).join('')+E.map(o=>`<button data-o="${o.i}" style="--z:${SR[o.s].z};--y:${SR[o.s].y};--v:${SR[o.s].v}"><span>${LOGO(o.s)}</span><div><b>${o.b}</b><i>${o.e}</i></div></button>`).join('')||'<p>Sonuç yok. Aradığınız şeye erişim engeli getirilmiş olabilir.</p>';
 $$('[data-sa]',as).forEach(b=>b.onclick=()=>Y.sirketAc(b.dataset.sa));$$('[data-o]',as).forEach(b=>b.onclick=()=>{A.close();Y.olayaGit(b.dataset.o);$('#borsa').scrollIntoView()})}
const ac=()=>{ak.value='';ara();A.showModal();ak.focus()};$('#araAc').onclick=ac;ak.addEventListener('input',ara);ak.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();const b=$('button',as);b&&b.click()}});
addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key==='k'){e.preventDefault();if(!A.open)ac()}});
[A,$('#yasal')].forEach(d=>d.addEventListener('click',e=>{if(e.target===d)d.close()}));

/* yasal metinler */
const kesin=OLAY.filter(o=>o.d==='kesin').length;
const YM={gizlilik:['Gizlilik politikamız','Gizliliğinize saygı duyuyoruz. Onu ilk ihlal eden biz olmayacağımız için içimiz rahat.','Bu sitenin sunucusu, takip kodu ve veri tabanı yok. Yazdığınız her şey tarayıcınızda kalır, sayfa kapanınca silinir. Bu cümle doğrudur, alışık olmadığınızı biliyoruz.'],
cerez:['Çerez politikamız','Çerez kullanmıyoruz. Enflasyondan önce kullanıyorduk, artık un bulamıyoruz.','Gerçekten hiçbir çerez yerleştirilmez.'],
kvkk:['Aydınlatma metni','Aydınlatma yükümlülüğümüz tasarruf genelgesi kapsamında saat 23.00\'e kadar geçerlidir.','Kişisel veriniz toplanmaz. Toplanmışını isterseniz Sızıntı bölümümüze sorun.'],
kaynak:['Kaynaklar ve yöntem',`Arşivde ${OLAY.length} olay var. Bunların ${kesin} tanesi gerçekleşmiş ve haberleştirilmiş olay, kalanı “iddia” ya da “dava sürüyor” diye işaretli. Her kaydın altında kaynağı, varsa karşı tarafın cevabı ya da hukuki durumu “şerh” olarak duruyor.`,'Espri, şirket adı, hisse fiyatı ve yüzdeler kurgudur. Bilgiler Aralık 2026 itibarıyladır. Bazı kayıtlar tek bir habere dayanır; bir şey yayımlamadan önce kaynağını açıp okuyun.']};
const Z=$('#yasal');$$('[data-yasal]').forEach(b=>b.onclick=()=>{const y=YM[b.dataset.yasal];Z.innerHTML=`<h3>${y[0]}</h3><p>${y[1]}</p><p>${y[2]}</p><button class="dugme">Okudum sayılır</button>`;$('.dugme',Z).onclick=()=>Z.close();Z.showModal()});
/* çerez */
const C=$('#cerez');let cg=false;addEventListener('scroll',function s(){if(scrollY>innerHeight*.9&&!cg){cg=true;C.hidden=false;removeEventListener('scroll',s)}},{passive:true});$('#cerezEvet').onclick=()=>{C.hidden=true};$('#cerezHayir').onclick=()=>{$('p',C).innerHTML='<b>Reddiniz kabul edildi</b>Kabul olarak işlendi. Demokrasinin gereği.';$('#cerezHayir').remove();$('#cerezEvet').textContent='Peki'};
})();
