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


def check_preview_glow(browser, url):
    """Comprueba el halo estático en Chromium real."""
    for width, height, touch in [(1920, 1080, False), (1440, 900, False), (1024, 768, True), (768, 1024, True), (390, 844, True), (320, 568, True)]:
        context = browser.new_context(
            viewport={"width": width, "height": height}, device_scale_factor=1,
            locale="es-ES", reduced_motion="no-preference",
            has_touch=touch, is_mobile=touch, service_workers="block"
        )
        try:
            page = context.new_page()
            page.goto(url + "/", wait_until="domcontentloaded")
            title = page.locator("#start-title")
            assert title.get_attribute("aria-label") == "Todo en orden."
            assert title.locator(".cmd-word").evaluate_all("els => els.map(el => Array.from(el.querySelectorAll('.cmd-letter')).map(c=>c.textContent).join('')).join(' ')") == "Todo en orden."
            assert "Space Grotesk" in title.evaluate("el => getComputedStyle(el).fontFamily")
            assert page.locator(".landing-lead").inner_text() == "Tu horario. Tu calendario. A tu manera."
            assert title.evaluate("el => el.classList.contains(\'is-typing\') || getComputedStyle(el).animationName === \'none\'")
            page.wait_for_function("!document.querySelector(\'#start-title\').classList.contains(\'is-typing\')")
            assert title.evaluate("el => Array.from(el.querySelectorAll(\'.cmd-letter\')).every(c => getComputedStyle(c).opacity === \'1\')")
            assert page.evaluate("getComputedStyle(document.body).backgroundColor") == "rgb(24, 24, 24)"
            assert page.locator(".topbar .identity-brand").is_hidden()
            assert page.locator(".home-github-signature").is_visible()
            assert page.locator(".home-github-signature").evaluate("el => el.getBoundingClientRect().right <= document.querySelector('.topbar-actions').getBoundingClientRect().left")
            assert page.locator(".home-github-signature").get_attribute("href") == "https://github.com/ericantoniovibecoding"
            repo_link = page.locator(".topbar .repo-code-link")
            assert repo_link.is_visible()
            assert repo_link.locator("svg").count() == 2
            assert repo_link.get_attribute("href") == "https://github.com/ericantoniovibecoding/horario-template"
            page.locator("#nav-toggle").click()
            menu = page.locator("#resource-menu")
            assert menu.is_visible()
            assert menu.locator(".nav-link").count() == 6
            assert menu.locator("a[href='./demo.html'], a[href='./calendar.html'], a[href*='github.com']").count() == 0
            license_link = menu.locator(".menu-license")
            assert license_link.is_visible()
            assert license_link.evaluate("el => getComputedStyle(el).backgroundColor === 'rgba(0, 0, 0, 0)'")
            license_link.click()
            assert page.locator("#license-dialog").is_visible()
            page.locator("#license-close").click()
            # El diálogo usa una transición discreta de salida de 200 ms.
            # Espera el cierre lógico y la desaparición visual, sin omitir la comprobación.
            page.wait_for_function("!document.querySelector('#license-dialog').open")
            page.locator("#license-dialog").wait_for(state="hidden", timeout=3000)
            assert page.locator("#license-dialog").is_hidden()
            if menu.is_hidden():
                page.locator("#nav-toggle").click()
            assert menu.locator("[data-page='inicio'][aria-current='page']").count() == 1
            assert menu.locator("a[href='#manual']").count() == 1
            assert menu.evaluate("el => { const r=el.getBoundingClientRect();return r.left>=0 && r.right<=innerWidth && r.bottom<=innerHeight+1 }")
            assert page.locator("#menu-close").is_visible()
            page.locator("#menu-close").click()
            assert menu.is_hidden()
            assert page.locator("#nav-toggle").evaluate("el => el === document.activeElement")
            page.locator("#nav-toggle").click()
            page.keyboard.press("Escape")
            assert menu.is_hidden()
            assert page.locator("#home .home-author").count() == 0
            assert page.locator("#home .home-footline a").count() == 2
            assert page.locator("#home .home-footline a[data-license]").is_visible()
            links = page.locator(".home-previews .preview-image-link")
            assert links.count() == 2
            download = page.locator(".home-download .download-cta")
            assert download.count() == 1 and download.is_visible()
            assert download.get_attribute("href") == "./descargas/horario-personal.zip"
            assert download.get_attribute("download") is not None
            assert page.locator(".landing-hero a[href='./demo.html'], .landing-hero a[href='./calendar.html']").count() == 0
            assert download.evaluate("el => el.getBoundingClientRect().width <= innerWidth")
            with page.expect_download() as downloaded:
                download.click()
            assert downloaded.value.suggested_filename == "horario-personal.zip"
            assert downloaded.value.failure() is None
            assert links.evaluate_all("els => els.map(el => el.getAttribute('href'))") == ["./demo.html", "./calendar.html"]
            images = links.locator("img")
            assert images.evaluate_all("els => els.map(el => el.getAttribute('src'))") == ["docs/capturas/03-semana.png", "docs/capturas/04-vacaciones.png"]
            page.wait_for_function("Array.from(document.querySelectorAll('.home-previews .preview-image-link img')).every(img => img.complete && img.naturalWidth > 0)")
            result = page.evaluate("""() => {
                const imgs = [...document.querySelectorAll('.home-previews .preview-image-link img')];
                return {
                    images:imgs.map(img => {
                        const s=getComputedStyle(img);
                        const r=img.getBoundingClientRect(), l=img.parentElement.getBoundingClientRect();
                        return {still:s.animationName==='none' && s.transform==='none' && s.transitionDuration==='0s',
                            halo:s.boxShadow!=='none',
                            inside:r.left>=l.left-1 && r.right<=l.right+1 && r.left>=12 && r.right<=innerWidth-12,
                            ratio:Math.abs(img.offsetWidth/img.offsetHeight-img.naturalWidth/img.naturalHeight)<.02};
                    }),
                    frames:document.querySelectorAll('.home-preview-bar,.home-calendar-bar').length===0 && [...document.querySelectorAll('.landing-preview')].every(el=>getComputedStyle(el).animationName==='none' && getComputedStyle(el).boxShadow==='none'),
                    viewport:window.innerWidth, scrollWidth:document.documentElement.scrollWidth
                };
            }""")
            assert result["viewport"] <= width and result["scrollWidth"] <= width, result
            assert result["frames"], result
            assert all(all(image.values()) for image in result["images"]), result
            assert page.locator(".landing-previews").evaluate("el => getComputedStyle(el).gridTemplateColumns.split(' ').length") == (2 if width >= 650 else 1)
            assert page.locator(".home-methods .home-method").count() == 3
            assert page.locator(".home-methods .home-method").evaluate_all("els => els.map(el=>el.getAttribute('href'))") == ["#chatgpt-github", "#chatgpt-archivos", "#manual"]
            assert page.locator(".home-resource-panel .resource-button").count() == 2
            assert page.locator(".landing-hero").evaluate("el => getComputedStyle(el).textAlign") == "center"
            assert title.evaluate("el => el.scrollWidth <= el.clientWidth + 1")
            # Las seis capturas adicionales se guardan como artefactos, no como imágenes del tutorial.
            responsive_output = root / "artifacts" / "home"
            responsive_output.mkdir(parents=True, exist_ok=True)
            page.screenshot(path=str(responsive_output / f"home-{width}.png"), full_page=True, animations="disabled")
            # Cada enlace funciona con clic y con Tab + Enter; el foco no se anima.
            for i, destination in enumerate(["demo.html", "calendar.html"]):
                link = links.nth(i)
                with page.expect_popup() as popup_info:
                    link.click()
                popup = popup_info.value
                popup.wait_for_load_state("domcontentloaded")
                assert popup.url.split("?")[0].endswith("/" + destination), popup.url
                popup.close()
                page.bring_to_front()
                if touch:
                    with page.expect_popup() as popup_info:
                        link.tap()
                    popup = popup_info.value
                    popup.wait_for_load_state("domcontentloaded")
                    assert popup.url.split("?")[0].endswith("/" + destination), popup.url
                    popup.close()
                    page.bring_to_front()
                # Partimos de un control anterior y avanzamos con Tab real.
                page.locator("#nav-toggle").focus()
                for _ in range(30):
                    page.keyboard.press("Tab")
                    if link.evaluate("el => el === document.activeElement"):
                        break
                assert link.evaluate("""el => {
                    const s=getComputedStyle(el);
                    return el===document.activeElement && el.matches(':focus-visible') &&
                        s.outlineStyle==='solid' && parseFloat(s.outlineWidth)>=2;
                }"""), (width, destination)
                with page.expect_popup() as popup_info:
                    page.keyboard.press("Enter")
                popup = popup_info.value
                popup.wait_for_load_state("domcontentloaded")
                assert popup.url.split("?")[0].endswith("/" + destination), popup.url
                popup.close()
                page.bring_to_front()
            page.emulate_media(reduced_motion="reduce")
            assert images.evaluate_all("""els => els.every(el => {
                const s=getComputedStyle(el);
                return s.animationName==='none' && s.transform==='none' && s.boxShadow!=='none';
            })""")
            assert page.evaluate("document.documentElement.scrollWidth <= window.innerWidth")
            assert title.evaluate("el => getComputedStyle(el).animationName === 'none'")
            page.goto(url + "/#chatgpt-github", wait_until="networkidle")
            page.locator(".tutorial-step .doc-shot img").first.wait_for()
            assert page.locator(".home-github-signature").is_hidden()
            assert page.locator(".topbar .identity-brand").is_visible()
            assert page.locator(".tutorial-step .doc-shot img").evaluate_all("els => els.every(el => getComputedStyle(el).animationName === 'none')")
            page.emulate_media(reduced_motion="no-preference")
            page.evaluate("location.hash = '#inicio'")
            page.locator("#home").wait_for(state="visible")
            assert title.evaluate("el => !el.classList.contains('is-typing')")
            page.emulate_media(reduced_motion="reduce")
            page.reload(wait_until="domcontentloaded")
            assert title.evaluate("el => !el.classList.contains('is-typing') && getComputedStyle(el).animationName === 'none'")
            print(f"Vista previa: {width}px, halo estático, marcos fijos, proporciones, desbordamiento, clic, Tab, Enter y movimiento reducido: OK", flush=True)
        finally:
            context.close()

