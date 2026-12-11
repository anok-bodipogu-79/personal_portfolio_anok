#!/usr/bin/env python3
"""Set your real site address in every place that needs an absolute URL.

Usage:
    python3 scripts/configure.py https://anok-bodipogu-79.github.io/personal_portfolio_anok/

It updates: canonical link, og:url, og:image, twitter:image (index.html),
Sitemap line (robots.txt) and the <loc> entry (sitemap.xml).
Run it again any time the address changes (for example after adding a custom domain).
"""
import re, sys, pathlib

if len(sys.argv) != 2 or not sys.argv[1].startswith(('http://', 'https://')):
    sys.exit(__doc__)
url = sys.argv[1].rstrip('/') + '/'
root = pathlib.Path(__file__).resolve().parent.parent

html_p = root / 'index.html'
html = html_p.read_text(encoding='utf-8')
rules = [
    (r'(<link rel="canonical" href=")[^"]*(")', url),
    (r'(<meta property="og:url" content=")[^"]*(")', url),
    (r'(<meta property="og:image" content=")[^"]*(")', url + 'assets/img/og-image.png'),
    (r'(<meta name="twitter:image" content=")[^"]*(")', url + 'assets/img/og-image.png'),
]
for pat, val in rules:
    html, n = re.subn(pat, lambda m: m.group(1) + val + m.group(2), html)
    print(('updated ' if n else 'NOT FOUND ') + pat[:42])
html_p.write_text(html, encoding='utf-8')

(root / 'robots.txt').write_text(f'User-agent: *\nAllow: /\n\nSitemap: {url}sitemap.xml\n')
(root / 'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
                                  f'  <url><loc>{url}</loc></url>\n</urlset>\n')
print('\nDone. Site URL is now', url)
