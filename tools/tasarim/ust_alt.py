#!/usr/bin/env python3
"""Üst menü ve alt bilgiyi tek yerden tüm sayfalara yazar.

Menü veya alt bilgi değişecekse bu dosyayı düzenleyip çalıştırın:
    python3 tools/tasarim/ust_alt.py
Her sayfadaki <!--UST-->...<!--/UST--> ve <!--ALT-->...<!--/ALT--> bloklarını yeniler
(ilk çalıştırmada eski üst şerit + header ve footer'ı bulup değiştirir).
"""
import glob, os, re

SITE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'site')
TEL = '<a href="tel:+905551428474">0555 142 84 74</a>'

PROJE = [('elektrik-ic-tesisat-projesi', 'Elektrik İç Tesisat Projesi'), ('pano-tek-hat-semasi-projesi', 'Pano Tek Hat Şeması Projesi'),
         ('yildirimdan-korunma-tesisati-projesi', 'Yıldırımdan Korunma Tesisatı Projesi'), ('faraday-kafesi-hesaplama', 'Faraday Kafesi Hesaplama'),
         ('yangin-algilama-ve-ihbar-sistemleri-projesi', 'Yangın Algılama ve İhbar Sistemleri Projesi'),
         ('sulu-sondurme-yangin-tesisat-projesi', 'Sulu Söndürme Yangın Tesisat Projesi'),
         ('otomatik-gazli-yangin-sondurme-fm-200-projesi', 'Otomatik Gazlı Yangın Söndürme (FM-200) Projesi'),
         ('yangin-sondurucu-yerlesim-projesi', 'Yangın Söndürücü Yerleşim Projesi'),
         ('acil-durum-tahliye-plani-projesi', 'Acil Durum Tahliye Planı Projesi'), ('havalandirma-tesisat-projesi', 'Havalandırma Tesisat Projesi')]
STATIK = [('raf-statik-analizi', 'Raf Statik Analizi'), ('iskele-statik-analizi', 'İskele Statik Analizi'), ('iskele-kurulum-projesi', 'İskele Kurulum Projesi'),
          ('platform-statik-analizi', 'Asma Kat ve Platform Statik Analizi'), ('fuar-standi-statik-analizi', 'Fuar Standı Statik Analizi'),
          ('sahne-truss-tribun-statik-analizi', 'Sahne, Truss ve Tribün Statik Analizi'), ('vinc-statik-analizi', 'Vinç Statik Analizi'),
          ('kaldirma-aparati-statik-hesabi', 'Kaldırma Aparatı Statik Hesabı'), ('monoray-vinc-yolu-statik-analizi', 'Monoray ve Vinç Yolu Statik Analizi'),
          ('tabela-pilon-statik-hesabi', 'Tabela ve Pilon Statik Hesabı')]
MUAYENE = [('topraklama-olcumu', 'Topraklama Ölçümü'), ('yildirimdan-korunma-tesisati-paratoner-olcumu', 'Paratoner Ölçümü'),
           ('elektrik-ic-tesisat-periyodik-kontrolu', 'Elektrik İç Tesisat Periyodik Kontrolü'), ('elektrik-panosu-kontrolu', 'Elektrik Panosu Kontrolü'),
           ('kacak-akim-rolesi-olcumu', 'Kaçak Akım Rölesi Ölçümü'), ('forklift-periyodik-kontrolu', 'Forklift Periyodik Kontrolü'),
           ('vinc-periyodik-kontrolu', 'Vinç Periyodik Kontrolü'), ('hava-tanki-ve-kompresor-kontrolu', 'Hava Tankı ve Kompresör Kontrolü'),
           ('endustriyel-raf-kontrolu', 'Endüstriyel Raf Kontrolü')]
HIJYEN = [('kisisel-gurultu-olcumu', 'Kişisel Gürültü Ölçümü'), ('ortam-gurultu-olcumu', 'Ortam Gürültü Ölçümü'), ('kisisel-toz-olcumu', 'Kişisel Toz Ölçümü'),
          ('kisisel-voc-olcumu', 'Kişisel VOC Ölçümü'), ('gunduz-aydinlatma-olcumu', 'Gündüz Aydınlatma Ölçümü'), ('termal-konfor-olcumu', 'Termal Konfor Ölçümü'),
          ('titresim-olcumu', 'Titreşim Ölçümü')]
KURUMSAL = [('hakkimizda', 'Hakkımızda'), ('hizmet-bolgeleri', 'Hizmet Bölgeleri'), ('blog', 'Blog ve Duyurular'), ('sss', 'Sık Sorulan Sorular'), ('iletisim', 'İletişim')]
GRUP = [('projelendirme', 'Projelendirme', PROJE, 'Tüm projeler'), ('statik-analiz', 'Statik Analiz', STATIK, 'Tüm statik analizler'),
        ('patlamadan-korunma-dokumani', 'Patlamadan Korunma', None, ''), ('periyodik-muayene', 'Periyodik Muayene', MUAYENE, '34 kontrolün tümü'),
        ('is-hijyeni-olcumleri', 'İş Hijyeni', HIJYEN, '13 ölçümün tümü')]


