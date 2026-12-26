"""Builds public/ and vercel.json, which Vercel serves, from the site source.

python3 src/prepare_launch.py [--email a@b.mx] [--phone "+52 ..."] [--city "City, Mexico"] [--domain velanube.mx]

Details that are still missing (class="todo" in index.html) are left out of the launch page.
Without --email the contact form is left out too, and visitors are sent to LinkedIn.
Give --domain only once the domain is registered: it adds the canonical link, sitemap and share image address.
"""
import argparse, html, json, re, shutil
from pathlib import Path

a = argparse.ArgumentParser()
for n in ('out', 'email', 'phone', 'city', 'domain'):
    a.add_argument('--' + n, default=str(Path(__file__).parent.parent / 'public') if n == 'out' else None)
a = a.parse_args()
src, out = Path(__file__).parent, Path(a.out)
s = (src / 'index.html').read_text()


def swap(old, new, count=1):
    global s
    assert s.count(old) >= 1, f'not found in index.html: {old[:60]}'
    s = s.replace(old, new, count)


e = html.escape
if a.email:
    swap('<span class="todo">Contact email</span>', f'<a href="mailto:{e(a.email)}">{e(a.email)}</a>')
    swap("const EMAIL = '';", f'const EMAIL = {json.dumps(a.email)};')
else:
    s, n = re.subn(r'<form id="form">.*?</form>', '', s, flags=re.S)
    assert n == 1
    s, n = re.subn(r"\$\('form'\)\.onsubmit = .*?\n\};\n", '', s, flags=re.S)
    assert n == 1
    swap('A few lines are enough. Describe', 'Write to either of us on LinkedIn. Describe')
if a.phone:
    swap('<span class="todo">Phone or WhatsApp</span>', f'<a href="tel:{re.sub(r"[^+0-9]", "", a.phone)}">{e(a.phone)}</a>')
if a.city:
    swap('<span class="todo">City, country</span>', e(a.city))

T = r'<span class="todo">[^<]*</span>'
s = re.sub(rf'<div><dt>[^<]*</dt><dd>{T}</dd></div>', '', s)
s = re.sub(rf'<dt>[^<]*</dt><dd>{T}</dd>', '', s)
swap('<p class="lead">Preview: items with a dashed pink line are waiting for real CV details.</p>', '')
s = re.sub(r'<!-- For a photo.*?-->\n', '', s)
s = re.sub(r'^\.todo\{.*?\}\n', '', s, flags=re.M).replace('.talk a,.talk .todo{', '.talk a{')
assert 'todo' not in s and 'review:' not in s, 'an unfinished detail is left on the page'

# The page script moves to its own file, so that the security policy can block all inline scripts
body = re.search(r'<script>\n(.*?)</script>\n</body>', s, re.S)
s = s.replace(body[0], '<script src="main.js" defer></script>\n</body>')
assert '<script>' not in s

url = f'https://{a.domain}/' if a.domain else ''
desc = re.search(r'name="description" content="([^"]*)"', s)[1]
swap('<title>Velanube</title>', '<title>Velanube | Automation, cloud and AI consulting</title>')
head = f'<meta name="theme-color" content="#0a5ce6">\n<meta property="og:type" content="website">\n<meta property="og:site_name" content="Velanube">\n<meta property="og:title" content="Automation, cloud and AI consulting">\n<meta property="og:description" content="{desc}">\n<meta name="twitter:card" content="summary_large_image">'
if url:
    head += f'\n<link rel="canonical" href="{url}">\n<meta property="og:url" content="{url}">\n<meta property="og:image" content="{url}share.jpg">'
swap('<link rel="preload"', head + '\n<link rel="preload"')

(out / 'fonts').mkdir(parents=True, exist_ok=True)
(out / 'index.html').write_text(s)
(out / 'main.js').write_text(body[1])
for f in ('scene.js', 'gsap.min.js', 'velanube-icon.svg', '404.html', 'share.jpg', 'fonts/figtree.woff2', 'fonts/OFL.txt'):
    shutil.copyfile(src / f, out / f)
(out / 'robots.txt').write_text('User-agent: *\nAllow: /\n' + (f'Sitemap: {url}sitemap.xml\n' if url else ''))
if url:
    (out / 'sitemap.xml').write_text(f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>{url}</loc></url></urlset>\n')
csp = "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'"
hdr = lambda **k: [{'key': n.replace('_', '-'), 'value': v} for n, v in k.items()]
(src.parent / 'vercel.json').write_text(json.dumps({
    '$schema': 'https://openapi.vercel.sh/vercel.json', 'framework': None, 'outputDirectory': 'public', 'cleanUrls': True,
    'headers': [
        {'source': '/(.*)', 'headers': hdr(Content_Security_Policy=csp, X_Content_Type_Options='nosniff', Referrer_Policy='strict-origin-when-cross-origin', Permissions_Policy='camera=(), microphone=(), geolocation=()', X_Frame_Options='DENY')},
        {'source': '/fonts/(.*)', 'headers': hdr(Cache_Control='public, max-age=31536000, immutable')},
    ]}, indent=2) + '\n')
print('ready:', out, '| form:', bool(a.email), '| domain:', a.domain or 'not set')
