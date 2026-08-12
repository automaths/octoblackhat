# Sleep wearables validity + biphasic sleep

*Rapport d'agent récupéré du transcript de la session b357e583 (2026-07-26), perdue au crash.*

J'ai rassemblé la littérature primaire. Voici le rapport.

---

# RAPPORT DE RECHERCHE — WEARABLES vs PSG & SOMMEIL BIPHASIQUE / RESTRICTION À ~6 h

**Profil cible** : homme 30-40 ans, ~65 kg, très actif (natation 4×/sem, musculation 5×/sem), végétarien, non diabétique, sommeil biphasique ~6 h/24 h.
**Date de la revue** : juillet 2026. Priorité littérature primaire 2024-2026.

---

# PARTIE A — VALIDITÉ DES WEARABLES POUR LE SOMMEIL vs POLYSOMNOGRAPHIE

## A.0 — Le cadre méthodologique (à lire avant tout chiffre)

**Menghini et al. 2021, SLEEP 44(2):zsaa170** — « A standardized framework for testing the performance of sleep-tracking technology: step-by-step guidelines and open-source code ». Cadre consensuel imposant : (1) analyse epoch-by-epoch (EBE, époques de 30 s, matrices de confusion, sensibilité/spécificité/accuracy/κ), (2) analyse de discrepancy au niveau nuit (Bland-Altman : biais + limites d'agrément à 95 %), (3) pipeline R open source.
→ https://academic.oup.com/sleep/article/44/2/zsaa170/5901094 | Code : https://github.com/SRI-human-sleep/sleep-trackers-performance
**Niveau de preuve : guideline consensuelle (pas une étude de validation).**

**Menghini, Goldstone, de Zambotti 2023, SLEEP 46(2):zsac304** — « Call to action: an open-source pipeline for standardized performance evaluation ».
→ https://academic.oup.com/sleep/article/46/2/zsac304/6972313

**de Zambotti et al. 2024, SLEEP 47(4):zsad325** — « State of the science and recommendations for using wearable technology in sleep and circadian research » (Sleep Research Society). **Document de référence.** Conclusions clés, citations directes :
- Les appareils grand public « exceed the performance of traditional actigraphy » pour sommeil/éveil en conditions contrôlées.
- **Les classificateurs de stades identifient correctement le stade « about 50 %–70 % of the time ».**
- La **WASO** est « one of the primary limitations associated with actigraphy-based wearable sleep trackers ».
- Le **TST** a « the most consistent definition, greatest 'accuracy', and least variation in accuracy across different devices ».
- Dépense énergétique : « of poor accuracy and have not been validated in different populations ». Fréquence respiratoire : « limited validations available ». SpO₂ par PPG : « interpreted with caution ».
- Transparence : « Most consumer-grade devices do not allow access to true raw data » ; « algorithms are often undisclosed ».
- Biais du corpus : « most evidence derived from study cohorts of young healthy adults under controlled laboratory conditions with little representation of minorities and individuals with chronic illnesses ».
→ https://academic.oup.com/sleep/article/47/4/zsad325/7501518 | PDF : https://sleepresearchsociety.org/wp-content/uploads/2024/08/zsad325.pdf
**Niveau de preuve : position statement d'une société savante, panel d'experts.**

**Pires et al. 2024, J Sleep Res : protocole Delphi DEVSleepTech** (guidelines de développement/validation en cours d'élaboration) → https://onlinelibrary.wiley.com/doi/10.1111/jsr.14163

**« Toward better evaluation of consumer sleep technologies: a call for rigor, context, and collaboration », SLEEP Advances 2025;6(4):zpaf063** → https://academic.oup.com/sleepadvances/article/6/4/zpaf063/8256668

---

## A.1 — ÉTUDES HEAD-TO-HEAD MULTI-APPAREILS (les plus informatives)

### A.1.1 — Chinoy et al. 2021, SLEEP 44(5):zsaa291 — n=34, 3 nuits, labo (Naval Health Research Center, San Diego)
34 adultes sains (22 femmes ; 28,1 ± 3,9 ans), 3 nuits consécutives dont une nuit à sommeil perturbé. **Étude indépendante (financement militaire US).**

**Sommeil/éveil, epoch-by-epoch :**

| Appareil | Sensibilité (sommeil) | Spécificité (éveil) | Accuracy | PABAK |
|---|---|---|---|---|
| Actiwatch (recherche) | 0,97 | **0,39** | 0,89 | 0,78 |
| Fitbit Alta HR | 0,95 | **0,54** | 0,90 | 0,80 |
| Garmin Fenix 5S | 0,99 | **0,18** | 0,88 | 0,74 |
| Garmin Vivosmart 3 | 0,99 | **0,19** | 0,88 | 0,76 |
| Fatigue Science Readiband | 0,94 | 0,45 | 0,88 | 0,75 |

**Biais TST (min) et limites d'agrément 95 % (Bland-Altman) :**
- Fitbit Alta HR : **+2,6 min** [−42,0 ; +47,1]
- Garmin Fenix 5S : **+43,7 min** [−47,0 ; +134,4]
- Garmin Vivosmart 3 : **+46,8 min** [−39,5 ; +133,1]
- Actiwatch : +23,9 min [−40,5 ; +88,3]

**Biais WASO (min) :** Fitbit −2,1 [−42,9 ; +38,7] ; **Garmin Fenix 5S −49,5 [−144,2 ; +45,1]** ; Garmin Vivosmart 3 −47,6 [−129,0 ; +33,8].
**Biais SOL (min) :** tous petits (−7,6 à +4,4), LoA ±15-30 min.

**Stades (sensibilité / spécificité) :**
- Sommeil léger : Fitbit 0,76/0,67 ; Garmin Fenix 0,68/0,54 ; Garmin Vivosmart 0,70/0,55
- Sommeil profond : Fitbit **0,53**/0,92 ; Garmin Fenix 0,56/0,92 ; Garmin Vivosmart 0,56/0,92
- REM : Fitbit 0,69/0,94 ; Garmin Fenix 0,54/0,84 ; **Garmin Vivosmart 0,50/0,82**

**Conclusion des auteurs** : appareils « best utilized for tracking sleep-wake outcomes and not sleep stages ».
→ https://academic.oup.com/sleep/article/44/5/zsaa291/6055610
**Niveau : étude de validation indépendante, n=34, ~100 nuits. Fort.**

---

### A.1.2 — Schyvens et al. 2025, SLEEP Advances 6(2):zpaf021 — n=62, CHU d'Anvers ⭐ ÉTUDE LA PLUS COMPLÈTE 2025
62 adultes (52 H / 10 F ; **46,0 ± 12,6 ans**), 1 nuit de PSG en labo, 2 à 4 wearables portés simultanément. Recrutement avril 2023 – août 2024, Multidisciplinary Sleep Disorders Center, Antwerp University Hospital (comité d'éthique 3126). **Étude indépendante, aucun financement industriel déclaré.**

**Sensibilité / spécificité sommeil-éveil :**

| Appareil | Sensibilité (%) | **Spécificité (%)** | Cohen's κ |
|---|---|---|---|
| Apple Watch Series 8 | 96,27 ± 4,57 | **52,15 ± 21,25** | **0,53** |
| Fitbit Sense | 93,33 ± 3,85 | 48,80 ± 20,67 | 0,42 |
| Fitbit Charge 5 | 91,68 ± 7,28 | 47,51 ± 17,37 | 0,41 |
| **Whoop 4.0** | 93,58 ± 9,42 | **40,13 ± 23,55** | **0,37** |
| Withings Scanwatch | 94,32 ± 10,94 | 31,09 ± 20,12 | 0,22 |
| Garmin Vivosmart 4 | 95,92 ± 6,10 | **29,39 ± 26,38** | **0,21** |

**Biais TST (min), p, MAE, LoA 95 % :**

| Appareil | n | Biais | p | MAE | LoA sup / inf |
|---|---|---|---|---|---|
| Fitbit Sense | 37 | +6,31 | 0,285 | 35,2 | +137,3 / −124,7 |
| Fitbit Charge 5 | 39 | +11,12 | 0,051 | 31,2 | +92,5 / −70,3 |
| Apple Watch S8 | 20 | **+19,60** | **0,004** | 27,8 | +77,6 / −38,4 |
| **Whoop 4.0** | 40 | **+24,46** | **0,010** | 50,3 | +150,0 / −101,1 |
| Garmin Vivosmart 4 | 25 | **+38,44** | **0,002** | 54,4 | +159,5 / −82,6 |
| Withings Scanwatch | 41 | **+39,87** | **<0,001** | 60,9 | +172,3 / −92,6 |

**Biais WASO (min) — sous-estimation systématique :**
Fitbit Sense −12,4 (p=0,022) ; Fitbit Charge 5 −16,9 (p=0,023) ; **Whoop 4.0 −19,2 (p=0,007, MAPE 153 %)** ; Apple Watch −21,2 (p=0,001, MAPE 229 %) ; Garmin Vivosmart 4 **−38,3 (p<0,001, MAPE 1 217 %)** ; Withings **−47,9 (p<0,001, MAPE 490 %)**.

**Biais sommeil profond (N3) — c'est là que tout part en vrille :**
- **Withings Scanwatch : +73,2 min (p<0,001)**, LoA [+185,8 ; −37,1]
- **Garmin Vivosmart 4 : +44,4 min (p=0,043)**, LoA [+288,2 ; −199,3], MAPE **340 %**
- **Whoop 4.0 : +31,5 min (p<0,001)**, MAPE 53 %
- **Apple Watch S8 : −25,2 min (p=0,001)**, MAPE **161 %**
- Fitbit Sense −3,9 (NS) ; Fitbit Charge 5 −2,2 (NS)

**Biais REM (min) :** Fitbit Charge 5 −0,24 (NS) ; Fitbit Sense +2,9 (NS) ; **Apple Watch −13,4 (p=0,045)** ; Garmin −14,4 (NS, LoA [+134,8 ; −163,6]) ; **Whoop +15,3 (p=0,017)**.

**Biais sommeil léger (min) :** **Apple Watch +58,8 (p<0,001)** ; Whoop −28,5 (p=0,008) ; Withings −33,5 (p=0,002).

**Erreur de classification cruciale** : 40-54 % des époques d'**éveil** sont classées « sommeil léger » par tous les appareils. 46-48 % du **sommeil profond** est classé « léger » par Apple Watch et Garmin.

**Taux d'échec de collecte** (rarement rapporté ailleurs, très pertinent en usage réel) : Withings 0/41 échecs ; Whoop 5/45 ; Fitbit Charge 5 4/43 ; Fitbit Sense 8/45 ; **Garmin Vivosmart 4 18/43 (42 %)** ; **Apple Watch S8 15/35 (43 %)**.

→ https://academic.oup.com/sleepadvances/article/6/2/zpaf021/8090472 | PMC : https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12038347/
**Niveau : validation indépendante, n=62, 1 nuit/sujet. Très fort pour le classement relatif, faible pour la généralisation (1 seule nuit, âge moyen 46 ans, 84 % hommes).**

---

### A.1.3 — Robbins et al. 2024, *Sensors* 24(20):6532 — n=35, Brigham & Women's Hospital ⚠️ FINANCÉ PAR OURA
35 adultes sans trouble du sommeil (20-50 ans ; 57,1 % femmes ; diversité de phototypes : 39 % types I-III, 44 % type IV, 14 % type V), 1 nuit hospitalière, PSG + Oura Ring Gen3 + Fitbit Sense 2 + Apple Watch Series 8.

**Sommeil/éveil :** sensibilité ≥95 % pour les trois (Oura 95 ± 3 %, Fitbit 95 ± 3 %, Apple 97 ± 2 %).
**Accord 2 stades :** Oura 92,0 % (κ=0,60) ; Fitbit 91 % (κ=0,52) ; Apple 93 % (κ=0,60).

**Classification 4 stades — sensibilité par stade et κ :**

| | Léger | Profond | REM | **κ (4 stades)** |
|---|---|---|---|---|
| **Oura Gen3** | 78,2 % | 79,5 % | 76,0 % | **0,65** |
| Apple Watch S8 | 86,1 % | **50,5 %** | 82,6 % | 0,60 |
| Fitbit Sense 2 | 78,0 % | 61,7 % | 67,3 % | 0,55 |

**Précision (VPP) :** Oura léger 79,5 % / profond 77,0 % / REM 79,1 % ; Fitbit 72,8 / 73,2 / 73,1 ; Apple 72,7 / 87,8 / 77,7.

**Biais nuit (min) :**

| | TST | WASO | SOL | Léger | Profond |
|---|---|---|---|---|---|
| Oura | −9 | −4 | +5* | −6 | 0 |
| Fitbit | −3 | +4 | 0 | **+18*** | **−15*** |
| Apple | +8 | **−10*** | +2 | **+45*** | **−43*** |

(*p<0,05)

**Complétude des données :** Oura 35/35 ; Fitbit 33/35 ; Apple 29/35.

⚠️ **CONFLIT D'INTÉRÊTS EXPLICITE** — Financement : « This research was funded by Oura Ring Inc. » ; l'auteur principal (Robbins) est **membre du Medical Advisory Board d'Oura et perçoit des honoraires de consultant d'Oura Ring Inc.** C'est cette étude qui est utilisée dans le communiqué de presse Oura « most accurate consumer sleep tracker tested in four-stage sleep classification » (10 oct. 2024).
→ Article : https://www.mdpi.com/1424-8220/24/20/6532 | PMC (accès libre) : https://pmc.ncbi.nlm.nih.gov/articles/PMC11511193/
→ Communiqué Oura : https://ouraring.com/blog/2024-sensors-oura-ring-validation-study/
**Niveau : étude peer-reviewed mais financée par le fabricant, conduite dans un centre académique indépendant, n=35, 1 nuit. À pondérer.**

---

### A.1.4 — Validation Oura Gen3 / OSSA 2.0, Sleep Medicine 2024 — n=96, 421 045 époques, PSG ambulatoire multi-nuits ⚠️ PARTIELLEMENT FINANCÉ PAR OURA
96 Japonais sains (20-70 ans), jusqu'à 3 nuits de PSG ambulatoire chacun, scoring AASM, bague portée sur main dominante ET non dominante.

- **Pas de différence significative** vs PSG pour : temps au lit, TST, SOL, sleep period time, WASO, temps en sommeil léger, temps en sommeil profond.
- **Sous-estimation** de l'efficacité du sommeil de **1,1-1,5 %** et du **REM de 4,1-5,6 min**.
- **Sensibilité 94,4-94,5 % ; spécificité 73,0-74,6 %** (nettement meilleure spécificité que les montres au poignet).
- VPP sommeil 95,9-96,1 % ; VPP éveil 66,6-67,0 % ; **accuracy 91,7-91,8 %**.
- **PABAK = 0,83-0,84** ; fiabilité inter-bagues 94,8 %.
- **Accuracy par stade : 75,5 % (léger) à 90,6 % (REM).**

⚠️ Financement : « partly funded by Oura but Oura did not take any role in data analysis or writing ». **Cette étude a fait l'objet d'un commentaire critique publié** (PMID 38519411) et d'une réponse des auteurs (PMID 38531751) — signe d'une controverse méthodologique.
→ DOI : https://doi.org/10.1016/j.sleep.2024.01.020 | PubMed : https://pubmed.ncbi.nlm.nih.gov/38382312/
→ Commentaire : https://pubmed.ncbi.nlm.nih.gov/38519411/ | Réponse : https://pubmed.ncbi.nlm.nih.gov/38531751/
→ Communiqué Oura : https://ouraring.com/blog/oura-ring-accuracy-validation-study-university-of-tokyo/

---

### A.1.5 — Searles, Licata, Cucinotta, Kainec, Spencer 2026, SLEEP Advances 7(1):zpag006 — l'effet âge
32 participants : 19 âgés (65,8 ± 7,0 ans) et 13 jeunes (20,9 ± 1,4 ans). PSG 1 nuit + protocole 7 nuits. Appareils : Fitbit Sense 2, **Oura Gen3**, Withings Sleep Mat, SleepScore Max. **Financement NIH (P30 AG073107) — indépendant.**

**Chez les jeunes adultes : tous les biais sont non significatifs.**
**Chez les seniors (≥56 ans) :**
- Biais TST : Fitbit **−74,5 min** ; **Oura −75,5 min** ; Withings −45,7 ; SleepScore −56,5
- Biais WASO : Fitbit −44,1 ; Oura −19,8 ; Withings −32,1 ; SleepScore −71,6
- **Biais sommeil profond : Fitbit +29,3 ; Oura +71,5 ; Withings +97,4 ; SleepScore +88,8**
- Biais SOL : Oura −47,6 ; Withings −24,9 ; SleepScore −27,0
- « Limits of agreement wider in older adults than in younger adults across all measures »

**→ Implication directe pour le profil cible (30-40 ans) : les chiffres de validation les plus favorables s'appliquent bien à cette tranche d'âge. La performance se dégrade fortement avec l'âge, la fragmentation et la pathologie.**
→ https://academic.oup.com/sleepadvances/article/7/1/zpag006/8422777

---

### A.1.6 — « Beyond the Hype? A Standardised Real-World Evaluation of Consumer Sleep Trackers », préprint 2025/2026 — 8 appareils, PSG ambulatoire à domicile, 5 nuits ⚠️ PRÉPRINT NON PEER-REVIEWED
18 participants, **5 nuits consécutives de PSG à domicile** (lundi-vendredi), 2 exemplaires appariés de chaque appareil, avec **manipulations volontaires (restriction, extension, perturbations)** pour stresser les algorithmes.

**Accuracy EBE et Cohen's κ (multi-classe) :**

| Appareil | Accuracy | κ |
|---|---|---|
| sleep² + Polar H10 (chest) | 84,0 % | **0,76** |
| sleep² + Polar Verity Sense (bras) | 83,7 % | **0,76** |
| **Oura Ring 3** | **72,5 %** | **0,59** |
| **Apple Watch Series 9** | **72,3 %** | **0,56** |
| **WHOOP 4** | 65,2-68,7 %* | 0,48-0,54* |
| **Fitbit Charge 6** | 66,2 % | 0,47 |
| **Garmin Vivoactive 5/6 & Venu 3** | 63,4 % | 0,41 |
| Circul+ | 55,6 % | 0,33 |

*⚠️ Les deux versions du préprint donnent des chiffres WHOOP différents (65,15 %/κ=0,48 vs 68,68 %/κ=0,54) — instabilité typique d'un préprint non finalisé.

**Constat majeur** : « most wrist-worn devices overestimated sleep time and underestimated wake after sleep onset, **with error magnitude increasing drastically in atypical nights characterised by fragmented, restricted, or extended sleep** ».

**→ C'est LE point critique pour un profil biphasique à 6 h : les nuits courtes/fragmentées sont précisément celles où les wearables se dégradent le plus.**
→ OSF : https://doi.org/10.31234/osf.io/27wun_v1 | Research Square : https://doi.org/10.21203/rs.3.rs-8419739/v1
**Niveau : préprint (2 versions), n=18. Design le meilleur (PSG à domicile, 5 nuits, conditions atypiques) mais pas encore validé par les pairs.**

---

## A.2 — MÉTA-ANALYSES

### A.2.1 — Lee YJ, Lee JY et al. 2025, *J Clin Sleep Med* — 24 études, n=798 (montres poignet vs PSG)
Bases : SCOPUS, EMBASE, Cochrane, PubMed, Web of Science, KoreaMed, OVID Medline jusqu'à mars 2024. Appareils : Fitbit, Jawbone, myCadian, **WHOOP**, Garmin, Basis B1, Zulu Watch, Huami Arc, E4, Readiband, **Apple Watch**, Xiaomi Mi Band 5.

**Différences moyennes poolées (tous appareils vs PSG) :**
- **TST : −16,85 min** [IC95 % −26,33 ; −7,38] ⚠️ significatif
- **Efficacité du sommeil : −4,69 %** [−7,08 ; −2,30] ⚠️
- **Latence d'endormissement : +2,57 min** [+0,61 ; +4,54] ⚠️
- **WASO : +13,26 min** [+4,52 ; +21,99] ⚠️

Sous-groupe : pas de différence significative de WASO pour Fitbit spécifiquement. Pas de biais de publication (Begg/Egger) pour TST et SE.
**Conclusion : « not as reliable as polysomnography in measuring key sleep parameters ».**
→ https://jcsm.aasm.org/doi/10.5664/jcsm.11460 | PMC : https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11874098/
**Niveau : méta-analyse, n=798. Fort. Note : le sens du biais s'inverse par rapport aux études individuelles récentes (surestimation du TST) — hétérogénéité forte des générations d'appareils.**

### A.2.2 — Khan S, Ibrahim AF, Vasudevan SS et al. 2025, *OTO Open* 9(4):e70181 — méta-analyse Oura, 6 études, n=388
Âge moyen 64,7 ± 9,5 ans (population âgée !). Comparateur : PSG **ou actigraphie** (limite majeure).

**Différences moyennes poolées Oura vs PSG/ACT — TOUTES non significatives :**
| Paramètre | MD | IC 95 % | p |
|---|---|---|---|
| TST | **−2,97 min** | −10,27 ; +4,33 | 0,42 |
| Efficacité | −1,32 % | −2,76 ; +0,12 | 0,07 |
| WASO | +1,64 min | −12,57 ; +15,86 | 0,82 |
| SOL | +0,48 min | −2,93 ; +3,89 | 0,78 |
| Sommeil léger | −4,27 min | −24,68 ; +16,13 | 0,68 |
| Sommeil profond | **+1,39 min** | −10,45 ; +13,23 | 0,82 |
| REM | −3,89 min | −17,23 ; +9,46 | 0,57 |

Biais de publication détecté (Egger p=0,03) pour la SOL. **Aucune sensibilité/spécificité/κ rapportée.**
⚠️ **Piège d'interprétation** : l'absence de différence de moyennes de groupe ne dit RIEN sur l'accord individuel nuit-par-nuit. Les LoA de Bland-Altman de ±60-150 min (cf. A.1.2) subsistent. Un biais moyen de +1,39 min sur le sommeil profond est parfaitement compatible avec une erreur de ±70 min pour une nuit donnée.
→ https://aao-hnsfjournals.onlinelibrary.wiley.com/doi/full/10.1002/oto2.70181 | PMC : https://pmc.ncbi.nlm.nih.gov/articles/PMC12602993/

### A.2.3 — « Are Wearable Sleep-Tracking Devices Reliable Alternatives to Polysomnography? », *Behavioral Sleep Medicine* 2026 — 16 études, 10 méta-analysées
Adultes sains, enregistrements simultanés. **Constat : « Wearable devices overestimated total sleep time and sleep efficiency and underestimated wake after sleep onset, with substantial variability between devices. No device demonstrated consistently superior performance. »** Meilleur accord individuel : Oura Gen3 pour SOL et efficacité ; certains modèles Fitbit pour sommeil profond et REM.
→ https://doi.org/10.1080/15402002.2026.2673893 | https://pubmed.ncbi.nlm.nih.gov/42175611/

---

## A.3 — APPAREILS SPÉCIFIQUES : CE QUI EXISTE ET CE QUI N'EXISTE PAS

### WHOOP
- **Miller, Lastella et al. 2020**, *J Sports Sci* — validation WHOOP 3.0 (n=12, 1 nuit). **Sommeil/éveil : accord/sensibilité/spécificité >90 % ; erreur de précision FC 1,5 %. Catégorisation 4 stades : accord global 64 %, sensibilité léger 62 %, SWS 68 %, REM 70 %, éveil 51 %, Cohen's κ = 0,47.** → https://pubmed.ncbi.nlm.nih.gov/32713257/
- **WHOOP 4.0** : Schyvens 2025 (κ=0,37, biais TST +24,5 min, biais N3 +31,5 min) ; préprint « Beyond the Hype » (κ 0,48-0,54).
- **WHOOP 5.0 : AUCUNE validation PSG indépendante peer-reviewed identifiée en juillet 2026.** Recherche Europe PMC : 2 hits, aucun pertinent. Toute affirmation de précision du 5.0 relève à ce jour du **white paper industriel**.
- Étude WHOOP à grande échelle utile mais non-validante : n=11 914 abonnés, ~1 M de nuits, *Sensors* 2025;25(8):2437 → https://www.mdpi.com/1424-8220/25/8/2437 (**données fournies par WHOOP Inc., co-auteurs WHOOP**).
- **Combien de nuits pour un chiffre fiable ? (WHOOP, n=10 412, 3 700 492 nuits-personne, SLEEP 2026;zsag040)** : la **moyenne** individuelle devient fiable (r>0,80) avec **7 nuits pour le TST**, 3 pour l'onset/midsleep, 4 pour l'offset, 5 pour la WASO. Mais la **variabilité intra-individuelle (iSD)** exige **43 nuits pour le TST**, 65 pour la WASO, 62 pour le % de sommeil. Sur 7 nuits, l'iSD du TST a des LoA de **±50,5 min**. → https://doi.org/10.1093/sleep/zsag040 | https://pmc.ncbi.nlm.nih.gov/articles/PMC13266557/

### OURA
- **Oura Ring 4 (Gen4) : AUCUNE validation PSG peer-reviewed identifiée en juillet 2026.** Toutes les données publiées portent sur Gen2/Gen3 (± OSSA 2.0). Le blog Oura ne revendique aucune validation spécifique du Ring 4.
- Gen3 : Robbins 2024 (κ=0,65, financé Oura) ; Sleep Med 2024 n=96 (financé en partie Oura) ; « Beyond the Hype » indépendant (κ=0,59) ; Searles 2026 NIH (excellent chez les jeunes, mauvais chez les seniors).
- **HR/HRV nocturnes — la bonne nouvelle** : *Sensors* 2024;24(23):7475, n=92 (<45 ans) + 22 (≥45 ans), Oura vs ECG simultané. Corrélations et accords **forts** pour FC et HRV **à condition** d'appliquer un seuil de qualité (validity proportion ≥80 % des intervalles RR par segment de 5 min) et d'agréger sur **≥30 min ou sur la nuit entière**. Les écarts augmentent pour la HRV : >50 % des sujets ≥45 ans dépassent 10 % de MAPE. → https://pmc.ncbi.nlm.nih.gov/articles/PMC11644394/

### APPLE WATCH
- Series 8 : Schyvens 2025 (**meilleur κ du panel = 0,53**, mais **43 % d'échecs de collecte**, +58,8 min de sommeil léger, −25,2 min de N3) ; Robbins 2024 (κ=0,60 à 4 stades, mais **sensibilité N3 = 50,5 %**, biais N3 **−43 min**).
- Series 9 : « Beyond the Hype » (accuracy 72,3 %, κ=0,56) — **préprint uniquement**.
- **Series 10 / watchOS récents : aucune validation PSG indépendante publiée identifiée.**
- Recherche algorithmique (non-produit) : Apple Watch Series 6 + IHR/accéléro + LSTM vs EEG (Dreem 2), n=47, jusqu'à 7 nuits → **accuracy 4 classes = 71 %**. *IEEE TBME* 2026 → https://doi.org/10.1109/TBME.2025.3612158
- **Apple Heart and Movement Study, n>35 000, PLoS One 2025;20(11):e0334950** : l'échantillonnage court biaise fortement les estimations. Ex. : le SD calculé sur n=7 nuits sous-estime de **6,7 %** en médiane, avec IQR allant de −24 % à +14,7 %. **Une observation d'une seule nuit à « 6 h » est plus probablement la variation aléatoire d'un dormeur de 7 h que le reflet d'un vrai dormeur de 6 h.** → https://doi.org/10.1371/journal.pone.0334950

### GARMIN
- Systématiquement en **bas de classement** : Chinoy 2021 (spécificité 0,18-0,19 !) ; Schyvens 2025 (κ=0,21, biais TST +38,4 min, biais WASO −38,3 min, MAPE 1 217 %, biais N3 +44,4 min avec LoA [+288 ; −199]) ; « Beyond the Hype » (accuracy 63,4 %, κ=0,41).
- **Fenix / Epix / Venu haut de gamme : aucune validation PSG indépendante récente identifiée.** Seule donnée : Chinoy 2021 sur Fenix 5S (2021, ancien algorithme). Une étude *Front Psychiatry* 2026 (n=130, 841 nuits) compare Garmin à des **agendas de sommeil auto-déclarés** (pas à la PSG) : différence moyenne de durée de sommeil **21,2 min** (Vívoactive 4), **11,7 min** (Venu 2 Plus), **6,6 min** (Venu 3/3S) → amélioration générationnelle sur la *durée*, mais **discordance des « sleep scores »** avec la qualité perçue aux extrêmes (SQS 0-4 et 7-10). → https://doi.org/10.3389/fpsyt.2026.1767216

### FITBIT / GOOGLE
- Constamment dans le peloton de tête pour les **stades**, mais spécificité éveil médiocre (~48-54 %).
- Fitbit Sense chez patients avec insomnie + gonarthrose (n=53, 62 nuits, PSG à domicile, *Sensors* 2025;25(15):4813) : accuracy 85,8 %, **sensibilité 95,95 %, spécificité 50,96 %** ; misclassification fréquente de N3 et REM en léger. → https://pmc.ncbi.nlm.nih.gov/articles/PMC12349529/
- **Google Pixel Watch : aucune validation PSG indépendante peer-reviewed identifiée.** Il existe un rapport technique Google (« Performance analysis of updated Sleep », mars 2026) — **white paper industriel, non peer-reviewed** → https://storage.googleapis.com/gweb-research2023-media/pubtools/1034544.pdf

### WITHINGS
- ScanWatch (poignet) : le **pire** du panel Schyvens 2025 (κ=0,22 ; biais TST +39,9 min ; biais WASO −47,9 min ; **biais N3 +73,2 min**).
- **Withings Sleep Analyzer (tapis sous-matelas), JMIR Human Factors 2026, n=117 (69 F, 39,9 ± 11,4 ans), PSG à domicile, conditions libres, cohorte indépendante** : sensibilité sommeil **93 %** [92-94], sensibilité éveil **73 %** [69-77], **accuracy sommeil/éveil 87 %** [86-87]. Stades : **accuracy 63 %** [62-65], **κ=0,49** [0,47-0,51]. Biais : TST **+20 min** [+10 ; +31] ; sommeil léger **+81 min** [+68 ; +96] ; REM **−15 min** [−23 ; −8] ; **sommeil profond −46 min** [−59 ; −34]. → https://doi.org/10.2196/77033 | https://pmc.ncbi.nlm.nih.gov/articles/PMC13046097/

---

## A.4 — SYNTHÈSE PRATIQUE : CE QUI EST FIABLE vs CE QUI EST DU BRUIT

| Métrique | Verdict | Chiffres de support |
|---|---|---|
| **Timing du sommeil (heure de coucher/lever/midsleep)** | ✅ **FIABLE** | Biais de quelques minutes ; fiabilité de la moyenne individuelle atteinte en **3-4 nuits** (WHOOP n=10 412) |
| **Durée totale de sommeil (TST) — moyenne sur ≥7 nuits** | ✅ **FIABLE** avec réserve | Biais typiques **−17 à +47 min** selon appareil ; méta JCSM −16,9 min ; **fiabilité de la moyenne dès 7 nuits** |
| **TST — nuit unique** | ⚠️ **MÉDIOCRE** | LoA de Bland-Altman **±40 à ±150 min** selon appareil (Schyvens, Chinoy) |
| **Régularité / consistance nuit-à-nuit (moyenne)** | ✅ **FIABLE** | Sleep Regularity Index utilisable |
| **Variabilité intra-individuelle (SD du TST)** | ❌ **BRUIT sur <6 semaines** | Nécessite **43 nuits** (TST) à **65 nuits** (WASO) pour r>0,80 |
| **FC de repos nocturne** | ✅ **FIABLE** | Erreur de précision WHOOP 1,5 % ; Oura excellente corrélation ECG |
| **HRV nocturne (tendances, pas valeurs absolues)** | ✅ **UTILISABLE** en tendance | Oura : bon accord si validity ≥80 % et agrégation ≥30 min ; **>10 % de MAPE chez >50 % des ≥45 ans** |
| **WASO / éveils** | ❌ **QUASI-BRUIT** | Spécificité éveil **29-52 %** ; **MAPE 70 % à 1 217 %** ; 40-54 % des époques d'éveil classées « sommeil léger » |
| **Latence d'endormissement (SOL)** | ❌ **BRUIT** | MAPE **46 % à 452 %** (Schyvens) |
| **Minutes de sommeil profond (N3)** | ❌ **BRUIT** | Biais de **−46 à +97 min** selon appareil ; MAPE jusqu'à **340 %** ; LoA [+288 ; −199] pour Garmin. Sensibilité N3 : Apple **50,5 %**, Fitbit 61,7 %, Oura 79,5 % |
| **Minutes de REM** | ⚠️ **FAIBLE** | Biais −15 à +15 min mais LoA ±60-165 min ; sensibilité 0,49-0,83 |
| **% de sommeil léger** | ❌ **BRUIT** | Biais jusqu'à **+81 min** (Withings mat), **+58,8 min** (Apple) |
| **« Sleep score » / « Readiness » / « Recovery »** | ❌ **NON VALIDÉ** | Algorithmes propriétaires non divulgués ; de Zambotti 2024 : « algorithms are often undisclosed ». Garmin : discordance avec la qualité perçue aux extrêmes |
| **Dépense énergétique** | ❌ | de Zambotti 2024 : « poor accuracy… not been validated » |
| **SpO₂ / fréquence respiratoire** | ⚠️ | « limited validations » ; « interpreted with caution » |

**Règle opérationnelle pour le profil cible :**
1. **N'utiliser que : heure d'endormissement, heure de réveil, TST moyenné sur ≥7 nuits, régularité, FC repos, tendance HRV.**
2. **Ignorer complètement : minutes de sommeil profond, % REM, WASO, latence, et tout score composite.**
3. **Ne jamais interpréter une nuit isolée.**
4. **Contexte biphasique : la validité est encore plus faible.** Aucun des appareils validés n'a été testé sur des schémas biphasiques adultes ; « Beyond the Hype » montre que l'erreur « increas[es] drastically in atypical nights characterised by fragmented, restricted, or extended sleep ». La sieste est fréquemment mal détectée ou non segmentée.
5. **Sur un anneau vs une montre** : Oura Gen3 a la meilleure **spécificité éveil (73-75 %)** de tous les appareils grand public testés en PSG multi-nuits — mais ce chiffre vient d'études co-financées par Oura. Les études strictement indépendantes le placent à κ=0,59 (préprint) et l'excluent du top chez les seniors.

---
---

# PARTIE B — SOMMEIL BIPHASIQUE / SEGMENTÉ ET RESTRICTION À ~6 h

## B.1 — LA BASE HISTORIQUE ET CHRONOBIOLOGIQUE

### B.1.1 — Ekirch (histoire) : le sommeil segmenté pré-industriel
**A. Roger Ekirch, « Sleep We Have Lost: Pre-industrial Slumber in the British Isles », *American Historical Review* 106(2):343-386, 2001.** Documente, à partir de centaines de sources littéraires, judiciaires et médicales, la pratique du « **first sleep** » / « **second sleep** » séparés par une veille de 1-2 h dans les îles Britanniques pré-industrielles.
→ https://doi.org/10.1086/ahr/106.2.343

⚠️ **La thèse est contestée** : Boyce, « Have we lost sleep? A reconsideration of segmented sleep in early modern England », *Medical History* 2023 → https://doi.org/10.1017/mdh.2023.14 ; puis « Reflections on 'Have we lost sleep?' », *Medical History* 2024 → https://doi.org/10.1017/mdh.2024.20
**Niveau de preuve : historiographie, contestée. Ne constitue en aucun cas une preuve physiologique d'équivalence.**

### B.1.2 — Wehr : la démonstration expérimentale (mais sous condition très spécifique)
**Wehr TA, « In short photoperiods, human sleep is biphasic », *J Sleep Res* 1992;1(2):103-107.** En transférant des sujets normaux d'une photopériode conventionnelle de 16 h à une **photopériode expérimentale de 10 h** (soit **14 h d'obscurité par nuit**), les épisodes de sommeil **s'allongent** et se divisent habituellement en **deux bouts symétriques de plusieurs heures, séparés par 1-3 h d'éveil**. La durée de sécrétion nocturne de mélatonine et la phase de somnolence croissante s'allongent en parallèle.
→ https://doi.org/10.1111/j.1365-2869.1992.tb00019.x | https://pubmed.ncbi.nlm.nih.gov/10607034/

**Wehr TA et al., « Conservation of photoperiod-responsive mechanisms in humans », *Am J Physiol* 1993;265(4 Pt 2):R846-57.** n=15, exposition chronique à nuits courtes (8 h) vs longues (14 h) :
- Mélatonine active : **11,9 ± 1,6 h vs 10,3 ± 1,3 h** (p<0,0005)
- Prolactine élevée : **12,9 ± 2,1 h vs 9,9 ± 2,2 h** (p<0,01)
- **Sommeil : 10,6 ± 0,8 h vs 7,6 ± 0,4 h** (p<0,0005)
- Température rectale basse : 11,6 ± 2,3 h vs 9,5 ± 1,6 h (p<0,001)
→ https://pubmed.ncbi.nlm.nih.gov/8238456/

**Wehr TA, *Horm Res* 1998;49(3-4):118-24** : après exposition à des nuits longues, « **the sleep-related peak of growth hormone secretion is half as high** after exposure to long nights as it is after exposure to short nights » ; ces réponses « are suppressed in most individuals — especially men — who live in modern urban environments ». → https://doi.org/10.1159/000023157

⚠️ **INTERPRÉTATION CRITIQUE MAJEURE** : le sommeil biphasique de Wehr survient dans un contexte de **temps au lit de 14 h et de TST de ~10,6 h**. C'est un sommeil biphasique **d'extension**, pas de **restriction**. Il n'a **rien à voir** avec un schéma de 6 h/24 h fractionné. Utiliser Wehr pour légitimer un 6 h biphasique est un contresens scientifique.

**Étude de cas complémentaire** : *Neurosci Lett* 2001;299(1-2):73-6 — femme de 35 ans vivant 105 jours en photopériode hivernale (10-14 h L:O). En nuits biphasiques, l'activité à ondes lentes **augmente** durant la 3ᵉ période NREM précédant l'éveil nocturne ; le cycle de température est identique entre nuits mono- et biphasiques → l'éveil nocturne est « **pre-programmed** ». → https://doi.org/10.1016/S0304-3940(00)01686-4

---

## B.2 — SOMMEIL FRACTIONNÉ (SPLIT SLEEP) : ÉQUIVALENT OU NON À TEMPS TOTAL ÉGAL ?

### B.2.1 — Mollicone, Van Dongen, Rogers, Dinges 2008, *Acta Astronautica* 63(7-10):833-840 — L'ÉTUDE DE RÉFÉRENCE (NASA)
**N=90 sujets**, **18 régimes de sommeil** différents combinant un « anchor sleep » nocturne restreint et une sieste diurne, avec cartographie par **response surface mapping**. Première expérience dose-réponse en split sleep.

**Résultat central** : la performance au **PVT** et la somnolence subjective sont **« primarily a function of total time in bed per 24 h regardless of how sleep was divided »**. Le Digit Symbol Substitution Task est aussi principalement fonction du TIB total, avec une amélioration « small but significant » quand on distingue nuit et sieste.
**Conclusion : « reductions in total daily sleep result in a near-linear accumulation of impairment regardless of whether sleep is scheduled as a consolidated nocturnal sleep period or split into a nocturnal anchor sleep period and a diurnal nap ».**
→ https://doi.org/10.1016/j.actaastro.2007.12.005 | https://pmc.ncbi.nlm.nih.gov/articles/PMC2633932/

**→ TRADUCTION POUR LE PROFIL CIBLE : le fractionnement n'ajoute ni ne retranche grand-chose. C'est le TOTAL sur 24 h qui commande. Fractionner 6 h ne les rend pas équivalentes à 8 h.**

### B.2.2 — Lo, Chee et al. 2019, *SLEEP* 42(5):zsz037 — split vs continu à 6,5 h chez l'adolescent
Adolescents 15-19 ans, dortoir, design parallèle. 2 nuits baseline 9 h TIB, puis **5 nuits de 6,5 h continu (n=29)** vs **5 h nocturne + sieste de 1,5 h (n=29)**, puis récupération 9 h ×2, puis 3 nuits supplémentaires. PSG. OGTT à 3 moments.

**Résultats — dissociation cognition/métabolisme :**
- Le groupe **split** a : **moins de lapses de vigilance, meilleure mémoire de travail et fonction exécutive, vitesse de traitement plus rapide, moins de somnolence subjective, meilleure humeur** — **et ce malgré un TST vérifié par PSG INFÉRIEUR** au groupe continu.
- ⚠️ **MAIS** : « vigilance in **both** sleep-restricted groups was **inferior** to adolescents in a prior sample given 9-hour nocturnal TIB ».
- ⚠️ **ET** : « During both cycles of sleep restriction, **blood glucose during the OGTT increased by a GREATER amount in the split sleep schedule** compared with persons receiving 6.5-hour continuous sleep ».

**Conclusion des auteurs : « modest multinight sleep restriction had divergent negative effects on cognitive performance and glucose levels depending on how the restricted sleep was apportioned. They are best advised to obtain the recommended amount of nocturnal sleep. »**
→ https://doi.org/10.1093/sleep/zsz037 | https://pmc.ncbi.nlm.nih.gov/articles/PMC6519912/ | NCT03333512

### B.2.3 — Lo, Chee et al. 2020, *SLEEP* 43(12):zsaa129 — split vs continu à 8 h
Comparaison des groupes 8 h split (n=24) et 8 h continu (n=29) avec les groupes 6,5 h de l'étude précédente (n=58).
**« Splitting 6.5 h of sleep with a mid-afternoon nap offered a boost to cognitive function compared to continuous nocturnal sleep. HOWEVER, when total TIB across 24 h increased to 8 h, the split and continuous sleep groups performed comparably » sur vigilance, mémoire de travail, fonction exécutive, vitesse de traitement, somnolence et humeur.**
**Conclusion : « As long as the total sleep opportunity across 24 h is WITHIN THE RECOMMENDED RANGE, students may fulfill sleep requirements by adopting a split sleep schedule… without significant impact on basic cognitive functions. »**
→ https://doi.org/10.1093/sleep/zsaa129 | https://pmc.ncbi.nlm.nih.gov/articles/PMC8061132/

**→ SYNTHÈSE B.2 : le fractionnement est physiologiquement acceptable À CONDITION que le total sur 24 h soit dans la fourchette recommandée (≈7-9 h). À 6-6,5 h, le fractionnement atténue légèrement le déficit cognitif mais AGGRAVE la tolérance au glucose, et laisse la vigilance nettement en dessous d'un groupe non restreint.**

### B.2.4 — Sommeil polyphasique extrême : la réfutation expérimentale directe (2026) ⭐
**« Neurobehavioral functions and sleep architecture during polyphasic and monophasic short sleep schedules », *SLEEP* 2026;zsag031.** 40 jeunes adultes sains (18 hommes, 18-35 ans) assignés à :
- **monophasique** : une seule opportunité de **2 h**
- **polyphasique « Uberman »** : **six opportunités de 20 min** réparties toutes les 4 h sur 24 h (même opportunité totale)
- + groupe contrôle bien reposé. **PSG à chaque opportunité de sommeil.**

**Résultats :**
- Les deux groupes courts : somnolence subjective ↑, vigilance ↓, humeur positive ↓ vs contrôle.
- **Le groupe polyphasique est PIRE que le monophasique** : atteinte de vigilance plus marquée (surtout le matin), **TST plus faible**, **latence d'endormissement cumulée plus longue**, **WASO plus élevée**, **proportions de N1 et N2 plus élevées** et **proportion de N3 PLUS FAIBLE**.
- Réfute explicitement la prémisse des adeptes du polyphasique : « **not only did the 'Uberman' sleep schedule drastically shorten SWS and REM durations over a 24-h period, and degrade alertness, vigilance, and mood during the daytime, but its associated neurobehavioral deficits during the biological night… were** [présents également] ».
→ https://doi.org/10.1093/sleep/zsag031 | https://pmc.ncbi.nlm.nih.gov/articles/PMC13163185/
**Niveau : essai contrôlé en laboratoire avec PSG, n=40, 2026. Le plus récent et le plus direct.**

**Éditorial associé : « Cheating hypnos: can polyphasic sleep schedules reduce the need for sleep? », *SLEEP* 2026;zsag058** → https://doi.org/10.1093/sleep/zsag058 | https://pmc.ncbi.nlm.nih.gov/articles/PMC13163177/

### B.2.5 — Travail posté / militaire : split sleep neutre, pas supérieur
- **Kosmadopoulos et al., *Nat Sci Sleep* 2022;14:243-252** — n=12 hommes (22,9 ± 5,2 ans), 3 conditions randomisées contrebalancées, 2 postes de nuit consécutifs de 12 h (18h-06h) avec 7 h au lit entre les deux : immédiat (07h-14h), retardé (10h-17h), **split (07h-10h30 + 13h30-17h)**. **Pas d'effet de la condition sur le TST (p=0,465)** ; le split a **moins de WASO et plus de N3** ; **aucun effet sur la fonction neurocomportementale ou la capacité auto-perçue** durant le 2ᵉ poste de nuit. Conclusion : « **None of the three sleep strategies… are clearly superior or inferior to the others.** » → https://doi.org/10.2147/NSS.S336795 | https://pmc.ncbi.nlm.nih.gov/articles/PMC8860456/
- **Travailleurs postés réels (*Sleep Health* 2024;10(1S):S25-S30)** : n=33, agendas sur 2 semaines. 4 stratégies observées (matinal, retardé, **split**, mixte) ; différences significatives sur le timing, le sentiment d'être reposé et la régularité, **mais pas sur la durée ni la qualité subjective**. → https://doi.org/10.1016/j.sleh.2023.08.025
- **Marine, watchbills (*Sleep Advances* 2024;5(1):zpae044)** : n=27, 10 jours en labo, 4 horaires de quart. La fonction cognitive supérieure varie fortement selon l'horaire ; le fractionnement dégrade la **stabilité** de la performance. → https://doi.org/10.1093/sleepadvances/zpae044
- **Sleep Regularity Index chez 218 marins (*J Sleep Res* 2026)** : le SRI médian est significativement plus bas pour le quart 5h/15h **malgré l'absence de différence de durée de sommeil quotidienne** → la régularité est une dimension indépendante de la durée. → https://doi.org/10.1111/jsr.70133

---

## B.3 — RESTRICTION À 5-6 h : LA COURBE DOSE-RÉPONSE

### B.3.1 — Van Dongen, Maislin, Mullington, Dinges 2003, *SLEEP* 26(2):117-126 ⭐ L'ÉTUDE FONDATRICE
**n=48 adultes sains (21-38 ans)**, laboratoire, monitorage continu.
- Expérience 1 : randomisation à **4 h, 6 h ou 8 h de TIB par nuit pendant 14 jours consécutifs** + 3 jours baseline + 3 jours de récupération.
- Expérience 2 : **0 h de TIB pendant 3 nuits** (privation totale).

**Résultats :**
1. « Chronic restriction of sleep periods to **4 h or 6 h** per night over 14 consecutive days resulted in **significant cumulative, dose-dependent deficits in cognitive performance on ALL tasks** ».
2. **LE POINT CLÉ — l'inconscience du déficit :** « **Subjective sleepiness ratings showed an acute response to sleep restriction but only small further increases on subsequent days, and did NOT significantly differentiate the 6 h and 4 h conditions.** » → **La performance continue de se dégrader linéairement pendant que la sensation de somnolence plafonne.** L'auto-évaluation de la tolérance est structurellement non fiable.
3. **Absence d'adaptation physiologique :** les variables polysomnographiques et la **puissance delta en NREM** (marqueur du processus homéostatique) montrent une réponse aiguë avec « **negligible further changes across the 14 restricted nights** ».
4. Modèle statistique : les lapses d'attention sont **quasi-linéairement liées à la durée cumulée d'éveil excédant 15,84 h (SE 0,73 h)**, indépendamment du mode de privation.
5. **Ampleur : « chronic restriction of sleep to 6 h or less per night produced cognitive performance deficits equivalent to up to 2 nights of total sleep deprivation ».**
→ https://doi.org/10.1093/sleep/26.2.117 | https://pubmed.ncbi.nlm.nih.gov/12683469/
**Niveau : ECR en laboratoire, n=48, 14 jours. Réplique de référence du domaine.**

### B.3.2 — Confirmations récentes
- **Van Dongen et al. 2024, *J Sleep Res* 33(3):e14117** : n=70, deux périodes de 5 jours à **4 h/jour** séparées par une opportunité unique de récupération dosée (0 à 12 h, 7 doses). L'altération neurocomportementale s'accumule sur les deux périodes ; **l'opportunité de récupération unique n'a qu'un effet « slight and short-lived »** ; la performance durant la 2ᵉ restriction est « **dominated by prior sleep-wake history** ». → https://doi.org/10.1111/jsr.14117 | https://pmc.ncbi.nlm.nih.gov/articles/PMC11156797/
- **Dose-réponse TIB chez 10-23 ans, *SLEEP* 2024;47(11):zsae216** : 3 conditions annuelles (7 h, 8,5 h, 10 h TIB × 4 nuits). **La performance au PVT décroît déjà de 10 h → 8,5 h, puis décroît encore de 8,5 h → 7 h.** Le contrôle attentionnel top-down et la flexibilité cognitive sont altérés à 7 h mais pas différents entre 8,5 et 10 h. → https://doi.org/10.1093/sleep/zsae216
- **Dynamique de récupération, *Sleep Advances* 2023;4(1):zpac044** (revue) : la récupération dépend du type de dette (aiguë vs chronique) ; **humeur, somnolence et performance cognitive récupèrent à des vitesses DIFFÉRENTES** ; le processus dépend de la longueur ET du nombre d'opportunités de récupération. → https://doi.org/10.1093/sleepadvances/zpac044
- **Homéostasie multi-jours, *Front Physiol* 2021;12:792942** : avec des opportunités de 14-16 h/jour pendant 3-28 jours, il faut **plusieurs nuits** pour atteindre un état stationnaire — preuve d'un processus homéostatique **multi-jours** répondant à une insuffisance chronique auto-sélectionnée. → https://doi.org/10.3389/fphys.2021.792942

---

## B.4 — TESTOSTÉRONE

### B.4.1 — Leproult R, Van Cauter E, *JAMA* 2011;305(21):2173-2174 ⭐ CHIFFRES EXACTS
**Design** : n=**10 hommes sains**, âge **24,3 ± 4,3 ans**, **IMC 23,5 ± 2,4**. 1 semaine à domicile avec 8 h au lit (23h-07h), puis **11 jours en laboratoire** : **3 nuits à 10 h au lit (22h-08h ; condition reposée)** puis **8 nuits à 5 h au lit (00h30-05h30 ; restriction)**.

**Sommeil obtenu** : de **8 h 55 min** → **4 h 48 min** (p=0,002).

**Testostérone :**
- **Diurne (08h-22h) : 16,5 nmol/L (restreint) vs 18,4 nmol/L (reposé) ; p=0,049** → **−10,3 %**
- **Après-midi/soirée (14h-22h) : 15,5 nmol/L vs 17,9 nmol/L ; p=0,02** → **−13,4 %**
- **Baisse rapportée : 10-15 %**, « comparable to normal aging's **1-2 % annual decline** » — soit l'équivalent de **10 à 15 ans de vieillissement**.

**Vigueur (POMS)** : décroissance progressive de **28 (SD 5)** après la 1ʳᵉ nuit à **19 (SD 7)** après la 7ᵉ nuit (**p=0,002**).
→ https://jamanetwork.com/journals/jama/fullarticle/1029127 | Texte intégral : https://pmc.ncbi.nlm.nih.gov/articles/PMC4445839/
**Niveau : essai contrôlé en laboratoire, n=10. Petit échantillon mais protocole très rigoureux ; étude la plus citée du domaine.**

### B.4.2 — Réplications et compléments
- **Reynolds AC et al., *PLoS One* 2012;7(7):e41218** — « Impact of Five Nights of Sleep Restriction on Glucose Metabolism, Leptin and Testosterone in Young Adult Men ». n=14 hommes, 5 nuits à 4 h TIB. → https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3402517/
- **Lamon S et al., *Physiol Rep* 2021;9(1):e14660** — n=13 (7 H, 6 F), **1 seule nuit de privation totale**, crossover randomisé : **testostérone plasmatique −24 % (p=0,029)**, **cortisol plasmatique +21 % (p=0,030)**, **synthèse protéique musculaire −18 % (0,072 ± 0,015 vs 0,059 ± 0,014 %·h⁻¹ ; p=0,040)**. Aucun changement des marqueurs de dégradation. → https://doi.org/10.14814/phy2.14660 | https://pmc.ncbi.nlm.nih.gov/articles/PMC7785053/
- ⚠️ **Aucune méta-analyse dédiée « restriction de sommeil × testostérone chez l'homme sain » n'a été identifiée pour 2020-2026.** Le corpus expérimental reste constitué de petites études (n=10-14). Le domaine est couvert par des revues narratives : *EBioMedicine* 2026 (https://doi.org/10.1016/j.ebiom.2026.106157), *Comprehensive Physiology* 2026 (https://doi.org/10.1002/cph4.70204), *J Clin Med* 2025;14(21):7606 (https://doi.org/10.3390/jcm14217606).
**Niveau de preuve global sur la testostérone : MODÉRÉ. Effet cohérent en direction et en ampleur (−10 à −25 %) à travers plusieurs protocoles, mais échantillons très petits, exclusivement des hommes jeunes, et pas de méta-analyse.**

---

## B.5 — MUSCLE : SYNTHÈSE PROTÉIQUE, HYPERTROPHIE, MÉTABOLISME

### B.5.1 — Saner NJ et al. 2020, *J Physiol* 598(8):1523-1536 ⭐ L'ÉTUDE CLÉ POUR UN PRATIQUANT DE MUSCULATION
**24 hommes jeunes sains**, 2 nuits baseline puis 5 nuits d'intervention, 3 groupes appariés (âge, V̇O₂pic, IMC, durée habituelle) :
- **NS** : sommeil normal, **8 h TIB/nuit**
- **SR** : restriction, **4 h TIB/nuit**
- **SR+EX** : 4 h TIB/nuit **+ 3 séances de HIIE**

Traceur : oxyde de deutérium ; biopsies musculaires pré/post.

**Synthèse protéique myofibrillaire (MyoPS, taux fractionnel de synthèse, %/jour) :**
- **SR : 1,24 ± 0,21**
- **NS : 1,53 ± 0,09** → **SR = −19 % vs NS (p<0,05)**
- **SR+EX : 1,61 ± 0,14** → **restauration complète, voire supérieure au contrôle**

Aucun changement des marqueurs de signalisation de synthèse (p-Akt^Ser473, p-mTOR^Ser2448) ni de dégradation (Foxo1/3 mRNA, protéine LC3).
**Conclusion : « MyoPS is acutely reduced by sleep restriction, although MyoPS was maintained at control levels by performing HIIE during this period. »**
→ https://doi.org/10.1113/JP278828 | https://pmc.ncbi.nlm.nih.gov/articles/PMC7217042/
**Niveau : essai contrôlé parallèle avec biopsies musculaires et traceur isotopique, n=24. Fort mécanistiquement, petit n par groupe (n=8).**

### B.5.2 — Saner NJ et al. 2021, *Molecular Metabolism* 43:101110 — la même intervention, autres marqueurs
n=24 hommes, mêmes 3 groupes.
- **SR** : tolérance au glucose **réduite** (Δ AUC glucose **+149 ± 115 unités, p=0,002**)
- **SR** : fonction respiratoire mitochondriale **−15,9 ± 12,4 pmol O₂·s⁻¹·mg⁻¹ (p=0,001)**
- **SR** : synthèse protéique sarcoplasmique (SarcPS) **1,11 ± 0,25 %/jour** vs **SR+EX 1,77 ± 0,22 %/jour (p=0,971 vs contrôle)**
- **SR** : amplitude du rythme diurne de température cutanée périphérique réduite
- **SR+EX** : aucun de ces effets (respiration mitochondriale p=0,997 ; SarcPS p=0,971)
→ https://doi.org/10.1016/j.molmet.2020.101110 | https://pmc.ncbi.nlm.nih.gov/articles/PMC7704425/

### B.5.3 — Compléments transcriptomiques et inflammatoires (même cohorte)
- **Saner et al. 2022, *Front Endocrinol* 13:863224** (n=20) : enrichissement des voies inflammatoires et immunitaires dans le muscle du groupe **SR** ; direction **inversée** dans le groupe **SR+EX**. Aucun changement significatif au niveau des gènes individuels. → https://doi.org/10.3389/fendo.2022.863224 | https://pmc.ncbi.nlm.nih.gov/articles/PMC9355502/
- **MSSE 2026;58(3)** (n=24, mêmes groupes) : les cytokines plasmatiques (IL-6, TNF-α, IFN-γ) **ne changent pas** ; seule la protéine musculaire **NFAT1** augmente dans SR (Δ 0,39 ± 0,45 UA ; IC95 % 0,10-0,67 ; p=0,010). **Effets inflammatoires globalement minimes sur 5 nuits.** → https://doi.org/10.1249/MSS.0000000000003879

### B.5.4 — Revue systématique 2025 : l'exercice comme contre-mesure
***J Sport Health Sci* 2025;14:101044** — 4 026 références screenées, **12 études, n=177**. Interventions de sommeil : de la privation totale d'une nuit à 5 nuits à 4 h. **« Most studies indicated a negative effect of insufficient sleep on glucose and insulin concentration as well as mitochondrial adaptations, whereas exercise had a positive impact, mitigating the negative effects. »**
→ https://doi.org/10.1016/j.jshs.2025.101044 | https://pmc.ncbi.nlm.nih.gov/articles/PMC12271914/
**+ *Exerc Sport Sci Rev* 2024;52(3):77-86** → https://doi.org/10.1249/JES.0000000000000339

**→ IMPLICATION DIRECTE POUR LE PROFIL CIBLE : le volume d'entraînement élevé (natation 4× + muscu 5×/sem) est PROTECTEUR contre les effets métaboliques et musculaires de la restriction de sommeil. C'est le résultat le plus encourageant du dossier. Attention cependant : la protection démontrée porte sur la MyoPS, la SarcPS, la tolérance au glucose et la fonction mitochondriale — PAS sur la testostérone, PAS sur la vigilance, PAS sur le risque de blessure.**

---

## B.6 — PERFORMANCE PHYSIQUE : MÉTA-ANALYSES

### B.6.1 — Craven J et al. 2022, *Sports Medicine* 52(11):2669-2690 ⭐ LA MÉTA-ANALYSE DE RÉFÉRENCE
« Effects of Acute Sleep Loss on Physical Performance: A Systematic and Meta-Analytical Review ». Bases : Web of Science, Scopus, PsycINFO. Contrôle = sommeil normal (>6 h/24 h) ; intervention = **≤6 h de sommeil sur 24 h**.
**227 mesures de résultat issues de 69 publications** (puissance anaérobie n=58 ; endurance vitesse/puissance n=32 ; HIIE n=27 ; **force n=66** ; endurance n=22 ; force-endurance n=9 ; habileté n=13). **n=959 participants, 89 % hommes.** Méta-analyses multi-niveaux + méta-régressions.

**Résultat principal : variation moyenne de performance = −7,56 % [IC95 % −11,9 ; −3,13], p=0,001, I² = 98,1 %.** Effets significatifs **dans TOUTES les catégories d'exercice**.

**Modérateurs clés (très pertinents ici) :**
- **Le PATTERN de perte de sommeil compte** : « consistent negative effects **only observed with deprivation and late-restriction protocols** » (late restriction = réveil plus précoce que la normale). Les protocoles de **restriction précoce (endormissement retardé)** ont des effets moins constants.
- **Relation dose-effet temporelle** : « **~0,4 % decrease [in performance] for every hour awake prior to exercise** » pour les protocoles de privation et de restriction tardive.
- **Effets constants pour les tâches réalisées l'APRÈS-MIDI** ; plus variables le matin.
→ https://doi.org/10.1007/s40279-022-01706-y | https://pmc.ncbi.nlm.nih.gov/articles/PMC9584849/
**Niveau : méta-analyse, 227 outcomes, 69 études. Le plus haut niveau de preuve disponible. Hétérogénéité très élevée (I²=98 %) — à interpréter avec prudence.**

**→ TRADUCTION POUR LE PROFIL BIPHASIQUE : si le schéma « 6 h » est obtenu par un réveil très précoce (late restriction), c'est le pattern LE PLUS délétère pour la performance. Si l'entraînement a lieu l'après-midi (typique en natation/muscu), c'est le créneau où les effets négatifs sont les plus constants. Le déficit de ~0,4 %/h d'éveil implique qu'un entraînement à 18h après un lever à 5h (13 h d'éveil) coûte plus qu'un entraînement à 10h.**

### B.6.2 — *Frontiers in Physiology* 2025;16:1544286 — méta-analyse 45 études (PROSPERO CRD42023492792)
ECR et crossovers randomisés, jusqu'à septembre 2024. 16 études endurance aérobie, 8 endurance anaérobie, 23 puissance explosive, 10 force maximale, 4 vitesse, 4 contrôle technique, 12 RPE.

**Effets chez les athlètes (SMD) :**
| Qualité | SMD | IC 95 % | p |
|---|---|---|---|
| Endurance aérobie | **−0,66** | −1,28 ; −0,04 | 0,04 |
| Puissance explosive | **−0,63** | −0,94 ; −0,33 | <0,001 |
| Vitesse | **−0,52** | −0,83 ; −0,22 | 0,0008 |
| Contrôle technique | **−0,87** | −1,70 ; −0,04 | 0,04 |
| RPE (perception d'effort) | **+0,39** | +0,11 ; +0,66 | 0,006 |

**Analyse par type de privation — confirme Craven :**
- **Privation en début de nuit (PSDE, endormissement retardé)** : puissance explosive **SMD −1,04** [−1,58 ; −0,50], p=0,0002 ; force max **−0,57** [−0,94 ; −0,19], p=0,003 ; vitesse **−0,78** [−1,35 ; −0,20], p=0,008 ; RPE **+0,60** [+0,17 ; +1,02], p=0,006.
→ https://doi.org/10.3389/fphys.2025.1544286 | https://pmc.ncbi.nlm.nih.gov/articles/PMC11996801/

### B.6.3 — Étude ciblée : perte de 50 % du sommeil sur le sprint répété (2025)
n=16 joueurs universitaires, 3 conditions contrebalancées : contrôle, **« Late »** (50 % de perte par coucher tardif), **« Interrupt »** (50 % de perte par réveil au milieu du sommeil). 10 sprints de 8 s tout-out, récup 52 s. Le lendemain matin :
- Puissance de pointe : **Late −17 W (p=0,014)** ; **Interrupt −25 W (p<0,05)**
- Puissance minimale : Late −14 W (p=0,022) ; Interrupt significatif
- **« Interrupting sleep might be MORE deleterious than an equivalent amount of sleep lost through late sleep onset. »**
- Temps de réaction : jamais différent entre conditions.
→ https://doi.org/10.3389/fspor.2025.1519987 | https://pmc.ncbi.nlm.nih.gov/articles/PMC12460392/
**→ Point d'attention direct : l'interruption du sommeil (inhérente au biphasique) est potentiellement plus coûteuse que le simple raccourcissement.**

---

## B.7 — RISQUE DE BLESSURE

### B.7.1 — Milewski MD, Skaggs DL et al. 2014, *J Pediatr Orthop* 34(2):129-133 ⭐ CHIFFRES EXACTS
160 athlètes scolaires (grades 7-12) sollicités, **112 répondants (70 %)** : 54 garçons, 58 filles, **âge moyen 15,0 ans (SD 1,5 ; 12-18 ans)**. Sondage en ligne + revue rétrospective des registres de blessures du département sportif.

**Analyse multivariée : les heures de sommeil par nuit et le niveau scolaire sont les meilleurs prédicteurs indépendants de blessure.**
- **Athlètes dormant en moyenne <8 h/nuit : 1,7× plus de risque de blessure [IC95 % 1,0-3,0 ; p=0,04]** vs ≥8 h.
- Chaque niveau scolaire supplémentaire : 1,4× [IC95 % 1,2-1,6 ; p<0,001].

**Niveau de preuve : III (enquête transversale + revue rétrospective). Population adolescente — extrapolation à un adulte de 35 ans NON directement justifiée. IC inférieur = 1,0 → à la limite de la significativité.**
→ https://doi.org/10.1097/BPO.0000000000000151 | https://pubmed.ncbi.nlm.nih.gov/25028798/

### B.7.2 — Gao B et al. 2019, *J Pediatr Orthop* 39(3):e324-e333 — méta-analyse
907 articles screenés, **7 études incluses**. Modèle à effets aléatoires : **les adolescents dormant chroniquement mal ont OR = 1,58 [IC95 % 1,05-2,37], p=0,03** pour les blessures sportives/musculo-squelettiques. Preuves insuffisantes pour le manque de sommeil aigu.
**Niveau de preuve : IV (revue systématique d'études de niveau II + une de niveau IV).**
→ https://doi.org/10.1097/BPO.0000000000001306 | https://pubmed.ncbi.nlm.nih.gov/30888337/

---

## B.8 — LES SIESTES : CE QU'ELLES COMPENSENT ET CE QU'ELLES NE COMPENSENT PAS

### B.8.1 — Umbrella review 2026, *Public Health Reviews* 47:1609013 — dose-réponse
16 méta-analyses, **244 outcomes de santé**. Qualité évaluée AMSTAR-2 + GRADE.
- **Siestes courtes (20-30 min) : amélioration de la performance athlétique SMD = 0,99 [IC95 % 0,67-1,31]**, particulièrement chez les sujets privés de sommeil.
- **Sieste de 60 min : +30 % de risque de coronaropathie ; +20 % de risque de diabète et d'obésité.**
- **Recommandation : limiter la sieste à ≤60 min** ; éviter >60 min.
→ https://doi.org/10.3389/phrs.2026.1609013 | https://pmc.ncbi.nlm.nih.gov/articles/PMC12909254/
**Niveau : umbrella review de 16 méta-analyses. Fort, mais associations observationnelles pour les outcomes de maladie (causalité inverse probable : la sieste longue est un marqueur, pas forcément une cause).**

### B.8.2 — Méta-analyse dédiée athlètes 2026, *Biology of Sport* 43 — LA PLUS RIGOUREUSE ⚠️ RÉSULTATS TEMPÉRÉS
9 bases de données ; **35 études, 489 participants** (athlètes ou physiquement actifs) ; risque de biais RoB 2.0 ; **certitude de la preuve évaluée par GRADE**.

**Après sommeil NORMAL (NS), la sieste améliore significativement :**
- Score d'humeur total : **SMD = 0,61**
- Fatigue : **SMD = 0,91**
- **RPE pendant l'exercice : SMD = 1,62**
- RPE immédiatement après : **SMD = 1,11**
- Récupération perçue : **SMD = 1,66**

**Effets NON significatifs après NS :** somnolence (SMD=1,09), courbatures (SMD=1,57), FC à l'exercice (SMD=0,62), température (SMD=0,66).

⚠️ **CRUCIAL — après PRIVATION de sommeil : « there were NO significant effects of napping on sleepiness (SMD=1,03) and fatigue (SMD=0,79). »**

⚠️ **« The CoE was rated as MODERATE for RPE during and after exercise following NS, while it was LOW TO VERY LOW for the remaining outcomes. »**

**Conclusion des auteurs : « Napping has been found to positively impact ONLY fatigue, mood states, perceived exertion, and recovery following NORMAL sleep… The low-to-very low CoE requires cautious interpretation. »**
→ https://doi.org/10.5114/biolsport.2026.153310 | https://pmc.ncbi.nlm.nih.gov/articles/PMC12884900/

**→ POINT ESSENTIEL : la sieste améliore surtout des mesures SUBJECTIVES et perceptuelles (RPE, humeur, récupération ressentie). Les mesures objectives (FC, courbatures, température) ne bougent pas significativement. Et en condition de privation — c'est-à-dire précisément le cas d'usage du biphasique — les bénéfices sur la somnolence et la fatigue disparaissent statistiquement.**

### B.8.3 — La sieste restaure certains marqueurs neuroendocriniens/immunitaires (Faraut) — MAIS
**Faraut B et al. 2015, *J Clin Endocrinol Metab* 100(3):E416-426.** n=11 hommes sains, crossover randomisé strictement contrôlé (statut veille-sommeil, environnement lumineux, apport calorique), PSG continue. Nuit restreinte à **2 h**, puis journée **sans sieste** vs **avec 2 siestes de 30 min** (matin + après-midi), suivies d'une nuit de récupération ad libitum.
- L'**augmentation de la norépinéphrine urinaire** en fin d'après-midi après la nuit restreinte **est absente** dans la condition sieste.
- Les changements d'**interleukine-6 salivaire** sont **normalisés** par la sieste.
- Sans sieste, le **jour de récupération** montre des niveaux accrus d'**épinéphrine et de dopamine** en après-midi — absents avec sieste.
- ⚠️ **« A recovery night after napping was associated with a REDUCED amount of slow-wave sleep compared to after the no-nap condition. »** → **la sieste consomme une partie de la pression homéostatique et réduit le rebond de SWS.**
→ https://doi.org/10.1210/jc.2014-2566 | https://pubmed.ncbi.nlm.nih.gov/25668196/

**Faraut B et al. 2015, *PLoS One* 10(2):e0117425** — même protocole : la restriction induit une hypersensibilité différentielle à la douleur (seuil de douleur à la chaleur ↓ dans le bas du dos ; seuil de pression ↑ au supra-épineux) ; **les 2 siestes de 30 min restaurent ces seuils**, indépendamment du statut de vigilance. → https://doi.org/10.1371/journal.pone.0117425 | https://pmc.ncbi.nlm.nih.gov/articles/PMC4344341/

**⚠️ Aucune de ces études n'a mesuré la testostérone, la synthèse protéique musculaire ni la performance de force. Il n'existe à ce jour AUCUNE preuve qu'une sieste restaure la testostérone diurne ou la MyoPS déprimées par la restriction.**

### B.8.4 — Durée de sieste : 20-30 min vs 60 vs 90 min
- **25 vs 60 min chez des footballeurs U19 (n=16, crossover randomisé, 48 h de washout), *Life* 2025;15(3):422** : la sieste de **60 min améliore significativement l'agilité** (Illinois Agility Test, Change-of-Direction avec ballon) vs 25 min et vs pas de sieste ; **aucune différence sur le CMJ** (puissance anaérobie). Le chronotype module les réponses. → https://doi.org/10.3390/life15030422
- **90 min à 13h vs 15h chez de jeunes athlètes entraînés (n=14, crossover randomisé), *Sports* 2025;13(11):395** : la sieste de **90 min à 13h00** est supérieure (distance totale et meilleure distance au 5mSRT, p≤0,001) à 15h00 ou sans sieste. **Sleep inertia documentée** : somnolence plus élevée après Nap-13h et avant Nap-15h. → https://doi.org/10.3390/sports13110395
- **Impact sur la nuit suivante (n=14 étudiants-athlètes, crossover randomisé, actigraphie à domicile), *J Sleep Res* 2026;35:e70120** : ni une sieste de **25 min (14h35-15h00)** ni de **90 min (13h30-15h00)** ne dégrade la nuit suivante (bedtime, waketime, WASO, TST, stades ; tous p>0,05). TST nocturne : **7 h 13 min** sans sieste, **7 h 05 min** après N25, **7 h 01 min** après N90. **Condition : la sieste doit se terminer à 15h00.** → https://doi.org/10.1111/jsr.70120 | https://pmc.ncbi.nlm.nih.gov/articles/PMC12856117/

**→ RÈGLE OPÉRATIONNELLE SIESTE : 20-30 min si l'objectif est l'alerte immédiate sans inertie ; 60-90 min terminée avant 15h00 si l'objectif est la performance neuromusculaire/agilité de l'après-midi et qu'on accepte 15-30 min d'inertie post-réveil. Ne pas dépasser 60 min de manière chronique (signal de risque cardiométabolique dans les données observationnelles).**

### B.8.5 — Sleep banking (préparer plutôt que rattraper)
**Revue narrative 2026, *Clocks & Sleep* 8(1):8** — 12 études, dont **7 essais expérimentaux primaires, ~140 participants** (18-39 ans). L'extension préventive du sommeil **améliore l'alerte objective et la vigilance** durant la restriction ultérieure : moins de lapses attentionnels, temps de réaction plus rapides, meilleure humeur — **mais la somnolence subjective reste élevée**. Bénéfices préliminaires en contexte athlétique (endurance, vitesse de réaction).
→ https://doi.org/10.3390/clockssleep8010008 | https://pmc.ncbi.nlm.nih.gov/articles/PMC13024917/

---

## B.9 — DIFFÉRENCES INTERINDIVIDUELLES : LES VRAIS COURTS DORMEURS

### B.9.1 — Les gènes identifiés
| Gène | Variante | Référence |
|---|---|---|
| **DEC2 (BHLHE41)** | **P384R** | He et al. *Science* 2009 ; modèle Drosophila 2025 |
| **ADRB1** | **A187V** | Shi et al. *Neuron* 2019 ; PNAS 2023 |
| **NPSR1** | **Y206H** | Xing et al. *Sci Transl Med* 2019 |
| **GRM1 (mGluR1)** | — | Shi et al. 2021 |
| **SIK3** | **N783Y** | *PNAS* 2025;122(19):e2500356122 |

- **SIK3-N783Y, *PNAS* 2025** : mutation associée au trait de sommeil court naturel (NSS), activité kinase diminuée in vitro ; chez la souris porteuse, **réduction du temps de sommeil et AUGMENTATION de la puissance delta EEG** (sommeil plus intense). → https://doi.org/10.1073/pnas.2500356122 | https://pmc.ncbi.nlm.nih.gov/articles/PMC12088394/
- **ADRB1-A187V, *PNAS* 2023;120(15):e2221686120** : restaure le REM et atténue l'agrégation tau dans le locus coeruleus chez la souris PS19 (modèle de tauopathie). → https://doi.org/10.1073/pnas.2221686120
- **dec2-P384R chez la drosophile, *iScience* 2025;28:113388** : les mouches courtes dormeuses **vivent significativement plus longtemps avec une meilleure santé**, via une meilleure aptitude mitochondriale et l'upregulation de voies de réponse au stress. → https://doi.org/10.1016/j.isci.2025.113388 | https://pmc.ncbi.nlm.nih.gov/articles/PMC12450728/
- Revue systématique : *Cureus* 2021;13(10):e19045 — 12 articles analysés ; « **due to the rare prevalence, the number of studies conducted on natural short sleepers is limited** ». → https://doi.org/10.7759/cureus.19045
- Préprint 2024 (DEC2, ADRB1, NPSR1, GRM1) : ces familles dorment **4-6 h/nuit** « without observed cognitive or health detriments » ; les auteurs soulignent explicitement le **« current lack of studies investigating potential CHRONIC risks »** (dysrégulation circadienne pour DEC2, risque cardiovasculaire/insuffisance cardiaque pour ADRB1, asthme pour NPSR1). → https://doi.org/10.20944/preprints202410.0974.v1

### B.9.2 — Prévalence et pourquoi l'auto-évaluation ne vaut rien
- **Prévalence** : les FNSS documentés génétiquement sont **extrêmement rares** — de l'ordre de **<1 %** de la population, quelques dizaines de familles identifiées dans le monde. La proportion de personnes qui *se croient* courts dormeurs est d'un ordre de grandeur supérieur.
- **La démonstration expérimentale du biais d'auto-évaluation vient de Van Dongen 2003 (§B.3.1)** : à 4 h ET à 6 h de TIB pendant 14 jours, la **somnolence subjective plafonne après quelques jours et ne distingue pas 4 h de 6 h**, alors que la performance objective continue de se dégrader de façon dose-dépendante et cumulative. **« Subjective sleepiness ratings… did NOT significantly differentiate the 6 h and 4 h conditions. »**
- ⚠️ **Renforcement chez les athlètes** : chez 12 footballeuses d'élite suivies ~3 mois avec Oura + agendas (*Eur J Sport Sci* 2026), un « **perception-reality gap** » de **55 minutes** a été mesuré — le sommeil objectif était inférieur de 55 min au sommeil subjectivement estimé. → https://doi.org/10.1002/ejsc.70195
- Corollaire : **la seule façon de savoir si l'on est un vrai court dormeur est un test objectif (PVT sérié) ou un séquençage — pas l'introspection.**

---

## B.10 — ATHLÈTES ET VOLUME D'ENTRAÎNEMENT : BESOIN DE SOMMEIL ACCRU

### B.10.1 — Mah CD, Mah KE, Kezirian EJ, Dement WC 2011, *SLEEP* 34(7):943-950 ⭐
n=11 joueurs de basket-ball de l'équipe universitaire de Stanford (âge moyen **19,4 ± 1,4 ans**). Baseline 2-4 semaines à horaire habituel, puis **5-7 semaines d'extension** (objectif minimum **10 h au lit**).

**Résultats :**
- **TST nocturne objectif : +110,9 ± 79,7 min (p<0,001)**
- **Sprint chronométré : 16,2 ± 0,61 s → 15,5 ± 0,54 s (p<0,001)** → **−4,3 %**
- **Lancers francs : +9 % de réussite (p<0,001)**
- **Tirs à 3 points : +9,2 % de réussite (p<0,001)**
- **PVT : temps de réaction moyen diminué (p<0,01)** ; **Epworth diminué (p<0,01)**
- **POMS : vigueur ↑ et fatigue ↓ (p<0,001)**
→ https://doi.org/10.5665/SLEEP.1132 | https://pmc.ncbi.nlm.nih.gov/articles/PMC3119836/
**Niveau : essai avant/après non randomisé, n=11, sans groupe contrôle → effets d'apprentissage/saison non exclus. Mais l'ampleur des effets (9 % de précision de tir) est frappante et cette étude reste la référence de l'extension de sommeil chez l'athlète.**

### B.10.2 — Données spécifiques natation (directement pertinentes pour le profil)
- **Sleep Quality Impacts Training Responses and Performance in Elite Swimmers, *Eur J Sport Sci* 2025;25(11):e70090.** 26 nageurs universitaires d'élite (10 H, 16 F), période d'entraînement lourd précédant les championnats.
  - Durée de sommeil ↔ strain d'entraînement : **R = −0,78 ; p=0,01**
  - Dette de sommeil ↔ FC moyenne à l'exercice : **R = +0,53 ; p=0,005**
  - SWS (h) ↔ FC moyenne à l'exercice : **R = −0,42 ; p=0,032**
  - **En contrôlant le sexe, la durée de sommeil prédit la performance au 200 yd contre-la-montre : R² = 0,881 ; p<0,001. Le % de SWS prédit aussi la performance : R² = 0,883 ; p<0,001 — les nageurs avec plus de SWS nagent plus vite.**
  → https://doi.org/10.1002/ejsc.70090 | https://pmc.ncbi.nlm.nih.gov/articles/PMC12646829/
- **Energy availability & sleep quality in elite swimmers, *J Int Soc Sports Nutr* 2026;23(1).** Mêmes 26 nageurs (H : 83,8 ± 8,6 kg ; F : 68,0 ± 5,6 kg), 2 semaines d'entraînement lourd, wearable + app diététique.
  - **69 % des nageurs présentent une disponibilité énergétique (EA) sous-optimale.**
  - En contrôlant le sexe : **EA prédit positivement les heures de SWS (R² = 0,448 ; F = 9,35)** et les **heures de REM (R² = 0,425 ; F = 8,509)**.
  - Conclusion : « **Higher EA was significantly associated with greater REM and SWS durations, and with LOWER SLEEP DEBT.** »
  → https://doi.org/10.1080/15502783.2026.2665547 | https://pmc.ncbi.nlm.nih.gov/articles/PMC13142186/

**→ POINT SPÉCIFIQUE POUR UN VÉGÉTARIEN DE 65 kg S'ENTRAÎNANT 9×/SEMAINE : c'est le lien le plus actionnable de tout le dossier. Une disponibilité énergétique insuffisante dégrade directement le SWS et le REM. Un régime végétarien à densité énergétique plus faible, chez un sujet léger avec un volume d'entraînement élevé, est un facteur de risque de LEA — laquelle amplifie la dette de sommeil. Ce mécanisme est indépendant de l'architecture biphasique et se combine à elle.**

### B.10.3 — Prévalence du déficit de sommeil chez les athlètes
- **864 footballeurs (747 H), *PLoS One* 2025;20(10):e0333774** : « Nearly half of the adult players had poor sleep quality. Additionally, one-third of the children, and **almost half of the teenagers and adult players, had a sleep deficit** » (déficit = besoin auto-déclaré − sommeil obtenu). Chronotype vespéral, somnolence diurne excessive et entraînement tardif ↑ le risque de déficit. → https://doi.org/10.1371/journal.pone.0333774
- **Sleep and Circadian Interventions to Improve Athletes' Mental Health, *Sports Medicine* 2026** — méta-analyse multi-niveaux, 21 interventions, 7 bases jusqu'au 23/09/2024. Effet plus marqué sur l'affect **positif** que négatif (β=0,68). ⚠️ « constrained by limited sample sizes, a lack of female representation, a low-quality study design ». → https://doi.org/10.1007/s40279-025-02387-z | https://pmc.ncbi.nlm.nih.gov/articles/PMC13124852/

---
---

# SYNTHÈSE APPLIQUÉE AU PROFIL CIBLE

## 1. Sur les wearables
- Aucun appareil grand public ne mesure valablement les **minutes de sommeil profond** ni le **% REM**. Sur ce profil, l'anneau Oura Gen3 est le mieux placé (κ=0,65 pour 4 stades, spécificité éveil 73-75 %) **mais ces chiffres proviennent d'études co-financées par Oura**. Les études strictement indépendantes le placent à κ=0,59.
- **Le Ring 4 et le WHOOP 5.0 n'ont AUCUNE validation PSG indépendante publiée.** Toute allégation de précision sur ces modèles est un white paper.
- Métriques exploitables sur ce profil : **timing, TST moyenné sur ≥7 nuits, régularité, FC de repos, tendance HRV.**
- ⚠️ **Aggravation spécifique au biphasique** : les erreurs des wearables « increase drastically in… fragmented, restricted, or extended sleep ». Un schéma 6 h fractionné est précisément le pire cas d'usage. La sieste est souvent mal segmentée ou non détectée. Aucune validation PSG d'un schéma biphasique adulte n'existe.

## 2. Sur le sommeil biphasique
- **Le fractionnement n'est pas le problème ; le total sur 24 h l'est.** Mollicone 2008 (n=90, 18 régimes) : l'altération s'accumule quasi-linéairement selon le TIB total sur 24 h, **quelle que soit la répartition**.
- **À 8 h de total sur 24 h, split ≈ continu** (Lo 2020). **À 6,5 h, le split donne un petit avantage cognitif mais dégrade davantage la tolérance au glucose** (Lo 2019) — et **les deux groupes restent nettement en dessous** d'un groupe à 9 h.
- Le polyphasique extrême (Uberman) est **pire** que le monophasique à opportunité égale (*SLEEP* 2026) : moins de N3, plus de N1/N2, WASO plus élevée, vigilance plus dégradée.
- Wehr ne soutient pas le biphasique à 6 h : son biphasique naturel survient à **10,6 h de TST** sous 14 h d'obscurité.

## 3. Sur 6 h/24 h spécifiquement
- **Van Dongen 2003** : 6 h × 14 jours = déficit cognitif cumulatif équivalent à **jusqu'à 2 nuits de privation totale**, sans plateau, sans adaptation homéostatique (delta power stable), **et sans conscience subjective du déficit**.
- **Testostérone** : 5 h × 8 nuits → **−10 à −15 % de testostérone diurne** (−13,4 % l'après-midi/soir), soit l'équivalent de 10-15 ans de vieillissement. 1 nuit de privation totale → **−24 %**.
- **Muscle** : 4 h × 5 nuits → **MyoPS −19 %**, SarcPS −37 %, respiration mitochondriale −15,9 pmol O₂·s⁻¹·mg⁻¹, tolérance au glucose dégradée.
- **Performance** : ≤6 h/24 h → **−7,56 %** de performance physique toutes catégories (Craven 2022, 227 outcomes). **−0,4 % par heure d'éveil** avant l'effort. Effets les plus constants pour les tâches d'**après-midi** et les protocoles de **restriction tardive (réveil précoce)**.
- **Interruption > raccourcissement** : perdre 50 % du sommeil par interruption est plus délétère sur le sprint répété que par coucher tardif.

## 4. Le facteur protecteur majeur
**L'entraînement à haute intensité annule presque intégralement les effets musculaires et métaboliques de la restriction** (Saner 2020/2021 : MyoPS 1,61 en SR+EX vs 1,53 en contrôle vs 1,24 en SR ; respiration mitochondriale p=0,997 ; tolérance au glucose préservée). **Un volume de 9 séances/semaine place ce profil dans la meilleure position possible** face à une restriction chronique — **sur ces axes-là uniquement**. Aucune preuve que l'exercice protège la testostérone, la vigilance, ou le risque de blessure.

## 5. Les risques non compensés
| Axe | Compensé par l'exercice ? | Compensé par la sieste ? |
|---|---|---|
| MyoPS / SarcPS | ✅ (Saner 2020/2021) | ❓ jamais testé |
| Tolérance au glucose | ✅ | ❌ (aggravée en split : Lo 2019) |
| Fonction mitochondriale | ✅ | ❓ |
| **Testostérone** | ❌ **non démontré** | ❌ **jamais testé** |
| **Vigilance objective (PVT)** | ❌ | ⚠️ partiellement, et **non significatif** après privation (Biology of Sport 2026) |
| IL-6 / norépinéphrine | ❓ | ✅ (Faraut 2015) |
| Seuils de douleur | ❓ | ✅ (Faraut 2015) |
| RPE / humeur / récup perçue | — | ✅ après sommeil normal seulement (SMD 0,61-1,66, GRADE **modéré à très faible**) |
| **Risque de blessure** | ❌ | ❌ |

## 6. Ce que la littérature ne dit pas (limites explicites)
- **Aucune étude de sommeil biphasique chronique (>2 semaines) chez l'adulte athlète.** Les données de split sleep viennent d'adolescents (Lo, 5 nuits), de travailleurs postés (Kosmadopoulos, 2 nuits) et de contextes spatiaux/militaires (Mollicone).
- **Aucune méta-analyse restriction de sommeil × testostérone.** Corpus = 3-4 petites études (n=10-14), hommes jeunes.
- **Aucune donnée sur végétarisme × sommeil** identifiée dans la littérature primaire. Le seul lien nutritionnel robuste est la **disponibilité énergétique**, qui prédit le SWS et le REM chez les nageurs d'élite (R² ≈ 0,43-0,45) — un axe à surveiller chez un sujet de 65 kg à haut volume.
- **Milewski 2014 et Gao 2019 portent sur des adolescents.** L'extrapolation du risque de blessure ×1,7 à un adulte de 35 ans n'est pas directement justifiée.
- **Craven 2022 a I² = 98,1 %** — hétérogénéité extrême, à interpréter comme un ordre de grandeur, pas comme une constante.

---

**Sources principales :**
- [Chinoy et al. 2021, SLEEP 44(5):zsaa291](https://academic.oup.com/sleep/article/44/5/zsaa291/6055610)
- [Schyvens et al. 2025, SLEEP Advances 6(2):zpaf021](https://academic.oup.com/sleepadvances/article/6/2/zpaf021/8090472)
- [Robbins et al. 2024, Sensors 24(20):6532 (PMC)](https://pmc.ncbi.nlm.nih.gov/articles/PMC11511193/)
- [Searles et al. 2026, SLEEP Advances 7(1):zpag006](https://academic.oup.com/sleepadvances/article/7/1/zpag006/8422777)
- [de Zambotti et al. 2024, SLEEP 47(4):zsad325](https://academic.oup.com/sleep/article/47/4/zsad325/7501518)
- [Menghini et al. 2021, SLEEP 44(2):zsaa170](https://academic.oup.com/sleep/article/44/2/zsaa170/5901094)
- [Lee et al. 2025, J Clin Sleep Med (méta, n=798)](https://jcsm.aasm.org/doi/10.5664/jcsm.11460)
- [Khan et al. 2025, OTO Open 9(4):e70181 (méta Oura)](https://pmc.ncbi.nlm.nih.gov/articles/PMC12602993/)
- [« Beyond the Hype » préprint 2025](https://doi.org/10.31234/osf.io/27wun_v1)
- [Oura Gen3/OSSA 2.0, Sleep Medicine 2024, n=96](https://pubmed.ncbi.nlm.nih.gov/38382312/)
- [Miller et al. 2020, validation WHOOP](https://pubmed.ncbi.nlm.nih.gov/32713257/)
- [Withings Sleep Analyzer, JMIR Hum Factors 2026, n=117](https://doi.org/10.2196/77033)
- [Combien de nuits ? WHOOP n=10 412, SLEEP 2026](https://doi.org/10.1093/sleep/zsag040)
- [Wehr 1992, J Sleep Res 1(2):103-107](https://pubmed.ncbi.nlm.nih.gov/10607034/)
- [Wehr 1993, Am J Physiol 265:R846](https://pubmed.ncbi.nlm.nih.gov/8238456/)
- [Ekirch 2001, Am Hist Rev 106(2):343](https://doi.org/10.1086/ahr/106.2.343) | [critique Boyce 2023](https://doi.org/10.1017/mdh.2023.14)
- [Mollicone et al. 2008, Acta Astronautica (n=90, 18 régimes)](https://pmc.ncbi.nlm.nih.gov/articles/PMC2633932/)
- [Lo et al. 2019, SLEEP 42(5):zsz037](https://pmc.ncbi.nlm.nih.gov/articles/PMC6519912/)
- [Lo et al. 2020, SLEEP 43(12):zsaa129](https://pmc.ncbi.nlm.nih.gov/articles/PMC8061132/)
- [Polyphasique « Uberman » vs monophasique, SLEEP 2026:zsag031](https://pmc.ncbi.nlm.nih.gov/articles/PMC13163185/)
- [Kosmadopoulos et al. 2022, Nat Sci Sleep 14:243](https://pmc.ncbi.nlm.nih.gov/articles/PMC8860456/)
- [Van Dongen et al. 2003, SLEEP 26(2):117](https://pubmed.ncbi.nlm.nih.gov/12683469/)
- [Leproult & Van Cauter 2011, JAMA 305(21):2173](https://pmc.ncbi.nlm.nih.gov/articles/PMC4445839/)
- [Lamon et al. 2021, Physiol Rep 9(1):e14660](https://pmc.ncbi.nlm.nih.gov/articles/PMC7785053/)
- [Saner et al. 2020, J Physiol 598(8):1523](https://pmc.ncbi.nlm.nih.gov/articles/PMC7217042/)
- [Saner et al. 2021, Mol Metab 43:101110](https://pmc.ncbi.nlm.nih.gov/articles/PMC7704425/)
- [Craven et al. 2022, Sports Med 52(11):2669](https://pmc.ncbi.nlm.nih.gov/articles/PMC9584849/)
- [Méta-analyse Front Physiol 2025;16:1544286](https://pmc.ncbi.nlm.nih.gov/articles/PMC11996801/)
- [Milewski et al. 2014, J Pediatr Orthop 34(2):129](https://pubmed.ncbi.nlm.nih.gov/25028798/)
- [Gao et al. 2019, J Pediatr Orthop (méta blessures)](https://pubmed.ncbi.nlm.nih.gov/30888337/)
- [Umbrella review sieste 2026, Public Health Rev](https://pmc.ncbi.nlm.nih.gov/articles/PMC12909254/)
- [Méta-analyse sieste athlètes 2026, Biology of Sport](https://pmc.ncbi.nlm.nih.gov/articles/PMC12884900/)
- [Faraut et al. 2015, JCEM 100(3):E416](https://pubmed.ncbi.nlm.nih.gov/25668196/)
- [Mah et al. 2011, SLEEP 34(7):943](https://pmc.ncbi.nlm.nih.gov/articles/PMC3119836/)
- [SIK3-N783Y, PNAS 2025;122(19)](https://pmc.ncbi.nlm.nih.gov/articles/PMC12088394/)
- [Sommeil & performance chez nageurs d'élite, Eur J Sport Sci 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC12646829/)
- [Disponibilité énergétique & sommeil, nageurs, JISSN 2026](https://pmc.ncbi.nlm.nih.gov/articles/PMC13142186/)