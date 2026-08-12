#!/usr/bin/env python3
"""
Relance un navigateur en réutilisant la session sauvegardée par login.py.
Tu devrais arriver directement connecté sur https://profile-v3.intra.42.fr/.

Le navigateur reste ouvert jusqu'à ce que tu le fermes manuellement, ou
jusqu'à la création du fichier-signal `.close_now`.
"""
import sys
import time
from pathlib import Path
from playwright.sync_api import sync_playwright

HERE = Path(__file__).parent
STATE_FILE = HERE / "state.json"
SIGNAL_FILE = HERE / ".close_now"
LOGIN_URL = "https://profile-v3.intra.42.fr/"


def main() -> None:
    if not STATE_FILE.exists():
        print(f"Aucune session trouvée à {STATE_FILE}. Lance d'abord `python3 login.py`.")
        sys.exit(1)

    SIGNAL_FILE.unlink(missing_ok=True)

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=False)
        context = browser.new_context(storage_state=str(STATE_FILE))
        page = context.new_page()
        page.goto(LOGIN_URL)
        print("Navigateur ouvert avec la session sauvegardée.")
        print(f"Ferme la fenêtre ou crée {SIGNAL_FILE} pour quitter.")

        try:
            while not SIGNAL_FILE.exists():
                if not browser.is_connected() or not context.pages:
                    break
                time.sleep(1)
        finally:
            SIGNAL_FILE.unlink(missing_ok=True)
            if browser.is_connected():
                browser.close()


if __name__ == "__main__":
    main()
