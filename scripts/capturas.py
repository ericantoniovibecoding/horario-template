"""Capturas reales de Chromium de la plantilla, servida en localhost.
Requisitos: pip install playwright; python -m playwright install chromium.
Ejecutar desde la raíz: python scripts/capturas.py
"""
from pathlib import Path
from zipfile import ZipFile
from tempfile import TemporaryDirectory
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from functools import partial
from datetime import datetime, timezone
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
output = root / "docs" / "capturas"
output.mkdir(parents=True, exist_ok=True)
server = ThreadingHTTPServer(("127.0.0.1", 0), partial(SimpleHTTPRequestHandler, directory=str(root)))
Thread(target=server.serve_forever, daemon=True).start()
url = f"http://127.0.0.1:{server.server_port}"


def check_personal_zip(browser):
    with ZipFile(root / "descargas/horario-personal.zip") as archive:
        assert archive.testzip() is None
        assert {"index.html", "calendar.html", "horario-android.html"} <= set(archive.namelist())
        with TemporaryDirectory() as folder:
            archive.extractall(folder)
            context = browser.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True, locale="es-ES", service_workers="block")
            try:
                page = context.new_page()
                errors = []
                page.on("pageerror", lambda error: errors.append(str(error)))
                page.goto((Path(folder) / "horario-android.html").as_uri())
                page.wait_for_function("document.querySelector('#clock').textContent !== '--:--:--'")
                page.locator("#week-view").click()
                page.locator(".week-table").wait_for()
                page.locator(".calendar-link").click()
                page.locator(".calendar-day").first.wait_for()
                page.locator("#cal-next").click()
                page.locator(".offline-return").click()
                assert page.locator("#offline-schedule").is_visible()
                assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
                assert not errors, errors
            finally:
                context.close()


def check_documentation(browser, url):
    responsive_output = root / "artifacts" / "home"
    responsive_output.mkdir(parents=True, exist_ok=True)
    for width, height in [(1440, 900), (768, 1024), (390, 844), (320, 568)]:
        context = browser.new_context(viewport={"width": width, "height": height}, locale="es-ES", service_workers="block")
        try:
            page = context.new_page()
            page.goto(url + "/", wait_until="networkidle")
            assert page.locator("h1").inner_text() == "Cómo modificar la plantilla"
            assert page.locator(".terminal-command").inner_text() == "usuario@horario:~$ abrir guia"
            assert page.locator(".terminal-window-controls").count() == 0
            assert page.locator(".terminal-bar").count() == 0
            page.wait_for_function("!document.body.classList.contains('terminal-playing')")
            assert page.locator("h1").inner_text() == "Cómo modificar la plantilla"
            assert page.locator(".terminal-subtitle").inner_text() == "Personaliza tu horario con ChatGPT."
            assert page.locator("main section").count() == 2
            assert page.locator(".step-marker").count() == 0
            assert page.locator("main h2").all_text_contents() == ["Descarga el ZIP", "Personaliza tu horario con ChatGPT"]
            assert page.locator(".step-number").count() == 0
            assert page.locator(".download-cta").evaluate("el => { const s = getComputedStyle(el); return s.backgroundColor === 'rgba(0, 0, 0, 0)' && s.borderTopWidth === '0px'; }")
            assert page.locator("main").evaluate("el => { const r=el.getBoundingClientRect(), s=getComputedStyle(el); return r.left===0 && Math.abs(r.width-innerWidth)<1 && r.height>=innerHeight && s.borderTopWidth==='0px' && s.borderRadius==='0px'; }")
            assert page.locator("body").evaluate("el => getComputedStyle(el).fontFamily.includes('monospace')")
            assert page.locator("h1").evaluate("el => getComputedStyle(el).color === 'rgb(226, 226, 226)'")
            assert page.locator(".prompt").first.evaluate("el => { const s = getComputedStyle(el); return s.borderTopWidth === '0px' && s.backgroundColor === 'rgba(0, 0, 0, 0)'; }")
            assert page.locator("a[download]").get_attribute("href") == "descargas/horario-personal.zip?v=90"
            assert page.locator("main img").count() == 0
            example = page.locator(".example-link a")
            assert example.is_visible()
            assert page.request.get(url + "/" + example.get_attribute("href")).ok
            assert page.locator(".terminal-end .cursor").is_visible()
            assert page.locator("#publicar").is_visible()
            assert page.locator("main ol").count() == 0
            assert page.locator(".download-cta").evaluate("el => { const r = el.getBoundingClientRect(), p = el.parentElement.getBoundingClientRect(); return Math.abs((r.left+r.right)/2-(p.left+p.right)/2)<2; }")
            assert page.locator(".prompt-text").count() == 2
            assert all(not line.startswith("- ") for prompt in page.locator(".prompt-text").all_text_contents() for line in prompt.splitlines())
            illustration = (root / "docs/capturas/ui-chat-fotos.svg").read_text(encoding="utf-8")
            assert "Adapta las clases y el calendario" not in illustration
            assert "No inventes datos" not in illustration
            assert page.locator(".prompt-text").first.evaluate("el => getComputedStyle(el).whiteSpace === 'pre-wrap'")
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
            page.evaluate("Object.defineProperty(navigator, 'clipboard', {configurable:true, value:{writeText: async value => {window.__copiedPrompt = value;}}})")
            assert page.locator(".prompt").count() == 2
            for button_id, text_id in [("#copy-prompt", "#prompt-text"), ("#copy-prompt-no-calendar", "#prompt-text-no-calendar")]:
                page.locator(button_id).click()
                assert page.evaluate("window.__copiedPrompt") == page.locator(text_id).text_content()
            page.screenshot(path=str(responsive_output / f"home-{width}.png"), full_page=True, animations="disabled")
            page.emulate_media(reduced_motion="reduce")
            page.reload(wait_until="networkidle")
            assert page.locator(".type-character").count() == 0
            assert page.locator("h1").inner_text() == "Cómo modificar la plantilla"
            page.emulate_media(color_scheme="dark")
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
            print(f"Guía {width}px: descarga, ilustración, copia y ancho OK", flush=True)
        finally:
            context.close()


