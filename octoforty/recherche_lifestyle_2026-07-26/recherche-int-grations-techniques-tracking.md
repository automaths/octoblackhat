# Recherche intégrations techniques tracking

*Rapport d'agent récupéré du transcript de la session b357e583 (2026-07-26), perdue au crash.*

# Rapport — Intégration de données santé/lifestyle dans OctoForty (Tauri 2 + React + SQLite, macOS, mono-utilisateur)

Recherche effectuée en juillet 2026. Priorisation : ce qui est réaliste pour **un** utilisateur, sur macOS, sans backend serveur (ou avec un backend minimal), depuis une app Tauri.

**Synthèse rapide des meilleures options** avant le détail :

| Besoin | Meilleure option | Verdict |
|---|---|---|
| Sommeil / HRV (wearable) | Oura API v2 (OAuth2, gratuit) ou Fitbit "Personal app" | Facile |
| Apple Watch → desktop | App iPhone **Health Auto Export** → POST HTTP vers un petit serveur local dans Tauri | Facile-moyen |
| Poids automatique | **Withings API** (gratuite, self-serve) | Facile |
| Screen time / focus auto | **ActivityWatch** (REST local `localhost:5600`) | Très facile, fit parfait |
| Nutrition | Open Food Facts (code-barres) + estimation LLM Claude (déjà prévu) | Facile |
| Prévu vs réel (calendrier) | URL ICS secrète Google Calendar pollée en HTTP + parseur ICS | Très facile |
| À éviter | Garmin API officielle, Terra/Spike, HealthKit natif macOS | Difficile/inadapté |

---

## 1. Wearables

