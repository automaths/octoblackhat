# Synthèse 3 — Plan d'intégration technique OctoForty

*Produite le 2026-07-26 à partir du corpus récupéré.*

# Plan d'intégration technique — OctoForty × données de tracking

*Rapport basé sur le corpus `recherche_lifestyle_2026-07-26/` et la lecture du code d'OctoForty. Aucune recherche web.*

---

## 1. État des lieux

### 1.1 Ce qu'OctoForty capture déjà et qui a une valeur réelle selon le corpus

| Ce que l'app fait | Ce que dit le corpus | Verdict |
|---|---|---|
| **Le suivi de progression lui-même** (radar hebdo, compteurs, snapshots) | Harkin 2016, méta-analyse 138 études / ~20 000 participants : effet moyen-à-fort du monitoring de progrès sur l'atteinte d'objectifs, renforcé quand le progrès est enregistré physiquement `[A]` | **L'app est en soi l'intervention la mieux étayée du dossier.** Elle bat tous les capteurs |
| **KPIs chiffrés hebdo** (250 appels, sous-cible 50/jour, 5 RDV) — `radarTypes.ts:43-58` | Locke & Latham, goal-setting theory `[A]` : « objectifs spécifiques + difficiles ». Et l'appariement volume (appels) ↔ qualité (RDV) est exactement la parade documentée à la loi de Goodhart | **Garder tel quel.** C'est déjà la bonne forme |
| **Cadence hebdomadaire** (`applyWeekPrep`, snapshots, `weekStartOf`) | 7 jours est le plus petit intervalle où les patterns deviennent visibles ; la revue hebdo réduit les tâches inachevées et la rumination (effet Zeigarnik) `[B]` | **Bonne granularité.** Ne jamais descendre au quotidien pour les métriques physiologiques |
| **Focus subjectif 1-5 par attribution** + note libre — `radarTypes.ts:30-33` | Saw 2016 `[MA, 56 études]` : *« Subjective measures reflected acute and chronic training loads with superior sensitivity and consistency than objective measures. »* Et la règle anti-friction : tout ce qui dépasse 10 s/jour de saisie sera abandonné | **La donnée la plus précieuse de l'app.** Le corpus dit explicitement que le subjectif bat l'objectif en sensibilité |
| **Skip rate** — `RadarStatsPanel.tsx:62-91` | Lally 2010 / « never miss twice » : le monitoring marche, la rupture consécutive est le vrai danger | Bonne métrique, mais mal cadrée (voir angles morts) |
| **Poids + notes de repas** — `massGain.ts` | Kuikman 2022 : chez l'athlète en sous-performance, ce qui bouge c'est masse grasse, métabolisme de repos, leptine — **cortisol et testostérone inchangés**. « Votre garde-fou le plus important est le poids hebdomadaire à jeun » | **Le poids est le garde-fou n°1 du profil 65 kg × 9 séances.** Il est déjà dans l'app |
| **Attribution par catégorie sport/sommeil** sur le nœud Santé | Sommeil total sur 24 h = la variable qui prédit tout (Mollicone 2008, n=90, 18 régimes) | La brique existe : les 13 P « sommeil » sont déjà comptés |

**En résumé : l'app capture déjà, sans le savoir, les quatre choses au meilleur niveau de preuve du dossier** — le monitoring lui-même, des objectifs spécifiques, une cadence hebdo, et une mesure subjective quotidienne à coût de saisie quasi nul. Tout ce qui suit n'est que du raffinement à la marge.

### 1.2 Les angles morts

**A. Le temps est perdu au moment de l'attribution — c'est le trou structurel n°1.**

`dispatch()` (`src/components/RadarAttributionPanel.tsx:49-98`) distribue les slots en attente **dans l'ordre chronologique, selon l'ordre d'insertion des buckets dans la `Map`**. Concrètement : « 3 P Octoscraper, 2 P Octolead » attribue les 3 premiers slots chronologiques à Octoscraper et les 2 suivants à Octolead — **indépendamment de ce qui s'est réellement passé quand**. Et l'attribution stockée ne garde que `slot_id` + `attributed_at` (= l'instant du commit, pas celui du travail) : `radarTypes.ts:21-39`.

Conséquences :
- `getNodeWorklog` (`useRadarState.ts:293-317`) groupe par `attributed_at|note|focus|category`, c'est-à-dire **par lot de saisie, pas par plage horaire**. La date affichée dans le worklog est celle du clic.
- Impossible aujourd'hui de répondre à « à quelle heure suis-je le plus en flow ? », « quel créneau convertit le mieux les appels ? », « combien de fragments dans ma journée ? » — pourtant les métriques #2 (time-to-first-deep-block), #3 (ratio maker/manager, nombre de fragments) et le taux de conversion appels→RDV par créneau du rapport routines.
- **Bonne nouvelle décisive** : `slot_id` **est** un horodatage. `formatId()` (`planning.ts:98-100`) produit `YYYY-MM-DDTHH:MM` en heure locale. La fenêtre réelle de chaque slot est donc reconstructible exactement, sans migration de données. C'est ce qui rend l'intégration ActivityWatch faisable sans refonte.