def a(h, t, pg, cls=''):
    return f'<a href="{h}"' + (f' class="{cls}"' if cls else '') + (' aria-current="page"' if h == pg else '') + f'>{t}</a>'


def ust(pg):
    o = []
    for h, t, items, tum in GRUP:
        if not items:
            o.append(f'<div class="nv-i">{a(h, t, pg, "nv-a")}</div>')
            continue
        ic = ' nv-on' if any(x == pg for x, _ in items) else ''
        o.append(f'<div class="nv-i{ic}">{a(h, t, pg, "nv-a")}<div class="nv-m{" iki" if len(items) > 7 else ""}">' + ''.join(a(x, y, pg) for x, y in items)
                 + f'<a class="nv-t" href="{h}">{tum}</a></div></div>')
    ic = ' nv-on' if any(x == pg for x, _ in KURUMSAL) else ''
    o.append(f'<div class="nv-i{ic}"><a class="nv-a" href="hakkimizda">Kurumsal</a><div class="nv-m sag">' + ''.join(a(x, y, pg) for x, y in KURUMSAL) + '</div></div>')
    mob = ''.join(f'<details><summary>{t}</summary>' + ''.join(a(x, y, pg) for x, y in items) + f'<a class="nv-t" href="{h}">{tum}</a></details>' if items
                  else a(h, 'Patlamadan Korunma Dokümanı (PKD)', pg, 'mp-l') for h, t, items, tum in GRUP)
    mob += '<details><summary>Kurumsal</summary>' + ''.join(a(x, y, pg) for x, y in KURUMSAL) + '</details>'
    return f'''<!--UST--><header class="ust">
  <div class="hd">
    <a class="hd-l" href="./" aria-label="Aymati Proje ana sayfa"><img src="logo-koyu.svg" width="380" height="120" alt="Aymati Proje"></a>
    <nav class="nv" aria-label="Ana menü">{"".join(o)}</nav>
    <a class="hd-tel" href="tel:+905551428474">0555 142 84 74</a>
    <a class="hd-c" href="teklif">Teklif alın</a>
    <button type="button" class="menu-btn" aria-expanded="false" aria-controls="mpanel">Menü</button>
  </div>
  <div class="mp" id="mpanel" hidden>{mob}<p class="mp-c">{TEL}<a href="https://wa.me/905551428474" rel="noopener">WhatsApp</a><a href="mailto:info@aymati.com.tr">info@aymati.com.tr</a></p></div>
</header><!--/UST-->'''


def liste(items):
    return '<ul>' + ''.join(f'<li><a href="{h}">{t}</a></li>' for h, t in items) + '</ul>'


def alt():
    return f'''<!--ALT--><footer class="alt-b">
  <div class="ab">
    <a class="ab-tel" href="tel:+905551428474">0555 142 84 74</a>
    <div class="ab-g">
      <div class="ab-k"><img src="logo.svg" width="380" height="120" alt="Aymati Proje"><p>Tesisinizi görür, ölçer, hesaplar, çizer ve imzalarız.</p><p><a href="mailto:info@aymati.com.tr">info@aymati.com.tr</a><br><a href="https://wa.me/905551428474" rel="noopener">WhatsApp</a><br>Hafta içi 08:30 – 18:00</p></div>
      <div><h4><a href="projelendirme">Projelendirme</a></h4>{liste(PROJE)}</div>
      <div><h4><a href="statik-analiz">Statik Analiz</a></h4>{liste(STATIK)}</div>
      <div><h4><a href="periyodik-muayene">Muayene ve ölçüm</a></h4>{liste(MUAYENE[:6] + [('is-hijyeni-olcumleri', 'İş Hijyeni Ölçümleri'), ('patlamadan-korunma-dokumani', 'Patlamadan Korunma Dokümanı (PKD)')])}</div>
      <div><h4>Kurumsal</h4>{liste(KURUMSAL + [('teklif', 'Teklif Alın'), ('kvkk', 'KVKK Aydınlatma Metni')])}</div>
    </div>
    <p class="ab-y">© Aymati Proje · AYMATİ PROJE MÜHENDİSLİK HİZMETLERİ İÇ VE DIŞ TİCARET LİMİTED ŞİRKETİ · Merkez Mah. Çukurçeşme Cad. No: 9-17 İç Kapı No: 7, Gaziosmanpaşa / İstanbul · Gaziosmanpaşa V.D. VKN 1231204010</p>
  </div>
</footer><!--/ALT-->'''


if __name__ == '__main__':
    n = 0
    for f in sorted(glob.glob(os.path.join(SITE, '*.html'))):
        pg = os.path.basename(f)[:-5]
        t = open(f, encoding='utf-8').read()
        y = re.sub(r'<!--UST-->.*?<!--/UST-->|<div class="topbar">.*?</header>', lambda m: ust(pg), t, count=1, flags=re.S)
        y = re.sub(r'<!--ALT-->.*?<!--/ALT-->|<footer.*?</footer>', lambda m: alt(), y, count=1, flags=re.S)
        if y != t:
            open(f, 'w', encoding='utf-8').write(y); n += 1
    print(n, 'sayfa güncellendi')
