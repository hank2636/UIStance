"""改過 showcase 的 js 後執行：把檔案內容的雜湊寫進 index.html 的網址，瀏覽器才不會沿用舊檔。"""
import hashlib, pathlib, re

root = pathlib.Path(__file__).resolve().parent.parent / 'showcase'
page = root / 'index.html'
stamp = lambda m: f'<script src="{m[1]}?v={hashlib.sha256((root / m[1]).read_bytes()).hexdigest()[:10]}"></script>'
page.write_text(re.sub(r'<script src="((?:catalog|behaviors|app)\.js)(?:\?v=\w+)?"></script>', stamp, page.read_text()))
