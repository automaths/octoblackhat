# Recherche agrégation données santé

*Rapport d'agent récupéré du transcript de la session b357e583 (2026-07-26), perdue au crash.*

# Écosystème technique d'agrégation de données de santé — état 2025-2026

Rapport pour un cas d'usage précis : app perso Tauri (Rust) + React + SQLite, ingestion programmatique de données santé/sport pour corrélation avec la productivité (Pomodoros), macOS + iPhone ou Android.

---

## 1. Apple Health / HealthKit (iPhone)

**Fait structurant : il n'existe AUCUNE API cloud Apple Health.** Les données vivent sur l'iPhone (et se synchronisent chiffrées de bout en bout via iCloud — Apple ne peut pas les déchiffrer). HealthKit n'existe pas non plus sur macOS : le framework est limité à iOS/iPadOS/watchOS/visionOS ([confirmation forum dev Apple](https://developer.apple.com/forums/thread/94937), [thread récent](https://developer.apple.com/forums/thread/798780)). Toute stratégie passe donc par l'iPhone lui-même. Les 5 voies de sortie :

### a) Export XML natif (Réglages Santé → « Exporter toutes les données »)
- Produit un `export.zip` contenant `export.xml` (95 %+ du poids), `export_cda.xml` (format CDA clinique), et `workout-routes/*.gpx`.
- Structure : élément racine `<HealthData>`, puis des millions d'éléments `<Record type="HKQuantityTypeIdentifierHeartRate" sourceName="..." unit="count/min" startDate="..." endDate="..." value="72"/>`, plus `<Workout>`, `<ActivitySummary>`, etc. Format non documenté officiellement mais stable ([analyse du format](https://www.aihealthexport.com/guides/apple-health-xml-format), [étude détaillée tdda.info](https://www.tdda.info/in-defence-of-xml-exporting-and-analysing-apple-health-data)).
- **Taille : 200 Mo à 2 Go** pour plusieurs années — il faut un parseur streaming (en Rust : `quick-xml`), pas un DOM.
- Coût : 0 €. Limite : manuel, pas d'incrémental. Bon pour le backfill historique initial, inutilisable pour du quotidien.

