#!/usr/bin/env python3
"""
Inspecte https://projects.intra.42.fr/projects/graph pour comprendre
la techno utilisée et l'architecture du rendu.
Sauvegarde : screenshot, HTML rendu, requêtes réseau, scripts chargés.
"""
import json
from pathlib import Path
from playwright.sync_api import sync_playwright

HERE = Path(__file__).parent
STATE_FILE = HERE / "state.json"
OUT_DIR = HERE / "graph_inspection"
GRAPH_URL = "https://projects.intra.42.fr/projects/graph"


def main() -> None:
    OUT_DIR.mkdir(exist_ok=True)
    requests_log: list[dict] = []

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(
            storage_state=str(STATE_FILE),
            viewport={"width": 1600, "height": 1000},
        )
        page = context.new_page()

        page.on(
            "request",
            lambda req: requests_log.append(
                {"method": req.method, "url": req.url, "type": req.resource_type}
            ),
        )

        page.goto(GRAPH_URL, wait_until="networkidle", timeout=60_000)
        page.wait_for_timeout(3000)

        page.screenshot(path=str(OUT_DIR / "screenshot.png"), full_page=True)
        (OUT_DIR / "page.html").write_text(page.content(), encoding="utf-8")
        (OUT_DIR / "network.json").write_text(
            json.dumps(requests_log, indent=2), encoding="utf-8"
        )
        (OUT_DIR / "url_final.txt").write_text(page.url, encoding="utf-8")

        # Cherche les éléments graphiques
        info = page.evaluate(
            """() => {
                const result = {};
                result.svgCount = document.querySelectorAll('svg').length;
                result.canvasCount = document.querySelectorAll('canvas').length;
                result.scripts = Array.from(document.querySelectorAll('script[src]'))
                    .map(s => s.src);
                const svg = document.querySelector('svg');
                if (svg) {
                    result.svgChildren = Array.from(svg.children).map(c => c.tagName);
                    result.svgClass = svg.getAttribute('class');
                    result.nodeCount = svg.querySelectorAll('g.node, .node, circle').length;
                    result.edgeCount = svg.querySelectorAll('line, path.link, .edge').length;
                    result.svgViewBox = svg.getAttribute('viewBox');
                    result.svgInner = svg.outerHTML.slice(0, 5000);
                }
                result.dataAttrs = {};
                document.querySelectorAll('[data-projects], [data-graph], [data-nodes]').forEach(el => {
                    Array.from(el.attributes).filter(a => a.name.startsWith('data-')).forEach(a => {
                        result.dataAttrs[a.name] = a.value.slice(0, 500);
                    });
                });
                result.libsDetected = {
                    d3: typeof d3 !== 'undefined',
                    cytoscape: typeof cytoscape !== 'undefined',
                    vis: typeof vis !== 'undefined',
                    sigma: typeof sigma !== 'undefined',
                    cola: typeof cola !== 'undefined',
                };
                return result;
            }"""
        )
        (OUT_DIR / "page_info.json").write_text(
            json.dumps(info, indent=2, ensure_ascii=False), encoding="utf-8"
        )

        browser.close()

    print(f"Inspection sauvegardée dans {OUT_DIR}")


if __name__ == "__main__":
    main()
