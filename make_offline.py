"""Builds everything that gets shared, in share/. Run it again after changing a page: python make_offline.py

share/Radar basics/                     with the videos, for your own computers
share/Radar basics (no videos).zip      small, for other people (the videos belong to their makers)
share/website/                          what goes on the website (clips play from YouTube)
"""
import os
import re
import shutil
import zipfile
from pathlib import Path

ROOT = Path(__file__).parent
OUT = ROOT / 'share' / 'Radar basics'
ZIP = ROOT / 'share' / 'Radar basics (no videos).zip'
WEB = ROOT / 'share' / 'website'

files = [f for f in [*ROOT.glob('*.html'), *ROOT.glob('*.js'), *(ROOT / 'lib').iterdir()] if f.name != 'check-he.js']
names = {f: f.relative_to(ROOT).as_posix().replace('index.html', 'Start here.html') for f in files}
videos = re.findall(r'"file": "(videos/[^"]+)"', (ROOT / 'tree-data.js').read_text('utf-8'))

# stop if a page needs something that would not be in the folder
for page in ROOT.glob('*.html'):
    for ref in re.findall(r'<(?:script|link)[^>]+(?:src|href)="([^"]+)"', page.read_text('utf-8')):
        assert ROOT / ref in names, f'{page.name} needs {ref}, which would not work without internet'
missing = [v for v in videos if not (ROOT / v).exists()]
assert videos and not missing, f'videos not found: {missing}'

OUT.mkdir(parents=True, exist_ok=True)
with zipfile.ZipFile(ZIP, 'w', zipfile.ZIP_DEFLATED) as z:
    for f, name in names.items():
        (OUT / name).parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(f, OUT / name)
        (WEB / f.relative_to(ROOT)).parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(f, WEB / f.relative_to(ROOT))
        z.write(f, f'Radar basics/{name}')

for v in videos:
    target = OUT / v
    target.parent.mkdir(parents=True, exist_ok=True)
    if not target.exists():
        os.link(ROOT / v, target)   # the same file under a second name: takes no extra disk space

print(f'{OUT}: {len(files)} files and {len(videos)} videos')
print(f'{ZIP}: {ZIP.stat().st_size / 1e6:.1f} MB')
