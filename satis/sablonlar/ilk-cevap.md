# İlk cevap şablonları

Köşeli parantezli alanları doldurun. Kişisel veriyi bu dosyaya yazmayın; şablonu kopyalayıp mesajda doldurun.

## WhatsApp (kısa)

> Merhaba, Aymati Proje Mühendislik'ten yazıyorum. [HİZMET] talebiniz için teşekkür ederiz.
> Size doğru bir teklif hazırlayabilmemiz için şu bilgileri rica ediyoruz:
> 1. [BİLGİ 1]
> 2. [BİLGİ 2]
> 3. [BİLGİ 3]
> Mümkünse alanın birkaç fotoğrafını da paylaşabilirsiniz. Keşif için [GÜN/SAAT 1] veya [GÜN/SAAT 2] uygun mudur?

## E-posta

**Konu:** [HİZMET] talebiniz hakkında — Aymati Proje Mühendislik

> Sayın [AD SOYAD],
>
> [HİZMET] talebiniz için teşekkür ederiz. [TALEBİN TEK CÜMLELİK ÖZETİ, ör. "Deponuzdaki raflar için statik analiz raporuna ihtiyaç duyduğunuzu anladık."]
>
> Teklifimizi netleştirmek için aşağıdaki bilgi ve belgeleri rica ediyoruz:
>
> - [BİLGİ / BELGE 1]
> - [BİLGİ / BELGE 2]
> - [BİLGİ / BELGE 3]
>
> Raporlarımız [EMO kayıtlı S.M.M. elektrik mühendisi / MMO kayıtlı makina mühendisi] tarafından imzalanır. Yerinde keşif için [GÜN/SAAT 1] veya [GÜN/SAAT 2] tarihlerinden size uygun olanı bildirmenizi rica ederiz.
>
> Saygılarımızla,
> [AD SOYAD]
> Aymati Proje Mühendislik
> +90 555 142 84 74 · info@aymati.com.tr · https://www.aymati.com.tr

## Hizmete göre sorulacak bilgiler

Ayrıntılı listeler `operasyon/sablonlar/kesif-*.md` dosyalarındadır; hazır değilse şu kısa listeyi kullanın:

| Hizmet | Sorulacak bilgiler |
| --- | --- |
| Raf Statik Analizi | Depo ilçesi; raf tipi ve üreticisi; sıra sayısı ve sıra başına göz/kat sayısı; yaklaşık raf yüksekliği; en ağır palet ağırlığı ve palet ölçüsü; raf kataloğu, eski statik rapor veya yük etiketi var mı; mezanin/platform var mı; raf başı, dikme, kiriş bağlantısı ve taban fotoğrafları (ayrıntı: `operasyon/sablonlar/kesif-raf-statik.md`) |
| Patlamadan Korunma Dokümanı | Tesis ilçesi, kapalı alanı ve bina/bölüm sayısı; faaliyet konusu; kullanılan yanıcı maddeler (gaz/buhar, sıvı, toz) ve Güvenlik Bilgi Formları; ölçekli yerleşim planı var mı; risk değerlendirmesi ve eski PKD var mı (ilk hazırlık / güncelleme) (ayrıntı: `operasyon/sablonlar/kesif-pkd.md`) |
| Elektrik İç Tesisat Projesi | İlçe, toplam alan (m²), kat sayısı, yapı tipi ve kullanım amacı; işin türü (yeni proje / rölöve / tadilat-ilave); mimari plan ve mevcut proje veya tek hat şeması var mı; enerji girişi (AG abone / kendi trafosu) ve yaklaşık kurulu güç; zayıf akım veya yangın algılama kapsama girecek mi (ayrıntı: `operasyon/sablonlar/kesif-elektrik-proje.md`) |
| Faraday Kafesi / paratoner | Bina yüksekliği ve çatı ölçüleri, çatı tipi, mevcut topraklama durumu |
| İskele / Sahne / Fuar Standı Statik Analizi | İş tipi (iskele hesabı / İskele Kurulum Projesi / sahne-truss-tribün / fuar standı); kurulum yeri (ilçe, fuar veya etkinlik alanı; açık / kapalı alan); kurulum tarihi ve belgenin son teslim tarihi; belgeyi kimin istediği ve imza / format şartı (fuarda teknik şartname); plan-kesit-görünüş veya fotoğraf; ölçüler (iskele yükseklik ve uzunluk, sahne açıklık ve kule yüksekliği, stand alanı, yüksekliği ve ikinci kat alanı); sistem üreticisi ve kataloğu; yük bilgisi (iskelede malzeme ve branda / file, sahnede asılacak ekipman listesi, standda ağır elemanlar) (ayrıntı: `operasyon/sablonlar/kesif-iskele-sahne-fuar.md`) |
| Platform / Asma Kat Statik Analizi | Yeni mi mevcut mu; platform tipi ve kullanım amacı (depo, ofis, üretim, makine, bakım); ilçe; yaklaşık alan, kat yüksekliği ve kat sayısı; üzerine konacak en ağır yük (palet, raf, makine) ve transpalet / forklift çıkıp çıkmadığı; çelik mi betonarme mi; proje, imalat çizimi, eski rapor veya yük levhası var mı; platform bina döşemesine veya taşıyıcı sisteme mi oturuyor; genel görünüş, kolon ayağı, bağlantı ve döşeme fotoğrafları; raporu isteyen taraf ve son tarih. Zemin / döşeme kontrolünün kapsamını mühendis belirler (ayrıntı: `operasyon/sablonlar/kesif-platform-asma-kat.md`) |
| Tabela ve Pilon Statik Hesabı | Montaj tipi (çatı / parapet / cephe / reklam panosu / bağımsız pilon-totem); yeni mi mevcut mu; tabela ölçüleri (en x boy) ve montaj yüksekliği; tasarım görseli veya imalat çizimi; malzeme ve ışıklı olup olmadığı; bağlanacağı çatı, parapet veya cephe elemanının fotoğrafı; pilonda kurulum yeri ve zemin etüdü var mı; başvuru yapılacak belediye ve istediği belge listesi (imza / onay şartı dahil); başvuru veya montaj tarihi (ayrıntı: `operasyon/sablonlar/kesif-tabela-pilon.md`) |
