# Keşif kontrol listesi — Çelik Platform ve Asma Kat Statik Analizi

Site sayfaları:
- `site/platform-statik-analizi.html` (https://www.aymati.com.tr/platform-statik-analizi)
- `site/blog-asma-kat-statik-hesabi-gerekir-mi.html` (https://www.aymati.com.tr/blog-asma-kat-statik-hesabi-gerekir-mi)

Bu liste; çelik asma kat (mezanin), çalışma platformu, bakım platformu ve makine üstü yürüme yolu için statik hesaba gereken veriyi tek keşifte ya da tek yazışmada toplamak içindir. İki iş tipi vardır; ortak bölümü (1) herkes doldurur, sonra yalnız ilgili bölüm (2A veya 2B) doldurulur; ölçü, gözlem ve fotoğraf bölümleri (3–5) her iki tipte kullanılır.

Şunlar mühendise aittir:
- yük kabulleri (insan ve malzeme yükü, raf / makine ayaklarından gelen tekil yükler, transpalet / forklift yükü, gerekirse rüzgâr, kar ve deprem etkisi),
- kolon, kiriş, döşeme, çapraz ve bağlantı hesabı; sehim ve titreşim değerlendirmesi,
- izin verilen yayılı yük (kg/m²), tekil yük sınırı ve kullanım şartları; güçlendirme önerileri,
- **platform kolonlarının oturduğu bina döşemesi, temel ve zeminin kontrolünün hesaba girip girmeyeceği** (kapsam kararı; bkz. bölüm 3 "Kolon ayakları ve oturduğu zemin" ve `satis/sablonlar/teklif-yazisi.md` kabuller bölümü). Keşifte bu konuda yalnız bilgi toplanır; müşteriye "zemin de kontrol edilir" ya da "edilmez" denmez.

Bu listede hesap ya da sonuç alanı yoktur. Rapor MMO kayıtlı makina mühendisi tarafından imzalanır. Platform betonarme ise ya da bina taşıyıcı sistemine (kolon, perde, kiriş) bağlıysa kapsam ve imza disiplini keşiften önce mühendisle netleştirilir.

Statik rapor imar ve yapı ruhsatı yerine geçmez. Sonradan eklenen asma katın ruhsat durumu belediyenin konusudur; keşifte bu konuda görüş verilmez, müşteriye belediyenin imar birimine danışması söylenir.

Kişisel veri ve müşteri bilgisi bu dosyaya yazılmaz. Gerçek bir işte listeyi kopyalayıp ayrı (depo dışı) dosyada doldurun.

Güvenlik notu: Tesisin giriş kurallarına uyulur, yetkili eşliğinde dolaşılır. Platformda ve altında forklift / transpalet trafiği varsa ölçüm alanı yetkiliyle güvenliğe alınır. Korkuluğu eksik kenara yaklaşılmaz. Kiriş ve bağlantı ölçüsü için yükseğe ancak tesisin sağladığı güvenli erişimle (sabit merdiven, sepetli platform, kontrol edilmiş seyyar iskele) çıkılır; güvenli erişim yoksa ölçü platform üstünden, zeminden ve çizimden alınır. Gözle hasar görülen (belirgin sarkma, eğilmiş kolon, kopmuş kaynak) bir platformda durum hemen tesis yetkilisine sözlü bildirilir ve keşif kaydına yazılır; yük kaldırma ya da kullanım kararı tesisindir, değerlendirme mühendisindir.

Personel yükseltici platform (makaslı / sepetli platform) periyodik kontrolü bu listenin konusu değildir (kardeş sitenin alanı; mevcut `personel-yukseltici-platform-kontrolu` sayfası korunur).

---

## 1. Ortak bilgiler (her iş tipi için)

Keşiften ya da ilk yazışmadan önce istenir.

- [ ] İş tipi: Yeni platform / asma kat (kurulumdan önce hesap) · Mevcut platform / asma kat (taşıma kapasitesinin belgelenmesi, yük artışı, değişiklik, hasar)
- [ ] Yer: ilçe ve açık konum (harita bağlantısı yeterli); bina içi mi, açık alan mı
- [ ] Platformun tipi: depo asma katı (mezanin), ofis asma katı, üretim / makine platformu, bakım platformu, makine üstü yürüme yolu, raf destekli platform
- [ ] Kullanım amacı: ne depolanacak / ne konacak; ofis, arşiv, üretim, makine
- [ ] Yaklaşık ölçüler (en x boy), kat yüksekliği, kaç katlı; elle çizilmiş kroki yeterli
- [ ] Taşıyıcı malzeme: çelik, betonarme, karma; döşeme malzemesi (çelik ızgara, saç, ahşap / OSB panel, trapez saç üstü beton)
- [ ] Yerinde mi imal edildi, hazır (üretici) sistem mi; üretici biliniyorsa adı
- [ ] Mevcut belgeler: proje, imalat çizimi, üretici çizimi, eski statik rapor, yük levhası
- [ ] Talebin nedeni ve belgeyi isteyen taraf (İSG uzmanı, iş müfettişi, periyodik kontrol raporu, sigorta, ana müşteri denetimi); varsa şartname / yazı ve istenen imza şartı
- [ ] Belgenin son teslim tarihi
- [ ] Keşifte eşlik edecek, alanı tanıyan yetkili

---

## 2A. Yeni platform / asma kat

### Müşteriden istenecekler
- [ ] Yerleşim planı: platformun binadaki yeri, kolon aksları ve önerilen kolon aralıkları (taslak yeterli)
- [ ] Varsa imalatçının ön tasarımı veya teklif çizimi
- [ ] Üzerine gelecek yükler: depolanacak malzeme ve palet ağırlıkları, raf yerleşimi ve göz yükleri, makine ağırlıkları ve ayak yerleri, titreşimli makine olup olmadığı
- [ ] Transpalet, forklift veya araç platforma çıkacak mı; çıkacaksa tipi ve dolu ağırlığı (etiket / katalog)
- [ ] Yük alma yöntemi: yükleme kapısı / palet kapısı, vinç, yük asansörü
- [ ] Merdiven sayısı ve yeri, korkuluk ve süpürgelik düşüncesi
- [ ] Platformun oturacağı zemin: bina zemin betonu (kalınlığı biliniyorsa), mevcut bir döşeme / bodrum tavanı, açık alanda toprak zemin
- [ ] Bina statik projesi veya zemin betonu bilgisi (platform bina döşemesine ya da taşıyıcı sisteme oturacak / bağlanacaksa)
- [ ] Platform bina kolon veya duvarına bağlanacak mı
- [ ] Planlanan genişletme veya ileride eklenecek raf / makine

---

## 2B. Mevcut platform / asma kat

### Müşteriden istenecekler
- [ ] Platformun ne zaman ve kim tarafından yapıldığı (biliniyorsa)
- [ ] Şu anki kullanım ve planlanan yeni kullanım (yük artışı, raf eklenmesi, ağır stok, makine)
- [ ] Sonradan yapılan değişiklikler: genişletme, kolon kaldırma, kiriş kesme / delme, döşeme değişimi, ek kat
- [ ] Bilinen sorunlar: sarkma, yürürken titreşim, çatlayan kaynak, eğilmiş kolon, darbe (forklift çarpması)
- [ ] Mevcut yük levhası varsa fotoğrafı ve dayandığı rapor
- [ ] Platform üzerinde ya da altında raf varsa raf bilgileri (Raf Statik Analizi ayrıca sorulur: `operasyon/sablonlar/kesif-raf-statik.md`)
- [ ] Varsa periyodik kontrol veya İSG raporundaki ilgili tespit

---

## 3. Sahada ölçülecekler, kaydedilecekler

Her farklı açıklık, kolon tipi ve kesit için ayrı ölçü alınır. Projesi olan platformda ölçü, projeyle karşılaştırma için örnekleme olarak alınır; ne kadar ölçüleceğine mühendis karar verir.

**Yerleşim ve geometri**
- [ ] Yerleşim krokisi: platform sınırları, kolon aksları ve numaraları, ana ve tali kiriş yönleri, merdiven, yükleme kapısı, boşluklar
- [ ] Kolon aralıkları (iki yönde), kiriş açıklıkları, konsol çıkmalar
- [ ] Zeminden döşeme üstüne kat yüksekliği; platform altı serbest yükseklik
- [ ] Platform bina kolonuna, duvarına veya raf sistemine bağlı mı; bağlantı yerleri krokide

**Taşıyıcı elemanlar**
- [ ] Kolon kesiti: profil tipi (I, H, kutu, boru), ölçüler, et kalınlığı (kumpas / ultrasonik kalınlık ölçer varsa)
- [ ] Ana kiriş ve tali kiriş kesitleri: yükseklik, başlık genişliği ve kalınlığı, gövde kalınlığı
- [ ] Çaprazlar ve stabilite elemanları: var mı, nerede, kesiti
- [ ] Döşeme: malzeme, kalınlık, panel / ızgara ölçüsü, kirişe bağlanma şekli; beton döşemede kalınlık (görülebiliyorsa)

**Bağlantılar**
- [ ] Kiriş–kolon ve kiriş–kiriş bağlantı tipi: cıvatalı / kaynaklı; cıvata çapı ve adedi, kaynak tipi ve boyu (gözle)
- [ ] Ek yerleri ve sonradan eklenmiş parçalar

**Kolon ayakları ve oturduğu zemin** (bilgi toplanır; zemin / döşeme kontrolünün kapsama girip girmeyeceği mühendis kararıdır)
- [ ] Kolon ayak plakası ölçüsü ve kalınlığı
- [ ] Ankraj: tipi (dübel, kimyasal ankraj, gömülü bulon), çapı ve adedi; ankraj yok ise not
- [ ] Kolonun oturduğu yüzey: zemin betonu, epoksi kaplama, bina döşemesi, bodrum tavanı, toprak / dolgu
- [ ] Zemin betonunun durumu kolon çevresinde: çatlak, kırık, oturma, su birikmesi (gözle)
- [ ] Altında bodrum, kanal, rögar ya da kapatılmış boşluk olup olmadığı (yetkiliye sorulur)

**Kullanım ve güvenlik donanımı** (yalnız kayıt)
- [ ] Mevcut yük levhası: var / yok, üzerindeki bilgi
- [ ] Platform üzerindeki raflar, makineler ve istifin yaklaşık yeri (krokide)
- [ ] Transpalet / forklift izi, rampa, palet kapısı
- [ ] Korkuluk, ara korkuluk, süpürgelik ve merdiven korkuluğu var mı (değerlendirme bu hizmetin konusu değildir; gözlem olarak yazılır)

---

## 4. Gözlenecekler (yalnız kayıt; değerlendirme mühendisin)

- [ ] Kirişte veya döşemede gözle görülür sarkma
- [ ] Yürürken hissedilen titreşim, sallanma
- [ ] Eğilmiş, ezilmiş ya da darbe almış kolon
- [ ] Kaynak çevresinde çatlak, boya kabarması, pas akıntısı
- [ ] Gevşek, eksik veya farklı çapta cıvata
- [ ] Kesilmiş, delinmiş veya sonradan kaynatılmış profil
- [ ] Döşeme panelinde kırık, ezik, açılmış birleşim
- [ ] Korozyon (özellikle ıslak alan, kimyasal ortam, açık alan)
- [ ] Kolon ayağında kalkmış ankraj, kırılmış beton

---

## 5. Fotoğraflanacaklar

- [ ] Platformun genel görünüşü, her yönden; platform altı
- [ ] Her kolon tipi, kolon ayağı ve ankraj (ölçü aleti kadrajda)
- [ ] Ana ve tali kiriş kesitleri (ölçü aleti kadrajda)
- [ ] Tipik bağlantılar: kiriş–kolon, kiriş–kiriş, çapraz
- [ ] Döşeme üstten ve alttan
- [ ] Merdiven, korkuluk, yükleme kapısı
- [ ] Mevcut yük levhası
- [ ] Platform üzerindeki raflar, makineler ve istif
- [ ] Gözlenen her hasar (yakın ve konum gösteren uzak çekim)

Fotoğraf adlarını krokideki numarayla eşleştirin (ör. `K04-ayak.jpg`, `B2-3-kiris.jpg`).

## 6. Sık görülen eksiklikler

- Platform atölyede imal edilmiş; çizimi, hesabı ve yük levhası yok
- Yük levhası var ama hangi rapora dayandığı belli değil
- Kullanım amacı değişmiş (hafif malzemeden ağır stoğa), müşteri bunu keşifte söylüyor
- Asma kata sonradan raf konmuş; rafın göz yükü ve ayak yerleri bilinmiyor
- Transpalet veya forklift platforma çıkıyor, ağırlığı bilinmiyor
- Genişletme yapılmış, kolon kaldırılmış ya da kiriş delinmiş
- Kolon ayakları ankrajsız veya zemin betonunda çatlak var; zemin betonu kalınlığı bilinmiyor
- Platform bodrum tavanına ya da mevcut bir döşemeye oturuyor, bina projesi yok
- Kiriş kesitine güvenli erişim yok; ölçü alınamadı
- Müşteri statik raporun ruhsat yerine geçeceğini düşünüyor

## 7. Müşteriden istenecek belgeler (özet)

- Varsa proje, imalat / üretici çizimi, eski statik rapor
- Yerleşim krokisi veya planı (elle çizilmiş olabilir); yeni platformda önerilen kolon aksları
- Kullanım amacı ve yük bilgisi: palet / malzeme ağırlıkları, raf yerleşimi ve göz yükleri, makine ağırlıkları ve ayak yerleri
- Platforma çıkan transpalet / forklift / aracın tipi ve ağırlığı
- Platform bir döşemeye oturuyor ya da bina taşıyıcısına bağlanıyorsa bina statik projesi veya zemin betonu bilgisi
- Mevcut yük levhasının fotoğrafı
- Raporu isteyen kurumun yazısı / şartnamesi ve imza şartı

## 8. Satış ekibine not (teklif için kritik 3 bilgi)

1. **Platform ve büyüklük:** yeni mi mevcut mu; platform tipi ve kullanım amacı; yaklaşık alan, kat yüksekliği ve kat sayısı.
2. **Yük:** üzerine ne konacak, bilinen en ağır yük; raf, makine, transpalet / forklift olup olmadığı.
3. **Konum ve belge durumu:** ilçe; proje / çizim / eski rapor var mı yoksa sahada mı ölçülecek; platform bina döşemesine veya taşıyıcı sisteme mi oturuyor. Son teslim tarihi.

Zemin / döşeme kontrolünün kapsama girip girmediğini Satış Temsilcisi kendisi söylemez; teklif yazısındaki kabul satırı mühendisin kararıyla doldurulur. Betonarme platformda kapsam önce mühendise sorulur. Raf da varsa Raf Statik Analizi ayrıca sorulur; personel yükseltici platform kontrolü istenirse mevcut `personel-yukseltici-platform-kontrolu` sayfasına yönlendirilir, yeni kapsam açılmaz.

## 9. Keşif kaydı

| Alan | Değer |
| --- | --- |
| Keşif tarihi | |
| Keşfi yapan | |
| İş tipi (2A yeni / 2B mevcut) | |
| Taşıyıcı malzeme (çelik / betonarme / karma) | |
| Proje / çizim (var / yok) | |
| Kolonların oturduğu yüzey | |
| Yükseğe erişim (ölçüldü / zeminden / çizimden) | |
| Fotoğraf sayısı / klasör | |
| Eksik kalan bilgi | |

Mühendis kontrolü ve imza:

Ad Soyad: ______________________
MMO sicil no: ______________________
İmza: ______________________
Tarih: ______________________

---

### Kaynak ve dayanak notu

- Standart adları site sayfasıyla aynıdır: TS 498 (yapı elemanlarının boyutlandırılmasında alınacak yüklerin hesap değerleri), TS EN 1991-1-1, TS EN 1993-1-1, AISC 360. Deprem etkisi için uygulanacak yönetmelik ve standart mühendis tarafından belirlenir.
- Mevzuat: İşyeri Bina ve Eklentilerinde Alınacak Sağlık ve Güvenlik Önlemlerine İlişkin Yönetmelik (RG 17.07.2013 / 28710; https://resmigazete.gov.tr/eskiler/2013/07/20130717-2.htm). Blog yazısındaki ifadeyle: taban ve asma kat döşemelerinin üzerine konacak yüke dayanacak şekilde yapılmasını ve düşme riski olan kenarlarda korkuluk yapılmasını ister; kg/m² değeri vermez. İlgili madde ve ek numaraları bu listede verilmedi: `[DOĞRULANACAK]`.
- Bu listede izin verilen yük, hareketli yük kabulü, sehim sınırı, titreşim sınırı, korkuluk yüksekliği, ankraj değeri ve yük katsayısı gibi değerler bilerek verilmemiştir. Bunlar mühendis tarafından güncel standart ve yönetmelik metninden uygulanır; standart metni depoya kopyalanmaz.
- Platformun oturduğu döşeme / zemin kontrolünün standart kapsamı ve teklif kabulündeki ifade: mühendis kararı `[DOĞRULANACAK]`.
