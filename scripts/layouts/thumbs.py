"""python thumbs.py <chromium 路徑> <輸出資料夾>：畫加粗線的縮圖 PNG，再用 ffmpeg 轉成 640px 的 webp"""
import json, pathlib, sys
from playwright.sync_api import sync_playwright

lib = pathlib.Path(__file__).resolve().parents[2] / 'showcase/library/layouts'
out = pathlib.Path(sys.argv[2]); out.mkdir(parents=True, exist_ok=True)
kit = (lib / 'wireframe.css').read_text()
with sync_playwright() as p:
    page = p.chromium.launch(executable_path=sys.argv[1]).new_page(viewport={'width': 1440, 'height': 1440})
    for f in sorted((lib / 'items').glob('*.json')):
        d = json.loads(f.read_text())
        css = (kit + d['css']).replace('1.5px', '3.5px').replace('.75px', '1.75px').replace('stroke-width:1.5', 'stroke-width:3.5')
        page.set_content(f"<!doctype html><style>{css}.text i,.table i{{height:9px}}.tag{{visibility:hidden}}.img>.tag{{display:none}}</style>{d['html']}")
        page.screenshot(path=str(out / f'{f.stem}.png'))
