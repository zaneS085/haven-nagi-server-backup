from concurrent.futures import ThreadPoolExecutor
import gzip
import hashlib
import json
import os
import re
import subprocess
import sys
import tempfile
from pathlib import Path

PUBLIC = Path('public')
OUT = Path(sys.argv[1] if len(sys.argv) > 1 else 'frontend-assets')
ESBUILD = Path('/opt/haven/tools/esbuild')
ZSTD = Path('/usr/bin/zstd')
MARK = '/assets/_HAVEN_ASSET_RELEASE_'
FOLDERS = ('css', 'emoji', 'fonts', 'img', 'js', 'locales', 'nagi', 'sounds', 'starter-stickers')
EXT = {
    '.css', '.js', '.mjs', '.json', '.html', '.wasm',
    '.png', '.webp', '.avif', '.gif', '.jpg', '.jpeg', '.ico', '.svg',
    '.woff', '.woff2', '.ttf', '.mp3', '.wav', '.ogg', '.webm', '.mp4',
}
COMPRESS_EXT = {'.css', '.js', '.mjs', '.json', '.html', '.svg', '.wasm'}

assets = {}
for root in FOLDERS:
    root_dir = PUBLIC / root
    if not root_dir.exists():
        continue
    for source in sorted(root_dir.rglob('*')):
        if source.is_file() and source.suffix.lower() in EXT:
            assets[source.relative_to(PUBLIC).as_posix()] = source.read_bytes()

assets['emoji-keywords.json'] = (PUBLIC / 'emoji-keywords.json').read_bytes()
_nagi_ui = Path('/opt/haven/nagi-ui')
for _src_rel, _dst_rel in (
    ('nagi-frame-studio.js', 'js/nagi-frame-studio.js'),
    ('pride-frame.js', 'js/pride-frame.js'),
    ('pride-frame.css', 'css/pride-frame.css'),
):
    _p = _nagi_ui / _src_rel
    if _dst_rel not in assets and _p.is_file():
        assets[_dst_rel] = _p.read_bytes()
if (_nagi_ui / 'fonts').is_dir():
    for _fp in sorted((_nagi_ui / 'fonts').iterdir()):
        if _fp.is_file() and _fp.suffix.lower() in EXT:
            _dst = 'fonts/' + _fp.name
            if _dst not in assets:
                assets[_dst] = _fp.read_bytes()


def plain(rel):
    return assets[rel].decode('utf-8-sig')


def run_esbuild_stdin(data: bytes, loader: str) -> bytes:
    proc = subprocess.run(
        [str(ESBUILD), f'--loader={loader}', '--minify'],
        input=data,
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        check=False,
    )
    if proc.returncode != 0:
        raise RuntimeError(f'esbuild {loader} failed: {proc.stderr.decode("utf-8", "replace")}')
    return proc.stdout


def slice_nagi_login_css(text: str) -> str:
    blocks = re.findall(r'/\* @nagi-login-start \*/(.*?)/\* @nagi-login-end \*/', text, re.S)
    mob = re.findall(r'/\* @nagi-login-mobile-start \*/(.*?)/\* @nagi-login-mobile-end \*/', text, re.S)
    if not blocks:
        return text
    out = '\n'.join(blocks)
    if mob:
        out += '\n@media (max-width: 768px) {\n' + '\n'.join(mob) + '\n}\n'
    return out


# ── 1. CSS bundles (full app.css + login-trimmed login.css, both minified) ──
style = plain('css/style.css')
css_sources = re.findall(r"^@import url\(['\x22]/(css/[^?'\x22]+)[^'\x22]*['\x22]\);[ \t]*$", style, re.M)
assert len(css_sources) > 20, 'Expected the existing Haven stylesheet imports'
login_sources = {
    'css/style-themes.css', 'css/style-themes-win95-light.css',
    'css/style-status-effects.css', 'css/style-theme-picker.css',
    'css/style-profile-servers-modals.css', 'css/style-mobile.css',
    'css/style-tooltips.css', 'css/style-accessibility.css', 'css/nagi-pond.css',
}
assert login_sources.issubset(css_sources)