try:
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        check_preview_glow(browser, url)
        context = browser.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=1, locale="es-ES", timezone_id="UTC", reduced_motion="reduce", service_workers="block")
        page = context.new_page()
        # Fecha de ejemplo reproducible, independiente de la hora de ejecución.
        page.clock.install(time=datetime(2026, 12, 8, 8, 30, tzinfo=timezone.utc))
        def capture(name):
            page.screenshot(path=str(output / (name + ".png")), animations="disabled")
        def load(path):
            page.goto(url + path, wait_until="networkidle")
        load("/")
        page.locator("#home").wait_for(state="visible")
        assert page.locator(".home-methods .home-method").count() == 3
        assert page.locator(".home-methods .method-difficulty").count() == 3
        assert page.locator(".method-difficulty strong").all_text_contents() == ["Fácil", "Intermedia", "Avanzada"]
        assert page.locator(".home-methods a[href='#manual']").count() == 1
        assert page.locator(".home-resource-panel .resource-button").count() == 2
        assert page.locator(".sidebar").count() == 0
        assert page.locator("#nav-toggle").is_visible()
        assert page.locator(".topbar .identity-brand").is_hidden()
        signature = page.locator(".home-github-signature")
        assert signature.is_visible()
        assert signature.get_attribute("href") == "https://github.com/ericantoniovibecoding"
        assert signature.inner_text() == "@ericantoniovibecoding"
        assert page.locator("#resource-menu").is_hidden()
        page.locator("#nav-toggle").click()
        assert page.locator("#resource-menu").is_visible()
        page.keyboard.press("Escape")
        assert page.locator("#resource-menu").is_hidden()
        capture("01-inicio")
        # Comprueba selección directa y navegación anterior/siguiente.
        load("/#chatgpt-github")
        select = page.locator("#tutorial-step-select")
        select.wait_for()
        assert select.locator("option").count() == 6
        assert select.input_value() == "1"
        assert page.locator(".reader-heading #tutorial-step-select").is_visible()
        assert page.locator(".topbar .identity-name").inner_text() == "Documentación"
        assert page.locator(".topbar .identity-prompt").evaluate("el => getComputedStyle(el).color") == "rgb(244, 244, 244)"
        assert page.locator("#resource-menu").is_hidden()
        assert page.locator(".step-selector-track").count() == 1
        assert page.locator(".step-selector-prev").is_disabled()
        select.select_option("5")
        page.wait_for_function("location.hash === '#chatgpt-github~5'")
        page.locator(".step-selector-track[aria-valuenow='5']").wait_for()
        assert page.locator("#article-number").inner_text() == "PASO 5 DE 6"
        assert "publica" in page.locator(".tutorial-step h2").inner_text().lower()
        assert "rama main" in page.locator(".prompt-block pre code").first.inner_text()
        assert page.locator(".step-illustrated").count() == 2
        page.locator(".step-selector-next").click()
        page.locator(".step-selector-track[aria-valuenow='6']").wait_for()
        assert page.locator(".step-selector-next").is_disabled()
        page.locator(".step-selector-prev").click()
        page.locator(".step-selector-track[aria-valuenow='5']").wait_for()
        select.select_option("1")
        page.locator(".step-selector-track[aria-valuenow='1']").wait_for()
        # El lector permanece abierto y aprovecha el ancho en PC, tablet y móvil.
        for width, height in [(1920, 1080), (1440, 900), (1024, 768), (768, 1024), (390, 844), (320, 568)]:
            page.set_viewport_size({"width": width, "height": height})
            assert select.is_visible(), f"Selector oculto a {width}px"
            for selector in [".tutorial-step", ".intro-panel"]:
                panel = page.locator(selector)
                assert panel.evaluate("el => getComputedStyle(el).borderTopWidth === '0px'"), f"Borde en {selector}"
                assert panel.evaluate("el => getComputedStyle(el).backgroundColor === 'rgba(0, 0, 0, 0)'"), f"Fondo en {selector}"
            assert page.evaluate("document.documentElement.scrollWidth <= window.innerWidth"), f"Desbordamiento a {width}px"
            assert page.locator(".tutorial-step").evaluate("el => el.getBoundingClientRect().width >= Math.min(innerWidth * .85, 1450)")
            assert page.locator("body").evaluate("el => getComputedStyle(el).backgroundColor") == "rgb(24, 24, 24)"
            assert page.locator(".step-selector-panel").evaluate("el => getComputedStyle(el).backgroundColor") == "rgb(34, 34, 34)"
            assert "Mono" in page.locator(".reader-heading h1").evaluate("el => getComputedStyle(el).fontFamily")
            assert page.locator(".step-selector-track").get_attribute("aria-valuetext") == "Paso 1 de 6"
            assert page.locator(".step-illustrated img").first.evaluate("el => getComputedStyle(el).height !== '0px' && el.getBoundingClientRect().width <= el.parentElement.getBoundingClientRect().width + 1")
            print(f"Lector CMD: {width}px, navegación, tema, imagen y ancho: OK", flush=True)
            assert page.locator(".step-illustrated").evaluate("el => getComputedStyle(el).display") == ("grid" if width >= 1000 else "block")
        page.set_viewport_size({"width": 1440, "height": 900})
        # La narración conserva inicio y parada. Se simula el motor de voz porque CI no dispone de altavoces.
        page.evaluate("""() => {
            window.__narration = {spoken: [], cancelled: 0};
            const synth = window.speechSynthesis;
            Object.defineProperty(synth, 'getVoices', {configurable:true, value: () => []});
            Object.defineProperty(synth, 'speak', {configurable:true, value: utterance => window.__narration.spoken.push({text:utterance.text, lang:utterance.lang})});
            Object.defineProperty(synth, 'cancel', {configurable:true, value: () => {window.__narration.cancelled++;}});
        }""")
        listen = page.locator(".step-listen")
        assert listen.is_visible()
        listen.click()
        assert listen.get_attribute("aria-pressed") == "true"
        assert page.evaluate("window.__narration.spoken.length > 0 && window.__narration.spoken[0].lang === 'es-ES'")
        listen.click()
        assert listen.get_attribute("aria-pressed") == "false"
        assert page.evaluate("window.__narration.cancelled > 0")
        # Foco visible y navegación con teclado.
        page.locator("#tutorial-step-select").focus()
        page.keyboard.press("Tab")
        assert page.locator(".step-selector-next").evaluate("el => el === document.activeElement && el.matches(':focus-visible')")
        page.keyboard.press("Enter")
        page.locator(".step-selector-track[aria-valuenow='2']").wait_for()
        page.locator("#tutorial-step-select").select_option("1")
        page.locator(".step-selector-track[aria-valuenow='1']").wait_for()
        capture("10-ruta-tutorial")
        page.set_viewport_size({"width": 390, "height": 844})
        assert select.is_visible()
        page.locator("#nav-toggle").click()
        assert page.locator("#resource-menu").is_visible()
        assert page.evaluate("document.documentElement.scrollWidth <= window.innerWidth")
        page.keyboard.press("Escape")
        page.set_viewport_size({"width": 1440, "height": 900})
        load("/#chatgpt-archivos")
        select.wait_for()
        assert select.locator("option").count() > 1
        assert select.input_value() == "1"
        # Los prompts conservan el contenido original y el botón se adapta a pantallas pequeñas.
        load("/#ia~2")
        prompt = page.locator(".prompt-block").first
        prompt.wait_for()
        assert prompt.locator(".copy-label").inner_text() == "Prompt para ChatGPT"
        expected = prompt.locator("pre code").text_content()
        page.evaluate("Object.defineProperty(navigator, 'clipboard', {configurable:true, value:{writeText: async value => {window.__copiedPrompt = value;}}})")
        for width, height in [(1920, 1080), (1440, 900), (1024, 768), (768, 1024), (390, 844), (320, 568)]:
            page.set_viewport_size({"width": width, "height": height})
            assert page.evaluate("document.documentElement.scrollWidth <= window.innerWidth")
            assert prompt.locator(".copy-button").is_visible()
            prompt.locator(".copy-button").click()
            assert prompt.locator(".copy-button").inner_text() == "Copiado"
            assert page.evaluate("window.__copiedPrompt") == expected
            assert prompt.locator(".copy-button").evaluate("el => el.getBoundingClientRect().height >= 44")
            assert prompt.locator("pre code").evaluate("el => getComputedStyle(el).whiteSpace === 'pre-wrap'")
        # El navegador con movimiento reducido desactiva todas las animaciones del lector.
        assert page.locator(".tutorial-step").evaluate("el => getComputedStyle(el).animationName") == "none"
        assert page.locator(".step-selector-track > span").evaluate("el => getComputedStyle(el).animationName") == "none"
        page.emulate_media(reduced_motion="no-preference")
        assert page.locator(".tutorial-step").evaluate("el => getComputedStyle(el).animationDuration") == "0.2s"
        assert page.locator(".step-selector-track > span").evaluate("el => getComputedStyle(el).animationDuration") == "0.22s"
        page.emulate_media(reduced_motion="reduce")
        page.set_viewport_size({"width": 1440, "height": 900})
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
