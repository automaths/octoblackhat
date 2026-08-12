# Recherche quantified self biomarqueurs

*Rapport d'agent récupéré du transcript de la session b357e583 (2026-07-26), perdue au crash.*

# Quantified self & biomarqueurs — état de l'art 2024‑2026
## Rapport consolidé pour un profil : homme ~65 kg, végétarien, natation 4×/sem + musculation 5×/sem, sommeil biphasique ~6 h, travail intense

---

## 0. Statut de vérification — à lire en premier

Le budget de recherche web (200 requêtes) a été épuisé en cours de mission. Voici honnêtement ce qui est solide et ce qui ne l'est pas.

| Domaine | Statut |
|---|---|
| **1. Protocoles (Johnson, Attia, Huberman, Galpin)** | ✅ Sources primaires vérifiées. Le Foundational Fitness Protocol est la seule pièce vérifiée mot à mot |
| **2. Biomarqueurs sanguins** | ✅ Seuils et prix France vérifiés sur sources primaires. ⚠️ Lacune : protéines végétales/hypertrophie non traité |
| **3. Tracking continu (CGM, HRV, sommeil, température, SpO2)** | ✅ **Le domaine le mieux sourcé du rapport** — méta-analyses et études de validation primaires |
| **4. Performance physique** | ⚠️ **Le maillon faible.** Vérifié : Strength Level, normes VO2max, Mandsager 2018, CSS, prix France. **Non vérifié** : grip strength/PURE, erreurs types de composition corporelle, FFMI, vitesse de prise de masse |
| **5. Métriques cognitives** | ✅ Deux études lues en texte intégral (Van Dongen 2003, Basner 2011), reste sur abstracts |
| **6. Écosystème d'agrégation** | ✅ Docs développeur officielles vérifiées |

**Ce que je n'ai PAS pu vérifier et que je refuse de combler par des généralités** — liste explicite :
- L'étude PURE sur grip strength et mortalité (accès Lancet en 403) — le chiffre « −16 % de mortalité par 5 kg » circule partout mais je ne l'ai pas revérifié
- Les erreurs types réelles de DEXA vs BIA vs plis cutanés
- Le seuil FFMI ~25 et ses critiques
- La vitesse de prise de masse propre (0,25‑0,5 %/sem) — attribuée à Slater/Garthe/Aragon-Schoenfeld, non revérifiée
- Les besoins protéiques spécifiques de l'athlète végétarien (article ScienceDirect en 403, PubMed en captcha)
- Le papier de développement du MTDS (Main & Grove 2009), introuvable
- La validation psychométrique formelle de l'index de Hooper — mon constat repose sur une **absence** de résultats, ce qui est une preuve faible
- Les cibles chiffrées d'Attia pour l'homocystéine et l'oxLDL : **elles n'existent pas** dans ses publications accessibles, ne les lui attribuez pas
- Aucun *position statement* formel de l'ADA contre le CGM « wellness » n'existe : le consensus critique est dans la littérature, pas dans un document de société savante

---

## 1. Les trois résultats qui devraient gouverner tout le reste

**(a) Van Dongen 2003 — votre ressenti ne peut pas vous informer sur votre dette de sommeil.** RCT labo, n=48, randomisation à 4 h / 6 h / 8 h de temps au lit pendant **14 nuits**. À 6 h, les lapses au PVT et la mémoire de travail équivalent à **une nuit blanche complète**. Besoin de sommeil calculé : **8,16 ± 0,73 h/j**, avec un écart-type inter-individuel de la durée d'éveil critique de **3,58 h** — énorme.

