# Memleket Holding A.Ş.

Kırk iştirak, tek kasa. Kurgusal bir holdingin kurumsal sitesi: ülkede ne batarsa oradan yükseliyor.

## Çalıştırma
https://memleket-holding.streamlit.app/
```bash
pip install -r requirements.txt
streamlit run app.py
```

Streamlit Community Cloud'da ana dosya olarak `app.py` seçilir. Streamlit olmadan da çalışır: `site/index.html` dosyasını tarayıcıda açmak yeterli.

## İçinde ne var

- Tek yöne çalışan terazi: memleketi aşağı çektikçe holding yükselir
- 40 iştirak, her birinin kendi penceresi ve denenebilir ürünü
- 2016'dan Aralık 2026'ya 182 olaylık arşiv: espri, olgu, varsa karşı tarafın cevabı (şerh), kaynak
- Bakılan yeri buzlayan gazete, sepetten ürün atarak düşürülen enflasyon, iki kanallı manşet makinesi, kendiliğinden kibarlaşan şikâyet formu
- Şaka içermeyen "Işıksız" bölümü
- Adınıza indirilebilen zarar ortaklığı belgesi

## Dosyalar

| Dosya | İş |
| --- | --- |
| `site/js/sirketler.js` | Şirketlerin metinleri |
| `site/js/aletler.js` | Şirket pencerelerindeki ürünler |
| `site/js/olaylar.js` | Olay arşivi (`e` espri, `o` olgu, `c` şerh, `k` kaynak, `d` durum) |
| `site/js/bolumler.js` | Ana sayfa bölümleri |
| `site/js/borsa.js` | Hisse grafiği ve faaliyet raporu |
| `site/js/terazi.js` | Açılış sahnesi |

Yeni olay eklemek için `olaylar.js` listesine aynı alanlarla bir satır yazın, grafik ve rapor kendiliğinden güncellenir.

## Not

Site kurgusal bir hicivdir. Şirketler, kişiler, hisse ve yüzdeler uydurmadır. Olay arşivindeki bilgiler kaynağıyla verilmiştir; "iddia" ve "dava sürüyor" diye işaretlenenler kesinleşmemiştir. Çerez, takip kodu ve sunucu yoktur.

Yazı tipleri: Anybody ve Schibsted Grotesk (SIL Open Font License).