def join_css(sources, trim_login=False):
    parts = []
    for rel in sources:
        txt = plain(rel)
        if trim_login and rel == 'css/nagi-pond.css':
            txt = slice_nagi_login_css(txt)
        parts.append(re.sub(r'^@charset [^;]+;', '', txt, flags=re.M))
    return '\n'.join(parts).encode('utf-8')


app_css_raw = join_css(css_sources, trim_login=False)
login_css_raw = join_css((rel for rel in css_sources if rel in login_sources), trim_login=True)
if ESBUILD.is_file():
    assets['css/app.css'] = run_esbuild_stdin(app_css_raw, 'css')
    assets['css/login.css'] = run_esbuild_stdin(login_css_raw, 'css')
    if 'css/pride-frame.css' in assets:
        assets['css/pride-frame.css'] = run_esbuild_stdin(assets['css/pride-frame.css'], 'css')
else:
    assets['css/app.css'] = app_css_raw
    assets['css/login.css'] = login_css_raw

# ── 2. HTML & login locales (+ EULA lazy-load split) ────────────────────────
html = {name: (PUBLIC / name).read_text(encoding='utf-8') for name in ('index.html', 'app.html')}
login_scripts = ('auth', 'i18n', 'nagi-pond', 'theme', 'theme-init', 'theme-compat', 'password-eye')
login_source = html['index.html'] + '\n'.join(plain('js/' + x + '.js') for x in login_scripts)
english = json.loads(plain('locales/en.json'))
keys = {
    x for x in re.findall(r"['\x22]([a-z0-9_]+\.[a-z0-9_]+(?:\.[a-z0-9_.]+)?)['\x22]", login_source)
    if x.partition('.')[0] in english
}
whole = ('auth', 'theme_effects')


def merge(base, translated):
    if isinstance(base, dict):
        translated = translated if isinstance(translated, dict) else {}
        return {key: merge(value, translated.get(key)) for key, value in base.items()} | {
            key: value for key, value in translated.items() if key not in base
        }
    return translated if translated is not None else base


for filename in sorted(k for k in assets if re.fullmatch(r'locales/[a-z]+\.json', k)):
    translation = merge(english, json.loads(plain(filename)))
    keep = {key: json.loads(json.dumps(translation[key])) for key in whole if key in translation}
    for key in sorted(keys):
        parts = key.split('.')
        if parts[0] in whole:
            continue
        complete = translation
        for part in parts:
            complete = complete.get(part) if isinstance(complete, dict) else None
        if complete is None:
            continue
        to = keep
        for part in parts[:-1]:
            to = to.setdefault(part, {})
        to[parts[-1]] = complete

    # Split bulky EULA terms HTML into a lazy-loaded immutable fragment.
    eula_terms = keep.get('auth', {}).get('eula', {}).pop('terms_body', None)
    lang_code = Path(filename).stem
    if eula_terms:
        assets[f'locales/login/eula-{lang_code}.html'] = eula_terms.encode('utf-8')

    assets[filename.replace('locales/', 'locales/login/', 1)] = json.dumps(
        keep, ensure_ascii=False, separators=(',', ':')
    ).encode('utf-8')

# Strip the ~29 KB inline EULA legal text from index.html (lazy-loaded on click in auth.js).
eula_re = re.compile(
    r'<div class="eula-content" data-i18n-html="auth\.eula\.terms_body">.*?</div>\s*(?=<div class="modal-actions">)',
    re.S,
)
index_stripped, n_eula = eula_re.subn('<div class="eula-content" id="eula-terms-body"></div>\n      ', html['index.html'], count=1)
assert n_eula == 1, 'Expected inline EULA block in index.html'
html['index.html'] = index_stripped

