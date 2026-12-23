/* Yönetim kurulu portreleri (SVG, mürekkep + kaymış renk) */
(function(){const M='#17183B',K='stroke="#17183B" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';
const f=(d,r)=>`<path d="${d}" fill="${r}" transform="translate(5 5)"/><path d="${d}" fill="none" ${K}/>`;
const goz=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r||9}" fill="#fff" stroke="${M}" stroke-width="3"/><circle class="goz" cx="${x}" cy="${y}" r="${(r||9)*.42}" fill="${M}"/>`;
const takim=(r,kr)=>f('M30 300C32 236 62 214 104 206l16 20 16-20c42 8 72 30 74 94z',r)+`<path d="M104 206l16 24 16-24" fill="#fff" ${K}/><path d="M114 226h12l6 56-12 16-12-16z" fill="${kr}" ${K}/>`;
const P=[
{ad:'Koltuk',un:'Yönetim Kurulu Başkanı',z:'#F7D03C',
 r:f('M66 90c0-34 24-52 54-52s54 18 54 52v96H66z','#D9202B')+f('M42 176h26v78H42zM172 176h26v78h-26z','#D9202B')+f('M62 186h116v56H62z','#D9202B')+`<path d="M78 254l-10 40M162 254l10 40" fill="none" ${K}/>`+[[94,84],[120,72],[146,84],[106,118],[134,118]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="${M}"/>`).join('')+goz(100,150)+goz(140,150)+`<path d="M112 172q8 5 16 0" fill="none" ${K}/>`,
 b:'Kişiler gelir geçer, o kalır. 23 yıldır görevde, bir kere bile kalkmadı. Altındakinin değiştiğini fark etmedi.',
 l:['Ben buraya oturulmak için geldim, kalkılmak için değil.','Görev süresi mi? Ben ölçü birimi bilmem.','Altımdaki değişti dediler. Hissetmedim, ağırlık aynı.','Sandalyeler arasında demokrasi vardır. En yüksek olan kazanır.']},
{ad:'İki Başlı',un:'Muhalefetten sorumlu üye',z:'#A8CBE8',
 r:takim('#17183B','#D9202B').replace('fill="#17183B" transform','fill="#5A6AA8" transform')+f('M58 110a34 40 0 0168 0 34 40 0 01-68 0z','#fff')+f('M116 110a34 40 0 0168 0 34 40 0 01-68 0z','#fff')+goz(80,104,7)+goz(102,104,7)+goz(138,104,7)+goz(162,104,7)+`<path d="M70 90l16 6M112 88l-14 8M130 88l14 8M172 90l-16 6M82 130q8-8 18 0M142 130q8-8 18 0" fill="none" ${K}/><path d="M58 96c0-34 60-40 66-6M118 92c4-34 66-30 66 4" fill="none" stroke="${M}" stroke-width="13" stroke-linecap="round"/>`,
 b:'Bir gövde, iki genel başkan, tek kravat. Toplantıya biri girince öteki çıkıyor. Düşmanı ortak, o da birbirleri.',
 l:['Asıl benim. / Hayır, asıl benim.','İktidarı devireceğiz. Önce şu solumdakini bir halledelim.','Birlik ve beraberlik mesajımızı iki ayrı salonda verdik.','Bu sefer olacaktı. Geçen sefer de bu sefer dedik.']},
{ad:'Ekran Efendi',un:'Basından sorumlu üye',z:'#F3A6B8',
 r:takim('#C5C8D4','#17183B')+f('M50 60h140v104H50z','#A8CBE8')+`<path d="M96 60L76 26M144 60l22-36M112 164v26M128 164v26" fill="none" ${K}/><rect x="62" y="136" width="116" height="18" fill="#D9202B"/><text x="67" y="150" font-size="11.5" font-weight="800" fill="#fff" font-family="Schibsted Grotesk Variable">son dk: bir şey yok</text>`+goz(98,98,11)+goz(142,98,11)+`<path d="M108 122h24" fill="none" ${K}/>`,
 b:'Kafası dört köşe, bakışı tek yön. İki kanalı var: birinde ülke uçuyor, öbüründe batıyor. Kumanda onda değil.',
 l:['Haberi verdik. Kime verdiğimizi sormayın.','Olay yerindeyiz. Olay bizden rica etti, yayınlamıyoruz.','İki tarafa da eşit yer verdik: yanlış tarafa sıfır, sıfır da bir sayıdır.','Az sonra. Bunu 2013\'te söylemiştim, hâlâ az sonra.']},
{ad:'Mikser Bey',un:'İnşaattan sorumlu üye',z:'#9FCFA0',
 r:takim('#F7D03C','#17183B')+f('M66 120c0-40 30-74 74-74 32 0 46 22 40 52-6 34-34 70-68 70-28 0-46-18-46-48z','#C5C8D4')+`<path d="M92 62c22 20 26 62 8 98M136 47c14 24 12 66-14 100" fill="none" ${K}/>`+goz(104,104,9)+goz(142,96,9)+`<path d="M110 134q18 6 34-8" fill="none" ${K}/>`+f('M60 66h112l-14-34H84z','#D9202B'),
 b:'Baktığı her yerde kat görüyor. Kendi binasında oturmuyor, “çocuklarım var” diyor. Zemin etüdünü ayakkabısıyla yaptı.',
 l:['Burası ormandı, çok boş duruyordu.','Kolon dediğin nedir ki, inanırsan durur.','Deniz manzaralı. Dolgu bittikten sonra denizi de alacağız.','Kuralı bilirim. Kuralın affını daha iyi bilirim.']},
{ad:'Tozlu Hanım',un:'Adaletten sorumlu üye',z:'#C5C8D4',
 r:f('M34 300c0-60 22-86 86-96 64 10 86 36 86 96z','#17183B').replace('fill="#17183B" transform','fill="#7A7E9E" transform')+`<path d="M104 204l16 40 16-40" fill="#D9202B" ${K}/>`+f('M78 112a42 48 0 0184 0 42 48 0 01-84 0z','#fff')+`<path d="M74 108c-8-58 100-62 92 0-12-26-74-30-92 0z" fill="${M}"/>`+goz(102,118,8)+goz(138,118,8)+`<path d="M110 142h20" fill="none" ${K}/><path d="M36 60l60 40M36 60l44 80M36 60l84-6M60 76l10-18M58 98l26-32M52 88q20 0 34-32" fill="none" stroke="${M}" stroke-width="1.800"/><circle cx="58" cy="82" r="5" fill="${M}"/>`,
 b:'Dosyaya 2015\'te başladı, kapağını beğenmedi. Üstündeki örümcek ağı mirasçılara devredildi.',
 l:['Karar yakında. Yakın kelimesi göreceli bir hukuk kavramıdır.','Suçsuz olduğunuzu biliyoruz, o yüzden acele etmiyoruz.','Sanık kravatlıydı. Kravatı çok beğendik.','Üst mahkeme karar verdi. Okuduk, güzel yazmışlar.']},
{ad:'Bay Rüzgârgülü',un:'Dış ilişkilerden sorumlu üye',z:'#F7D03C',
 r:takim('#A8CBE8','#D9202B')+`<path d="M120 206v-60" fill="none" ${K}/><g class="don">`+f('M46 104h96l-10-20 58 32-58 32 10-20H46l14-12z','#D9202B')+'</g>'+goz(104,116,8)+goz(130,116,8)+`<path d="M120 52v20M108 52h24" fill="none" ${K}/><text x="112" y="44" font-size="22" font-weight="800" fill="${M}" font-family="Schibsted Grotesk Variable">?</text>`,
 b:'Sabah doğuya, öğlen batıya bakar, akşam “ben hep buradaydım” der. Kırmızı çizgileri tebeşirden, yağmurda ilkeli.',
 l:['Kendisiyle görüşmem. Yarın öğlen görüşeceğim.','Çok sert konuştum. Tercüman yumuşattı, teşekkür ettiler.','Dostumdur. Kim olduğunu akşam açıklayacağız.','Satıyoruz dedik, alan ülke haberimiz yok dedi. Nezaketen.']},
{ad:'Yeğen',un:'Liyakat müdürü, 11 aylık',z:'#F3A6B8',
 r:takim('#17183B','#F7D03C').replace('fill="#17183B" transform','fill="#5A6AA8" transform')+f('M58 124a62 60 0 01124 0 62 60 0 01-124 0z','#fff')+`<path d="M112 66q10-22 20-4-10 0-8 12" fill="none" ${K}/>`+goz(96,120,11)+goz(144,120,11)+`<circle cx="82" cy="146" r="9" fill="#F3A6B8"/><circle cx="158" cy="146" r="9" fill="#F3A6B8"/>`+f('M106 142h28v14h-28z','#D9202B')+`<circle cx="120" cy="164" r="8" fill="none" ${K}/>`,
 b:'Üç kurumda yönetim kurulu üyesi, dördüncüsüne diş çıkarınca başlayacak. Toplantılarda ağlayan tek kişi o, durumu tek anlayan da.',
 l:['Agu. (Oy birliğiyle kabul edildi.)','Babamın amcası dayımı tanıyor. Özgeçmişim bu kadar.','Bezim değişti, unvanım değişmedi.','Mülakatta “anne” dedim. “Anne kim” dediler, işi aldım.']},
{ad:'Siz',un:'Küçük hissedar, %99',z:'#FFFFFF',
 r:f('M58 300c2-56 24-78 62-84 38 6 60 28 62 84z','#9FCFA0')+f('M86 146a34 38 0 0168 0 34 38 0 01-68 0z','#fff')+`<path d="M84 140c-4-44 76-46 72 0-14-18-54-20-72 0z" fill="${M}"/>`+goz(106,148,7)+goz(134,148,7)+`<path d="M110 172q10-7 20 0" fill="none" ${K}/><path d="M20 20h200v286H20zM120 20v286" fill="none" stroke="${M}" stroke-width="7"/><path d="M40 60l40-30M40 90l60-52" stroke="${M}" stroke-width="2.500" opacity=".5"/><path d="M66 214l-14-30M176 214l14-30" fill="none" ${K}/><circle cx="50" cy="178" r="8" fill="#fff" ${K}/><circle cx="192" cy="178" r="8" fill="#fff" ${K}/>`,
 b:'Zararın %99\'una sahip. Toplantıya camın dışından katılıyor. Oy hakkı var, saat bilgisi yok.',
 l:['Beni duyuyor musunuz? Camı açar mısınız? Tamam, işiniz varsa sonra gelirim.','Kâr payım gelmiş mi? Zarar mıymış? Olsun, bize de zarar düştü ya.','Ben bir şey demeyeyim de işten güçten olmayalım.','Oğlan gitti. Kız da bakıyor. Ben kapıyı tutuyorum.']}];
window.KURUL=P})();
