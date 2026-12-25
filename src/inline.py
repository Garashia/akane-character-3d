"""Bundle the static viewer and original binary into a standalone file with no network usage.
Run with regular Python 3.9 or newer. This step takes no Blender dependency.
"""
from base64 import b64encode
from pathlib import Path
import sys

root = Path(__file__).resolve().parents[1]
docs = root / "docs"
target = Path(sys.argv[1]) if len(sys.argv)>1 else root / "Akane.html"

def data(name):
    return b64encode((docs / name).read_bytes()).decode("ascii")

def read(name):
    return (docs / name).read_text(encoding="utf-8")

html = read("index.html")
html = html.replace('href="mark.svg"', 'href="data:image/svg+xml;base64,' + data("mark.svg") + '"')
html = html.replace('src="mark.svg"', 'src="data:image/svg+xml;base64,' + data("mark.svg") + '"')
html = html.replace('<link rel="stylesheet" href="studio.css">', '<style>\n' + read("studio.css") + '\n</style>')
html = html.replace('<script defer src="model.js?v=2"></script>', '')
html = html.replace('<script defer src="studio.js?v=2"></script>', '')
scripts = '<script>window.inlineAkane="' + data("akane.glb") + '";</script>\n'
for name in ('model.js', 'studio.js'):
    scripts += '<script>\n' + read(name) + '\n</script>\n'
target.write_text(html.replace('</body>',scripts+'</body>'), encoding="utf-8")
print(target, target.stat().st_size)
