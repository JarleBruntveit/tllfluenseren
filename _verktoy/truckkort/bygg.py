import re, sys, pathlib
ROOT = pathlib.Path(__file__).resolve().parents[2] / 'truck' / 'kort'
SRC = pathlib.Path(__file__).resolve().parent
HEAD = '''<!doctype html>
<html lang="no">
<head>
<link rel="icon" href="/favicon.ico?v=1" sizes="any">
<link rel="icon" href="/favicon.svg?v=1" type="image/svg+xml">
<link rel="icon" href="/favicon-32x32.png?v=1" type="image/png" sizes="32x32">
<link rel="apple-touch-icon" href="/apple-touch-icon.png?v=1" sizes="180x180">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} – Truckkort – TLLfluenseren</title>
<meta name="description" content="{desc}">
<link rel="stylesheet" href="/assets/styles.css">
<link rel="stylesheet" href="/assets/global-footer.css"><script defer src="/assets/global-footer.js?v=logo-forside-1"></script><link rel="stylesheet" href="/assets/elevflyt.css?v=lange-ord-1">
<link rel="stylesheet" href="/truck/kort/felles/kort.css?v=1">
<meta property="og:title" content="{title} – Truckkort – TLLfluenseren">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="https://tllfluenseren.no/truck/kort/{slug}">
<meta property="og:type" content="website">
</head>
<body class="homePage"><a class="tll-skip" href="#tll-main">Hopp til innhold</a>
<div class="wrap">
  <header class="topbar homeTopbar">
    <a class="brand" href="/" aria-label="TLLfluenseren forside">
      <span class="brandmark">TLL</span>
      <span>TLLfluenseren <small>Transport · Logistikk · Løfteoperasjoner · Livet</small></span>
    </a>
    <nav class="tll-site-nav" aria-label="Hovedmeny"><a href="/">Forside</a><a href="/#fag">Fagområder</a><a href="/yrkesretninger/">Yrkesretninger</a><a href="/spill/">Spill</a><a href="/video/">Video</a><a href="/ressursbank/">Ressursbank</a><a href="/assistent/">TLL-assistenten</a><a href="/laererrom/">Lærerrom</a><a href="/om/">Om</a></nav>
  </header><div class="tll-return"><a href="{back}">{backtxt}</a></div>
  <main id="tll-main" tabindex="-1" class="tk-wrap">
'''
FOOT = '''  </main>
  <footer class="homeFooter">
    <div class="brand footerBrand"><span class="brandmark">TLL</span><span>TLLfluenseren <small>Mer enn truck og logistikk.</small></span></div>
    <div>© TLLfluenseren.no · laget for undervisning</div>
  </footer>
</div>
<script src="/truck/kort/felles/kort-liste.js?v=4"></script>
{scripts}
</body>
</html>
'''
for f in sorted(SRC.glob('*.frag.html')):
    t = f.read_text()
    meta = dict(re.findall(r'<!--\s*(\w+):\s*(.*?)\s*-->', t.split('\n<')[0] + t[:600]))
    body, _, scripts = t.partition('<!--SCRIPTS-->')
    body = re.sub(r'^(<!--.*?-->\s*)+', '', body, flags=re.S)
    slug = meta['slug']
    out = ROOT / slug if slug else ROOT
    out.mkdir(parents=True, exist_ok=True)
    back, backtxt = ('/truck/', '← Tilbake til Truck') if not slug else ('/truck/kort/', '← Alle truckkort')
    html = HEAD.format(title=meta['title'], desc=meta['desc'], slug=(slug + '/') if slug else '', back=back, backtxt=backtxt) + body + FOOT.format(scripts=scripts.strip())
    (out / 'index.html').write_text(html)
    print('skrev', out / 'index.html')
