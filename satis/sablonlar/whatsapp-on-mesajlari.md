# WhatsApp ön mesajları (hizmete özel düğmeler)

Sitedeki hizmete özel WhatsApp düğmelerine tıklayan müşterinin mesaj kutusunda hazır göreceği metinler. Müşteri `…` yerlerini doldurup gönderir; böylece ilk mesajda teklif için gereken bilgilerin bir kısmı gelir ve ilk cevap daha hızlı yazılır.

## Kurallar

- **Müşteri ağzından, en çok iki cümle:** bir istek cümlesi, ardından `/` ile ayrılmış 2–3 bilgi alanı. Bilgiler ilgili `operasyon/sablonlar/kesif-*.md` dosyasının "Satış ekibine not" bölümünden ve `hizmet-bazli-sorular.md`'nin ilk sorularından seçildi; yeni alan eklenecekse oradan seçilir.
- **Kişisel veri, fiyat, süre ve yıl yok.** Ad, firma, telefon istenmez (WhatsApp numarası zaten gelir; firma unvanı teklif aşamasında sorulur).
- **Hizmet adı sitedeki adla** ve baş harfleri büyük yazılır.
- **Boş alan zorunlu değildir.** Müşteri alanları silip yalnızca "Merhaba" yazsa da talep geçerlidir; cevap `ilk-cevap.md` ile verilir, eksik bilgi `hizmet-bazli-sorular.md`'den sorulur.
- **Bağlantı biçimi:** `https://wa.me/905551428474?text=<URL ile kodlanmış metin>` (numara sitede yayında olan şirket hattıdır). Metin UTF-8 ile kodlanır; aşağıdaki hazır bağlantılar kodlanmış hâldir. Sayfalardaki `whatsapp_tiklama` ölçümü `wa.me/` içeren her bağlantıyı zaten saydığı için ek parametre eklenmez.
- Hizmete özel düğmesi olmayan sayfalarda ve `.mcta` çubuğunda genel metin kalır: "Merhaba, teklif almak istiyorum."
- Metin değişirse bu dosya ve sitedeki bağlantı birlikte güncellenir (sitedeki uygulama Genel Müdürün işidir; satış yalnızca metni önerir).

## Ön mesaj gelince ilk cevap

Ön mesajla gelen talepte, müşterinin doldurduğu alanları tekrar sormayın. `ilk-cevap.md` WhatsApp şablonunda teşekkür cümlesinden sonra bu bilgileri tek cümleyle tekrar edin (ör. "14 sıra selektif palet rafı için yazdığınızı not aldık") ve [BİLGİ 1–3] yerine yalnızca eksik kalan 1–2 bilgiyi veya belgeyi isteyin. Keşif gerektirmeyen işlerde (fuar standı, sahne, yeni tabela) keşif zamanı yerine plan / görsel isteyin (`kesif-sonrasi.md` A2).

---

## 1. Raf Statik Analizi

Sayfa: `raf-statik-analizi`

> Merhaba, depomuzdaki raflar için Raf Statik Analizi teklifi almak istiyorum. Konum (ilçe): … / Raf tipi ve sıra sayısı: … / Raf yüksekliği ve en ağır palet (kg): …

Sorulan bilgilerin dayanağı: raf tipi ve miktar; yükseklik ve yük; konum (`kesif-raf-statik.md` §7)

Bağlantı:

```
https://wa.me/905551428474?text=Merhaba%2C%20depomuzdaki%20raflar%20i%C3%A7in%20Raf%20Statik%20Analizi%20teklifi%20almak%20istiyorum.%20Konum%20%28il%C3%A7e%29%3A%20%E2%80%A6%20%2F%20Raf%20tipi%20ve%20s%C4%B1ra%20say%C4%B1s%C4%B1%3A%20%E2%80%A6%20%2F%20Raf%20y%C3%BCksekli%C4%9Fi%20ve%20en%20a%C4%9F%C4%B1r%20palet%20%28kg%29%3A%20%E2%80%A6
```

---

