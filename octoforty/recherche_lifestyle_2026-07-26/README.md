# Recherche « lifestyle au sommet de l'art » — corpus récupéré

**Origine.** Session Claude Code `b357e583` du 2026-07-26, lancée sur la demande : *« recherche exhaustive sur les lifestyles au sommet de l'art — ce qu'on pourrait tracker, ce qu'on pourrait faire, comment les intégrer »*. 20 agents de recherche en parallèle. La machine a crashé avant que quoi que ce soit ne soit écrit sur disque : ces fichiers ont été extraits du transcript le 2026-07-26 après le crash.

**Volume : ~158 000 mots, 19 rapports complets + 1 collecte brute.**

## Ce qu'il faut savoir avant de lire

L'agent principal, juste avant le crash, a annoncé que le volet biomarqueurs était perdu (quota de recherche web épuisé — 200/200) et qu'il manquait définitivement les protocoles Blueprint/Attia/Galpin, les marqueurs de longévité (ApoB, hs-CRP, HbA1c), le CGM chez le non-diabétique et les références VO2max.

**C'était faux.** Ces agents avaient bien rendu leur rapport ; c'est le fil principal qui avait perdu le fil. Tout est présent ici, dans `recherche-quantified-self-biomarqueurs.md` (qui s'ouvre sur sa propre section « statut de vérification ») et `recherche-protocoles-long-vit.md`. Rien de substantiel ne manque au corpus.

Seule perte réelle : l'agent **grip strength / tests fonctionnels**, tué en pleine collecte. Ses résultats bruts non synthétisés sont dans le fichier `99-BRUT-…`. Le sujet est de toute façon traité en section 5.3 du rapport biomarqueurs.

## ⚠️ Le document à jour est ailleurs

Le plan effectivement retenu tient en une page : **`../PLAN-RYTHME.md`**. C'est lui qui fait foi.

Tout ce dossier est de la documentation de référence — à consulter quand une question précise se pose, pas à lire d'un bloc. `ANNEXE-protocole-detaille.md` est la version longue et sourcée du plan, conservée pour les justifications.

## Les trois synthèses

Le corpus brut n'avait jamais été dépouillé : la session est morte pendant. Trois synthèses ont été produites après coup, à partir des rapports uniquement (aucune recherche web supplémentaire), et calées sur le modèle de données réel d'OctoForty.

- **`SYNTHESE-1-sommeil-arbitrage-et-mesures.md`** — arbitrage v9 / v9-bis / v9-ter, corrections applicables quelle que soit la variante, et le tableau de bord des métriques qui permettent de trancher objectivement. **Verdict : v9-ter seulement si le coucher 21:00 tient 7j/7 et si la natation passe à 07:00 ; sinon v9 ; v9-bis dans aucun cas.**
- **`SYNTHESE-2-entrainement-nutrition-mesures.md`** — entraînement concurrent natation/muscu sur 6h de sommeil, métriques de charge réellement utiles, supplémentation végétarien, batterie de tests.
- **`SYNTHESE-3-integration-octoforty.md`** — ce que l'app capture déjà et qui a de la valeur, ses angles morts, le plan ActivityWatch endpoint par endpoint avec les fichiers à modifier, et le classement valeur/effort de toutes les autres sources de données.

## Index du corpus brut

`00-synthese-fil-principal.md` — les synthèses écrites par l'agent principal en cours de route, y compris le tableau des biomarqueurs sanguins pour profil végétarien sportif (HoloTC, ferritine, 25(OH)D, index oméga-3, cystatine C) et ses arbitrages. **À lire en premier.**

### Sommeil
- `recherche-sommeil-tat-de-l-art.md` — état de l'art, dont la mise au point sur Wehr 1992 (ses sujets dormaient >8h, l'étude est systématiquement mal citée à l'appui du biphasique)
- `sleep-wearables-validity-biphasic-sleep.md` — validité des wearables sur sommeil fragmenté
- `recherche-sommeil-court-hypertrophie.md` — impact du sommeil court sur l'hypertrophie
- `temperature-spo2-orthosomnia.md` — température, SpO2, et le risque d'orthosomnie

### Entraînement & performance
- `training-load-metrics-acwr-trimp-srpe-tss.md` — charge d'entraînement (ACWR, TRIMP, sRPE, TSS)
- `recherche-entra-nement-concurrent.md` — interférence natation × musculation
- `swimming-performance-metrics.md` — métriques natation
- `recherche-m-triques-performance.md` — métriques de performance générales
- `body-composition-methods-research.md` — méthodes de composition corporelle
- `99-BRUT-grip-strength-tests-fonctionnels-INCOMPLET.md` — brut, non synthétisé

### Nutrition
- `recherche-suppl-mentation-v-g-tarien.md` — supplémentation végétarien (le plus directement actionnable)
- `recherche-nutrition-entra-nement-lite.md` — nutrition d'entraînement élite
- `recherche-outils-tracking-nutrition.md` — outils de tracking nutritionnel

### Biomarqueurs & longévité
- `recherche-quantified-self-biomarqueurs.md` — rapport consolidé, profilé sur le cas précis ; contient sa propre auto-évaluation de fiabilité par section
- `recherche-protocoles-long-vit.md` — Blueprint, Centenarian Decathlon, Huberman, Galpin, avec un protocole consensuel à moins de 500 €/an

### Cognition, routines, intégration technique
- `recherche-m-triques-cognitives.md` — métriques cognitives (PVT, etc.)
- `recherche-routines-top-performers.md` — routines de top performers
- `recherche-tracking-continu-wearables.md` — le plus gros fichier du corpus
- `recherche-int-grations-techniques-tracking.md` — intégrations techniques, dont ActivityWatch
- `recherche-agr-gation-donn-es-sant.md` — agrégation de données santé

## Décisions restées en suspens au moment du crash

1. **Arbitrage du planning v9 / v9-bis / v9-ter** — non tranché. Les fichiers `src/data/planning.ts` et `generate_ics_v*.py` sont toujours en **v6**, conformément à la consigne de ne rien régénérer sans validation. Conclusions de la recherche consignées dans la mémoire `planning-hebdo-v9-biphasique`.
2. **Intégration ActivityWatch dans OctoForty** — proposée, prête à coder : API REST locale, pas d'authentification, donnerait le focus objectif de chaque Pomodoro à comparer au focus subjectif 1-5 déjà en place. Non commencée.
