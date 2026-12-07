# Aylık değerlendirme: Aralık (7 Aralık)

Genel Müdür için hazırlandı. Kapsam: rakip görünümü, dönüşüm (CRO), Google yorumları ve itibar. Sitede değişiklik yapılmadı; aşağıdakiler bulgu ve öneridir. Kişisel veri yok.

**Yöntem ve sınırlar (önce okuyun):**
- Aramalar ajanın web arama aracıyla yapıldı. Bu araç Google Türkiye sonuç sayfası değildir; sıra, konum ve "ilk 3" bilgisi **ölçülemedi**. Aşağıdaki "görünüyor / görünmüyor" yalnızca bu aracın döndürdüğü sonuçlar içindir. Gerçek Google sıraları için Search Console verisi gerekir (Supermetrics deneme süresi bittiği için hâlâ kapalı).
- Her sorgu önce standart, sonuçlar akademik/ansiklopedik kaldığında ticari ifadeyle (ör. "… raporu", "… firması") genişletilmiş modda arandı.
- Rakip sayfaları **açılamadı**: bu ortamdan rakip alan adlarına erişim yok (DNS çözülmüyor). Rakip unsurları yalnızca arama özetlerinde görülen bilgiye dayanır; sayfa içi doğrulama yapılmadı.

---

## 1. Rakip görünümü

### Sorgu tablosu

| Sorgu | aymati.com.tr görünüyor mu? | Sonuçlarda öne çıkanlar |
| --- | --- | --- |
| raf statik analizi istanbul | Hayır | Standart aramada armut.com ilçe ilanları ve akademik yayınlar. Ticari ifadeyle ("raf statik hesap raporu firması"): jetonmuhendislik.com, statikproje.gen.tr, isgmuhendislik.com.tr, rafbul.com, rafstatik.com, statikrapor.com, raf-kontrol.com, celikyucel.com |
| patlamadan korunma dokümanı hazırlama | Hayır | Mevzuat ve kamu belgeleri (Resmî Gazete, ÇSGB rehberi, EMO ekleri). Ticari ifadeyle ("… hazırlayan firma istanbul"): OSGB ve çevre danışmanlık firmaları (agcevre.com.tr, bilgicevre.com.tr, isgmuhendislik.com.tr, karmaisg.com, kuantumosgb.com, birosgb.com, soyyilmazosgb.com, staticex.com.tr) |
| elektrik iç tesisat projesi çizimi | Hayır | armut.com (ilçe ilanları), ders notları, yönetmelik metni. İstanbul/fabrika ekiyle: gulecmuhendislik.com.tr, danislarmuhendislik.com, elektrikproje.net |
| faraday kafesi | Hayır | Bilgi sayfaları (Vikipedi, Evrim Ağacı, EMO). Ticari ifadeyle: mefarparatoner.com.tr, escoelektrik.com, radsan.com.tr, baranenerji.com.tr, toygurmuhendislik.com.tr, yilkomer.com |
| fuar standı statik rapor | Hayır | Fuar organizatörü belgeleri (İTO teknik şartname, Tüyap kuralları), stand tasarım firmaları (fuaray.com.tr, akrosmimarlik.com, bayztasarim.com). Statik rapor hizmeti satan mühendislik firması **görülemedi** |
| iskele statik hesabı | Hayır | Standart aramada MEB talimatı ve ders notları. Ticari ifadeyle: statikproje.com.tr, statikproje.gen.tr, celikyucel.com, jetonmuhendislik.com, iskele firmaları |
| tabela statik hesabı | Hayır | İlgili hizmet sayfası **görülemedi**; sonuçlar genel statik içerik. Bizim PR #84 (tabela/pilon blog taslağı) GitHub üzerinden çıktı, site sayfası çıkmadı |
| asma kat statik analiz | Hayır | statikproje.com.tr, raf-kontrol.com, celikyucel.com, jetonmuhendislik.com. Bizim PR #81 (asma kat blog taslağı) GitHub üzerinden çıktı |

Marka sorgusu ("Aymati Proje Mühendislik", "aymati.com.tr") de siteyi döndürmedi; yalnızca GitHub deposu ve PR'ları çıktı. Bu araç siteyi henüz dizinlememiş olabilir; Google'daki durum bundan çıkarılamaz.

### Tekrar eden rakipler