## 2. Patlamadan Korunma Dokümanı

Sayfa: `patlamadan-korunma-dokumani`

> Merhaba, işyerimiz için Patlamadan Korunma Dokümanı teklifi almak istiyorum. Konum (ilçe): … / Faaliyet ve yanıcı madde (gaz, sıvı veya toz): … / İlk hazırlık mı, güncelleme mi: …

Sorulan bilgilerin dayanağı: faaliyet ve madde; mevcut belgeler (`kesif-pkd.md` §6). Alan ve yerleşim planı ilk cevapta istenir; teklif formunda da m² isteğe bağlıdır.

Bağlantı:

```
https://wa.me/905551428474?text=Merhaba%2C%20i%C5%9Fyerimiz%20i%C3%A7in%20Patlamadan%20Korunma%20Dok%C3%BCman%C4%B1%20teklifi%20almak%20istiyorum.%20Konum%20%28il%C3%A7e%29%3A%20%E2%80%A6%20%2F%20Faaliyet%20ve%20yan%C4%B1c%C4%B1%20madde%20%28gaz%2C%20s%C4%B1v%C4%B1%20veya%20toz%29%3A%20%E2%80%A6%20%2F%20%C4%B0lk%20haz%C4%B1rl%C4%B1k%20m%C4%B1%2C%20g%C3%BCncelleme%20mi%3A%20%E2%80%A6
```

---

## 3. Elektrik İç Tesisat Projesi

Sayfa: `elektrik-ic-tesisat-projesi`

> Merhaba, Elektrik İç Tesisat Projesi için teklif almak istiyorum. Konum (ilçe): … / Yapı tipi, alan (m²) ve kat sayısı: … / İşin türü (yeni proje, rölöve, tadilat): …

Sorulan bilgilerin dayanağı: yapı ve alan; işin türü (`kesif-elektrik-proje.md` §6). Güç ve zayıf akım kapsamı ilk cevapta sorulur.

Bağlantı:

```
https://wa.me/905551428474?text=Merhaba%2C%20Elektrik%20%C4%B0%C3%A7%20Tesisat%20Projesi%20i%C3%A7in%20teklif%20almak%20istiyorum.%20Konum%20%28il%C3%A7e%29%3A%20%E2%80%A6%20%2F%20Yap%C4%B1%20tipi%2C%20alan%20%28m%C2%B2%29%20ve%20kat%20say%C4%B1s%C4%B1%3A%20%E2%80%A6%20%2F%20%C4%B0%C5%9Fin%20t%C3%BCr%C3%BC%20%28yeni%20proje%2C%20r%C3%B6l%C3%B6ve%2C%20tadilat%29%3A%20%E2%80%A6
```

---

## 4. Faraday Kafesi

Sayfa: `faraday-kafesi-hesaplama`

> Merhaba, Faraday Kafesi için teklif almak istiyorum. Konum (il / ilçe): … / Çatı boyu x eni ve bina yüksekliği (m): … / Mevcut sistem (paratoner, kafes, yok): …

Sorulan bilgilerin dayanağı: ölçü ve konum; mevcut durum (`kesif-faraday-paratoner.md` §6). İl bilgisi keşif koşulunu belirler (İstanbul içi / dışı).

Bağlantı:

```
https://wa.me/905551428474?text=Merhaba%2C%20Faraday%20Kafesi%20i%C3%A7in%20teklif%20almak%20istiyorum.%20Konum%20%28il%20%2F%20il%C3%A7e%29%3A%20%E2%80%A6%20%2F%20%C3%87at%C4%B1%20boyu%20x%20eni%20ve%20bina%20y%C3%BCksekli%C4%9Fi%20%28m%29%3A%20%E2%80%A6%20%2F%20Mevcut%20sistem%20%28paratoner%2C%20kafes%2C%20yok%29%3A%20%E2%80%A6
```

---

## 5. İskele / Fuar Standı / Sahne

Sayfa: `iskele-statik-analizi · iskele-kurulum-projesi · fuar-standi-statik-analizi · sahne-truss-tribun-statik-analizi`

