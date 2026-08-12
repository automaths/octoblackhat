#!/usr/bin/env python3
"""Smoke-test the running dev server: load page, screenshot, click a node, screenshot."""
from pathlib import Path
from playwright.sync_api import sync_playwright

OUT = Path(__file__).parent / "ui_test"
URL = "http://localhost:5173/"


def main() -> None:
    OUT.mkdir(exist_ok=True)
    errors: list[str] = []
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page(viewport={"width": 1600, "height": 1000})
        page.on("pageerror", lambda exc: errors.append(f"PAGE: {exc}"))
        page.on("console", lambda msg: errors.append(f"{msg.type}: {msg.text}") if msg.type in ("error", "warning") else None)
        page.goto(URL, wait_until="networkidle")
        page.wait_for_timeout(800)
        page.screenshot(path=str(OUT / "01_initial.png"))

        # Click a node (radar perso : g elements with cursor pointer in .radar-nodes)
        nodes = page.locator(".radar-nodes > g").all()
        print(f"Found {len(nodes)} nodes")
        if nodes:
            nodes[2].click()  # 3e nœud (OctoForty UI ou Appels clients)
            page.wait_for_timeout(400)
            page.screenshot(path=str(OUT / "02_panel_open.png"))

        # Mode attribution : clique sur "Attribuer N P"
        # (depuis le stats panel, donc on ferme le node panel d'abord)
        page.locator(".details-close").first.click()
        page.wait_for_timeout(200)
        attr_btn = page.locator(".btn-attribute")
        if attr_btn.count() > 0 and not attr_btn.is_disabled():
            attr_btn.click()
            page.wait_for_timeout(400)
            page.screenshot(path=str(OUT / "04_attribution.png"))
        else:
            print("Backlog vide → pas de mode attribution capturé")

        # Test zoom (avec stats panel)
        page.mouse.wheel(0, -500)
        page.wait_for_timeout(300)
        page.screenshot(path=str(OUT / "03_zoom.png"))

        browser.close()
    if errors:
        print("ERRORS / WARNINGS:")
        for e in errors:
            print(" ", e)
    else:
        print("No errors.")


if __name__ == "__main__":
    main()