Statik kümesinde birden çok sorguda çıkanlar: **jetonmuhendislik.com** (raf, iskele, asma kat), **celikyucel.com** (iskele, asma kat, raf), **statikproje.gen.tr / statikproje.com.tr** (raf, iskele, asma kat), **armut.com** (ilan platformu; raf, elektrik, iskele), **isgmuhendislik.com.tr** (raf ve PKD), **raf-kontrol.com** (raf, asma kat). PKD'de rakip tipi farklı: çoğu OSGB ve çevre danışmanlık firması. Faraday'da rakipler paratoner malzeme ve taahhüt firmaları.

### Rakiplerde görülen, bizde olmayan veya zayıf unsurlar

(Arama özetlerinden; sayfa içinde doğrulanmadı. Rakip metni kopyalanmaz, yalnız unsur türü alınır.)

1. **Çok sayıda örnek rapor.** statikrapor.com'da ayrı bir "rapor örnekleri" sayfası var. Bizde raf (3 sayfa + PDF) ve yıldırımdan korunma projesi örneği var; PKD, iskele, fuar standı, asma kat için örnek yok.
2. **Dar alt hizmet sayfaları.** celikyucel.com'da "mekik ve drive-in raf", "asma iskele / hareketli platform", "dükkan asma kat ruhsatı" gibi ayrı sayfalar; jetonmuhendislik.com'da il bazlı sayfalar (ör. Karşıyaka iskele, Denizli asma kat). Bizde alt varyantlar hizmet sayfası içinde başlık olarak duruyor.
3. **Teslim edilen dosyaların ve standartların açık listesi.** İskele rakiplerinde TS EN 12810/12811 ve "PDF + DWG teslim" gibi somut teslim bilgisi; PKD rakiplerinde gaz/toz bölge sınıflandırması için TS EN 60079-10-1 / -10-2 adı. Bizim PKD sayfasında bu standart adları görünmüyor (Teknik Operasyon doğrulayıp eklemeyi değerlendirebilir).
4. **Fiyatın neye göre belirlendiği.** Bazı rakipler iş günü cinsinden teslim süresi ve ücretin dayanağını (ör. metraj, oda asgari ücret katsayısı) yazıyor. Bizde fiyat yazılmaz (kural); ama "teklif neye göre hazırlanır" cümlesi (raf sırası, göz sayısı, raf tipi) kurala aykırı değildir ve itirazı azaltır.
5. **Ön soru listesi.** PKD'de bir rakip süreci bir soru listesiyle başlatıyor. Bizim teklif formunda PKD için yalnızca "yanıcı madde türü" var.
6. **Yazılım/yöntem adı.** Bir raf rakibi kullandığı hesap yazılımını ve yük levhası üretimini öne çıkarıyor. Bizde yöntem anlatılıyor, yazılım adı yok (yalnız gerçek bilgiyle eklenir).

Bizim ayırt edici unsurumuz: Faraday kafesi hesaplama aracının bir benzeri rakiplerde **görülemedi**. Referans logosu ve puan rakiplerde de arama özetlerinde **görülemedi**.

### Ek bulgu: depo herkese açık ve aranabiliyor

`sadohozmen-droid/aymati-site` deposu **public**. Marka sorgusunda ve tabela/asma kat sorgularında site yerine depo ana sayfası ve PR'lar (#69, #81, #84) çıktı. Riskler: (a) blog metinlerinin PR'larda kopyası olduğu için yinelenen içerik; (b) `yonetim/`, `satis/`, `pazarlama/` altındaki iç raporlar, teklif şablonları, itiraz cevapları ve reklam stratejisi herkesin görebileceği yerde. Kişisel veri kuralı uygulanıyor, ama iş stratejisi açık. **Öneri:** depoyu private yapmak (Cloudflare Pages bağlantısının özel depoyla çalıştığı kontrol edilerek). Depo ayarı site sahibinin işidir.

---

## 2. Dönüşüm (CRO)

İncelenen: `site/index.html`, `site/teklif.html`, `site/raf-statik-analizi.html`, `site/patlamadan-korunma-dokumani.html` (statik ve PKD en ticari iki küme). Çerçeve: `.claude/skills/cro` (değer önerisi, çağrı, güven, itiraz, sürtünme). Talep verisi yok (`yonetim/talepler.md` boş); bulgular sayfa incelemesine dayanır.

### 23 Kasım raporundan bu yana