### 1.1 Oura — **Facile** (le meilleur wearable pour ce cas d'usage)
- **Méthode d'accès** : API cloud REST v2. **Attention changement récent : les Personal Access Tokens ont été dépréciés en décembre 2025** — on ne peut plus en créer de nouveaux ; toute nouvelle intégration passe par **OAuth2** (créer une app sur le portail développeur → `client_id`/`client_secret`). Les apps ont une limite de 10 utilisateurs par défaut — sans importance en mono-utilisateur.
- **Scopes** : `daily` (sommeil, activité, readiness), `heartrate` (série temporelle FC/HRV), `workout`, `session`, `spo2Daily`, `personal`, `tag`.
- **Format** : JSON propre, endpoints `/v2/usercollection/daily_sleep`, `daily_readiness`, `sleep` (incluant HRV moyenne, phases de sommeil), etc. Un sandbox `/v2/sandbox/usercollection/*` permet de développer sans bague.
- **Friction / coût** : API gratuite, mais l'**abonnement Oura membership (~5,99 $/mois) est requis** — sans membership actif, l'API renvoie 403. Pas de webhook nécessaire : polling 1×/jour suffit (les données sont journalières).
- **Faisabilité Tauri** : excellente. OAuth2 via `tauri-plugin-oauth` (serveur localhost temporaire) ou deep link ; ensuite simples `fetch` avec refresh token stocké localement.
- **Docs** : [cloud.ouraring.com/docs](https://cloud.ouraring.com/docs/), [api.ouraring.com/v2/docs](https://api.ouraring.com/v2/docs), [authentification](https://cloud.ouraring.com/docs/authentication).

### 1.2 Whoop — **Facile-moyen**
- **Méthode** : API cloud REST **v2** (lancée 07/2025, la v1 est retirée), OAuth2 obligatoire via le [Developer Dashboard](https://developer-dashboard.whoop.com/). Une app en mode développement fonctionne **immédiatement pour jusqu'à 10 membres** — aucune approbation nécessaire pour un usage perso ; l'approbation ne concerne que le lancement public.
- **Données** : recovery (dont HRV rMSSD, RHR), sleep (phases, dette de sommeil), workout (strain, FC), cycle. JSON. Webhooks disponibles (mais inutilisables sans serveur public — préférer le polling).
- **Friction / coût** : plateforme développeur **gratuite**, mais Whoop est un produit à **abonnement obligatoire** (~30 €/mois — le plus cher de la liste). OAuth2 requiert une redirect URI ; Whoop accepte les localhost.
- **Faisabilité Tauri** : bonne, même schéma qu'Oura.
- **Docs** : [developer.whoop.com](https://developer.whoop.com/), [OAuth](https://developer.whoop.com/docs/developing/oauth/), [Getting Started](https://developer.whoop.com/docs/developing/getting-started/), [changelog](https://developer.whoop.com/docs/api-changelog/).

### 1.3 Garmin — **Difficile en officiel, moyen en officieux**
- **API officielle (Health API / Activity API)** : réservée aux **partenaires approuvés avec entité légale** ; candidature manuelle, des semaines d'attente, et **en 2026 les nouvelles inscriptions au Garmin Connect Developer Program sont suspendues** (formulaire retiré, pas de date de réouverture). **Verdict : inaccessible pour un particulier.**
- **Voies officieuses** :
  - [`python-garminconnect`](https://github.com/cyberjunky/python-garminconnect) (wrapper non officiel qui réplique l'auth SSO de l'app mobile) : accès à sommeil, HRV, stress, body battery, activités. **Fragile** : la lib `garth` sous-jacente est marquée dépréciée et un changement d'auth côté Garmin début 2026 a cassé la plupart des outils non officiels du jour au lendemain. À traiter comme du best-effort. Alternative récente : [`garmy`](https://github.com/bes-dev/garmy).
  - **Export manuel** : Garmin Connect web permet d'exporter chaque activité en **.FIT/TCX/GPX** ; le [FIT SDK](https://developer.garmin.com/fit/) (JS inclus) permet de parser les .FIT directement dans Tauri. Un export RGPD complet du compte est aussi possible.
  - **Pont HealthKit** : si l'app Garmin Connect iOS écrit dans Apple Santé, les données Garmin transitent par la passerelle Apple Watch décrite en 1.5 — souvent la voie la plus robuste.
- **Docs** : [Health API](https://developer.garmin.com/gc-developer-program/health-api/), [Activity API](https://developer.garmin.com/gc-developer-program/activity-api/), [état des approbations](https://www.aifitnessapi.com/fix/garmin-api-approval).

### 1.4 Polar — **Facile**
- **Méthode** : **Polar AccessLink API** (v4), OAuth2, **gratuite et self-serve** : n'importe quel compte Polar Flow peut créer un client API sur [admin.polaraccesslink.com](https://admin.polaraccesslink.com). Le plus ouvert des constructeurs "sport".
- **Données** : sessions d'entraînement (FIT/TCX/GPX ou JSON), activité quotidienne, sommeil + Nightly Recharge (inclut HRV), infos physiques (poids). Particularité : modèle à "transactions" (on commit les données lues) — un peu inhabituel mais documenté.
- **Coût** : gratuit, pas d'abonnement Polar requis.
- **Docs** : [polar.com/polar-api-v4](https://www.polar.com/polar-api-v4/), [exemple Python officiel](https://github.com/polarofficial/accesslink-example-python), [pypi polar-accesslink](https://pypi.org/project/polar-accesslink/).

### 1.5 Apple Watch / Apple Santé — **Moyen** (données coincées sur iPhone, mais passerelles solides)
Le problème : la base HealthKit vit **sur l'iPhone** ; il n'existe pas d'API cloud Apple Health. Passerelles vers un desktop Tauri, de la meilleure à la pire :

1. **Health Auto Export (app iOS, recommandé)** — exporte automatiquement 150+ métriques (sommeil, HRV, FC, workouts, poids…) en **JSON ou CSV vers n'importe quel endpoint REST (HTTP POST)**, en tâche de fond, avec headers configurables. **Pattern idéal pour OctoForty : faire tourner un mini serveur HTTP dans le process Tauri (axum/tiny_http côté Rust) sur le LAN, et pointer Health Auto Export dessus** (ou passer par les exports iCloud Drive/Dropbox lus en fichier). Prix : freemium, Premium (sync auto/REST) ~2 $/mois ou achat lifetime. Docs du format JSON : [github.com/Lybron/health-auto-export](https://github.com/Lybron/health-auto-export), [guide REST API](https://help.healthyapps.dev/en/health-auto-export/automations/rest-api/), [site](https://www.healthyapps.dev/apps/health-auto-export/). Alternative équivalente : [Health Export Pro](https://healthexportpro.com/) (190+ types, sync fond toutes les 15 min, sans cloud).
2. **Export XML natif** — app Santé → profil → « Exporter toutes les données » → `export.zip` contenant `export.xml`. Gratuit, exhaustif, mais **manuel, monolithique (souvent >500 Mo–1 Go)** et pénible à parser incrémentalement. Bon pour un import historique initial, pas pour du quotidien. ([doc Apple](https://support.apple.com/guide/iphone/share-your-health-data-iph27f6325b2/ios), [retour d'expérience](https://tzovar.as/exporting-data-apple-health/))
3. **Raccourcis iOS (Shortcuts)** — peut lire des échantillons Santé et faire un POST HTTP ; gratuit mais limité et fragile pour de gros volumes.
4. **HealthKit → iCloud** : le format de sync iCloud est privé, **aucune passerelle exploitable**.

### 1.6 Fitbit — **Facile** (référence du self-serve)
- **Méthode** : Fitbit Web API, enregistrement d'une app type **« Personal »** sur dev.fitbit.com → accès immédiat, **y compris aux données intraday** (FC, HRV, respiration, SpO2, pas) **sans processus de review** dès lors que c'est vos propres données. OAuth2 (PKCE supporté, adapté aux apps desktop).
- **Coût** : gratuit ; certaines analyses avancées demandent Fitbit Premium mais les données brutes API n'en dépendent pas. Rate limit 150 req/h/utilisateur.
- **Docs** : [dev.fitbit.com Web API](https://dev.fitbit.com/build/reference/web-api/), [Intraday](https://dev.fitbit.com/build/reference/web-api/intraday/), [annonce accès personnel](https://community.fitbit.com/t5/Web-API-Development/Intraday-data-now-immediately-available-to-personal-apps/td-p/1014524).

### 1.7 Withings — **Facile** (très pertinent pour le tracking de poids existant)
- **Méthode** : API publique REST, OAuth2, **inscription self-serve gratuite, sans prérequis ni contrat** sur le [Partner Hub](https://developer.withings.com/). Endpoint `measure` → poids, masse grasse, masse musculaire, eau ; aussi sommeil (si matelas/tracker Withings), FC, tension (tensiomètres).
- **Pertinence OctoForty** : remplacerait la saisie manuelle du poids par une sync automatique balance → app ; polling quotidien suffisant (des webhooks « notifications » existent mais exigent une URL publique).
- **Coût** : gratuit (plan public) ; format JSON (valeurs + exposant décimal).
- **Docs** : [developer.withings.com/api-reference](https://developer.withings.com/api-reference/), [guide d'intégration](https://developer.withings.com/developer-guide/v3/integration-guide/public-health-data-api/public-health-data-api-overview/), [plans](https://developer.withings.com/developer-guide/v3/withings-solutions/withings-api-plans/).

---

## 2. Agrégateurs

### 2.1 Apple HealthKit depuis macOS — **Difficile / non viable en 2026**
Malgré l'apparition de headers HealthKit dans les SDK Xcode 26 (macOS Tahoe), **HealthKit n'est toujours pas officiellement supporté en natif sur macOS** (confirmé sur les [forums développeurs Apple](https://developer.apple.com/forums/thread/798780)) : pas d'app Santé sur Mac, pas de store de données synchronisé exploitable, et de toute façon les entitlements HealthKit exigeraient une app signée Apple Developer — incompatible avec le webview Tauri. **Verdict : passer par la passerelle iPhone (1.5), ne pas attendre HealthKit-sur-Mac.** ([doc HealthKit](https://developer.apple.com/documentation/healthkit), [état Xcode 26](https://github.com/dotnet/macios/wiki/HealthKit-macOS-xcode26.0-b1))

### 2.2 Google Health Connect — **Non pertinent**
API **on-device Android uniquement** (pas d'API cloud, pas de client desktop). Utile seulement si l'utilisateur était sur Android. À écarter.

### 2.3 Terra API — **Moyen, surdimensionné**
Agrégateur cloud (Garmin, Oura, Whoop, Apple via SDK mobile…). Free tier « Quick Start » : 100 000 crédits/mois, consommés par utilisateur connecté et par événement (400 premiers événements par connexion gratuits) — largement suffisant pour 1 utilisateur, **et c'est le seul moyen "légal" simple d'atteindre Garmin sans partenariat**. Mais : dépendance à un tiers commercial, webhooks pensés pour un backend public, orientation B2B (les conditions du free tier ont déjà changé par le passé). À considérer uniquement si Garmin est indispensable. ([docs.tryterra.co/pricing](https://docs.tryterra.co/health-and-fitness-api/pricing), [pricing](https://tryterra.co/community/authenticated-user-pricing))

### 2.4 Spike API — **Non pertinent en perso**
Même catégorie que Terra (500+ sources), tarification à l'usage/par utilisateur, orientée entreprises, pas de free tier perso clairement affiché. À écarter. ([spikeapi.com/pricing](https://www.spikeapi.com/pricing))

### 2.5 Open mHealth — **Pas un service**
C'est un **jeu de schémas JSON standardisés** (sleep-episode, heart-rate, body-weight…), pas une API. Intérêt éventuel : normaliser vos tables SQLite sur ces schémas pour rester interopérable. ([openmhealth.org](https://www.openmhealth.org/))

À noter aussi : [Open Wearables](https://openwearables.io/) — agrégateur **open source self-hosted (MIT)**, 0 $/utilisateur, alternative émergente à Terra/Spike si vous acceptez d'héberger un petit service.

---

## 3. Screen time / focus automatique

### 3.1 ActivityWatch — **Très facile, le fit parfait pour Tauri** ⭐
- Open source, **100 % local** : le serveur `aw-server` expose une **API REST sur `http://localhost:5600/api`** — votre frontend Tauri peut l'interroger en `fetch` direct, zéro OAuth, zéro cloud, zéro coût.
- Watchers macOS : `aw-watcher-window` (app/fenêtre active, titre — demande la permission Accessibilité/Enregistrement d'écran pour les titres) et `aw-watcher-afk`. Extensions navigateur pour les URL.
- Modèle de données : **buckets** d'événements `{timestamp, duration, data}` — mappage trivial vers vos tables SQLite ; endpoints `GET /api/0/buckets`, `GET /api/0/buckets/{id}/events`, plus un **langage de requête serveur** (`query_bucket()`, filtres AFK) pour agréger côté AW.
- **Cas d'usage OctoForty évident** : croiser les Pomodoros (30 min, projet, focus 1-5) avec l'app/fenêtre réellement active pendant la fenêtre du Pomodoro → score de focus objectif vs subjectif.
- **Docs** : [docs.activitywatch.net/en/latest/api/rest.html](https://docs.activitywatch.net/en/latest/api/rest.html), [exemples](https://github.com/ActivityWatch/docs/blob/master/src/examples/working-with-data.rst), [export](https://docs.activitywatch.net/en/latest/features/exporting-data.html).

### 3.2 RescueTime — **Facile mais payant pour être utile**
API simple par **clé API** (parfait usage perso, pas d'OAuth nécessaire) : Analytic Data API en JSON/CSV. Limite : sync des données toutes les **30 min en plan gratuit** (3 min en Premium ~12 $/mois), et vos données vivent dans leur cloud. Redondant avec ActivityWatch. ([rescuetime.com/apidoc](https://www.rescuetime.com/apidoc), [rtx/developers](https://www.rescuetime.com/rtx/developers))

### 3.3 Screen Time d'Apple — **Moyen (hacky mais gratuit)**
- Aucune API publique sur macOS (DeviceActivity est iOS-only). Deux accès officieux :
  - **`~/Library/Application Support/Knowledge/knowledgeC.db`** (SQLite !) : table `ZOBJECT`, `ZSTREAMNAME = "/app/usage"`, colonnes `ZSTARTDATE`/`ZENDDATE` (epoch Cocoa : +978307200 pour Unix) et `ZVALUESTRING` (bundle ID). Lisible directement depuis Tauri via tauri-plugin-sql… **à condition d'accorder l'accès complet au disque à l'app** (TCC).
  - **`~/Library/Biome/`** : les données Screen Time de l'**iPhone** synchronisées via iCloud arrivent sur le Mac en protobuf (`App.InFocus`) — l'outil [`aw-import-screentime`](https://github.com/ActivityWatch/aw-import-screentime) les importe… dans ActivityWatch, ce qui reboucle sur 3.1 et couvre aussi le screen time iPhone.
- Risque : schéma non documenté, peut casser à chaque version de macOS.
- **Sources** : [guide CLI](https://medium.com/@carmenliu0208/how-to-retrieve-screen-time-data-on-macos-via-the-command-line-66e269278ba5), [notes détaillées](https://gist.github.com/0xdevalias/38cfc92278f85ae89a46f0c156208fd5), [projet complet Mac+iOS](https://github.com/nichtlegacy/screentime), [retour d'expérience 2026](https://boazsobrado.com/blog/2026/02/03/how-i-built-a-personal-screen-time-tracker-for-mac-and-iphone-using-claude/).

**Recommandation nette : ActivityWatch pour le Mac + `aw-import-screentime` pour l'iPhone.**

---

## 4. Nutrition

### 4.1 Open Food Facts — **Facile, gratuit**
API REST ouverte, sans clé : `GET https://world.openfoodfacts.org/api/v2/product/{barcode}.json` → nutriments/100 g (protéines, glucides, lipides, kcal), Nutri-Score. Limites : 15 req/min (produit), 10 req/min (recherche) ; envoyer un User-Agent identifiant l'app. Base très bonne sur les produits français. Idéal pour l'onglet « prise de masse » : scan/saisie code-barres → macros exactes. Dump complet téléchargeable si vous voulez une base offline dans SQLite. ([doc API](https://openfoodfacts.github.io/openfoodfacts-server/api/), [tutoriel](https://openfoodfacts.github.io/openfoodfacts-server/api/tutorial-off-api/))

### 4.2 Cronometer — **Moyen (pas d'API officielle)**
Pas d'API publique. Options : export **CSV manuel** (Account Settings → Export Data : servings, daily nutrition, biometrics) que l'app importerait par drag-and-drop ; ou clients non officiels de l'API d'export interne ([gocronometer](https://github.com/jrmycanady/gocronometer), [cronometer-export](https://github.com/jrmycanady/cronometer-export) — limite ~10 exports/jour, usage perso toléré). Fragile ; à ne retenir que si l'utilisateur logge déjà dans Cronometer.

### 4.3 Estimation macros par LLM (photo → macros) — **Facile techniquement, précision à cadrer**
État de l'art 2025-2026 (études évaluées par les pairs) :
- [Étude 2025 (ScienceDirect/PubMed)](https://www.sciencedirect.com/science/article/pii/S2475299125030185) : GPT-4o et Claude 3.5 Sonnet ~**36-37 % d'erreur (MAPE)** sur poids et énergie à partir de photos ; erreurs macros 42-110 %, **protéines > 60 % d'erreur** ; sous-estimation systématique des grandes portions. Comparable au self-report humain classique, mais sans effort utilisateur.
- [Étude Nutrients 2025 (ChatGPT-5)](https://doi.org/10.3390/nu17223613) : la précision **monte nettement quand on fournit du contexte** (ingrédients, préparation, référence d'échelle).
- [Étude multi-datasets 2026](https://doi.org/10.3390/nu18122017) incluant Claude Haiku 4.5 / Sonnet 4.6 / Opus 4.6 : un prompt d'estimation visuelle bien conçu + modèle capable → R² énergie 0,60 (Sonnet).
- **Recommandation concrète pour OctoForty** : API Claude (vision) avec un prompt structuré demandant décomposition ingrédient par ingrédient + poids estimés + intervalle de confiance, l'utilisateur pouvant corriger les poids ; croiser avec Open Food Facts pour les produits emballés. Pour un suivi de **tendance** de prise de masse (vs précision clinique), c'est tout à fait exploitable. Coût : quelques centimes/photo (une image + réponse courte).

---

## 5. Calendrier / ICS (prévu vs réel)

### 5.1 Google Calendar — **Très facile via ICS, facile via API**
- **Option 1 (recommandée, zéro OAuth)** : chaque agenda Google expose une **« adresse secrète au format iCal »** (Paramètres de l'agenda) — une URL `.ics` privée que Tauri peut **poller en HTTPS** et parser avec une lib JS (`ical.js`/`node-ical`). Lecture seule, exactement le besoin « comparer prévu vs réel ». Latence de cache Google : quelques heures parfois, acceptable pour un bilan quotidien. Bonus : vos ICS générés en Python peuvent être importés dans Google, ou parsés directement par la même moulinette.
- **Option 2** : Google Calendar API v3, gratuite, OAuth2 « Desktop app » avec **redirect loopback** (`http://127.0.0.1:port`) — supporté nativement par Google et par `tauri-plugin-oauth`. Plus riche (couleurs, événements modifiés, freebusy) mais écran de consentement GCP à configurer (app en mode "testing" suffisante en perso).
- **Docs** : [developers.google.com/calendar/api](https://developers.google.com/calendar/api), [tauri-plugin-oauth](https://github.com/FabianLars/tauri-plugin-oauth).

### 5.2 Apple Calendar (macOS) — **Moyen**
Pas d'accès EventKit depuis un webview Tauri. Contournements, par ordre de simplicité :
1. Si les agendas Apple sont en fait des agendas Google/iCloud abonnés → passer par l'ICS (5.1) ; iCloud expose aussi des URL de partage ICS pour les calendriers publics.
2. **CLI `icalBuddy`** (Homebrew) ou un **binaire Swift sidecar** (EventKit, ~50 lignes) appelé via le shell Tauri, sortie JSON. Nécessite la permission Calendrier accordée au binaire.
3. AppleScript via `osascript` — lent et fragile ([état des lieux](https://mjtsai.com/blog/2024/10/23/the-sad-state-of-mac-calendar-scripting/)).

---

## 6. Patterns d'architecture pour OctoForty

### 6.1 Polling vs webhooks
**Polling systématique.** Les webhooks (Whoop, Withings, Terra) exigent une URL publique — non-sens pour une app desktop. Les données santé sont journalières ou quasi : un scheduler dans le process Rust (ou `setInterval` côté front au lancement) qui poll Oura/Withings/Fitbit 1-2×/jour avec curseur `last_synced_at` par source suffit. Exception inversée : **Health Auto Export pousse vers vous** → mini serveur HTTP local (axum) dans Tauri qui reçoit les POST JSON et upsert en SQLite. ActivityWatch : requête à la demande au moment de l'affichage/du bilan, c'est local.

### 6.2 Schéma SQLite time-series
Pattern validé par la littérature ([guide](https://anethoth.com/time-series-data-in-sqlite/), [bonnes pratiques](https://moldstud.com/articles/p-handling-time-series-data-in-sqlite-best-practices)) :
- Une table générique `metric_samples(metric TEXT, ts INTEGER, value REAL, source TEXT, raw JSON, PRIMARY KEY(metric, ts, source))` pour les scalaires (poids, HRV, sommeil total, screen time/app), + tables dédiées pour les entités riches (workouts, nuits de sommeil avec phases).
- **Timestamps en INTEGER Unix (UTC)**, clé primaire commençant par (metric, ts) — les requêtes sont toujours bornées dans le temps.
- **Idempotence** : `INSERT OR REPLACE` clé (source, metric, ts) → le re-polling ne duplique jamais.
- Garder le JSON brut de l'API dans une colonne `raw` : re-traitable si vous changez de modèle.
- WAL activé ; agrégats quotidiens matérialisés dans une table `daily_summary` si les dashboards deviennent lents (improbable en mono-utilisateur : SQLite tient des millions de lignes sans effort).
- Option interop : nommer les métriques selon les schémas [Open mHealth](https://www.openmhealth.org/).

### 6.3 Sync mono-utilisateur multi-appareils (Mac + PWA)
Par complexité croissante :
1. **Rien** : le Mac est le hub, la PWA lit un export. Le plus sain tant qu'un seul appareil écrit.
2. **Litestream** : réplication continue du fichier SQLite vers S3/objet — sauvegarde + restauration, pas de multi-écriture. ([litestream.io](https://litestream.io/))
3. **Turso / libSQL embedded replicas** : réplique locale + primaire cloud, free tier généreux (9 Go), sync bidirectionnelle — le bon choix si la PWA doit écrire aussi. ([turso.tech](https://turso.tech/), [Turso Sync](https://turso.tech/blog/introducing-databases-anywhere-with-turso-sync))
4. **cr-sqlite** (CRDT dans SQLite) : fusion sans conflit multi-écrivains, mais extension à charger — friction avec tauri-plugin-sql. Overkill ici.

### 6.4 OAuth dans Tauri (transversal à Oura/Whoop/Fitbit/Withings/Google)
Pattern standard 2025 : ouvrir le navigateur système sur l'URL d'autorisation → **[`tauri-plugin-oauth`](https://github.com/FabianLars/tauri-plugin-oauth)** monte un serveur localhost éphémère qui capte le redirect (requis par Google, accepté par tous les autres cités) → échange du code côté Rust → tokens chiffrés dans le keychain (plugin `stronghold` ou `keyring` Rust) plutôt qu'en clair dans SQLite. Utiliser PKCE quand supporté (Fitbit, Google) pour éviter d'embarquer un client_secret. Alternative : `tauri-plugin-deep-link` pour les providers acceptant les schémas custom.

---

## Plan d'attaque suggéré (effort croissant, valeur décroissante par euro)
1. **ActivityWatch** (gratuit, local, 1 journée de dev) — corrélation Pomodoro ↔ fenêtre active.
2. **ICS Google Calendar pollé** (gratuit, quelques heures) — prévu vs réel.
3. **Open Food Facts + estimation Claude** (quasi gratuit) — onglet prise de masse.
4. **Withings** si achat de balance envisagé — supprime la saisie du poids.
5. **Oura** (ou Fitbit en budget serré) pour sommeil/HRV — le meilleur ratio friction/donnée des wearables.
6. **Health Auto Export → serveur local Tauri** si Apple Watch — la seule passerelle iPhone→desktop fiable.
7. Éviter : Garmin officiel (fermé), Terra/Spike (B2B), HealthKit natif macOS (inexistant), webhooks (besoin d'URL publique).