### b) Health Auto Export (la voie royale pour l'automatisation) — RECOMMANDÉE
- App iOS « Health Auto Export - JSON+CSV » ([App Store](https://apps.apple.com/us/app/health-auto-export-json-csv/id1115567069), [doc GitHub](https://github.com/Lybron/health-auto-export), [doc REST API officielle](https://help.healthyapps.dev/en/health-auto-export/automations/rest-api/)).
- **Automations « REST API » : POST HTTP en JSON (ou CSV) vers n'importe quel endpoint**, avec headers custom (auth), batching pour gros payloads, headers `automation-id`, `automation-period`, etc. 150+ métriques. Intervalle configurable.
- La fonctionnalité REST API/automations est **Premium** (in-app : de l'ordre de quelques €/mois ou ~25 €/an, ou achat lifetime — tiers Free/Basic/Premium, à vérifier in-app, le prix a évolué).
- **Limites iOS à connaître** : les données Health sont inaccessibles téléphone verrouillé ; les automations en arrière-plan dépendent du Background App Refresh et sont limitées (~30 s par tâche). En pratique : sync fiable plusieurs fois/jour, pas du temps réel. Exemple de pipeline complet iPhone → FastAPI → Postgres : [ladvien.com](https://ladvien.com/syncing-apple-health-kit-data-postgres/).

### c) Simple Health Export CSV (Eric Wolter)
- Gratuit avec IAP, export CSV manuel de toutes les quantités HealthKit ([App Store](https://apps.apple.com/us/app/simple-health-export-csv/id1535380115), [site](https://www.ericwolter.com/projects/apple-health-export/)). Bien pour des extractions ponctuelles, pas d'automatisation.

### d) Base SQLite `healthdb_secure.sqlite` via backup chiffré
- La vraie base est dans `/HealthDomain/Health/` du backup iTunes/Finder : `healthdb.sqlite` + `healthdb_secure.sqlite` (tables `samples`, `quantity_samples`, `workouts`, etc.). **Présente uniquement dans les backups chiffrés par mot de passe** (les backups non chiffrés excluent Health) ([Elcomsoft](https://blog.elcomsoft.com/2019/01/securing-and-extracting-health-data-apple-health-vs-google-fit/), [DFIR Review](https://dfir.pubpub.org/pub/xqvcn3hj)).
- Faisable sans jailbreak sur macOS : backup chiffré local (Finder ou `idevicebackup2` de libimobiledevice) → déchiffrement (iMazing, ou lib open source de déchiffrement de backup iOS) → lecture rusqlite. Le projet [christophhagen/HealthDB](https://github.com/christophhagen/HealthDB) documente le schéma. Certains champs (HRV beat-to-beat) sont en blobs binaires ([thread](https://developer.apple.com/forums/thread/725411)). **Verdict : fragile, schéma non documenté, lourd à automatiser — voie de dernier recours ou forensique.**

### e) App Swift/HealthKit maison (ou plugin Tauri iOS)
- Doc : [Reading data from HealthKit](https://developer.apple.com/documentation/healthkit/reading-data-from-healthkit), [Configuring HealthKit access](https://developer.apple.com/documentation/xcode/configuring-healthkit-access).
- Nécessite Xcode + un Mac. **Le compte développeur gratuit (Personal Team) suffit pour installer sur SON iPhone** : l'entitlement HealthKit de base ne requiert pas le compte payant, mais l'app expire au bout de 7 jours et doit être re-signée (max 3 apps). Le compte à 99 $/an n'est nécessaire que pour TestFlight/App Store ou une provision d'un an. `HKObserverQuery` + `HKAnchoredObjectQuery` permettent du quasi-temps-réel avec background delivery.
- Variante Tauri : Tauri 2 supporte iOS ; on peut écrire un plugin Swift HealthKit pour une app compagnon Tauri iOS — mais c'est l'option la plus coûteuse en effort.

**Sur macOS même** : rien nativement. Le Mac ne reçoit pas les données Health (pas d'app Santé sur macOS avant, et même avec iPhone Mirroring les données HealthKit ne sont pas exposées aux apps). D'où la stratégie : l'iPhone POST vers le Mac (Health Auto Export → serveur HTTP local dans Tauri).

---

## 2. Google Health Connect (Android)

- **Google Fit APIs (dont la REST API cloud) : inscriptions fermées depuis le 1er mai 2024 ; l'arrêt, initialement annoncé pour mi-2025, est officiellement « supporté jusqu'à fin 2026 »** — pas de jour exact publié ([guide de migration officiel](https://developer.android.com/health-and-fitness/health-connect/migration/fit), [FAQ migration](https://developer.android.com/health-and-fitness/health-connect/migration/fit/faq), [developers.google.com/fit](https://developers.google.com/fit)).
- **Health Connect est le remplaçant, et c'est une API 100 % on-device : PAS d'API cloud — confirmé.** C'est un datastore local Android (intégré à Android 14+) où Samsung Health, Fitbit, Google Fit, Garmin, etc. écrivent. Doc : [developer.android.com/health-and-fitness/health-connect](https://developer.android.com/health-and-fitness/health-connect).
- Modèle : SDK Jetpack (`androidx.health.connect`), permissions granulaires par type de données déclarées dans le manifest + consentement UI. Lecture en arrière-plan possible (permission dédiée), historique limité à 30 jours par défaut (permission `READ_HEALTH_DATA_HISTORY` pour plus).
- **Pour exporter vers un backend perso** : il faut une app Android qui lit Health Connect et upload — pattern officiel documenté : [Synchronize data](https://developer.android.com/health-and-fitness/health-connect/sync-data) — avec **change tokens** pour la sync incrémentale et WorkManager pour la fiabilité.
- Alternative sans coder d'app complète : Health Connect propose désormais un **export/backup automatique planifié (quotidien/hebdo/mensuel) en ZIP chiffré vers Google Drive ou autre stockage** ; et des projets comme [HealthConnectExports](https://github.com/angeloanan/HealthConnectExports) automatisent l'extraction. Effort minimal : app compagnon Android minimaliste (Kotlin, ~200 lignes) qui POST en JSON vers votre endpoint Tauri.
- Coût : 0 €, ouvert aux particuliers (pour publier sur le Play Store avec permissions Health il y a une déclaration/validation, mais pour un APK perso sideloadé : rien).

---

## 3. Garmin

### Voie officielle : Garmin Connect Developer Program
- Portail : [developer.garmin.com/gc-developer-program](https://developer.garmin.com/gc-developer-program/). Cinq APIs : **Health API** (métriques 24/7 : pas, FC, sommeil, stress, respiration, body battery, HRV — JSON, [doc](https://developer.garmin.com/gc-developer-program/health-api/)), **Activity API** (fichiers FIT des séances), **Training API** (push de plans d'entraînement), Courses, Women's Health.
- Modèle : OAuth (passé d'OAuth1 à OAuth2 PKCE en 2024-25), architecture **push (webhooks « ping/pull »)** — Garmin vous notifie, pas de polling libre.
- **Accès : « available for enterprise use » — officiellement réservé aux entreprises**, formulaire de candidature, réponse sous ~2 jours ouvrés, **gratuit** (« no licensing or maintenance fees »), seules certaines métriques commerciales (beat-to-beat/HRV brute) impliquent une licence payante ([FAQ officielle](https://developer.garmin.com/gc-developer-program/program-faq/)). En pratique des indépendants avec un « projet » sérieux ont parfois été acceptés, mais un particulier pour usage perso n'est pas la cible et peut être refusé.

### Voies non officielles (état mi-2026 — ATTENTION, ça a bougé)
- **[garth](https://github.com/matin/garth) (matin/garth) est officiellement DÉPRÉCIÉ depuis fin mars 2026** : Garmin a durci sa protection Cloudflare avec du fingerprinting TLS en mars 2026, cassant l'impersonation de l'app mobile (401 massifs signalés le 17 mars 2026).
- **[python-garminconnect](https://github.com/cyberjunky/python-garminconnect) (cyberjunky) a survécu** en reconstruisant son login sur `curl_cffi` (impersonation TLS de l'app Android officielle). Fonctionne mi-2026, mais c'est une course aux armements : risque de casse à tout moment, et violation probable des ToS Garmin (risque théorique de ban de compte, jamais observé massivement).
- **[GarminDB](https://github.com/tcgoetz/GarminDB) (tcgoetz — pas broiedavid)** : télécharge et stocke tout dans SQLite (parfait pour votre stack !), dépend du même écosystème d'auth ([discussion sur le forum Garmin](https://forums.garmin.com/developer/fit-sdk/f/discussion/420971/garmindb-tcgoetz-github-project-an-option-for-offline-processing)).
- **Export FIT direct : la voie robuste à 0 risque.** Les montres Garmin montent en USB mass storage (`/GARMIN/Activity/*.fit`) — copie directe des FIT. Plus : export GDPR complet depuis Garmin Connect (demande de données), et export manuel par activité (FIT/TCX/GPX) depuis le site. Les FIT contiennent aussi monitoring 24/7 (`/GARMIN/Monitor/`) : pas, FC, stress, sommeil.

---

## 4. Polar — le bon élève

- **Polar AccessLink API v4 : ouverte, self-serve, GRATUITE, y compris pour les particuliers.** Compte Polar Flow gratuit → enregistrement développeur sur [admin.polaraccesslink.com](https://admin.polaraccesslink.com), pas de période d'approbation. Doc : [polar.com/accesslink-api](https://www.polar.com/accesslink-api/) / [API v4](https://www.polar.com/polar-api-v4/), [annonce](https://www.polar.com/blog/introducing-polar-open-accesslink-api/).
- OAuth2 authorization code. Données : entraînements (dont FIT), activité quotidienne, sommeil, Nightly Recharge, HRV nocturne, SleepWise.
- Rate limits : dynamiques, par client ID, fenêtres 15 min + 24 h, **échelle avec le nombre d'utilisateurs enregistrés** — largement suffisant pour 1 utilisateur.
- Polar Flow : export manuel par session (TCX/CSV/GPX) + export GDPR complet. **Polar Team Pro API** : réservé au produit Team Pro (sport co, commercial) — hors sujet ici.

---

## 5. Suunto

- Rachetée par le chinois **Liesheng en 2022** ([Amer Sports](https://www.amersports.com/newsroom/amer-sports-develops-its-brand-portfolio-divests-suunto-to-liesheng/)) ; opérations toujours à Vantaa, Finlande.
- API sur [apizone.suunto.com](https://apizone.suunto.com/) (Azure API Management) : OAuth2, livre des **fichiers FIT**, gratuite… mais **« We currently don't offer the API access for personal use »** — partenaires entreprises uniquement, candidature via le [partner program](https://www.suunto.com/partners/welcome-partners/), sélection sur critères business.
- Pour un particulier : export FIT/GPX manuel depuis l'app Suunto, ou passer par la synchro Suunto → Strava/Health Connect. Statut 2026 : le programme partenaire fonctionne toujours mais reste fermé aux individus.

---

## 6. Les autres APIs cloud

### WHOOP (API v2, 2025)
- [developer.whoop.com](https://developer.whoop.com/docs/introduction/) — **ouvert aux particuliers, gratuit, mais il faut un abonnement WHOOP actif** (le hardware est par abonnement de toute façon). OAuth2, jusqu'à 5 apps par compte dev.
- v2 lancée 2025 (cycles, recovery, sleep, workouts, body measurements) ; **webhooks v1 supprimés, webhooks v2 opérationnels** ([changelog](https://developer.whoop.com/docs/api-changelog/)). Rate limits : **100 req/min, 10 000 req/jour** par client, headers `X-RateLimit-*` ([doc](https://developer.whoop.com/docs/developing/rate-limiting/)). Excellent citoyen API pour usage perso.

### Oura (API v2)
- [Doc officielle](https://cloud.ouraring.com/docs/) / [référence v2](https://api.ouraring.com/v2/docs). API gratuite (avec l'abonnement Oura membership lié à la bague).
- **CHANGEMENT MAJEUR : les Personal Access Tokens ont été dépréciés en décembre 2025** — plus de création de nouveaux PAT, les intégrations doivent passer en **OAuth2 uniquement** (server-side avec refresh tokens, ou client-side avec tokens 30 jours). La [page d'authentification officielle](https://cloud.ouraring.com/docs/authentication) ne mentionne plus que OAuth2. Les PAT existants fonctionnent pendant une période de transition. Rate limit v2 : ~5000 req/5 min. Pour un usage perso il faut donc enregistrer une app OAuth2 (self-serve, gratuit) — plus lourd qu'avant mais faisable.

### Withings
- [developer.withings.com](https://developer.withings.com/) — **portail public self-serve, gratuit, usage perso OK**. OAuth2 (avec des particularités : endpoint `requesttoken`, access tokens 3 h, refresh tokens à usage unique — gérer la rotation soigneusement). [Guide OAuth](https://developer.withings.com/developer-guide/v3/integration-guide/advanced-research-api/get-access/oauth-web-flow/), [API reference](https://developer.withings.com/api-reference/), [plans](https://developer.withings.com/developer-guide/v3/withings-solutions/withings-api-plans/).
- Tier gratuit : **120 req/min, jusqu'à 5000 utilisateurs** — au-delà, plan Enterprise. Balances, tensiomètres, montres, sommeil. Webhooks (« notifications ») disponibles. Très bon choix pour balance connectée.

### Fitbit
- **En pleine migration forcée : la Fitbit Web API legacy sera décommissionnée en septembre 2026**, remplacée par la nouvelle **Google Health API** ([developers.google.com/health](https://developers.google.com/health), [annonce Fitbit](https://community.fitbit.com/t5/Web-API-Development/Introducing-the-next-phase-of-the-Fitbit-Web-API/td-p/5821061), [analyse Sahha](https://sahha.ai/blog/fitbit-api-sunset-migration/)).
- Google Health API : cloud, couvre Fitbit + Pixel Watch, OAuth **Google** 2.0 (les tokens Fitbit ne migrent pas → re-consentement obligatoire), 120+ endpoints legacy réduits à ~31 data types, HTTP + gRPC + webhooks, ouverte aux nouveaux développeurs (lancement nouvelles intégrations ~fin mai 2026). Gratuit via console Google. **Si vous démarrez en 2026 : ciblez directement Google Health API, pas l'API legacy.**

### Strava
- Rate limits par défaut : **200 req/15 min et 2000/jour** (dont 100/15 min et 1000/jour hors upload), reset aux quarts d'heure et minuit UTC, headers `X-RateLimit-*` ([doc officielle](https://developers.strava.com/docs/rate-limits/)).
- **Novembre 2024** ([annonce officielle](https://press.strava.com/articles/updates-to-stravas-api-agreement)) : une app tierce ne peut afficher les données d'un athlète **qu'à cet athlète lui-même** ; **interdiction totale d'utiliser les données de l'API pour entraîner des modèles IA** (l'inférence pure reste une zone grise non tranchée publiquement — [thread communautaire mai 2026](https://communityhub.strava.com/developers-api-7/ai-inference-with-strava-data-is-it-prohibited-under-the-new-api-agreement-13256)).
- **2026, nouveau tour de vis : depuis le 1er juin 2026 (30 juin pour les développeurs existants), l'accès API exige un abonnement Strava payant (~11,99 $/mois)** — par développeur ; les gros partenaires ont un « Extended Access Tier » ([analyse détaillée](https://appsforstrava.com/blog/strava-developer-program-changes-2026/)). Pour votre usage perso (vos propres données), ça marche mais ce n'est plus gratuit si vous n'êtes pas déjà abonné. Strava reste surtout intéressant comme **hub d'agrégation** (Garmin/Suunto/Polar/Wahoo y poussent tout) — mais l'export bulk GDPR (settings → « Download or Delete Your Account ») reste gratuit et donne tous vos FIT/GPX originaux.

---

## 7. Open source / auto-hébergé

- **[Gadgetbridge](https://gadgetbridge.org)** (Android, F-Droid) : remplace l'app constructeur, **zéro cloud**. Supporte Pebble, Mi Band/Amazfit (Huami), Xiaomi, Huawei/Honor, Fossil Hybrid, Colmi (bagues), et depuis 2024 de **nombreuses Garmin**. **Auto-export périodique de la base SQLite** (fichier `Gadgetbridge` dans `Android/data/nodomain.freeyourgadget/files/`) — directement exploitable par votre app ([doc data management](https://gadgetbridge.org/internals/development/data-management/), [wiki export](https://codeberg.org/Freeyourgadget/Gadgetbridge/wiki/Data-Export-Import-Merging-Processing)). Combo idéal : auto-export → Syncthing → Mac → ingestion rusqlite.
- **[openScale](https://github.com/oliexdev/openScale)** : balances Bluetooth BIA (Xiaomi, Sanitas, Beurer…), export CSV, Android.
- **Home Assistant** : intégrations officielles Withings, Fitbit ; intégrations communautaires Garmin Connect, Oura ; et le pattern [iOS/Android fitness data → HA](https://community.home-assistant.io/t/getting-your-android-ios-fitness-data-into-ha/369895) (souvent via… Health Auto Export). Pipeline classique [HA → InfluxDB → Grafana](https://www.influxdata.com/blog/how-integrate-gafana-home-assistant/), et [Apple Health → InfluxDB → Grafana](https://community.home-assistant.io/t/integrate-apple-health-data-with-influxdb-and-grafana/507995).
- **[FitTrackee](https://pypi.org/project/fittrackee)** : tracker d'activités self-hosted (ingestion GPX/FIT, Python) ; **[wger](https://wger.de)** : musculation/nutrition self-hosted avec REST API. Liste complète : [awesome-selfhosted / Health and Fitness](https://awesome-selfhosted.net/tags/health-and-fitness.html).
- **Open Wearables** ([openwearables.io](https://openwearables.io)) : alternative **MIT, self-hosted** aux agrégateurs commerciaux (connecteurs Polar, Whoop, Oura… sans frais par utilisateur) — jeune mais pertinent pour vous.
- **Agrégateurs commerciaux** — à écarter pour un particulier : **Terra** ([tryterra.co/pricing](https://tryterra.co/pricing)) : **pas de tier gratuit**, 399-499 $/mois (100 000 crédits) ; **Vital → renommé Junction** : 0,50 $/utilisateur/mois avec minimum 300 $/mois ; **Spike** ([spikeapi.com](https://spikeapi.com)) : 99-189 $/mois. Tous B2B.

---

## 8. Formats / standards

- **FIT** : format binaire de référence (Garmin/ANT). SDK officiel gratuit : [developer.garmin.com/fit](https://developer.garmin.com/fit/overview/). Records typés (sessions, laps, records 1 Hz, monitoring 24/7, HRV). C'est LE format pivot sport.
- **TCX** : XML Garmin (Training Center), plus verbeux, encore exporté partout. **GPX 1.1** : traces GPS pures + extensions (FC, cadence).
- **Open mHealth** ([openmhealth.org](https://www.openmhealth.org/documentation/#/schema-docs/schema-library)) : schémas JSON normalisés pour données mobiles de santé, devenu standard **IEEE 1752.1** (sommeil, activité physique). Bon modèle pour concevoir votre schéma SQLite interne.
- **HL7 FHIR** ([hl7.org/fhir](https://hl7.org/fhir/)) : R4/R5, ressources `Observation`, standard des données médicales/cliniques ; Apple Health Records l'utilise (le `export_cda.xml` d'Apple est du CDA, l'ancêtre). Surdimensionné pour du sport/productivité perso, pertinent seulement si données cliniques.

---

## 9. Rust / Tauri : les briques concrètes

- **[fitparser](https://crates.io/crates/fitparser)** ([stadelmanma/fitparse-rs](https://github.com/stadelmanma/fitparse-rs)) : LE crate FIT de référence, sérialisation serde, basé sur le FIT SDK. Alternatives : [fit-rust](https://crates.io/crates/fit-rust) (lecture/écriture/merge), [fit_file](https://lib.rs/crates/fit_file), [fit2gpx](https://crates.io/crates/fit2gpx).
- `gpx` (crate mature), `tcx`, **`quick-xml`** (parsing streaming de l'export.xml Apple de 1 Go), `rusqlite` (votre SQLite + lecture des bases Gadgetbridge/healthdb), `axum` ou `tiny_http` embarqué dans le process Tauri pour recevoir des webhooks, `oauth2` crate pour les flows Polar/Withings/Whoop/Oura.
- **Comment une app Tauri macOS « lit » Apple Health** : elle ne peut pas directement (pas de HealthKit sur macOS). Trois patterns réalistes : (1) **serveur HTTP local dans le backend Rust de Tauri** (axum sur le LAN ou via Tailscale) recevant les POST JSON de Health Auto Export depuis l'iPhone — le plus simple et robuste ; (2) import drag-and-drop du `export.zip` Apple pour le backfill historique (quick-xml streaming) ; (3) app compagnon Tauri 2 iOS avec plugin Swift HealthKit (effort élevé, compte dev gratuit suffisant pour usage perso avec re-signature 7 jours).

---

## Synthèse décisionnelle (coût / effort)

| Situation | Voie recommandée | Coût | Effort |
|---|---|---|---|
| **iPhone (+ Apple Watch)** | Health Auto Export Premium → POST JSON → endpoint axum dans Tauri → SQLite ; backfill via export.xml | ~25 €/an | Faible (1-2 jours) |
| **Android** | Mini-app Kotlin lisant Health Connect (change tokens + WorkManager) → POST vers Tauri ; ou export ZIP planifié Health Connect | 0 € | Moyen (2-4 jours) |
| **Montre Garmin** | python-garminconnect (assumé fragile) OU copie USB des .FIT + fitparser (robuste) ; API officielle seulement si vous avez une structure | 0 € | Faible-moyen |
| **Polar** | AccessLink API officielle, self-serve, gratuite | 0 € | Faible |
| **Whoop / Oura / Withings** | APIs officielles OAuth2, gratuites, ouvertes aux particuliers (Oura : OAuth2 obligatoire, PAT morts depuis déc. 2025) | 0 € | Faible |
| **Fitbit** | Attendre/cibler la Google Health API (legacy morte en sept. 2026) | 0 € | Moyen |
| **Suunto** | Pas d'API perso → export FIT manuel ou relais via Strava/Health Connect | 0 € | Faible |
| **Strava comme hub** | Possible mais abonnement 11,99 $/mois requis depuis juin 2026 + restrictions IA | ~144 $/an | Faible |
| **Montre cheap (Amazfit/Colmi…)** | Gadgetbridge + auto-export SQLite + Syncthing | 0 € | Faible |

**Architecture cible suggérée** : Tauri backend Rust = un serveur d'ingestion (axum) + des parseurs (fitparser, quick-xml, gpx) + des clients OAuth2 pour les APIs cloud ouvertes (Polar/Withings/Whoop/Oura), tout convergeant vers un schéma SQLite inspiré d'Open mHealth (timestamp début/fin, type, valeur, unité, source, device) — exactement la forme qu'il faut pour joindre avec vos Pomodoros par fenêtre temporelle.

Sources principales : [developer.garmin.com](https://developer.garmin.com/gc-developer-program/), [polar.com/accesslink-api](https://www.polar.com/accesslink-api/), [developer.whoop.com](https://developer.whoop.com/docs/introduction/), [cloud.ouraring.com/docs](https://cloud.ouraring.com/docs/authentication), [developer.withings.com](https://developer.withings.com/), [developers.strava.com/docs/rate-limits](https://developers.strava.com/docs/rate-limits/), [press.strava.com](https://press.strava.com/articles/updates-to-stravas-api-agreement), [developer.android.com/health-and-fitness/health-connect](https://developer.android.com/health-and-fitness/health-connect), [developers.google.com/health](https://developers.google.com/health), [apizone.suunto.com](https://apizone.suunto.com/), [help.healthyapps.dev](https://help.healthyapps.dev/en/health-auto-export/automations/rest-api/), [github.com/Lybron/health-auto-export](https://github.com/Lybron/health-auto-export), [gadgetbridge.org](https://gadgetbridge.org/internals/development/data-management/), [tryterra.co/pricing](https://tryterra.co/pricing), [github.com/cyberjunky/python-garminconnect](https://github.com/cyberjunky/python-garminconnect), [github.com/matin/garth](https://github.com/matin/garth), [crates.io/crates/fitparser](https://crates.io/crates/fitparser), [developer.apple.com/documentation/healthkit](https://developer.apple.com/documentation/healthkit/reading-data-from-healthkit).