Le point décisif : les échelles de somnolence (KSS, SSS) montent d'**environ 1 point seulement** sur 14 jours, et **ne distinguent même pas 6 h de 4 h** (F₁,₃₀=0,10, p=0,75). Citation : *« subjects either cannot reliably introspect with regard to their actual sleepiness levels »*. Aucune adaptation : la puissance delta en NREM est conservée pendant que la performance s'effondre — la théorie du « core sleep » à 6 h est explicitement réfutée. ([Sleep 26(2):117‑126](https://academic.oup.com/sleep/article-abstract/26/2/117/2709164), [PDF](https://www.highperformanceroutines.com/wp-content/uploads/2022/09/The-Cumulative-Cost-of-Additional-Wakefulness.pdf))

**(b) Saw, Main & Gastin 2016 — pour la charge d'entraînement, le subjectif bat l'objectif.** Revue systématique, 56 études : *« Subjective measures reflected acute and chronic training loads with superior sensitivity and consistency than objective measures »* et *« subjective and objective measures generally did not correlate »*. ([Br J Sports Med 50:281‑291](https://pubmed.ncbi.nlm.nih.gov/26423706/))

Les deux résultats sont vrais et portent sur des constructs différents. **Règle : subjectif pour la charge et la récupération, objectif (PVT) pour la dette de sommeil et la vigilance.**

**(c) Hedge 2018, le paradoxe de fiabilité.** Les tâches construites comme une *différence* entre conditions ont des ICC test-retest catastrophiques : **Stroop 0,60‑0,66 · flanker 0,40‑0,57 · Navon local 0,14 · Navon global 0,00**. Le mécanisme : soustraire deux conditions élimine le signal stable et ne laisse que du bruit. Le PVT y échappe (ICC > 0,8) car sa mesure est un score absolu. ([Behav Res Methods](https://pubmed.ncbi.nlm.nih.gov/28726177/))

---

## 2. Protocoles documentés

### 2.1 Bryan Johnson / Blueprint

Le chiffre « 33 537 biomarqueurs » est un **agrégat marketing cumulé**. La réalité : panel sanguin d'environ **108 biomarqueurs** tous les 3‑6 mois, dont ~70 pilotent réellement des décisions.

**Imagerie/fonctionnel** ([protocol.bryanjohnson.com](https://protocol.bryanjohnson.com/)) : IRM corps entier annuelle, échographies trimestrielles, DEXA, CGM permanent, génome complet one-shot, ophtalmo et dentiste annuels.

**Sommeil** : efficacité cible **>90 %**, FC de repos avant coucher **39 bpm**, coucher fixe 20h30.

**Horloges épigénétiques** : DunedinPACE revendiqué **0,64‑0,69** puis **0,48**. Test commercialisé « Speed of Aging » : **325 $**, âge biologique de **11 systèmes d'organes**.

**Protocole** : 2 250 kcal/j (restriction ~10 %), 130 g protéines, dernier repas à midi, **~111 pilules/jour**, 6 h d'exercice/semaine (3 force + 150 min zone 2 + 75 min vigoureux), sauna 93 °C × 20 min 7j/7, 10 000 lux au réveil.

**Coût** : >2 M$/an — dont **50 000‑100 000 $/an de tests**, **>1 M$/an d'interventions expérimentales**, équipe de 30+ médecins.

**Évolutions 2025‑2026** : **rapamycine retirée** (cicatrisation altérée, lipides et glucose dégradés) · ajout lithium faible dose et NDGA · NMN passé à 6j/7 · **février 2026 : « Immortals », 3 places à 1 M$/an** · juillet 2025, il déclare à Wired être *« so close to either shutting it down or selling it »*.

**La critique décisive** — Morgan Levine : le « 31 ans de vieillissement en moins » vient de multiplier 47 par 0,66. Or **DunedinPACE mesure un taux, pas des années**. L'extrapolation est invalide. ([nmn.com](https://www.nmn.com/news/longevity-expert-explains-how-bryan-johnson-has-not-reduced-his-pace-of-aging-by-31-years)) Ajoutez : erreur type des horloges de **±3‑5 ans**, et un papier 2025 comparant 14 horloges concluant qu'**il n'existe aucun gold standard** ([PMC12714307](https://pmc.ncbi.nlm.nih.gov/articles/PMC12714307/)).

**Transposable à <500 €/an** — et c'est **Johnson lui-même** qui le chiffre : **80‑90 % du bénéfice vient d'habitudes gratuites**. Horaires fixes, dernier repas 4 h avant le coucher, lumière du jour au réveil, chambre 18‑21 °C, 6 h d'exercice/semaine. Plus un panel sanguin annuel. **Le test épigénétique est le premier poste à sacrifier.**

### 2.2 Peter Attia — Centenarian Decathlon

Deux jeux de chiffres à ne pas confondre.

**Cibles à 80‑90 ans** (extraits des 18 items) : dead hang 30 s · farmer's carry 1 min à 25 % du poids de corps par main · équilibre unipodal 30 s yeux ouverts / 15 s fermés · hex bar deadlift = poids de corps × 5 · marcher 4,8 km en 60 min · **VO2max > 30 mL/kg/min** · gainage 60 s.

**Standards à 40 ans** (plus élevés, pour absorber le déclin) : farmer's carry 1 min = **poids de corps total** · dead hang **2 min** · wall sit **2 min** · hex bar DL = poids de corps × 5.
⚠️ Ces quatre chiffres viennent de transcriptions tierces concordantes (podcastnotes), les show notes d'Attia étant derrière abonnement.

**Zone 2** : *« la production métabolique la plus élevée soutenable en maintenant le lactate sous 2 mmol/L »* — bande **1,7‑2,0 mmol/L**. **4 séances/semaine de 45‑60 min**, soit 3‑4 h. Split **80 % Z2 / 20 % VO2max**. ([peterattiamd.com](https://peterattiamd.com/inigosanmillan2/))

**VO2max** : protocole **4×4 norvégien**. Objectif clinique : être dans la catégorie « élite » d'une classe d'âge inférieure d'une décennie ; **95e percentile** pour monter un escalier vivement à 75 ans.

**Minimum viable 3 h/semaine** : 60 min Z2 + 60 min force + 20‑30 min VO2max + 30‑40 min stabilité.

**DEXA** : métrique clé **ALMI**, objectif ≥90e percentile, idéalement >97e ; seuil de sécurité >75e.

**Panel** : ApoB **<60 mg/dL** (20‑40 si Lp(a) élevée) · Lp(a) <50 nmol/L **une fois dans la vie** · HbA1c **<5,5 %** · insuline à jeun **<8 µIU/mL** · HOMA-IR <1,0 · hsCRP <1,0 · TG <100 · ALT/AST <20 · vitamine D 40‑60 ng/mL · indice oméga‑3 >8 % · TSH 0,5‑2,5.
Doctrine : l'**OGTT avec insulinémie** est plus informatif que l'HbA1c seule — **l'hyperinsulinémie est le premier signe détectable** de dysfonction métabolique.

### 2.3 Huberman

**Foundational Fitness Protocol** (avec Galpin) — [PDF officiel](https://cdn.prod.website-files.com/64416928859cbdd1716d79ce/650e450994ef9ab775e16acf_Neural_Network_Newsletter_Foundational_Fitness_Protocol.pdf), **seule pièce vérifiée mot à mot** :

| J1 | Z2 >30 min, idéalement 60‑75. **Objectif 180‑200 min/sem** |
| J2 | Force jambes 50‑60 min |
| J3 | Sauna 20 min + froid 5 min, ×3‑5 |
| J4 | Force torse & **cou** |
| J5 | Cardio modéré 35 min à 75‑80 % |
| J6 | HIIT : 20‑60 s + 10 s repos × 8‑12 |
| J7 | Bras, cou, mollets |

Schedule A : 4‑8 reps, 3‑4 séries, **2‑4 min repos**. Schedule B : 8‑15 reps, 2‑3 séries, **~90 s**. Plafond 75 min.

**Toolkit sommeil** : lumière matinale 10/20/30‑60 min selon la couverture nuageuse · caféine **pas dans les 8‑10 h** avant le coucher · sieste **<90 min ou pas du tout** · chute de température de 1‑3 °C. Stack : magnésium thréonate 145 mg ou bisglycinate 200 mg · apigénine 50 mg · L‑théanine 100‑400 mg · glycine 2 g.

**Ce qui ne tient pas** : ashwagandha (données humaines contradictoires, méta-analyse sans effet sur la qualité de vie) · fausse controverse sur le fluor avec conflit d'intérêts commercial · erreurs d'immunologie factuelles · alignement des recommandations avec les sponsors. ([Slate](https://slate.com/technology/2024/03/andrew-huberman-huberman-lab-health-advice-podcast-debunk.html), [Rolling Stone](https://www.rollingstone.com/culture/culture-features/andrew-huberman-cannabis-misinformation-slammed-by-experts-1235016613/))

> **Bonne source de structure de protocole, mauvaise source de dosages et de revendications d'effet.**

### 2.4 Galpin — batterie annuelle

| Test | Minimum | Optimal |
|---|---|---|
| **Grip** | H **40 kg** | **60 kg**, **<10 % d'écart entre mains** |
| **Dead hang** | 30 s | **60 s+** |
| **Broad jump** | = votre taille | taille +30 cm |
| Saut vertical | 61 cm (<50 ans) | — |
| **Pompes** | 10 (<5 = déficit) | **25** |
| **FFMI (DEXA)** | **20** (alerte ≤17) | — |
| **VO2max** | **35** | **50+** |
| **Récupération FC** | **−30 bpm à 60 s** | −60 bpm à la minute suivante |

**Protocole** : toute la batterie **1×/an sur une semaine**, ordre imposé du moins au plus fatigant : composition corporelle (48 h de repos avant) → mouvement → force → puissance → endurance musculaire → anaérobie → VO2max → steady-state.

**Nutrition** : **1,6 g/kg/j** de protéines comme seuil, **40 g pré-sommeil** comme levier, le plafond de 20 g par prise est invalidé. Créatine 3‑20 g/j.
⚠️ **Aucune recommandation publiée de Galpin sur les athlètes végétariens n'a été trouvée.** Ne pas lui attribuer de position.

Sa doctrine : *« When you measure physiology, you always need to understand symptomology. You're working with humans, you're not working with blood markers. »*

---

## 3. Biomarqueurs sanguins — végétarien + sportif

### 3.1 Le tableau prioritaire

| Marqueur | « Normal » labo | **Cible optimale** | Fréq. | Note profil |
|---|---|---|---|---|
| **B12** | >150 pmol/L | **>360 pmol/L** chez le végétarien | 1×/an | ⚠️ Faux négatifs — voir 3.2 |
| **HoloTC** | — | **>35 pmol/L** | si B12 limite | **77 % des lacto-ovo et 92 % des végans en dessous** |
| **MMA** | — | **<271 nmol/L** | si B12 limite | 68 % / 83 % au-dessus |
| **Homocystéine** | <15 µmol/L | **<12**, idéal <9‑10 | 1×/an | 38 % / 67 % >12 |
| **Ferritine** | 30‑300 µg/L | **40‑90 µg/L** ; <40 dégrade la performance | **2×/an** | Homme végétarien ≈ **64** vs omnivore **115** |
| **Vitamine D** | >30 ng/mL | **40 ng/mL** (athlètes) | 1×/an, fin d'hiver | Supplémentation efficace **seulement si <30** |
| **Indice oméga‑3** | non dosé | **>8 %** | 1×/an | Voir 3.3 |
| **Zinc** | — | **>12 µmol/L** | 1×/an | **50 % des végans en dessous** |
| **ApoB** | <130 mg/dL | **<80**, idéal **<60** | 1×/an | −10 mg/dL ≈ −9 % risque CV |
| **Lp(a)** | <50 nmol/L | idem | **1× dans la vie** | Génétique, ~20 % de la population |
| **hs-CRP** | <3 mg/L | **<1**, optimal **<0,5** | 1×/an | ⚠️ Faussée par l'entraînement récent |
| **HbA1c** | <5,7 % | **<5,5 %** | 1×/an | |
| **Insuline à jeun** | <12 µIU/mL | **<8**, HOMA-IR **<1,0** | 1×/an | HOMA-IR élevé : RR mortalité 1,34 |
| **Testostérone** | 264‑916 ng/dL | tiers supérieur | 1×/an | **Toujours avec SHBG** |

### 3.2 Le piège B12 — le point le plus actionnable de cette section

Le dosage de B12 sérique classique produit des **faux négatifs** : il mesure la B12 totale, dont l'essentiel est liée à l'haptocorrine, biologiquement inactive. Un végétarien peut avoir une B12 « normale » et être en déficit fonctionnel.

**Protocole correct** : B12 + homocystéine en première intention → **holoTC et/ou MMA** si la B12 est entre 150 et 360 pmol/L. Les stades sont séquentiels : holoTC basse (stades I‑II) précède l'élévation de MMA et d'homocystéine (stade III). ([AJCN](https://ajcn.nutrition.org/article/S0002-9165(23)23846-0/fulltext), [comparaison des 4 marqueurs](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7017578/))

**Contrepoint rassurant** : chez 81 coureurs récréatifs (27 omnivores / 26 lacto-ovo / 28 végans), la B12 était adéquate chez ~80 % des trois groupes **grâce à la supplémentation**. ([PMC6566694](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6566694/))

### 3.3 Oméga‑3 — votre désavantage structurel

Sans poisson, l'indice est typiquement bas. **8 semaines d'huile d'algue à 800 mg DHA/j font passer des végans de 4,8 % à 8,4 %.** Dose pratique : **1 000‑1 500 mg/j d'EPA+DHA sous forme de triglycérides** (plus biodisponible que les esters éthyliques) pendant ≥12 semaines. Consortium FORCE, 17 cohortes : quartiles supérieurs = **15‑18 % de mortalité toutes causes en moins**.

Test : **OmegaQuant Omega‑3 Index Basic, 54,95 $**, goutte de sang séché à domicile, antenne européenne en Écosse. Plages : **≥8 % optimal, ~6 % intermédiaire, ≤4 % risque**. ([omegaquant.com](https://omegaquant.com/omega-3-index-basic/))

### 3.4 Créatine — supplémentez pour le muscle, pas pour le cerveau

Les végétariens ont une créatine musculaire et sérique plus basse (créatine cérébrale conservée). Sur le muscle : établi. **Sur la cognition, la promesse « les végétariens en bénéficient plus » ne tient pas** — le RCT le plus large (n=123, moitié végétariens) ne trouve **pas** de bénéfice supérieur. La méta-analyse 2024 (16 RCT, 492 participants) trouve des effets sur mémoire et vitesse de traitement mais **aucun sur la fonction cognitive globale ni l'exécutif**. ([BMC Medicine](https://link.springer.com/article/10.1186/s12916-023-03146-5), [critique systématique](https://www.sciencedirect.com/science/article/pii/S0166432824001384))

### 3.5 Coûts et accès en France — vérifié sur sources primaires

Sans ordonnance : légal, disponible, **non remboursé**. Avec ordonnance : 60 %.

| Offre | Contenu | Prix |
|---|---|---|
| **SYNLAB « Sportif confirmé »** ⭐ | 13 marqueurs : **ferritine, magnésium érythrocytaire, vitamine D, HOMA, CRPus, CPK, coenzyme Q10, SOD, glutathion peroxydase, zinc, sélénium, anticorps anti-LDL oxydés, LBP**. À jeun 12 h | **193 €** |
| SYNLAB « Check-up homme <50 ans » | Diabète, CV, fer, rénal, hépatique, inflammation | **34 €** |
| SYNLAB « Reprise du sport » | — | **53 €** |
| Cerballiance « Causes de fatigue » | — | **29 €** |
| Cerballiance « Équilibre alimentaire » | — | **45 €** |
| **Biogroup** bilans homme | 3 niveaux | **33‑89 €** |

([SYNLAB](https://www.synlab.fr/votre-sante/bilans-de-prevention-sans-ordonnance/), [Sportif confirmé](https://www.synlab.fr/votre-sante/bilans-de-prevention-sans-ordonnance/sportif-confirme/), [Cerballiance](https://www.cerballiance.fr/fr/prenez-soin-de-votre-sante-avec-nos-bilans-sans-ordonnance), [Biogroup](https://biogroup.fr/bilans-de-sante-sans-ordonnance/))

> **Le panel SYNLAB à 193 € couvre 5 de vos 6 marqueurs prioritaires.** Il lui manque **B12/homocystéine** et l'**indice oméga‑3**.

**Stratégie optimale ~250‑300 €/an** : SYNLAB Sportif confirmé (193 €) + B12/homocystéine (~25‑35 €) + OmegaQuant tous les 2 ans (~50 €) + ApoB, et Lp(a) une seule fois. Passer par votre médecin traitant pour une ordonnance rend remboursables les marqueurs à la nomenclature.

⚠️ **Méthodologie critique chez le sportif** (GSSI) : jamais après l'exercice ni après un repas ; les effets d'une séance persistent **plusieurs jours** ; la posture modifie l'hématocrite. **Même labo, même heure matinale, à jeun 12 h, ≥48 h après la dernière séance intense.** Sans ça, votre variabilité de mesure dépasse votre signal.

---

## 4. Tracking en continu — le domaine le mieux sourcé

### 4.1 CGM chez le non-diabétique : ce n'est pas une absence de preuve, c'est une réfutation

**Le coup décisif** : [Della Corte et al., *Am J Clin Nutr* 2026;124(1):101363, PMID 42177949](https://pubmed.ncbi.nlm.nih.gov/42177949/) — 382 adultes sains, 1 022 tests de référence + 1 116 tests alimentaires. La réponse individuelle = **réponse de référence de l'individu × IG moyen de l'aliment**. Erreur de prédiction **0,78 mmol/L < variabilité test-retest 1,02 mmol/L**. **~90 % des prédictions dans la plage test-retest.** Biais Bland-Altman **−0,01 mmol/L**.

> **C'est la réfutation directe du modèle ZOE / Levels / Signos.** « Votre riz vous fait spiker alors que le mien non » est largement du **bruit de mesure interprété comme signal**.

L'étude fondatrice des glucotypes ([Hall/Snyder 2018](https://journals.plos.org/plosbiology/article?id=10.1371/journal.pbio.2005143), n=57) n'a **jamais eu de validation prospective** en 8 ans.

**Méta-analyse la plus complète** ([Wilczek 2025, *Sensors*](https://pmc.ncbi.nlm.nih.gov/articles/PMC11722592/), 32 études) : *« Only one study dealt with outcome measures »*. Valeurs normatives chez le sain : glucose moyen 83,7‑124,5 mg/dL, CV 14,0‑26,7 %, TIR 71,1‑99,5 %. Avertissement explicite : *« Stress or distress regarding constantly available data might negatively influence healthy eating and exercise behavior. »*

**Machine à faux positifs** : [Shilo 2024, *Nat Med*](https://pubmed.ncbi.nlm.nih.gov/38589602/), n=8 315 — **40 % des sujets « normaux » sur mesure unique seraient reclassés en prédiabète** sur mesures séquentielles, purement par variabilité biologique. Et [Spartano 2026](https://pubmed.ncbi.nlm.nih.gov/39936548/) : **forte discordance entre experts** sur les mêmes tracés — **aucun référentiel d'interprétation n'existe**.

**Pendant l'effort — invalide** :

| Étude | Résultat |
|---|---|
| [Bauhaus 2023](https://pubmed.ncbi.nlm.nih.gov/37568982/) | **MARD 8 % à jeun → 22 % effort modéré**. *« Not recommended in healthy athletes »* |
| [Skroce 2025](https://pubmed.ncbi.nlm.nih.gov/39494612/) | **LoA −26 à +27 mg/dL** ; **r=0,15** capillaire↔CGM |
| [Matzka 2024](https://pubmed.ncbi.nlm.nih.gov/39037631/) | **Squat lourd** : biais **−7,95 à −17,83 mg/dL** ← votre cas exact |

**Prix France** : FreeStyle Libre 3 ≈ **59,90 €/capteur (14 j) → ~1 440 €/an**, 0 € de remboursement pour vous. Export LibreView CSV/PDF, **pas d'API publique**. Lingo : disponibilité France **non établie**. Stelo : **US uniquement**.

> **Verdict : le plus mauvais investissement du dossier pour vous.** Au mieux, un port unique de 14 jours en N-of-1, puis arrêter. Votre HOMA-IR annuel (déjà dans le panel à 193 €) donne l'essentiel.

### 4.2 HRV — bon marqueur d'adaptation long terme, mauvais outil de décision quotidienne

**Nocturne vs matinale : équivalentes.** [Mishica 2022](https://pubmed.ncbi.nlm.nih.gov/34986202/) — **RMSSD matin↔nuit r=0,895 et 0,878**. La matinale a une variabilité intra-hebdomadaire de **13,4 % vs 6,8 %** pour la nocturne.

**Le chiffre décisif** : [Plews 2014](https://pubmed.ncbi.nlm.nih.gov/24334285/) — corrélation HRV↔performance **−0,02 avec 1 jour**, **−0,28 avec 7 jours**. Plateau dès **3‑4 jours** (r²=0,92‑0,97).

> **Une mesure isolée porte une corrélation de −0,02. C'est zéro.** Bonne nouvelle : **3 mesures valides/semaine suffisent.**

**HRV-guided training** — [Manresa-Rocamora 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC8507742/), 8 études, n=199 :

| Outcome | SMD+ | p |
|---|---|---|
| V̇O2max | 0,13 | **0,30 NS** |
| **Performance d'endurance** | 0,20 | **0,18 NS** |
| **RMSSD debout** | **0,50** | ✅ significatif |

> **Le HRV-guided training améliore la HRV. Pas la performance.**

Et [Roete 2021](https://pubmed.ncbi.nlm.nih.gov/34108275/) classe explicitement **V̇O2max et VFC comme NON fiables** pour le surmenage. Les marqueurs fiables : **puissance maximale, FC, RPE, DALDA**.

**Protocole** : **lnRMSSD**, moyenne mobile 7 j, SWC ≈ 0,5 × SD inter-journalière, décision sur la moyenne jamais sur le jour, **toujours croisé avec la FC de repos** (saturation parasympathique — hausses **et** baisses signalent une adaptation négative, [Plews 2013](https://pubmed.ncbi.nlm.nih.gov/23852425/)). Vous nagez 4×/sem : vous êtes candidat à la saturation.

**Matériel** : **Polar H10 — concordance ≥0,99 vs ECG, MAPE <1 %** ([Blalock 2026](https://pubmed.ncbi.nlm.nih.gov/42275859/)), ~90 €.

### 4.3 Charge d'entraînement

**sRPE = RPE × durée chronométrée**, 10‑30 min post-séance, **seul** (la présence de pairs augmente le score). Méta-analyse : **r=0,74** vs charge FC ; **CR‑100 (r=0,80) > CR‑10 (r=0,69)**. ICC 0,88 en musculation.

**ACWR : mort.** [Impellizzeri 2021](https://europepmc.org/article/MED/33151481) — **remplacer le dénominateur chronique par un dénominateur aléatoire produit des associations similaires**. [Wang 2025, JSAMS](https://europepmc.org/article/MED/39490317), 115 821 player-trials : RR **1,62** (×2), **1,91** (×3), **2,35** (×5) — *« no sweet spots »*, **relation monotone, pas en U**. [Wang 2026](https://europepmc.org/article/MED/40518591) : la bonne fenêtre chronique est **~5 mois, pas 28 jours**. La courbe en U de Gabbett 2016 est **une illustration conceptuelle**, republiée ≥7 fois comme si elle était validée.

**TSS / CTL / ATL / TSB : statistiquement cassés.** [Marchal 2025, *Sci Rep*](https://europepmc.org/article/MED/39881202) — modèle de Banister **mal conditionné**, **paramètres fitness et fatigue non identifiables**, **l'ajout de la fatigue n'améliore pas la prédiction (p > 0,40)**. Idem **Whoop Strain, Garmin Training Load, Polar Cardio Load** : aucune validation par les pairs.

**Ce qui survit en musculation** : [Pelland 2026, *Sports Med*, PMID 41343037](https://pubmed.ncbi.nlm.nih.gov/41343037/), méta-régression bayésienne, 67 études, n=2 058 — **probabilité postérieure que la pente du volume dépasse zéro = 100 %** pour hypertrophie ET force. **Le nombre de séries dures par groupe musculaire par semaine est la métrique de dose la mieux étayée.**

⚠️ **Deux compteurs séparés** : sRPE↔TRIMP r=0,49, sRPE↔charge biomécanique r=0,25. **N'additionnez jamais UA-natation et UA-musculation.**

### 4.4 Température

**Capteur CORE/greenTEG (289 €) : invalidé par 5 études indépendantes**, dont une en sommeil ([Xie 2026](https://pubmed.ncbi.nlm.nih.gov/42086019/) : **49,5 % (H) et 65,7 % (F) des observations hors limites d'agrément** après correction de l'autocorrélation). [Verdel 2021](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8434645/) : *« Results do not support the claim. »*

> ⚠️ **Point méthodologique qui dépasse la température** : le Bland-Altman ponctuel viole l'indépendance sur des séries autocorrélées. **La quasi-totalité des validations de wearables publiées surestime l'accord.**

**Seul usage documenté** : détection d'infection ~3 j en avance, mais **Se 82 % / Sp 63 %** ([Mason 2022, n=63 153](https://www.nature.com/articles/s41598-022-07314-0)) → **37 % de faux positifs, potentiellement >100 alertes/an**.

⚠️ **Spécifique à vous** : Oura, Whoop et Apple calculent la déviation sur **une fenêtre de sommeil unique**. Un rythme biphasique **dégrade mécaniquement la baseline**. **Aucune validation en sommeil biphasique publiée.**

### 4.5 SpO2 — et la seule exception du dossier

Dépistage d'apnée par oxymétrie grand public : **Se 93 %, Sp 63 %** ([da Silva Dantas 2025](https://pubmed.ncbi.nlm.nih.gov/40749523/)). À votre probabilité pré-test (IMC ~20,5, athlète, STOP-BANG 0‑1 → prévalence 1‑3 %) : **VPP 2,5‑7,2 %**, soit **~95 % de faux positifs**.

**Mais la notification apnée Apple Watch n'utilise pas la SpO2** (accéléromètre seul) — [FDA 510(k) K240929](https://www.accessdata.fda.gov/cdrh_docs/pdf24/K240929.pdf), n=4 702 + 1 448 :

| | Résultat |
|---|---|
| **Spécificité globale** | **98,5 %** |
| Spécificité « normal » | **100,0 %** (543/543) |
| Sensibilité sévère | 89,1 % |
| Sensibilité modéré | **43,4 %** ⚠️ |
| **VPP chez vous** | **31‑58 %** |

> **Le seul dispositif du dossier au ratio bénéfice/bruit positif** : coût marginal nul, **silencieux par défaut**, fenêtre 30 j non glissante. **Mais il rate 56,6 % des apnées modérées.**
> ✅ Le litige Apple×Masimo n'a **jamais** eu d'effet en France/UE. Clos par l'ITC le 19 mars 2026.

### 4.6 Sommeil — validation des wearables

Cadre de référence, Sleep Research Society ([de Zambotti 2024](https://academic.oup.com/sleep/article/47/4/zsad325/7501518)) : les stades sont corrects *« about 50 %–70 % of the time »* ; *« algorithms are often undisclosed »*.

**Head-to-head sans financement industriel** ([Schyvens 2025](https://academic.oup.com/sleepadvances/article/6/2/zpaf021/8090472), n=62) :

| Appareil | Spéc. éveil | κ | Biais N3 |
|---|---|---|---|
| Apple Watch S8 | 52,2 % | 0,53 | −25,2 min (MAPE 161 %) |
| Whoop 4.0 | 40,1 % | 0,37 | +31,5 min |
| **Garmin Vivosmart 4** | **29,4 %** | **0,21** | +44,4 min, WASO MAPE **1 217 %** |

**40‑54 % des époques d'ÉVEIL sont classées « sommeil léger » par tous les appareils.**

⚠️ **Aucune validation PSG peer-reviewed pour Oura Ring 4 ni Whoop 5.0** en juillet 2026.
✅ **Chez les jeunes adultes, tous les biais sont non significatifs** (les dérives massives concernent les seniors).
⚠️ **Mais les erreurs augmentent *« drastically in atypical nights characterised by fragmented, restricted, or extended sleep »*. Aucune validation PSG d'un schéma biphasique adulte n'existe.**

| Métrique | Verdict |
|---|---|
| Timing, régularité | ✅ **FIABLE** |
| TST moyenné ≥7 nuits | ✅ **FIABLE** |
| FC de repos nocturne | ✅ **FIABLE** |
| HRV nocturne (tendance) | ✅ **UTILISABLE** |
| WASO, latence | ❌ **QUASI-BRUIT** |
| **Minutes de sommeil profond, % REM** | ❌ **BRUIT** |
| **Sleep score / Readiness / Recovery** | ❌ **NON VALIDÉ**, algorithmes non divulgués |

### 4.7 Votre sommeil biphasique à 6 h — la réponse

**[Mollicone, Van Dongen, Dinges 2008 (NASA)](https://pmc.ncbi.nlm.nih.gov/articles/PMC2633932/)**, n=90, **18 régimes** : *« Reductions in total daily sleep result in a near-linear accumulation of impairment **regardless of whether sleep is scheduled as a consolidated nocturnal sleep period or split into a nocturnal anchor sleep period and a diurnal nap**. »*

- **À 8 h de total : split ≈ continu** ([Lo 2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC8061132/))
- **À 6‑6,5 h : les deux restent dégradés** ([Lo 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6519912/) — le split fait mieux sur les lapses, mais **les deux restent sous un groupe à 9 h**, et **la glycémie à l'OGTT monte davantage en split**)

⚠️ **Le contresens Wehr** : le biphasique « ancestral » survient avec **10,6 h de sommeil et 14 h au lit**. C'est un biphasique **d'extension**. L'invoquer pour légitimer 6 h fractionnées est un contresens.

**Les coûts chiffrés** :
- **Testostérone** : [Leproult & Van Cauter 2011, JAMA](https://pmc.ncbi.nlm.nih.gov/articles/PMC4445839/) — 8 nuits à 5 h : **−10,3 % en diurne, −13,4 % l'après-midi**, soit **10‑15 ans de vieillissement**. Vigueur POMS 28→19.
- **Performance** : [Craven 2022, *Sports Medicine*](https://pmc.ncbi.nlm.nih.gov/articles/PMC9584849/), 227 outcomes — **−7,56 %** à ≤6 h/24 h, **~0,4 % par heure d'éveil avant l'effort**, effets **les plus constants l'après-midi**, et surtout *« consistent negative effects only observed with deprivation and **late-restriction** protocols »*.

> **Si votre 6 h vient d'un réveil très précoce, c'est le pattern le plus délétère.** Un entraînement à 18h après un lever à 5h (13 h d'éveil) coûte ~5,2 % vs le même à 10h.

**⭐ Le résultat le plus encourageant du dossier** — [Saner 2020, *J Physiol*](https://pmc.ncbi.nlm.nih.gov/articles/PMC7217042/) / [2021, *Mol Metab*](https://pmc.ncbi.nlm.nih.gov/articles/PMC7704425/), avec biopsies :

| Groupe | Synthèse protéique myofibrillaire (%/j) |
|---|---|
| Sommeil normal 8 h | 1,53 |
| **Restriction 4 h** | **1,24 (−19 %)** |
| **Restriction 4 h + HIIE** | **1,61 — restauration complète** |

Tolérance au glucose et respiration mitochondriale : **abolies par la restriction, entièrement préservées avec l'exercice**.

> **Vos 9 séances/semaine vous protègent — mais uniquement sur les axes musculaire et métabolique. Aucune preuve que l'exercice protège la testostérone, la vigilance ou le risque de blessure.**

**La sieste ne rachète pas** : méta-analyse GRADE, 35 études, n=489 athlètes — après sommeil normal elle améliore humeur, fatigue, RPE. **Mais après privation** — votre cas — *« there were NO significant effects of napping on sleepiness and fatigue »*. Et [Faraut 2015](https://pubmed.ncbi.nlm.nih.gov/25668196/) : la sieste **réduit le rebond de sommeil lent profond**. ✅ Ni 25 ni 90 min ne dégradent la nuit suivante **si terminée avant 15h00**.

**Vrais courts dormeurs** : DEC2/BHLHE41, ADRB1 A187V, NPSR1, SIK3 — **prévalence <1 %**, quelques dizaines de familles mondialement. **La seule façon de savoir est un test objectif sérié (PVT) ou un séquençage. Pas l'introspection.**

### 4.8 Le levier que personne ne track — probablement votre vrai sujet

[Lundstrom, De Souza, Williams 2025, n=26 nageurs élite](https://pmc.ncbi.nlm.nih.gov/articles/PMC12646829/) : durée de sommeil ↔ strain **R=−0,78** ; **la durée de sommeil prédit la performance au 200 yd, R²=0,881** ; **le % de SWS aussi, R²=0,883**.

[Disponibilité énergétique & sommeil 2026, mêmes nageurs](https://pmc.ncbi.nlm.nih.gov/articles/PMC13142186/) : **69 % ont une disponibilité énergétique (EA) sous-optimale** ; **EA prédit le SWS (R²=0,448) et le REM (R²=0,425)** ; *« higher EA was associated with greater REM and SWS durations, and with **lower sleep debt** »*.

> ⭐ **Un régime végétarien à densité énergétique plus faible, chez un homme de 65 kg s'entraînant 9×/semaine, est un facteur de risque direct de faible disponibilité énergétique — laquelle dégrade le SWS et le REM et amplifie la dette de sommeil.** Mécanisme **indépendant** de votre biphasie, qui **se combine à elle**.
>
> Et le détecteur n'est pas hormonal : [Kuikman 2022](https://pubmed.ncbi.nlm.nih.gov/35819582/) — en sous-performance, ce qui bouge c'est **masse grasse (d=−0,29), métabolisme de repos (d=−0,63), leptine (d=−0,72)** ; **cortisol et testostérone INCHANGÉS**. **C'est le poids hebdomadaire à jeun.**

### 4.9 Orthosomnie

[Gavriloff 2018, RCT n=63](https://pubmed.ncbi.nlm.nih.gov/29989248/) — feedback actigraphique **entièrement factice** : cognition alerte dégradée **d=0,79**, somnolence/fatigue **d=0,55**. Aucun effet sur le PVT objectif.

> **Un chiffre inventé suffit à fabriquer une expérience subjective de fatigue.** Confirmé par [Draganich & Erdal 2014, n=164](https://pubmed.ncbi.nlm.nih.gov/24417326/).

Prévalence **3,0 % à 14,0 %** ([Jahrami 2024, n=523](https://pubmed.ncbi.nlm.nih.gov/39595886/)). Instrument validé : Bergen Orthosomnia Scale.

> ⚠️ **Votre risque est maximal** : avec 6 h biphasiques — un rythme que **tous les algorithmes pénalisent par construction** — vous recevrez des scores **chroniquement mauvais pour une raison purement algorithmique**, alors que la validité de ces appareils s'effondre précisément sur les nuits fragmentées.

**Mitigation la mieux étayée : masquer les scores composites** et ne regarder que les signaux bruts actionnables.

---

## 5. Performance physique ⚠️ section la moins vérifiée

### 5.1 VO2max — le gradient de mortalité le plus fort du dossier

✅ **Vérifié** — [Mandsager et al. 2018, JAMA Netw Open](https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2707428), **122 007 patients**, suivi médian 8,4 ans, 13 637 décès :

| Comparaison | HR |
|---|---|
| **Elite vs Low** | **0,20** (0,16‑0,24) — **−80 % de mortalité** |
| Elite vs High | 0,77 (0,63‑0,95) |
| *Référence : diabète* | *1,40* |
| *Référence : tabagisme* | *1,41* |

**Le risque associé à une faible condition cardiorespiratoire est comparable ou supérieur aux facteurs de risque cliniques traditionnels. Et il n'y a pas de plateau.**

✅ Normes hommes 30‑39 ans : moyenne ~40‑43, **bon 49‑56**, excellent >57 ([topendsports](https://www.topendsports.com/testing/norms/vo2max.htm) — normes agrégées, sources multiples).
✅ Élite : cyclisme 97,5 (record) · ski de fond 96,0 · ultra-trail 92,0. Endurance masculine de classe mondiale : **>80**.

⚠️ **Non vérifié** : l'erreur type des estimations Garmin/Firstbeat et Apple. Elles restent utilisables **en tendance sur soi**, ce qui est l'usage qui compte.

### 5.2 Force relative

✅ **Vérifié** — [Strength Level](https://strengthlevel.com/strength-standards/male/kg), homme de **65 kg** :

| Exercice | Novice | Intermediate | Advanced | **Elite** |
|---|---|---|---|---|
| **Bench** | 59 (0,91×) | 79 (1,22×) | 102 (1,57×) | **128 (1,97×)** |
| **Squat** | 79 (1,22×) | 107 (1,65×) | 139 (2,14×) | **174 (2,68×)** |
| **Deadlift** | 95 (1,46×) | 127 (1,95×) | 164 (2,52×) | **204 (3,14×)** |
| **OHP** | 35 (0,54×) | 50 (0,77×) | 67 (1,03×) | **85 (1,31×)** |

⚠️ Base de lifts auto-déclarés — les catégories hautes sont probablement optimistes. Et à 65 kg vos **ratios** seront mécaniquement flatteurs (la force croît en puissance ~2/3 de la masse — d'où les formules Wilks/DOTS/IPF GL). **Ne confondez pas un bon ratio avec un bon niveau absolu.**

**Repère croisé** : le hex bar deadlift d'Attia (poids de corps × 5 reps, ~65 kg) est très en deçà du niveau Novice en 1RM. **Les standards d'Attia sont des planchers de sécurité longévité, pas des objectifs de performance.**

### 5.3 Grip strength

✅ **Cible Galpin vérifiée** : min **40 kg**, optimal **60 kg**, **<10 % d'écart entre mains**.
⚠️ **Non vérifié** : l'étude PURE et le chiffre « −16 % de mortalité par 5 kg » (accès Lancet en 403). Le lien grip↔mortalité est très largement admis, mais je ne peux pas vous le sourcer ici.
Matériel : Camry EH101 ~25‑30 € suffisant pour du longitudinal (Jamar hydraulique 250‑400 € = gold standard clinique). Protocole : assis, coude à 90°, 3 essais par main, retenir le meilleur.

### 5.4 Composition corporelle ⚠️ entièrement non revérifié

Les erreurs types que j'avais avancées (DEXA ~1‑2 %, BIA multifréquence ~3‑4 %, BIA grand public ~5‑8 %) **n'ont pas pu être revérifiées**. L'ordre de la hiérarchie est solide ; les chiffres précis sont à confirmer.

Ce qui reste sûr méthodologiquement : **ne comparez jamais une valeur DEXA à une valeur BIA**. Choisissez une méthode et gardez-la. Pour la BIA domestique : même heure, à jeun, après miction, avant entraînement — sinon vous mesurez votre hydratation.

**FFMI** = masse maigre (kg) / taille². Cible Galpin **≥20**, alerte ≤17. ⚠️ Le seuil de « limite naturelle » à ~25 (Kouri 1995) et ses critiques **n'ont pas pu être vérifiés** — à traiter comme un ordre de grandeur, pas un plafond biologique.

**Prise de masse propre** : ⚠️ le chiffre **0,25‑0,5 % du poids de corps/semaine** (soit 165‑325 g/sem pour vous) est celui qui circule dans la littérature de nutrition sportive, **non revérifié cette session**.

⚠️ **Protéines** : je n'ai **pas** pu établir de recommandation sourcée spécifique à l'athlète végétarien. Le repère général de Galpin est 1,6 g/kg/j (≈104 g pour vous). L'argument qualitatif (score leucine plus bas, digestibilité moindre des protéines végétales) justifie probablement de viser plus haut, **mais je n'ai pas de source pour vous donner un chiffre**.

### 5.5 Natation

✅ **Vérifié** — [Scott, Burden, Dekerle 2024, PMID 38380294](https://europepmc.org/article/MED/38380294), n=32 nageurs nationaux :
- **CSS = (400 − 200) / (t₄₀₀ − t₂₀₀)** en m/s
- **Erreur typique ≤0,04 m/s, CV < 4 % — fiable pour les 4 nages**
- ⚠️ **D' : CV 13‑45 % — NON fiable, à ignorer**
- **CSS ≈ MLSS** (validité physiologique établie)

[Piatrikova 2020](https://pubmed.ncbi.nlm.nih.gov/31991399/), 15 semaines de HIIT prescrit par CSS : **CSS +5,4 %**, records personnels **−1,2 à −1,6 %**, **avec 25 % de volume en moins**.

⚠️ **Barry 2021, méta-analyse 15 études** : *« There was no evidence of an association between training load and pain »* en natation. **Suivre la charge ne protégera pas votre épaule.**

SWOLF = temps + coups de bras : ⚠️ mélange vitesse et économie, on l'améliore en nageant plus lentement. À vitesse constante uniquement.

---

## 6. Métriques cognitives et subjectives

### 6.1 PVT — la recommandation la plus forte du rapport pour vous

Parce que vous dormez 6 h et que Van Dongen démontre que votre ressenti ne peut pas vous informer.

**Pourquoi le PVT** — citation de [Basner 2011](https://pubmed.ncbi.nlm.nih.gov/22025811/) : *« An advantage of the PVT over nearly all other cognitive tests is that it is virtually unaffected by either aptitude or learning — that is, PVT performance does not improve as a function of repeated administration. The test has high reliability, with intra-class correlations above 0.8. »*

**Protocole PVT-B (3 min)** — validé sur **1 656 paires de tests**, n=74 ([PDF UPenn](https://www.med.upenn.edu/uep/assets/user-content/documents/Basner2011-ValidityandsensitivityofabriefPVT.pdf)) :
- Durée **3 min**, ISI aléatoire **2‑4 s**
- **Primaire : mean 1/RT** (d>0,8 conservé en privation totale ET chronique)
- Secondaires : **slowest 10 % 1/RT**, **lapses seuil 355 ms** ⚠️ **pas 500 ms** (sur 3 min, 500 ms perd sa sensibilité)
- **À jeter : fastest 10 % RT** (−67,8 % de taille d'effet en restriction chronique)

| Outil | Validation | Verdict |
|---|---|---|
| **[PC-PVT 2.0](https://pcpvt.bhsai.org)** | **Latence caractérisée sur 44 configs PC ; 15 configs <10 ms** | **Meilleur choix, le seul dont la précision temporelle est publiée** |
| **[PsyToolkit PVT-B](https://www.psytoolkit.org/experiment-library/pvtb.html)** | Implémente Basner 2011 ; normes **mean 1/RT = 4,51 ± 0,42** | **Le plus intégrable dans votre stack** (code téléchargeable) |
| **[2B-Alert](https://pubmed.ncbi.nlm.nih.gov/30033688/)** | Apprentissage bayésien de **votre** profil après **12 PVT** | Esprit N-of-1 |
| Apps « Reaction Time » du store | Aucune | **Bruit** |

**Protocole** : **même heure chaque jour** (le PVT est massivement circadien — l'amplitude circadienne dépasse l'effet d'une nuit courte), même appareil, même position. **2 semaines de baseline** avant toute inférence.

### 6.2 Échelles subjectives

| Instrument | Durée | Cadence | Verdict |
|---|---|---|---|
| **KSS** (1 item, 1‑9) | 5 s | Quotidien | ✅ Validée vs EEG/EOG. **Mais sature en chronique** — pour le circadien, pas la dette |
| **5 items Hooper** | 20 s | Quotidien | ✅ Sensible au changement (dégradation max à J3 d'une surcharge, récup en 14 j) et corrélé au sRPE (p=0,001). ⚠️ **Aucune validation psychométrique formelle trouvée** — n'agir que sur des mouvements ≥2‑3 jours |
| **sRPE** (CR‑10 × min) | 10 s | Chaque séance, ≥30 min après | ✅ Le meilleur rapport signal/effort du dossier |
| **BRUMS** (24 items) | 1 min | Hebdo | ✅ α>0,70 largement validé. Pattern vigueur↓/fatigue↑ = overreaching |
| **Flow Short Scale** (10 items) | 30 s | Post-session | ✅ Le seul instrument de « focus » recommandable. ⚠️ Convergence entre échelles de flow faible (r=.28‑.39) |
| **PSQI** | — | **Mensuel** | ✅ ICC 0,987. **MCID = 3 pts** — 2 points est du bruit |
| PSS‑10 | — | Mensuel | ✅ |
| PHQ‑9 / GAD‑7 | — | Trimestriel | Filet de sécurité. MCID 5 et 4. Effet plancher chez un sujet sain |
| ESS | — | **Trimestriel max** | Dépistage clinique. **Bruit si passé souvent** |
| RESTQ-Sport (76 items) | — | 2‑3×/an | Excellent, intenable en routine |

### 6.3 À jeter

- **Stroop, flanker, Navon, SNARC** en quotidien (ICC 0,00‑0,66). À votre niveau de perturbation, les IC chevauchent zéro.
- **Brain training comme instrument de mesure** ([Owen 2010, Nature](https://pubmed.ncbi.nlm.nih.gov/20407435/)) : **si un test s'améliore avec la pratique, il est inutilisable en longitudinal**.
- **La HRV comme prédicteur de performance cognitive.** Aucun support probant. **C'est le mythe le plus répandu du quantified self.**

### 6.4 Votre Pomodoro n'est pas validé

Trois études, résultats **divergents** :
1. [Biwer 2023](https://pubmed.ncbi.nlm.nih.gov/36859717/) — bénéfices sur l'humeur et l'efficience. **Favorable.**
2. [Smits, Wenzel & de Bruin 2025](https://pubmed.ncbi.nlm.nih.gov/40723645/) — les pauses Pomodoro produisent une **montée plus rapide de la fatigue** et une **baisse plus rapide de la motivation** vs pauses auto-régulées. **Défavorable.**
3. [Ogut 2025](https://pubmed.ncbi.nlm.nih.gov/41107936/) — 3 RCT en pédagogie médicale, ~20 % de fatigue en moins. **Favorable, base étroite.**

> **Deux études du même laboratoire trouvent des résultats opposés.** Votre compteur de Pomodoros est un **bon proxy de temps de travail, un mauvais proxy de qualité**, et le protocole 25/5 n'a pas de base probante.

### 6.5 Méthodologie N-of-1 — les quatre pièges chiffrés

**(a) Autocorrélation.** [Linden 2026](https://pubmed.ncbi.nlm.nih.gov/40662481/) : **les études à 10 périodes produisent systématiquement des estimations non fiables**. → **60+ jours par phase**, AR(1) dans un modèle mixte.

**(b) Randomisation.** Crossover randomisé sur soi-même, blocs A‑B, washout. Analyse bayésienne recommandée.

**(c) Tests multiples.** Avec 30 variables : **435 corrélations possibles**, dont **~22 « significatives » par pur hasard** à α=0,05. Parade n°1 : **pré-enregistrer une hypothèse unique avant de regarder les données.**

**(d) Puissance.** Avec ICC 0,8 : effets **moyens à grands (d≥0,5) détectables en 8‑12 semaines**. Vous ne détecterez **jamais** un d=0,15 (exercice aigu sur la cognition). **Choisissez des interventions dont vous attendez un gros effet.**

Standard : **CENT 2015** ([BMJ](https://pubmed.ncbi.nlm.nih.gov/25976398/)).
Validation de l'approche : [Schwarz 2026, *Sleep*](https://pubmed.ncbi.nlm.nih.gov/41091823/), 21 jours, N=326 — dormir moins que **sa propre moyenne** (p<.001) prédit une moins bonne vitesse de traitement le lendemain.

---

## 7. Écosystème d'agrégation

### 7.1 Apple Health

**Aucune API cloud. HealthKit n'existe pas sur macOS.** Tout passe par l'iPhone.

| Voie | Coût | Effort | Verdict |
|---|---|---|---|
| Export XML natif | 0 € | Faible | **200 Mo‑2 Go** → parseur **streaming** (`quick-xml`). Backfill uniquement |
| **[Health Auto Export](https://help.healthyapps.dev/en/health-auto-export/automations/rest-api/)** ⭐ | ~25 €/an | **1‑2 jours** | **POST HTTP JSON vers n'importe quel endpoint**, 150+ métriques. **La voie royale** |
| App Swift HealthKit | 0 € | Élevé | Compte dev gratuit suffit, mais re-signature tous les 7 jours |
| `healthdb_secure.sqlite` | 0 € | Très élevé | Backups chiffrés seulement, schéma non documenté. **Dernier recours** |

⚠️ Limites iOS : données inaccessibles téléphone verrouillé, background limité (~30 s/tâche). Sync plusieurs fois/jour, **pas de temps réel**.

### 7.2 Google Health Connect

**Google Fit APIs fermées aux inscriptions depuis mai 2024, support jusqu'à fin 2026.** Health Connect est **100 % on-device, PAS de cloud API**. Pour exporter : mini-app Kotlin avec **change tokens** + WorkManager ([pattern officiel](https://developer.android.com/health-and-fitness/health-connect/sync-data)), ou export ZIP planifié. 0 €.

### 7.3 APIs constructeurs

| Fournisseur | Accès particulier | Coût |
|---|---|---|
| **Polar AccessLink v4** ⭐ | **Ouverte, self-serve, immédiate** | **0 €** |
| **Whoop API v2** ⭐ | **Ouverte**, 100 req/min, 10 000/j, webhooks | 0 € |
| **Withings** ⭐ | **Ouverte**, 120 req/min. ⚠️ Refresh tokens à usage unique | 0 € |
| **Oura v2** | ⚠️ **PAT dépréciés déc. 2025 → OAuth2 obligatoire** | 0 € |
| **Garmin** | ⚠️ **« Enterprise use » officiellement** | 0 € si accepté |
| **Suunto** | ❌ *« We currently don't offer the API access for personal use »* | — |
| **Fitbit** | ⚠️ **Legacy décommissionnée sept. 2026** → [Google Health API](https://developers.google.com/health) | 0 € |
| **Strava** | ⚠️ **Abonnement payant requis depuis juin 2026** (~11,99 $/mois) ; **interdiction d'entraîner des modèles IA** | ~144 $/an |

**Garmin sans API officielle** :
- ⚠️ **[garth](https://github.com/matin/garth) DÉPRÉCIÉ depuis mars 2026** (fingerprinting TLS Cloudflare)
- **[python-garminconnect](https://github.com/cyberjunky/python-garminconnect) a survécu** via `curl_cffi` — course aux armements, ToS discutables
- **[GarminDB](https://github.com/tcgoetz/GarminDB)** stocke en SQLite, même dépendance d'auth
- ⭐ **Voie robuste : copie USB des `.FIT`** (`/GARMIN/Activity/`, `/GARMIN/Monitor/`). Zéro risque.

### 7.4 Open source

**[Gadgetbridge](https://gadgetbridge.org)** (F-Droid) : zéro cloud, **auto-export SQLite** directement lisible par `rusqlite`. Combo : auto-export → Syncthing → Mac.
**[openScale](https://github.com/oliexdev/openScale)** : balances BIA, export CSV.
**Agrégateurs commerciaux à écarter** : Terra **399‑499 $/mois**, Junction min. **300 $/mois**, Spike 99‑189 $/mois.

### 7.5 Rust / Tauri

`fitparser` · `quick-xml` (export.xml de 1 Go) · `rusqlite` · `axum` (webhooks) · `oauth2` · `gpx`

**Architecture cible** : backend Rust Tauri = serveur d'ingestion axum + parseurs + clients OAuth2, convergeant vers un schéma SQLite inspiré d'**[Open mHealth](https://www.openmhealth.org/documentation/#/schema-docs/schema-library)** (standard IEEE 1752.1) : `(début, fin, type, valeur, unité, source, device)`. **Exactement la forme qu'il faut pour joindre avec vos Pomodoros par fenêtre temporelle.**

**Chemin le plus court** : axum + endpoint `POST /ingest` → Health Auto Export Premium (~25 €/an) → 150+ métriques en 1‑2 jours. Backfill par drag-and-drop de l'`export.zip`. Garmin par copie USB + `fitparser`. PVT : forkez PsyToolkit, loggez dans votre SQLite.

---

## 8. Synthèse opérationnelle

### 8.1 Tableau de bord

```
Quotidien    | Modalité | Durée chronométrée | RPE CR-100 | UA | RIR | Séries dures/groupe
             | Sommeil (h) | Fatigue /7 | Courbatures /7 | Stress /7 | Qualité sommeil /7
             | PVT-B 3 min (mean 1/RT, lapses @355ms) — heure fixe, même appareil
Hebdo        | UA-natation ET UA-musculation (JAMAIS additionnés)
             | Séries/groupe | Δ% charge vs moyenne 4 semaines (pas de ratio, pas de seuil)
             | ⭐ Poids à jeun — votre garde-fou n°1
             | BRUMS 24 items
Mensuel      | PSQI (agir seulement à ≥3 pts) | PSS-10
6-8 semaines | CSS = (400−200)/(t400−t200) — ignorer le D'
Annuel       | Panel sanguin ~250-300 € | Batterie Galpin sur une semaine, ordre imposé
Optionnel    | lnRMSSD nocturne, moyenne 7 j, 3 mesures/sem suffisent, croisé avec FC repos
Silencieux   | Notification apnée Apple Watch (si déjà possédée)
```

### 8.2 À écarter définitivement

CGM chronique (~1 440 €/an, prémisse réfutée) · ACWR · TSS/CTL/ATL/TSB · Whoop Strain / Garmin Load / Polar Cardio Load · TRIMP (invalide en muscu et natation) · VBT · capteur CORE (289 €, invalidé ×5) · SpO2 pour dépister l'apnée (~95 % de faux positifs) · minutes de sommeil profond, % REM, WASO, latence · **tout score composite propriétaire** · horloges épigénétiques (325 $, ±3‑5 ans, aucun gold standard).

### 8.3 Les trois actions à plus fort rendement

**1. L'expérience N-of-1 sur votre biphasie.** C'est la question la plus rentable de tout votre setup, parce que Van Dongen garantit que votre introspection ne peut pas y répondre, que Mollicone indique que le fractionnement ne vous sauve probablement pas, et que Saner montre que votre volume d'entraînement vous protège **sur certains axes seulement**.
Design : blocs alternés randomisés de 2 semaines, biphasique 6 h vs monophasique 7,5‑8 h · outcome primaire unique **pré-enregistré par écrit** : mean 1/RT au PVT-B à heure fixe · ≥8 semaines, idéalement 12 · modèle mixte AR(1).

**2. Vérifier votre disponibilité énergétique.** Végétarien, 65 kg, 9 séances/semaine : c'est le seul mécanisme du dossier qui aggrave **simultanément** la restriction de sommeil, la récupération musculaire et le risque de fracture de fatigue. Il ne se détecte ni au cortisol ni à la testostérone — **au poids hebdomadaire à jeun et à l'appétit**. Il se corrige avec une fourchette, pas avec un abonnement.

**3. Le panel sanguin annuel à ~250‑300 €**, avec le protocole de prélèvement standardisé (≥48 h après séance intense), en insistant sur le couple **B12 + homocystéine** que le panel SYNLAB ne couvre pas.

---

**Un dernier avertissement, qui est le résultat le plus important du domaine 3 pour votre situation précise.** Avec 6 h de sommeil biphasique, vous êtes exactement le profil à qui tous les wearables afficheront des scores **chroniquement mauvais pour une raison purement algorithmique** — alors même que leur validité s'effondre précisément sur les nuits fragmentées et restreintes. Et Gavriloff a démontré en RCT qu'**un chiffre entièrement inventé suffit à produire une fatigue subjective mesurable (d=0,79)**. Si vous construisez ce système, la règle la mieux étayée du dossier est : **masquez les scores composites, ne gardez que les signaux bruts pour lesquels vous avez décidé à l'avance quelle action ils déclencheraient.** Une métrique sans règle de décision attachée ne doit pas être trackée.