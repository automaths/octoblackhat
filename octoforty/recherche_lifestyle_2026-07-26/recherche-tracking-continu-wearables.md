# Recherche tracking continu wearables

*Rapport d'agent récupéré du transcript de la session b357e583 (2026-07-26), perdue au crash.*

# TRACKING PHYSIOLOGIQUE EN CONTINU — revue de littérature
**Profil cible** : homme 30-40 ans, ~65 kg (IMC ≈ 20-21), natation 4×/sem + musculation 5×/sem (≈9 séances), végétarien, non diabétique, sommeil biphasique ~6 h/24 h.

**Convention de niveau de preuve** : `[MA]` méta-analyse/revue systématique · `[RCT]` essai randomisé · `[VAL n=X]` étude de validation · `[OBS]` observationnel · `[CAS]` série de cas · `[WP]` white paper constructeur · `[EXP]` consensus/opinion d'expert · `[CRIT]` critique méthodologique · `[ANEC]` anecdotique.

---

## VERDICT EXÉCUTIF

| Objet | Verdict 2025-2026 | Niveau |
|---|---|---|
| **CGM chez le non-diabétique sain** | **Aucune valeur prédictive démontrée.** Zéro étude d'outcome. La prémisse « réponse personnalisée aux aliments » vient d'être largement réfutée (Della Corte 2026) | `[MA]` + `[RCT]` contre |
| **CGM pendant l'effort** | **Invalide** : MARD 8→22 %, LoA ±27 mg/dL, corrélation r=0,15 en effort | `[VAL]` convergent |
| **HRV nocturne vs matinale** | **Équivalentes** (r=0,88-0,90). C'est la moyenne 7 j, pas la valeur du jour, qui porte l'information | `[VAL n=11]` + `[MA]` |
| **HRV-guided training** | Améliore la HRV elle-même (SMD 0,50), **pas la performance** (SMD 0,13-0,26, tous NS) | `[MA]` 8 études, n=199 |
| **HRV comme marqueur de surmenage** | **Explicitement classée non fiable** | `[MA]` |
| **ACWR** | **Mort.** Artefact statistique, dénominateur aléatoire équivalent, relation réelle monotone (pas en U) | `[CRIT]` convergent + inférence causale |
| **sRPE** | **La métrique la plus rentable du dossier** (r=0,74) | `[MA]` |
| **TSS / CTL / ATL / TSB / Whoop Strain / Garmin Load** | Modèle sous-jacent **non identifiable statistiquement** ; aucune validation par les pairs des scores propriétaires | `[CRIT]` bayésien fort |
| **Température cutanée** | Un seul usage documenté : détection d'infection ~3 j en avance, **mais Sp 63 %** | `[OBS n=63 153]` |
| **Capteur « core » CORE/greenTEG** | **Invalidé par 5 études indépendantes**, y compris pendant le sommeil | `[VAL]` ×5 |
| **SpO₂ nocturne pour dépister l'apnée** | **~95 % de faux positifs** à votre probabilité pré-test | `[MA]` 18 études |
| **Notification apnée Apple Watch** | **Le seul dispositif du dossier à ratio bénéfice/bruit positif** (Sp 98,5 %) | `[WP]` FDA n=4 702 |
| **Stades de sommeil wearables** | **Bruit** (biais −46 à +97 min sur le N3, MAPE jusqu'à 340 %) | `[MA]` + `[VAL]` |
| **Biphasique à 6 h** | Le fractionnement n'est pas le problème : **le total sur 24 h l'est** | `[RCT]` labo n=90, n=48 |
| **Orthosomnie** | 3-14 % population générale ; un **faux** chiffre suffit à créer une fatigue (d=0,79) | `[RCT]` sham feedback |

---

# 1. CGM CHEZ LE NON-DIABÉTIQUE

## 1.1 L'étude fondatrice et sa fragilité

**Hall H, Perelman D, Breschi A, Snyder MP et al., « Glucotypes reveal new patterns of glucose dysregulation », *PLoS Biol* 2018;16(7):e2005143** `[OBS n=57]`
- 57 participants (32 F / 25 H, 25-76 ans, médiane 51), CGM 2-4 semaines, ~500 000 mesures. 30 sujets avec repas standardisés.
- Clustering spectral (CID-DTW) sur fenêtres glissantes de 2,5 h → 3 « glucotypes » : variabilité faible / modérée / **sévère**.
- **25 % des normoglycémiques** présentent un glucotype sévère ; ils atteignent la plage prédiabétique **15 % du temps** et diabétique **2 % du temps**.
- ⚠️ **Limites reconnues par les auteurs** : aucun suivi longitudinal, aucune démonstration de valeur prédictive sur la progression vers le diabète, pas de quantification de la réponse incrétine ni de l'insulinorésistance hépatique.
→ https://journals.plos.org/plosbiology/article?id=10.1371/journal.pbio.2005143

**Ce que 8 ans n'ont pas produit : la validation prospective.** Aucune cohorte n'a montré que le glucotype prédit un événement clinique. C'est le point critique.

## 1.2 Le coup dur de 2026 : la personnalisation n'existe (presque) pas

**Della Corte K et al., « Individual glycemic responses scale predictably with the glycemic index: evidence against person-specific food effects », *Am J Clin Nutr* 2026;124(1):101363, PMID 42177949** `[RCT secondaire, n=382]`
- 382 adultes sains, **1 022 tests de référence glucose + 1 116 tests alimentaires**, 9 aliments riches en glucides.
- Modèle : réponse individuelle à un aliment = réponse de référence de l'individu × IG moyen de l'aliment.
- **Erreur de prédiction 0,78 mmol/L < variabilité test-retest observée 1,02 mmol/L.**
- **~90 % des prédictions tombent dans la plage test-retest individuelle.** Biais Bland-Altman **−0,01 mmol/L**.
- Différences d'IG ≥15 unités → réponses distinguables de façon fiable.
- **Conclusion : la variabilité interindividuelle des réponses glycémiques s'explique majoritairement par la variabilité jour-à-jour de la tolérance au glucose, propagée par le ratio d'IG — pas par des effets aliment-personne spécifiques.**
→ https://pubmed.ncbi.nlm.nih.gov/42177949/

> **C'est la réfutation directe du modèle commercial ZOE / Levels / Signos.** L'argument « votre riz vous fait spiker alors que le mien non » est en grande partie du bruit de mesure interprété comme signal.

À lire avec : **Merino J et al., « Validity of continuous glucose monitoring for categorizing glycemic responses to diet », *Am J Clin Nutr* 2022;115(6):1569-1576, PMID 35134821** (je n'ai pas pu extraire les chiffres — captcha PubMed — mais c'est la référence de la controverse sur la reproductibilité intra-individuelle).

**Contexte ZOE/PREDICT** : Berry SE et al., *Nat Med* 2020;26(6):964-973, PMID 32528151 — n=1 002 jumeaux/adultes sains UK, modèle ML de prédiction des réponses postprandiales. Asnicar F et al., *Nat Med* 2021;27(2):321-332 — 1 203 microbiomes. Bermingham KM et al., *EBioMedicine* 2022;85:104303 — réponses glycémiques **+42 %** en post-ménopause.
Contrepoint favorable : Zhang K et al., *Am J Clin Nutr* 2025;122(2):502-512, PMID 40754388 — design n-of-1, quantification de la « sensibilité glycémique personnalisée ».

## 1.3 Les revues systématiques 2024-2026 : promesse, zéro outcome

**Wilczek F, van der Stouwe JG, Petrasch G, Niederseer D, *Sensors* 2025;25(1):187** `[MA — 32 études sur 3 041 screenées]`
**Valeurs normatives chez le non-diabétique** (à connaître avant d'interpréter quoi que ce soit) :
- **Glucose moyen : 83,7–124,5 mg/dL** (4,6–6,9 mmol/L)
- **SD : 12,2–27,3 mg/dL** · **CV : 14,0–26,7 %** · **TIR : 71,1–99,5 %**
- Régime bas IG : CV 23,5 % → 20,0 % ; haut IG : 23,6 % → 26,6 %
- HIIT : baisse des glycémies postprandiales jusqu'à **24 h**
- 3 jours à <5 000 pas → hausse significative des glycémies postprandiales
- ⚠️ **« Only one study dealt with outcome measures »** · « High variability of individual responses to the same food intake makes postprandial glucose predictions and glucotype definition difficult » · **« Stress or distress regarding constantly available data might negatively influence healthy eating and exercise behavior »**
→ https://www.mdpi.com/1424-8220/25/1/187 | https://pmc.ncbi.nlm.nih.gov/articles/PMC11722592/

**Ahmed N et al., *Cureus* 2025;17(10):e94460** `[MA — 7 études, ~1 127 sujets, 3 RCT]` — CGM « prometteur » pour personnaliser les interventions de mode de vie, **mais aucune donnée sur des critères cardiovasculaires durs**. Durées d'intervention : d'une nuit à quelques semaines.
Résultat concret le plus utile : **marcher 20 min avant le pic glycémique postprandial** réduit l'AUC glucose 4 h, l'insuline (**−28,7 %**) et le C-peptide (**−28,7 %**).
→ https://pmc.ncbi.nlm.nih.gov/articles/PMC12612783/

**Richardson KM, Jospe MR, Bohlen LC et al., *Int J Behav Nutr Phys Act* 2024;21:145** `[MA — 25 RCT, n=2 996]`

| Outcome | k | n | MD (IC95 %) | p | I² |
|---|---|---|---|---|---|
| HbA1c (%) | 23 | 2 355 | **−0,28 (−0,42 ; −0,15)** | <0,001 | **88,5 %** |
| Poids (kg) | 8 | 691 | −0,7 (−1,4 ; 0,0) | 0,066 | 0 % |
| IMC | 9 | 761 | −0,4 (−0,9 ; 0,0) | 0,080 | 18,5 % |

- **Populations SANS diabète : 3 études seulement, n=130.** Aucun effet significatif sur poids ni IMC.
- Seulement 4/25 études (16 %) mesurent l'alimentation, 5/25 (20 %) l'activité physique — hétérogénéité empêchant tout pooling.
- ⚠️ **44 % des études déclarent un conflit d'intérêts avec un fabricant de CGM.**
→ https://pmc.ncbi.nlm.nih.gov/articles/PMC11668089/

**Autres** : différences prédiabète vs normoglycémie `[MA — 16 études, n=1 657]` https://pmc.ncbi.nlm.nih.gov/articles/PMC12956605/ · variabilité glycémique et risque cardiométabolique chez le non-diabétique `[MA — 71 études, majoritairement transversales]` https://www.sciencedirect.com/science/article/pii/S0261561424000566

## 1.4 Le problème de l'interprétation — deux études décisives

**Shilo S et al., « Continuous glucose monitoring and intrapersonal variability in fasting glucose », *Nat Med* 2024, PMID 38589602** `[OBS n=8 315]`
- 8 315 adultes non diabétiques 40-70 ans, **59 565 fenêtres matinales**, 7,16 ± 3,17 j/participant.
- **Glycémie à jeun moyenne 96,2 ± 12,87 mg/dL. SD intra-personne jour-à-jour : 7,52 ± 4,31 mg/dL.**
- **40 % des sujets classés « glycémie à jeun normale » sur une mesure unique auraient été reclassés en prédiabète** sur des mesures séquentielles ; **3 % en diabète**.
→ https://pubmed.ncbi.nlm.nih.gov/38589602/

> **Lecture critique** : ce résultat est cité par l'industrie comme preuve que « la mesure ponctuelle vous ment ». La lecture inverse est au moins aussi valide : **le CGM fabrique 40 % de reclassements « prédiabète » chez des gens normaux**, purement par variabilité biologique. C'est une machine à faux positifs métaboliques.

**Spartano NL et al., « Expert Clinical Interpretation of CGM Reports From Individuals Without Diabetes », *J Diabetes Sci Technol* 2026, PMID 39936548** `[OBS]` — **forte discordance entre cliniciens experts** face aux mêmes tracés CGM de sujets non diabétiques. Il n'existe pas de référentiel d'interprétation.

**Sugimoto H, Sapir G, Keshet A, Kuroda S, *Commun Med* 2026, PMID 41832215** `[OBS n=8 025]` — 3 features (**moyenne, variance, autocorrélation**) expliquent **>80 % des différences interindividuelles** de toutes les métriques CGM. Associations indépendantes avec IMT carotidien, stéatose et rigidité hépatiques. → **Toutes les métriques CGM sophistiquées (MAGE, TIR, GMI…) sont largement redondantes.**

## 1.5 CGM et sport : le dossier est franchement mauvais

**Bauhaus H, Erdogan P, Braun H, Thevis M, *IJERPH* 2023;20(15), PMID 37568982** `[VAL]` — athlètes sains, CGM vs analyseur de labo :
- Repos postprandial **r=0,92** · **Repos à jeun r=0,45** · Effort modéré **r=0,60** · Haute intensité r=0,70
- **MARD 8 % (à jeun) à 22 % (effort modéré)** ; Bland-Altman nettement dégradé à l'effort
- **« The application of CGM in healthy athletes is not recommended without concomitant nutritional or medical advice. »**

**Skroce K et al., *J Diabetes Sci Technol* 2025, PMID 39494612** `[VAL]` — hommes athlètes, intensités variables : biais moyen **+0,40 mg/dL** mais **LoA 95 % −26 à +27 mg/dL** ; **corrélation capillaire↔CGM r=0,15** ; **le biais varie avec la lactatémie**. ⚠️ Plusieurs auteurs consultants pour Supersapiens.

**Dole A et al., *Int J Sports Physiol Perform* 2024, PMID 39719136** `[VAL n=12]` — ultra-trail, 4 h : CGM **sous-estime de −0,43 mmol/L à jeun** et **−1,02 mmol/L avec apport glucidique**.

**Matzka M, Ørtenblad N, Lenk M, Sperlich B, *Eur J Appl Physiol* 2024, PMID 39037631** `[VAL]` — **séance de squat lourde**, adultes sans diabète : biais **−7,95 à −17,83 mg/dL**. C'est votre cas d'usage musculation.

→ **Un capteur avec ±27 mg/dL de LoA et r=0,15 en effort ne peut piloter aucune décision nutritionnelle intra-séance.**

## 1.6 Produits, coûts et accès aux données — France 2026

⚠️ **Section à confiance variable** : le budget de recherche web a été consommé par les sous-agents ; les prix ci-dessous proviennent de sources secondaires (pages produit, résultats de recherche) et **doivent être revérifiés avant achat**.

| Produit | Prix | Durée | Ordonnance | Dispo France | Export / API |
|---|---|---|---|---|---|
| **Abbott Lingo** | **54 $** (pack 2 semaines, US) — prix € non confirmé | n.c. | Non (OTC) | US + UK confirmés ; **listing Amazon.fr existant, disponibilité officielle FR non confirmée** | **Aucun export ni API documenté** sur la page produit. Sync Apple Health / Health Connect uniquement |
| **Dexcom Stelo** | **99 $** (achat unique, US) | **15 j** (⚠️ « ~20 % des capteurs ne durent pas 15 j », aveu constructeur) | Non (OTC) | **US uniquement.** Page « stelo.com/global » évoque une disponibilité future ; **lancement UE annoncé pour 2026, non confirmé** | Non documenté. Dexcom a une API développeur historique (developer.dexcom.com) mais son extension à Stelo n'est pas établie |
| **FreeStyle Libre 3** | **~59,90 €/capteur** (14 j) → **~120 €/mois, ~1 440 €/an** sans remboursement | 14 j | **Vendu sans ordonnance en pharmacie en ligne FR** ; remboursement LPPR conditionné (diabète insulino-traité) — donc **0 € de prise en charge pour vous** | Oui | **LibreView** (portail web, export CSV/PDF) + **LibreLinkUp** (partage temps réel). **Pas d'API publique officielle.** Écosystème communautaire : xDrip+, Nightscout, juggluco (reverse-engineering, hors garantie) |

**Ordre de grandeur budgétaire pour vous** : ~1 400 €/an pour un capteur dont la littérature ne montre **aucun outcome démontré chez le sujet sain** et dont la précision s'effondre exactement pendant vos séances.

## 1.7 Position critique — ce que dit le champ

Il n'existe pas, à ma connaissance, de **position statement formel de l'ADA condamnant le CGM wellness** (les Standards of Care traitent le CGM dans le cadre du diabète). Le consensus critique est porté par :
- **Wilczek 2025** `[MA]` : « Scientific proof… is lacking and emphasizes the necessity for outcome studies »
- **Bauhaus 2023** `[VAL]` : usage non recommandé chez l'athlète sain sans encadrement
- **Spartano 2026** `[OBS]` : pas de référentiel d'interprétation, discordance entre experts
- **Della Corte 2026** `[RCT sec.]` : réfutation de la personnalisation
- **Wilczek 2025** signale explicitement le **risque psychologique** (distress alimentaire induit par les données) — c'est l'orthorexie numérique, cousine de l'orthosomnie (§7)

> **Verdict CGM pour ce profil** : `[MA]` **aucune justification probante.** Un homme mince, végétarien, s'entraînant 9×/semaine est déjà dans le quintile le plus favorable de tolérance au glucose. Le seul intérêt défendable serait **un port unique de 14 jours en mode expérience N-of-1**, pour valider (a) qu'aucune anomalie n'existe, (b) l'effet marche post-prandiale / timing des glucides autour des séances. **Puis arrêter.** Le port chronique n'a aucune base.

---

# 2. HRV / VFC

## 2.1 Nocturne vs matinale : la réponse est « ça revient au même »

**Mishica C, Kyröläinen H, Hynynen E, Nummela A, Holmberg HC, Linnamo V, *PLoS One* 2022;17(1), PMID 34986202** `[VAL n=11]`
- 11 jeunes athlètes d'endurance (16 ± 1 an), 3 semaines. Nuit = dispositif ballistocardiographique ; matin = cardiofréquencemètre.
- **Corrélations matin↔nuit : FC r=0,800 (S1) et 0,815 (S3) ; RMSSD r=0,895 (S1) et 0,878 (S3).**
- Aucune différence de stabilité (RMSSD nocturne 6,8 %, p=0,344 ; RMSSD matinal 13,4 %, p=0,151).
- **Conclusion : les deux approches suivent le statut de l'athlète de façon comparable, aucune n'est supérieure.**
→ https://pubmed.ncbi.nlm.nih.gov/34986202/

**Arbitrage pratique** :
- **Nocturne (Oura/Whoop/Garmin)** : 0 friction, données automatiques, mais mesure **agrégée sur une fenêtre de sommeil que vous fragmentez** — biais spécifique à votre profil, non caractérisé.
- **Matinale (1-5 min au réveil, allongé ou debout, respiration spontanée)** : contrôlée, standardisable, mais exige de la discipline. La **RMSSD matinale a une variabilité intra-hebdomadaire supérieure** (13,4 % vs 6,8 %) → il faut plus de jours pour un signal net.
- **Orthostatique matinale** (couché→debout) : utilisée dans 37,5 % des études de la méta-analyse, mais **aucune preuve de supériorité** ; ajoute une source de variance (temps de stabilisation, hydratation).

## 2.2 Combien de jours ? Le résultat le plus actionnable du dossier

**Plews DJ, Laursen PB, Le Meur Y, Hausswirth C, Kilding AE, Buchheit M, « Monitoring training with heart rate-variability: how much compliance is needed for valid assessment? », *Int J Sports Physiol Perform* 2014;9(5), PMID 24334285** `[VAL]`
- Triathlètes entraînés, phases : entraînement normal, surmenage fonctionnel, affûtage.
- **Plateau après 3-4 jours** de données ; relations quadratiques **r²=0,92 et 0,97** entre nombre de points et amplitude du changement détecté.
- Corrélations avec la performance : **−0,02 (1 jour) → −0,28 (7 jours)**.
- **Recommandation : minimum 3 points valides par semaine (sélection aléatoire), pas besoin de 7/7.**

> **Corollaire brutal : une mesure isolée porte une corrélation de −0,02 avec la performance. C'est zéro. Toute décision prise sur la HRV du jour est une décision prise sur du bruit.**

## 2.3 Le cadre d'interprétation (Plews / Flatt / Altini)

**Plews DJ et al., « Training adaptation and heart rate variability in elite endurance athletes: opening the door to effective monitoring », *Sports Med* 2013;43(9), PMID 23852425** `[EXP/revue]`
- **Des augmentations ET des diminutions de HRV** sont associées à une adaptation négative → l'interprétation directionnelle naïve est fausse.
- Nécessité de **techniques de moyennage appropriées** et d'établir sa « **empreinte HRV individuelle** » avant toute interprétation.
- **Saturation parasympathique** : chez les athlètes très entraînés, la HRV **baisse** alors que la FC de repos baisse aussi. Un rMSSD qui chute peut signer une forme excellente. → Toujours lire **rMSSD conjointement à la FC de repos**.
- Cadre : **hausses de HRV ≈ fitness ; baisses ≈ freshness**.

**Protocole opérationnel standard** (convention Plews/Flatt/Altini, `[EXP]` — la formule exacte du SWC n'est pas issue d'une validation dédiée) :
1. **lnRMSSD**, pas rMSSD brut (normalise la distribution)
2. **Moyenne mobile 7 jours** (≥3 mesures valides)
3. **SWC = 0,5 × SD inter-journalière du lnRMSSD** sur une fenêtre de référence (typiquement 30-60 j)
4. « Normal range » = **moyenne ± 0,75-1,0 SD** de la fenêtre de référence
5. **Décision sur la moyenne 7 j vs la baseline**, jamais sur la valeur du jour
6. Suivre aussi le **CV du lnRMSSD** sur 7 j : une hausse du CV = instabilité autonome, signal indépendant de la moyenne

Illustration `[CAS]` : **Flatt AA, Esco MR et al., *Sports (Basel)* 2019, PMID 31035597** — après commotion chez un footballeur US, la moyenne mobile 7 j passe **sous le SWC** pour le reste de la présaison ; le **CV du lnRMSSD passe de ≤3,1 % à 5,8 %** — c'est la **variabilité**, pas la moyenne, qui bouge.

**Matériel** : `[VAL]` **Blalock ACE, Riemann BL, Flatt AA, *Auton Neurosci* 2026;265:103447, PMID 42275859** — **ceinture Polar H10 : concordance ≥0,99 vs ECG, MAPE <1 %, LoA 95 % −1,5 à +1,7 ms.** C'est la référence terrain, à ~90 €.
Capteurs optiques : `[VAL]` **Moghaddam M et al., *Sensors* 2025;26(1):176, PMID 41516615** — précision maximale au repos, **dégradation progressive avec l'intensité** ; brassard (Whoop, Polar Verity Sense) > poignet.
Oura vs ECG nocturne : `[VAL n=92+22]` *Sensors* 2024;24(23):7475 — accord fort pour FC et HRV **à condition** d'un seuil de qualité (≥80 % d'intervalles RR valides par segment de 5 min) et d'une agrégation ≥30 min. **>50 % des sujets ≥45 ans dépassent 10 % de MAPE.** → https://pmc.ncbi.nlm.nih.gov/articles/PMC11644394/

## 2.4 HRV-guided training : la méta-analyse

**Manresa-Rocamora A, Sarabia JM, Javaloyes A, Flatt AA, Moya-Ramón M, *IJERPH* 2021;18(19):10299** `[MA — 8 études, 10 unités d'analyse, n=199 (106 HRV-guided / 93 prédéfini), 7 RCT + 1 non randomisé, 2007-2020]`

| Outcome | SMD+ | IC 95 % | p | I² |
|---|---|---|---|---|
| **V̇O₂max** | 0,13 | −0,12 ; 0,39 | 0,30 | 0 % |
| Capacité aérobie max | 0,20 | −0,07 ; 0,47 | 0,14 | 0 % |
| Capacité aérobie à VT2 | 0,26 | −0,05 ; 0,57 | 0,10 | 0 % |
| **Performance d'endurance** | **0,20** | **−0,09 ; 0,48** | **0,18** | 0 % |
| **RMSSD/SD1 debout** | **0,50** | **0,09 ; 0,91** ✅ | — | 58,1 % |
| HF debout | −0,60 | −1,15 ; −0,05 | <0,01 | — |
| FC debout | 0,04 | −0,34 ; 0,43 | 0,82 | 0 % |

**Protocoles dans les études incluses** : 87,5 % matin au réveil · 50 % couché, 37,5 % debout · 1-5 min · 62,5 % RMSSD · **50 % valeur quotidienne unique, 50 % moyenne mobile 3-7 j** · seuils : moyenne−1 SD, moyenne±0,5 SD, ou moyenne de baseline.

**Conclusion des auteurs** : *« HRV-guided training… may be more effective than predefined training for maintaining and improving vagal-mediated HRV, with less likelihood of negative responses. However, if HRV-guided training is superior… for producing group-level improvements in fitness and performance, current data suggest it is only by a small margin. »*
Qualité : biais de sélection/détection incertain à élevé (occultation d'allocation non rapportée dans 87,5 % des études).
→ https://pmc.ncbi.nlm.nih.gov/articles/PMC8507742/

**RCT postérieurs** :
- **Nuuttila OP et al., *Int J Sports Med* 2017;38(12):909-920, PMID 28950399** `[RCT n=24]` — 8 semaines, block training HRV-guidé vs prédéterminé chez hommes entraînés. Les deux améliorent la vitesse max sur tapis (p<0,001), **changement relatif significativement supérieur** en HRV-guidé. **Nocturne : RMSSD, LF et TP augmentent uniquement dans le groupe HRV-guidé.**
- **Ranieri LE et al., *Med Sci Sports Exerc* 2025, PMID 39935030** `[RCT n=28]` — 6 semaines, 3 bras : FC (n=9), **allure de course** (n=9), **HRV** (n=10). Tous améliorent V̇O₂max, économie, seuils, CLM 7 km. **Le groupe allure a le meilleur gain au contre-la-montre (d=1,07)** ; le groupe HRV a le meilleur gain sur sVT2 (d=1,34). **Conclusion : l'approche par allure est supérieure pour la performance ; la HRV pour les marqueurs physiologiques.**

## 2.5 Le point que les apps ne vous diront pas

**Roete AJ, Elferink-Gemser MT, Otter RTA, Stoter IK, Lamberts RP, *Int J Sports Physiol Perform* 2021;16(8), PMID 34108275** `[MA]` — revue systématique des marqueurs de **surmenage fonctionnel** en endurance :
- **Fiables** : puissance maximale, fréquence cardiaque, RPE, scores DALDA
- **NON fiables : V̇O₂max et VFC**

Confirmé par **Lipka A et al., *Physiol Rep* 2025, PMID 40405528** — **13/19 études** montrent une corrélation HRV/surentraînement, donc **6/19 n'en montrent pas**. Hétérogénéité majeure.

> **Synthèse HRV pour vous** : la HRV est un bon **indicateur d'adaptation cardiaque-vagale à long terme** (moyennes mobiles, mois) et un **mauvais outil de décision quotidienne**. Elle n'est pas un marqueur fiable de surmenage. Le HRV-guided training améliore surtout… la HRV. Si vous la suivez : **lnRMSSD nocturne (gratuit, automatique) ou 1 min matinal avec Polar H10, moyenne mobile 7 j, jamais une valeur isolée, toujours croisée avec la FC de repos** (saturation parasympathique).

---

# 3. CHARGE D'ENTRAÎNEMENT

## 3.1 ACWR : autopsie

**Origine — Gabbett TJ, *Br J Sports Med* 2016;50(5):273-280, PMID 26758673** `[revue narrative — le niveau le plus bas pour une recommandation]`
« Sweet spot » 0,8-1,3 ; « danger zone » ≥1,5 → risque ×2-4 dans les 7 jours ; rapport de vraisemblance positif annoncé **70,0 (IC95 % 45,1-108,8)** — chiffre mathématiquement invraisemblable.
⚠️ **La courbe en U célèbre est une illustration conceptuelle, pas un résultat empirique agrégé.** Elle a été republiée ≥7 fois, y compris dans des documents de consensus du CIO, présentée comme validée.
⚠️ **Aucune rétractation, aucun erratum, aucune expression of concern n'est indexée sur Gabbett 2016.** Les demandes sont restées au stade de lettres.

**La démolition** :
- **Impellizzeri FM, Tenan MS, Kempton T, Novak A, Coutts AJ, *Int J Sports Physiol Perform* 2020;15(6):907-913, PMID 32502973** `[CRIT]` — *« there is no evidence supporting the use of ACWR in training-load-management systems or for training recommendations aimed at reducing injury risk »*. Griefs : **couplage mathématique** (l'aigu est dans le dénominateur chronique), propriétés statistiques du ratio, **14 méthodes de binning différentes recensées dans 20 études**, absence totale de tentative d'estimation causale.
- **Impellizzeri FM, Woodcock S, Coutts AJ, Fanchini M, McCall A, Vigotsky AD, « Time to Dismiss ACWR and Its Underlying Theory », *Sports Med* 2021;51(3):581-592, PMID 33151481** `[réanalyse + simulation]` — **remplacer le dénominateur chronique par un dénominateur aléatoire produit des associations avec la blessure similaires.** Destruction du construit. Répliqué de façon bayésienne : Carbone L et al., *J Clin Med* 2022;11(19):5945, PMID 36233815.
- **Lolli L et al., *Br J Sports Med* 2019;53(15):921-922, PMID 29101104** — corrélation spurieuse par couplage mathématique.

**L'inférence causale (groupe Shrier/Wang, McGill) — la littérature la plus solide** :

| Étude | Design / n | Résultat |
|---|---|---|
| Wang C et al., *Am J Epidemiol* 2022;191(4):665-673, PMID 34849538 | Cohorte prospective **n=1 660** enfants, GAMM | Risque **plat à ~3 % entre −60 % et +30 %** de variation d'activité ; 4,5 % pour un triplement. **Aucune courbe en U, aucun sweet spot** |
| Wang C et al., *J Sci Med Sport* 2025;28(2):132-139, PMID 39490317 | **Émulation d'essai cible, n=2 633, 115 821 player-trials** | RR **1,62** (×2), **1,91** (×3), **2,35** (×5). *« Injury risk increases consistently (no sweet spots) »* → **relation monotone croissante** |
| Wang C, Kaufman JS, Shrier I, *J Clin Epidemiol* 2024;176:111581, PMID 39447997 | Commentaire méthodo | **Biais de temps immortel** : la charge mesurée en fin de suivi fait mécaniquement apparaître les blessés comme moins chargés → explique artificiellement le « paradoxe » |
| Wang C et al., *Paediatr Perinat Epidemiol* 2026;40(2):210-217, PMID 40518591 | **Weighted cumulative exposure, n=1 667**, fenêtre 20 sem | Activité **d'il y a 10-20 semaines = protectrice** ; activité des **2-9 dernières semaines = risque accru**. **HR 1,63** pour « très actif récemment après inactivité ». → **La bonne fenêtre chronique est ~5 mois, pas 28 jours** |

**Yu Y, Hu G, arXiv:2603.26935 (2026)** `[préprint méthodologique — à pondérer]` — n=78 594 observations joueur-match NBA, modèle marginal structurel (IPTW + WCE). Conditionner sur la participation induit un **biais de collider sévère** piloté par une aptitude latente. L'association « charge élevée = moins de blessures » **s'inverse après correction**. → **Le « paradoxe » de Gabbett n'est pas un paradoxe, c'est un healthy-worker survivor effect.**

**Méta-analyse 2025** : Qin W, Li R, Chen L, *BMC Sports Sci Med Rehabil* 2025, PMID 41029871 — 22 cohortes. Fenêtre 0,8-1,3 = incidence la plus basse, **56 % (IC95 % 0,14–0,94)** — un intervalle de cette largeur est une non-information.

**Consensus 2025-2026** : West S, Shrier I, Impellizzeri FM et al., *Int J Sports Physiol Perform* 2025;20(3):481-484, PMID 39255956 — les seuils arbitraires (règle des 10 %, 0,8-1,3) sont dépourvus de base scientifique. Kalkhoven JT et al., *Sports Med* 2021;51(6):1137-1150, PMID 33400216 — **la charge interne n'est pas un substitut de la charge mécanique tissulaire**, seul médiateur réel des blessures de surcharge.

> **Ce qui survit** : rien du ratio. **Remplacez par : « variation en % de la charge absolue vs la moyenne des 4 dernières semaines ».** Même information, sans couplage, interprétable. Et **ne vous fixez pas de seuil** : les données causales montrent que ±30 % est sans conséquence documentée ; ce sont les **multiplications (×2, ×3)**, surtout après une période creuse, qui comptent.

## 3.2 sRPE — la seule métrique clairement valide

**Foster C, *Med Sci Sports Exerc* 1998;30(7):1164-1168, PMID 9662690** `[cohorte n=25]` — charge = **RPE (CR-10) × durée (min)** ; **monotonie = moyenne / SD des charges quotidiennes (7 j)** ; **strain = charge hebdo × monotonie**.
⚠️ **n=25, observationnel, seuils identifiés post-hoc, jamais répliqué avec un design robuste.** Monotonie et strain = **heuristiques, pas preuves**.

**Foster C et al., *J Strength Cond Res* 2001;15(1):109-115, PMID 11708692** — validation vs méthode FC, indépendance du mode et de l'intensité.

**Liu H et al., *BMC Sports Sci Med Rehabil* 2023;15:96, PMID 37573328** `[MA — 1 798 screenées → 16 incluses]`
- **sRPE ↔ charge FC : r = 0,74 global**
- **CR-10 : r = 0,69** · **CR-100 : r = 0,80** → **la CR-100 est supérieure**
- Utilisable en méthode autonome.

Validation par contexte : Haddad M et al., *Front Neurosci* 2017;11:612, PMID 29163016 (**36 études de validation**).

**Musculation** : Day ML, McGuigan MR, Brice G, Foster C, *J Strength Cond Res* 2004;18(2):353-358, PMID 15142026 — n=19, 3 intensités discriminées (p≤0,05), **ICC de fiabilité 0,88**.
**Natation** : Wallace LK, Slattery KM, Coutts AJ, *J Strength Cond Res* 2009;23(1):33-38, PMID 19002069 — n=12 nageurs, 20 séances : sRPE↔FC **r=0,55-0,94** ; sRPE↔distance **r=0,37-0,81**. **Forte variabilité inter-individuelle → étalonnage personnel obligatoire.**

**Protocole de collecte** :
- **10-30 min après la fin** — Uchida MC et al., *J Sports Sci Med* 2014;13(1):59-65, PMID 24570606 : *« no significant effect of measurement time »* entre 10 et 30 min.
- **Seul, sans partenaire** — Minett GM, Impellizzeri FM, Borg DN et al., *Int J Sports Physiol Perform* 2022;17(1):106-110, PMID 34560668 : **la présence de pairs augmente le sRPE**.
- **Durée chronométrée réelle, jamais estimée** — Edwards AM et al., *J Strength Cond Res* 2024, PMID 39808816 : les séances agréables sont perçues plus courtes (P<0,01).
- Question exacte : « à quel point cette séance était-elle difficile/intense ? »

⚠️ **Point capital** : Scheltinga BL et al., *Sports Med Open* 2026, PMID 41758294 — sRPE↔TRIMP **r=0,49** ; sRPE↔charge biomécanique cumulée **r=0,25**. **Les métriques de charge ne mesurent pas la même chose et ne sont pas interchangeables.** → **Tenir deux compteurs séparés : UA-natation et UA-musculation. Ne jamais les additionner.**

## 3.3 TRIMP — à ne pas utiliser ici

| Variante | Validité | Limite |
|---|---|---|
| Banister | r=0,58-0,83 vs sRPE | Pondération générique |
| Edwards (zones sommées) | r=0,52-0,92 | Zones arbitraires |
| Lucia (3 zones VT1/VT2) | Correcte | Exige un test d'effort |
| **iTRIMP (Manzi)** | **La plus valide** : dose-réponse SNA **r²=0,90-0,99** (Manzi V et al., *Am J Physiol Heart Circ Physiol* 2009;296:H1733-40, PMID 19329770) ; iTRIMP↔V̇O₂max r=0,77 | **Exige un test lactate individuel** |

Fiabilité générale : erreur typique **12,2 %**, r test-retest 0,75 (Ulmer J et al., *Biol Sport* 2019, PMID 31223197).

**Pourquoi c'est inadapté à vous** :
- **Musculation** : la FC y est déterminée par la pression intra-thoracique, le Valsalva et la densité des séries — **pas** par la contrainte mécanique. Un 3×3 à 90 % 1RM génère une FC moyenne inférieure à un circuit léger. **Aucune étude n'établit la validité du TRIMP comme dose en musculation.** Confirmation empirique : Falk Neto JH et al., *Front Physiol* 2020;11:919, PMID 32903483 — en fitness fonctionnel, **le sRPE bat Edwards et Banister** ; seul le sRPE corrèle avec le lactate à 30 min post (**r=0,596, p=0,015**).
- **Natation** : bradycardie d'immersion + position horizontale abaissent la FC pour un même V̇O₂ ; nature intervallée → **sous-estimation de ~9 %**, correction nécessaire (García-Ramos A et al., *Eur J Sport Sci* 2015, PMID 24942164 : TRIMPc↔sRPE r=0,724).

## 3.4 TSS / CTL / ATL / TSB — le modèle est cassé

**Marchal A, Benazieb O, Weldegebriel Y, Méline T, Imbach F, « Statistical flaws of the fitness-fatigue sports performance prediction model », *Sci Rep* 2025;15, PMID 39881202** `[analyse bayésienne — fort]`
- Le modèle de Banister est **mal conditionné** (ill-conditioned)
- **Mauvaise identifiabilité des paramètres fitness et fatigue** (non estimables de façon unique)
- **L'ajout des paramètres de fatigue n'améliore pas la capacité prédictive (p > 0,40)**

> **Conséquence directe : le CTL, l'ATL et le TSB de TrainingPeaks / Intervals.icu n'ont pas de fondement statistique. La « forme » (TSB) est un nombre calculé par un modèle dont on a démontré qu'il ne peut pas être identifié à partir des données.** Les constantes 7 j / 42 j sont des valeurs d'usine.

Contre-point modéré : Wang W et al., *PLoS One* 2025, PMID 41335608 — n=13, 12 semaines de cyclisme, **R² 0,32 à 0,95** selon l'individu après optimisation post-hoc. Ce n'est pas un outil de pilotage.
Développement : Kontro H et al., *PLoS One* 2026, PMID 41650016 — le modèle 3D impulse-response reconnaît qu'**agréger différents types d'entraînement en une seule métrique est faux**. → **Invalide l'idée même d'un TSS unique mêlant natation et musculation.**

**Je n'ai identifié aucune étude évaluée par les pairs validant le TSS comme mesure de dose, ni le TSB comme prédicteur de performance.** En natation, le « swim TSS » dérive du Threshold Pace (≈ CSS) ; **en musculation, il n'existe aucune définition valide**.

**Scores propriétaires** — absence totale de validation par les pairs identifiée pour : **Whoop Strain** (0-21), **Garmin Training Load / Acute Load / Training Status / Load Focus** (basé sur l'EPOC Firstbeat — l'algo V̇O₂max Firstbeat est validé, son extrapolation en score de charge ne l'est pas), **Polar Cardio Load / Muscle Load**. Intervals.icu = implémentation ouverte de Banister → hérite intégralement de la non-identifiabilité.

`[VAL n=20]` **Spetz L et al., *Sports Med Open* 2025, PMID 41369808** — athlètes d'endurance élite, 1 an : corrélations readiness subjective↔contreparties objectives **r=0,39-0,81** avec forte variabilité individuelle. **Les analyses personnalisées battent les moyennes de groupe** → un score readiness calibré sur une population moyenne est peu informatif pour un individu.

## 3.5 Musculation : ce qui compte vraiment

**Pelland JC, Remmert JF, Robinson ZP, Hinson SR, Zourdos MC, *Sports Med* 2026;56(2):481-505, PMID 41343037** `[méta-régression bayésienne — 67 études, n=2 058]`
- **Probabilité postérieure que la pente marginale du volume dépasse zéro : 100 % pour l'hypertrophie ET la force.**
- **Rendements décroissants** dans les deux cas, plus marqués pour la force.
- Fréquence : PP 100 % pour la force, **<100 % pour l'hypertrophie**.

→ **Le nombre de séries dures par groupe musculaire par semaine est la métrique de dose la mieux étayée en musculation. Point.**

Nuances : Robinson ZP et al., bioRxiv 2025 `[préprint]` — ~16 vs ~8 séries/sem : **+1,8 cm² [HDI95 % 0,29 ; 3,41], PP 98,77 %** en hypertrophie, **pas d'avantage en force** (+3,48 kg [−5,1 ; 12,15]). Camargo JBB et al., *J Appl Physiol* 2026, PMID 42461790 — **+120 %/semaine de progression de volume n'atténue pas l'hypertrophie** vs +20 % (contredit directement la logique de « pics dangereux »).

**RIR** : Refalo MC et al., *J Strength Cond Res* 2024, PMID 37967832 `[VAL n=24]` — précision **−0,17 ± 1,00 rép (1-RIR)** et **0,65 ± 0,78 rép (3-RIR)**. Robinson ZP et al., *Sports Med* 2024;54:2209-2231, PMID 38970765 `[méta-régression]` — force : relation négligeable avec la proximité de l'échec ; **hypertrophie : augmente à mesure qu'on se rapproche de l'échec**. ⚠️ Remmert JF et al., *Percept Mot Skills* 2023, PMID 37436724 — la précision **ne s'améliore pas avec le temps**, avec tendance croissante à **sous-estimer** le RIR (pente −0,077 rép).

**VBT — à écarter** : Jukic I et al., *Sports Med* 2023;53(1):177-214, PMID 36178597 `[MA — 18 aiguës + 19 longitudinales]` : la perte de vitesse **n'influence pas les gains de force** ; hypertrophie **b=0,006 [0,001 ; 0,012]** par point de %VL ; CMJ **b=−0,040 [−0,079 ; −0,001]**. Liao KF et al., *PLoS One* 2021;16(11):e0259790, PMID 34793506 `[MA — 6 études]` : **VBT non supérieure au %1RM** (MD 3,03 kg [−3,55 ; 9,61], I²=0 %). Et surtout : **Jukic I et al., *Sports Med Open* 2023;9(1):80, PMID 37668949** `[n=46]` — **l'accord sur le volume produit entre deux séances au même seuil de VL n'est pas acceptable.** Disqualifiant.

## 3.6 Natation : CSS

**Scott BE, Burden R, Dekerle J, *J Hum Kinet* 2024, PMID 38380294** `[VAL n=32 nageurs nationaux]`
- 200 m et 400 m : **CV < 2 %**
- **CSS dérivée : erreur typique ≤0,04 m·s⁻¹, CV < 4 % — fiable pour les 4 nages**
- **D' : erreur typique 4-9 m, CV 13-45 % — NON fiable, à ignorer**

Formule : **CSS = (400 − 200) / (t₄₀₀ − t₂₀₀)** en m·s⁻¹.
Validité physiologique : **CSS ≈ MLSS** (Nikitakis IS et al., *Sports* 2019;7(1):25, PMID 30669295 — 1,315 ± 0,068 vs 1,297 ± 0,056 m·s⁻¹, p=0,12 chez l'adolescent).
**Piatrikova E et al., *Int J Sports Physiol Perform* 2020;15(6), PMID 31991399** `[intervention n=12]` — 15 semaines de HIIT prescrit par CSS : **CSS +5,4 ± 1,6 %**, fréquence de cycle **+6,4 ± 3,0 %**, index de nage **+4,2 ± 3,6 %**, records personnels **−1,2 à −1,6 %**, **avec une réduction de volume ≥25 %.**

⚠️ **Barry L et al., *Phys Ther Sport* 2021;48:154-163, PMID 33486408** `[MA — 15 études]` : *« There was no evidence of an association between training load and pain »* en natation. **Suivre la charge ne protégera pas votre épaule.**

## 3.7 Ce qui prédit réellement

**Saw AE, Main LC, Gastin PB, *Br J Sports Med* 2016;50(5):281-291, PMID 26423706** `[MA — 56 études — fort]`
- *« Subjective and objective measures of athlete well-being generally did not correlate. »*
- *« Subjective measures reflected acute and chronic training loads with superior sensitivity and consistency than objective measures. »*

**4 questions à 20 secondes battent des milliers d'euros de capteurs.** Indice de Hooper (sommeil / fatigue / courbatures / stress, 1-7) : R² jusqu'à **0,45** avec la charge aiguë (Nobari H et al., *Physiol Behav* 2020;225:113117, PMID 32750432).
⚠️ Nuance : Campbell PG et al., *J Sports Sci* 2021, PMID 33404378 — 14 109 points de données, **<5 % de variance expliquée** pour *prédire* la charge. **Le bien-être RÉPOND à la charge, il ne la PRÉDIT pas.** Les deux résultats sont compatibles.

**Prédicteurs de blessure les mieux établis** : blessure antérieure (invariant, `[MA]` multiples), amplitude articulaire et force réduites à l'épaule (Salamh P et al., *Int J Sports Phys Ther* 2025, PMID 40041538 — **19 études, 7 802 athlètes**), disponibilité énergétique / RED-S (Joachim MR et al., *JOSPT* 2024, PMID 37970801 — certitude modérée pour les fractures de fatigue).

⚠️ **Point spécifique 65 kg × 9 séances/sem** : Kuikman MA, Coates AM, Burr JF, *Sports Med* 2022;52:2925-2941, PMID 35819582 — chez les athlètes en sous-performance, ce qui bouge c'est **masse grasse d=−0,29 (p=0,02), métabolisme de repos d=−0,63 (p=0,03), leptine d=−0,72 (p<0,0001)** ; **cortisol et testostérone INCHANGÉS**. **Votre garde-fou le plus important est le poids hebdomadaire à jeun, pas un bilan hormonal.**

---

# 4. TEMPÉRATURE CORPORELLE CONTINUE

## 4.1 Le problème physiologique

La température **cutanée distale** n'est **pas** la température centrale. Elle est dominée par la vasomotricité : la vasodilatation pré-endormissement fait **monter** la température du doigt pendant que la Tc **baisse** → signaux partiellement anti-corrélés au coucher.

`[OBS n=42+45]` **Jouvencel A et al., *Sleep Med* 2026, PMID 42330816** — Oura + EEG simultané : la montée de température cutanée distale débute **9,2 ± 8,6 min avant** l'endormissement, amplitude **+4,7 ± 2,5 °C**, plateau nocturne **35,4 ± 0,4 °C**.

→ Aucun capteur doigt/poignet ne mesure la Tc. Tous les fabricants n'exposent qu'une **déviation relative à une baseline personnelle**.

## 4.2 Les capteurs « core » dédiés : invalidés

**Revendication greenTEG `[WP]`** : MAD ±0,21 °C, SD ±0,28 °C, IC95 % ±0,56 °C.

| Étude indépendante | n | Biais | Verdict |
|---|---|---|---|
| **Verdel N et al., *Sensors* 2021;21(17):5932** (sujets 30±5 ans, V̇O₂peak 58) | 24 | +0,23 ± 0,35 °C / −0,10 ± 0,38 °C | **45-51 % seulement dans ±0,3 °C.** *« Results do not support the claim that the CORE sensor provides valid measurements of core body temperature »* |
| **Goods PSR et al., *Eur J Sport Sci* 2023, PMID 36939844** | 19 | −0,06 à −0,34 °C, LoA ±0,35-0,56 °C | **41-60 % des échantillons hors ±0,3 °C** ; biais **non linéaire s'aggravant quand la Tc monte** — pire là où c'est critique. *« Not a valid alternative »* |
| **McLaughlin BC et al., *J Therm Biol* 2025, PMID 40876129** | 24 | Q3 **+0,31 ± 0,43 °C** (p=0,002), Q4 **+0,36 ± 0,45 °C** (p=0,004) | Surestimation croissante ; biais corrélé à l'épaisseur du pli adipeux local (r=0,438-0,482) |
| **Xie T et al., *J Therm Biol* 2026, PMID 42086019** — **protocole de sommeil 9 h** | 26 | Bland-Altman **corrigé de l'autocorrélation : 49,5 % (H) et 65,7 % (F) des observations HORS des LoA** | *« Did not accurately measure absolute nocturnal CBT in either sex »* |
| **Richard NA et al., *IJSPP* 2025, PMID 40537134** | 8 | −0,27 → +0,33 °C | *« Precise but not accurate »* |

> ⚠️ **Xie 2026 est un point méthodologique qui dépasse la température** : le Bland-Altman ponctuel viole l'hypothèse d'indépendance sur des séries temporelles physiologiques autocorrélées → **la quasi-totalité des validations de wearables publiées surestime l'accord.**

**CORE 2 (greenTEG) : 289 €** pour une donnée invalidée par 5 études indépendantes (n cumulé ≈ 101).

## 4.3 Bagues et montres : ce qui existe

- **Oura** : thermistance NTC, métriques `temperature_deviation` et `temperature_trend_deviation`. Revendication `[WP]` MAE ±0,08 °C / r²>0,92 vs iButton — **attribution à un article *npj Digital Medicine* 2023 non confirmée dans PubMed → traiter comme white paper.** https://ouraring.com/blog/temperature-validated-accurate/
- **Apple Watch** : deux capteurs (peau + sous-écran), `appleSleepingWristTemperature`, déviation nocturne vs baseline ≥5 nuits. Résolution 0,1 °C ≠ exactitude. **Aucune validation indépendante peer-reviewed identifiée.** Series 8+, SE 3, tous les Ultra.
- **Whoop / Garmin / Ultrahuman** : **zéro validation indépendante publiée.** (Ultrahuman revendique « medical-grade » `[WP]` ; recherche PubMed « Ultrahuman ring validation » → 0 résultat.)

## 4.4 Le seul usage documenté : détection d'infection

`[OBS n=50, cohorte 65 000]` **Smarr BL et al., *Sci Rep* 2020;10:21640** — TemPredict/Oura : **38/50 (76 %) présentaient des « fever-like days » AVANT les symptômes, en moyenne 3 jours avant (1-7)**. Élévation moyenne **+0,63 ± 1,0 °C**.
`[OBS n=63 153, algo n=73]` **Mason AE et al., *Sci Rep* 2022;12:3463** — détection **2,75 jours avant** la demande de test. **Sensibilité 82 %, spécificité 63 %.** La température ajoute **+4,9 % d'AUC** au modèle multimodal.
⚠️ **Spécificité 63 % = 37 % de faux positifs.** Sur 365 jours, potentiellement >100 alertes/an sans maladie.
⚠️ **Quer G et al., *Nat Med* 2021;27(1):73-77 (DETECT, n=30 529)** : AUC 0,80 vs 0,71 — **mais DETECT n'utilisait PAS la température.** Ne pas citer comme preuve.

**Aucune preuve** que la température cutanée nocturne détecte le surentraînement. Pour l'acclimatation à la chaleur, le protocole validé repose sur la **Tc par pilule** — et le biais non linéaire du CORE s'aggrave justement dans la zone 38,5-39,5 °C.

## 4.5 Signal/bruit pour vous

`[OBS n=600]` **Bruce LK et al., *Biol Sex Differ* 2023, PMID 37915069** — 300 H + 300 F, 6 mois : la variabilité est dominée par le cycle veille-sommeil.

| Grandeur | Ordre de grandeur |
|---|---|
| Variation nuit-à-nuit normale (SD intra-individuelle, homme sain) | **≈ ±0,25-0,40 °C** |
| Déviation associée à une infection détectable | **+0,63 ± 1,0 °C** |
| Seuil d'alerte typique (Oura, Whoop) `[WP]` | +0,5 à +1,0 °C |

> Le signal « infection » n'est qu'**1,5-2,5 écarts-types** au-dessus du bruit. Facteurs confondants non contrôlables : température de la chambre, couette, **alcool (+0,3 à +0,8 °C sur la température distale)**, **natation tardive** (immersion → refroidissement puis rebond vasomoteur), musculation en soirée, repas tardif, position de la bague.

⚠️ **Point critique pour vous** : Oura, Whoop et Apple calculent tous la déviation sur **une fenêtre de sommeil principale unique**. Un rythme biphasique (a) raccourcit la fenêtre nocturne, (b) crée une seconde fenêtre thermique en sieste, (c) **dégrade mécaniquement la baseline**. **Aucune de ces plateformes n'a publié de validation en sommeil biphasique.**

---

# 5. SpO₂ NOCTURNE

## 5.1 Validation métrologique

Référentiel FDA / ISO 80601-2-61 : **A_rms ≤ 3,0 %** (transmittance) ou **≤ 3,5 %** (réflectance), sur plateaux de SaO₂ 70-100 % avec gaz du sang artériel.

| Étude | n | Résultat |
|---|---|---|
| **Jiang Y et al., *JMIR Form Res* 2026, PMID 41894520** — hypoxie contrôlée | 9 | **Hypoxémie (<88 %) : A_rms Masimo 3,52 % vs Apple Watch S7 5,82 % [5,32-6,31].** Les deux dépassent le seuil FDA. Les deux **surestiment** |
| **Browne SH, Bernstein M, Bickler PE, *Sensors* 2025, PMID 40096012** — protocole FDA/ISO complet | 24 | **Galaxy Watch 4 : RMSD 1,8 %** (247 paires) ; smartphone 2,6 % → **conformes** |
| **Støve MP et al., *Respir Care* 2023, PMID 37193599** — BPCO | 36 | **Apple Watch S7 RMSE 3,5 %** au repos, 4,1 % post-effort ; **Garmin Vivosmart 4 RMSE 6,1 %**. **Surestime quand SpO₂ < 95 %, sous-estime quand > 95 %** — le pire biais possible |

**Oura Ring 4** : revendication `[WP]` « +120 % de qualité de signal SpO₂ » — aucune validation FDA/ISO indépendante. « Breathing Regularity » est **dérivée** (mouvement + FC), pas de l'oxymétrie.
**Whoop** : aucune validation peer-reviewed identifiée.
**Statut réglementaire** : Apple / Oura / Whoop / Garmin = **« wellness », non médical**. **Withings ScanWatch = marquage CE médical classe IIa** pour l'oxymètre.

## 5.2 Apple × Masimo : sans effet en France

- Oct. 2023 : ITC juge l'infraction · 26 déc. 2023 : interdiction d'importation US · janv. 2024 : Apple désactive l'oxymétrie **aux USA** · août 2025 : contournement (calcul déporté sur l'iPhone) · nov. 2025 : jury accorde **634 M$** à Masimo · **19 mars 2026 : l'ITC juge le contournement non contrefaisant et clôt le dossier.**
> ✅ **Pour la France/l'UE, ce litige n'a JAMAIS eu d'effet.** L'app Oxygène sanguin fonctionne nativement depuis la Series 6. https://www.apple.com/fr/watch/compare/

## 5.3 Biais de pigmentation (caveat majeur)

`[OBS n=10 001 patients / 48 097 paires]` **Sjoding MW et al., *N Engl J Med* 2020;383(25):2477-2478** — hypoxémie occulte (SaO₂ <88 % alors que SpO₂ affiche 92-96 %) : **noirs 11,7 % vs blancs 3,6 %** (Michigan) ; **17,0 % vs 6,2 %** (multicentrique) → **~3× plus d'hypoxémies manquées**. Mécanisme : absorption de la mélanine à 660 nm biaisant le ratio R/IR (Al-Halawani R et al., *Sensors* 2025, PMID 39860931).

## 5.4 Dépistage de l'apnée : l'arithmétique bayésienne

**Notification apnée Apple Watch — FDA 510(k) K240929, autorisée le 13 sept. 2024** `[WP dossier réglementaire]`
⚠️ **Elle n'utilise PAS la SpO₂** : uniquement l'accéléromètre triaxial (« Breathing Disturbances », évén./h ; Apple précise que ce n'est pas l'IAH).
Logique : fenêtre de **30 jours non glissante**, **≥10 nuits** requises, notification si **≥50 %** des nuits classées « élevées ».
Préclinique : 11 156 nuits / 4 702 participants. Validation pivot : **n=1 448 terminés**, ≥2 nuits de HSAT type III, IAH le plus élevé des 2 nuits, règle stricte (désaturation 4 %).

| Endpoint | Résultat | IC 95 % |
|---|---|---|
| Sensibilité — **modéré** | **43,4 %** (89/205) | 36,5-50,5 % |
| Sensibilité — sévère | **89,1 %** (164/184) | 83,7-93,2 % |
| Sensibilité globale pondérée | 66,3 % | 62,2-70,3 % |
| **Spécificité — normal** | **100,0 %** (543/543) | 99,3-100 % |
| **Spécificité globale pondérée** | **98,5 %** | 98,0-99,0 % |

**Méta-analyses 2025** :
- `[MA — 59 études]` Hasanain M et al., *Sleep Breath* 2025, PMID 41310031 — IAH>15 : wearables **Se 0,87, Sp 0,86, AUC 0,93**
- `[MA — 18 études]` **da Silva Dantas EL et al., *Sleep Med Rev* 2025;83:102139, PMID 40749523** — dispositifs **basés sur l'oxymétrie** : global **Se 97 %, Sp 63 %** ; **wearables grand public Se 93 %, Sp 63 %**. *« Their low specificity raises concerns regarding potential unnecessary healthcare costs. »*

**Votre probabilité pré-test** : 65 kg → IMC ≈ 20,5 ; athlète ; **STOP-BANG estimé 0-1**. Prévalence réaliste d'AOS modérée-sévère : **1-3 %** (vs ~10 % population adulte, Benjafield AV et al., *Lancet Respir Med* 2019;7(8):687-698).

| Test | Se | Sp | VPP @1 % | VPP @2 % | VPP @3 % | VPN @2 % |
|---|---|---|---|---|---|---|
| **Notification Apple Watch** | 66,3 % | 98,5 % | **30,9 %** | **47,4 %** | **57,8 %** | 99,3 % |
| **Wearable oxymétrique (ODI)** | 93 % | 63 % | **2,5 %** | **4,9 %** | **7,2 %** | 99,8 % |

> - **La notification Apple est étonnamment utilisable** grâce à Sp=98,5 % (et 100 % dans la catégorie « normal »). Coût marginal nul si vous avez déjà une Apple Watch, **et elle reste silencieuse par défaut** — pas de chiffre quotidien à ruminer.
> - **Mais elle rate 56,6 % des apnées modérées.** L'absence de notification ne rappelle rien.
> - **Le dépistage SpO₂/ODI grand public est inutilisable ici : ~95 % de faux positifs.**
> - **Altitude** : ne pas utiliser un wearable — A_rms 5,8 % ≈ amplitude du signal recherché. Un oxymètre de doigt médical (Nonin, Masimo) coûte 60-250 € et fait mieux.

**Comparateur** : `[VAL n=118]` Edouard P et al., *J Clin Sleep Med* 2021;17(6):1217-1227 — **Withings Sleep Analyzer** (tapis, sans oxymétrie) : IAH≥15 **Se 88,0 % / Sp 88,6 %, AUROC 0,926** ; IAH≥30 **Se 86,0 % / Sp 91,2 %, AUROC 0,954**. ⚠️ Population à IAH moyen 31 — **ces chiffres ne se transposent pas à un athlète maigre asymptomatique.**

---

# 6. SOMMEIL

## 6.1 Wearables vs polysomnographie

**Cadre de référence** : `[EXP]` **de Zambotti M et al., *SLEEP* 2024;47(4):zsad325** (Sleep Research Society) — les stades sont correctement identifiés **« about 50 %–70 % of the time »** ; la **WASO** est « one of the primary limitations » ; le **TST** a « the greatest accuracy » ; **« most consumer-grade devices do not allow access to true raw data »** et **« algorithms are often undisclosed »**.
→ https://academic.oup.com/sleep/article/47/4/zsad325/7501518

### Étude head-to-head la plus complète (indépendante)
**Schyvens AM et al., *SLEEP Advances* 2025;6(2):zpaf021** `[VAL n=62, CHU d'Anvers, aucun financement industriel]`

| Appareil | Sens. | **Spéc.** | **κ** | Biais TST | Biais WASO | **Biais N3** |
|---|---|---|---|---|---|---|
| Apple Watch S8 | 96,3 % | 52,2 % | **0,53** | +19,6 min (p=0,004) | −21,2 (MAPE 229 %) | **−25,2 min** (MAPE 161 %) |
| Fitbit Sense | 93,3 % | 48,8 % | 0,42 | +6,3 (NS) | −12,4 | −3,9 (NS) |
| Fitbit Charge 5 | 91,7 % | 47,5 % | 0,41 | +11,1 | −16,9 | −2,2 (NS) |
| **Whoop 4.0** | 93,6 % | 40,1 % | **0,37** | **+24,5** (p=0,010) | −19,2 (MAPE 153 %) | **+31,5 min** |
| Withings ScanWatch | 94,3 % | 31,1 % | 0,22 | +39,9 | −47,9 (MAPE 490 %) | **+73,2 min** |
| **Garmin Vivosmart 4** | 95,9 % | **29,4 %** | **0,21** | **+38,4** | **−38,3 (MAPE 1 217 %)** | **+44,4** (LoA +288 / −199) |

**LoA 95 % du TST : de ±40 min (Fitbit Charge 5) à ±150 min (Whoop).**
**40-54 % des époques d'ÉVEIL sont classées « sommeil léger » par tous les appareils.**
Taux d'échec de collecte : **Garmin 18/43 (42 %), Apple Watch 15/35 (43 %)** ; Withings 0/41.
→ https://pmc.ncbi.nlm.nih.gov/articles/PMC12038347/

### Méta-analyses
`[MA — 24 études, n=798]` **Lee YJ et al., *J Clin Sleep Med* 2025, PMID 39484805** : **TST −16,85 min [−26,33 ; −7,38]** · **Efficacité −4,69 % [−7,08 ; −2,30]** · SOL +2,57 min · **WASO +13,26 min [+4,52 ; +21,99]**. *« Not as reliable as polysomnography. »*
`[MA — 16 études]` *Behavioral Sleep Medicine* 2026, PMID 42175611 : *« No device demonstrated consistently superior performance. »*

### Par appareil
- **Oura Gen3** : meilleure **spécificité éveil (73-75 %)** de tous les grand public (`[VAL n=96, 421 045 époques]`, *Sleep Med* 2024, PMID 38382312 — **financée en partie par Oura**, avec commentaire critique publié PMID 38519411). Robbins R et al., *Sensors* 2024;24(20):6532 — **κ=0,65 à 4 stades**, ⚠️ **« funded by Oura Ring Inc. »**, auteure principale au Medical Advisory Board d'Oura. Étude indépendante (préprint) : **κ=0,59**.
- ⚠️ **Oura Ring 4 : AUCUNE validation PSG peer-reviewed identifiée en juillet 2026.**
- ⚠️ **Whoop 5.0 : AUCUNE validation PSG indépendante peer-reviewed identifiée.** Whoop 3.0 (Miller DJ et al., *J Sports Sci* 2020, PMID 32713257) : 4 stades **accord global 64 %, κ=0,47**.
- **Google Pixel Watch** : aucune validation indépendante ; seul un rapport technique Google `[WP]`.
- **Effet âge** `[VAL n=32, financement NIH]` Searles et al., *SLEEP Advances* 2026;7(1):zpag006 — **chez les jeunes adultes, tous les biais sont non significatifs** ; chez les seniors, biais TST −74 à −76 min et biais N3 +29 à +97 min. **→ Bonne nouvelle pour votre tranche d'âge.**

### Combien de nuits ?
`[OBS n=10 412, 3 700 492 nuits-personne]` *SLEEP* 2026;zsag040 (Whoop) : la **moyenne** individuelle devient fiable (r>0,80) en **7 nuits pour le TST**, 3 pour l'onset, 5 pour la WASO. Mais la **variabilité intra-individuelle (iSD)** exige **43 nuits (TST)** à **65 nuits (WASO)**. Sur 7 nuits, l'iSD du TST a des LoA de **±50,5 min**.
`[OBS n>35 000]` Apple Heart and Movement Study, *PLoS One* 2025;20(11):e0334950 : le SD calculé sur 7 nuits sous-estime de **6,7 %** en médiane (IQR −24 % à +14,7 %). **Une nuit isolée à « 6 h » est plus probablement la variation aléatoire d'un dormeur de 7 h que le reflet d'un vrai dormeur de 6 h.**

### ⚠️ Aggravation spécifique à votre profil
`[préprint n=18, PSG à domicile 5 nuits, 8 appareils]` « Beyond the Hype », OSF 2025 : *« most wrist-worn devices overestimated sleep time and underestimated WASO, **with error magnitude increasing drastically in atypical nights characterised by fragmented, restricted, or extended sleep** »*. Accuracy : Oura 3 **72,5 % (κ=0,59)**, Apple Watch S9 **72,3 % (κ=0,56)**, Whoop 4 65-69 %, Fitbit Charge 6 66,2 %, Garmin 63,4 %.
**Aucune validation PSG d'un schéma biphasique adulte n'existe.** La sieste est fréquemment mal segmentée ou non détectée.

### Ce qu'il faut retenir

| Métrique | Verdict |
|---|---|
| Timing (coucher/lever/midsleep) | ✅ **FIABLE** (fiabilité de la moyenne en 3-4 nuits) |
| TST moyenné sur ≥7 nuits | ✅ **FIABLE** (biais −17 à +47 min selon appareil) |
| TST — nuit unique | ⚠️ LoA ±40 à ±150 min |
| FC de repos nocturne | ✅ **FIABLE** (erreur 1,5 %) |
| HRV nocturne (tendance) | ✅ **UTILISABLE** |
| Régularité / SRI | ✅ **FIABLE** |
| SD intra-individuelle du TST | ❌ **BRUIT** sous 6 semaines |
| WASO / éveils | ❌ **QUASI-BRUIT** (Sp 29-52 %, MAPE 70-1 217 %) |
| Latence d'endormissement | ❌ **BRUIT** (MAPE 46-452 %) |
| **Minutes de sommeil profond** | ❌ **BRUIT** (biais −46 à +97 min, MAPE 340 %) |
| % REM | ⚠️ FAIBLE (LoA ±60-165 min) |
| **Sleep score / Readiness / Recovery** | ❌ **NON VALIDÉ**, algorithmes non divulgués |

## 6.2 Sommeil biphasique / segmenté : ce que dit vraiment la science

### La base historique est faible et contestée
**Ekirch AR, *Am Hist Rev* 2001;106(2):343-386** — « first sleep » / « second sleep » pré-industriels. ⚠️ **Thèse contestée** : Boyce, *Medical History* 2023, DOI 10.1017/mdh.2023.14. `[historiographie — aucune valeur physiologique]`

### Wehr : le contresens le plus répandu
**Wehr TA, « In short photoperiods, human sleep is biphasic », *J Sleep Res* 1992;1(2):103-107** — en transférant des sujets à une photopériode de 10 h (**14 h d'obscurité**), le sommeil **s'allonge** et se divise en deux bouts séparés de 1-3 h d'éveil.
**Wehr TA et al., *Am J Physiol* 1993;265:R846-57** — n=15 : **sommeil 10,6 ± 0,8 h** (nuits longues) vs 7,6 ± 0,4 h ; mélatonine active 11,9 vs 10,3 h.

> ⚠️ **Le biphasique de Wehr survient avec un TST de ~10,6 h et 14 h au lit. C'est un biphasique d'EXTENSION, pas de restriction. L'invoquer pour légitimer 6 h fractionnées est un contresens scientifique.**

### Le résultat de référence : c'est le TOTAL qui compte
**Mollicone DJ, Van Dongen HPA, Rogers NL, Dinges DF, *Acta Astronautica* 2008;63(7-10):833-840 (NASA)** `[expérimental n=90, 18 régimes de sommeil, response surface mapping]`
- La performance au PVT et la somnolence sont **« primarily a function of total time in bed per 24 h regardless of how sleep was divided »**
- **« Reductions in total daily sleep result in a near-linear accumulation of impairment regardless of whether sleep is scheduled as a consolidated nocturnal sleep period or split into a nocturnal anchor sleep period and a diurnal nap. »**
→ https://pmc.ncbi.nlm.nih.gov/articles/PMC2633932/

### Split vs continu à dose égale
**Lo JC, Chee MWL et al., *SLEEP* 2019;42(5):zsz037** `[expérimental, dortoir, n=58]` — 5 nuits de **6,5 h continu** vs **5 h + sieste 1,5 h** :
- Le groupe **split** a **moins de lapses, meilleure mémoire de travail, meilleure humeur** — malgré un TST PSG **inférieur**
- ⚠️ **MAIS** : la vigilance des **deux** groupes restreints est **inférieure** à un groupe à 9 h
- ⚠️ **ET** : **« blood glucose during the OGTT increased by a GREATER amount in the split sleep schedule »**
- Conclusion des auteurs : **« They are best advised to obtain the recommended amount of nocturnal sleep. »**

**Lo JC et al., *SLEEP* 2020;43(12):zsaa129** — **à 8 h de total sur 24 h, split ≈ continu** sur toutes les mesures cognitives. *« As long as the total sleep opportunity across 24 h is within the recommended range… without significant impact on basic cognitive functions. »*

### Le polyphasique extrême est réfuté (2026)
**« Neurobehavioral functions and sleep architecture during polyphasic and monophasic short sleep schedules », *SLEEP* 2026;zsag031** `[essai contrôlé labo, n=40, PSG à chaque opportunité]` — monophasique 2 h vs **« Uberman » 6×20 min** :
- **Le groupe polyphasique est PIRE** : vigilance plus dégradée (surtout le matin), **TST plus faible**, latence cumulée plus longue, **WASO plus élevée**, **plus de N1/N2 et MOINS de N3**.
→ https://pmc.ncbi.nlm.nih.gov/articles/PMC13163185/

### Travail posté : split neutre, pas supérieur
**Kosmadopoulos A et al., *Nat Sci Sleep* 2022;14:243-252** `[crossover randomisé n=12]` — 3 stratégies de récupération entre postes de nuit : **aucun effet sur le TST (p=0,465)** ; le split a moins de WASO et plus de N3 ; **aucun effet neurocomportemental**. *« None of the three sleep strategies… are clearly superior or inferior. »*

## 6.3 La restriction à 6 h : la dose-réponse

**Van Dongen HPA, Maislin G, Mullington JM, Dinges DF, *SLEEP* 2003;26(2):117-126** `[RCT labo n=48, 14 jours]` — randomisation à **4 h, 6 h ou 8 h de TIB pendant 14 nuits consécutives** :
1. **Déficits cognitifs cumulatifs et dose-dépendants sur TOUTES les tâches** à 4 h et 6 h
2. **⭐ LE POINT CLÉ** : *« Subjective sleepiness ratings showed an acute response… but only small further increases on subsequent days, and **did NOT significantly differentiate the 6 h and 4 h conditions**. »* → **La performance continue de se dégrader linéairement pendant que la sensation de somnolence plafonne.**
3. **Aucune adaptation** : puissance delta en NREM avec « negligible further changes across the 14 restricted nights »
4. **« Chronic restriction of sleep to 6 h or less per night produced cognitive performance deficits equivalent to up to 2 nights of total sleep deprivation. »**
→ https://pubmed.ncbi.nlm.nih.gov/12683469/

**Confirmation 2024** : Van Dongen HPA et al., *J Sleep Res* 2024;33(3):e14117 `[n=70]` — une opportunité unique de récupération n'a qu'un effet **« slight and short-lived »** ; la performance en 2ᵉ restriction est *« dominated by prior sleep-wake history »*.

## 6.4 Testostérone — les chiffres exacts

**Leproult R, Van Cauter E, *JAMA* 2011;305(21):2173-2174** `[essai labo n=10 hommes, 24,3 ± 4,3 ans, IMC 23,5]`
- 3 nuits à 10 h au lit → **8 nuits à 5 h au lit (00h30-05h30)**. Sommeil obtenu : **8 h 55 → 4 h 48** (p=0,002).
- **Testostérone diurne (08h-22h) : 16,5 vs 18,4 nmol/L, p=0,049 → −10,3 %**
- **Après-midi/soirée (14h-22h) : 15,5 vs 17,9 nmol/L, p=0,02 → −13,4 %**
- **Baisse de 10-15 %, « comparable to normal aging's 1-2 % annual decline » → l'équivalent de 10 à 15 ans de vieillissement**
- Vigueur (POMS) : **28 (SD 5) → 19 (SD 7)** après la 7ᵉ nuit (p=0,002)
→ https://pmc.ncbi.nlm.nih.gov/articles/PMC4445839/

**Lamon S et al., *Physiol Rep* 2021;9(1):e14660** `[crossover randomisé n=13]` — **1 seule nuit de privation totale** : **testostérone −24 % (p=0,029)**, **cortisol +21 % (p=0,030)**, **synthèse protéique musculaire −18 %** (0,072 ± 0,015 → 0,059 ± 0,014 %·h⁻¹, p=0,040).

⚠️ **Aucune méta-analyse « restriction de sommeil × testostérone chez l'homme sain » n'existe (2020-2026).** Corpus = 3-4 études de n=10-14. **Niveau global : MODÉRÉ** (effet cohérent en direction et amplitude, −10 à −25 %, mais petits échantillons).

## 6.5 Muscle — et le facteur protecteur majeur

**Saner NJ et al., *J Physiol* 2020;598(8):1523-1536** `[essai parallèle n=24, biopsies + traceur deutérium]` — 5 nuits, 3 groupes : sommeil normal 8 h (NS), restriction 4 h (SR), restriction 4 h **+ 3 séances de HIIE (SR+EX)**.

**Synthèse protéique myofibrillaire (%/jour)** :
- **SR : 1,24 ± 0,21** → **−19 % vs NS (p<0,05)**
- NS : 1,53 ± 0,09
- **SR+EX : 1,61 ± 0,14 → restauration complète, voire supérieure au contrôle**

**Saner NJ et al., *Mol Metab* 2021;43:101110** — même cohorte :
- SR : tolérance au glucose réduite (**Δ AUC +149 ± 115, p=0,002**) ; respiration mitochondriale **−15,9 ± 12,4 pmol O₂·s⁻¹·mg⁻¹ (p=0,001)** ; SarcPS 1,11 vs 1,77 %/jour en SR+EX
- **SR+EX : aucun de ces effets** (respiration mitochondriale p=0,997 ; tolérance au glucose préservée)

`[MA — 12 études, n=177]` *J Sport Health Sci* 2025;14:101044 : *« Exercise had a positive impact, mitigating the negative effects. »*

> ⭐ **C'est le résultat le plus encourageant du dossier pour vous : 9 séances/semaine vous placent dans la meilleure position possible face à une restriction chronique — MAIS uniquement sur la MyoPS, la SarcPS, la tolérance au glucose et la fonction mitochondriale. Aucune preuve que l'exercice protège la testostérone, la vigilance, ou le risque de blessure.**

## 6.6 Performance physique

**Craven J et al., *Sports Medicine* 2022;52(11):2669-2690** `[MA — 227 outcomes, 69 publications, n=959, 89 % hommes]` — contrôle = sommeil normal >6 h ; intervention = **≤6 h/24 h** :
- **Variation moyenne de performance : −7,56 % [IC95 % −11,9 ; −3,13], p=0,001, I²=98,1 %**. Effets significatifs **dans toutes les catégories** (force n=66, puissance anaérobie n=58, HIIE n=27, endurance n=22…)
- ⚠️ **Modérateurs cruciaux** :
  - *« Consistent negative effects **only observed with deprivation and late-restriction protocols** »* (late restriction = **réveil plus précoce que la normale**)
  - **~0,4 % de perte de performance par heure d'éveil avant l'exercice**
  - **Effets constants pour les tâches d'après-midi**, plus variables le matin
→ https://pmc.ncbi.nlm.nih.gov/articles/PMC9584849/

> **Traduction directe** : si votre « 6 h » est obtenu par un **réveil très précoce**, c'est le pattern **le plus délétère**. Et si vous vous entraînez l'après-midi/soir (typique natation+muscu), c'est le créneau où les effets sont **les plus constants**. Un entraînement à 18h après un lever à 5h (13 h d'éveil) coûte ~5,2 % de performance vs un entraînement à 10h.

`[MA — 45 études]` *Front Physiol* 2025;16:1544286 : endurance aérobie **SMD −0,66**, puissance explosive **−0,63**, vitesse **−0,52**, contrôle technique **−0,87**, **RPE +0,39**.

⚠️ **Interruption > raccourcissement** : *Front Sports Act Living* 2025 `[crossover n=16]` — 50 % de perte de sommeil par **interruption** vs par coucher tardif, sur 10 sprints de 8 s : puissance de pointe **−25 W (interruption)** vs **−17 W (coucher tardif)**. *« Interrupting sleep might be MORE deleterious than an equivalent amount of sleep lost through late sleep onset. »* **Directement pertinent pour un rythme biphasique.**

## 6.7 Siestes : ce qu'elles compensent et ce qu'elles ne compensent pas

`[Umbrella review — 16 méta-analyses, 244 outcomes]` *Public Health Reviews* 2026;47:1609013 :
- **Siestes 20-30 min : performance athlétique SMD = 0,99 [0,67-1,31]**, surtout chez les sujets privés de sommeil
- **Sieste de 60 min : +30 % de risque de coronaropathie, +20 % de diabète et d'obésité** (associations observationnelles — causalité inverse probable)
- Recommandation : **≤60 min**

⚠️ `[MA — 35 études, n=489 athlètes, GRADE]` ***Biology of Sport* 2026;43** — LA plus rigoureuse :
- **Après sommeil NORMAL**, la sieste améliore : humeur (SMD 0,61), fatigue (0,91), **RPE pendant l'exercice (1,62)**, RPE après (1,11), récupération perçue (1,66)
- **NON significatif** après sommeil normal : somnolence, courbatures, FC à l'exercice, température
- ⚠️ **APRÈS PRIVATION : « there were NO significant effects of napping on sleepiness (SMD=1,03) and fatigue (SMD=0,79). »**
- ⚠️ **« The CoE was rated as MODERATE for RPE… while it was LOW TO VERY LOW for the remaining outcomes. »**

> **Point essentiel : la sieste améliore surtout des mesures SUBJECTIVES. Les mesures objectives (FC, courbatures, température) ne bougent pas. Et en condition de privation — précisément votre cas d'usage — les bénéfices sur somnolence et fatigue disparaissent statistiquement.**

**Faraut B et al., *J Clin Endocrinol Metab* 2015;100(3):E416-426** `[crossover randomisé n=11]` — après une nuit à 2 h, 2 siestes de 30 min : la hausse de **norépinéphrine urinaire est absente**, l'**IL-6 salivaire normalisée**. ⚠️ **MAIS** : *« A recovery night after napping was associated with a REDUCED amount of slow-wave sleep »* → **la sieste consomme la pression homéostatique et réduit le rebond de SWS.**
⚠️ **Aucune de ces études n'a mesuré la testostérone, la MyoPS ni la force. Il n'existe AUCUNE preuve qu'une sieste restaure la testostérone diurne ou la synthèse protéique déprimées par la restriction.**

**Durée / timing** :
- 60 min > 25 min pour l'**agilité** ; pas de différence sur le CMJ (*Life* 2025;15(3):422, crossover n=16)
- 90 min à **13h00** > 15h00 (*Sports* 2025;13(11):395, n=14). **Inertie de sommeil documentée.**
- ✅ **Ni 25 min ni 90 min ne dégradent la nuit suivante, à condition de terminer à 15h00** (*J Sleep Res* 2026;35:e70120, n=14 : TST nocturne 7 h 13 sans sieste, 7 h 05 après N25, 7 h 01 après N90, tous p>0,05)

## 6.8 Vrais courts dormeurs

Gènes identifiés : **DEC2/BHLHE41 P384R** (He 2009 *Science*), **ADRB1 A187V** (Shi 2019 *Neuron*), **NPSR1 Y206H**, **GRM1**, **SIK3 N783Y** (*PNAS* 2025;122(19):e2500356122).
**Prévalence : <1 %**, quelques dizaines de familles identifiées mondialement. Les auteurs soulignent explicitement le **« current lack of studies investigating potential CHRONIC risks »**.

**Pourquoi l'auto-évaluation ne vaut rien** : c'est le résultat n°2 de Van Dongen 2003 — **la somnolence subjective ne distingue pas 6 h de 4 h**. Renforcement chez l'athlète : `[OBS n=12 footballeuses élite, ~3 mois, Oura + agendas]` *Eur J Sport Sci* 2026 — **« perception-reality gap » de 55 minutes** (sommeil objectif inférieur de 55 min à l'estimation subjective).
> **La seule façon de savoir si vous êtes un vrai court dormeur est un test objectif sérié (PVT) ou un séquençage. Pas l'introspection.**

## 6.9 Deux liens directement applicables à VOTRE profil

**Lundstrom EA, De Souza MJ, Conklin ME, Williams NI, *Eur J Sport Sci* 2025;25(11):e70090** `[OBS n=26 nageurs élite]`
- Durée de sommeil ↔ strain d'entraînement : **R = −0,78 (p=0,01)**
- **En contrôlant le sexe : la durée de sommeil prédit la performance au 200 yd CLM, R² = 0,881 (p<0,001)**
- **Le % de SWS prédit la performance : R² = 0,883 (p<0,001)**

**Disponibilité énergétique & sommeil, *J Int Soc Sports Nutr* 2026;23(1)** `[OBS, mêmes 26 nageurs]`
- **69 % des nageurs présentent une disponibilité énergétique (EA) sous-optimale**
- **EA prédit positivement les heures de SWS (R²=0,448) et de REM (R²=0,425)**
- *« Higher EA was significantly associated with greater REM and SWS durations, and with LOWER SLEEP DEBT. »*

> ⭐ **C'est le lien le plus actionnable du dossier pour vous.** Un régime végétarien à densité énergétique plus faible, chez un sujet de 65 kg s'entraînant 9×/semaine, est un facteur de risque de **faible disponibilité énergétique** — laquelle **dégrade directement le SWS et le REM** et **amplifie la dette de sommeil**. Ce mécanisme est indépendant de l'architecture biphasique et **se combine à elle**. Et rappel §3.7 : ni le cortisol ni la testostérone ne le détecteront ; le **poids hebdomadaire à jeun** et l'appétit, si.

**Extension de sommeil** : Mah CD et al., *SLEEP* 2011;34(7):943-950 `[n=11, avant/après sans contrôle]` — 5-7 semaines à ≥10 h au lit : **TST +110,9 ± 79,7 min**, sprint **−4,3 %** (16,2 → 15,5 s, p<0,001), lancers francs **+9 %**, tirs à 3 pts **+9,2 %** (p<0,001).

---

# 7. ORTHOSOMNIE ET SUR-TRACKING

## 7.1 Origine

**Baron KG, Abbott S, Jao N, Manalo N, Mullen R, « Orthosomnia: Are Some Patients Taking the Quantified Self Too Far? », *J Clin Sleep Med* 2017;13(2):351-354, PMCID PMC5263088** `[CAS n=3]`
Définition : patients *« preoccupied or concerned with improving or perfecting their wearable sleep data »*.
Cas emblématique : Mme B, 27 ans — **même après une PSG démontrant un sommeil profond normal**, elle conteste : *« Then why does my Fitbit say I am sleeping poorly? »*
⚠️ **2 patients sur 3 ont refusé ou abandonné le traitement efficace (TCC-I) à cause de la donnée du tracker.**

## 7.2 Preuve expérimentale : un FAUX chiffre suffit

**Gavriloff D, Sheaves B, Juss A, Espie CA, Miller CB, Kyle SD, *J Sleep Res* 2018;27(6):e12726, PMID 29989248** `[RCT n=63]`
- 63 adultes insomniaques DSM-5, randomisés en feedback actigraphique **positif (n=31)** vs **négatif (n=32)** — **feedback entièrement factice**
- **Soirée, groupe feedback négatif** : cognition alerte dégradée **d = 0,79** ; somnolence/fatigue **d = 0,55**
- **Aucun effet sur la vigilance psychomotrice objective (PVT)**

> **Le score fabrique une expérience subjective de fatigue, indépendamment du sommeil réel.**

**Draganich C, Erdal K, « Placebo sleep affects cognitive functioning », *J Exp Psychol Learn Mem Cogn* 2014;40(3):857-864, PMID 24417326** `[RCT n=164]` — on annonce faussement 28,7 % ou 16,2 % de REM. **Le sommeil ASSIGNÉ (faux), et non le sommeil auto-rapporté, prédit significativement** les scores au PASAT et au COWAT. → **Effet nocebo pur, avec impact sur une performance cognitive mesurée.**

## 7.3 Prévalence

`[OBS n=523, 7 pays]` **Jahrami H et al., *Brain Sci* 2024, PMID 39595886** — 176 (35,8 %) utilisateurs réguliers de trackers. Prévalence d'orthosomnie selon 3 algorithmes : **conservatrice 3,0 % · modérée 8,6 % · large 14,0 %**.
`[OBS]` **Kress M et al., *Sleep Med* 2025, PMID 39952070** — **12,3 %** des utilisateurs de technologies de sommeil rapportent une inquiétude liée au sommeil.
`[VAL psychométrique n=994 + 473]` **Guldbrandsen BV, Baron K, Vedaa Ø, Bjorvatn B, Pallesen S, « Bergen Orthosomnia Scale (BOS) », *Front Sleep* 2025;4:1640355, PMID 41425191** — échelle 12 items, 2 facteurs (**interference** et **rigidity**). Premier instrument dédié.

## 7.4 Athlètes

`[EXP éditorial]` **Trabelsi K, BaHammam AS, Chtourou H, Jahrami H, Vitiello MV, « The good, the bad, and the ugly of consumer sleep technologies use among athletes », *J Sport Health Sci* 2023;12(4):486-488, PMID 36868375** — *« CSTs cannot be used for the diagnosis or treatment of sleep problems »*.

⚠️ **LACUNE DE PREUVE À SIGNALER EXPLICITEMENT** : recherche systématique (« sham readiness feedback athletes », « sham recovery score wearable ») → **il n'existe AUCUN essai publié où des athlètes reçoivent un score de readiness/recovery falsifié avec mesure de la performance ou du comportement d'entraînement.** L'affirmation « un mauvais score de readiness dégrade la performance » est **plausible par extrapolation** (Gavriloff d=0,55-0,79 ; Draganich), **jamais démontrée directement chez l'athlète**. Tout le reste relève de `[ANEC]`.

## 7.5 Faux positifs et cascades

`[OBS n=419 297]` **Perez MV et al. (Apple Heart Study), *N Engl J Med* 2019;381(20):1909-1917, PMID 31722151** — 2 161 (0,52 %) notifiés. Parmi 450 avec patch ECG exploitable : **34 % seulement avaient une FA**. VPP de la notification 0,84 [0,76-0,92] **mais VPP du tachogramme 0,71**. **57 % des notifiés ont consulté hors protocole.**
> **~2 personnes sur 3 notifiées ont subi une alarme sans FA documentée. Chez un homme de 30-40 ans, la prévalence de FA est <0,1 % → le faux positif devient l'issue quasi certaine.**

| Alerte | Spécificité | Faux positifs attendus chez vous |
|---|---|---|
| Algo COVID Oura (Mason 2022) | 63 % | **~37 % des jours-personne sains** |
| AOS par oxymétrie grand public | 63 % | **~95 % des positifs** |
| FA Apple Watch <40 ans | ~99,5 % | VPP effondrée |
| **Apnée Apple Watch** | **98,5 %** | **VPP 31-58 % — le moins mauvais** |

**Rappel de fond** : `[MA n=798]` Lee 2025 — les wearables **sous-estiment le TST de ~17 min**, **l'efficacité de ~5 %**, **surestiment la WASO de ~13 min**.
> **Le chiffre sur lequel on s'angoisse a lui-même une erreur systématique du même ordre de grandeur que la « mauvaise nuit » qu'il prétend signaler.**

**Cyberchondrie** : la recherche PubMed ciblée (« cyberchondria wearable health anxiety self-tracking ») **ne retourne aucun résultat** — le lien wearables↔cyberchondrie **n'est pas un champ constitué** `[lacune]`.

## 7.6 Mitigation — avec son niveau de preuve réel

⚠️ **Aucune stratégie de mitigation de l'orthosomnie n'a été testée en RCT.** Support indirect via les RCT de feedback.

| Stratégie | Justification | Niveau |
|---|---|---|
| **1. Définir *a priori* quelle action une métrique va changer.** Si aucune décision n'en dépend, ne pas la mesurer | Corollaire direct des calculs de VPP | `[EXP]` — la règle la plus robuste |
| **2. Masquer les scores composites** (Readiness, Recovery, Sleep Score) ; ne regarder que les signaux bruts actionnables | **C'est le score annoncé, pas le sommeil réel, qui dégrade le ressenti** (d=0,79) | `[RCT indirect]` — **le mieux étayé** |
| **3. Revue hebdomadaire, jamais quotidienne.** Moyenne mobile 7 j uniquement | Le bruit se réduit en √n ; SD nuit-à-nuit ≈ amplitude du signal recherché | `[OBS]` + statistique |
| **4. Design N-of-1 explicite** : hypothèse écrite, période A/B ≥2-3 semaines, une seule variable, outcome décidé à l'avance | Sans contrôle, tout changement est attribuable à la régression vers la moyenne | `[EXP]` |
| **5. Ne jamais laisser une donnée de tracker contredire une mesure objective** | Cas n°2 de Baron 2017 : PSG normale rejetée au profit du Fitbit | `[CAS]` |
| **6. Préférer les notifications binaires silencieuses aux scores continus** | Apnée Apple : Sp 98,5 %, silence par défaut, ≥10 nuits, fenêtre 30 j non glissante | `[WP]` + bayésien |
| **7. Auto-dépistage BOS ou APSQ si suspicion** | BOS validée sur n=994 + 473 | `[VAL psychométrique]` |
| **8. Si insomnie réelle : TCC-I, pas plus de données** | Le tracker détourne de la TCC-I chez 2/3 des cas | `[CAS]` + guidelines |

> ⚠️ **Risque structurel pour VOUS** : avec 6 h de sommeil biphasique — un rythme que **tous les algorithmes de scoring pénalisent par construction** — vous êtes précisément le profil à qui les wearables afficheront des scores **chroniquement mauvais, pour une raison purement algorithmique**, alors même que leur validité s'effondre sur les nuits fragmentées et restreintes.

---

# 8. SYNTHÈSE OPÉRATIONNELLE

## Ce qui a une vraie base de preuve pour vous

1. **sRPE** (`[MA]` r=0,74 ; ICC 0,88 ; CR-100 > CR-10) — RPE × durée chronométrée, 10-30 min post-séance, **seul**, **deux compteurs séparés natation / musculation**.
2. **Séries dures par groupe musculaire par semaine** (`[MA bayésienne]` 67 études, n=2 058, PP=100 %). Compter à ≤3-4 RIR. **Additionner poussées verticales/horizontales aux 4 séances de natation** — la coiffe est votre point de rupture.
3. **RIR** (`[VAL]` ±1 rép ; **corriger le biais de sous-estimation** : si vous notez 2 RIR, vous êtes probablement à 1).
4. **Bien-être quotidien, 4 items, 20 s** (Hooper : sommeil/fatigue/courbatures/stress, 1-7) — `[MA — 56 études]` les mesures subjectives battent les objectives. **Le signal est la déviation par rapport à VOTRE baseline, pas la valeur absolue.**
5. **Durée de sommeil moyennée sur ≥7 nuits** — la seule métrique wearable au rapport preuve/coût clairement favorable (R²=0,881 pour prédire la performance chez 26 nageurs élite).
6. **Poids corporel hebdomadaire à jeun** — à 65 kg / 9 séances, c'est votre garde-fou n°1, et le seul qui détecte une faible disponibilité énergétique (ni le cortisol ni la testostérone ne le feront).
7. **CSS toutes les 6-8 semaines** (200 m + 400 m max) — `[VAL n=32]` CV<4 %, ≈ MLSS. **Ignorer le D'** (CV 13-45 %). Piatrikova 2020 : prescription par CSS = **+5,4 % de CSS et records personnels améliorés avec 25 % de volume en moins**.
8. **Notification apnée Apple Watch** si vous avez déjà une Apple Watch — Sp 98,5 %, silencieuse, VPP 31-58 % à votre probabilité pré-test. **Le seul dispositif du dossier au ratio bénéfice/bruit positif.**

## Ce qui n'a pas de base de preuve pour vous

| À écarter | Raison |
|---|---|
| **CGM chronique** | Zéro outcome chez le sujet sain ; personnalisation réfutée (Della Corte 2026) ; MARD 8→22 % et r=0,15 en effort ; ~1 440 €/an ; risque de distress alimentaire documenté |
| **ACWR** (toutes versions) | Dénominateur aléatoire équivalent ; relation réelle monotone, pas en U ; fenêtre pertinente ~5 mois, pas 28 j |
| **TSS / CTL / ATL / TSB / Whoop Strain / Garmin Load / Polar Cardio Load** | Modèle non identifiable (p>0,40 pour la composante fatigue) ; aucune validation par les pairs des scores propriétaires |
| **TRIMP** | Invalide en musculation ; −9 % en natation intervallée ; l'iTRIMP valide exige un test lactate |
| **VFC quotidienne comme décision d'entraînement** | r=−0,02 avec la performance sur 1 jour ; explicitement **non fiable** comme marqueur de surmenage |
| **VBT / seuils de perte de vitesse** | Non supérieure au %1RM ; **accord inter-séances inacceptable** |
| **Capteur core CORE/greenTEG (289 €)** | Invalidé par 5 études indépendantes, dont une en conditions de sommeil (50-66 % hors LoA) |
| **SpO₂ nocturne pour dépister l'apnée** | Sp 63 % → **~95 % de faux positifs** chez vous |
| **SpO₂ wearable en altitude** | A_rms 5,8 % ≈ amplitude du signal recherché ; un oxymètre médical à 60-250 € fait mieux |
| **Minutes de sommeil profond, % REM, WASO, latence, tout score composite** | Biais −46 à +97 min ; MAPE jusqu'à 1 217 % ; algorithmes non divulgués |
| **Température pour le surentraînement** | Aucune preuve |

## Le point le plus important du dossier

Sur le sommeil biphasique à 6 h, la littérature converge :
- **Ce n'est pas le fractionnement qui pose problème, c'est le total.** Mollicone 2008 (n=90, 18 régimes) : l'altération s'accumule **quasi-linéairement selon le TIB total sur 24 h, quelle que soit la répartition**. À 8 h de total, split ≈ continu. **À 6-6,5 h, les deux restent nettement en dessous.**
- **Van Dongen 2003** : 6 h × 14 jours = déficit cognitif équivalent à **jusqu'à 2 nuits de privation totale**, sans plateau, sans adaptation homéostatique — **et sans conscience subjective du déficit** (la somnasse ressentie ne distingue même pas 6 h de 4 h).
- **Testostérone −10 à −15 %** en diurne à 5 h × 8 nuits (soit 10-15 ans de vieillissement) ; **−24 %** après une nuit blanche.
- **Performance physique −7,56 %** à ≤6 h/24 h, **−0,4 % par heure d'éveil** avant l'effort, effets **les plus constants l'après-midi** et pour les protocoles de **réveil précoce**.
- **L'interruption est potentiellement plus coûteuse que le raccourcissement** (−25 W vs −17 W sur le sprint répété).
- ⭐ **MAIS votre volume d'entraînement (9 séances/sem) annule quasi intégralement les effets musculaires et métaboliques** (MyoPS 1,61 en SR+EX vs 1,53 en contrôle vs 1,24 en SR ; tolérance au glucose et respiration mitochondriale préservées). **Sur ces axes-là uniquement.**
- **La sieste ne rachète pas.** Après privation, ses effets sur somnolence et fatigue sont **non significatifs** (GRADE faible à très faible). Elle n'a **jamais** été testée sur la testostérone ni la MyoPS. Et elle **réduit le rebond de SWS** de la nuit de récupération.

**Le levier le plus actionnable qui n'a rien à voir avec un capteur** : votre disponibilité énergétique. Végétarien, 65 kg, 9 séances/semaine → **EA prédit le SWS (R²=0,448) et le REM (R²=0,425) et la dette de sommeil** chez le nageur d'élite. C'est le seul mécanisme du dossier qui aggrave *à la fois* la restriction de sommeil, la récupération musculaire et le risque de fracture de fatigue — et il se corrige avec une fourchette, pas avec un abonnement.

## Tableau de bord minimal (un tableur suffit)

```
Quotidien   | Modalité | Durée (min) | RPE CR-100 | UA | RIR moyen | Séries dures/groupe
            | Sommeil (h) | Fatigue /7 | Courbatures /7 | Stress /7 | Qualité sommeil /7
Hebdo       | UA-natation | UA-musculation | m nagés | séries/groupe
            | Δ% charge vs moyenne 4 semaines | poids à jeun
6-8 semaines| Test CSS (200 m + 400 m)
Optionnel   | lnRMSSD nocturne — moyenne mobile 7 j, croisée avec la FC de repos
```

**Aucun élément de ce tableau ne nécessite d'abonnement, de capteur propriétaire ou d'algorithme fermé — et c'est précisément l'ensemble qui a le meilleur support probant du dossier.**

---

## Sources principales

**CGM** — [Hall/Snyder 2018 PLoS Biol](https://journals.plos.org/plosbiology/article?id=10.1371/journal.pbio.2005143) · [Della Corte 2026 AJCN PMID 42177949](https://pubmed.ncbi.nlm.nih.gov/42177949/) · [Wilczek 2025 Sensors 25(1):187](https://pmc.ncbi.nlm.nih.gov/articles/PMC11722592/) · [Ahmed 2025 Cureus](https://pmc.ncbi.nlm.nih.gov/articles/PMC12612783/) · [Richardson 2024 IJBNPA](https://pmc.ncbi.nlm.nih.gov/articles/PMC11668089/) · [Shilo 2024 Nat Med PMID 38589602](https://pubmed.ncbi.nlm.nih.gov/38589602/) · [Sugimoto 2026 Commun Med PMID 41832215](https://pubmed.ncbi.nlm.nih.gov/41832215/) · [Bauhaus 2023 PMID 37568982](https://pubmed.ncbi.nlm.nih.gov/37568982/) · [Skroce 2025 PMID 39494612](https://pubmed.ncbi.nlm.nih.gov/39494612/) · [Dole 2024 PMID 39719136](https://pubmed.ncbi.nlm.nih.gov/39719136/) · [Berry 2020 Nat Med PMID 32528151](https://pubmed.ncbi.nlm.nih.gov/32528151/) · [Merino 2022 AJCN PMID 35134821](https://pubmed.ncbi.nlm.nih.gov/35134821/)

**HRV** — [Manresa-Rocamora 2021 IJERPH](https://pmc.ncbi.nlm.nih.gov/articles/PMC8507742/) · [Plews 2013 Sports Med PMID 23852425](https://pubmed.ncbi.nlm.nih.gov/23852425/) · [Plews 2014 IJSPP PMID 24334285](https://pubmed.ncbi.nlm.nih.gov/24334285/) · [Mishica 2022 PLoS One PMID 34986202](https://pubmed.ncbi.nlm.nih.gov/34986202/) · [Nuuttila 2017 IJSM PMID 28950399](https://pubmed.ncbi.nlm.nih.gov/28950399/) · [Ranieri 2025 MSSE PMID 39935030](https://pubmed.ncbi.nlm.nih.gov/39935030/) · [Roete 2021 IJSPP PMID 34108275](https://pubmed.ncbi.nlm.nih.gov/34108275/) · [Blalock 2026 Auton Neurosci PMID 42275859](https://pubmed.ncbi.nlm.nih.gov/42275859/) · [Oura vs ECG, Sensors 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11644394/)

**Charge** — [Gabbett 2016 BJSM](https://pmc.ncbi.nlm.nih.gov/articles/PMC4789704/) · [Impellizzeri 2020 IJSPP](https://journals.humankinetics.com/view/journals/ijspp/15/6/article-p907.xml) · [Impellizzeri 2021 Sports Med](https://europepmc.org/article/MED/33151481) · [Wang 2025 JSAMS](https://europepmc.org/article/MED/39490317) · [Wang 2026 PPE](https://europepmc.org/article/MED/40518591) · [Yu & Hu 2026 arXiv](https://arxiv.org/abs/2603.26935) · [Liu 2023 sRPE MA](https://europepmc.org/article/MED/37573328) · [Marchal 2025 Sci Rep](https://europepmc.org/article/MED/39881202) · [Pelland 2026 Sports Med](https://pubmed.ncbi.nlm.nih.gov/41343037/) · [Jukic 2023 Sports Med Open](https://pmc.ncbi.nlm.nih.gov/articles/PMC10480128/) · [Scott 2024 CSS](https://europepmc.org/article/MED/38380294) · [Saw 2016 BJSM](https://pmc.ncbi.nlm.nih.gov/articles/PMC4789708/)

**Température / SpO₂** — [Verdel 2021 Sensors](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8434645/) · [Goods 2023 EJSS](https://www.tandfonline.com/doi/full/10.1080/17461391.2023.2193953) · [Xie 2026 PMID 42086019](https://pubmed.ncbi.nlm.nih.gov/42086019/) · [Smarr 2020 Sci Rep](https://pmc.ncbi.nlm.nih.gov/articles/PMC7736301/) · [Mason 2022 Sci Rep](https://www.nature.com/articles/s41598-022-07314-0) · [Jiang 2026 PMID 41894520](https://pubmed.ncbi.nlm.nih.gov/41894520/) · [Sjoding 2020 NEJM](https://pmc.ncbi.nlm.nih.gov/articles/PMC7808260/) · [FDA K240929](https://www.accessdata.fda.gov/cdrh_docs/pdf24/K240929.pdf) · [da Silva Dantas 2025 SMR PMID 40749523](https://pubmed.ncbi.nlm.nih.gov/40749523/)

**Sommeil** — [de Zambotti 2024 SLEEP](https://academic.oup.com/sleep/article/47/4/zsad325/7501518) · [Schyvens 2025 SLEEP Adv](https://academic.oup.com/sleepadvances/article/6/2/zpaf021/8090472) · [Chinoy 2021 SLEEP](https://academic.oup.com/sleep/article/44/5/zsaa291/6055610) · [Robbins 2024 Sensors ⚠️financé Oura](https://pmc.ncbi.nlm.nih.gov/articles/PMC11511193/) · [Lee 2025 JCSM MA](https://jcsm.aasm.org/doi/10.5664/jcsm.11460) · [Mollicone 2008](https://pmc.ncbi.nlm.nih.gov/articles/PMC2633932/) · [Lo 2019 SLEEP](https://pmc.ncbi.nlm.nih.gov/articles/PMC6519912/) · [Lo 2020 SLEEP](https://pmc.ncbi.nlm.nih.gov/articles/PMC8061132/) · [Polyphasique 2026 SLEEP](https://pmc.ncbi.nlm.nih.gov/articles/PMC13163185/) · [Van Dongen 2003](https://pubmed.ncbi.nlm.nih.gov/12683469/) · [Leproult & Van Cauter 2011 JAMA](https://pmc.ncbi.nlm.nih.gov/articles/PMC4445839/) · [Lamon 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC7785053/) · [Saner 2020 J Physiol](https://pmc.ncbi.nlm.nih.gov/articles/PMC7217042/) · [Saner 2021 Mol Metab](https://pmc.ncbi.nlm.nih.gov/articles/PMC7704425/) · [Craven 2022 Sports Med](https://pmc.ncbi.nlm.nih.gov/articles/PMC9584849/) · [Sieste athlètes 2026 Biol Sport](https://pmc.ncbi.nlm.nih.gov/articles/PMC12884900/) · [Faraut 2015 JCEM](https://pubmed.ncbi.nlm.nih.gov/25668196/) · [Sommeil nageurs élite 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC12646829/) · [EA & sommeil nageurs 2026](https://pmc.ncbi.nlm.nih.gov/articles/PMC13142186/)

**Orthosomnie** — [Baron 2017 JCSM](https://pmc.ncbi.nlm.nih.gov/articles/PMC5263088/) · [Gavriloff 2018 PMID 29989248](https://pubmed.ncbi.nlm.nih.gov/29989248/) · [Draganich & Erdal 2014 PMID 24417326](https://pubmed.ncbi.nlm.nih.gov/24417326/) · [Jahrami 2024 PMID 39595886](https://pubmed.ncbi.nlm.nih.gov/39595886/) · [BOS 2025 PMID 41425191](https://pubmed.ncbi.nlm.nih.gov/41425191/) · [Perez 2019 NEJM](https://pubmed.ncbi.nlm.nih.gov/31722151/)

**APIs** — [Oura API v2](https://cloud.ouraring.com/v2/docs) · [Whoop Developer](https://developer.whoop.com/api/) · [Garmin Health API](https://developer.garmin.com/gc-developer-program/health-api/) · [Apple HealthKit](https://developer.apple.com/documentation/healthkit) · [Withings Developer](https://developer.withings.com/) · [Terra API](https://tryterra.co/)

---

### Note de méthode et limites
Le budget WebSearch (200 appels) a été épuisé en cours de tâche ; la seconde moitié de la recherche a été menée par récupération directe (PubMed, PMC, FDA, pages constructeurs, DuckDuckGo HTML). **Trois lacunes sont signalées plutôt que comblées par extrapolation** : (1) aucun essai de *sham readiness feedback* chez l'athlète n'existe ; (2) aucune validation indépendante des capteurs de température Apple/Whoop/Garmin/Ultrahuman, ni des scores Whoop Strain / Garmin Training Load ; (3) **les prix et la disponibilité France de Lingo, Stelo et FreeStyle Libre proviennent de sources secondaires et doivent être revérifiés** — Lingo et Stelo sont confirmés US (et UK pour Lingo), leur disponibilité officielle française n'a **pas** pu être établie. Par ailleurs, aucune position statement formelle de l'ADA contre le CGM « wellness » n'a été identifiée : le consensus critique existe dans la littérature, pas dans un document de société savante dédié.