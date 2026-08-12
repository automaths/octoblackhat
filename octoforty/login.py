#!/usr/bin/env python3
"""
Première connexion : ouvre un navigateur visible et persistant,
attend la création d'un fichier-signal `.save_now` pour sauvegarder
l'état de session (cookies + localStorage) dans state.json.
"""
import time
from pathlib import Path
from playwright.sync_api import sync_playwright

HERE = Path(__file__).parent
STATE_FILE = HERE / "state.json"
SIGNAL_FILE = HERE / ".save_now"
LOGIN_URL = "https://profile-v3.intra.42.fr/"


def main() -> None:
    SIGNAL_FILE.unlink(missing_ok=True)

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=False)
        context = browser.new_context()
        page = context.new_page()

        print("Navigateur ouvert. Connecte-toi via le SSO 42…")
        page.goto(LOGIN_URL)
        print(f"En attente du signal ({SIGNAL_FILE})…")

        while not SIGNAL_FILE.exists():
            time.sleep(1)

        SIGNAL_FILE.unlink(missing_ok=True)
        context.storage_state(path=str(STATE_FILE))
        print(f"Session sauvegardée dans {STATE_FILE}")
        browser.close()


if __name__ == "__main__":
    main()
