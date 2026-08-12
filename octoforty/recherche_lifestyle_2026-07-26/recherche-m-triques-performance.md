# Recherche métriques performance

*Rapport d'agent récupéré du transcript de la session b357e583 (2026-07-26), perdue au crash.*

## Note méthodologique

Recherche menée par WebSearch (budget épuisé en cours de route : 200/200) puis par récupération directe d'URL — PubMed, PMC, Europe PMC, JAMA, PLOS, Mayo Clin Proc, World Aquatics, USMS, sites constructeurs. Trois volets (natation, composition corporelle, tests fonctionnels) ont été délégués à des sous-agents ; celui sur grip/tests fonctionnels s'est bloqué et j'ai repris cette partie moi-même. Les valeurs sans source primaire sont signalées comme telles.

---

# 1. VO₂MAX

## 1.1 Deux jeux de normes concurrents — et ils ne disent pas la même chose

**Cooper Institute / ACSM Guidelines 11e éd. (2021), Table 4.7** — issu de l'Aerobics Center Longitudinal Study, tests tapis maximaux avec mesure directe de VO₂.

| Percentile | Homme 30-39 | Homme 40-49 |
|---|---|---|
| 5e | 27,2 | 24,2 |
| 10e | 30,2 | 26,8 |
| 25e | 35,9 | 31,9 |
| **50e** | **42,4** | **37,8** |
| 75e | 49,2 | 45,0 |
| 90e | 56,5 | 52,1 |
| 95e | 59,8 | 55,6 |

**FRIEND Registry (Kaminsky et al., Mayo Clin Proc 2022, ~7 800 sujets, CPET clinique US)** — homme 30-39 : P5 28,7 · P25 34,5 · **P50 40,0** · P75 46,0 · P95 54,3.

**Piège majeur.** Les tables « catégorielles » qui circulent partout (PNOĒ, peakvo2trainer, afasteryou : *poor <31, average 35-39, good 44-50, excellent 51-56, superior 57+*) sont **incohérentes avec les percentiles Cooper** : elles classeraient un homme au 50e percentile (42,4) en « above average », et un 39 ml/kg/min en « average » alors qu'il est au ~45e percentile. Ces tables descendent d'éditions ACSM antérieures (2011) et d'échantillons différents. **Utilise les percentiles, pas les étiquettes.**

Conversion utile : `METs × 3,5 = ml/kg/min`.

## 1.2 Méthodes de mesure — précision réelle et coût