**B. Aucune distinction entre les deux régimes de blocs.** Le corpus est net : Pomodoro 30 min est excellent pour la prospection (tâche fragmentable, à activation difficile), mais **casse le flow sur le travail de conception**, pour lequel la littérature converge vers 60-90 min. `planning.ts` génère des blocs de 30 min indifférenciés pour « Société matin TT » (9 P d'affilée) comme pour « Prospection ». Le nom de session existe (`sessionLabel`) mais n'est pas exploité analytiquement.

**C. Pas de note de reprise.** Leroy (résidu attentionnel) `[B]` : écrire 1 min où on en est avant de lâcher une tâche inachevée réduit significativement le résidu. Le champ `note` existe déjà (`radarTypes.ts:30`) mais il est *descriptif* (« sur quoi exactement ? »), pas *prospectif*. C'est un ajout à coût nul.

**D. Le skip rate s'effondre en binaire.** Le corpus recommande explicitement « % de jours tenus sur 28 jours glissants » plutôt qu'un streak binaire — la démotivation après rupture est documentée. Le calcul actuel est intra-semaine seulement, réinitialisé à chaque `applyWeekPrep`.

**E. Aucune donnée physiologique, et aucune agrégation du sommeil sur 24 h.** Les 13 P « sommeil » sont comptés en Pomodoros théoriques du planning, pas en sommeil réel. Or le corpus insiste : « tes dashboards afficheront 4 h si tu n'agrèges pas explicitement les blocs + la sieste ».

**F. Le planning est en v6, le rythme réel en v9-ter.** Tous les slots générés (lever 01:00, coucher 18:30) ne correspondent plus au rythme 21:00–01:00 / 01:00–04:00 / 04:00–06:00. **Ce point conditionne tout le reste** : brancher ActivityWatch sur des fenêtres horaires fausses produit des données objectives sur des créneaux où rien n'était planifié. Voir §4, étape 0.

**G. Angle mort assumé, pas à combler** : pas de charge d'entraînement (sRPE), pas de séries dures/groupe musculaire. Le corpus les classe pourtant en tête (`sRPE r=0,74` ; volume : PP 100 % sur 67 études). Mais ils appartiennent à un carnet d'entraînement, pas à un radar de priorisation. Un tableur suffit — le corpus le dit littéralement.

---

## 2. Intégration ActivityWatch — le détail concret

### 2.0 État de départ, vérifié

```
curl http://localhost:5600/api/0/info   → rien
ls /Applications | grep -i activity     → rien
```

**ActivityWatch n'est pas installé sur cette machine.** Il n'y a donc **aucun historique** : la valeur ne commence à s'accumuler qu'au jour de l'installation, et il faut ~2 semaines avant que la comparaison focus objectif/subjectif ait le moindre sens. Étape 0 obligatoire : installer `ActivityWatch.app`, la laisser tourner (elle démarre `aw-server`, `aw-watcher-window`, `aw-watcher-afk`), et **accorder la permission Accessibilité** dans Réglages Système → Confidentialité — sans elle, `aw-watcher-window` remonte l'application mais **pas les titres de fenêtre**.

### 2.1 L'API réellement utile

Base : `http://localhost:5600/api/0/`, HTTP en clair, **zéro authentification**, doc Swagger servie en local sur `http://localhost:5600/api/`.

| Endpoint | Usage |
|---|---|
| `GET /api/0/info` | `{hostname, version, testing, device_id}` — sonde de disponibilité, et c'est **là qu'on récupère le `hostname`** nécessaire pour composer les ids de bucket |
| `GET /api/0/buckets/` (slash final) | Dictionnaire des buckets. Ids attendus : `aw-watcher-window_<hostname>`, `aw-watcher-afk_<hostname>`, éventuellement `aw-watcher-web-firefox_<hostname>` |
| `GET /api/0/buckets/{id}/events?start=<iso>&end=<iso>&limit=<n>` | Événements bruts. Voie simple, suffisante |
| `POST /api/0/query/` (slash final) | Langage de requête serveur : `{"query": ["...", "..."], "timeperiods": ["<start>/<end>"]}`. Permet de faire l'intersection fenêtre × non-AFK **côté serveur**, en une requête pour toute une journée |

Forme d'un événement (identique pour tous les buckets) :

```json
{ "id": 12345,
  "timestamp": "2026-07-26T02:15:00.000+02:00",
  "duration": 187.4,
  "data": { "app": "Code", "title": "useRadarState.ts — octoforty" } }
```

Le bucket AFK a `data: {"status": "not-afk"}` ou `"afk"`. `duration` est en **secondes flottantes**. Les événements **débordent** des bornes demandées : il faut les **rogner** sur la fenêtre du slot avant de sommer — piège classique qui gonfle les minutes.

Requête serveur recommandée (une par journée, `timeperiods` en ISO local avec offset) :

```
events   = query_bucket("aw-watcher-window_<host>");
not_afk  = query_bucket("aw-watcher-afk_<host>");
not_afk  = filter_keyvals(not_afk, "status", ["not-afk"]);
events   = filter_period_intersect(events, not_afk);
RETURN   = sort_by_timestamp(events);
```

On récupère la liste rognée sur les périodes actives, puis on la découpe soi-même en fenêtres de 30 min alignées sur les `slot_id`.

### 2.2 Le type TypeScript à ajouter

Dans `src/radarTypes.ts` — **aucune modification de `PomodoroAttribution` n'est nécessaire** : `slot_id` est déjà la clé de jointure et encode l'heure.

```ts
/** Mesure OBJECTIVE d'une fenêtre de Pomodoro, collectée depuis ActivityWatch.
 *  Une entrée par slot_id (même clé que PomodoroAttribution.slot_id).
 *  L'ABSENCE d'entrée signifie « pas mesuré » — ce n'est PAS un zéro.
 *  Aucun score composite n'est stocké : le corpus (mitigation orthosomnie #2)
 *  montre que c'est le score annoncé, pas la réalité, qui dégrade le ressenti. */
export type SlotActivity = {
  slot_id: string;
  /** Fenêtre réellement interrogée, en ISO UTC. Trace d'audit + robustesse DST. */
  window_start: string;
  window_end: string;
  /** Minutes non-AFK dans la fenêtre, 0-30. Le signal « le bloc a-t-il eu lieu ». */
  active_min: number;
  /** Nombre de bascules d'application. Opérationnalise le résidu attentionnel
   *  de Leroy : c'est la métrique la plus ACTIONNABLE des trois. */
  switches: number;
  /** Top 3 applications, en minutes décroissantes. Pas de titres de fenêtre. */
  top_apps: { app: string; min: number }[];
  /** Part du temps actif sur l'app dominante, 0-1. Proxy de mono-tâche. */
  top_share: number;
  collected_at: string;
  source: "activitywatch";
  /** Version du collecteur : permet de re-collecter si la logique change. */
  collector_version: 1;
};

/** Indexé par slot_id. Stocké dans kv_store sous "radar-slot-activity-v1". */
export type SlotActivityMap = Record<string, SlotActivity>;
```

**Ce qui est délibérément absent : un `focus_objectif: 1|2|3|4|5`.** Fabriquer un score composite pour le mettre en face du focus subjectif serait reproduire exactement ce que le corpus démonte (Readiness/Recovery/Sleep Score : « non validé, algorithmes non divulgués » ; et Gavriloff 2018 `[RCT n=63]` : un chiffre **factice** suffit à dégrader la cognition ressentie, d=0,79). Trois nombres bruts, chacun lisible séparément, chacun rattaché à une décision.

### 2.3 Où brancher ça — fichiers et points d'accroche précis

| Fichier | Action | Détail |
|---|---|---|
| **`src/radarTypes.ts`** | **Ajouter** `SlotActivity`, `SlotActivityMap` | Aucune modif des types existants |
| **`src/lib/activitywatch.ts`** *(nouveau, ~150 l.)* | Client AW isolé | `awInfo()` (sonde + hostname), `fetchDayEvents(dayStart, dayEnd)`, `bucketize(events, slots): SlotActivity[]` — le rognage et le comptage de bascules vivent ici, testables sans réseau |
| **`src/lib/slotTime.ts`** ou dans `planning.ts` *(~10 l.)* | `slotWindowFromId(id): {start: Date; end: Date}` | Parse `YYYY-MM-DDTHH:MM` → `new Date(y, m-1, d, h, mn)` + 30 min. Nécessaire parce que `getPomodoroSlots` (`planning.ts:109`) ne génère que la semaine courante, alors que les snapshots portent des `slot_id` plus anciens |
| **`src/hooks/useSlotActivity.ts`** *(nouveau, ~80 l.)* | `useTauriStore<SlotActivityMap>("radar-slot-activity-v1", {})` + `refresh(slots)` | Ne requête **que** les slots passés et non encore collectés. Les données AW du passé sont immuables → collecter une fois, jamais re-requêter. Déclenchement : à l'ouverture du panneau d'attribution + un bouton « ↻ Synchroniser » manuel. **Pas de `setInterval`** |
| **`src/hooks/useRadarState.ts`** | Exposer `slotActivity` dans le retour (~ligne 376) ; enrichir `getNodeWorklog` (`:293`) pour agréger `active_min` / `switches` sur les slots du groupe | Le hook reste le point unique du métier, conformément à sa docstring `:55-56` |
| **`src/components/RadarAttributionPanel.tsx`** | **Le vrai gain.** Dans `PoolSection` (`:110`), afficher au-dessus des buckets un bandeau « Observé » : par session (`s.sessionLabel`, déjà résumé par `summarize()` `:41`), le top des apps réellement actives | Transforme la saisie « de mémoire, 4 h après » en saisie assistée. C'est la seule modification qui change la qualité de la donnée *source* |
| **`src/components/RadarNodePanel.tsx`** (`:155-176`) | Ajouter deux colonnes au worklog à côté des ⚡ existants : `18/30 min actifs · 7 bascules` | Affichage discret, jamais un score |
| **`src/hooks/useDataIO.ts`** | **Exclure** `slotActivity` de l'export, ou n'exporter que les agrégats | Sans ça, un `octoforty-2026-07-26.json` transporte les noms d'apps hors de la machine |
| **`src-tauri/Cargo.toml` + `capabilities/default.json`** | Voir §2.4 | Le point de blocage le moins évident |

### 2.4 Les pièges, par ordre de probabilité de vous coûter une soirée

1. **CORS. C'est le premier mur.** Le webview Tauri sert l'app depuis `tauri://localhost` (prod) ou `http://localhost:5173` (dev, `tauri.conf.json`). Un `fetch` vers `http://localhost:5600` est **cross-origin** : `aw-server` doit explicitement autoriser l'origine (`cors` dans `aw-server.toml`), sinon le navigateur bloque la réponse. `"csp": null` dans la conf ne change rien — le CSP contrôle ce que *votre* page peut demander, pas ce qu'*AW* accepte de répondre.
   **Solution recommandée : ne pas faire la requête depuis le front.** Ajouter `tauri-plugin-http` (dep Rust + `@tauri-apps/plugin-http`, `.plugin(tauri_plugin_http::init())` dans `src-tauri/src/lib.rs`, permission `http:default` avec un scope `http://localhost:5600/*` dans `capabilities/default.json`). La requête part du process Rust : **pas de CORS, pas de preflight**, et le scope de capability documente exactement ce que l'app a le droit d'appeler. ~30 min. Actuellement les capabilities ne contiennent que `core:default` et `sql:default`.

2. **Confondre « 0 minute active » et « aw-server était éteint ».** Le piège le plus toxique du lot : une semaine où AW a crashé afficherait une semaine de zéro focus. D'où `SlotActivity` **absent** plutôt qu'à zéro, et une sonde `GET /api/0/info` avant toute collecte : si elle échoue, **ne rien écrire**. Corollaire : le Mac en veille ne produit aucun événement — indiscernable de « watcher mort ». Toujours afficher « non mesuré » et jamais « 0 % de focus ».

3. **La jointure slot → nœud est une fiction.** Rappel du §1.2.A : `dispatch()` répartit les slots par ordre chronologique et par ordre d'insertion des buckets. Donc `SlotActivity` est **vrai au niveau du slot** (la fenêtre horaire est réelle) mais **faux au niveau du nœud** (rien ne dit que le 3ᵉ slot de la matinée soit celui passé sur Octoscraper). Trois façons de vivre avec :
   - **Court terme (recommandé)** : n'exploiter les données objectives qu'**au niveau du slot et de la session**, jamais au niveau du nœud. « Sur la session Société matin de mardi : 7,2/9 P actifs, 14 bascules » — c'est exact et déjà actionnable.
   - **Moyen terme** : la fonction de pré-remplissage (§2.3) fait converger les deux — si AW propose l'attribution à partir des apps réellement actives, l'ordre cesse d'être arbitraire.
   - **À ne pas faire** : afficher un « focus objectif » par nœud sans corriger `dispatch()`. Ce serait un chiffre faux présenté comme mesuré.

4. **Le focus subjectif est saisi par *bucket*, pas par slot.** `BucketMeta` (`RadarAttributionPanel.tsx:18`) porte un seul `focus` et une seule `note` pour les N Pomodoros d'un bucket. La comparaison objectif/subjectif se fait donc entre « N slots » et « une note globale ». C'est acceptable — il faut juste **agréger l'objectif à la même granularité** (moyenne sur les N slots du groupe) et ne jamais prétendre à une comparaison slot par slot.

5. **Minuit et l'heure d'été.** Votre journée commence à 01:00 (v6) ou 21:00 (v9-ter) : la session nocturne 01:00–04:00 traverse le changement de date. Les `slot_id` sont en **heure murale locale**, les timestamps AW sont **absolus avec offset**. `new Date(y, m-1, d, h, mn)` fait la conversion correctement, y compris aux changements d'heure — mais requêter AW par « jour civil » découpe vos sessions en deux. **Requêter par plage de slots** (min/max des fenêtres à collecter), pas par jour.

6. **Titres de fenêtre = données sensibles.** Ils contiennent des noms de clients, des sujets de mail, des URLs. Tout reste local, mais l'export JSON (`useDataIO.ts:35-54`) est un fichier qui sort de la machine. `SlotActivity` ne stocke volontairement **que le nom d'application**, jamais le titre.

7. **La catégorisation d'AW n'est pas dans l'API.** Les règles de catégories (regex → « Work », « Media »…) vivent **côté client dans l'UI web** d'ActivityWatch, pas dans une table serveur interrogeable de façon stable. Il faut donc définir votre propre table de correspondance dans l'app — une petite constante `AW_APP_RULES: {match: RegExp; nodeId: string}[]` dans `src/lib/activitywatch.ts`. Une vingtaine de lignes, c'est ce qui permet le pré-remplissage.

8. **Sport et sommeil ne sont pas mesurables ainsi.** Les 13 P de sommeil et les P de piscine/muscu remonteront « aucune activité ». Ce n'est pas un bug : c'est la **confirmation négative** que vous n'étiez pas devant l'écran. Utile pour un seul contrôle — vérifier que le sommeil planifié n'a pas été mangé par du travail. Ne pas afficher de « focus » sur ces slots.

9. **Volume et stockage.** ~200 slots/semaine × ~250 octets ≈ 50 ko/semaine, ~2,5 Mo/an dans une **valeur JSON unique** de `kv_store` (le `useTauriStore` réécrit tout le blob à chaque `setValue`, `useTauriStore.ts:61-78`). À l'échelle de l'année ça passe, mais c'est le premier candidat à une vraie table SQLite (`slot_activity(slot_id TEXT PRIMARY KEY, ...)` via une migration `version: 2` dans `src-tauri/src/lib.rs`). Le corpus donne d'ailleurs le schéma cible (`metric_samples(metric, ts, value, source, raw)`, `INSERT OR REPLACE` pour l'idempotence) — **inutile de le faire maintenant**, mais c'est la sortie propre quand le blob devient gênant.

### 2.5 Volume de travail

| Lot | Contenu | Estimation |
|---|---|---|
| **0. Prérequis** | Installer ActivityWatch, permission Accessibilité, vérifier `/api/0/info` et les ids de bucket | **20 min** + 2 semaines d'accumulation avant toute lecture |
| **1. Plomberie** | `tauri-plugin-http` + capability + `lib/activitywatch.ts` + `slotWindowFromId` + `useSlotActivity` | **3-4 h** |
| **2. Affichage** | Worklog enrichi dans `RadarNodePanel`, ligne « session » dans le panneau d'attribution, bouton de synchro + état « non mesuré » | **2-3 h** |
| **3. Pré-remplissage** *(le vrai gain, séparable)* | Table `AW_APP_RULES` + proposition de répartition dans `RadarAttributionPanel` | **3-4 h**, plus de l'itération UX |

**Lots 1+2 : une journée pleine, conforme à l'estimation du corpus.** Lot 3 : une demi-journée de plus, à faire seulement après avoir vu 2 semaines de données réelles.

### 2.6 La question à laquelle cette intégration doit répondre — et sa règle d'arrêt

Le corpus est explicite : *« si une métrique n'a pas changé une décision en 4 semaines, la supprimer »*, et *« définir a priori quelle action une métrique va changer »*.

Posez donc l'hypothèse **avant** de coder, en N-of-1 :

> **H1** — Mon focus subjectif 1-5 est-il corrélé au nombre de bascules d'application ? Si oui (|r| > 0,5 sur ≥ 4 semaines), l'un des deux est redondant : je garde le subjectif (coût de saisie 2 s, et le corpus dit que le subjectif est plus sensible) et je désactive l'affichage objectif. Si non, l'objectif capture quelque chose que je ne perçois pas — et **c'est le nombre de bascules qui devient ma métrique**, parce que c'est la seule des trois sur laquelle j'ai une action directe (fermer Slack, téléphone hors de portée).
>
> **H2** — Mes sessions « Société » de 9 P d'affilée sont-elles réellement mono-tâches ? Si `top_share` s'effondre après le 4ᵉ P, le corpus donne la réponse toute faite : passer ce bloc en régime « deep » 60-90 min et arrêter de le fragmenter en Pomodoros de 30.

Les deux ont une réponse binaire et une décision associée. Ce sont les seules justifications de l'intégration.

---

## 3. Autres sources de données, classées par rapport valeur/effort

### Rang 1 — ICS secret de Google Calendar · valeur haute, effort très faible ✅

**Apport** : le prévu vs réel, et surtout le **nombre de fragments par jour** (Paul Graham, maker/manager : une réunion d'1 h en milieu d'après-midi = ~4 h d'interruption effective). Le corpus classe « 4 h en un bloc ≠ 4 h en 8 morceaux » parmi les métriques à plus forte valeur.
**Difficulté Tauri** : chaque agenda Google expose une URL `.ics` privée (Paramètres → adresse secrète iCal). Un `fetch` HTTPS + un parseur ICS. **Zéro OAuth, zéro compte développeur.** Quelques heures.
**Verdict** : **oui, si vous vivez dans votre agenda.** Réserve honnête : votre rythme est piloté par `planning.ts`, pas par Google Calendar — si l'agenda ne contient pas vos blocs réels, la comparaison prévu/réel n'a rien à comparer. **À conditionner à cette vérification**, sinon c'est du travail pour rien.

### Rang 2 — Withings (balance) · valeur haute, effort faible ✅

**Apport** : c'est **le garde-fou n°1 du corpus** pour un profil 65 kg × 9 séances/semaine. Kuikman 2022 : en sous-performance, la masse grasse, le métabolisme de repos et la leptine bougent, **le cortisol et la testostérone ne bougent pas** — le poids hebdo à jeun est le seul détecteur accessible d'une faible disponibilité énergétique. Et l'EA prédit le SWS (R²=0,448) et le REM (R²=0,425) chez le nageur d'élite : c'est le levier le plus actionnable de tout le dossier, et il croise directement votre point faible sommeil.
**Difficulté Tauri** : API publique self-serve gratuite, OAuth2 via `tauri-plugin-oauth` (serveur localhost éphémère). Particularités à ne pas rater : access tokens de 3 h et **refresh tokens à usage unique** — la rotation doit être gérée proprement ou vous vous déconnectez en boucle. Polling quotidien.
**Verdict** : **oui, mais l'ordre importe.** Le poids se saisit déjà à la main dans `massGain.ts` (`weight: number | null`). L'API ne fait que supprimer 5 s de friction — elle ne crée pas la donnée. **Achetez la balance d'abord, pesez-vous, et n'intégrez l'API que si la saisie manuelle décroche après 3 semaines.** ~½ journée le jour venu.

### Rang 3 — Withings Sleep Analyzer (tapis sous le matelas) · valeur moyenne-haute, effort faible ⚠️

**Apport** : le seul dispositif du corpus qui **enregistre nativement deux blocs de sommeil** là où les montres et bagues, conçues pour une nuit unique, les fusionnent ou en ignorent un. C'est un argument spécifique à votre biphasique, pas un argument générique. Il donne la seule métrique wearable au rapport preuve/coût clairement favorable : **la durée de sommeil moyennée sur ≥ 7 nuits**. Rien à porter, même API que la balance.
**Réserves du corpus, sévères** : la validation Se 88 % / Sp 88,6 % vient d'une population à IAH moyen 31 — **ces chiffres ne se transposent pas à un athlète maigre asymptomatique**. Et dans le head-to-head PSG, le ScanWatch (poignet) affiche le pire κ du panel (0,22, biais N3 +73 min). Donc : **durée et timing, oui. Stades, non.**
**Verdict** : **oui, à ~130 €, mais avec une discipline d'affichage** : ne remonter dans OctoForty que le **total sur 24 h (blocs + sieste)** et l'**indice de régularité**, en moyenne mobile 7 jours. Masquer le sleep score. Le corpus note que votre SRI potentiel > 85 est votre atout structurel, et qu'**aucun wearable ne calcule le SRI** — un script maison est trivial.

### Rang 4 — Oura (bague) · valeur moyenne, effort moyen ⚠️

**Apport** : meilleure spécificité d'éveil du grand public (73-75 %), HRV nocturne utilisable en tendance, API v2 propre.
**Ce que le corpus retire** : la HRV du jour a une corrélation de **−0,02** avec la performance (Plews 2014) ; elle est **explicitement classée non fiable** comme marqueur de surmenage (Roete 2021 `[MA]`) ; le HRV-guided training améliore la HRV (SMD 0,50) et **pas la performance** (0,13-0,26, tous NS). Restent 3 mesures valides par semaine et une moyenne mobile 7 j — pas une décision quotidienne.
**Difficulté Tauri** : OAuth2 **obligatoire** depuis la dépréciation des PAT en décembre 2025 → enregistrement d'une app développeur. Plus l'abonnement ~5,99 $/mois, sans lequel l'API renvoie 403. ~1 journée + friction récurrente.
**Verdict** : **non, pas maintenant.** Deux raisons. (1) Vous êtes le profil exact décrit dans l'avertissement du corpus : *« avec 6 h de sommeil biphasique — un rythme que tous les algorithmes de scoring pénalisent par construction — vous êtes précisément le profil à qui les wearables afficheront des scores chroniquement mauvais, pour une raison purement algorithmique »*, et la validité s'effondre justement sur les nuits fragmentées et restreintes. (2) Aucune de ces plateformes n'a publié la moindre validation en sommeil biphasique. Le tapis Withings coûte moins cher, ne se porte pas, et gère nativement deux blocs. **Si un jour vous voulez de la HRV mesurée proprement : ceinture Polar H10, ~90 €, concordance ≥ 0,99 vs ECG, MAPE < 1 %, 1 min le matin.** C'est le meilleur rapport validité/prix du dossier, et ça ne nécessite aucune intégration — un chiffre par jour.

### Rang 5 — Apple Health / Health Auto Export · valeur variable, effort moyen ⚠️

**Apport** : la seule passerelle iPhone → desktop fiable, si vous portez une Apple Watch. Le corpus retient **une** chose à ratio bénéfice/bruit positif dans tout le dossier wearables : la **notification d'apnée de l'Apple Watch** (Sp 98,5 %, VPP 31-58 % à votre probabilité pré-test, silencieuse par défaut, coût marginal nul). Notez qu'elle **n'a besoin d'aucune intégration** — elle s'affiche sur la montre.
**Difficulté Tauri** : app iOS Health Auto Export Premium (~25 €/an) qui POST du JSON vers un **mini serveur HTTP (axum) embarqué dans le process Rust** de Tauri. Ce serait le premier composant serveur de l'app — nouveau code Rust, gestion du cycle de vie, disponibilité du Mac au moment du push. Corpus : 1-2 jours. Réaliste ici : plus, l'app n'ayant aujourd'hui **aucune dépendance réseau** (`Cargo.toml` : `serde`, `log`, `tauri`, `plugin-sql`, `plugin-log`).
**Verdict** : **non, sauf si vous avez déjà une Apple Watch et un besoin précis.** Beaucoup de plomberie pour des données que le corpus classe majoritairement en bruit (WASO, latence, sommeil profond, scores composites). Et l'export XML natif (`export.zip`, 200 Mo - 2 Go, parseur streaming obligatoire) n'est utile que pour un backfill historique — que vous n'avez pas.

### Rang 6 — HealthKit natif macOS · ❌ inexistant

Pas d'app Santé sur Mac, pas de framework HealthKit sur macOS (confirmé sur les forums développeurs Apple, y compris avec les headers apparus dans Xcode 26), et les entitlements exigeraient une app signée — incompatible avec le webview Tauri. **Ne pas attendre, ne pas essayer.**

### Rang 7 — Google Health Connect · ❌ hors sujet

API **on-device Android uniquement**, aucune API cloud. Vous êtes sur iPhone/macOS. À écarter sans discussion.

### Rang 8 — Agrégateurs commerciaux (Terra, Spike, Junction/Vital) · ❌ non

Le corpus est franc et se contredit lui-même entre deux rapports sur le free tier de Terra (« 100 000 crédits/mois » vs « pas de tier gratuit, 399-499 $/mois ») — ce qui est en soi le signal : **conditions B2B mouvantes**. Spike 99-189 $/mois, Junction 300 $/mois minimum. Webhooks pensés pour un backend public, inutilisables sur une app desktop. Le seul argument défendable serait d'atteindre Garmin sans partenariat — que vous n'avez pas besoin d'atteindre.

### Rang 9 — Garmin (officiel et officieux) · ❌ non

API officielle : inscriptions au Developer Program **suspendues en 2026**, réservé aux entreprises. Voies officieuses : `garth` **déprécié depuis mars 2026** (Garmin a durci son fingerprinting TLS, 401 massifs le 17 mars), `python-garminconnect` survit sur `curl_cffi` mais c'est une course aux armements. **Non applicable et de toute façon inutile ici.**

### Rang 10 — CGM (Lingo, Stelo, FreeStyle Libre) · ❌ le plus mauvais rapport du dossier

Le corpus consacre 100 lignes à le démonter : **zéro étude d'outcome** chez le non-diabétique sain ; la personnalisation « votre riz vous fait spiker » **réfutée** en 2026 (Della Corte, n=382 : erreur de prédiction 0,78 mmol/L < variabilité test-retest 1,02) ; **MARD 8 → 22 % à l'effort**, LoA ±27 mg/dL, **r = 0,15 en effort** ; biais −7,95 à −17,83 mg/dL **spécifiquement mesuré sur une séance de squat lourde** ; ~1 440 €/an ; **44 % des études déclarent un conflit d'intérêts avec un fabricant** ; et un risque documenté de distress alimentaire. Un homme mince, végétarien, s'entraînant 9×/semaine est déjà dans le meilleur quintile de tolérance au glucose. **Aucune intégration, aucun achat.**

### Récapitulatif

| Source | Apport réel | Effort Tauri | Verdict |
|---|---|---|---|
| **ActivityWatch** | Focus objectif + fragmentation, local, gratuit | 1 j (+CORS) | ✅ **Faire en premier** |
| **ICS Google Calendar** | Fragments/jour, prévu vs réel | Quelques heures | ✅ Si l'agenda est réellement rempli |
| **Withings balance** | Le garde-fou n°1 du profil | ½ j + matériel | ✅ Matériel d'abord, API ensuite |
| **Withings Sleep Analyzer** | Le seul à gérer deux blocs nativement | ½ j + ~130 € | ⚠️ Oui — durée et régularité **seulement** |
| **Polar H10** | HRV validée ≥0,99 vs ECG, ~90 € | 0 (saisie manuelle) | ⚠️ Si HRV, celui-là et rien d'autre |
| **Oura / Whoop** | HRV + sommeil, API propres | 1 j + abonnement | ❌ Scores cassés par le biphasique |
| **Apple Health via Health Auto Export** | Passerelle iPhone, notification apnée | 2 j+ (serveur Rust) | ❌ Sauf besoin précis |
| **HealthKit macOS · Health Connect · Terra/Spike · Garmin · CGM** | — | — | ❌ Inexistant, hors sujet, B2B, fermé, ou réfuté |

---

## 4. Recommandation séquencée

### Étape 0 — Trancher la v9-ter · 0 € · 30 min · **bloquant**

`planning.ts` est en v6 (lever 01:00, coucher 18:30) ; votre rythme réel est en v9-ter (21:00–01:00 / nocturne 01:00–04:00 / 04:00–06:00). **Brancher ActivityWatch sur des fenêtres horaires obsolètes produit des mesures objectives précises sur des créneaux fictifs.** Tant que la consigne « ne rien régénérer sans validation » tient, aucune des étapes suivantes n'a de sens.

**Gain attendu** : rend tout le reste possible. C'est la seule dépendance dure du plan.

---

### Étape 1 — Les corrections dans l'app, sans aucune donnée externe · 0 € · ~½ journée

Le meilleur ratio du plan, et personne ne le mentionne parce que ce n'est pas une intégration.

1. **Champ « note de reprise »** en fin de bloc interrompu — Leroy `[B]`, l'effet le mieux établi de la section deep work, et c'est un `<input>`. Le champ `note` existe déjà ; il suffit d'en ajouter un second, prospectif (« où j'en suis / prochaine action »).
2. **Score d'énergie matin 1-5**, une fois par jour, 5 s. Croisé avec le focus par Pomodoro, il cartographie vos vraies fenêtres et dit où placer création vs appels. Même mécanique de stockage que les objectifs quotidiens (`DailyObjectives`, `radarTypes.ts:86`).
3. **Skip rate en « % sur 28 jours glissants »** au lieu de la remise à zéro hebdomadaire (`RadarStatsPanel.tsx:62-91`) — règle « never miss twice ».
4. **Limite dure de 3 nœuds actifs** dans la préparation de semaine (`RadarWeekPrepPanel`) — coût de switching 20-40 %.
5. **Agrégation explicite du sommeil sur 24 h** (blocs + sieste), pas par nuit. Les catégories `sommeil` existent déjà dans `getSanteBreakdown` (`useRadarState.ts:319`).

**Gain attendu** : les cinq effets les mieux étayés du corpus productivité, à coût matériel nul et sans une ligne de code réseau.

---

### Étape 2 — ActivityWatch · 0 € · ~1 journée + 2 semaines d'attente

Détaillé au §2. Ordre : installer (20 min) → **laisser tourner 2 semaines sans rien coder** → puis lots 1 et 2 (plomberie + affichage). Le lot 3 (pré-remplissage de l'attribution) seulement après avoir regardé les données brutes.

**Gain attendu, honnêtement borné** : deux réponses binaires (H1 et H2 du §2.6), pas un dashboard. Si H1 dit que le subjectif suffit, **le bon résultat est de supprimer l'affichage objectif** — et l'étape aura quand même été rentable, parce qu'elle aura retiré une métrique au lieu d'en ajouter une. Le gain durable le plus probable est ailleurs : le pré-remplissage supprime la reconstitution de mémoire au moment de l'attribution, ce qui améliore la qualité de **toutes** les données de l'app en amont.

---

### Étape 3 — ICS Google Calendar · 0 € · quelques heures · **conditionnel**

**Ne le faire que si** votre agenda Google contient réellement vos blocs. Sinon, sauter.

**Gain attendu** : le nombre de fragments par jour et le time-to-first-deep-block. Deux métriques que le corpus classe en tête et qu'aucune autre source ne donne.

---

### Étape 4 — Le poids et la disponibilité énergétique · ~130-180 € · ½ journée

Balance connectée, **pesée hebdomadaire à jeun**, tendance lissée. Le corpus revient trois fois dessus par des chemins indépendants : c'est le seul garde-fou d'une faible disponibilité énergétique chez un végétarien de 65 kg à 9 séances/semaine, ni le cortisol ni la testostérone ne la détecteront, et l'EA prédit le SWS et le REM. Ajouter le **tour de taille** hebdo (Covassin 2022 : en restriction de sommeil + surplus, le gras se dépose en viscéral, invisible sur la balance) — c'est un mètre ruban, pas une API.

**Gain attendu** : le signal d'alerte le plus précoce de tout le dossier pour votre profil précis. L'intégration API n'est qu'un confort, à ne coder que si la saisie manuelle décroche.

---

### Étape 5 — Sommeil, si et seulement si une décision en dépend · ~130 € · ½ journée

Withings Sleep Analyzer, pour **deux chiffres et deux seulement** : total sur 24 h en moyenne mobile 7 nuits, et indice de régularité. Score de sommeil masqué dans l'UI. Pas de stades, pas de WASO, pas de latence — tout ça est classé bruit (MAPE jusqu'à 1 217 %).

**Gain attendu** : arbitrer objectivement la question ouverte de la v9-ter (le total tient-il ≥ 7 h avec la sieste ?), là où Van Dongen 2003 démontre que votre ressenti ne peut pas trancher — la somnolence subjective ne distingue même pas 6 h de 4 h.

**Condition d'arrêt écrite à l'avance** : si après 8 semaines aucune décision de planning n'a changé à cause de ces chiffres, débrancher le capteur. Et le corpus ajoute l'avertissement qui vous vise directement : votre rythme est celui que **tous** les algorithmes pénalisent par construction, et sur lequel **aucun** fabricant n'a publié de validation.

---

### Ce qu'il ne faut pas faire, même si c'est techniquement facile

- **Ne pas créer de « score de focus objectif » 1-5.** Un chiffre factice suffit à dégrader la cognition ressentie (d=0,79, `[RCT n=63]`). Trois nombres bruts et lisibles, ou rien.
- **Ne pas afficher de données physiologiques au quotidien.** Moyenne mobile 7 jours, revue hebdomadaire — la cadence de l'app est déjà la bonne, ne pas la casser.
- **Ne pas dépasser 5-7 métriques actives.** Chaque ajout doit en retirer une. L'app en a déjà 6-7.
- **Ne pas mesurer le sommeil profond, le REM, la WASO, la latence, ni aucun score composite propriétaire.**
- **Ne pas acheter de CGM, de capteur CORE, ni s'abonner à Strava pour l'API.**
- **Ne pas mesurer ce qui ne changera aucune décision.** C'est la seule règle du corpus classée « la plus robuste », et le meilleur usage qu'on puisse faire de tout ce qui précède est d'en implémenter le moins possible.