> Merhaba, statik rapor için teklif almak istiyorum: iskele / fuar standı / sahne-truss (hangisi: …). Konum veya fuar adı: … / Ölçüler (yükseklik, alan): … / Kurulum tarihi: …

Sorulan bilgilerin dayanağı: iş tipi ve ölçü; tarih (`kesif-iskele-sahne-fuar.md` §5). Tek sayfada kullanılacaksa ilk cümle o sayfanın hizmet adıyla yazılır (aşağıdaki not).

Bağlantı:

```
https://wa.me/905551428474?text=Merhaba%2C%20statik%20rapor%20i%C3%A7in%20teklif%20almak%20istiyorum%3A%20iskele%20%2F%20fuar%20stand%C4%B1%20%2F%20sahne-truss%20%28hangisi%3A%20%E2%80%A6%29.%20Konum%20veya%20fuar%20ad%C4%B1%3A%20%E2%80%A6%20%2F%20%C3%96l%C3%A7%C3%BCler%20%28y%C3%BCkseklik%2C%20alan%29%3A%20%E2%80%A6%20%2F%20Kurulum%20tarihi%3A%20%E2%80%A6
```

---

## 6. Tabela ve Pilon Statik Hesabı

Sayfa: `tabela-pilon-statik-hesabi`

> Merhaba, Tabela ve Pilon Statik Hesabı için teklif almak istiyorum. Başvurulacak belediye: … / Tabelanın yeri (çatı, cephe, pilon): … / Ölçüsü ve montaj yüksekliği: …

Sorulan bilgilerin dayanağı: sayfadaki "Teklif için hangi bilgiler gerekiyor?" SSS'si; tasarım görseli ilk cevapta istenir.

Bağlantı:

```
https://wa.me/905551428474?text=Merhaba%2C%20Tabela%20ve%20Pilon%20Statik%20Hesab%C4%B1%20i%C3%A7in%20teklif%20almak%20istiyorum.%20Ba%C5%9Fvurulacak%20belediye%3A%20%E2%80%A6%20%2F%20Tabelan%C4%B1n%20yeri%20%28%C3%A7at%C4%B1%2C%20cephe%2C%20pilon%29%3A%20%E2%80%A6%20%2F%20%C3%96l%C3%A7%C3%BCs%C3%BC%20ve%20montaj%20y%C3%BCksekli%C4%9Fi%3A%20%E2%80%A6
```

---

## 7. Platform / Asma Kat Statik Analizi

Sayfa: `platform-statik-analizi`

> Merhaba, asma kat / platform için Platform Statik Analizi teklifi almak istiyorum. Konum (ilçe): … / Kullanım amacı (depo, ofis, makine): … / Yaklaşık alan (m²) ve en ağır yük: …

Sorulan bilgilerin dayanağı: `hizmet-bazli-sorular.md` Platform bölümünün ilk üç sorusu.

Bağlantı:

```
https://wa.me/905551428474?text=Merhaba%2C%20asma%20kat%20%2F%20platform%20i%C3%A7in%20Platform%20Statik%20Analizi%20teklifi%20almak%20istiyorum.%20Konum%20%28il%C3%A7e%29%3A%20%E2%80%A6%20%2F%20Kullan%C4%B1m%20amac%C4%B1%20%28depo%2C%20ofis%2C%20makine%29%3A%20%E2%80%A6%20%2F%20Yakla%C5%9F%C4%B1k%20alan%20%28m%C2%B2%29%20ve%20en%20a%C4%9F%C4%B1r%20y%C3%BCk%3A%20%E2%80%A6
```


---

## 8. Kaldırma Aparatı Statik Hesabı

Sayfa: `kaldirma-aparati-statik-hesabi`

> Merhaba, Kaldırma Aparatı Statik Hesabı için teklif almak istiyorum. Aparat tipi ve adedi (travers, kaldırma kulağı vb.): … / Kaldırılacak en ağır yük (kg): … / Mevcut aparat mı, yeni imalat mı (çizim var mı): …

