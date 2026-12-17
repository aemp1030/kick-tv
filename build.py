#!/usr/bin/env python3
"""Build TV Player for Kick.

  python3 build.py                 build with the update site from site.txt (if any)
  python3 build.py --url URL       set the update site (saved to site.txt)

Output:
  build/tv/        the app installed on the TV  -> KickTV.wgt (zip of this folder)
  build/web/       files for the update website (version.json, app.bundle.js, index.html)
  docs/            same files; GitHub Pages publishes this folder

The version number comes from VERSION. Raise it for every update you publish:
the TV only takes versions newer than the one it has.
"""
import json, os, re, shutil, sys, zipfile

ROOT = os.path.dirname(os.path.abspath(__file__))
P = lambda *a: os.path.join(ROOT, *a)

def read(*a):
    with open(P(*a), encoding='utf-8') as f:
        return f.read()

def write(path, text):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, 'w', encoding='utf-8') as f:
        f.write(text)

def main():
    args = sys.argv[1:]
    if '--url' in args:
        url = args[args.index('--url') + 1].strip()
        if not url.endswith('/'):
            url += '/'
        if not url.startswith('https://'):
            sys.exit('The update site must start with https://')
        write(P('site.txt'), url + '\n')
    url = read('site.txt').strip() if os.path.exists(P('site.txt')) else '__UPDATE_URL__'
    version = read('VERSION').strip()
    if not re.fullmatch(r'\d+\.\d+\.\d+', version):
        sys.exit('VERSION must look like 3.0.0')

    css, html, js = read('src', 'style.css'), read('src', 'app.html'), read('src', 'app.js')
    bundle = (
        '/*KICKTV-BUNDLE %s*/\n' % version +
        'window.KICKTV_SITE = window.KICKTV_SITE || %s;\n' % json.dumps(url if url.startswith('https://') else '') +
        '(function () {\n'
        '  var st = document.createElement("style"); st.textContent = %s; document.head.appendChild(st);\n' % json.dumps(css) +
        '  document.getElementById("root").innerHTML = %s;\n' % json.dumps(html) +
        '  window.KICKTV_BUNDLE_VERSION = %s;\n' % json.dumps(version) +
        '})();\n' + js + '\nwindow.KICKTV_STARTED = true;\n'
    )

    shutil.rmtree(P('build'), ignore_errors=True)

    # --- the TV app (shell + built-in copy) ---
    tv = P('build', 'tv')
    write(os.path.join(tv, 'app.bundle.js'), bundle)
    write(os.path.join(tv, 'boot.js'), read('shell', 'boot.js').replace('__UPDATE_URL__', url).replace('__VERSION__', version))
    write(os.path.join(tv, 'index.html'), read('shell', 'index.html'))
    # put the version on the <widget> element only (not the <?xml version="1.0"?> line), then make sure it still parses
    cfg, n = re.subn(r'(<widget\b[^>]*?\sversion=")[\d.]+(")', r'\g<1>%s\g<2>' % version, read('src', 'config.xml'), count=1)
    if n != 1:
        sys.exit('config.xml: could not find the version on the <widget> element')
    import xml.dom.minidom
    dom = xml.dom.minidom.parseString(cfg.encode('utf-8'))
    if dom.documentElement.getAttribute('version') != version or not cfg.startswith('<?xml version="1.0"'):
        sys.exit('config.xml check failed')
    write(os.path.join(tv, 'config.xml'), cfg)
    shutil.copy(P('src', 'icon.png'), os.path.join(tv, 'icon.png'))
    shutil.copy(P('vendor', 'hls.light.min.js'), os.path.join(tv, 'hls.light.min.js'))   # Lowest-latency player
    wgt = P('KickTV.wgt')
    with zipfile.ZipFile(wgt, 'w', zipfile.ZIP_DEFLATED) as z:
        for name in ['config.xml', 'index.html', 'boot.js', 'app.bundle.js', 'icon.png', 'hls.light.min.js']:
            z.write(os.path.join(tv, name), name)

    # --- the update website ---
    web = P('build', 'web')
    write(os.path.join(web, 'app.bundle.js'), bundle)
    write(os.path.join(web, 'version.json'), json.dumps({'version': version}) + '\n')
    write(os.path.join(web, 'index.html'),
          '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width">'
          '<title>TV Player for Kick updates</title>'
          '<p>Update files for TV Player for Kick, a free, unofficial app for Samsung TVs. Current version: %s</p>'
          '<p>Not affiliated with or endorsed by Kick. This site sets no cookies and runs no analytics.</p>'
          '<p><a href="https://github.com/aemp1030/kick-tv">Project page</a> · '
          '<a href="https://github.com/aemp1030/kick-tv/blob/main/PRIVACY.md">Privacy Policy</a> · '
          '<a href="https://github.com/aemp1030/kick-tv/blob/main/TERMS.md">Terms of Use</a></p>\n' % version)
    write(os.path.join(web, '.nojekyll'), '')
    shutil.copy(P('vendor', 'hls.light.min.js'), os.path.join(web, 'hls.light.min.js'))

    # GitHub Pages serves the update site from the docs/ folder of the repository
    shutil.rmtree(P('docs'), ignore_errors=True)
    shutil.copytree(web, P('docs'))
    shutil.copy(wgt, os.path.join(P('docs'), 'KickTV.wgt'))   # direct download link on the update site

    print('Built version', version)
    print('  TV app:      KickTV.wgt')
    print('  update site: build/web/  ->', url if '__' not in url else '(not set yet: python3 build.py --url https://NAME.github.io/kick-tv/)')

if __name__ == '__main__':
    main()
