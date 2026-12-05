"""Chromium desktop and iPhone WebKit smoke tests for a served site."""
import argparse
import json
import os
from contextlib import contextmanager
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.parse import urlsplit

from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1]


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


@contextmanager
def serve():
    handler = partial(QuietHandler, directory=str(ROOT))
    with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server:
        worker = Thread(target=server.serve_forever, daemon=True)
        worker.start()
        try:
            yield f"http://127.0.0.1:{server.server_port}/"
        finally:
            server.shutdown()
            worker.join()


def open_site(context, url):
    page = context.new_page()
    problems = []
    origin = urlsplit(url)

    def check_request(request):
        target = urlsplit(request.url)
        if target.scheme in ("http", "https") and (target.scheme, target.netloc) != (origin.scheme, origin.netloc):
            problems.append("Unexpected external request " + request.url)

    page.on("pageerror", lambda error: problems.append(str(error)))
    page.on("console", lambda message: problems.append(message.text) if message.type == "error" else None)
    page.on("request", check_request)
    response = page.goto(url, wait_until="load")
    if origin.scheme != "file":
        assert response and response.status == 200, response
    expect(page.locator(".model")).to_have_count(12)
    return page, problems


def desktop(playwright, url, screenshots):
    launch = {}
    if os.environ.get("CHROMIUM_PATH"):
        launch["executable_path"] = os.environ["CHROMIUM_PATH"]
    with playwright.chromium.launch(**launch) as browser:
        context = browser.new_context(viewport={"width": 1440, "height": 960}, accept_downloads=True)
        context.grant_permissions(["clipboard-read", "clipboard-write"])
        page, problems = open_site(context, url)
        expect(page.locator("#vramField")).to_be_hidden()
        if screenshots:
            page.screenshot(path=str(screenshots / "desktop.png"))

        page.locator("#query").fill("deepseek")
        expect(page.locator(".model")).to_have_count(1)
        expect(page.locator(".model h3")).to_have_text("DeepSeek-R1-0528-Qwen3-8B")
        assert page.get_by_role("link", name="权重许可").get_attribute("href").endswith("/LICENSE")
        page.locator(".model summary").click()
        expect(page.get_by_role("link", name="清单或文件")).to_be_visible()
        page.get_by_role("button", name="复制", exact=True).click()
        expect(page.get_by_role("button", name="已复制")).to_be_visible()
        assert page.evaluate("navigator.clipboard.readText()") == "ollama run deepseek-r1:8b"

        page.locator("#query").fill("")
        page.locator("#category").select_option("embed")
        expect(page.locator(".model")).to_have_count(2)
        assert all(command.startswith("ollama pull ") for command in page.locator(".command code").all_text_contents())
        with page.expect_download() as pending:
            page.get_by_role("button", name="导出 JSON").click()
        exported = json.loads(Path(pending.value.path()).read_text(encoding="utf-8"))
        assert len(exported) == 2
        assert all(model["category"] == "embed" and model["artifact"]["sha256"] for model in exported)

        page.locator("#category").select_option("all")
        page.locator("#commercial").select_option("conditional")
        expect(page.locator(".model h3")).to_have_text("Llama 3.2 3B")
        page.locator("#commercial").select_option("all")
        page.locator("#platform").select_option("linux-x64")
        expect(page.locator("#vramField")).to_be_visible()
        page.locator("#runtime").select_option("lmstudio")
        expect(page.locator(".model")).to_have_count(3)
        expect(page.locator(".command code").first).to_contain_text("lms import --copy")
        page.locator("#runtime").select_option("llama")
        expect(page.locator(".model")).to_have_count(3)
        expect(page.locator(".command code").first).to_contain_text("llama-cli")
        page.locator("#runtime").select_option("mlx")
        expect(page.locator("#error")).to_be_visible()
        expect(page.locator(".model")).to_have_count(0)
        page.locator("#platform").select_option("mac-arm")
        expect(page.locator("#error")).to_be_hidden()
        expect(page.locator(".model")).to_have_count(2)
        expect(page.locator(".command code").first).to_contain_text("hf download Qwen/Qwen3-0.6B-MLX-4bit")

        page.locator("#disk").fill("0")
        page.locator("#onlyFit").check()
        expect(page.locator("#empty")).to_be_visible()
        expect(page.get_by_role("button", name="导出 JSON")).to_be_disabled()
        page.locator("#disk").fill("50")
        page.locator("#ram").fill("")
        expect(page.locator("#error")).to_contain_text("有效的内存")
        page.locator("#ram").fill("16")
        expect(page.locator(".model")).to_have_count(2)
        assert not problems, problems
        print(f"PASS Chromium {browser.version} desktop 1440×960 · all runtimes, clipboard, JSON, filters, console and request origins")


def phone(playwright, url, screenshots):
    device = playwright.devices["iPhone 13"]
    with playwright.webkit.launch() as browser:
        page, problems = open_site(browser.new_context(**device), url)
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        assert page.evaluate("navigator.userAgent.includes('iPhone')")
        assert page.viewport_size == {"width": 390, "height": 664}
        if screenshots:
            page.screenshot(path=str(screenshots / "phone.png"), full_page=True)
        page.locator("#platform").select_option("win-x64")
        page.locator("#runtime").select_option("mlx")
        expect(page.locator("#error")).to_contain_text("Windows")
        page.locator("#runtime").select_option("lmstudio")
        page.locator("#query").fill("coder")
        expect(page.locator(".model")).to_have_count(1)
        expect(page.locator(".model h3")).to_have_text("Qwen2.5 Coder 7B")
        expect(page.get_by_role("link", name="下载 GGUF")).to_be_visible()
        page.locator("#disk").fill("0")
        page.locator("#onlyFit").check()
        expect(page.locator("#empty")).to_be_visible()
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        assert not problems, problems
        print(f"PASS WebKit {browser.version} iPhone 13 emulation · layout, platform, search, disk filter, console and request origins")


def smoke(url, screenshots, local_file=False):
    with sync_playwright() as playwright:
        desktop(playwright, url, screenshots)
        phone(playwright, url, screenshots)
        if local_file:
            with playwright.chromium.launch() as browser:
                _, problems = open_site(browser.new_context(), (ROOT / "index.html").as_uri())
                assert not problems, problems
            print("PASS direct file:// offline catalog load")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--url", help="an anonymous deployment URL to test")
    parser.add_argument("--screenshots", type=Path)
    args = parser.parse_args()
    if args.screenshots:
        args.screenshots.mkdir(parents=True, exist_ok=True)
    if args.url:
        smoke(args.url, args.screenshots)
    else:
        with serve() as url:
            smoke(url, args.screenshots, local_file=True)


if __name__ == "__main__":
    main()
