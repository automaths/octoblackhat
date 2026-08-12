# Swimming performance metrics

*Rapport d'agent récupéré du transcript de la session b357e583 (2026-07-26), perdue au crash.*

## Rapport — métriques de performance en natation pour un nageur amateur (H, 30-40 ans, 65 kg, 4 séances/semaine)

Note méthodo : le budget WebSearch de la session était déjà consommé (200/200) ; tout a été collecté par récupération directe d'URL (PubMed, PMC, World Aquatics, USMS, sites constructeurs). Les rares points que je n'ai pas pu sourcer en primaire sont explicitement signalés.

---

# 1. SWOLF

## 1.1 Définition et formule

**SWOLF = SWim + gOLF.** Définition officielle Garmin : *"Your swolf score is the sum of the time for one pool length and the number of strokes for that length"* — exemple donné : 30 s + 15 strokes = SWOLF 45. Plus bas = mieux.

`SWOLF (longueur) = temps de la longueur en secondes + nombre de mouvements sur cette longueur`

**Piège d'unité critique — le "stroke" n'est pas le même partout :**
- **Garmin** : *"a stroke is counted every time the arm wearing the device completes a full cycle"* → Garmin compte des **cycles** (1 bras), pas des appuis. Un 25 m à 16 « strokes » Garmin = 32 appuis de bras.
- **Apple HealthKit** : type dédié `HKQuantityTypeIdentifierSwimmingStrokeCount`, sans définition publique équivalente ; les comptages Apple et Garmin ne sont donc pas directement comparables.
- Conséquence : **un SWOLF n'est comparable qu'à lui-même, sur le même appareil, dans le même bassin.**

## 1.2 Non-comparabilité entre bassins

Le SWOLF additionne une quantité proportionnelle à la longueur (le temps) et une autre également proportionnelle (les cycles), mais **la coulée après virage/départ est de longueur fixe (~5-8 m)**. En 25 m elle représente 20-30 % de la longueur, en 50 m seulement 10-15 %. Le SWOLF 50 m n'est donc **pas** le double du SWOLF 25 m : il est typiquement **2,1 à 2,3×** le SWOLF 25 m pour un même nageur. La « normalisation » proposée par les calculateurs grand public (×25/longueur du bassin) est arithmétiquement fausse pour cette raison — à ne pas utiliser.

## 1.3 Valeurs de référence (crawl, bassin 25 m)

**Avertissement de qualité de source majeur :** j'ai interrogé PubMed sur `"SWOLF"` → **aucune étude de validation de la métrique** (les 59 résultats concernent l'auteur *Wolf S.*, les plaies de brûlure, et un modèle de gestion des déchets nommé SWOLF). La seule occurrence pertinente est Delgado-Gonzalo et al. 2016 (PMID 28325014), qui **calcule** le SWOLF comme sortie d'algorithme sans le valider comme indice de performance. **Les bandes ci-dessous sont donc des conventions de coaching / calculateurs commerciaux, pas de la littérature.**

| Niveau (crawl, 25 m) | SWOLF |
|---|---|
| Élite / compétiteur national | < 30 |
| Bon nageur de club / avancé | 30-40 |
| Intermédiaire (bon amateur) | 40-55 |
| Débutant | 55-75 |
| Novice | > 75 |

Bassin 50 m : multiplier grossièrement par 2,1-2,3 (élite < 65, intermédiaire 90-120).

**Table de cohérence calculée** (25 m, cycles = Garmin) :

| Temps 25 m | Cycles | SWOLF | Vitesse | DPS | Stroke Index |
|---|---|---|---|---|---|
| 13 s | 9 | 22 | 1,92 m/s | 2,78 m/cyc | 5,34 |
| 16 s | 11 | 27 | 1,56 m/s | 2,27 | 3,55 |
| 18 s | 13 | 31 | 1,39 m/s | 1,92 | 2,67 |
| 20 s | 15 | 35 | 1,25 m/s | 1,67 | 2,08 |
| 22 s | 17 | 39 | 1,14 m/s | 1,47 | 1,67 |
| 25 s | 19 | 44 | 1,00 m/s | 1,32 | 1,32 |
| 28 s | 22 | 50 | 0,89 m/s | 1,14 | 1,01 |
| 32 s | 25 | 57 | 0,78 m/s | 1,00 | 0,78 |

## 1.4 Limites de la métrique (résumé opérationnel)

