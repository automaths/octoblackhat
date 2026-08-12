#!/usr/bin/env python3
"""Capture screenshots desktop + mobile pour vérifier le responsive."""
from pathlib import Path
from playwright.sync_api import sync_playwright

OUT = Path(__file__).parent / "ui_test"
URL = "http://localhost:5180/"

VIEWPORTS = {
    "desktop": {"width": 1600, "height": 1000},
    "mobile_portrait": {"width": 390, "height": 844},
    "mobile_landscape": {"width": 844, "height": 390},
}


def main() -> None:
    OUT.mkdir(exist_ok=True)
    errors: list[str] = []
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        for name, viewport in VIEWPORTS.items():
            page = browser.new_page(viewport=viewport)
            page.on("pageerror", lambda exc: errors.append(f"PAGE {name}: {exc}"))
            page.on(
                "console",
                lambda msg, n=name: errors.append(f"{n} {msg.type}: {msg.text}")
                if msg.type in ("error",)
                else None,
            )
            page.goto(URL, wait_until="networkidle")
            page.wait_for_timeout(800)
            page.screenshot(path=str(OUT / f"resp_{name}_stats.png"))

            # Click sur un nœud central (Sport ou Sommeil) — visible même sur mobile
            try:
                nodes = page.locator(".radar-nodes > g").all()
                if len(nodes) > 0:
                    nodes[0].click(timeout=2000, force=True)
                    page.wait_for_timeout(300)
                    page.screenshot(path=str(OUT / f"resp_{name}_node.png"))
                    close_btn = page.locator(".details-close").first
                    if close_btn.count() > 0:
                        close_btn.click(timeout=2000, force=True)
                        page.wait_for_timeout(300)
            except Exception as e:
                errors.append(f"{name} node click skipped: {e}")

            # Mode attribution si possible
            try:
                attr = page.locator(".btn-attribute")
                if attr.count() > 0 and not attr.is_disabled():
                    attr.click(timeout=2000, force=True)
                    page.wait_for_timeout(400)
                    page.screenshot(path=str(OUT / f"resp_{name}_attribution.png"))
            except Exception as e:
                errors.append(f"{name} attribution skipped: {e}")

            page.close()
        browser.close()
    if errors:
        print("ERRORS:")
        for e in errors:
            print(" ", e)
    else:
        print("No errors.")


if __name__ == "__main__":
    main()
