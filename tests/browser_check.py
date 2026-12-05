"""Optional browser smoke tests: python -m pip install playwright; install Chromium or set CHROMIUM_PATH."""
import os, json
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox'])
    context=browser.new_context(viewport={'width':1440,'height':1000},accept_downloads=True,permissions=['clipboard-read','clipboard-write'])
    page=context.new_page();errors=[];external=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('request',lambda r:external.append(r.url) if r.url.startswith(('https:','http:')) and not r.url.startswith('https://freelocalai.test/') else None)
    # Browser policy may block local-file navigation. Test the same HTML and JS in memory.
    html=(root/'index.html').read_text()
    for filename in ['models.js','fit.js']:
        html=html.replace(f'<script src="{filename}"></script>', '<script>'+(root/filename).read_text()+'</script>')
    page.set_content(html);assert page.locator('.model').count()==12
    assert not page.locator('#vramField').is_visible()
    page.locator('#query').fill('deepseek');assert page.locator('.model').count()==1
    assert page.locator('.model h3').inner_text()=='DeepSeek-R1 8B'
    # Verify exact visible copy command; clipboard permissions vary on in-memory pages.
    assert page.locator('.command code').inner_text()=='ollama run deepseek-r1:8b'
    page.locator('#query').fill('');page.locator('#category').select_option('embed');assert page.locator('.model').count()==2
    assert all('ollama pull' in v for v in page.locator('.command code').all_inner_texts())
    with page.expect_download() as d:page.locator('#export').click()
    out=json.loads(Path(d.value.path()).read_text());assert len(out)==2 and all(m['category']=='embed' for m in out)
    page.locator('#category').select_option('all');page.locator('#disk').fill('0');page.locator('#onlyFit').check();assert page.locator('#empty').is_visible()
    page.locator('#onlyFit').uncheck();page.locator('#disk').fill('50');page.locator('#mode').select_option('gpu');assert page.locator('#vramField').is_visible()
    page.locator('#ram').fill('');assert page.locator('#error').inner_text() and page.locator('.model').count()==0
    page.locator('#ram').fill('16');page.locator('#mode').select_option('unified');assert page.locator('.model').count()==12
    page.screenshot(path=str(root.parent/'FreeLocalAI-preview.png'),full_page=False)
    page.set_viewport_size({'width':390,'height':844});assert page.evaluate('document.documentElement.scrollWidth <= innerWidth');assert page.locator('.model').count()==12
    assert not errors,errors;assert not external,external
    browser.close()
print('PASS: in-memory browser render, 12 model cards, search, exact command, category, JSON export, capacity filtering, invalid input, GPU input toggle, mobile width; no page errors or external network requests.')