# Point /socket.io/socket.io.js to the hashed minified client bundle if present.
if 'js/vendor/socket.io.min.js' in assets:
    assert 'src="/socket.io/socket.io.js"' in html['app.html'], 'Expected socket.io.js script tag in app.html'
    html['app.html'] = html['app.html'].replace(
        'src="/socket.io/socket.io.js"',
        'src="/js/vendor/socket.io.min.js"',
        1,
    )

# ── 3. Bundle app.js (+ 115 ESM modules & dynamic chunks) + minify JS ───────
if ESBUILD.is_file():
    # Identify any js/modules/*.js loaded directly via <script> in HTML (e.g. stream-debug.js).
    direct_modules = set(re.findall(r'/(js/modules/[a-zA-Z0-9_.-]+\.js)', html['index.html'] + '\n' + html['app.html']))

    with tempfile.TemporaryDirectory(prefix='haven-esbuild-') as tmpdir:
        tmp = Path(tmpdir)
        stage_js = tmp / 'src'
        out_js = tmp / 'out'
        for rel, data in assets.items():
            if not rel.startswith('js/'):
                continue
            target = stage_js / rel[3:]
            target.parent.mkdir(parents=True, exist_ok=True)
            if rel.endswith(('.js', '.mjs')) and '/vendor/' not in rel:
                text = data.decode('utf-8-sig')
                # Patch app-badges.js to resolve builtin badges via hashed assetBase.
                if rel == 'js/modules/app-badges.js':
                    text = text.replace(
                        'src = `/img/badges/${b.icon}.svg`;',
                        "src = `${window.i18n?.assetBase || ''}/img/badges/${b.icon}.svg`;",
                    )
                # Strip ?v=... cache-busting queries on relative ES module imports so esbuild resolves them.
                text = re.sub(r"""(\bfrom\s*['"]\.[^'"]+?\.m?js)\?[^'"]+(['"])""", r'\1\2', text)
                text = re.sub(r"""(\bimport\s*\(\s*['"]\.[^'"]+?\.m?js)\?[^'"]+(['"]\s*\))""", r'\1\2', text)
                target.write_text(text, encoding='utf-8')
            else:
                target.write_bytes(data)

        proc = subprocess.run(
            [
                str(ESBUILD),
                str(stage_js / 'app.js'),
                '--bundle',
                '--format=esm',
                '--splitting',
                '--minify',
                '--chunk-names=chunks/[name]-[hash]',
                f'--outdir={out_js}',
            ],
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            check=False,
        )
        if proc.returncode != 0:
            raise RuntimeError(f'esbuild bundle app.js failed:\n{proc.stderr.decode("utf-8", "replace")}')

        # Remove bundled individual js/modules/* except those loaded directly by classic <script> tags.
        for rel in [k for k in assets if k.startswith('js/modules/') and k not in direct_modules]:
            del assets[rel]

        bundled_keys = set()
        for f in sorted(out_js.rglob('*.js')):
            rel = 'js/' + f.relative_to(out_js).as_posix()
            assets[rel] = f.read_bytes()
            bundled_keys.add(rel)

        # Minify remaining classic non-vendor scripts (pure transform, preserves top-level globals).
        for rel in sorted(k for k in assets if k.startswith('js/') and k.endswith('.js')):
            if '/vendor/' in rel or rel in bundled_keys:
                continue
            assets[rel] = run_esbuild_stdin(assets[rel], 'js')

# ── 4. Rewrite exact public file references to hashed /assets/<release>/... ─
quoted = re.compile(r"""(?P<quote>['"`])/(?P<path>[a-zA-Z0-9_./%+@-]+)(?:\?[^'"`<>\s]*)?(?P=quote)""")


