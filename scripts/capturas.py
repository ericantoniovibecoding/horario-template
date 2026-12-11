"""Capturas reales de Chromium de la plantilla, servida en localhost.
Requisitos: pip install playwright; python -m playwright install chromium.
Ejecutar desde la raíz: python scripts/capturas.py
"""
from pathlib import Path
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


def check_documentation(browser, url):
    responsive_output = root / "artifacts" / "home"
    responsive_output.mkdir(parents=True, exist_ok=True)
    for width, height in [(1440, 900), (1024, 768), (768, 1024), (390, 844), (320, 568)]:
        context = browser.new_context(viewport={"width": width, "height": height}, locale="es-ES", reduced_motion="reduce", service_workers="block")
        try:
            page = context.new_page()
            page.goto(url + "/", wait_until="networkidle")
            assert page.locator("#start-title").is_visible()
            assert page.locator(".home-steps a").count() == 6
            assert page.locator(".landing-previews a").count() == 2
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
            page.screenshot(path=str(responsive_output / f"home-{width}.png"), full_page=True, animations="disabled")
            page.locator("#nav-toggle").click()
            assert page.locator("#resource-menu").is_visible()
            page.locator(".menu-license").click()
            assert page.locator("#license-dialog").is_visible()
            page.locator("#license-close").click()
            assert not page.locator("#license-dialog").is_visible()
            page.locator(".start-tutorial").click()
            page.locator(".guided-reader").wait_for()
            assert page.locator(".blog-index a").count() == 6
            assert page.locator(".blog-chapter").count() == 1
            assert page.locator(".guided-progress").get_attribute("max") == "6"
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
            page.screenshot(path=str(responsive_output / f"tutorial-{width}.png"), full_page=True, animations="disabled")
            prompt = page.locator(".prompt-block").first
            expected = prompt.locator("pre code").text_content()
            page.evaluate("Object.defineProperty(navigator, 'clipboard', {configurable:true, value:{writeText: async value => {window.__copiedPrompt = value;}}})")
            prompt.locator(".copy-button").click()
            assert page.evaluate("window.__copiedPrompt") == expected
            page.locator(".guided-check input").check()
            assert page.locator(".guided-progress").evaluate("el => el.value") == 1
            page.locator(".step-next").click()
            page.locator(".blog-index a[aria-current=step][href='#chatgpt-archivos~2']").wait_for()
            assert page.locator(".guided-progress").evaluate("el => el.value") == 1
            page.reload(wait_until="networkidle")
            assert page.locator(".guided-progress").evaluate("el => el.value") == 1
            page.locator("#theme-toggle").click()
            assert page.locator("html").get_attribute("data-docs-theme") == "dark"
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
            page.locator(".guided-reset").click()
            assert page.locator(".guided-progress").evaluate("el => el.value") == 0
            page.locator("#back-method").click()
            assert page.locator("#resume-tutorial").is_visible()
            assert page.locator("#resume-tutorial").get_attribute("href") == "#chatgpt-archivos~2"
            print(f"Documentación {width}px: navegación, progreso, copia, tema y ancho OK", flush=True)
        finally:
            context.close()


try:
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        check_documentation(browser, url)
        context = browser.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=1, locale="es-ES", timezone_id="UTC", reduced_motion="reduce", service_workers="block")
        page = context.new_page()
        page.clock.install(time=datetime(2026, 12, 8, 8, 30, tzinfo=timezone.utc))
        def capture(name):
            page.screenshot(path=str(output / (name + ".png")), animations="disabled")
        def load(path):
            page.goto(url + path, wait_until="networkidle")
        load("/")
        page.locator("#home").wait_for(state="visible")
        capture("01-inicio")
        load("/#chatgpt-archivos")
        page.locator(".guided-reader").wait_for()
        capture("10-ruta-tutorial")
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
