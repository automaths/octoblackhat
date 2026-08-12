#!/usr/bin/env python3
"""Capture haute-fidélité du graphe 42 réel pour servir de référence pixel."""
from pathlib import Path
from playwright.sync_api import sync_playwright

HERE = Path(__file__).parent
STATE_FILE = HERE / "state.json"
OUT = HERE / "reference"
OUT.mkdir(exist_ok=True)
URL = "https://projects.intra.42.fr/projects/graph"
VIEWPORT = {"width": 1600, "height": 1000}


def main() -> None:
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(
            storage_state=str(STATE_FILE),
            viewport=VIEWPORT,
            device_scale_factor=2,
        )
        page = context.new_page()
        page.goto(URL, wait_until="networkidle", timeout=60_000)
        page.wait_for_timeout(2500)

        # Cache la barre du haut, sidebar gauche, panneau d'aide à droite
        # pour ne capturer que le canvas
        page.screenshot(path=str(OUT / "real_full.png"), full_page=False)

        # Inspect the canvas dimensions and styles
        meta = page.evaluate("""() => {
            const c = document.querySelector('canvas');
            if (!c) return null;
            const r = c.getBoundingClientRect();
            const style = getComputedStyle(c);
            const body = getComputedStyle(document.body);
            return {
                canvas: {x: r.x, y: r.y, w: r.width, h: r.height,
                         dataW: c.width, dataH: c.height},
                bg: body.backgroundColor,
                font: body.fontFamily,
            };
        }""")
        print("META:", meta)

        # Click a node to capture the panel
        # Click roughly on a central node
        page.mouse.click(800, 500)
        page.wait_for_timeout(800)
        page.screenshot(path=str(OUT / "real_with_panel.png"))

        browser.close()


if __name__ == "__main__":
    main()