def rewrite(text):
    def replace(match):
        if match['path'] not in assets:
            return match[0]
        return match['quote'] + MARK + '/' + match['path'] + match['quote']
    text = quoted.sub(replace, text)
    return re.sub(
        r"url\(/([a-zA-Z0-9_./%+@-]+)(?:\?[^)\s]*)?\)",
        lambda m: 'url(' + MARK + '/' + m[1] + ')' if m[1] in assets else m[0],
        text,
    )


for rel, data in list(assets.items()):
    if rel.endswith(('.js', '.mjs', '.css', '.html')) and b'/' in data and '/vendor/' not in rel:
        assets[rel] = rewrite(data.decode('utf-8-sig')).encode('utf-8')

for page, contents in html.items():
    bundle = 'login' if page == 'index.html' else 'app'
    contents = re.sub(r'href="/css/style\.css\?[^"]+"', f'href="/css/{bundle}.css"', contents, count=1)
    if bundle == 'app':
        contents = contents.replace('</head>', '  <link rel="modulepreload" href="/js/app.js">\n</head>', 1)
    html[page] = rewrite(contents)

# ── 5. Compute deterministic release hash, write files & precompress ────────
digest = hashlib.sha256()
for rel, data in sorted(assets.items()):
    digest.update(rel.encode() + b'\0' + hashlib.sha256(data).digest())
release = digest.hexdigest()[:20]
root = OUT / 'assets' / release
written_compressible = []
if not root.exists():
    for rel, data in assets.items():
        dest = root / rel
        dest.parent.mkdir(parents=True, exist_ok=True)
        payload = (
            data.replace(MARK.encode(), ('/assets/' + release).encode())
            if rel.endswith(('.css', '.js', '.mjs', '.html'))
            else data
        )
        dest.write_bytes(payload)
        if dest.suffix.lower() in COMPRESS_EXT and len(payload) >= 256:
            written_compressible.append(dest)

    def precompress(path: Path):
        raw = path.read_bytes()
        gz = gzip.compress(raw, compresslevel=9)
        if len(gz) < len(raw):
            path.with_name(path.name + '.gz').write_bytes(gz)
        if ZSTD.is_file():
            zst_path = path.with_name(path.name + '.zst')
            proc = subprocess.run(
                [str(ZSTD), '-q', '-19', '-f', '--keep', str(path), '-o', str(zst_path)],
                stdout=subprocess.DEVNULL,
                stderr=subprocess.PIPE,
                check=False,
            )
            if proc.returncode == 0 and zst_path.exists() and zst_path.stat().st_size >= len(raw):
                zst_path.unlink()

    with ThreadPoolExecutor(max_workers=min(8, (os.cpu_count() or 2))) as pool:
        list(pool.map(precompress, written_compressible))

for name, contents in html.items():
    dest = OUT / 'pages' / name
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_text(contents.replace(MARK, '/assets/' + release), encoding='utf-8')


# Auto-mirror hashed release into Caddy's public assets webroot if present.
caddy_assets = Path('/opt/haven/production-repair-stage/isolated-mirror')
if caddy_assets.is_dir() and root.is_dir() and not (caddy_assets / release).exists():
    subprocess.run(['cp', '-al', str(root), str(caddy_assets / release)], check=False)
    subprocess.run(['find', str(caddy_assets / release), '-type', 'd', '-exec', 'chmod', '755', '{}', '+'], check=False)
    subprocess.run(['find', str(caddy_assets / release), '-type', 'f', '-exec', 'chmod', '644', '{}', '+'], check=False)

chunks = sorted(k for k in assets if k.startswith('js/chunks/'))
print(
    f'{release}  {len(assets)} public assets ({len(chunks)} lazy chunks); '
    f'index.html {len(html["index.html"].encode())}B; '
    f'login.css {len(assets["css/login.css"])}B; '
    f'app.css {len(assets["css/app.css"])}B; '
    f'app.js {len(assets["js/app.js"])}B; '
    f'login zh {len(assets["locales/login/zh.json"])}B; '
    f'precompressed {len(written_compressible)} files'
)