try:
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        check_personal_zip(browser)
        check_documentation(browser, url)
        context = browser.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=1, locale="es-ES", timezone_id="UTC", reduced_motion="reduce", service_workers="block")
        page = context.new_page()
        page.clock.install(time=datetime(2026, 12, 8, 8, 30, tzinfo=timezone.utc))
        def capture(name):
            page.screenshot(path=str(output / (name + ".png")), animations="disabled")
        def load(path):
            page.goto(url + path, wait_until="networkidle")
        load("/")
        page.locator("h1").wait_for(state="visible")
        capture("01-inicio")
        load("/demo.html")
        # El horario de demostración utiliza el CMD original sin afectar al calendario.
        assert page.locator("body").evaluate("el => getComputedStyle(el).backgroundColor") == "rgb(8, 8, 8)"
        assert "Lucida Console" in page.locator("body").evaluate("el => getComputedStyle(el).fontFamily")
        assert page.locator(".card.now").evaluate("el => getComputedStyle(el).borderRadius") == "0px"
        assert page.locator(".welcome").evaluate("el => getComputedStyle(el).backgroundColor") == "rgb(16, 16, 16)"
        assert page.locator(".switch").evaluate("el => getComputedStyle(el).borderRadius") == "0px"
        for width, height in [(1440, 900), (768, 1024), (390, 844), (320, 568)]:
            page.set_viewport_size({"width": width, "height": height})
            assert page.evaluate("document.documentElement.scrollWidth <= window.innerWidth"), f"Horario: desbordamiento a {width}px"
            assert page.locator("#simulation-button").is_visible()
            assert page.locator("#timezone-select").is_visible()
            assert page.locator("#week-view").is_visible()
        page.set_viewport_size({"width": 1440, "height": 900})
        page.locator("#simulation-button").click()
        page.locator("#simulation-subject").select_option("INF")
        page.locator("#simulation-speed").select_option("60")
        capture("09-simulacion")
        page.locator("#simulation-start").click()
        assert page.locator("#now-name").inner_text() == "Informática"
        # La barra principal y la de reposo comparten color, grosor y fondo.
        assert page.evaluate("""() => {
            const normal=getComputedStyle(document.querySelector('#progress'));
            const rest=getComputedStyle(document.querySelector('#rest-track'));
            const fill=getComputedStyle(document.querySelector('#bar'));
            const restFill=getComputedStyle(document.querySelector('#rest-bar'));
            return normal.height==='5px' && normal.height===rest.height &&
                normal.backgroundColor===rest.backgroundColor &&
                fill.backgroundColor===restFill.backgroundColor &&
                fill.backgroundImage==='none' && fill.boxShadow==='none' &&
                fill.borderRadius==='0px';
        }""")
        capture("02-dia")
        page.locator("#week-view").click()
        page.locator(".week-table").wait_for()
        capture("03-semana")
        page.locator("#rest-button").click()
        capture("07-aviso-reposo")
        page.locator("#rest-confirm").click()
        page.locator("#rest-screen").wait_for(state="visible")
        capture("08-reposo")
        page.locator("#rest-exit").click()
        page.locator("#simulation-button").click()
        with page.expect_navigation(wait_until="networkidle"):
            page.locator("#timezone-select").select_option("Asia/Tokyo")
        assert page.locator("#timezone-select").input_value() == "Asia/Tokyo"
        capture("06-zona")
        load("/calendar.html")
        # El tema CMD del calendario es independiente de la documentación y del horario.
        page.locator(".calendar-day").first.wait_for()
        assert page.locator("body").evaluate("el => getComputedStyle(el).backgroundColor") == "rgb(8, 8, 8)"
        assert "Lucida Console" in page.locator("body").evaluate("el => getComputedStyle(el).fontFamily")
        assert page.locator(".calendar-panel").first.evaluate("el => getComputedStyle(el).borderRadius") == "0px"
        assert page.locator(".calendar-day").first.evaluate("el => getComputedStyle(el).borderRadius") == "0px"
        for width, height in [(1440, 900), (768, 1024), (390, 844), (320, 568)]:
            page.set_viewport_size({"width": width, "height": height})
            assert page.evaluate("document.documentElement.scrollWidth <= window.innerWidth"), f"Calendario: desbordamiento a {width}px"
            assert page.locator("#cal-today").is_visible()
            assert page.locator("#timezone-select").is_visible()
        page.set_viewport_size({"width": 1440, "height": 900})
        page.locator("#cal-days button").filter(has_text="24").first.click()
        assert "Vacaciones" in page.locator("#cal-selected-info").inner_text()
        capture("04-vacaciones")
        for _ in range(3):
            page.locator("#cal-next").click()
        page.locator("#cal-days button").filter(has_text="15").first.click()
        assert "Entrega de calificaciones" in page.locator("#cal-selected-events").inner_text()
        capture("05-eventos")
        browser.close()
finally:
    server.shutdown()