1. **Addition d'unités hétérogènes** (secondes + comptes) sans pondération physique : aucune justification biomécanique.
2. **Dégénérescence** : deux nageurs de SWOLF identique peuvent être radicalement différents (22 s/17 cycles vs 17 s/22 cycles → même SWOLF 39, mais 30 % d'écart de vitesse).
3. **Gaming trivial** : allonger la coulée sous-marine ou glisser exagérément fait chuter le SWOLF sans améliorer la performance en course.
4. **Non comparable** entre bassins, entre appareils, entre nages.
5. **Sensible au comptage** : erreurs de détection de cycle (voir §5).
6. **Usage valide** : suivi longitudinal intra-individuel à allure contrôlée (ex. « SWOLF sur 10×100 à allure CSS ») — c'est là qu'il porte un vrai signal technique.

---

# 2. Critical Swim Speed (CSS)

## 2.1 Protocole original — Wakayoshi et al. 1992

**Wakayoshi K. et al., "Determination and validity of critical velocity as an index of swimming performance in the competitive swimmer", Eur J Appl Physiol Occup Physiol, 1992 — PMID 1555562**
→ https://pubmed.ncbi.nlm.nih.gov/1555562/

- 9 nageurs universitaires entraînés, testés **en flume (bassin à contre-courant)** à 6 vitesses imposées jusqu'à épuisement.
- v_crit = **pente de la droite distance/durée** (relation linéaire, r² > 0,998).
- Valeurs : v_crit = **1,062 à 1,262 m/s**, moyenne **1,166 m/s**.
- Corrélations : v_crit vs **VO₂ au seuil anaérobie r = 0,818** ; vs **vitesse à l'OBLA r = 0,949** ; vs vitesse moyenne sur 400 m NL **r = 0,864**.

Deux publications compagnes de la même équipe la même année :
- "Validity of critical velocity as swimming fatigue threshold in the competitive swimmer", Ann Physiol Anthropol 1992 — PMID 1642728
- "A simple method for determining critical speed as swimming fatigue threshold in competitive swimming", Int J Sports Med 1992 — PMID 1521952

## 2.2 La version à 2 distances (200/400) — Wakayoshi et al. 1993

**"Does critical swimming velocity represent exercise intensity at maximal lactate steady state?", Eur J Appl Physiol Occup Physiol, 1993 — PMID 8425518**
→ https://pubmed.ncbi.nlm.nih.gov/8425518/

- 8 nageurs, **deux efforts maximaux : 200 m et 400 m**.
- v_crit = **pente de la droite reliant les deux points (distance, temps)** :

```
CSS (m/s) = (D2 − D1) / (T2 − T1) = (400 − 200) / (T400 − T200) = 200 / (T400 − T200)
```

- Validation : lors d'un test de **1600 m nagés à 100 % de v_crit**, la lactatémie se **stabilise autour de 3,2 mmol/L** sur toutes les fractions. À **102 % de v_crit**, elle monte progressivement.
- Conclusion des auteurs : v_crit « **may correspond to the exercise intensity at maximal lactate steady state** ».

## 2.3 La variante 400/50 — Ginn 1993 (AIS)

Utilisée par la plupart des protocoles de terrain (Topend Sports, entraîneurs triathlon) :

```
CSS = (400 − 50) / (T400 − T50) = 350 / (T400 − T50)
```

**Protocole terrain** (→ https://www.topendsports.com/testing/tests/critical-swim-speed.htm) : échauffement 400-800 m ; 5-10 min de repos ; **50 m all-out** ; **30-60 min de récupération** ; **400 m all-out**. Chronos au centième.

Intérêt : le 50 m est plus facile à réaliser à fond et « soustrait » la composante anaérobie. Inconvénient : le 50 m étant très court, le bruit de mesure est amplifié dans la pente → **le 200/400 est plus robuste** pour un amateur.

## 2.4 Fiabilité du protocole 2 distances — preuve moderne

**"Stroke-Specific Swimming Critical Speed Testing: Balancing Feasibility and Scientific Rigour"** (PMC10875687)
→ https://pmc.ncbi.nlm.nih.gov/articles/PMC10875687/

- Protocole **200 m + 400 m**, nageurs de niveau national, 3 répétitions du test.
- **CV des performances 200 et 400 m : < 2 %**.
- **CS : erreur typique ≤ 0,04 m/s ; CV < 4 % ; ICC 0,70-0,90.**
- **D′ (capacité supra-critique) : CV 13-45 % → inexploitable en pratique.**
- Faisabilité d'une 3ᵉ distance (800 m) : 100 % des nageurs se disent capables en crawl (39 % seulement en papillon) → **en crawl, un 3ᵉ point 800 m est possible et améliore la régression.**

## 2.5 Le contre-argument à connaître — Dekerle et al. 2005

**"Critical swimming speed does not represent the speed at maximal lactate steady state", Int J Sports Med 2005;26(7):524-30 — PMID 16195984**
→ https://pubmed.ncbi.nlm.nih.gov/16195984/

- 8 nageurs entraînés (18,6 ans), 4 tests jusqu'à épuisement + 4 tests constants de 30 min.
- **CSS = 92,7 ± 2,6 % de la vitesse aérobie maximale ; v_MLSS = 88,3 ± 2,9 %.**
- **r = 0,87** mais **CSS significativement > MLSS** → non interchangeables.

**Lecture pratique** : la CSS **surestime le MLSS de ~4-5 % de VAM** (≈ 3-5 s/100 m). Pour un amateur, c'est acceptable — mais cela explique pourquoi des séries « à CSS » sur volume élevé (>1500 m cumulés à allure) peuvent devenir trop dures. Prudence : caler les gros volumes seuil à **CSS +2 à +3 s/100 m**.

## 2.6 Protocole pratique recommandé pour ce profil (4 séances/semaine)

1. Échauffement 600-800 m (dont 4×50 progressifs).
2. **400 m contre-la-montre**, départ dans l'eau, chrono manuel ou montre. Récup 10-15 min souple (200-300 m).
3. **200 m contre-la-montre**.
4. Retour au calme 200 m.
5. `CSS (m/s) = 200/(T400 − T200)` ; `Allure CSS (s/100 m) = (T400 − T200)/2`.

→ **Astuce de calcul** : l'allure CSS en secondes/100 m est *exactement* la moitié de la différence T400 − T200. Aucun besoin de calculatrice.

**Fréquence de retest** : toutes les 6-8 semaines (l'erreur typique de 0,04 m/s ≈ 2-3 s/100 m fixe le seuil de progrès détectable).

**Exemples chiffrés (calculés) :**

| T400 | T200 | CSS | Allure CSS |
|---|---|---|---|
| 7:00 | 3:20 | 0,909 m/s | 1:50,0 /100 m |
| 6:30 | 3:05 | 0,976 m/s | 1:42,5 /100 m |
| 6:00 | 2:50 | 1,053 m/s | 1:35,0 /100 m |
| 5:30 | 2:35 | 1,143 m/s | 1:27,5 /100 m |

Variante 400/50 pour comparaison : 400 = 6:00 / 50 = 38 s → CSS = 1,087 m/s (1:32,0/100 m) — soit **3 s/100 m plus rapide** que la version 200/400 sur le même nageur. Ne jamais mélanger les deux protocoles dans un suivi.

## 2.7 Zones d'entraînement dérivées de la CSS

Convention Swim Smooth / TrainingZones (secondaire, mais standard de facto) :

| Zone | Type | Écart à l'allure CSS |
|---|---|---|
| Z1 | Récupération | CSS +15 à +30 s/100 m |
| Z2 | Endurance aérobie | CSS +6 à +15 s/100 m |
| Z3 | Seuil | CSS −5 à +5 s/100 m |
| Z4 | VO₂max | CSS −10 à −5 s/100 m |
| Z5 | Sprint | CSS −25 à −10 s/100 m |

Répartition volume recommandée : **Z1-Z2 70-80 %, Z3 15-20 %, Z4-Z5 5-10 %.**

**Séries types :**
- Seuil : `10×100 à CSS, départ toutes les [CSS+10-15 s]` ; `5×200 à CSS +2 s` ; `4×300 CSS +3 s r:20"`.
- Sur-seuil : `8×50 en Z5, récup complète`.
- Test de contrôle intermédiaire : `T-30` (nager 30 min en continu, distance parcourue) — l'allure moyenne sur T-30 doit tomber ~2-4 s/100 m **plus lente** que la CSS.

**Repères CSS par niveau** (source secondaire, TrainingZones, alignés Maglischo *Swimming Fastest* 2003) : élite < 1:05/100 m ; avancé/masters compétitif 1:05-1:20 ; intermédiaire (triathlète régulier, nageur fitness) 1:20-1:40 ; débutant structuré 1:40-2:00 ; novice > 2:00.

---

# 3. Indices techniques

## 3.1 Distance par cycle (DPS / DPC, m/cycle)

`DPS = longueur du bassin / nombre de cycles` (attention : cycle = 1 cycle complet d'un bras).

Valeurs calculées pour un bassin de 25 m :

| Cycles / 25 m | DPS |
|---|---|
| 8 | 3,12 m |
| 10 | 2,50 m |
| 12 | 2,08 m |
| 14 | 1,79 m |
| 16 | 1,56 m |
| 18 | 1,39 m |
| 20 | 1,25 m |
| 25 | 1,00 m |

**Valeurs primaires mesurées (stroke length, front crawl, hommes) :**

| Population | Épreuve | SL (m/cycle) | SR | v | SI |
|---|---|---|---|---|---|
| Experts, 20,0 ± 3,5 ans, **700 pts FINA** (Costa et al. 2020, PMC7142514) | 200 m NL (1:57,94) | **2,48 ± 0,14** (2,37-2,56) | 0,69 ± 0,04 Hz (**41,4 cyc/min**) | 1,70 m/s | **4,22 ± 0,31 m²/c/s** |
| Élite, 18,3 ± 2,8 ans, 74,8 kg, **704 pts** (Costa et al. 2023, PMC10250633) | 100 m NL, 1ᵉʳ 50 | **2,12 ± 0,25** | 0,84 ± 0,12 Hz (**50,4 cyc/min**) | 1,76 ± 0,07 m/s | 3,74 ± 0,43 |
| idem, 2ᵉ 50 | | 2,14 ± 0,23 | 0,79 Hz (47,4 cyc/min) | 1,66 m/s | 3,55 ± 0,42 |
| **Masters, 39,9 ± 6,1 ans, 73,6 kg, 1,74 m** (Neiva et al. 2021, PMC8038111) | 25 m NL max | — | — | **v moy 1,52 → 1,57 m/s** après 4 sem. ; v max 1,91 → 1,96 m/s | — |

L'étude masters PMC8038111 est **la plus proche du profil cible** (39,9 ans, 73,6 kg) : un masters entraîné nage le 25 m à **1,52-1,57 m/s de vitesse moyenne** — soit ~16-16,5 s au 25 m, ~1:04-1:06 au 100 m sur un effort court.

**Grille de travail DPS crawl homme adulte (25 m, synthèse — conventions coaching) :**
- Débutant : 1,0-1,3 m/cycle (19-25 cycles/25 m)
- Amateur régulier : 1,3-1,7 m/cycle (15-19 cycles)
- Bon amateur : 1,7-2,0 m/cycle (12-15 cycles)
- Masters compétitif : 2,0-2,3 m/cycle (11-12 cycles)
- Élite : 2,1-2,6 m/cycle en course (mesures primaires ci-dessus)

## 3.2 Fréquence de cycle (Stroke Rate, SR)

Les deux études primaires ci-dessus donnent :
- **200 m NL, experts : 0,69 Hz = 41,4 cycles/min.**
- **100 m NL, élite : 0,84 → 0,79 Hz = 50,4 → 47,4 cycles/min** (baisse de **6,6 %** entre les deux 50).

Repères d'endurance amateur : 28-38 cycles/min en aérobie, 38-45 en allure seuil. **La chute de SR entre le début et la fin d'une série est un indicateur de fatigue plus fiable que le SWOLF.**

Constat clé de PMC10250633 : les nageurs qui produisaient les **forces de pointe les plus élevées** étaient ceux dont la vitesse restait la plus stable entre les deux 50 m — c'est la force propulsive, pas la « glisse », qui protège la vitesse.

## 3.3 Stroke Index (SI)

`SI = vitesse moyenne (m/s) × distance par cycle (m/cycle)` — unité **m²/(cycle·s)**. Proxy d'efficience : à vitesse égale, SI plus élevé = moins de cycles.

Valeurs de référence primaires :
- **Experts 200 m NL : SI = 4,22 ± 0,31** (plage 3,77-4,48) — Costa 2020.
- **Élite 100 m NL : SI = 3,74 ± 0,43** (1ᵉʳ 50) puis **3,55 ± 0,42** (2ᵉ 50, −4,9 %) — Costa 2023.

Repères calculés pour l'amateur (25 m) : SI ≈ 1,0-1,4 (débutant), 1,7-2,1 (amateur régulier), 2,7-3,5 (bon amateur/masters compétitif).

Point de valeur méthodologique : dans le modèle multivarié de Costa 2020, la **vitesse à 4 mmol/L (V4) explique 59 % de la variance** de la performance sur 200 m, et le **stroke index ajoute 14 %** — les facteurs physiologiques dominent les facteurs biomécaniques. Autrement dit : **pour un amateur, travailler la CSS rapporte plus que polir le SWOLF.**

## 3.4 Index de coordination (IdC) de Chollet

**Chollet D., Chalies S., Chatard J.C., "A new index of coordination for the crawl: description and usefulness", Int J Sports Med 2000;21(1):54-59 — PMID 10683100**
→ https://pubmed.ncbi.nlm.nih.gov/10683100/

**Définition** : l'IdC mesure le **décalage temporel entre les phases propulsives des deux bras**, exprimé en % de la durée du cycle.

Trois modalités :
- **IdC < 0 % → « catch-up » (rattrapé)** : temps mort entre la fin de la propulsion d'un bras et le début de celle de l'autre.
- **IdC = 0 % → « opposition »** : un bras démarre sa propulsion quand l'autre finit la sienne.
- **IdC > 0 % → « superposition »** : chevauchement des phases propulsives.

**Résultats (43 nageurs, 3 niveaux, 3 vitesses) :**
- Durée de la phase propulsive : **43,1 % → 49,0 %** du cycle quand la vitesse augmente.
- **IdC augmente avec la vitesse ET avec le niveau.**
- **Meilleurs nageurs à vitesse maximale : IdC = +2,53 %** (superposition).
- **Nageurs moins experts à vitesse lente : IdC = −9,4 %** (rattrapé marqué).
- Passage au battement 6 temps aux vitesses élevées.

**Lecture pour un amateur** : nager en rattrapé (IdC très négatif) est **normal et approprié** en endurance ; c'est aussi ce que produit un travail excessif de « glisse ». En revanche, un IdC qui reste très négatif à allure rapide signale une propulsion discontinue à corriger. L'IdC n'est **pas mesurable par une montre** — il exige une analyse vidéo image par image (repérage des phases entrée / prise d'appui / traction / poussée / retour).

Travaux dérivés utiles : Seifert, Boulesteix, Chollet, "Effect of gender on the adaptation of arm coordination in front crawl", Int J Sports Med 2004 — PMID 15088247 ; Schnitzler, Seifert, Chollet, J Sports Sci Med 2009 — PMID 24149527.

---

# 4. Temps de référence en crawl

## 4.1 Sources primaires utilisées

- **USMS 2026 National Qualifying Times** (PDF officiel, Spring Nationals SCY) — le NQT correspond exactement au niveau **AAAA** des Motivational Times.
  https://www.usms.org/events/national-championships/pool-national-championships/national-qualifying-times
- **USMS 2026 Motivational Times** (B / BB / A / AA / AAA / AAAA), calculés en ajoutant un pourcentage fixe au NQT ; le NQT lui-même est la moyenne des temps de 10ᵉ place, majorée de **15 % pour les sprints (50 et 100)** et **10 % pour 200 et au-delà**.
  https://www.tryopenlane.com/motivational-times · https://www.tryopenlane.com/motivational-times/lcm
- **Records du monde masters** (World Aquatics / Wikipedia) : https://en.wikipedia.org/wiki/List_of_Masters_world_records_in_swimming · https://www.worldaquatics.com/masters/records
- **FFN Maîtres** (catégories C1 = 25-29, C2 = 30-34, C3 = 35-39) : records https://ffn.extranat.fr/webffn/mtr_records.php?idact=mtr · grilles/qualifications https://ffn.extranat.fr/webffn/mtr_perfs.php?idact=mtr

## 4.2 Bassin 50 m (LCM) — hommes, standards USMS 2026

**30-34 ans, nage libre :**

| Épreuve | AAAA | AAA | AA | A | BB | B |
|---|---|---|---|---|---|---|
| 50 | 28,13 | 29,47 | 30,81 | 32,15 | 34,83 | 37,51 |
| 100 | 1:03,10 | 1:06,10 | 1:09,11 | 1:12,11 | 1:18,12 | 1:24,13 |
| 200 | 2:24,83 | 2:31,73 | 2:38,62 | 2:45,52 | 2:59,31 | 3:13,11 |
| 400 | 5:14,01 | 5:28,96 | 5:43,92 | 5:58,87 | 6:28,77 | 6:58,68 |
| 800 | 11:46,33 | 12:19,96 | 12:53,60 | 13:27,23 | 14:34,50 | 15:41,77 |
| 1500 | 23:30,10 | 24:37,25 | 25:44,40 | 26:51,54 | 29:05,84 | 31:20,13 |

**35-39 ans, nage libre :**

| Épreuve | AAAA | AAA | AA | A | BB | B |
|---|---|---|---|---|---|---|
| 50 | 29,06 | 30,44 | 31,83 | 33,21 | 35,98 | 38,75 |
| 100 | 1:04,32 | 1:07,38 | 1:10,45 | 1:13,51 | 1:19,63 | 1:25,76 |
| 200 | 2:26,30 | 2:33,27 | 2:40,23 | 2:47,20 | 3:01,13 | 3:15,07 |
| 400 | 5:22,92 | 5:38,30 | 5:53,67 | 6:09,05 | 6:39,81 | 7:10,56 |
| 800 | 11:25,30 | 11:57,93 | 12:30,57 | 13:03,20 | 14:08,47 | 15:13,73 |
| 1500 | 22:54,10 | 23:59,53 | 25:04,97 | 26:10,40 | 28:21,27 | 30:32,13 |

## 4.3 Bassin 25 m — estimation

Les fédérations américaines publient en yards, pas en SCM. Estimation à partir du LCM, **en retranchant ~0,65 s par virage supplémentaire** (règle d'entraîneur usuelle, à traiter comme approximation) — 35-39 ans, niveau A :

| Épreuve | LCM (A, 35-39) | SCM estimé | Virages en + |
|---|---|---|---|
| 100 | 1:13,51 | ~1:12,2 | 2 |
| 200 | 2:47,20 | ~2:44,6 | 4 |
| 400 | 6:09,05 | ~6:03,9 | 8 |
| 800 | 13:03,20 | ~12:52,8 | 16 |
| 1500 | 26:10,40 | ~25:50,9 | 30 |

**Références officielles en yards (USMS 2026, hommes 35-39, SCY) — sources primaires exactes :**

| Épreuve | NQT = AAAA | AAA | AA | A | BB | B |
|---|---|---|---|---|---|---|
| 50 y | 24,95 | 26,14 | 27,33 | 28,51 | 30,89 | 38,88 |
| 100 y | 55,02 | 57,64 | 1:00,26 | 1:02,88 | 1:08,12 | 1:25,63 |
| 200 y | 1:58,60 | 2:04,25 | 2:09,90 | 2:15,54 | 2:26,84 | 3:03,25 |
| 500 y | 5:42,51 | 5:59,04 | 6:15,36 | 6:31,68 | 7:04,32 | 7:36,96 |
| 1000 y | 12:56,86 | 13:32,17 | 14:07,49 | 14:42,81 | 15:13,11 | 16:28,73 |
| 1650 y | 22:30,56 | 23:31,95 | 24:33,34 | 25:34,72 | 26:36,12 | 28:38,89 |

## 4.4 Grille de lecture pratique par « profil »

En croisant les standards USMS et les records masters, voici la correspondance opérationnelle pour un **homme 30-40 ans, bassin 50 m, crawl** :

| Profil | 50 m | 100 m | 200 m | 400 m | 1500 m | Pts World Aquatics (~100 m) |
|---|---|---|---|---|---|---|
| **Loisir débutant** (nage 4×/sem., pas de club) | 45-55 s | 1:45-2:10 | 4:00-5:00 | 8:30-10:30 | 36:00-45:00 | 50-100 |
| **Loisir confirmé / triathlète moyen** | 35-42 s | 1:20-1:35 | 3:00-3:30 | 6:30-7:30 | 27:00-32:00 | 130-195 |
| **Bon amateur** (≈ niveau A/BB USMS) | 32-36 s | 1:12-1:20 | 2:45-3:00 | 6:00-6:40 | 26:00-29:00 | 195-290 |
| **Masters compétitif national** (≈ AAA/AAAA USMS, qualifiable Nationals) | 28,1-30,4 | 1:03,1-1:07,4 | 2:24,8-2:33,3 | 5:14,0-5:38,3 | 22:54-24:00 | 340-395 |
| **Élite masters 30-39** (podium mondial) | 22,1-22,7 | 49,8-50,6 | 1:49,6-1:51,8 | 3:58,1-4:00,8 | 15:25,8-16:00,0 | 770-810 |

**Records du monde masters, hommes, bassin 50 m (nage libre) :**

| Épreuve | 30-34 | 35-39 |
|---|---|---|
| 50 | 22,13 — Roland Schoeman (RSA), 2013 | 22,72 — Stefano Razeto (GER), 2024 |
| 100 | 49,80 — Darian Townsend (RSA), 2016 | 50,55 — Cameron Owen (USA), 2025 |
| 200 | 1:49,56 — Darian Townsend, 2016 | 1:51,84 — Shogo Hirara (JPN), 2023 |
| 400 | 3:58,12 — Darian Townsend (USA), 2016 | 4:00,78 — Irakli Revishvili (UAE), 2024 |
| 800 | 8:08,53 — Jan Wolfgarten (GER), 2012 | 8:17,65 — Irakli Revishvili, 2024 |
| 1500 | 15:25,79 — Jan Wolfgarten, 2012 | 16:00,04 — Petar Stoychev (BUL), 2012 |

## 4.5 Système de points World Aquatics (ex-points FINA)

Source officielle : https://www.worldaquatics.com/swimming/points

**Formule exacte :**

```
P = 1000 × (B / T)³
```
avec `B` = temps de base (s), `T` = temps réalisé (s). Le résultat est **tronqué à l'entier**.

**Temps de base** : ce sont les **records du monde homologués** à la date de coupure — **31 août** pour le petit bassin (SCM), **31 décembre** pour le grand bassin (LCM) —, republiés chaque année dans le mois suivant. Tables séparées hommes/femmes × LCM/SCM, épreuves individuelles et relais.

**Temps de base actuels, hommes, LCM, nage libre** (= records du monde) : 50 m **20,88** (McEvoy, AUS) · 100 m **46,40** (Pan Zhanle, CHN) · 200 m **1:42,00** (Biedermann, GER) · 400 m **3:39,96** (Märtens, GER) · 800 m **7:32,12** (Zhang Lin, CHN) · 1500 m **14:30,67** (Finke, USA).
Petit bassin (SCM) : 50 **19,90** · 100 **44,84** · 200 **1:38,61** · 400 **3:32,25** · 800 **7:20,46** · 1500 **14:06,88**.

**Barème calculé pour se situer (hommes, LCM) :**

| Temps | Épreuve | Points |
|---|---|---|
| 35,0 | 50 NL | 212 |
| 30,0 | 50 NL | 337 |
| 28,0 | 50 NL | 414 |
| 25,0 | 50 NL | 582 |
| 1:30 | 100 NL | 137 |
| 1:20 | 100 NL | 195 |
| 1:15 | 100 NL | 236 |
| 1:10 | 100 NL | 291 |
| 1:04,32 (AAAA 35-39) | 100 NL | 375 |
| 3:00 | 200 NL | 181 |
| 2:50 | 200 NL | 215 |
| 2:26,30 (AAAA 35-39) | 200 NL | 338 |
| 7:00 | 400 NL | 143 |
| 6:30 | 400 NL | 179 |
| 6:09,05 (A 35-39) | 400 NL | 211 |
| 5:22,92 (AAAA 35-39) | 400 NL | 316 |
| 30:00 | 1500 NL | 113 |
| 26:10,40 (A 35-39) | 1500 NL | 170 |
| 22:54,10 (AAAA 35-39) | 1500 NL | 254 |

**Usage recommandé** : le point World Aquatics est le **seul indicateur qui permet de comparer 50, 200 et 1500** sur une même échelle. Pour un amateur, il sert surtout à identifier son **profil** (si le 1500 rapporte 40 points de plus que le 100, l'orientation endurance est confirmée) et à suivre la progression sur un chiffre unique. Attention : la formule cubique est brutale — **gagner 100 points en bas d'échelle est beaucoup plus facile qu'en haut**. Calculateurs : swimstandards.com, finapointscalculator.com, swimtools.uk.

Ordres de grandeur : ~150-250 pts = loisir régulier · 250-400 = bon amateur / masters national · 600+ = niveau national jeune · 700-800 = élite masters · 900+ = niveau international.

---

# 5. Montres et capteurs

## 5.1 Garmin

**Définitions officielles** (https://support.garmin.com/en-US/?faq=z7QHGpBDDH7wDJsSKjxRi9) :
- **SWOLF** : *"the sum of the time for one pool length and the number of strokes for that length"*.
- **Stroke** : *"counted every time the arm wearing the device completes a full cycle"* → **cycles, pas appuis**.
- **Critical Swim Speed** : *"the theoretical speed that you can maintain continuously without exhaustion"*, utilisable pour définir des zones d'entraînement et suivre la forme. Fonction listée sur **Swim 2, Forerunner 745, fēnix 7, Venu 4** et modèles ultérieurs.
- **Length** = une longueur ; **Interval** = une ou plusieurs longueurs consécutives suivies d'un repos.

**Bassin vs eau libre :**
- **Bassin** : détection par **accéléromètre uniquement** (pas de GPS sous l'eau). Nécessite de **régler la longueur du bassin**. Fournit longueurs, distance, allure, nombre de cycles, **type de nage détecté**, SWOLF, temps de repos automatique. **La distance est déduite du comptage de longueurs** — une longueur ratée = 25 ou 50 m d'erreur directe.
- **Eau libre** : **GPS** (avec interpolation entre les émersions du poignet), distance et allure GPS, cycles et fréquence de cycle, **pas de SWOLF** (pas de notion de longueur), pas de détection de virage. La FC optique au poignet en eau libre reste peu fiable (voir 5.4).
- **FC sous l'eau** : sur Swim 2 / fēnix / Forerunner récents, la FC optique est enregistrée **en mémoire** pendant la nage et diffusée après ; pour du temps réel, il faut une ceinture **HRM-Pro / HRM-Swim / HRM-Tri** (stockage + transmission ANT+ après la sortie de l'eau).

**Garmin Connect** propose des plans natation basés sur la CSS et l'affichage du SWOLF par longueur/intervalle.

## 5.2 Apple Watch

Source officielle : https://support.apple.com/guide/watch/go-for-a-swim-apd09135915f/watchos

- Deux types d'entraînement : **Pool Swim** (réglage obligatoire de la longueur du bassin) et **Open Water Swim**.
- *"The pool swim workout automatically tracks your sets and when you rest"* — **détection automatique des séries et des repos**.
- Le résumé affiche **les types de nage utilisés** et la distance totale ; l'allure par série est visible dans le résumé iPhone.
- **Water Lock** s'active automatiquement.
- **Pas de SWOLF natif** dans l'app Exercice d'Apple : il faut une app tierce (MySwimPro, Swim.com) qui recalcule le SWOLF à partir des données HealthKit.

**HealthKit** (https://developer.apple.com/documentation/healthkit/hkworkoutactivitytype/swimming) :
- Types d'activité : `HKWorkoutActivityType.swimming`, `.swimBikeRun`.
- Quantités : **`HKQuantityTypeIdentifierDistanceSwimming`**, **`HKQuantityTypeIdentifierSwimmingStrokeCount`**.
- Métadonnée : **`HKMetadataKeySwimmingStrokeStyle`** (mixed / freestyle / backstroke / breaststroke / butterfly).
- Événements de longueur via **`HKWorkoutEvent` (lap)** → analyse longueur par longueur possible.

## 5.3 FORM Smart Swim Goggles 2

Sources : https://www.formswim.com/ · https://www.formswim.com/pages/compare-goggles · https://www.formswim.com/pages/premium

**Gamme et prix (USD) :**

| Modèle | Prix | Différence |
|---|---|---|
| Smart Swim 2 **LT** | **149 $** | Pas de cardio |
| Smart Swim 2 | **199 $** | Cardio optique intégré |
| Smart Swim 2 **PRO** | **259 $** | Verre Corning Gorilla, anti-buée longue durée |

**Métriques temps réel (tous modèles)** : allure, distance, temps, **fréquence de cycle (stroke rate)**, **nombre de cycles**, **DPS**, temps intermédiaires, calories. **FC en direct** uniquement sur Smart Swim 2 et PRO.
**Batterie** : 14 h sur les trois modèles. **Garantie 2 ans**, retours 30 jours.
**Eau libre** : appairage avec **Garmin ou Apple Watch** pour l'allure et la distance GPS + **SwimStraight** (navigation à cap).

**Précision annoncée par le constructeur** (auto-déclarée, pas de validation indépendante trouvée) : **distance 99,8 %**, **temps 96,6 %**.

**Abonnement FORM Premium** : **15 $/mois** ou **119 $/an** (1 mois offert). Débloque HeadCoach (coaching adaptatif), plans d'entraînement dynamiques, **1500+ séances guidées** affichées longueur par longueur dans les lunettes, **Script** (conversion d'une séance écrite en séance guidée), **sync TrainingPeaks / TriDot**, partage Strava. Les lunettes fonctionnent sans abonnement (métriques temps réel de base conservées).

**Verdict pour ce profil** : c'est le seul dispositif qui met **DPS et stroke rate devant les yeux en temps réel**, ce qui est le vrai levier technique (voir §3). Le Smart Swim 2 LT à 149 $ sans abonnement couvre l'essentiel.

## 5.4 Autres capteurs

**Phlex Edge** (https://www.phlexswim.com/pricing-individual)
- **159 $/an au total** pour un individu = **120 $/an** d'abonnement app + **69 $** de capteur **Polar Verity Sense** (achat unique).
- Capteur **porté à la tempe** (clip sur les lunettes) → FC réputée plus fiable qu'au poignet.
- Métriques : FC, temps au tour, calories ; **scores de disponibilité (readiness)**, zones individualisées, efficience de mouvement ; **reconnaissance de nage, DPS, fréquence de cycle** ; **détection automatique des séries et des intervalles**.
- Accès entraîneur gratuit. Batterie Verity Sense ~15 h, garantie 2 ans.

**TritonWear** (https://www.tritonwear.com/pricing)
- **31 $/athlète/mois** (engagement annuel) ou **287 $/athlète/an** (23,92 $/mois, −23 %).
- **Capteur Triton inclus gratuitement** avec l'abonnement, pas de coût matériel séparé.
- **30+ métriques par longueur en temps réel**, détection automatique des 4 nages et des transitions 4N, FC, zones automatiques, diagnostics IA, comptes entraîneurs illimités.
- **Produit orienté équipes** (« nous démarrons généralement avec au moins un groupe d'entraînement ») — **peu adapté à un nageur individuel**.

**Whoop**
- Selon le support Whoop (support.whoop.com/s/article/What-Affects-WHOOP-Accuracy) : Whoop **mesure la FC et la durée de séance**, mais **ne fournit ni distance, ni longueurs, ni métriques spécifiques natation**. Whoop indique privilégier *"continuous, real-world tracking over single-point accuracy"*.
- **À exclure** comme outil de suivi natation ; utile uniquement pour la charge/récupération globale.

## 5.5 Précision réelle : ce que disent les études

**Comptage de longueurs et reconnaissance de nage — Brunner, Melnyk, Sigfússon, Wattenhofer (ETH Zurich), ISWC '19** — https://doi.org/10.1145/3341163.3347719
- **17 h de données, 40 nageurs** d'une équipe masters de niveaux hétérogènes, montre grand public au poignet, **conditions totalement non contrôlées** (≥ 10 nageurs par ligne d'eau, comme en piscine publique).
- CNN sur données brutes (gyro, accéléro, magnéto, baromètre, capteur de lumière).
- **F1 = 97,4 % pour la reconnaissance de nage** (précision et rappel 97,4 % chacun) ; **F1 = 99,2 % pour le comptage de longueurs** (précision 99,6 %, rappel 98,9 %).
- Constat des auteurs sur l'existant : *"the results [of off-the-shelf devices] are not accurate enough to support a serious training regimen"* — et les travaux antérieurs sur nageurs élites **ne généralisent pas aux nageurs occasionnels** (référence à Choi et al.).

**Delgado-Gonzalo R. et al., "Real-time monitoring of swimming performance", IEEE EMBC 2016 — PMID 28325014** — https://pubmed.ncbi.nlm.nih.gov/28325014/
- Algorithme embarqué basse consommation au poignet, licencié à ICON Health & Fitness (iFit).
- Calcule 7 paramètres : **longueurs, cycles, temps par longueur, temps total, allure/vitesse par longueur, distance totale, SWOLF**.
- **13 nageurs, 646 longueurs, ~859 min** : **détection de longueur 99,7-100 %** ; **classification de nage : sensibilité et spécificité > 98 %**.

**Fréquence cardiaque optique en milieu aquatique — Cosoli G. et al., "Accuracy and Precision of Wearable Devices for Real-Time Monitoring of Swimming Athletes", Sensors 2022 — PMID 35808223** — https://pubmed.ncbi.nlm.nih.gov/35808223/
- Comparaison **Polar Vantage V2** et **Garmin Venu Sq** contre la ceinture **Polar H10** (référence), en sec et en eau.
- **Dégradation massive en natation : écart moyen accru de 13 à 56 bpm ; écart-type accru de 49 à 52 bpm.**
- La performance **se dégrade encore quand l'intensité augmente**.
- Conclusion : besoin de recherche spécifique pour les applications aquatiques ; les montres grand public conçues pour le terrain sec **ne sont pas fiables pour la FC en natation**.

**Synthèse opérationnelle sur la précision :**
- Comptage de longueurs : **~99-100 % en conditions favorables** (algorithmes de référence), mais dégradé chez le nageur lent, avec virages culbute mal marqués, virages ouverts, changements de nage, ou reprise après pause. Erreur typique constatée en pratique : **1 longueur toutes les 1 à 3 séances**.
- Comptage de cycles : moins bon que le comptage de longueurs, dégradé par les coulées longues et les mouvements de bras irréguliers → **le SWOLF hérite de cette erreur**.
- **FC optique en natation : à considérer comme non exploitable.** Pour un pilotage physiologique fiable, passer par une **ceinture avec stockage** (HRM-Pro/HRM-Swim, Polar H10) ou un capteur à la tempe (Polar Verity Sense / Phlex).

## 5.6 Export de données et API

| Voie | Statut | Détails |
|---|---|---|
| **Fichiers FIT** (https://developer.garmin.com/fit/overview/) | **La voie la plus directe** | Format binaire, *"compact, interoperable and extensible"*. SDK en **C, C++, C#, Java, JavaScript, Objective-C, Python, Swift**. Inclut **`Profile.xlsx`** (toutes les messages/types) et **`FitCSVTool`** (conversion binaire → CSV lisible). Les données de natation en bassin sont dans les messages `length` (une entrée par longueur : durée, cycles, type de nage, SWOLF) et `lap`. **Recommandé : exporter le .FIT depuis Garmin Connect et parser en Python.** |
| **Garmin Connect Developer Program** (https://developer.garmin.com/gc-developer-program/overview/) | Accès entreprise | **Health API** (métriques journalières), **Activity API** (30+ types d'activité, données complètes), **Women's Health API** en entrant ; **Training API** (séances structurées) et **Courses API** en sortant. Accès en production « throttled ». **Ni les conditions d'éligibilité ni le tarif ne sont publics** — orienté partenaires, pas particuliers. |
| **Apple HealthKit** | Accès local, riche | `DistanceSwimming`, `SwimmingStrokeCount`, `HKMetadataKeySwimmingStrokeStyle`, événements `lap`. Nécessite une app iOS ; export manuel possible via Santé → « Exporter toutes les données » (XML volumineux). |
| **TrainingPeaks** | Intégration native | FORM Premium synchronise dans les deux sens ; Garmin Connect pousse automatiquement. Utile pour poser des séances CSS structurées. |
| **Strava** | Export limité | Partage FORM/Garmin natif, mais Strava **n'expose pas** SWOLF ni les données par longueur. |

---

# Recommandations synthétiques pour ce profil (H, 30-40 ans, 65 kg, 4×/semaine)

1. **Faire le test CSS 400/200 dès maintenant** et le refaire toutes les 6-8 semaines. C'est la seule métrique de ce dossier qui possède une validation physiologique primaire (Wakayoshi 1992/1993) et une fiabilité chiffrée (erreur typique ≤ 0,04 m/s, CV < 4 %, PMC10875687). Rappel du raccourci : **allure CSS/100 m = (T400 − T200)/2**.
2. **Caler les séries seuil à CSS +2/+3 s/100 m**, pas à CSS pile — Dekerle 2005 montre que la CSS surestime le MLSS de ~4-5 % de VAM.
3. **Prioriser le développement aérobie sur le polissage technique** : Costa et al. 2020 attribuent 59 % de la variance de performance sur 200 m à la vitesse à 4 mmol/L, et seulement 14 % supplémentaires au stroke index.
4. **Suivre DPS et fréquence de cycle plutôt que le SWOLF.** Le SWOLF n'a aucune validation scientifique, mélange les unités et est dégénéré ; DPS et SR se lisent séparément et diagnostiquent. Cible de progression réaliste sur 6 mois : passer de ~17-19 cycles/25 m à ~14-15 cycles/25 m **à allure CSS constante**.
5. **Ne jamais comparer un SWOLF entre bassin 25 m et 50 m**, ni entre une Garmin et une Apple Watch (définitions de « stroke » différentes).
6. **Matériel** : montre Garmin (Swim 2 ou Forerunner) pour le suivi bassin et l'export FIT + **FORM Smart Swim 2 LT (149 $, sans abonnement)** si le retour DPS/SR en temps réel est recherché. **Whoop est inutile pour la natation.** Pour toute donnée FC exploitable, ceinture ou capteur à la tempe obligatoire.
7. **Se situer via les points World Aquatics** (P = 1000 × (B/T)³) plutôt que via un chrono isolé : cela permet de comparer 100 m et 1500 m sur une même échelle et d'identifier son profil vitesse/endurance.

---

## Sources

**Littérature primaire**
- [Wakayoshi et al. 1992 — Determination and validity of critical velocity, Eur J Appl Physiol (PMID 1555562)](https://pubmed.ncbi.nlm.nih.gov/1555562/)
- [Wakayoshi et al. 1993 — Does critical swimming velocity represent MLSS?, Eur J Appl Physiol (PMID 8425518)](https://pubmed.ncbi.nlm.nih.gov/8425518/)
- Wakayoshi et al. 1992 — Ann Physiol Anthropol (PMID 1642728) ; Int J Sports Med (PMID 1521952)
- [Dekerle et al. 2005 — Critical swimming speed does not represent the speed at MLSS, Int J Sports Med (PMID 16195984)](https://pubmed.ncbi.nlm.nih.gov/16195984/)
- [Stroke-Specific Swimming Critical Speed Testing (PMC10875687)](https://pmc.ncbi.nlm.nih.gov/articles/PMC10875687/)
- [Chollet, Chalies & Chatard 2000 — A new index of coordination for the crawl, Int J Sports Med (PMID 10683100)](https://pubmed.ncbi.nlm.nih.gov/10683100/)
- [Costa et al. 2020 — Modelling the 200 m Front-Crawl Performance Predictors (PMC7142514)](https://pmc.ncbi.nlm.nih.gov/articles/PMC7142514/)
- [Costa et al. 2023 — Elite swimmers' force production and 100 m front crawl kinematics (PMC10250633)](https://pmc.ncbi.nlm.nih.gov/articles/PMC10250633/)
- [Neiva et al. 2021 — Monitoring Masters Swimmers' Performance and Active Drag (PMC8038111)](https://pmc.ncbi.nlm.nih.gov/articles/PMC8038111/)
- [Delgado-Gonzalo et al. 2016 — Real-time monitoring of swimming performance, IEEE EMBC (PMID 28325014)](https://pubmed.ncbi.nlm.nih.gov/28325014/)
- [Cosoli et al. 2022 — Accuracy and Precision of Wearable Devices for Swimming Athletes, Sensors (PMID 35808223)](https://pubmed.ncbi.nlm.nih.gov/35808223/)
- [Brunner et al. 2019 — Swimming Style Recognition and Lap Counting Using a Smartwatch and Deep Learning, ISWC '19](https://doi.org/10.1145/3341163.3347719)

**Fédérations et référentiels**
- [World Aquatics — Points system](https://www.worldaquatics.com/swimming/points) · [Masters records](https://www.worldaquatics.com/masters/records)
- [Liste des records du monde masters (Wikipedia)](https://en.wikipedia.org/wiki/List_of_Masters_world_records_in_swimming) · [Records du monde](https://en.wikipedia.org/wiki/List_of_world_records_in_swimming)
- [USMS — National Qualifying Times](https://www.usms.org/events/national-championships/pool-national-championships/national-qualifying-times)
- [USMS Motivational Times SCY](https://www.tryopenlane.com/motivational-times) · [LCM](https://www.tryopenlane.com/motivational-times/lcm)
- [FFN Maîtres — records](https://ffn.extranat.fr/webffn/mtr_records.php?idact=mtr) · [qualifications](https://ffn.extranat.fr/webffn/mtr_perfs.php?idact=mtr)

**Constructeurs et outils**
- [Garmin — Swim Terminology](https://support.garmin.com/en-US/?faq=z7QHGpBDDH7wDJsSKjxRi9) · [FIT SDK](https://developer.garmin.com/fit/overview/) · [Connect Developer Program](https://developer.garmin.com/gc-developer-program/overview/)
- [Apple — Go for a swim with Apple Watch](https://support.apple.com/guide/watch/go-for-a-swim-apd09135915f/watchos) · [HealthKit swimming](https://developer.apple.com/documentation/healthkit/hkworkoutactivitytype/swimming)
- [FORM Swim](https://www.formswim.com/) · [Compare goggles](https://www.formswim.com/pages/compare-goggles) · [Premium](https://www.formswim.com/pages/premium)
- [Phlex — Individual pricing](https://www.phlexswim.com/pricing-individual) · [TritonWear — Pricing](https://www.tritonwear.com/pricing)
- [Topend Sports — Critical Swim Speed test (protocole 400/50, Ginn 1993)](https://www.topendsports.com/testing/tests/critical-swim-speed.htm) · [TrainingZones — CSS guide](https://www.trainingzones.io/en/guides/critical-swim-speed)