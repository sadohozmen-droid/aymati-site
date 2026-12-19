#!/usr/bin/env python3
"""Site haritası ve llms.txt bakımı.

Kullanım: python3 tools/site_bakim.py   (depo kökünden)

1. site/sitemap.xml içindeki <lastmod> tarihlerini, sayfanın içeriğinin git'te
   son değiştiği güne çeker. Yalnızca "Diğer yazılar" listesinin (ul.morep)
   değiştiği commit'ler sayılmaz; bu liste her yeni yazıda bütün yazılarda
   güncellenir ve içerik değişikliği değildir. Tarih hiçbir zaman geriye alınmaz.
2. site/llms.txt "## Blog" bölümünde olmayan blog yazılarını ekler
   (başlık: H1, açıklama: meta description).
"""
import html, os, re, subprocess

SITE = 'site'
BASE = 'https://www.aymati.com.tr/'


def git(*a):
    return subprocess.run(['git', *a], capture_output=True, text=True).stdout


def strip(t):
    return re.sub(r'<ul class="morep">.*?</ul>', '', t, flags=re.S)


def icerik_tarihi(path):
    revs = git('log', '--format=%H %cs', '--', path).split('\n')
    revs = [r.split() for r in revs if r.strip()]
    if not revs:
        return None
    try:
        simdi = strip(open(path, encoding='utf-8').read())
    except FileNotFoundError:
        return None
    for i, (h, d) in enumerate(revs):
        onceki = strip(git('show', f'{h}~1:{path}')) if i + 1 <= len(revs) else ''
        bu = strip(git('show', f'{h}:{path}'))
        if bu != onceki:
            return d
    return revs[-1][1]


def sitemap():
    p = os.path.join(SITE, 'sitemap.xml')
    sm = open(p, encoding='utf-8').read()
    n = 0

    def rep(m):
        nonlocal n
        loc, lm = m.group(1), m.group(2)
        f = os.path.join(SITE, (loc[len(BASE):] or 'index') + '.html')
        d = icerik_tarihi(f)
        if d and d > lm:
            n += 1
            return f'<loc>{loc}</loc><lastmod>{d}</lastmod>'
        return m.group(0)

    sm = re.sub(r'<loc>([^<]+)</loc><lastmod>([^<]+)</lastmod>', rep, sm)
    open(p, 'w', encoding='utf-8').write(sm)
    print(f'sitemap: {n} tarih güncellendi')


def llms():
    p = os.path.join(SITE, 'llms.txt')
    t = open(p, encoding='utf-8').read()
    m = re.search(r'(## Blog\n)(.*?)(\n## )', t, re.S)
    if not m:
        print('llms: Blog bölümü bulunamadı')
        return
    satirlar = [s for s in m.group(2).split('\n') if s.strip()]
    yeni = []
    for f in sorted(os.listdir(SITE)):
        if not (f.startswith('blog-') and f.endswith('.html')):
            continue
        slug = f[:-5]
        if f'({BASE}{slug})' in t:
            continue
        s = open(os.path.join(SITE, f), encoding='utf-8').read()
        h1 = re.search(r'<h1[^>]*>(.*?)</h1>', s, re.S)
        d = re.search(r'<meta name="description" content="([^"]*)"', s)
        if not (h1 and d):
            continue
        baslik = html.unescape(re.sub(r'<[^>]+>', '', h1.group(1))).strip()
        yeni.append(f'- [{baslik}]({BASE}{slug}): {html.unescape(d.group(1)).strip()}')
    if yeni:
        satirlar = sorted(satirlar + yeni, key=lambda x: x.lower())
        t = t[:m.start(2)] + '\n'.join(satirlar) + '\n' + t[m.end(2):]
        open(p, 'w', encoding='utf-8').write(t)
    print(f'llms: {len(yeni)} yazı eklendi')


if __name__ == '__main__':
    sitemap()
    llms()
