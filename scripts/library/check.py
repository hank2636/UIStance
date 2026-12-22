"""逐一打開型錄裡的預覽，記錄 JS 錯誤和空白畫面；版型另外存縮圖。
用法：python check.py <chromium 路徑> <輸出資料夾> <kind> [分片 總片數] [--only ids.json]"""
import asyncio, json, sys, pathlib
from playwright.async_api import async_playwright

chrome, out, kind = sys.argv[1:4]
part, parts = (int(sys.argv[4]), int(sys.argv[5])) if len(sys.argv) > 5 and sys.argv[4].isdigit() else (0, 1)
out = pathlib.Path(out); out.mkdir(parents=True, exist_ok=True)
BASE = 'http://127.0.0.1:8787/showcase/'
SIZE = {'templates': (1280, 860), 'components': (440, 300), 'motions': (480, 270)}[kind]

def serve(doc):
    return lambda route: route.fulfill(body=doc, content_type='text/html; charset=utf-8')

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(executable_path=chrome)
        home = await browser.new_page(); await home.goto(BASE)
        await home.wait_for_function('!!window.UISTANCE.previewIds')
        ids = (await home.evaluate('k => window.UISTANCE.previewIds(k)', kind))[part::parts]
        if '--only' in sys.argv:
            only = set(json.load(open(sys.argv[sys.argv.index('--only') + 1])))
            ids = [i for i in ids if i in only]
        report = []
        async def worker(queue):
            ctx = await browser.new_context(viewport={'width': SIZE[0], 'height': SIZE[1]})
            while queue:
                i = queue.pop(0); errors = []
                try: doc = await home.evaluate('i => window.UISTANCE.previewDoc(i)', i)
                except Exception as e: report.append([i, ['doc ' + str(e)[:200]]]); continue
                page = await ctx.new_page()
                page.on('pageerror', lambda e: errors.append(str(e)[:160]))
                page.on('requestfailed', lambda r: errors.append('load ' + r.url[:110]))
                page.on('response', lambda r: errors.append(f'{r.status} {r.url[:110]}') if r.status >= 400 else None)
                await page.route(BASE + '__p', serve(doc))
                try:
                    await page.goto(BASE + '__p', wait_until='load', timeout=15000)
                    await page.wait_for_timeout(900 if kind == 'templates' else 700)
                    await page.screenshot(path=str(out / f'{i}.jpg'), type='jpeg', quality=70)
                    box = await page.evaluate("""() => { const f = document.getElementById('fit') || document.body; let n = 0;
                      for (const e of f.querySelectorAll('*')) { const r = e.getBoundingClientRect(); if (r.width > 3 && r.height > 3 && r.right > 0 && r.bottom > 0 && r.left < innerWidth && r.top < innerHeight) n++; } return n; }""")
                    if not box: errors.append('blank')
                except Exception as e: errors.append('goto ' + str(e)[:100])
                await page.close()
                if errors: report.append([i, sorted(set(errors))])
        await asyncio.gather(*(worker(ids) for _ in range(4)))
        (out / f'report-{part}.json').write_text(json.dumps(report, ensure_ascii=False, indent=1))
        print(kind, part, 'problems', len(report))
        await browser.close()

asyncio.run(main())