| Méthode | Erreur type | Coût / effort |
|---|---|---|
| **CPET labo (masque, analyseur de gaz)** | référence | FR : **108,46 €** (épreuve d'effort vélo/tapis avec ECG, code EQRP002) ; **124 €** avec mesure des échanges gazeux (GLRP004) ; medecindusport.fr affiche **130 € tapis / 120 € vélo, dont 77 € remboursés SS** sur prescription. Certains CMES : **35-45 €**. |
| **Test de Cooper 12 min** | **SEE 3,0-3,5 ml/kg/min** ; r ≈ 0,90 (0,84-0,94) ; validation originale r=0,897 sur 115 aviateurs | gratuit, piste plate, effort maximal réel requis |
| **Protocole de Bruce** | r = 0,85-0,92 ; **±10-15 %** vs mesure directe | tapis, protocole 3 min/palier |
| **Garmin / Firstbeat** | **MAPE ~5 %** en conditions idéales (FCmax connue + ceinture) ; **7,2-7,9 %** en étude indépendante ; **9,4-10,4 % chez les athlètes très entraînés, sous-estimation de 6,3 ml/kg/min** | déjà au poignet |
| **Apple Watch** | **MAPE 13,3-15,8 %, MAE 6,92 ml/kg/min, RMSE 8,85** ; sous-estime les sujets fits, surestime les peu fits (Apple annonce ±1,2 en interne) | déjà au poignet |

**Formules.**
- Cooper : `VO₂max = (distance_m − 504,9) / 44,73` ou `(0,0225 × m) − 11,3`
- Bruce hommes : `VO₂max = 2,94 × T + 7,65` (T = minutes décimales) ; générale : `14,76 − 1,379T + 0,451T² − 0,012T³`
- Cooper, repères 30-39 ans : 2 414 m ≈ 42,7 (≈P50) · 2 816 m ≈ 51,7 · 3 218 m ≈ 60,7 (≈P95)

**Conséquence pour toi.** Un écart de 6-7 ml/kg/min sur une Apple Watch, c'est un déplacement de ~25 percentiles. Les montres servent au **suivi de tendance**, pas au positionnement. Et : **le VO₂max est spécifique au mode d'exercice** — mesuré en natation il est généralement inférieur au VO₂max en course (masse musculaire mobilisée moindre, position horizontale, bradycardie réflexe, FCmax plus basse). Ta montre ne calcule d'ailleurs un VO₂max qu'à partir de la course/vélo, jamais de la nage.

## 1.3 VO₂max et mortalité — Mandsager 2018

**Mandsager K. et al., JAMA Netw Open 2018;1(6):e183605** — https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2707428
122 007 patients Cleveland Clinic, âge moyen 53,4 ans, 59,2 % hommes, suivi médian 8,4 ans (1,1 M personnes-années).

Groupes (METs moyens) : Low <P25 (6,1) · Below avg P25-49 (8,2) · Above avg P50-74 (9,6) · High P75-97,6 (11,4) · **Elite ≥P97,7 (≥2 DS) : 13,8 METs ≈ 48 ml/kg/min**.

| Comparaison | aHR | IC 95 % |
|---|---|---|
| Elite vs Low | **0,20** | 0,16-0,24 |
| Elite vs High | **0,77** | 0,63-0,95 |
| Low vs Elite | 5,04 | 4,10-6,20 |
| Below avg vs Above avg | 1,41 | 1,34-1,49 |

Comparateurs : coronaropathie HR 1,29 · tabac 1,41 · diabète 1,40. **Être « low fitness » pèse plus lourd que fumer.** Conclusion des auteurs : *« no observed upper limit of benefit »*.

## 1.4 Cible d'Attia

Attia publie un plancher (**top 25 % pour son âge**) et une cible haute : viser le niveau **élite (top 1-2 %) des gens d'une à deux décennies plus jeunes**. Il chiffre le bénéfice : passer de « low » à « below average » ≈ **−50 % de mortalité toute cause** ; de « low » à « above average » ≈ **−70 %** (https://peterattiamd.com/category/exercise/vo2-max/).

**Traduction chiffrée pour toi (35 ans, table Cooper) :**
- Plancher Attia (P75, 30-39) : **49,2 ml/kg/min**
- Élite pour ton âge (P95, 30-39) : **59,8**
- Élite d'une décennie plus jeune (P95, 20-29) : **~62-63**
- Seuil « elite » de Mandsager : **~48**

## 1.5 Ce qui est atteignable

**Bacon et al., PLOS ONE 2013** (37 études, 334 sujets, 6-13 semaines d'intervalles ≥3×/sem, 80-90 % VO₂max, ratio travail/repos ≥1:1) : **+0,51 L/min (IC 0,43-0,60)**, taille d'effet 0,86 DS. Les protocoles à intervalles longs (3-5 min, type 4×4 norvégien) montent à **+0,8-0,9 L/min**. → https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0073182
Pour 65 kg : +0,51 L/min ≈ **+7,8 ml/kg/min**.

**HERITAGE (Bouchard et al., 481 sujets, 20 sem.)** : réponse individuelle de **~0 à >1 000 ml/min**, **héritabilité de la trainabilité 47 %**. Le non-répondeur existe. → https://journals.physiology.org/doi/full/10.1152/jappl.1999.87.3.1003

---

# 2. FORCE — standards et allométrie

## 2.1 Standards Strength Level pour 65 kg (percentiles réels sur base massive)

Base : 48,7 M de développés couchés, 25,0 M de squats, 23,0 M de soulevés de terre, 683 384 totaux. Niveaux = percentiles (Beginner P5 · Novice P20 · Intermediate P50 · Advanced P80 · Elite P95). 1RM en kg.

| Mouvement | Beginner | Novice | **Intermediate** | Advanced | Elite |
|---|---|---|---|---|---|
| Développé couché | 42 | 59 | **79** | 102 | 128 |
| Squat | 56 | 79 | **107** | 139 | 174 |
| Soulevé de terre | 68 | 95 | **127** | 164 | 204 |
| Développé militaire debout | 24 | 35 | **50** | 67 | 85 |
| Traction (reps) | <1 | 7 | **14** | 23 | 32 |
| Traction (lestée, kg add.) | −3 | +12 | **+29** | +48 | +68 |
| **Total powerlifting** | 201 | 257 | **323** | 397 | 475 |

**Ratios au poids de corps à 65 kg :**

| | Beg. | Nov. | Int. | Adv. | Elite |
|---|---|---|---|---|---|
| Bench | 0,65× | 0,91× | 1,22× | 1,57× | **1,97×** |
| Squat | 0,86× | 1,22× | 1,65× | 2,14× | **2,68×** |
| Deadlift | 1,05× | 1,46× | 1,95× | 2,52× | **3,14×** |
| OHP | 0,37× | 0,54× | 0,77× | 1,03× | **1,31×** |
| Total | 3,09× | 3,95× | 4,97× | 6,11× | **7,31×** |

Sources : https://strengthlevel.com/strength-standards/male/kg (et pages par mouvement /bench-press/kg, /squat/kg, /deadlift/kg, /shoulder-press/kg, /pull-ups/kg, /powerlifting-standards/kg).

## 2.2 Pourquoi les ratios sont plus favorables aux légers — allométrie

La force est proportionnelle à la **section transversale** du muscle (dimension²) tandis que la masse suit le **volume** (dimension³) : loi carré-cube → exposant théorique **b = 0,67**. Empiriquement en course/haltéro les exposants observés vont de 0,50 (haut du corps) à 0,75 (explosif) selon la tâche.

**Démonstration chiffrée sur les mêmes tables Strength Level (élite, P95) :**

| Poids de corps | Bench élite | ratio | Squat élite | ratio | Deadlift élite | ratio |
|---|---|---|---|---|---|---|
| 65 kg | 128 | **1,97×** | 174 | **2,68×** | 204 | **3,14×** |
| 80 kg | 151 | 1,89× | 206 | 2,58× | 239 | 2,99× |
| 100 kg | 179 | 1,79× | 244 | 2,44× | 279 | 2,79× |

→ **À niveau de percentile identique, le lifter de 65 kg affiche des ratios 8-13 % supérieurs à celui de 100 kg.** Se comparer en « × poids de corps » à un partenaire plus lourd est structurellement flatteur. Utilise les coefficients.

## 2.3 Coefficients de normalisation — formules exactes

**Wilks (original)** : `Coeff = 500 / (a + bx + cx² + dx³ + ex⁴ + fx⁵)`, x = poids en kg.
Hommes : a = −216,0475144 · b = 16,2606339 · c = −0,002388645 · d = −0,00113732 · e = 7,01863e−6 · f = −1,291e−8.
Révision **Wilks-2020** : numérateur 600 et nouveaux coefficients. **L'IPF a abandonné Wilks fin 2018.** → https://en.wikipedia.org/wiki/Wilks_coefficient

**DOTS** (créé par le BVDK / Tim Konertz ; permet la comparaison inter-sexes) : `DOTS = 500 / poly4(bw) × total`, avec `poly4 = A·bw⁴ + B·bw³ + C·bw² + D·bw + E`.
Hommes : A = −0,0000010930 · B = 0,0007391293 · C = −0,1918759221 · D = 24,0900756 · E = −307,75076 (validité 40-210 kg).
Femmes : A = −0,0000010706 · B = 0,0005158568 · C = −0,1126655495 · D = 13,6175032 · E = −57,96288.
→ https://gitlab.com/openpowerlifting/opl-data/-/raw/main/crates/coefficients/src/dots.rs

**IPF GL Points** (standard IPF actuel) : `GL = total × 100 / (A − B·e^(−C·bw))`.
Hommes raw SBD : A = 1199,72839 · B = 1025,18162 · C = 0,009210.
Hommes équipés SBD : 1236,25115 / 1449,21864 / 0,01644. Hommes raw bench seul : 320,98041 / 281,40258 / 0,01008.
→ https://gitlab.com/openpowerlifting/opl-data/-/raw/main/crates/coefficients/src/goodlift.rs

## 2.4 Tes repères en points (calculés à 65 kg)

| Niveau | Total | **DOTS** | **IPF GL** |
|---|---|---|---|
| Beginner | 201 | 159 | 32 |
| Novice | 257 | 204 | 40 |
| **Intermediate** | **323** | **256** | **51** |
| Advanced | 397 | 315 | 62 |
| Elite (P95) | 475 | 376 | 75 |
| Record IPF raw classe 67,5 kg (Bakkelund) | 782 | 620 | 123 |

**L'équivalence DOTS met l'allométrie en chiffres :** un DOTS de 400 demande **505 kg de total à 65 kg**, mais **650 kg à 100 kg** — soit +29 % de charge absolue pour la même « valeur ». Inversement, un total de 400 kg vaut **DOTS 317 à 65 kg** contre **246 à 100 kg**.

**Références absolues, records IPF raw** : classe 74 kg — squat 341 (Perkins), bench 222,5 (Kodama), deadlift 365 (Correa), total 891,5. Classe 67,5 kg — squat 300, bench 213,5, deadlift 344,5, total 782. → https://www.openpowerlifting.org/records

**Note** : ExRx et Symmetric Strength sont en 403 pour les fetchers ; leurs catégories (untrained/novice/intermediate/advanced/elite) sont cohérentes avec Strength Level mais reposent sur des échantillons bien plus petits. Les tables Lon Kilgore 2023 existent (https://lonkilgore.com/resources/Lon_Kilgore_Strength_Standard_Tables-Copyright-2023.pdf) mais sont en images non extractibles.

---

# 3. FORCE DE PRÉHENSION

## 3.1 Normes en kg

**iGRIPS 2025 — normes internationales, ~2,4 M d'adultes** (le plus gros échantillon disponible) :

| Percentile | Homme 30-34 | Homme 35-39 |
|---|---|---|
| 5e | 35,0 | 33,8 |
| 25e | 43,6 | 43,0 |
| **50e** | **49,7** | **49,5** |
| 75e | 55,9 | 56,0 |
| 95e | 64,9 | 65,3 |

**Wang et al. 2018, J Orthop Sports Phys Ther (NHANES 2011-2014)** — moyenne main dominante : **49,7 kg (25-29 ans)**, **50,3 kg (30-34 ans)**. L'article fournit des équations de régression (âge, taille, poids) pour les deux mains. → https://www.jospt.org/doi/10.2519/jospt.2018.7851

**Dodds et al. 2014, PLOS ONE — 60 803 observations sur 49 964 sujets, 12 études britanniques** : **pic médian masculin 51 kg, atteint entre 29 et 39 ans**, puis plateau avant déclin. Centiles approx. hommes 30-40 : P10 ~38-40 · P25 ~44-46 · **P50 ~51** · P75 ~56-58 · P90 ~62-64. → https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0113637

**Seuil de sarcopénie EWGSOP2 (Cruz-Jentoft 2019, Age Ageing)** : **<27 kg chez l'homme** (<16 kg femme) ; test des 5 levers de chaise >15 s. → https://academic.oup.com/ageing/article/48/1/16/5126243

**Position attendue pour toi.** À 65 kg avec 5 séances/sem de musculation, tu devrais être au-dessus de la médiane (≥50 kg). Si tu es sous 45 kg, c'est un signal de faiblesse relative de la chaîne d'avant-bras — pertinent quand on tire beaucoup (tractions, soulevé de terre) et qu'on nage (la natation ne sollicite pas la préhension).

## 3.2 PURE — grip strength et mortalité

**Leong DP et al., Lancet 2015** — 139 691 sujets, **17 pays**, suivi médian 4,0 ans, 3 379 décès. Dynamomètre Jamar. → https://pubmed.ncbi.nlm.nih.gov/25982160/

| Événement | HR par **−5 kg** de grip | IC 95 % |
|---|---|---|
| Mortalité toute cause | **1,16** | 1,13-1,20 |
| Mortalité cardiovasculaire | **1,17** | 1,11-1,24 |
| Mortalité non-CV | 1,17 | 1,12-1,21 |
| Infarctus du myocarde | 1,07 | 1,02-1,11 |
| AVC | 1,09 | 1,05-1,15 |

Résultat marquant : **le grip prédit mieux la mortalité toute cause et CV que la pression artérielle systolique**. Attention à la lecture causale : c'est un marqueur intégratif de santé musculaire et neurologique, pas une cible à entraîner isolément.

## 3.3 Dynamomètres

| Appareil | Prix | Statut |
|---|---|---|
| **Jamar hydraulique / Jamar Plus** | ~300-500 € | Gold standard, référence de toutes les normes ci-dessus |
| **Camry EH101** | **~25-35 €** | Alternative validée (ci-dessous) |
| Takei / Baseline | 150-400 € | Utilisés en recherche |
| Squegg, Vald DynaMo | 100-2 000 € | Connectés, export data, peu de normes |

**Validation Camry EH101 vs Jamar Plus** (PMC11206484 / Nutrients 2024;16:1824) : **r = 0,969 (force max), r = 0,974 (moyenne)** · **ICC 0,968 (Jamar) / 0,971 (Camry)** · biais moyen **0,8 kg** (Jamar plus haut) · **LoA −4,1 à +5,6 kg** · **chez les hommes : biais 0,1 kg, LoA −5,3 à +5,4**. Prévalence de dynapénie 3,67 % (Jamar) vs 5,14 % (Camry) au cutoff p10. Conclusion des auteurs : *« cost-effective alternative to JAMAR Plus »*, avec un léger sur-diagnostic chez la femme.
→ https://pmc.ncbi.nlm.nih.gov/articles/PMC11206484/

**Verdict : le Camry à 30 € est un excellent achat pour un homme** (biais quasi nul), mais les LoA de ±5 kg imposent de ne comparer que Camry-à-Camry dans le temps.

## 3.4 Protocole standardisé ASHT

Assis · **épaule en adduction, rotation neutre** · **coude fléchi à 90°** · avant-bras neutre · **poignet 0-30° d'extension** · dynamomètre réglé sur la **2e position de poignée** · consigne « serre aussi fort que possible » · **3 essais par main en alternance** · **15-30 s de repos entre essais** · noter la **moyenne des 3** (l'usage clinique retient parfois le max — choisis-en un et n'en change plus) · **mesurer les deux mains**.

Pour un suivi : même heure de journée, hors séance de musculation, jamais après une séance de tirage.

---

# 4. AUTRES TESTS FONCTIONNELS

## 4.1 Saut vertical / CMJ — la métrique la mieux documentée

**Normes CHMS (Canadian Health Measures Survey, n = 5 188, 20-69 ans, plateforme Leonardo Mechanograph)**, hauteur de saut en cm :

| Percentile | Homme 30-34 | Homme 35-39 |
|---|---|---|
| 5e | 30,1 | 28,8 |
| 25e | 38,2 | 36,3 |
| **50e** | **45,8** | **43,5** |
| 75e | 52,8 | 50,2 |
| 95e | 59,1 | 56,2 |

Repères complémentaires : médiane masculine réelle sur dispositif Plyomat **52 cm** ; élite >50 cm ; variation intra-niveau ±5-8 cm.

**Validation My Jump.** Balsalobre-Fernández et al., J Sports Sci 2015;33(15):1574-9 — 20 hommes actifs, iPhone 5s vs plateforme de force : **r = 0,995 · ICC = 0,997 · différence moyenne 1,1 ± 0,5 cm**. → https://www.tandfonline.com/doi/full/10.1080/02640414.2014.996184
My Jump Lab (Sensors 2024;24:7897) : **r > 0,91** pour hauteur, force, vitesse, puissance vs plateforme.

**Alternatives** : OptoJump, tapis Chronojump, Just Jump (~500-3 000 €), Vald ForceDecks / Hawkin Dynamics (plateformes, 5 000-15 000 €, API et export). **My Jump 2 (~12 €) est le meilleur rapport précision/prix de toute cette liste.**

## 4.2 Sit-to-rise test (SRT)

**Brito LBB et al., Eur J Prev Cardiol 2014;21(7):892-8** — 2 002 adultes 51-80 ans, suivi médian 6,3 ans, 159 décès (7,9 %). Score /10 (5 pour s'asseoir, 5 pour se relever ; −1 par appui main/genou/avant-bras, −0,5 par déséquilibre). Catégories 0-3 / 3,5-5,5 / 6-7,5 / 8-10.
**Chaque point de moins = +21 % de mortalité toute cause** (p<0,001). → https://academic.oup.com/eurjpc/article/21/7/892/5925784
Limite : cohorte 51-80 ans ; à 35 ans un score de 10/10 est attendu et n'apporte pas d'information discriminante. C'est un test de dépistage, pas de suivi de performance.

## 4.3 Test des pompes

**Yang J et al., JAMA Netw Open 2019;2(2):e188341** — 1 104 pompiers actifs, 10 ans de suivi. **>40 pompes vs <10 : IRR 0,04 (IC 0,01-0,36)**, soit −96 % d'événements cardiovasculaires. Plus fortement associé aux événements CV que la capacité aérobie estimée sur tapis sous-maximal. → https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2724778
Réserve : population masculine très homogène et très active, faible nombre d'événements → IC extrêmement large. À traiter comme un signal, pas comme un facteur de risque calibré.

## 4.4 Functional Movement Screen (FMS)

Score composite /21, seuil de risque **≤14**. Méta-analyses : **sensibilité ~24 %** — *76 % des blessures futures ne sont pas détectées*. Résultats très hétérogènes selon les études (une rapporte OR 3,5, sens. 100 %/spéc. 71,7 %, ce qui est incompatible avec les autres). Conclusion convergente de la littérature : **faible valeur prédictive de blessure**, à n'utiliser que comme un élément parmi d'autres d'un bilan de mobilité.
→ https://www.researchgate.net/publication/282290237 · https://www.functionalmovement.com/Articles/304/fms_summary_of_literature_reviews

## 4.5 Dead hang, farmer's carry, wall sit, gainage — **la mauvaise nouvelle**

**Aucun de ces quatre tests ne dispose de données normatives publiées en population.** Ce qui circule (dead hang « 30-60 s moyenne », « médiane hommes 40 s ») vient de sites de fitness et de calculateurs commerciaux (deadhangs.com, fitnessapie.com, endura.coach, easyagecalculator.com) sans échantillon ni protocole documentés. Les tables « farmer's walk par âge » et « wall sit par âge » sont générées algorithmiquement, pas mesurées.

**Utilisation recommandée : tests purement intra-individuels**, avec protocole verrouillé.
- **Dead hang** : barre pronation largeur d'épaules, sans magnésie ou toujours avec, bras tendus, chrono jusqu'à lâcher. Repères praticiens (non sourcés) : 30 s = base, 60 s = correct, 90-120 s = solide.
- **Farmer's carry** : le format le plus reproductible est le **test de 30 s en charge fixe** ou le **2×½ poids de corps par main sur 50 m**. Note charge, distance ET temps.
- **Wall sit / planche** : chrono unique, dos plaqué, cuisses parallèles.

Le seul test de cette famille avec une base scientifique est le **grip dynamométrique** (§3) — et il est plus reproductible que tous les précédents.

## 4.6 VO₂max relatif vs absolu — quelle expression pour un athlète de 65 kg

- **ml/kg/min (ratio standard)** : pertinent quand on porte son poids (course, montée). C'est l'expression de toutes les tables ci-dessus. **Biais connu : elle avantage systématiquement les légers** et pénalise les lourds, parce que le rapport VO₂/masse n'est pas linéaire.
- **L/min (absolu)** : pertinent en **natation** (le corps est porté par l'eau) et en aviron, où c'est la puissance métabolique totale qui compte. **C'est l'expression qui te désavantage à 65 kg** — et c'est aussi pourquoi les nageurs de haut niveau sont grands et lourds.
- **Allométrique (ml·kg^−b·min^−1)** : exposants rapportés **0,67 (carré-cube) à 0,75** ; en course sur tapis, ~0,75 pour le VO₂max. Aucun consensus (méta-analyse BJSM : *« no consensus has been achieved on the generally accepted exponent b »*).

**Pratique** : suis **les deux**. Un gain de 8 kg de masse en lean bulk fera **baisser mécaniquement ton ml/kg/min de ~11 %** à VO₂ absolu constant — ne l'interprète pas comme une perte de forme. En natation, ton VO₂ absolu (L/min) est la bonne métrique de progrès.

---

# 5. NATATION

## 5.1 SWOLF — utile mais fragile

`SWOLF = temps de la longueur (s) + nombre de cycles sur cette longueur`. **Garmin compte des cycles (1 bras)**, pas des appuis : 16 « strokes » Garmin sur 25 m = 32 appuis. Apple utilise `HKQuantityTypeIdentifierSwimmingStrokeCount` sans définition publique équivalente → **les deux ne sont pas comparables**.

**Non-comparable entre bassins** : la coulée est de longueur fixe (5-8 m), donc 20-30 % d'un 25 m mais seulement 10-15 % d'un 50 m. Le SWOLF 50 m vaut **2,1-2,3×** le SWOLF 25 m, pas 2×. La « normalisation ×25/longueur » des calculateurs est fausse.

Repères crawl 25 m (conventions de coaching, **aucune validation scientifique** — une requête PubMed sur « SWOLF » ne renvoie aucune étude de validation) : élite <30 · bon nageur de club 30-40 · intermédiaire 40-55 · débutant 55-75.

Limites structurelles : addition d'unités hétérogènes ; **dégénérescence** (22 s/17 cycles et 17 s/22 cycles donnent le même SWOLF 39 pour 30 % d'écart de vitesse) ; **gaming trivial** par allongement de la coulée. Usage valide : **suivi longitudinal à allure contrôlée** (ex. SWOLF moyen sur 10×100 à allure CSS).

## 5.2 Critical Swim Speed — la métrique à retenir

**Wakayoshi et al. 1992, Eur J Appl Physiol (PMID 1555562)** : 9 nageurs, v_crit 1,062-1,262 m/s (moy. 1,166) ; **r = 0,949 vs vitesse à l'OBLA**, r = 0,818 vs VO₂ au seuil, r = 0,864 vs 400 m NL.
**Wakayoshi et al. 1993 (PMID 8425518)** : version **200 m + 400 m** ; à 100 % de v_crit sur 1 600 m, **lactatémie stable à ~3,2 mmol/L** ; à 102 %, elle dérive.

```
CSS (m/s) = (D2 − D1) / (T2 − T1) = 200 / (T400 − T200)
Allure CSS (s/100 m) = (T400 − T200) / 2      ← raccourci exact
```

Variante 400/50 (Ginn 1993, AIS) : `CSS = 350 / (T400 − T50)` — plus sensible au bruit, **donne des valeurs ~3 s/100 m plus rapides**. Ne jamais mélanger les deux protocoles dans un suivi.

**Fiabilité (PMC10875687, protocole 200/400, niveau national, 3 répétitions)** : CV des performances <2 % · **erreur type sur CS ≤0,04 m/s, CV <4 %, ICC 0,70-0,90** · D′ inexploitable (CV 13-45 %).

**Le contre-argument à connaître.** Dekerle et al., Int J Sports Med 2005 (PMID 16195984) : **CSS = 92,7 ± 2,6 % de la VAM, v_MLSS = 88,3 ± 2,9 %** — r = 0,87 mais CSS significativement supérieure au MLSS. → **cale les gros volumes seuil à CSS +2 à +3 s/100 m**, pas à CSS pile.

**Protocole terrain** : échauffement 600-800 m → **400 m CLM** → 10-15 min souple → **200 m CLM** → retour au calme. Retest toutes les 6-8 semaines (seuil de progrès détectable ≈ 2-3 s/100 m).

| T400 | T200 | CSS | Allure |
|---|---|---|---|
| 7:00 | 3:20 | 0,909 m/s | 1:50,0/100 |
| 6:30 | 3:05 | 0,976 | 1:42,5/100 |
| 6:00 | 2:50 | 1,053 | 1:35,0/100 |
| 5:30 | 2:35 | 1,143 | 1:27,5/100 |

Zones dérivées (Swim Smooth, standard de facto) : Z1 CSS+15/+30 · Z2 CSS+6/+15 · Z3 CSS−5/+5 · Z4 CSS−10/−5 · Z5 CSS−25/−10 s/100 m. Répartition 70-80 % Z1-Z2, 15-20 % Z3, 5-10 % Z4-Z5.

## 5.3 Indices techniques — valeurs mesurées

| Population | Épreuve | Distance/cycle | Fréquence | Vitesse | Stroke Index |
|---|---|---|---|---|---|
| Experts 20 ans, 700 pts FINA (Costa 2020, PMC7142514) | 200 NL (1:57,94) | **2,48 ± 0,14 m** | 0,69 Hz (41,4 c/min) | 1,70 m/s | **4,22 ± 0,31** |
| Élite 18 ans, 704 pts (Costa 2023, PMC10250633) | 100 NL, 1er 50 | 2,12 ± 0,25 | 0,84 Hz (50,4) | 1,76 m/s | 3,74 ± 0,43 |
| idem, 2e 50 | | 2,14 ± 0,23 | 0,79 Hz (47,4) | 1,66 m/s | 3,55 (−4,9 %) |
| **Masters 39,9 ans, 73,6 kg** (Neiva 2021, PMC8038111) | 25 NL max | — | — | **v moy 1,52-1,57 m/s** | — |

`Stroke Index = vitesse × distance par cycle` (m²/cycle/s). `DPS = 25 / nb de cycles` en bassin de 25 m.

Grille DPS crawl homme adulte (25 m) : débutant 1,0-1,3 m (19-25 cycles) · amateur régulier 1,3-1,7 (15-19) · bon amateur 1,7-2,0 (12-15) · masters compétitif 2,0-2,3 (11-12) · élite 2,1-2,6.

**Constat directeur (Costa 2020, modèle multivarié) : la vitesse à 4 mmol/L explique 59 % de la variance de performance sur 200 m ; le stroke index n'ajoute que 14 %.** → **pour un amateur, développer la CSS rapporte davantage que polir la technique.**

**Index de coordination (IdC), Chollet et al., Int J Sports Med 2000 (PMID 10683100)** — 43 nageurs, décalage entre phases propulsives des deux bras en % du cycle : **IdC <0 = rattrapé · =0 = opposition · >0 = superposition**. Meilleurs nageurs à vitesse max : **+2,53 %** ; moins experts à vitesse lente : **−9,4 %**. Phase propulsive 43,1 → 49,0 % du cycle quand la vitesse monte. Non mesurable par montre — analyse vidéo image par image requise.

## 5.4 Temps de référence — hommes 30-39, crawl

**Standards USMS 2026, bassin 50 m (LCM), catégorie 35-39** (AAAA = temps qualificatif National) :

| | AAAA | AAA | AA | A | BB | B |
|---|---|---|---|---|---|---|
| 50 | 29,06 | 30,44 | 31,83 | 33,21 | 35,98 | 38,75 |
| 100 | 1:04,32 | 1:07,38 | 1:10,45 | 1:13,51 | 1:19,63 | 1:25,76 |
| 200 | 2:26,30 | 2:33,27 | 2:40,23 | 2:47,20 | 3:01,13 | 3:15,07 |
| 400 | 5:22,92 | 5:38,30 | 5:53,67 | 6:09,05 | 6:39,81 | 7:10,56 |
| 1500 | 22:54,10 | 23:59,53 | 25:04,97 | 26:10,40 | 28:21,27 | 30:32,13 |

(30-34 ans, AAAA : 50 = 28,13 · 100 = 1:03,10 · 200 = 2:24,83 · 400 = 5:14,01 · 1500 = 23:30,10.)

**Grille de lecture pratique, bassin 50 m :**

| Profil | 50 | 100 | 400 | 1500 |
|---|---|---|---|---|
| Loisir débutant | 45-55 s | 1:45-2:10 | 8:30-10:30 | 36-45 min |
| Loisir confirmé / triathlète moyen | 35-42 s | 1:20-1:35 | 6:30-7:30 | 27-32 min |
| **Bon amateur (≈A/BB USMS)** | 32-36 s | 1:12-1:20 | 6:00-6:40 | 26-29 min |
| Masters compétitif national (AAA/AAAA) | 28-30 s | 1:03-1:07 | 5:14-5:38 | 22:54-24:00 |
| **Élite masters 30-39 (records du monde)** | 22,13-22,72 | 49,80-50,55 | 3:58,12-4:00,78 | 15:25,79-16:00,04 |

Records du monde masters 30-34 : Schoeman 22,13 (50) · Townsend 49,80 (100) / 1:49,56 (200) / 3:58,12 (400) · Wolfgarten 8:08,53 (800) / 15:25,79 (1500). 35-39 : Razeto 22,72 · Owen 50,55 · Hirara 1:51,84 · Revishvili 4:00,78 et 8:17,65 · Stoychev 16:00,04.

**Points World Aquatics (ex-FINA)** — le seul indicateur qui met 50 m et 1500 m sur la même échelle :

```
P = 1000 × (B / T)³        (tronqué à l'entier)
```
`B` = record du monde en vigueur (coupure au 31 décembre pour le LCM, 31 août pour le SCM). Bases hommes LCM actuelles : 50 = 20,88 · 100 = 46,40 · 200 = 1:42,00 · 400 = 3:39,96 · 800 = 7:32,12 · 1500 = 14:30,67.
Barème : 1:30 au 100 = **137 pts** · 1:20 = 195 · 1:10 = 291 · 1:04,32 = 375. Sur 400 : 7:00 = 143 · 6:30 = 179 · 5:22,92 = 316.
Ordres de grandeur : **150-250 = loisir régulier · 250-400 = bon amateur/masters national · 700-800 = élite masters · 900+ = international.** Attention : la formule est cubique — gagner 100 points en bas d'échelle est bien plus facile qu'en haut.
→ https://www.worldaquatics.com/swimming/points · https://www.usms.org/events/national-championships/pool-national-championships/national-qualifying-times · FFN Maîtres : https://ffn.extranat.fr/webffn/mtr_records.php?idact=mtr

## 5.5 Matériel et précision réelle

**Garmin** — en bassin : accéléromètre seul (longueur du bassin à régler), fournit longueurs, distance, allure, cycles, type de nage, SWOLF, repos auto. **CSS native** sur Swim 2, FR 745, fēnix 7, Venu 4 et suivants. En eau libre : GPS, pas de SWOLF, pas de virages. FC sous l'eau **stockée en mémoire et diffusée après** — pour du temps réel il faut une HRM-Pro/HRM-Swim.

**Apple Watch** — Pool Swim avec détection automatique des séries et des repos, types de nage, Water Lock auto. **Pas de SWOLF natif** (il faut MySwimPro / Swim.com via HealthKit).

**FORM Smart Swim Goggles 2** — **149 $ (LT, sans cardio) / 199 $ / 259 $ (PRO)**. Affiche en temps réel dans le verre : allure, distance, temps, **fréquence de cycle, nombre de cycles, DPS**, splits. Batterie 14 h. Précision auto-déclarée par le constructeur (aucune validation indépendante trouvée) : distance 99,8 %, temps 96,6 %. Premium 15 $/mois ou 119 $/an (HeadCoach, 1 500+ séances guidées, sync TrainingPeaks). → https://www.formswim.com/pages/compare-goggles

**Phlex Edge** : 159 $/an total (120 $ d'abonnement + 69 $ de Polar Verity Sense porté à la tempe) — FC nettement plus fiable qu'au poignet. **TritonWear** : 287 $/athlète/an, capteur inclus, 30+ métriques/longueur — **produit orienté équipes**. **Whoop : ne fournit ni distance ni longueurs ni métriques natation** — inutile ici.

**Ce que disent les études de validation :**
- Brunner et al., ISWC '19 (ETH Zurich), 17 h, 40 nageurs masters, conditions non contrôlées : CNN → **F1 = 99,2 % pour le comptage de longueurs**, **F1 = 97,4 % pour la reconnaissance de nage**. Les auteurs jugent les appareils du commerce *« not accurate enough to support a serious training regimen »*.
- Delgado-Gonzalo et al., IEEE EMBC 2016 (PMID 28325014), 646 longueurs : détection de longueur **99,7-100 %**, classification de nage sens./spéc. **>98 %**.
- **Cosoli et al., Sensors 2022 (PMID 35808223)** — Polar Vantage V2 et Garmin Venu Sq vs ceinture Polar H10 : en natation, **l'écart moyen passe de 13 à 56 bpm** et l'écart-type de 49 à 52 bpm ; dégradation croissante avec l'intensité. → **la FC optique au poignet en natation est inexploitable.**

**Export / API** : la voie propre est le **fichier .FIT** (SDK C/C++/C#/Java/JS/ObjC/Python/Swift + FitCSVTool) — les données bassin sont dans les messages `length` (durée, cycles, nage, SWOLF par longueur) et `lap`. → https://developer.garmin.com/fit/overview/ Le **Garmin Connect Developer Program** (Health API, Activity API, Training API, Courses API) est orienté partenaires, éligibilité et tarifs non publics. **HealthKit** expose `DistanceSwimming`, `SwimmingStrokeCount`, `HKMetadataKeySwimmingStrokeStyle` et les événements `lap`. **Strava n'expose ni SWOLF ni données par longueur.**

---

# 6. COMPOSITION CORPORELLE

## 6.1 Précision réelle par méthode

| Méthode | Erreur / biais vs référence | Reproductibilité | Coût |
|---|---|---|---|
| Modèle 4C | référence (~1 pt %MG) | — | recherche |
| **DXA** | ±1,5-3 pts vs 4C ; biais machine-dépendant | **LSC masse grasse 484-626 g ; masse maigre 618-734 g** | 80-300 € (FR) |
| Pesée hydrostatique | ~2-2,5 pts | SEM <0,72-0,75 %MG | rare en FR |
| **Bod Pod** | ~2-3 pts | SEM 0,70 %MG, **MDC 1,93 %** | rare en FR |
| **Plis Jackson-Pollock** | SEE 2,0-2,2 kg de MMG ; **J&P 7 sites sous-estime le %MG de 7,22 pts chez l'homme** | dépend de l'opérateur | pince 30-260 € |
| **BIA multi-fréq. pro (InBody 770)** | **MAE 3,9 pts de %MG ; biais −3,4 pts ; masse maigre +2,7 kg ; r² 0,96** | excellente | 0-30 €/mesure |
| **BIA grand public (Withings)** | **erreur médiane masse grasse −3,7 kg (IQR −8,0/+0,3)** ; poids excellent (0,25 kg) | bonne mais fausse | 100-400 € |
| Ultrasons A-mode | LoA −5,9 à +6,3 pts | ICC 0,93 | 2 000 €+ |
| Scanner 3D IR | sous-estime significativement | bonne | — |
| **Photo smartphone (VBC, CNN)** | **MAE 2,16 ± 1,54 % ; biais −0,42 % (ns) ; LoA −5,5/+4,7** — meilleur que toutes les BIA testées | — | app |

Sources clés : Slater 2023 IJSNEM (PMID 36270627) · Henriksen 2021 (PMID 34330484) · Cheung 2020 (PMID 33132075) · Muntean 2023 Life (PMID 37374098) · Kuo 2020 PLoS ONE (PMID 32706814) · Jagim 2023 (PMID 37637224) · **Potter 2022 BMJ Nutr Prev Health, 795 Marines, InBody 770 vs iDXA (PMID 36619314)** · **Frija-Masson 2021 JMIR mHealth, Withings vs DEXA (PMID 33929337)** · **Majmudar 2022 npj Digital Medicine (PMID 35768575)**.

**Trois points opérationnels décisifs :**
1. **Hologic et GE Lunar ne sont pas interchangeables** (Krueger 2016 PMID 26071169 ; Kim 2026 PMID 41850323). Changer de centre = repartir de zéro.
2. **La BIA est massivement sensible à l'hydratation** — Ugras 2020 (PMID 32182203) : chez l'homme, la masse grasse est surestimée de **+2,08 % après 500 mL d'eau, +3,80 % à 1 L, +5,88 % à 1,5 L, +7,92 % à 2 L**. Nickerson 2017 (PMID 28415069) : erreur de 2,5-4,9 % après exercice. **Avec 4 séances de natation par semaine, ta BIA sera systématiquement bruitée** si tu ne mesures pas à jeun, vessie vide, avant l'entraînement.
3. **Le Bod Pod a un effet d'apprentissage** : SEM du %MG 1,04 % sur les essais (1,2) contre 0,66 % sur (3,4) → **jeter le premier essai**. Et exiger la **mesure** du volume gazeux thoracique, pas sa prédiction (Wagner 2025, PMID 40560408 : SEE 0,63-0,66 L, 25-37 % de grosses erreurs selon l'équation).

**Dose DXA : 2-4 µSv** (vs 2,5-3,0 **mSv** pour un scanner CT), soit ~½ journée d'irradiation naturelle. **La dose n'est pas un facteur limitant de la fréquence.**

## 6.2 DEXA en France

**Prix : 80-300 €, cible réaliste 120-180 €.** Non remboursé pour la composition corporelle. Distinction juridique clé : **l'ostéodensitométrie** (densité osseuse, sur prescription) est remboursée à 70 % sous conditions ; **l'analyse de composition corporelle** est accessible sans ordonnance et **non prise en charge** — même machine, même examen, indication différente.

Où : annuaire national avec carte — **https://zenit.fit/outils/dexa/** (13 centres recensés en Île-de-France seule, couverture Lyon/Marseille/Toulouse/Bordeaux/Nantes + 14 autres villes). **DexaScan Paris** (Puteaux, formules Complet / Basique / Suivi 2 scans sur 18 mois) : https://dexascan.fr/. Sinon : centres de radiologie privés (demander explicitement « DXA corps entier avec analyse de composition corporelle »), cliniques du sport, services d'endocrinologie-nutrition.

**Fréquence utile — le calcul qui tranche.** LSC DXA masse maigre = 618-734 g. À 0,25-0,5 %/sem de 65 kg (163-325 g de poids total, dont ~80-195 g de masse maigre), il faut **4 à 9 semaines pour dépasser le seuil de détection**. → **DXA tous les 4-6 mois, même machine.** Trois scans par an ≈ 360-540 €. Mesurer plus souvent revient à acheter du bruit.

## 6.3 % de masse grasse — références homme

Table ACE (convention professionnelle, **sans publication primaire de validation**) : essentielle 2-5 % · **athlètes 6-13 %** · fitness 14-17 % · acceptable 18-24 % · obésité ≥25 %.

**Ces chiffres sont inutilisables sans préciser la méthode** : 15 % au DXA, 15 % à la pince J&P et 15 % à la Withings désignent trois réalités physiques différentes (J&P sous-estime de 7,2 pts, InBody de 3,4 pts).

**Lean bulk** : démarrer entre ~10 et ~15 % MG (DXA), couper vers 15-18 %. **Aucune étude randomisée ne valide ces seuils** — c'est un consensus de praticiens, lacune reconnue explicitement par Slater 2019. Ne pas descendre durablement sous 8-10 % : Mitchell 2018 (PMID 29490578) documente chez 9 bodybuilders naturels de fortes baisses de testostérone totale et libre et d'IGF-1, attribuées au **déficit énergétique prolongé** (protéines maintenues à 2,8-3,1 g/kg), avec récupération en 4 semaines post-compétition.

Pas de valeurs de référence spécifiques aux nageurs trouvées en source primaire.

## 6.4 FFMI

```
FFMI = masse maigre (kg) / taille (m)²
FFMI normalisé = FFMI + 6,3 × (1,80 − taille en m)
```
**Kouri EM, Pope HG, Katz DL, Oliva P. Clin J Sport Med 1995;5(4):223-228 (PMID 7496846)** — 157 athlètes (83 utilisateurs de stéroïdes, 74 non). **Non-utilisateurs : jusqu'à 25,0.** Mr. America 1939-1959 : moyenne 25,4. Utilisateurs : « beaucoup dépassaient facilement 25, certains 30 ».

Grille (synthèse, pas une table officielle) : <18 faible · 18-20 moyen · 20-22 bien entraîné · 22-23 très avancé · 23-25 élite naturelle · >25 « plafond ».

**Les critiques du seuil de 25, par ordre de force :**
1. **Trexler et al., JSCR 2017 (PMID 27930454)** — 235 footballeurs NCAA D-I/D-II, DXA, normalisation à 180 cm : **62 sujets (26,4 %) au-dessus de 25 kg·m⁻²** ; moyenne 23,7 ± 2,1 ; **97,5e percentile 28,1 ; maximum observé 31,7**. Les auteurs proposent explicitement **28,1** comme limite supérieure plus adaptée. Confirmé par Fields 2024 (PMID 38665859), étendue 18,1-27,7 en DIII.
2. **25 n'était pas un plafond biologique mais un maximum observé** dans un échantillon fini — une statistique d'ordre. Un échantillon plus grand donne mécaniquement un maximum plus élevé.
3. **Non-utilisation auto-déclarée** dans des salles de Boston, et comparateur « Mr. America 1939-1959 » supposé naturel alors que la testostérone de synthèse existe depuis les années 1930.
4. **Le FFMI dépend entièrement de la méthode de mesure de la masse maigre.** L'InBody surestime la MMG de +2,7 kg vs DXA → **+0,9 point de FFMI** pour un homme de 1,75 m. Comparer un FFMI mesuré en BIA à un seuil issu d'une autre méthode est méthodologiquement invalide.
5. Le coefficient 6,3 n'a jamais été validé indépendamment.

**Calcul pour toi à 65 kg / 12 % MG (masse maigre 57,2 kg) :**

| Taille | FFMI brut | FFMI normalisé |
|---|---|---|
| 1,70 m | 19,8 | **20,4** |
| 1,75 m | 18,7 | **19,0** |
| 1,80 m | 17,7 | **17,7** |

Poids nécessaire pour un FFMI cible à 12 % MG : à **1,75 m** — FFMI 20 → 69,6 kg · FFMI 22 → 76,6 kg · FFMI 24 → 83,6 kg. **Ta taille est le paramètre manquant** : sans elle aucun objectif chiffré ne tient.

## 6.5 Vitesse de prise de masse propre

**Iraki, Fitschen, Espinar, Helms — Sports (Basel) 2019;7(7):154 (PMID 31247944)**, la seule revue dédiée à l'off-season du bodybuilder naturel :
- **Surplus 10-20 %**
- **Gain de 0,25-0,5 % du poids de corps / semaine** (débutants-intermédiaires ; les avancés doivent être plus conservateurs)
- **Protéines 1,6-2,2 g/kg/j**, 0,40-0,55 g/kg par repas, 3-6 repas
- Lipides 0,5-1,5 g/kg · glucides ≥3-5 g/kg · créatine 3-5 g/j

**Appliqué à 65 kg : 163-325 g/semaine (0,7-1,4 kg/mois) · 104-143 g de protéines/j · 26-36 g par repas.**

**La preuve empirique contre le dirty bulk — Garthe et al., Eur J Sport Sci 2013 (PMID 23679146)** : 39 athlètes élite, 8-12 semaines, RCT. Groupe encadré 3 585 kcal/j vs ad libitum 2 964 kcal/j.
- **Masse grasse : +15 ± 4 % vs +3 ± 3 %**
- **Gain de masse maigre : AUCUNE différence**
- Gains de force similaires, **performance en sprint dégradée** dans le groupe suralimenté.
→ **+620 kcal/j ont produit 5× plus de gras et zéro muscle supplémentaire.**

Le versant symétrique — Garthe 2011 IJSNEM (PMID 21558571) : perte lente 0,7 %/sem → **masse maigre +2,1 %** ; perte rapide 1,4 %/sem → **−0,2 %**, pour une perte de poids totale identique. **La vitesse détermine la composition du changement, pas son ampleur.**

**Slater et al., Front Nutr 2019 (PMID 31482093)** est explicite : *« the specific energy surplus required to facilitate muscle hypertrophy is unknown »* et les recommandations classiques *« have never been validated in a resistance training population »*. → **pilote par le taux de gain observé, pas par un calcul de surplus.**

ISSN protéines (Jäger 2017, PMID 28642676) : 1,4-2,0 g/kg/j en général, 2,3-3,1 en hypocalorie chez les entraînés, 0,25 g/kg ou 20-40 g par prise, **700-3 000 mg de leucine par prise**, toutes les 3-4 h, caséine pré-sommeil 30-40 g. ISSN diètes (Aragon & Schoenfeld 2017, PMID 28630601). Helms 2014 (PMID 24864135) pour la phase de sèche : 0,5-1 %/semaine.

**Ratio muscle:gras attendu : aucune donnée validée.** Ordre de grandeur praticien (non sourcé) : débutant 70:30 → intermédiaire 50:50 → avancé 30:70.

## 6.6 Spécificité végétarienne

**L'étude décisive — Hevia-Larraín, Gualano, …, Phillips, Roschel. Sports Med 2021;51(6):1317-1330 (PMID 33599941)** : 19 végans vs 19 omnivores, 12 semaines de musculation supervisée, **protéines égalisées à 1,6 g/kg/j** (soja vs whey).
- **Masse maigre des jambes : VEG +1,2 ± 1,0 kg vs OMN +1,2 ± 0,8 kg**
- Force leg-press : +97 ± 38 vs +117 ± 35 kg
- **Aucune différence entre groupes.**
→ **À 1,6 g/kg/j, être végétarien n'est pas un handicap pour l'hypertrophie.** La moindre réponse anabolique aiguë des protéines végétales ne se traduit pas en différence chronique.

**Faut-il majorer ?** Ciuris et al., Nutrients 2019 (PMID 31835510) : **DIAAS supérieur de 11 % et protéines disponibles supérieures de 43 % chez les omnivores** → les auteurs recommandent **~+10 g/j** chez le végétarien. Chiffre contesté publiquement (Genoni 2020, PMID 32340171). **Pragmatique : vise le haut de la fourchette ISSN → 1,8-2,2 g/kg = 117-143 g/j.**

**DIAAS mesurés :** lait pasteurisé **123** · yaourt 110-120 · œufs cuits **>75** · tofu **79-91** · lait de soja 78-88 · analogue quinoa-pois extrudé 89 · concentré de maïs 64 · soja entier cuit <60 · concentré d'orge 45.
→ **Le soja transformé est la meilleure protéine végétale**, et comme tu es lacto-ovo, **laitages et œufs résolvent structurellement le problème de qualité** — avantage majeur sur les végans. Pour 2,5-3 g de leucine : ~30-35 g de protéines de soja (~8 % leucine) contre ~25 g de whey (~11 %).

**Micronutriments, avec chiffres :**
- **Créatine — le plus fort ROI.** Burke, Chilibeck, …, Tarnopolsky, MSSE 2003 (PMID 14600563) : créatine musculaire de base **117 mmol/kg chez les végétariens vs 130 chez les non-végétariens (−10 %)** ; après 8 semaines, **les végétariens supplémentés progressent plus que les non-végétariens supplémentés** (TCr, PCr, tissu maigre, travail total, p<0,05). Revue systématique Kaviani 2020 (PMID 32349356) : gains « souvent supérieurs aux omnivores ». **Dose : 3-5 g/j de monohydrate en continu.** ⚠️ Bonne 2025 (PMID 40939139) : charge à 0,3 g/kg/j × 7 j → **+1,15 kg de « masse maigre » DXA**, très majoritairement de l'eau intramusculaire. **Commence la créatine ≥4 semaines avant ton DXA de référence.**
- **B12** : 250 µg/j de cyanocobalamine (essai dose-réponse MATCOBIND : +104,9 pg/mL à 250 µg vs +47,5 à 50 µg). Doser B12 + homocystéine + acide méthylmalonique 1×/an.
- **Iode — le déficit le plus sévère et le plus négligé.** Eveleigh et al., Br J Nutr 2023 (PMID 36912094) : végans, **iodurie médiane 12,2 µg/L** (optimum OMS 100-200 ; carence sévère <20) et **apport 17,3 µg/j pour un besoin de 150**. Ton statut lacto-ovo te protège partiellement. Sel iodé + doser iodurie et TSH — un déficit thyroïdien sabote directement une prise de masse.
- **Fer** : Luna et al., Curr Nutr Rep 2026 (PMID 42105036) — *« vegetarian athletes are not inherently at greater risk of iron deficiency »* (apports totaux équivalents + adaptation de l'absorption). Doser **ferritine + CRP** (la ferritine seule est ininterprétable chez un sportif).
- **Zinc** : apports et concentrations sériques plus bas chez les végétariens (VeChi Youth 2025, PMID 40694126). Cible ~16 mg/j. Trempage/germination/fermentation contre les phytates. ⚠️ Le multiplicateur souvent cité de +50 % (IOM) n'a pas pu être confirmé en source primaire.
- **Oméga-3** : Indice O3I <4 % = risque CV élevé, >8 % = protecteur. ⚠️ **Aucun essai avec dose EPA/DHA + delta d'O3I chez des végétariens n'a été trouvé.** Recommandation extrapolée : **250-500 mg/j d'EPA+DHA d'huile d'algue** (la conversion ALA→EPA ~5-8 %, →DHA <1 %, ne suffit pas).
- **Vitamine D** : piscine couverte + salle + latitude française = risque élevé. Doser 25(OH)D en fin d'hiver.

**Interférence natation × musculation.** Conceição et al., J Appl Physiol 2026 (PMID 41369592), 16 semaines, biopsies + synthèse myofibrillaire (D₂O) : *« Sixteen weeks of concurrent training did not inhibit molecular mechanisms associated with muscle hypertrophy »* — mais **gains de force supérieurs en musculation seule (p=0,016)**. Le vrai coût est **énergétique** : 4 séances de natation ajoutent une dépense substantielle qui transforme un « surplus » théorique en maintien réel. C'est probablement la première cause d'échec de prise de masse chez les nageurs.

---

# 7. TABLEAU DE BORD RECOMMANDÉ

| Métrique | Fréquence | Outil | Coût | Export/API |
|---|---|---|---|---|
| **Poids** (moyenne glissante 7 j, à jeun) | quotidien | balance simple | ~30 € | Withings API OAuth2 (https://developer.withings.com/api-reference/) ; CLI tiers `withings-export-cli` |
| **CSS natation** (400+200) | 6-8 sem | chrono / montre | 0 | .FIT → FitCSVTool |
| **DPS + fréquence de cycle** | chaque séance | Garmin ou FORM | — | messages `length` du .FIT |
| **1RM ou e1RM** (SBD + OHP) | 8-12 sem | barre | — | Hevy (API Pro + export CSV, https://api.hevyapp.com/docs/), Strong CSV |
| **DOTS / IPF GL** | à chaque test 1RM | formules §2.3 | 0 | calcul local |
| **Grip dynamométrique** | mensuel | Camry EH101 | ~30 € | relevé manuel |
| **CMJ** | mensuel | My Jump 2 | ~12 € | export CSV in-app |
| **VO₂max estimé** | continu | Garmin | — | .FIT / Garmin Connect |
| **VO₂max mesuré** | 1×/an | CPET labo | 108-130 € (77 € remboursés sur prescription) | rapport PDF |
| **DXA** | 4-6 mois, même machine | zenit.fit annuaire | 120-180 € | rapport PDF |
| **Plis cutanés** | 2×/mois | Slim Guide | ~30 € | tableur |
| **Bilan sanguin** | 1×/an | labo | — | B12 + homocystéine + MMA, ferritine + CRP, 25(OH)D, TSH + iodurie, zinc |

**Cibles chiffrées, profil 65 kg / 35 ans :**
- VO₂max : plancher **49,2** (P75) → cible **59,8** (P95 30-39) → ambition Attia **~62** (P95 20-29)
- Total powerlifting : intermédiaire **323 kg** (DOTS 256) → avancé **397 kg** (DOTS 315) → élite **475 kg** (DOTS 376)
- Grip : ≥**50 kg** (P50) → **56 kg** (P75) → **65 kg** (P95)
- CMJ : ≥**45,8 cm** (P50 30-34) → **52,8** (P75) → **59,1** (P95)
- CSS : bon amateur **1:20-1:40/100 m** → masters compétitif **1:05-1:20**
- Prise de masse : **163-325 g/semaine**, protéines **117-143 g/j**, créatine **3-5 g/j**

---

# 8. LACUNES ET RÉSERVES

1. **Tables VO₂max catégorielles vs percentiles : incohérentes.** Les percentiles Cooper/ACSM et FRIEND diffèrent aussi entre eux de ~2,4 ml/kg/min à la médiane (42,4 vs 40,0) — populations différentes (ACLS = sujets sains volontaires, FRIEND = CPET clinique).
2. **Attia ne publie pas de cible chiffrée en ml/kg/min** — les valeurs citées (« top 1-2 % de gens deux décennies plus jeunes ») proviennent de sites secondaires, pas de son site.
3. **Aucune donnée normative publiée pour dead hang, farmer's carry, wall sit, planche.** Tout ce qui circule est commercial et non mesuré.
4. **FMS : sensibilité ~24 %** — ne pas l'utiliser comme filtre de blessure.
5. **SWOLF : aucune validation scientifique** (requête PubMed vide). Les bandes de niveau sont des conventions de coaching.
6. **Aucun ratio muscle:gras validé** en fonction du surplus, ni de seuil de %MG validé pour démarrer/arrêter une prise de masse (lacunes reconnues par Slater 2019).
7. **Tables ACE de %MG : pas de publication primaire de validation.** Pas de valeurs de référence spécifiques aux nageurs trouvées.
8. **Aucun essai EPA/DHA avec Indice Oméga-3 chez des végétariens** — la dose de 250-500 mg est une extrapolation. Multiplicateurs fer/zinc IOM non confirmés en source primaire.
9. **Prix InBody en France** : recherche bloquée par CAPTCHA. Ordre de grandeur estimé 0-30 €/mesure, à vérifier localement.
10. **ExRx, Symmetric Strength, Mayo Clin Proc, AHA Journals, ScienceDirect, StrongerByScience** ont tous renvoyé des 403 aux fetchers — les tables FRIEND détaillées et les standards ExRx viennent donc de sources secondaires citant ces publications.
11. **Ta taille est inconnue** — tous les calculs de FFMI et d'objectif de poids du §6.4 sont conditionnels.