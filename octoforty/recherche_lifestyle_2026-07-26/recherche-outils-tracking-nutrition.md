# Recherche outils tracking nutrition

*Rapport d'agent récupéré du transcript de la session b357e583 (2026-07-26), perdue au crash.*

# État de l'art 2024‑2026 — Outils de tracking nutrition / poids / entraînement exploitables par un développeur

**Profil cible :** homme 65 kg, végétarien, lean bulk, très sportif, France, app maison existante (macros estimées/jour, poids, notes de repas).

**Verdict en une ligne :** la bonne stack pour ce profil est **Ciqual (base) + Open Food Facts (codes‑barres FR) + USDA FDC (fallback), un LLM utilisé comme *parseur* et non comme *estimateur de calories*, et un TDEE adaptatif calibré sur la tendance de poids**. Toutes les APIs commerciales de nutrition (Nutritionix, Edamam, Spoonacular, FatSecret hors US) sont devenues payantes ou US‑centriques en 2025‑2026 et n'apportent rien qu'un dump Ciqual+OFF local ne fasse mieux pour un usage français végétarien.

---

## 1. APIs / bases de données alimentaires

### 1.1 Vue d'ensemble

| Outil | Type d'accès | Auth | Coût (2026) | Limites | Qualité aliments FR / végé |
|---|---|---|---|---|---|
| **Open Food Facts** | API REST v3 + dumps | User‑Agent obligatoire (pas de clé) | Gratuit, ODbL | 15 req/min/IP (lecture), 10 req/min/IP (recherche) | ⭐⭐⭐⭐ produits **emballés** FR (1,25 M réf.) ; ⭐ micronutriments |
| **CIQUAL / ANSES** | Fichiers XML + XLSX (pas d'API) | Aucune | Gratuit, **Licence Ouverte Etalab 2.0** | Aucune (fichier local) | ⭐⭐⭐⭐⭐ **la référence** pour aliments génériques FR + 74 constituants |
| **USDA FoodData Central** | API REST + bulk | Clé data.gov gratuite | Gratuit, **CC0** | 1 000 req/h/IP | ⭐⭐⭐ (aliments US), excellent pour micros de secours |
| **Nutritionix** | API REST | `x-app-id` / `x-app-key` | **Free tier supprimé** ; $499 → $1 850+/mois | Par MAU | ⭐⭐ US‑centrique |
| **Edamam** | API REST | app_id/app_key | **Plus de free tier réel** : $14–$299/mois | Quotas/min + /mois | ⭐⭐ (NLP multilingue dont FR) |
| **Spoonacular** | API REST | clé | Free 50 pts/j → $149/mois | Système de points | ⭐ (recettes US) |
| **FatSecret** | API REST OAuth | OAuth 1.0a/2.0 | Gratuit **US only** ; FR = Premier payant sur devis | 5 000 appels/j (Basic) | ⭐⭐⭐ si Premier (58 pays dont FR) — sinon inutilisable |

### 1.2 Open Food Facts — détail

- **Doc** : https://openfoodfacts.github.io/openfoodfacts-server/api/ (OpenAPI v3.6)
- **Endpoints** :
  - Produit : `GET https://world.openfoodfacts.org/api/v3/product/{barcode}.json`
  - Recherche structurée (toujours en **v2**) : `GET /api/v2/search?countries_tags_en=france&categories_tags=...`
  - Recherche plein‑texte : Search‑a‑licious → https://search.openfoodfacts.org/
  - Écriture : `/api/v3.3/product/*` (session cookie ou user/password + `app_name`/`app_version`/`app_uuid`)
- **User‑Agent obligatoire**, format `AppName/Version (ContactEmail)` — sans ça vous serez bloqué.
- **Rate limits chiffrés** : **15 req/min/IP** en lecture produit, **10 req/min/IP** en recherche, pas de limite en écriture. Un formulaire d'usage API est à remplir avant mise en production (lien depuis la doc).
- **Volumétrie constatée (juillet 2026)** : **4 642 467 produits** monde, **1 252 421 produits France**. C'est de très loin la meilleure couverture des produits emballés français (Nutri‑Score, NOVA, Green‑Score inclus, `nutriments` en `_100g` + `_serving`).
- **Dumps (à privilégier absolument sur l'API live)** — https://world.openfoodfacts.org/data :
  - MongoDB : `https://static.openfoodfacts.org/data/openfoodfacts-mongodbdump.gz`
  - **JSONL** : `https://static.openfoodfacts.org/data/openfoodfacts-products.jsonl.gz` (exploitable en DuckDB)
  - **Parquet (le plus pratique)** : `https://huggingface.co/datasets/openfoodfacts/product-database/resolve/main/food.parquet`
  - CSV tab‑separated : `https://static.openfoodfacts.org/data/en.openfoodfacts.org.products.csv.gz` (~0,9 Go compressé / 9 Go décompressé)
  - Deltas quotidiens sur 14 jours : `https://static.openfoodfacts.org/data/delta/index.txt`
  - Dictionnaire de champs : `https://world.openfoodfacts.org/data/data-fields.txt`
- **Licence — piège juridique à connaître** : base sous **ODbL** (attribution + **share‑alike**), contenus individuels sous DbCL, images CC‑BY‑SA. Le share‑alike se déclenche uniquement si vous **redistribuez** une base dérivée. Pour une app perso non distribuée : aucune obligation. Si vous publiez un jour l'app avec la base embarquée, vous devez ouvrir la base résultante.
- **Limite qualité** : les valeurs viennent des **étiquettes** → macros + sel + parfois fibres. **Aucun micronutriment fiable** (fer, B12, zinc, iode…). Inutilisable seul pour un suivi végétarien sérieux.

### 1.3 CIQUAL / ANSES 2025 — la pièce maîtresse pour ce profil

- **Portail** : https://ciqual.anses.fr/ (interface Angular ; pas d'API officielle)
- **Version 2025 publiée le 19 novembre 2025** : **3 484 aliments × 74 constituants**, +113 000 nouvelles données depuis 2020, +300 aliments (skyr, frites de patate douce, tacos…), et **distinction acide folique ajouté vs folates naturels** (B9) + 6 nouveaux constituants vitaminiques. Refonte des céréales, fromages, produits laitiers, pains, boissons.
- **Téléchargement / DOI (vérifié via l'API Dataverse)** — https://entrepot.recherche.data.gouv.fr/dataset.xhtml?persistentId=doi:10.57745/RDMHWY
  - Licence : **Licence Ouverte / Etalab 2.0** (attribution seulement — bien plus permissive que l'ODbL d'OFF)
  - Fichiers XML : `alim`, `alim_grp`, `compo` (69 Mo), `const`, `sources`
  - Fichiers tableur : `Table Ciqual 2025_FR_2025_11_03.xlsx` / `.xls`
  - Doc méthodologique : `Table Ciqual 2025 doc FR_2025_11_19.pdf`
  - Table des aliments *moyens* : DOI `10.57745/XOJCLN`
- **Pourquoi c'est décisif pour un végétarien sportif** : Ciqual couvre fer, zinc, B12, iode, calcium, vitamine D, EPA/DHA, folates — exactement les nutriments à risque d'un régime végétarien — sur des **aliments génériques français cuisinés** (« Lentilles cuites », « Tofu nature »), ce qu'aucune base de produits emballés ne peut faire.
- **Intégration recommandée** : importer `compo.xml` + `alim.xml` + `const.xml` dans SQLite/Postgres une fois par an. ~70 Mo → base locale, zéro latence, zéro rate limit, zéro coût.

### 1.4 USDA FoodData Central

- **Doc** : https://fdc.nal.usda.gov/api-guide/ — OpenAPI HTML/JSON/YAML + SwaggerHub
- **Clé** : gratuite sur https://api.data.gov/signup/ ; `DEMO_KEY` limitée à 30 req/h et 50 req/j
- **Rate limit** : **1 000 requêtes/heure/IP**, dépassement = blocage 1 h. Headers `X-RateLimit-*`. Relèvement possible sur demande (usage recherche/open‑source).
- **Endpoints** : `/v1/food/{fdcId}`, `/v1/foods` (batch), `/v1/foods/list`, `/v1/foods/search`
- **Types de données** : Foundation Foods (analysé en labo, le plus fiable), SR Legacy, Survey/FNDDS, Branded, Experimental
- **Licence** : **CC0 1.0** (domaine public) — aucune contrainte. Bulk downloads disponibles.
- **Usage ici** : fallback quand Ciqual n'a pas l'aliment (protéines en poudre, produits « fitness » anglo‑saxons, seitan, tempeh de marques US).

### 1.5 Nutritionix — changement majeur 2025/2026

> « Due to increased misuse of free trial accounts, we are no longer able to maintain a public free‑access tier. » — https://developer.nutritionix.com/

- **Le free tier historique (200 appels/j) est mort.** Plus de comptes gratuits pour développeurs, étudiants, hobbyistes.
- **Grille (https://www.nutritionix.com/api, facturation annuelle)** :

| Plan | Prix | MAU | Fonctions |
|---|---|---|---|
| Business Trial | Gratuit | ≤ 2 | NL engine, barcode, attribution requise |
| Starter | **$499/mois** | ≤ 200 | + caching autorisé |
| MVP | **$999/mois** | ≤ 1 000 | + support téléphone |
| Unicorn | **dès $1 850/mois** | Custom | attribution retirable |

- Remise 10 % pour associations sur contrats > 6 000 $/an. Plus de gratuité étudiante.
- **Endpoints** (doc : https://docx.syndigo.com/developers/docs/nutritionix-api-guide) : `POST /v2/natural/nutrients` (le fameux NL : « two scrambled eggs and a slice of toast »), `POST /v2/natural/exercise`, `GET /v2/search/instant`, `GET /v2/search/item` (UPC). Auth par headers `x-app-id` / `x-app-key`.
- **Verdict** : hors de portée et sans intérêt — la base est US‑centrique (>1 M produits US, 203 K items restaurants US) et le NL endpoint est reproductible en 50 lignes avec un LLM + Ciqual.

### 1.6 Edamam

- **Nutrition Analysis API** — https://developer.edamam.com/edamam-nutrition-api :
  - Enterprise Basic Multilingual **$29/mois** : 2 500 recettes/mois, 10 000 lignes de texte/mois, 50 recettes/min, 10 langues (dont FR), **caching interdit**
  - Enterprise Core Multilingual **$299/mois** : 50 000 recettes/mois, 100 000 lignes/mois, caching limité à FoodId/label/protéines/glucides nets/lipides/kcal
  - Unlimited : sur devis. Essai 10 jours sur le Basic uniquement. 28 macro+micronutriments. **Attribution obligatoire.**
- **Food & Grocery Database API** — https://developer.edamam.com/food-database-api :
  - Basic **$14/mois** (100 000 appels/mois, 500 appels **Vision**/mois, essai 30 j) · Core **$69/mois** (750 k appels, Vision à $0,015/appel) · Plus **$299/mois** (5 M appels, 10 k Vision) · Unlimited sur devis
  - ~1 M aliments, 790 k UPC, 130 k items restaurants (majoritairement US/UK)
  - **Vision API** : reconnaissance d'image adossée à un LLM → nom du plat + liste d'ingrédients + jusqu'à 160 nutriments. Le seul « photo → macros » packagé et abordable de cette liste.
- **Verdict** : le seul plan défendable serait Food Database Basic à $14/mois **si** vous vouliez de la reconnaissance photo clé‑en‑main sans coder. Sinon, la contrainte anti‑caching le disqualifie pour une app perso qui veut son propre historique.

### 1.7 Spoonacular

- **Tarifs** — https://spoonacular.com/food-api/pricing :

| Plan | Prix/mois | Points/jour | Req/s | Dépassement |
|---|---|---|---|---|
| Free | $0 | 50 | 1 | — |
| Cook | $29 | 1 500 | 5 | $0,005/pt |
| Culinarian | $79 | 4 500 | 10 | $0,004/pt |
| Chef | $149 | 10 000 | 20 | $0,002/pt |
| Enterprise | dès $300 | custom | custom | — |

- Coût typique : **1 point/requête + 0,01 point/résultat**. SLA 99 % (99,9 % sur Chef).
- **Verdict** : orienté recettes/meal‑planning américain. Aucun intérêt ici.

### 1.8 FatSecret Platform

- **Éditions** — https://platform.fatsecret.com/api-editions :

| Édition | Coût | Quota | Couverture | Notes |
|---|---|---|---|---|
| Basic | Gratuit (self sign‑up) | 5 000 appels/j | **US uniquement** | Attribution requise |
| Premier Free | Gratuit (startups/assos/étudiants, sur vérification) | Illimité | **US uniquement** (autres régions à tarif réduit) | −50 % sur les add‑ons Image Recognition et NLP |
| Premier | Sur devis « based on market access » | Illimité | **58 datasets pays dont la France** | White‑label, allergènes, SLA |

- **Le piège** : le tier gratuit est verrouillé sur le dataset US. Un développeur français qui veut scanner des codes‑barres FR (`3245413852113` est d'ailleurs le code‑barres d'exemple France dans leur démo) **doit** passer en Premier payant. Add‑ons Image Recognition et NLP facturés séparément, **par pays**.
- **Verdict** : la meilleure base commerciale internationale pour la France… mais opaque et sur devis. Open Food Facts couvre le même besoin gratuitement.

---

## 2. Apps grand public : API, export, webhooks

| App | API publique | Export | Auth | Coût | Réalité 2026 |
|---|---|---|---|---|---|
| **MyFitnessPal** | ❌ privée, **fermée aux nouvelles demandes** | ✅ CSV — **Premium uniquement** | — | Premium payant | API sur invitation (api@myfitnesspal.com), passe surtout par des agrégateurs (Validic). Export = 3 CSV zippés envoyés par email (nutrition, historique de progression, exercices). Base **peu fiable** (voir §2.1). |
| **Cronometer** | ❌ aucune API publique | ✅ CSV **inclus dans le tier gratuit** | — | Gratuit / Gold | Gold standard micronutriments. Libs non officielles : `jrmycanady/gocronometer` (126★), `rwestergren/cronometer-api-mcp` (28★, REST mobile). |
| **MacroFactor** | ❌ aucune API | ✅ **Data Export intégré** (Quick + Granular) | — | ~$12/mois | Le meilleur algo de TDEE adaptatif du marché. Sync via Apple Health / Health Connect (Fitbit **déprécié**). |
| **Yazio** | ❌ | ✅ via `yazio-exporter` | — | — | https://github.com/aleksandr-bogdanov/yazio-exporter → JSON/CSV/SQLite, diary, poids, exercices, eau, 40+ micronutriments. |
| **Lose It!** | ✅ **API partenaire** OAuth 2.0 + **webhooks** | — | OAuth2 | Sur candidature | https://www.loseit.com/api/ — **read‑only** (pas d'écriture). Expose food logs (calories, macros, eau), weight logs, exercise logs. Accès filtré par formulaire. |
| **Nutritionix Track** | via API Nutritionix (payante) | — | — | — | App vitrine de Nutritionix. |
| **Fitatu** | ❌ | — | — | — | Pas d'API publique. |
| **Foodvisor** (FR) | ❌ **plus d'API** | — | — | — | Les pages `/vision/` et `/business/` renvoient **404** en 2026 — l'offre B2B de reconnaissance d'image n'est plus commercialisée. Produit redevenu purement grand public. |

### 2.1 Qualité des bases : MyFitnessPal vs Cronometer — l'étude qui tranche

**Reliability and Validity of Nutrient Assessment Applications for Canadian Endurance Athletes: MyFitnessPal and Cronometer** — 43 athlètes d'endurance canadiens, deux évaluateurs indépendants saisissant des relevés alimentaires de 3 jours, référence = ESHA Food Processor sur le Canadian Nutrient File 2015. https://pmc.ncbi.nlm.nih.gov/articles/PMC12550805/

- **MyFitnessPal** : fiabilité inter‑évaluateur **médiocre** (surtout sodium et sucres) ; **validité médiocre pour l'énergie totale, les glucides, les protéines, le cholestérol, les sucres et les fibres**. Cause identifiée : la masse d'entrées utilisateur non vérifiées.
- **Cronometer** : fiabilité inter‑évaluateur **excellente** pour tous les nutriments **sauf le fer** ; bonne validité sauf fibres, vitamines A et D. Aucun écart lié au sexe.
- **Conclusion des auteurs** : pour des populations à besoins élevés (athlètes), Cronometer est la seule option défendable, MFP peut donner une image franchement fausse de l'apport réel.

**Sources de la base Cronometer** (https://cronometer.com/blog/accurate-data-tips/) : lab‑analysé (USDA, **NCCDB**, NUTTAB) pour les aliments génériques ; **CRDB** = entrées utilisateur mais **validées par un membre du staff** avant publication (limitées aux nutriments de l'étiquette) ; bases branded/restaurants tierces. **1,1 M aliments, jusqu'à 92 nutriments et composés** trackés (Cronometer Pro). Réponse à la question posée : **oui, Cronometer est bien le gold standard grand public pour les micronutriments végétariens** — mais sans API, seulement de l'export CSV.

### 2.2 Ce qu'il faut en retirer pour l'app maison

Aucune de ces apps n'offre d'API exploitable programmatiquement en France pour un particulier. Le seul point d'intégration **officiel, gratuit et bidirectionnel** est **Apple Health / Health Connect** (§6) — c'est par là que passent MacroFactor, Cronometer et la quasi‑totalité de l'écosystème.

---

## 3. Estimation de macros par LLM / photo : ce que dit vraiment la littérature

### 3.1 Les chiffres mesurés (2024‑2026)

| Étude | Modèles | Protocole | Résultat clé |
|---|---|---|---|
| **Current Developments in Nutrition 2025** — doi `10.1016/j.cdnut.2025.107556`, PMC12513282 | GPT‑4o, **Claude 3.5 Sonnet**, Gemini 1.5 Pro | 52 photos standardisées (16 aliments simples, 36 repas complets × 3 tailles de portion), référence = **pesée directe** + Dietist NET | **MAPE poids : 36,3 % (GPT‑4o) / 37,3 % (Claude)** · **MAPE énergie : 35,8 %** pour les deux · **Gemini 1.5 Pro : 64,2 %–109,9 %** · corrélations r = 0,65–0,81 (GPT/Claude) vs 0,58–0,73 (Gemini) · **sous‑estimation systématique qui s'aggrave avec la taille de portion** (pentes de biais −0,23 à −0,50) |
| **Nutrients 2025** — doi `10.3390/nu17223613` | ChatGPT‑5 | 195 plats (Allrecipes, SNAPMe, repas maison **pesés par diététicien**), 4 scénarios de contexte | Erreur décroît de manière monotone : **image seule → image + descripteurs → image + liste d'ingrédients pesés**. Retirer l'image du scénario le plus informé **dégrade** la précision → les indices visuels apportent une information réelle. Meilleurs gains sur le sous‑ensemble pesé à domicile. |
| **arXiv 2312.08592** (GPT‑4V) | GPT‑4V | Multi‑cuisines | Détection alimentaire jusqu'à **87,5 %** sans entraînement dédié ; utilise les objets du contexte (couverts, assiette) comme référentiel d'échelle |
| **npj Digital Medicine 2024** — doi `10.1038/s41746-024-01346-8` (EgoDiet) | Vision égocentrique | Londres + Ghana | **MAPE portions 31,9 % vs 40,1 % pour des diététiciens humains** ; 28,0 % vs 32,5 % pour le rappel 24 h |
| **Communications Medicine 2025** — doi `10.1038/s43856-025-01159-0` (DietAI24) | MLLM **+ RAG sur FNDDS** | ASA24, Nutrition5k | **−63 % de MAE** sur l'estimation du poids des aliments et 4 nutriments clés vs les méthodes existantes, en **ancrant le modèle sur une base nutritionnelle faisant autorité au lieu de sa connaissance interne** |
| **Nutrients 2025** — doi `10.3390/nu17071128` | MLLM + fine‑tuning + « volume‑aware reasoning » | Nutrition5k | La limite dominante n'est pas la reconnaissance de l'aliment mais **l'estimation de la taille/du volume** |

### 3.2 Apps grand public

| App | Approche | Erreur revendiquée | Fiabilité de la revendication |
|---|---|---|---|
| **SnapCalorie** | LiDAR + estimation volumétrique 3D | ~15‑16 % d'erreur moyenne | Chiffre éditeur, cohérent avec la littérature volumétrique, mais **pas de validation indépendante publiée** |
| **Cal AI** | Photo + LLM | ~10 % (plats simples), 25‑35 % (plats mixtes/emballés) | Chiffres éditeur/blogs affiliés — **à traiter comme du marketing** |
| **MyFitnessPal Meal Scan** | Photo + LLM | non publié | — |
| **Foodvisor** | Photo, app FR | non publié | API B2B disparue |

### 3.3 Marge d'erreur à retenir, et comment la corriger

**Attendez‑vous à ±25‑40 % par repas photographié**, avec une **sous‑estimation systématique qui croît avec la taille de la portion** — précisément le pire scénario pour un lean bulk (les grosses assiettes sont sous‑estimées, donc le surplus réel est plus grand qu'affiché). Sur aliment simple isolé, ~10‑15 %. Les postes qui explosent l'erreur : **huile de cuisson, sauces, fromages, oléagineux** — invisibles ou sous‑estimés sur une photo, et ce sont justement des piliers caloriques d'un régime végétarien.

Trois corrections, par ordre d'efficacité :

1. **Ne jamais laisser le LLM produire les kcal.** C'est l'enseignement le plus actionnable de DietAI24 : faire produire au modèle un JSON `[{aliment, quantité_g, confiance}]` puis **résoudre les valeurs contre Ciqual/OFF** en local. Vous supprimez d'un coup toute l'erreur de « connaissance nutritionnelle » du modèle et ne gardez que l'erreur de portion.
2. **Injecter du contexte non visuel.** L'étude ChatGPT‑5 le quantifie : chaque niveau de contexte ajouté réduit l'erreur. Concrètement, une balance de cuisine sur les 2‑3 composants denses (huile, fromage, oléagineux) et une description textuelle courte suffisent à ramener l'erreur dans les 10‑15 %.
3. **Calibrer globalement sur la trajectoire de poids** (§4) — c'est ce qui rend le biais résiduel inoffensif.

**Point critique souvent manqué :** un biais d'estimation **constant** est totalement absorbé par un TDEE adaptatif. Ce qui casse tout, c'est un biais **variable** — donc **ne changez jamais de méthode d'estimation en cours de route** sans repartir sur une phase de recalibration de 2‑3 semaines. Marquez chaque jour d'un `flag_confiance` (pesé / photo / estimé de tête) et surveillez sa distribution : si la proportion de jours « photo » varie, votre calibration dérive.

---

## 4. Erreur du self‑report et TDEE adaptatif

### 4.1 L'ampleur du problème (littérature DLW)

L'eau doublement marquée (doubly labeled water) est la référence pour la dépense énergétique totale en conditions libres. Comparé à elle :

- **Relevés alimentaires et rappels 24 h : sous‑estimation de ~10‑20 %**
- **Questionnaires de fréquence alimentaire (FFQ) : sous‑estimation de ~20‑30 %**
- Dans de grands jeux nationaux, le taux de misreporting mesuré atteint **27,4 %**
- **58‑60 % des adultes** sont classés sous‑déclarants par la méthode Goldberg validée contre DLW (doi `10.1093/aje/kwag124`, doi `10.1101/2025.04.02.25325112`)
- L'ampleur de la sous‑déclaration croît avec l'IMC, le tour de taille et la masse grasse — **un profil lean à 65 kg est dans la meilleure partie de la distribution**, mais l'erreur ne disparaît pas
- **Nature Food 2024** (doi `10.1038/s43016-024-01089-5`) : équation prédictive dérivée de **6 497 mesures DLW** permettant de détecter automatiquement les apports auto‑déclarés implausibles — utile comme garde‑fou algorithmique

Revue systématique de référence : https://www.frontiersin.org/journals/endocrinology/articles/10.3389/fendo.2019.00850/full

### 4.2 Pourquoi calibrer sur le poids et non sur l'estimation absolue

L'implication est structurelle, pas cosmétique : **votre apport calorique absolu n'est pas identifiable**. Vous ne pouvez pas le mesurer, seulement l'estimer avec un biais inconnu de 10 à 30 %. En revanche, le **bilan énergétique** est directement observable via le poids, à condition de le débruiter.

D'où l'inversion : au lieu de *« je calcule mon TDEE par formule, je vise TDEE+300, j'espère »*, on fait *« j'observe mon apport logué et ma tendance de poids, j'en déduis un TDEE apparent exprimé dans l'échelle de mes propres estimations »*. Le biais de log s'annule mathématiquement, puisque la cible recommandée est produite dans la même unité biaisée que le log.

### 4.3 L'algorithme MacroFactor (le plus documenté publiquement)

- Article de fond : https://macrofactor.com/macrofactors-algorithms-and-core-philosophy/
- V3 : https://macrofactor.com/expenditure-v3/ · Modificateurs (nov. 2025) : https://macrofactor.com/expenditure-modifiers/ · Précision : https://macrofactor.com/algorithm-accuracy/

**Principe** (leur description, condensée) :
1. Amorçage par une équation BMR maison + facteurs d'activité séparant activité quotidienne et exercice volontaire
2. Interpolation linéaire des jours de pesée manquants → « Scale Weight »
3. **Tendance de poids** par moyenne pondérée sur une fenêtre longue, pondération croissante vers le présent (type EWMA, coefficient non divulgué) → sépare signal (variation de l'énergie chimique stockée) et bruit (eau, glycogène, contenu digestif)
4. Conversion de la variation de tendance en kcal → déficit/surplus réel → **TDEE = apport logué − variation d'énergie stockée**
5. Mise à jour à partir du 3ᵉ jour, stabilisation à **14‑30 jours**
6. Ajustements dits « adherence neutral » : l'algorithme **résout pour la dépense**, il n'a pas besoin que vous respectiez vos cibles — ni même de connaître votre objectif

**Précision mesurée** (748 utilisateurs, 100 jours, validité prédictive plutôt que DLW) :

| Métrique | MacroFactor | Formules TDEE |
|---|---|---|
| Erreur médiane après 3‑4 semaines | **135 kcal/j** | 335 kcal/j |
| Corrélation prédit/observé | **r = 0,869** | r = 0,595 |
| Utilisateurs mieux servis | **94 %** | — |
| Gain moyen | **+262 kcal/j de précision** | — |

Les *expenditure modifiers* (données de pas + ajustements liés à l'objectif) réduisent l'erreur de prédiction mensuelle de ~6 % et l'erreur cumulée sur 100 jours de ~20 %. Ils gèrent les jours de log partiel en **excluant** les journées sous 50 % de la valeur des jours voisins.

**Note importante :** MacroFactor **ne divulgue pas** l'usage d'un filtre de Kalman ou d'une régression bayésienne — la méthode statistique reste propriétaire. Les descriptions « MacroFactor = filtre de Kalman » qui circulent sont des inférences de tiers.

### 4.4 Implémentation recommandée pour votre app

Un **filtre de Kalman à 2 états** est le formalisme naturel et se code en ~40 lignes :

```
état      x = [W, E]ᵀ                  (poids "vrai" en kg, TDEE en kcal/j)
transition W_t = W_{t-1} + (I_{t-1} − E_{t-1}) / ρ
           E_t = E_{t-1}               (marche aléatoire)
observation z_t = W_t + bruit          (poids balance du matin)
```

Réglages pour votre profil :
- **ρ (densité énergétique du tissu) :** 7 700 kcal/kg est la valeur classique pour de la masse grasse pure. **En lean bulk, c'est faux** : le tissu pris est mixte (muscle ~1 000‑1 500 kcal/kg, graisse ~9 400). Prendre **ρ ≈ 5 000‑6 000 kcal/kg** en prise de masse chez un sujet entraîné, sinon vous sous‑estimerez systématiquement votre TDEE et sur‑corrigerez à la baisse.
- **R (bruit d'observation) :** variance ≈ (0,5–0,8 kg)² — absorbe glycogène, sodium, contenu digestif.
- **σ_E (bruit de process sur E) :** ~10‑20 kcal/j. C'est **le** paramètre de réactivité : plus il est grand, plus le TDEE bouge vite (et plus vos cibles oscillent). MacroFactor documente explicitement ce compromis stabilité/réactivité comme non linéaire — trop réactif est inutilisable au quotidien même si plus précis en moyenne.
- **Garde‑fous :** exclure les jours à log partiel (< 50 % de la médiane des 7 jours voisins), n'ajuster les cibles qu'une fois par semaine, plafonner le pas d'ajustement à ±150 kcal.

---

## 5. Balances connectées

### 5.1 Accès aux données

| Balance | API officielle | Auth | Coût | Verdict |
|---|---|---|---|---|
| **Withings Body / Body+ / Body Cardio / Body Smart / Body Comp / Body Scan** | ✅ **Public API — ouverte aux individus sans contrat** | OAuth 2.0 | **Gratuit** | 🏆 **Le seul choix raisonnable pour un développeur** |
| **Garmin Index S2** | ⚠️ Connect Developer Program **entreprise uniquement** | OAuth | Pas de frais de licence de base | Voie officielle fermée aux particuliers |
| **Renpho** | ❌ | — | — | Libs non officielles seulement |
| **Eufy** | ❌ | — | — | Lib Home Assistant non officielle |

### 5.2 Withings Public API — le détail complet

- **Portail** : https://developer.withings.com/ · Guide Public API : https://developer.withings.com/developer-guide/v3/withings-solutions/app-to-app-solution/ · Référence : https://developer.withings.com/api-reference/
- **Positionnement explicite** : *« The Withings Public API allows individuals and companies—whether or not they have a Withings contract—to access data from Withings users who have consented »*. Weight Watchers, Lifesum et Strava l'utilisent, ainsi que des développeurs indépendants. Un **utilisateur démo** est disponible (`mode=demo` à l'étape 1 d'OAuth) pour développer sans matériel.
- **OAuth 2.0** : `https://account.withings.com/oauth2_user/authorize2?response_type=code&client_id=...&scope=user.info,user.metrics,user.activity&redirect_uri=...&state=...`
  ⚠️ **Le code d'autorisation n'est valide que 30 secondes.** Les requêtes doivent aussi être **signées** (voir `get-access/sign-your-requests`).
- **Scopes** :

| Scope | Donne accès à |
|---|---|
| `user.metrics` | `Measure - Getmeas`, `Heart v2`, `User v2 - Getgoals`, `Stetho v2` + gestion des notifications |
| `user.activity` | `Measure v2 - Getactivity / Getintradayactivity / Getworkouts`, `Sleep v2 - Get / Getsummary` |
| `user.info` | compte, appareils liés, objectifs, link/unlink |
| `user.sleepevents` | notifications bed‑in / bed‑out |

- **Endpoint poids** : `POST https://wbsapi.withings.net/measure` avec `action=getmeas`, `meastype`, `startdate`/`enddate` **ou** `lastupdate` (préférer `lastupdate` pour la synchro incrémentale), `Authorization: Bearer <token>`.
- **Codes `meastype` (extraits de la spec officielle)** :

| Code | Mesure | Code | Mesure |
|---|---|---|---|
| 1 | Poids (kg) | 88 | Masse osseuse (kg) |
| 4 | Taille (m) | 91 | Vitesse d'onde de pouls (m/s) |
| 5 | Masse maigre / Fat Free Mass (kg) | 123 | VO₂ max |
| 6 | **Taux de masse grasse (%)** | 155 | Âge vasculaire |
| 8 | Masse grasse (kg) | 168 | Eau extracellulaire (kg) |
| 9 / 10 | PA diastolique / systolique | 169 | Eau intracellulaire (kg) |
| 11 | Pouls | 170 | Graisse viscérale |
| 12 / 71 / 73 | Températures | 173 / 174 / 175 | Masse maigre / grasse / musculaire **segmentaire** |
| 54 | SpO₂ (%) | | |
| 76 | **Masse musculaire (kg)** | | |
| 77 | Hydratation (kg) | | |

- **Rate limit** : **120 requêtes/minute par application** (plan standard). D'où la recommandation d'utiliser les webhooks.
- **Webhooks (`Notify`)** — https://developer.withings.com/developer-guide/v3/integration-guide/public-health-data-api/data-api/notifications/notification-overview :
  - POST `application/x-www-form-urlencoded` vers votre callback, votre endpoint doit répondre HTTP < 400 en quelques secondes
  - Retries : T+0, +10 s, +1 min, +1 h, +4 h (5 cycles × 2 tentatives = 10 essais sur ~5 h)
  - **4 échecs consécutifs → email d'alerte ; 20 jours d'échecs → abonnement auto‑annulé**. Les notifications manquées **ne sont pas rejouées** → backfill obligatoire via `lastupdate`
  - Délai typique < 2 min, **sans SLA temps réel** sur le plan standard
  - Sécurisation recommandée : allowlist IP publiée en TXT DNS (`dig +short TXT ipblock-notify.withings.net`, mise à jour annoncée ≥ 1 semaine à l'avance) **+** secret partagé en query param sur l'URL de callback
- **Packs de biomarqueurs** : Basic vs Total — la liste exhaustive par appareil est sur https://developer.withings.com/developer-guide/v3/integration-guide/public-health-data-api/data-api/all-available-health-data. Certaines métriques sont géo‑restreintes (Pulse Wave Velocity et Nerve Health Score = **appareils achetés en Europe uniquement** — favorable ici).

### 5.3 Garmin

- **Garmin Connect Developer Program** — https://developer.garmin.com/gc-developer-program/ : Health API, Activity API, Training API, Courses API, Women's Health API.
- **FAQ officielle** (https://developer.garmin.com/gc-developer-program/program-faq/) : programme **« available for enterprise use »**, les développeurs individuels **ne sont pas acceptés**. Pas de frais de licence ni de maintenance sur l'accès de base (certaines métriques exigent une licence ou un volume minimum d'appareils). Réponse sous 2 jours ouvrés, intégration en 1 à 4 semaines. Contact : connect-support@developer.garmin.com. Des rapports font état d'inscriptions suspendues.
- **Voie pratique pour un usage personnel** (non officielle, réversible à tout moment par Garmin) :
  - `cyberjunky/python-garminconnect` — 2 683★, actif (juillet 2026), inclut 8 méthodes body composition / weigh‑ins
  - `tcgoetz/GarminDB` — 3 218★, télécharge et parse Garmin Connect vers SQLite
  - `matin/garth` — **déprécié**

### 5.4 Renpho / Eufy

Aucune API publique. Solutions non officielles actives en 2026 : `danvaneijck/renpho-api`, `ChocoTonic/renpho-py`, `DiscountDarcy/ha-renpho-health`, `m4ary/eufylife-api-hacs`. Alternative propre : laisser la balance pousser vers **Apple Health / Health Connect** et lire depuis là.

### 5.5 Fiabilité de l'impédancemétrie — ce qu'il faut savoir

La littérature 2025‑2026 est cohérente et sans ambiguïté :

- **Corrélation forte avec le DXA, mais biais systématique et limites d'agrément larges.** Ex. : Tanita MC‑980MA PLUS vs DXA Hologic sur 456 adultes → **sous‑estimation du % de masse grasse de 6,19 points** (corps entier) et 4,88 points (tronc) (doi `10.1016/j.jocd.2026.101713`). Sur obésité sévère, MF‑BIA vs DXA : biais de masse grasse 1,1 kg mais **limites d'agrément −6,9 à +9,0 kg** (doi `10.1016/j.nut.2026.113331`). Sur MF‑BIA 8 points chez 1 250 adultes grecs (doi `10.3390/healthcare14121807`) : associations fortes mais biais systématique persistant.
- Les modèles **multifréquence et segmentaires** (électrodes mains + pieds — Withings Body Scan, Body Comp, Tanita RD‑545) sont nettement meilleurs que les modèles **monofréquence pied‑à‑pied** d'entrée de gamme.
- L'**état d'hydratation domine l'erreur** — c'est aussi ce qui rend la mesure exploitable en delta si le protocole est constant.
- Withings a validé le Body Scan contre DXA sur une cohorte de 80 personnes (https://support.withings.com/hc/en-us/articles/43164215266961).

**Règle opérationnelle :** la **valeur absolue de % de masse grasse d'une balance à impédance est inexploitable** (erreur de 5 à 9 points). Le **delta intra‑individuel** est en revanche informatif si le protocole est rigoureusement identique : même heure (au réveil), **à jeun**, **après miction**, **avant entraînement et avant hydratation**, pieds propres et secs, même balance. En lean bulk, ne regardez que la **direction relative** de la masse maigre vs la masse grasse sur des fenêtres de 4‑6 semaines, jamais semaine à semaine.

### 5.6 Fréquence de pesée et moyenne mobile

- **Pesée quotidienne**, un seul point par jour, au réveil après miction. Dans les essais comportementaux, l'adhérence moyenne est de ~81 % des jours et corrèle fortement avec le résultat (r = −0,56 pour la perte de poids ; doi `10.1002/osp4.70074`).
- **Lissage EWMA (Hacker's Diet, John Walker)** — https://www.fourmilab.ch/hackdiet/e4/signalnoise.html :
  ```
  trend_t = trend_{t-1} + α · (poids_t − trend_{t-1})   avec α = 0,1
  ```
  α = 0,1 → si vous êtes 1 kg sous la tendance, celle‑ci descend de 0,1 kg. Demi‑vie effective ≈ 6‑7 jours. C'est l'implémentation de **TrendWeight** (https://trendweight.com/, se connecte à Withings et Fitbit) et, sous une forme plus élaborée, de MacroFactor.
- **Interpoler linéairement les jours manqués** avant de lisser (c'est ce que fait MacroFactor) — sinon un trou de 3 jours crée un saut artificiel dans la tendance.
- **Calibrage lean bulk à 65 kg** : viser **+0,25 à +0,5 %/semaine = +160 à +325 g/semaine**. Le bruit journalier étant de ±1 à 1,5 kg, un signal de +250 g/sem n'émerge **qu'après 2‑3 semaines**. Concrètement : n'ajustez jamais les calories sur moins de 14 jours de données, et estimez la pente par **régression linéaire sur la tendance lissée** (fenêtre glissante de 14‑21 jours) plutôt que par différence entre deux points.
- **Précaution non technique** : la littérature 2026 (doi `10.1177/02601060251367222`) associe la fréquence de pesée à la restriction cognitive chez les sujets à faible auto‑compassion. Si un jour vous ajoutez des notifications de poids dans l'app, affichez **la tendance, jamais le poids brut**.

---

## 6. Autres APIs : sommeil, HRV, dépense énergétique

| Plateforme | Auth | Coût | Limites | Doc |
|---|---|---|---|---|
| **Apple HealthKit** | Local (device), `HKHealthStore.requestAuthorization` | Compte dev Apple ($99/an pour distribuer) | **Pas d'API serveur** | https://developer.apple.com/documentation/healthkit/hkquantitytypeidentifier |
| **Health Connect (Android)** | Permissions Android | Gratuit | Déclaration « health apps » sur Play Console | https://developer.android.com/health-and-fitness/guides/health-connect/plan/data-types |
| **WHOOP** | OAuth 2.0 | Gratuit — **abonnement WHOOP actif requis** | **100 req/min, 10 000 req/jour** | https://developer.whoop.com/ |
| **Oura** | **OAuth 2.0 obligatoire** | Gratuit — abonnement Oura requis (403 sinon) | 2 couches (par token + par application) | https://cloud.ouraring.com/v2/docs |
| **Strava** | OAuth 2.0 | Gratuit | 200 req/15 min, 2 000/jour | https://developers.strava.com/docs/rate-limits/ |
| **Garmin Health API** | OAuth | Entreprise uniquement | — | https://developer.garmin.com/gc-developer-program/health-api/ |

### 6.1 Apple HealthKit

Lecture **et écriture** possibles pour les apps tierces, après autorisation explicite de l'utilisateur type par type.

- **Nutrition** : `dietaryEnergyConsumed`, `dietaryProtein`, `dietaryCarbohydrates`, `dietaryFatTotal` (+ saturated/mono/poly), `dietaryFiber`, `dietarySugar`, `dietarySodium`, et une longue liste de micronutriments (`dietaryIron`, `dietaryVitaminB12`, `dietaryZinc`, `dietaryCalcium`, `dietaryVitaminD`, `dietaryIodine` — tous pertinents pour un végétarien)
- **Corps** : `bodyMass`, `bodyFatPercentage`, `leanBodyMass`
- **Contrainte structurelle** : HealthKit est **strictement local à l'appareil**. Il n'existe pas d'API cloud Apple Health. Pour votre app maison, deux options : (a) une app iOS compagnon qui lit HealthKit et pousse vers votre backend, (b) l'export XML manuel depuis l'app Santé.

### 6.2 Health Connect (Android)

- `NutritionRecord` (record d'intervalle, champs obligatoires `startTime`/`endTime`/`mealType`/`metadata`, **40+ métriques nutritionnelles** agrégeables) — permissions `android.permission.health.READ_NUTRITION` / `WRITE_NUTRITION`
- `WeightRecord` (instantané, agrégats `WEIGHT_AVG` / `MAX` / `MIN`), `BodyFatRecord`, `LeanBodyMassRecord`, `BodyWaterMassRecord`, `BoneMassRecord`
- `SleepSessionRecord`, `TotalCaloriesBurned`, `ActiveCaloriesBurned`, `HeartRateVariabilityRmssd`
- Permissions spéciales : `READ_HEALTH_DATA_IN_BACKGROUND`, et **`READ_HEALTH_DATA_HISTORY` pour lire au‑delà de 30 jours**

### 6.3 WHOOP (API v2)

- Modèle de données par **cycles** : `read:cycles`, `read:sleep`, `read:recovery`, `read:workout`, `read:body_measurement`, `read:profile`, + **`offline`** (indispensable pour les refresh tokens)
- Expose : Recovery Score, Strain, Sleep Performance, **HRV**, RHR, fréquence respiratoire
- **Rate limits** : 100 req/min **et** 10 000 req/jour, headers `X-RateLimit-Limit` (`"100, 100;window=60, 10000;window=86400"`), `X-RateLimit-Remaining`, `X-RateLimit-Reset` ; 429 au dépassement ; relèvement sur demande via le portail — https://developer.whoop.com/docs/developing/rate-limiting/
- **Webhooks** : `workout.updated/deleted`, `sleep.updated/deleted`, `recovery.updated/deleted`, payload v2 avec UUID ; signature via le secret OAuth
- **Limitation connue** : pas d'accès aux échantillons de fréquence cardiaque continue

### 6.4 Oura (API v2) — deux ruptures récentes à connaître

1. **L'API v1 est sunset.** V2 est le seul point d'intégration.
2. **Les Personal Access Tokens ont été dépréciés en décembre 2025 et ne sont plus utilisables.** Toute intégration, même strictement personnelle, doit désormais passer par **OAuth 2.0 Authorization Code** (`https://cloud.ouraring.com/oauth/authorize` → `https://api.ouraring.com/oauth/token`), avec enregistrement d'une application sur https://cloud.ouraring.com/oauth/applications. **Si vous aviez du code Oura qui traîne avec un PAT, il est cassé.**

- **Endpoints** `GET https://api.ouraring.com/v2/usercollection/…` : `personal_info`, `daily_sleep`, `daily_readiness`, `daily_activity`, `daily_stress`, `daily_resilience`, `daily_spo2`, `daily_cardiovascular_age`, `sleep`, `sleep_time`, `heartrate`, `workout`, `session`, `tag`, `enhanced_tag`, `vO2_max`, `rest_mode_period`, `ring_configuration`, `ring_battery_level`
- **Scopes** : `personal`, `daily`, `heartrate`, `workout`, `tag`, `session`, `spo2Daily`, `email`
- **Sandbox complet** sous `/v2/sandbox/usercollection/…` — permet de développer sans bague
- **Webhooks** : `/v2/webhook/subscription` (+ `/renew/{id}`), notification ~30 s après la synchro de l'app mobile. **Oura les recommande explicitement** : *« We have not had customers hit rate limits with webhooks properly implemented »*
- **Rate limits** : deux couches (par token d'accès et par application), 429 avec header `X-RateLimit-Tier` indiquant laquelle a déclenché. **Les valeurs numériques ne sont plus publiées** dans la spec (le chiffre « 5 000 / 5 min » qui circule vient de versions antérieures).
- **Piège** : un `403` signifie souvent non pas un problème de scope mais un **abonnement Oura expiré**.

### 6.5 Strava

- **200 req/15 min + 2 000/jour** au global ; **100 req/15 min + 1 000/jour** hors upload. Reset aux minutes 0/15/30/45 et à minuit UTC. Headers `X-RateLimit-Limit` / `X-RateLimit-Usage`.
- **Nouvelles apps en « Single Player Mode » (1 athlète)** — parfait pour un usage perso. Auto‑upgrade à 10 athlètes (200/2 000 et 400/4 000) ; au‑delà, revue formelle obligatoire.
- Webhooks recommandés plutôt que le polling d'activités.

---

## 7. Architecture recommandée pour votre app

**Couche données (une seule fois, en local — pas d'appel réseau au runtime) :**
```
Ciqual 2025 XML     → SQLite  (3 484 aliments génériques FR × 74 constituants)  [Etalab 2.0]
OFF Parquet (filtre countries_tags = en:france) → SQLite  (~1,25 M codes-barres) [ODbL]
USDA FDC Foundation/SR Legacy → fallback                                          [CC0]
```
Rafraîchissement : Ciqual **annuel**, OFF **mensuel** (ou deltas quotidiens). Zéro rate limit, zéro coût, zéro dépendance externe, résilient aux fermetures d'API (cf. Nutritionix qui a coupé son free tier du jour au lendemain).

**Couche saisie :**
- Texte libre → **LLM en mode parseur strict** : sortie `[{aliment, quantité_g, confiance}]`, jamais de kcal. Résolution contre Ciqual/OFF par recherche floue + désambiguïsation. C'est le pattern DietAI24 (−63 % de MAE).
- Codes‑barres → OFF local, fallback API v3 (15 req/min suffisent largement).
- Photo → uniquement pour les repas non pesables ; flag `confiance = basse` ; pesée systématique des postes denses (huile, fromage, oléagineux).

**Couche poids :**
- Withings Public API + webhook `Notify` (ou saisie manuelle), scope `user.metrics`, `meastype=1,5,6,8,76,77,88`, synchro incrémentale par `lastupdate`
- EWMA α = 0,1 avec interpolation linéaire des jours manquants
- Pente par régression sur fenêtre glissante 14‑21 j

**Couche calibration :**
- Filtre de Kalman 2 états `[W, E]`, **ρ = 5 000‑6 000 kcal/kg en lean bulk** (pas 7 700), σ_E = 10‑20 kcal/j, R = (0,6 kg)²
- Ajustement des cibles **hebdomadaire**, plafonné à ±150 kcal
- Exclusion des jours à log partiel (< 50 % de la médiane des 7 jours voisins)

**Couche contexte (optionnelle) :** Oura ou WHOOP pour le sommeil/HRV, Strava pour le volume d'entraînement — tous en OAuth2 + webhooks, tous gratuits sous réserve d'un abonnement matériel actif.

**Un dernier point spécifique au profil** — la vraie valeur ajoutée que votre app peut avoir et qu'aucune app grand public n'offre bien : **le suivi des micronutriments à risque du végétarien sportif** (fer non héminique + inhibiteurs/promoteurs d'absorption, B12, zinc, iode, calcium, vitamine D, EPA/DHA). Ciqual les couvre tous dans ses 74 constituants — c'est précisément ce que ni Open Food Facts, ni Nutritionix, ni MyFitnessPal ne peuvent fournir sur des aliments français. Cronometer le fait bien mais sur base majoritairement nord‑américaine et sans API.

---

## Sources

**Bases de données alimentaires**
- [Open Food Facts — Documentation API (v3.6)](https://openfoodfacts.github.io/openfoodfacts-server/api/) · [Exports de données](https://world.openfoodfacts.org/data) · [Dataset Parquet Hugging Face](https://huggingface.co/datasets/openfoodfacts/product-database) · [Conditions d'utilisation de l'API](https://support.openfoodfacts.org/help/en-gb/12-api-data-reuse/94-are-there-conditions-to-use-the-api)
- [Table Ciqual 2025 — ANSES](https://ciqual.anses.fr/cms/en/2025-anses-ciqual-table) · [Dataset DOI 10.57745/RDMHWY (Etalab 2.0)](https://entrepot.recherche.data.gouv.fr/dataset.xhtml?persistentId=doi:10.57745/RDMHWY) · [Table des aliments moyens DOI 10.57745/XOJCLN](https://entrepot.recherche.data.gouv.fr/dataset.xhtml?persistentId=doi%3A10.57745%2FXOJCLN) · [Documentation FR 2025 (PDF)](https://ciqual.anses.fr/cms/sites/default/files/inline-files/Table%20Ciqual%202025%20doc%20FR_2025_11_19.pdf) · [Communiqué ANSES](https://www.anses.fr/en/content/new-enhanced-and-more-representative-version-ciqual-table)
- [USDA FoodData Central — API Guide](https://fdc.nal.usda.gov/api-guide) · [Inscription clé data.gov](https://api.data.gov/signup/)
- [Nutritionix — annonce fin du free tier](https://developer.nutritionix.com/) · [Grille tarifaire](https://www.nutritionix.com/api) · [Guide API (Syndigo)](https://docx.syndigo.com/developers/docs/nutritionix-api-guide)
- [Edamam Nutrition Analysis API](https://developer.edamam.com/edamam-nutrition-api) · [Edamam Food Database API + Vision](https://developer.edamam.com/food-database-api)
- [Spoonacular — tarifs](https://spoonacular.com/food-api/pricing)
- [FatSecret Platform — éditions](https://platform.fatsecret.com/api-editions) · [Platform API](https://platform.fatsecret.com/platform-api)

**Apps et algorithmes**
- [MyFitnessPal — Data Export FAQs](https://support.myfitnesspal.com/hc/en-us/articles/360032273352-Data-Export-FAQs) · [Developer Portal](https://www.myfitnesspal.com/apps/api/version)
- [Cronometer Pro](https://cronometer.com/pro/) · [7 Tips For Getting The Most Accurate Nutrition Data](https://cronometer.com/blog/accurate-data-tips/) · [gocronometer (lib non officielle)](https://github.com/jrmycanady/gocronometer)
- [MacroFactor — Algorithmes et philosophie](https://macrofactor.com/macrofactors-algorithms-and-core-philosophy/) · [Expenditure V3](https://macrofactor.com/expenditure-v3/) · [Expenditure Modifiers](https://macrofactor.com/expenditure-modifiers/) · [Précision de l'algorithme](https://macrofactor.com/algorithm-accuracy/) · [Export de données](https://help.macrofactorapp.com/en/articles/68-export-your-data) · [Weight Trend](https://help.macrofactorapp.com/en/articles/21-weight-trend) · [Intégrations](https://help.macrofactorapp.com/en/articles/102-integrations)
- [Lose It! API](https://www.loseit.com/api/) · [yazio-exporter](https://github.com/aleksandr-bogdanov/yazio-exporter)
- [TrendWeight](https://trendweight.com/help/) · [Hacker's Diet — Signal and Noise](https://www.fourmilab.ch/hackdiet/e4/signalnoise.html)

**Littérature scientifique**
- [Performance Evaluation of 3 Large Language Models for Nutritional Content Estimation from Food Images — Curr Dev Nutr 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC12513282/) (doi 10.1016/j.cdnut.2025.107556)
- [Image-Based Dietary Energy and Macronutrients Estimation with ChatGPT-5 — Nutrients 2025](https://doi.org/10.3390/nu17223613)
- [Dietary Assessment with Multimodal ChatGPT (GPT-4V) — arXiv 2312.08592](https://arxiv.org/abs/2312.08592)
- [DietAI24 : MLLM + RAG sur FNDDS — Commun Med 2025](https://doi.org/10.1038/s43856-025-01159-0)
- [Reasoning-Driven Food Energy Estimation via MLLMs — Nutrients 2025](https://doi.org/10.3390/nu17071128)
- [EgoDiet : caméras portées vs diététiciens — npj Digital Medicine 2024](https://doi.org/10.1038/s41746-024-01346-8)
- [Reliability and Validity of MyFitnessPal and Cronometer chez des athlètes d'endurance](https://pmc.ncbi.nlm.nih.gov/articles/PMC12550805/)
- [Validity of Dietary Assessment Methods vs Doubly Labeled Water : revue systématique — Frontiers in Endocrinology 2019](https://www.frontiersin.org/journals/endocrinology/articles/10.3389/fendo.2019.00850/full)
- [Predictive equation from 6,497 DLW measurements — Nature Food 2024](https://www.nature.com/articles/s43016-024-01089-5)
- [Goldberg method + PAL vs DLW — Am J Epidemiol 2026](https://doi.org/10.1093/aje/kwag124)
- [Accuracy of BIA Consumer Devices vs MRI and DXA — PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC6452160/)
- [BIA vs DXA chez 456 adultes — J Clin Densitom 2026](https://doi.org/10.1016/j.jocd.2026.101713)
- [MF-BIA vs DXA en obésité sévère — Nutrition 2026](https://doi.org/10.1016/j.nut.2026.113331)
- [BMI, body image et adhérence à la pesée quotidienne — Obesity Sci Pract 2025](https://doi.org/10.1002/osp4.70074)

**Wearables et balances**
- [Withings Partner Hub](https://developer.withings.com/) · [Public API](https://developer.withings.com/developer-guide/v3/withings-solutions/app-to-app-solution/) · [Scopes OAuth](https://developer.withings.com/developer-guide/v3/integration-guide/public-health-data-api/get-access/oauth-authorization-url) · [Webhooks](https://developer.withings.com/developer-guide/v3/integration-guide/public-health-data-api/data-api/notifications/notification-overview) · [Biomarqueurs disponibles par appareil](https://developer.withings.com/developer-guide/v3/integration-guide/public-health-data-api/data-api/all-available-health-data) · [API Reference](https://developer.withings.com/api-reference/) · [Body Scan vs DEXA](https://support.withings.com/hc/en-us/articles/43164215266961-Body-Scan-Comparing-Body-Scan-to-a-DEXA-scan)
- [Garmin Connect Developer Program](https://developer.garmin.com/gc-developer-program/) · [Program FAQ](https://developer.garmin.com/gc-developer-program/program-faq/) · [Health API](https://developer.garmin.com/gc-developer-program/health-api/) · [python-garminconnect](https://github.com/cyberjunky/python-garminconnect) · [GarminDB](https://github.com/tcgoetz/GarminDB)
- [WHOOP for Developers](https://developer.whoop.com/) · [Rate limiting](https://developer.whoop.com/docs/developing/rate-limiting/)
- [Oura API v2 Documentation](https://cloud.ouraring.com/v2/docs) · [Enregistrement d'application OAuth](https://cloud.ouraring.com/oauth/applications)
- [Strava API — Rate Limits](https://developers.strava.com/docs/rate-limits/)
- [Apple HKQuantityTypeIdentifier](https://developer.apple.com/documentation/healthkit/hkquantitytypeidentifier)
- [Health Connect — Data Types](https://developer.android.com/health-and-fitness/guides/health-connect/plan/data-types)
- [renpho-api](https://github.com/danvaneijck/renpho-api) · [eufylife-api-hacs](https://github.com/m4ary/eufylife-api-hacs)