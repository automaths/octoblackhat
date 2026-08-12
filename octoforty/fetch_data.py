#!/usr/bin/env python3
"""
Récupère le JSON de données du graphe 42 via la session sauvegardée.
"""
import json
from pathlib import Path
from playwright.sync_api import sync_playwright

HERE = Path(__file__).parent
STATE_FILE = HERE / "state.json"
OUT = HERE / "graph_inspection" / "project_data.json"
DATA_URL = "https://projects.intra.42.fr/project_data.json?cursus_id=21&campus_id=1"


def main() -> None:
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(storage_state=str(STATE_FILE))
        page = context.new_page()
        resp = page.request.get(DATA_URL)
        data = resp.json()
        OUT.write_text(json.dumps(data, indent=2, ensure_ascii=False), encoding="utf-8")
        # Résumé
        if isinstance(data, dict):
            print("Top-level keys:", list(data.keys()))
            for k, v in data.items():
                if isinstance(v, list):
                    print(f"  {k}: list of {len(v)}")
                    if v:
                        print(f"    sample keys: {list(v[0].keys()) if isinstance(v[0], dict) else type(v[0]).__name__}")
                else:
                    print(f"  {k}: {type(v).__name__}")
        elif isinstance(data, list):
            print(f"List of {len(data)}")
            if data:
                print(f"sample keys: {list(data[0].keys())}")
        browser.close()


if __name__ == "__main__":
    main()
