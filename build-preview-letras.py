"""Render the desktop lyrics view with a local test track."""
from base64 import b64encode
from pathlib import Path
import json
import runpy

root = Path(__file__).resolve().parent
fixture = root / 'preview'
build = runpy.run_path(str(root / 'build.py'))
data = {
    'lyrics': (fixture / 'exemplo.lrc').read_text(encoding='utf-8'),
    'covers': {
        name: 'data:image/png;base64,' + b64encode((fixture / f'capa-{name}.png').read_bytes()).decode('ascii')
        for name in ('brasa', 'azul')
    },
}
script = (build['prefix'] + build['shared'] + '\nconst ORBIT_LYRIC_FIXTURE = '
          + json.dumps(data, ensure_ascii=False) + ';\n'
          + (fixture / 'lyrics-fixture.js').read_text(encoding='utf-8'))
safe_script = script.replace('</script', '<\\/script')
(root / 'ORBIT-Letras-Preview.html').write_text(
    '<!doctype html><html lang="pt-BR"><meta charset="utf-8">'
    '<meta name="viewport" content="width=device-width,initial-scale=1">'
    '<title>ORBIT PC · Prévia de letras</title><style>body{margin:0;background:#121212}</style>'
    '<body><main id="preview"></main><script>' + safe_script + '</script></body></html>',
    encoding='utf-8',
)