| Konu (23 Kasım) | Durum |
| --- | --- |
| Form servisi (`FORM_ENDPOINT`, `FORM_KEY` boş) | **Değişmedi.** Talep hâlâ ziyaretçinin WhatsApp'ında açılıyor |
| PKD "yanıcı madde türü" alanı görünmüyordu | **Düzeldi** (#67): alan açılıyor ve mesaja ekleniyor |
| Proje sekmesinde m² zorunlu (statik/PKD için anlamsız) | **Değişmedi** |
| Serbest "Not / son tarih" alanı | **Yok** |
| Teşekkür metni, düğme ("Teklif iste"), başlık ("Birkaç bilgiyle fiyat teklifi hazırlayalım") | **Değişmedi** |
| Raf ve PKD sayfasında hero'da teklif düğmesi | **Yok** (iki sayfada da hero altında yalnız içindekiler bağlantıları) |
| Kim imzalar / ne lazım / ne kadar sürer SSS'leri | **Yapıldı** (#66, #89; raf, PKD ve 3 statik sayfası daha) |
| PKD'de "İmza / hazırlayan" satırı | **Yok** (site sahibinden bilgi bekleniyor) |
| Hizmete özel WhatsApp ön mesajı | **Değişmedi** (`.mcta` hâlâ "Merhaba, teklif almak istiyorum.") |
| Ana sayfa öncelikli hizmetlere göre, yeni tasarım | Yapıldı (#69, #70) |

### Bu ay yeni görülenler

- **Ana sayfada boş referans kutuları:** "Çalıştığımız firmalar" başlığı altında "REFERANS 01 … REFERANS 06" yazan altı boş kutu yayında (`site/index.html`, `#referanslar`). Doldurulmamış şablon görüntüsü veriyor; güven unsuru yerine tersini yapıyor.
- **Ana sayfa ilk ekranı stratejiyle uyumsuz:** ilk slaytın üst etiketi "Proje ofisi · Periyodik Muayene · İş Hijyeni Ölçümleri". H1 proje hizmetini satıyor, ama etiket kardeş sitenin (teknikisg.com) alanı olan iki hizmeti öne çıkarıyor.

### En etkili 3 öneri (öncelik sırasıyla)

**1. Teklif formundaki sürtünmeyi kaldır — `site/teklif.html`**
- Yalnızca statik analiz ve/veya PKD seçiliyse m² zorunluluğunu kaldır (küçük JS değişikliği; alan isteğe bağlı kalır).
- İsteğe bağlı tek alan: "Not (son tarih, kısa açıklama)"; değeri mesaja eklenir.
- Gönderim sonrası kalıcı teşekkür metni (süre sözü vermeden) ve düğme metni "Teklif talebimi gönder".
- Site sahibi Web3Forms anahtarını verdiği gün iki satır doldurulur (adımlar `satis/cro-2026-11-23.md`). İlk üç madde anahtarı beklemeden yapılabilir.
- Neden birinci: form talebi bu sayfadan geçiyor ve statik talep eden her ziyaretçi bugün anlamsız bir zorunlu alana takılıyor.

**2. Ana sayfadaki boş referans kutularını kaldır, yerine gerçek kanıt koy — `site/index.html`**
- `#referanslar` bölümü, site sahibi izinli logo verene kadar kaldırılır.
- Yerine elde olan gerçek kanıt şeridi: örnek raporlar (Raf Statik Analizi raporu, Yıldırımdan Korunma projesi; mevcut PDF'lere bağlantı) ve "EMO / MMO kayıtlı mühendis imzası". Uydurma logo, sayı, puan yok.
- Aynı turda ilk slaytın üst etiketi öncelikli kümelerle değiştirilir (ör. "Proje ofisi · Statik Analiz · PKD · Projelendirme").
- Tek sayfa; Genel Müdür yetkisinde, masaüstü ve mobil ekran görüntüsüyle kontrol.

**3. Raf ve PKD sayfalarında ilk ekranda teklif çağrısı — `site/raf-statik-analizi.html`, `site/patlamadan-korunma-dokumani.html`**
- Hero altına iki düğme: "Raflarınız için teklif alın" (`teklif?hizmet=…`, hizmet formda seçili gelir) ve "WhatsApp'tan yazın" (hizmete özel ön mesajla, ör. "Raf Statik Analizi için teklif almak istiyorum").
- Mobilde yan sütun en alta düştüğü için ilk ekranda `.mcta` dışında çağrı yok; bu değişiklik bunu kapatır. Hizmete özel ön mesaj, talebin hangi hizmet olduğunu `talepler.md` sayımı için de görünür kılar.
- Tasarım değişikliği; CLAUDE.md'ye göre Genel Müdür ekran görüntüsüyle kendisi onaylayabilir. İki sayfada denenip iyi görünürse diğer statik sayfalarına yayılır.

Bekleyen (site sahibi bilgisi gerekiyor): PKD'yi hazırlayan/imzalayan mühendisin unvanı ve oda kaydı; PKD için kişisel veri içermeyen temsilî bir bölge haritası örneği. Rakip bulgusu 1 ile birlikte PKD sayfasının en büyük eksiği bu.

### Ölçüm

GTM olayları hazır (`teklif_gonderimi` yöntem form/whatsapp, `whatsapp_tiklama`, `telefon_tiklama`). GA4 bağlanmadan bu değişikliklerin etkisi ölçülemez; şimdilik `talepler.md` haftalık sayımı tek gösterge.

---

## 3. Google yorumları ve itibar

### Görülebilenler

- **Google İşletme Profili, puan, yorum sayısı: görülemedi.** Marka sorgularında ("Aymati Proje Mühendislik", "Aymati mühendislik Gaziosmanpaşa yorum") profil, harita kaydı veya yorum dönmedi; bu araç Google Haritalar'ı okumuyor. Profilin olmadığı anlamına gelmez.
- Depoda profil bağlantısı yok. SEO denetimi (`pazarlama/seo/2026-11-skill-denetim.md`, A3) profil paylaşım bağlantısını istemişti; hâlâ gelmedi. Sosyal medya planı haftada bir İşletme Profili gönderisi öngörüyor.
- Sitede yorum, puan veya `aggregateRating` işaretlemesi yok (doğru: gerçek yorum yokken eklenmez).
- Bağımsız platformlarda (şikâyet siteleri, ilan platformları) firma adıyla kayıt **görülemedi**.

### Site sahibine önerilen yorum toplama süreci

Kurallar: sahte yorum yok; yorum karşılığı indirim, hediye, ödül yok; yalnızca memnun olduğu düşünülen müşteriye sormak (seçerek isteme) yok; çalışanlar ve yakınlar adına yorum yok. Google'ın yorum politikası da teşviki ve seçerek istemeyi yasaklar.

1. **Bir kez (site sahibi):** Google İşletme Profili'nden "Yorum iste" bağlantısını kopyalayın; bu bağlantıyı ve profil paylaşım adresini Genel Müdür'e verin. `takip-mesajlari.md` içindeki `[GOOGLE YORUM BAĞLANTISI — site sahibi]` yer tutucusu ve sitenin iletişim sayfası için kullanılır (işletme bağlantısıdır, kişisel veri değildir).
2. **Ne zaman:** Rapor veya proje teslim edildikten 1–3 iş günü sonra, müşteri dokümanı kontrol ettikten sonra. Her tamamlanan işte, istisnasız aynı mesaj.
3. **Mesaj:** `satis/sablonlar/takip-mesajlari.md` > "İş tamamlandıktan sonra (Google yorumu isteği)" metni olduğu gibi. İsteğe bağlı, teşviksiz ek cümle: "Değerlendirmede hangi hizmeti aldığınızı yazarsanız benzer ihtiyacı olan işletmelere yol göstermiş olursunuz." Gönderen site sahibidir; ajan göndermez.
4. **Kime:** İşi fiilen takip eden kişiye (çoğu zaman İSG uzmanı veya tesis yöneticisi). Cevap yoksa 7 gün sonra tek hatırlatma; sonra bırakılır.
5. **Kayıt:** `yonetim/talepler.md` "Not" sütununa yalnızca sayı ("2 yorum isteği gönderildi"). İsim yazılmaz.
6. **Cevaplama:** Gelen her yoruma (olumlu ve olumsuz) birkaç gün içinde kısa cevap. Satış Temsilcisi taslağı sohbette hazırlar (60 kelimeyi aşmayan, hizmet adını anan, olumsuzda konuyu telefona/e-postaya taşıyan); site sahibi onaylayıp yayınlar. Cevapta müşteri adı veya iş ayrıntısı verilmez.
7. **Sitede kullanım:** Yalnızca Google'daki gerçek, kamuya açık yorumlar; müşteri izni yoksa ad yerine genel tanım ("fabrika, Esenyurt"). Puan şeması eklenmez: işletmenin kendi sayfasında kendi yorumları için işaretleme Google'da zengin sonuç almaz.

### Site sahibinden

1. Google İşletme Profili paylaşım bağlantısı ve "yorum iste" bağlantısı.
2. Profilde şu an kaç yorum ve puan olduğu (tek satır; ajan göremiyor).
3. Depoyu private yapma kararı (Bölüm 1, ek bulgu).
4. PKD imza bilgisi ve izinli referans/logo (Bölüm 2).
