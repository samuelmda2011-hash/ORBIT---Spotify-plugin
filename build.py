from pathlib import Path
from base64 import b64encode
import json

root = Path(__file__).resolve().parent
def source(name):
    return (root / 'src' / name).read_text(encoding='utf-8')

style = source('orbit.css') + '\n' + source('lyrics.css') + '\n' + source('settings.css') + '\n' + source('skin.css') + '\n' + source('appearance.css') + '\n' + source('island-eq.css') + '\n' + source('smooth.css')
theme_art = []
for name in ('dunes', 'golden-hour', 'cloudline', 'pixel-grid', 'materials'):
    encoded = b64encode((root / 'theme-art' / f'{name}.webp').read_bytes()).decode('ascii')
    theme_art.append(f'--theme-{name}:url("data:image/webp;base64,{encoded}");')
desktop_style = style + '\n.orbit-app[data-look-desktop=true]{' + ''.join(theme_art) + '}\n' + source('desktop-themes.css')
markup = source('layout.html').replace('<!-- ORBIT_SETTINGS -->', source('settings.html').replace('<!-- ORBIT_APPEARANCE -->', source('appearance.html')).replace('<!-- ORBIT_EQ -->', source('eq.html')))
locale_prefix = 'const ORBIT_INSTALL_LOCALE = "__ORBIT_INSTALL_LOCALE__";\n'
locale_prefix += 'const ORBIT_TRANSLATIONS = ' + json.dumps(json.loads(source('locales.json')), separators=(',', ':')) + ';\n'
locale_prefix += source('locale.js') + '\n'
def bundle_prefix(css):
    return (locale_prefix + 'const ORBIT_CSS = ' + json.dumps(css) + ';\n'
            'const ORBIT_MARKUP = ' + json.dumps(markup) + ';\n')

prefix = bundle_prefix(desktop_style)
shared = '\n'.join(source(name) for name in ['core.js', 'sound.js', 'assets.js', 'connection.js', 'snippet.js', 'music.js', 'library.js', 'setup.js', 'taste.js', 'activity.js', 'neuro-graph.js', 'neuro.js', 'visual-signal.js', 'visual-modes.js', 'windows-audio.js', 'windows-eq.js', 'windows-overlay.js', 'island-window.js', 'pip.js', 'visual.js', 'lyrics.js', 'appearance.js', 'settings.js', 'eq.js', 'eq-panel.js', 'island.js', 'comfort.js', 'intro.js', 'dashboard.js', 'app.js'])
(root / 'orbit.js').write_text('/* ORBIT v0.26.0 | MIT | Spicetify extension */\n(() => {\n' + prefix + shared + '\n' + 'const ORBIT_INSTALL_KEY = "__ORBIT_INSTALL_KEY__";\nconst ORBIT_AUDIO_KEY = "__ORBIT_AUDIO_KEY__";\n' + source('spotify.js') + '\n})();\n', encoding='utf-8')
preview_template = '''<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>ORBIT — Música</title><style>body{margin:0;background:#121212;color:#f5f5f5;font:16px system-ui}#reopen{position:absolute;top:45%;left:calc(50% - 100px);width:200px;padding:18px;background:#d9f99b;border:0;border-radius:8px;cursor:pointer}</style><button id="reopen" hidden>Abrir ORBIT novamente</button><script>'''
preview_scripts = shared + '\n' + source('demo.js')
desktop_body = preview_template + (prefix + preview_scripts).replace('</script', '<\\/script')
mobile_template = preview_template.replace('<title>ORBIT — Música</title>', '<title>ORBIT Mobile Web — 0.25.0</title>', 1)
mobile_body = mobile_template + ('const ORBIT_MOBILE = true;\n' + bundle_prefix(style) + preview_scripts).replace('</script', '<\\/script')
(root / 'ORBIT-Preview.html').write_text(desktop_body + '</script></html>', encoding='utf-8')
(root / 'ORBIT-Mobile-Web.html').write_text(mobile_body + '</script></html>', encoding='utf-8')
if (root / 'src' / 'mobile-nav.html').is_file():
    mobile_markup = markup.replace('</footer>','</footer>' + source('mobile-nav.html'),1)
    mobile_scripts = (
        locale_prefix + 'const ORBIT_CSS = ' + json.dumps(style + source('mobile.css')) + ';\n'
        'const ORBIT_MARKUP = ' + json.dumps(mobile_markup) + ';\n'
        'const ORBIT_MOBILE = true;\n' + shared + '\n' + source('demo.js')
    )
    mobile_template = '''<!doctype html><html lang="pt-BR"><meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
    <meta name="theme-color" content="#0d1010"><title>ORBIT Mobile 0.15.1</title>
    <style>body{margin:0;background:#0d1010;color:white;font:16px system-ui}</style>
    <button id="reopen" hidden>Abrir ORBIT novamente</button>
    <script>'''
    (root / 'ORBIT-Mobile-0.15.1.html').write_text(
        mobile_template + mobile_scripts.replace('</script', '<\\/script') + '</script></html>', encoding='utf-8'
    )
audio = root / 'audio'
audio_scripts = locale_prefix + '\n'.join(source(name) for name in ['visual-signal.js', 'visual-modes.js', 'windows-audio.js', 'windows-overlay.js', 'pip.js'])
audio_scripts += '\n' + (audio / 'browser.js').read_text(encoding='utf-8')
audio_template = (audio / 'browser.html').read_text(encoding='utf-8')
(audio / 'ORBIT-Audio.html').write_text(audio_template.replace('__ORBIT_AUDIO_SCRIPT__', audio_scripts), encoding='utf-8')
print('Built orbit.js, ORBIT-Preview.html and ORBIT-Audio.html')