Sorulan bilgilerin dayanağı: sayfadaki "Teklif için hangi bilgiler gerekiyor?" SSS'si (aparat adedi, yük, çizim) ve `hizmet-bazli-sorular.md` Kaldırma Aparatı bölümünün ilk üç sorusu. Fotoğraf ve ana ölçüler ilk cevapta istenir. Konum alanı yoktur; çoğu iş çizim / fotoğraf üzerinden yürür, keşif gerekirse ilk cevapta sorulur.

Bağlantı:

```
https://wa.me/905551428474?text=Merhaba%2C%20Kald%C4%B1rma%20Aparat%C4%B1%20Statik%20Hesab%C4%B1%20i%C3%A7in%20teklif%20almak%20istiyorum.%20Aparat%20tipi%20ve%20adedi%20%28travers%2C%20kald%C4%B1rma%20kula%C4%9F%C4%B1%20vb.%29%3A%20%E2%80%A6%20%2F%20Kald%C4%B1r%C4%B1lacak%20en%20a%C4%9F%C4%B1r%20y%C3%BCk%20%28kg%29%3A%20%E2%80%A6%20%2F%20Mevcut%20aparat%20m%C4%B1%2C%20yeni%20imalat%20m%C4%B1%20%28%C3%A7izim%20var%20m%C4%B1%29%3A%20%E2%80%A6
```

---

## 9. Monoray ve Vinç Yolu Statik Analizi

Sayfa: `monoray-vinc-yolu-statik-analizi`

> Merhaba, Monoray ve Vinç Yolu Statik Analizi için teklif almak istiyorum. Konum (ilçe): … / Vinç tipi ve kapasitesi (monoray, köprülü, konsol): … / Ray uzunluğu ve açıklıklar (m): …

Sorulan bilgilerin dayanağı: iş tipi ve vinç; yük ve geometri; yer (`kesif-vinc-temeli-monoray.md` §5). Çizim durumu ve kapasite artırımı planı ilk cevapta sorulur.

Bağlantı:

```
https://wa.me/905551428474?text=Merhaba%2C%20Monoray%20ve%20Vin%C3%A7%20Yolu%20Statik%20Analizi%20i%C3%A7in%20teklif%20almak%20istiyorum.%20Konum%20%28il%C3%A7e%29%3A%20%E2%80%A6%20%2F%20Vin%C3%A7%20tipi%20ve%20kapasitesi%20%28monoray%2C%20k%C3%B6pr%C3%BCl%C3%BC%2C%20konsol%29%3A%20%E2%80%A6%20%2F%20Ray%20uzunlu%C4%9Fu%20ve%20a%C3%A7%C4%B1kl%C4%B1klar%20%28m%29%3A%20%E2%80%A6
```


---

## İskele / Fuar Standı / Sahne için sayfaya göre ilk cümle

Ortak metin üç hizmeti birlikte sunan bir yerde (ör. Statik Analiz küme sayfası) kullanılır. Tek bir hizmet sayfasında ilk cümle o sayfanın adıyla yazılır, alanlar aynı kalır:

- İskele sayfaları: "Merhaba, İskele Statik Analizi için teklif almak istiyorum." (Kurulum projesi sayfasında: "İskele Kurulum Projesi için")
- Fuar sayfası: "Merhaba, Fuar Standı Statik Analizi için teklif almak istiyorum." Alanlar: "Fuar adı: … / Stand alanı ve yüksekliği, kat sayısı: … / Fuar merkezine proje teslim tarihi: …"
- Sahne sayfası: "Merhaba, Sahne, Truss ve Tribün Statik Analizi için teklif almak istiyorum." Alanlar: "Etkinlik yeri (açık / kapalı alan): … / Kurulacak sistem (sahne, truss çatı, tribün): … / Kurulum tarihi: …"

Bu üç varyantın kodlanmış bağlantısı, sitede uygulanacakları zaman aynı yöntemle üretilir (Python: `urllib.parse.quote(metin, safe="")`).
