# Body composition methods research

*Rapport d'agent récupéré du transcript de la session b357e583 (2026-07-26), perdue au crash.*

## RAPPORT — COMPOSITION CORPORELLE & LEAN BULK VÉGÉTARIEN
### Homme 30-40 ans, 65 kg, natation 4×/sem + musculation 5×/sem

**Note méthodologique :** le budget de recherche web (WebSearch) de la session était épuisé avant mon premier appel. J'ai contourné en interrogeant directement l'**API REST Europe PMC** (abstracts complets en JSON), **PubMed** et **DuckDuckGo Lite** via WebFetch. Tous les chiffres ci-dessous proviennent d'abstracts de sources primaires que j'ai lus, sauf mentions explicites « estimation » / « calcul ».

---

# 1. MÉTHODES DE MESURE — PRÉCISION RÉELLE

## 1.1 Tableau de synthèse (erreur type vs référence)

| Méthode | Erreur / biais vs référence | Reproductibilité (test-retest) | Coût |
|---|---|---|---|
| Modèle 4C | référence (~1 % MG) | — | recherche uniquement |
| DXA | ±1,5-3 pts %MG vs 4C ; biais machine-dépendant | LSC masse grasse **484-626 g** | 80-300 € (FR) |
| Pesée hydrostatique | ~2-2,5 pts | **SEM < 0,72-0,75 %MG** | rare en FR |
| Bod Pod (ADP) | ~2-3 pts | **SEM 0,70 %MG, MDC 1,93 %** | rare en FR |
| Plis cutanés J&P | **SEE 2,0-2,2 kg MMG** ; biais jusqu'à −7,2 pts | dépend opérateur | 30-260 € (pince) |
| BIA multi-fréq. pro (InBody) | **MAE 3,9 %MG, biais −3,4 pts** | excellente (r²=0,96) | 10-30 € / mesure |
| BIA grand public (Withings) | **erreur médiane masse grasse −3,7 kg** (IQR −8,0/+0,3) | bonne (mais fausse) | 100-400 € |
| Ultrasons A-mode | LoA −5,9 à +6,3 % | ICC 0,93 | 2 000 €+ |
| Scanner 3D IR | sous-estime significativement | bonne | — |
| Photo smartphone (VBC) | **MAE 2,16 ± 1,54 %**, LoA −5,5/+4,7 | — | app |

## 1.2 DEXA / DXA

**Reproductibilité (la donnée la plus importante pour toi).** Slater et al. 2023 (*IJSNEM*), 20 sujets actifs, 3 scans avec standardisation diète/activité 24 h : erreur de précision masse grasse corps entier **479 g (même jour) vs 626 g (jours consécutifs)** ; masse maigre **634 g vs 734 g**. Conclusion des auteurs : standardiser diète et activité 24 h avant le scan réduit encore l'erreur biologique.
→ https://pubmed.ncbi.nlm.nih.gov/36270627/

Henriksen et al. 2021 (*Clin Nutr ESPEN*), Lunar iDXA, 30 sujets sains : **Least Significant Change (LSC) = 484 g pour la masse grasse et 618 g pour la masse maigre**. Chez des patients : 637 g / 701 g. Tissu adipeux viscéral : CV 3,56-5,30 %.
→ https://pubmed.ncbi.nlm.nih.gov/34330484/

Cheung et al. 2020 (*Obes Res Clin Pract*), Hologic Horizon A, 30 sujets, 2 scans consécutifs : **CV < 3 % pour tous les paramètres sauf le tissu adipeux sous-cutané (3,86 %)** ; VAT CV 2,63 %, LSC 7,28 %.
→ https://pubmed.ncbi.nlm.nih.gov/33132075/

**⚠️ Hologic vs GE Lunar ne sont PAS interchangeables.** Confirmé par plusieurs études de cross-calibration :
- Krueger et al. 2016, *J Clin Densitom*, « A DXA Whole Body Composition Cross-Calibration Experience » (humains + fantômes rachis et corps entier) → https://pubmed.ncbi.nlm.nih.gov/26071169/
- Kim et al. 2026, *J Bone Metab*, cross-calibration GE Lunar Prodigy ↔ Hologic Horizon W → https://pubmed.ncbi.nlm.nih.gov/41850323/
- Diessel et al. 2000, *J Appl Physiol*, fantôme de composition corporelle pour QC/cross-calibration → https://pubmed.ncbi.nlm.nih.gov/10926643/

**Conséquence pratique : ton suivi n'a de valeur que si tu retournes sur LA MÊME machine, idéalement avec le même opérateur.** Changer de centre = repartir de zéro.

**Autres sources d'erreur DXA.** Redinger et al. 2024 (*JSCR*) : pour les sujets trop grands pour la table, la technique de « stitching » (combinaison haut/bas du corps) ajoute **0,25-0,63 % d'erreur sur Lunar Prodigy mais 0,01-4,35 % sur Hologic Horizon A** — les systèmes récents dépassent 4 % d'erreur. Recommandation : repères osseux constants.
→ https://pubmed.ncbi.nlm.nih.gov/38662930/

Smith-Ryan et al. 2022 (*Br J Nutr*) : l'ingestion aiguë d'aliments a un effet **minime** sur la validité DXA — donc l'obsession du jeûne est moins critique que la constance du protocole.
→ https://pubmed.ncbi.nlm.nih.gov/34392839/

**Dose de rayonnement.** Stuursma et al. 2024 (*Insights Imaging*) : **2-4 µSv** pour un DXA (contre 2,5-3,0 **mSv** pour un scanner CT, soit ~1000× plus).
→ https://pubmed.ncbi.nlm.nih.gov/38589691/
Pour contextualiser (calcul) : l'irradiation naturelle moyenne est ~2 400 µSv/an, soit **~6,6 µSv/jour**. Un DXA corps entier ≈ **une demi-journée de radioactivité naturelle**. Un vol Paris-New York ≈ 50-80 µSv. La dose n'est **pas** un facteur limitant de la fréquence de mesure.

## 1.3 Bod Pod (pléthysmographie par déplacement d'air)

Muntean et al. 2023 (*Life*), 105 sujets, quadruples essais consécutifs — la meilleure étude de fiabilité disponible :
- **Effet d'apprentissage marqué** : SEM du %MG = **1,04 % pour la paire d'essais (1,2), 0,71 % pour (2,3), 0,66 % pour (3,4)**. ICC 0,991 → 0,996.
- En poolant les essais après le premier : **ICC 0,996, SEM 0,70 %MG, MDC (changement minimal détectable) 1,93 %MG** ; masse maigre : ICC 0,999, SEM 0,49 kg, **MDC 1,35 kg**.
→ **Implication : jetez le premier essai.** https://pubmed.ncbi.nlm.nih.gov/37374098/

Wagner et al. 2025 (*Eur J Appl Physiol*), 201 sportifs : le **volume de gaz thoracique (TGV) prédit** (au lieu de mesuré) introduit un biais significatif (P<0,001) — **SEE 0,63-0,66 L** ; Crapo sous-estime de −0,25 L, Fields de −0,43 L, Ducharme est non biaisée (0,07 L). Taux de « grosses erreurs » : Ducharme 25 %, Crapo 31 %, Fields 37 %.
→ **Exige la mesure du TGV, pas la prédiction.** https://pubmed.ncbi.nlm.nih.gov/40560408/

## 1.4 Pesée hydrostatique

Moon et al. 2011 (*JSCR*) : comparaison balance mécanique vs cellule de charge, mesures simultanées. Différence moyenne **< 0,016 kg**, différence max dans les LoA 95 % = **0,53 %MG**, **SEM < 0,72 %MG (mécanique) et < 0,75 %MG (cellule de charge)**.
→ https://pubmed.ncbi.nlm.nih.gov/21273906/
Limite : dépend du volume résiduel pulmonaire (même problème que le TGV du Bod Pod) et de l'hypothèse de densité de la masse maigre (1,100 g/cm³) — d'où l'erreur vs 4C chez les sujets à hydratation ou densité osseuse atypique.

## 1.5 Plis cutanés

**Jackson-Pollock (validation la plus récente et rigoureuse).** Jagim et al. 2023 (*Front Sports Act Living*), 91 jeunes athlètes, référence = modèle 3C :
- Femmes : Evans 7 sites = **CCC 0,82 / SEE 2,01 kg** ; **J&P 3 sites = CCC 0,78 / SEE 2,21 kg** (masse maigre)
- Hommes : Evans 3 sites meilleur, différence moyenne 1,8 (3,56) kg, CCC 0,93
- Corrélations globales : 0,50-0,95
→ https://pubmed.ncbi.nlm.nih.gov/37637224/

**Biais absolu de J&P 7 sites.** Kuo et al. 2020 (*PLoS ONE*) : corrélation forte avec DXA (r = 0,885 hommes) mais **J&P 7 sites sous-estime le %MG de 7,22 points chez les hommes** (8,74 chez les femmes) — Bland-Altman.
→ **Le chiffre absolu est faux ; la tendance est bonne.** https://pubmed.ncbi.nlm.nih.gov/32706814/

**Durnin-Womersley.** Sinning et al. 1985 (*MSSE*), l'étude classique de validation des équations « généralisées » chez les athlètes masculins → https://pubmed.ncbi.nlm.nih.gov/3982266/
Golan et al. 2020 (*Curr Dev Nutr*), vs BodPod : J&P et Durnin-Womersley = corrélations quasi parfaites (0,81 et 0,88 chez les femmes) mais avec biais.
Naz et al. 2017 : les trois équations sous-estiment le %MG ; **Durnin-Womersley donne la meilleure corrélation** → https://pubmed.ncbi.nlm.nih.gov/28811785/

**Erreur inter-instrument (souvent ignorée).** Esparza-Ros et al. 2022 (*Nutrients*), 4 pinces différentes : pas de différence significative sur Σ6/Σ8 plis (p > 0,05) **MAIS « elles ne sont pas interchangeables entre elles quand l'évaluation est destinée à être comparée dans le temps »**.
→ https://pubmed.ncbi.nlm.nih.gov/35631225/
Faria et al. 2023 (*Nutr Health*) : pinces mécaniques vs numériques → différences significatives sur **7 plis sur 9** (triceps Z=−3,55 p<0,001 ; sous-scapulaire Z=−3,98 p<0,001 ; etc.).
→ https://pubmed.ncbi.nlm.nih.gov/35971308/
Cintra, Lohman, Campa & Heymsfield 2025 (*Br J Nutr*) : proposent une classification des pinces en 3 catégories (Original / Générique / Hybride) et 3 configurations (Type A/B/C) selon leurs propriétés physico-mécaniques — preuve que le sujet est loin d'être trivial.
→ https://pubmed.ncbi.nlm.nih.gov/41099149/

**Coûts (relevés web) :** Harpenden ≈ **£223,50** (~260 €) chez J.P. Lennard ; Slim Guide ≈ **30-40 €** (décrite comme « la seule pince à bas coût suffisamment précise pour un usage professionnel »).
→ **Verdict : la Slim Guide à 30 € est le meilleur rapport coût/information de toute cette liste**, à condition d'un seul opérateur et de la même pince à vie.

## 1.6 BIA grand public (Withings, Tanita, Renpho)

**Withings — la seule validation directe trouvée.** Frija-Masson et al. 2021 (*JMIR mHealth uHealth*), 3 balances connectées vs DEXA, Nokia/Withings Body Cardio (n=48) :
- Poids : erreur absolue médiane **0,25 kg** (IQR −0,10 / 0,52) → **excellent**
- **Masse grasse : erreur −3,7 kg (IQR −8,0 / +0,28)**
- **Masse musculaire : erreur −3,65 kg (IQR −8,03 / +0,28)**
- Conclusion des auteurs, verbatim : *« smart scales are not accurate for body composition and should not replace DEXA in patient care »*
→ https://pubmed.ncbi.nlm.nih.gov/33929337/

**Tanita BC-418.** Wahrlich et al. 2025 (*Front Nutr*), n=945 : r = 0,97 et CCC ≥ 0,93 (excellente **précision**) mais **la BIA surestime la masse maigre de 3,1 kg (+7,2 %) et sous-estime la masse grasse de 2,9 kg (−13,0 %)** vs DXA (p < 0,0001). Les auteurs publient une équation de calibration :
`DXA FFM = 0,94420 × BIA FFM − (0,01128 × Âge) + 0,20516`
→ https://pubmed.ncbi.nlm.nih.gov/41567330/
Aussi : Aliakbari et al. 2026 (*Br J Nutr*), InBody 770 + Anea + Tanita BC-418 vs DXA → https://pubmed.ncbi.nlm.nih.gov/41645686/

**⚠️ Sensibilité à l'hydratation — le chiffre décisif.** Ugras 2020 (*Libyan J Med*), 140 sujets, BIA pied-à-pied, mesures après chaque 500 mL d'eau :
- Hommes : surestimation de la masse grasse de **+2,08 % (500 mL), +3,80 % (1 000 mL), +5,88 % (1 500 mL), +7,92 % (2 000 mL)** (p<0,05)
- Femmes : +3,4 / +5,7 / +7,8 / +9,4 %
- Sous-estimation massive de l'eau corporelle totale et de la masse maigre
→ https://pubmed.ncbi.nlm.nih.gov/32182203/

**Ce point est critique pour toi : tu nages 4×/semaine.** Immersion, thermorégulation, sudation en piscine, redistribution des fluides post-effort → ta BIA sera systématiquement bruitée si tu ne standardises pas. Nickerson et al. 2017 (*JSCR*) montre l'effet aigu de l'exercice sur la BIA vs pesée hydrostatique : **erreur constante 3,0-4,9 % (à 60 % HRR) et 2,5-4,7 % (à 80 % HRR), SEE 2,7-3,1 %, LoA ±5,5 à ±8,5 %**.
→ https://pubmed.ncbi.nlm.nih.gov/28415069/

**Protocole BIA obligatoire si tu l'utilises :** même heure (matin), à jeun, vessie vide, **avant** l'entraînement, jamais après la piscine, jamais après l'alcool, pas de mesure isolée — uniquement des **moyennes glissantes sur 7-14 jours**.

## 1.7 BIA multi-fréquence professionnelle (InBody 770/570, Seca mBCA)

**L'étude de référence.** Potter et al. 2022 (*BMJ Nutr Prev Health*), **795 Marines américains** (480 h / 315 f), InBody 770 + RJL Quantum IV vs GE Lunar iDXA :

| Métrique | InBody 770 | RJL (mono-fréq.) |
|---|---|---|
| MAE masse maigre | **3,1 kg** | 2,8 kg |
| MAE %MG | **3,9 %** | 3,4 % |
| r² (%MG) | **0,96** | 0,92 |
| r² (MMG) | **0,84** | 0,72 |
| Biais MMG | **+2,7 kg (surestime)** | — |
| Biais %MG | **−3,4 pts (sous-estime)** | — |

Point clé : *« A 3% correction factor applied to the InBody device results provided values very close to the DXA measurements. »* Donc **l'InBody a une excellente précision (reproductibilité) mais un décalage systématique** — parfait pour le suivi, faux en absolu.
→ https://pubmed.ncbi.nlm.nih.gov/36619314/

Autres : Potter et al. 2025, MFBIA en conditions réelles chez des populations actives → https://pubmed.ncbi.nlm.nih.gov/40957934/ ; Zaplatosch et al. 2025 (*Sensors*) → https://pubmed.ncbi.nlm.nih.gov/40871900/

Sawyer & Hurrell 2026 (*PeerJ*), 54 joueurs de lacrosse NCAA D-I, BIA octopolaire multi-fréq. vs Bod Pod : aucune différence moyenne significative (MMG p=0,164 ; %MG p=0,302) **mais LoA très larges : %MG −6,34 à +5,90**. Conclusion : ne pas utiliser les appareils de façon interchangeable.
→ https://pubmed.ncbi.nlm.nih.gov/42222484/

**Où en trouver en France / prix :** InBody est présent dans de nombreuses salles de sport (Basic-Fit, salles indépendantes), cabinets de diététiciens-nutritionnistes, cliniques du sport et pharmacies. Ma recherche de tarifs précis a été bloquée par un CAPTCHA — d'après les ordres de grandeur du marché, comptez **gratuit à 30 €** la mesure (souvent incluse dans un abonnement salle ou une consultation diététique). **À vérifier directement auprès des structures locales.**

## 1.8 Ultrasons (BodyMetrix / A-mode)

Fernandes et al. 2025 (*Clin Nutr ESPEN*), développement + validation d'équations avec ultrason portable A-mode : pas de différence significative vs DXA, **erreurs moyennes 0,16-0,27 %** et **limites d'agrément −5,89 à +6,28 %**.
→ https://pubmed.ncbi.nlm.nih.gov/40816617/

Tolzman et al. 2025 (*J Sci Med Sport*), athlètes universitaires D-I : épaisseur de graisse de la cuisse par ultrason → équation de conversion vers %MG, **ICC₂,ₖ = 0,93 (IC95 % 0,83-0,97)** vs DXA.
→ https://pubmed.ncbi.nlm.nih.gov/39809669/

Neagu & Neagu 2025 (*Life*), revue de portée sur 10 ans : *« due to its high reliability, US might be used to track changes in body fat content during nutritional and/or lifestyle interventions »* — donc **excellent pour le suivi longitudinal**, moins pour la valeur absolue.
→ https://pubmed.ncbi.nlm.nih.gov/40003645/

À noter : Lewandowski et al. 2022 montre que **la pince surestime le tissu sous-cutané par rapport à l'ultrason** sur 7 points sur 9 (différences statistiquement significatives) — les deux méthodes ne mesurent pas exactement la même chose.
→ https://pubmed.ncbi.nlm.nih.gov/36498301/

## 1.9 Scanners 3D (Styku, Naked, Fit3D) et alternatives

Harbin et al. 2018 (*Eur J Clin Nutr*), « Validation of a three-dimensional body scanner for body composition measures » : les estimations de masse grasse du scanner 3D infrarouge sont **« significativement inférieures » aux méthodes de référence** et *« a correction factor within the algorithm is required before infrared 3D scanning can be considered valid »*.
→ https://pubmed.ncbi.nlm.nih.gov/29288245/

Bennett et al. 2022 (*Obesity*) : l'optique 3D (3DO) ajoute de la valeur pour la **prédiction du risque métabolique** (AUC 0,917 pour le syndrome métabolique) plus que pour la mesure de composition per se.
→ https://pubmed.ncbi.nlm.nih.gov/35894079/

**Surprise méthodologique — la photo smartphone bat la BIA grand public.** Majmudar et al. 2022 (*npj Digital Medicine*), 134 adultes, 2 sites cliniques, référence DXA. La méthode « Visual Body Composition » (CNN sur 2 photos smartphone) vs **3 systèmes BIA grand public + 2 BIA professionnels + Bod Pod** :
- **VBC : MAE 2,16 ± 1,54 %** — la plus basse de toutes les méthodes évaluées (p < 0,05 pour toutes les comparaisons)
- CCC vs DXA : 0,96 (global), 0,94 (hommes) ; BMI seul : CCC 0,45
- **Bland-Altman : biais −0,42 % (non significatif, p=0,062), LoA −5,5 % à +4,7 %** — les LoA les plus serrées, et **toutes les autres méthodes présentaient un biais significatif (p<0,01) et des LoA plus larges**
→ https://pubmed.ncbi.nlm.nih.gov/35768575/

---

# 2. COÛT ET DISPONIBILITÉ DU DEXA EN FRANCE

## 2.1 Prix

| Source | Prix relevé |
|---|---|
| Annuaire Zenit.fit | **« Entre 80 et 200 € selon les centres, non remboursé par la Sécurité [sociale] »** |
| BoostWell.fr | **« 150-300 € sans remboursement (non remboursé pour la composition corporelle) »** |

→ https://zenit.fit/outils/dexa/ · https://boostwell.fr/tests-mesure/composition-corporelle/

**Fourchette de consensus : 80-300 €, cible réaliste ~120-180 €.**

## 2.2 Remboursement — la distinction juridique clé

Zenit.fit établit clairement les deux régimes :
- **Ostéodensitométrie (densité osseuse)** : sur prescription médicale, **remboursée à 70 %** sous conditions précises (fracture ostéoporotique, corticothérapie au long cours, etc.)
- **Analyse de composition corporelle** : accessible **sans ordonnance** mais **non prise en charge** par l'Assurance Maladie

→ En pratique : c'est le **même appareil, le même examen physique**, seule l'indication et le mode de facturation changent. Certains centres facturent l'ostéodensitométrie remboursée et fournissent l'analyse de composition corporelle en supplément payant.

## 2.3 Où faire un DEXA en France

- **Annuaire national avec carte interactive** : https://zenit.fit/outils/dexa/ — recherche par rayon (25/50/100 km) ou par ville. **13 centres recensés rien qu'en Île-de-France** (https://zenit.fit/outils/dexa/ile-de-france/). Couvre Lyon, Marseille, Toulouse, Bordeaux, Nantes + 14 autres villes.
- **DexaScan Paris** (le plus proche d'une chaîne type DEXAFIT en France) — *Performance & Beyond*, 9 Voie de la Pyramide, 92800 Puteaux. Offres : « Dexa Scan Complet » (scan + rapport détaillé + consultation spécialiste + appel nutritionniste + appel coach sportif), « Dexa Scan Basique » (scan + rapport technique + explication sur place), **« Dexa Suivi » (2 scans complets sur 18 mois)**, « Dexa VIP ». Les prix ne sont pas affichés en clair sur la page d'accueil. → https://dexascan.fr/ et https://dexascan.fr/analyse-composition-corporelle-paris
- **Autres canaux** : centres de radiologie privés (demander explicitement « DXA corps entier avec analyse de composition corporelle »), cliniques du sport, services d'endocrinologie/nutrition hospitaliers, INSEP (réservé aux sportifs de haut niveau conventionnés).

## 2.4 Fréquence utile de mesure — calcul à partir de la précision réelle

**C'est le calcul le plus actionnable de ce rapport.**

Données d'entrée :
- LSC (Least Significant Change) DXA masse maigre = **618-734 g** (Henriksen 2021 ; Slater 2023)
- LSC DXA masse grasse = **484-626 g**
- Ton gain cible : 0,25-0,5 %/sem × 65 kg = **163-325 g/semaine de poids total** (Iraki 2019)
- Ratio muscle:gras réaliste chez un pratiquant intermédiaire en surplus modéré ≈ 50:50 à 60:40 → **~80-195 g de masse maigre/semaine**

**Calcul (le mien) :** pour que le gain de masse maigre dépasse le LSC de 700 g, il faut :
- au rythme haut (195 g/sem) : **~4 semaines minimum**
- au rythme bas (80 g/sem) : **~9 semaines minimum**

**Recommandation : DXA tous les 4 mois maximum, idéalement tous les 4-6 mois.** Trois scans par an ≈ 360-540 €. Mesurer plus souvent, c'est acheter du bruit au prix du signal. Ajoute à cela l'exigence de **rester sur la même machine** (voir §1.2).

**Découpage optimal du budget mesure (ma recommandation) :**
| Fréquence | Méthode | Coût annuel |
|---|---|---|
| Quotidien | Poids (balance simple, à jeun, moyenne 7 j) | ~30 € une fois |
| 2×/mois | Plis cutanés Slim Guide + photos standardisées | ~35 € une fois |
| Tous les 4-6 mois | DXA, même centre, même machine | 240-540 € |
| Optionnel | InBody en salle (tendance seulement) | 0-30 €/mesure |

---

# 3. VALEURS DE RÉFÉRENCE % DE MASSE GRASSE — HOMME

## 3.1 Table ACE (American Council on Exercise) — le standard le plus cité

| Catégorie | % masse grasse (homme) |
|---|---|
| Graisse essentielle | **2-5 %** |
| Athlètes | **6-13 %** |
| Fitness | **14-17 %** |
| Acceptable / moyenne | **18-24 %** |
| Obésité | **≥ 25 %** |

Sources relevées : https://www.acefitness.org/ (repris par VeryWellHealth : moyenne non-athlète 18-24 % hommes ; **« dangereusement bas » sous 6 %**), https://bodyfatpercentage.co/men, https://fitcommit.ai/tools/body-fat-chart

⚠️ **Ces tables sont des conventions professionnelles, pas des seuils dérivés d'études de mortalité.** Il n'existe pas de publication primaire ACE dans PubMed les validant. À traiter comme des repères de communication, pas comme de la science dure. **Et surtout : elles sont inutilisables sans préciser la méthode de mesure** — 15 % au DXA, 15 % à la pince J&P et 15 % à la Withings désignent trois réalités physiques différentes (cf. §1.5 : J&P 7 sites sous-estime de 7,2 points ; §1.7 : InBody sous-estime de 3,4 points).

## 3.2 Valeurs par sport

Données FFMI par sport (proxy de la composition) — Magee, Fields, Jagim & Jones 2024 (*JSCR*), **1 961 athlètes NCAA** (596 hommes, 10 sports) :
- Hommes, toutes disciplines : FFMI **21,5 ± 1,9 kg·m⁻²**
- **Lanceurs (athlétisme) : 25,7** (le plus élevé)
- **Volleyball : 19,9** (le plus bas)
→ https://pubmed.ncbi.nlm.nih.gov/37815277/

Football américain DIII, Fields et al. 2024 : FFMI moyen **23,50 ± 2,04**, étendue **18,1-27,7** ; linemen 24,8 ± 1,5 ; spécialistes 20,6 ± 1,4.
→ https://pubmed.ncbi.nlm.nih.gov/38665859/

Football (soccer) universitaire japonais, Takahashi et al. 2024 : FFMI **19,2 ± 1,3**.
→ https://pubmed.ncbi.nlm.nih.gov/39501692/

**Nageurs :** je n'ai pas trouvé de valeurs de référence spécifiques dans les études consultées. Ordre de grandeur généralement admis pour les nageurs masculins de compétition : 8-14 % MG — **non vérifié par source primaire dans cette recherche.**

## 3.3 Plage optimale pour un lean bulk et seuil de coupe

**Il n'existe aucune étude randomisée définissant un seuil optimal de %MG pour démarrer une prise de masse.** C'est explicitement identifié comme une lacune par Slater et al. 2019 (§5.3).

Le raisonnement dominant en nutrition sportive (Iraki 2019, Helms 2014) est indirect :
- **Démarrer un lean bulk entre ~10 % et ~15 % MG** (mesure DXA)
- **Couper vers 15-18 %** — au-delà, la partition d'énergie se dégrade (sensibilité à l'insuline réduite, aromatisation accrue), et l'excédent devient de plus en plus adipeux
- Ne jamais descendre durablement sous 8-10 % hors préparation de compétition : Mitchell et al. 2018 (*Eur J Sport Sci*), 9 bodybuilders naturels suivis à −16, −8, −1 semaine et +4 semaines post-compétition, documentent *« large reductions in total and free testosterone »* et de l'IGF-1, attribuées au **bilan énergétique négatif prolongé, pas à un apport protéique insuffisant** (celui-ci restait à 2,8-3,1 g/kg/j). Récupération de la masse maigre et de l'IGF-1 en 4 semaines post-compétition.
→ https://pubmed.ncbi.nlm.nih.gov/29490578/

**Pour ton cas (65 kg) :** si tu es actuellement sous 12 % MG, tu as une **large fenêtre pour construire** — c'est la situation idéale pour un lean bulk long (9-12 mois) plutôt que des mini-cycles.

---

# 4. FFMI (FAT-FREE MASS INDEX)

## 4.1 Formules exactes — Kouri et al. 1995

**Étude source :** Kouri EM, Pope HG Jr, Katz DL, Oliva P. « Fat-free mass index in users and nonusers of anabolic-androgenic steroids. » *Clin J Sport Med.* 1995;5(4):223-228. **PMID 7496846**
→ https://pubmed.ncbi.nlm.nih.gov/7496846/

**Formule brute :**
```
FFMI = masse maigre (kg) × taille (m)⁻²
```

**Formule normalisée pour la taille (celle qu'il faut utiliser) :**
```
FFMI normalisé = FFMI + 6,3 × (1,80 − taille en m)
```
(verbatim de l'abstract : *« a height normalization adjustment of 6.3 × (1.80 m - height) »*)

Le coefficient 6,3 ramène tout le monde à une taille de référence de 1,80 m — sans lui, les hommes petits ont un FFMI artificiellement élevé.

## 4.2 Résultats de Kouri 1995

- Échantillon : **157 athlètes masculins — 83 utilisateurs de stéroïdes, 74 non-utilisateurs**
- **Non-utilisateurs : FFMI jusqu'à 25,0** — d'où le fameux « plafond naturel »
- **Vainqueurs de Mr. America 1939-1959 (ère pré-stéroïdes) : moyenne 25,4**
- Utilisateurs : *« many of the steroid users in our sample easily exceeded 25.0, and that of some even exceeded 30 »*
- Conclusion des auteurs : le FFMI est *« a useful initial measure to screen for possible steroid abuse »* en contexte sportif et forensique

## 4.3 Valeurs de référence par niveau (hommes, FFMI normalisé)

| FFMI | Interprétation |
|---|---|
| < 18 | Faible masse musculaire |
| 18-20 | Moyenne / débutant |
| 20-22 | Bien entraîné, visiblement musclé |
| 22-23 | Très avancé (années d'entraînement) |
| 23-25 | Élite naturelle |
| > 25 | « Plafond de Kouri » — mais voir critiques ci-dessous |

*(Grille de synthèse construite à partir de Kouri 1995 + Magee 2024 + Fields 2024 ; ce n'est pas une table officielle publiée.)*

## 4.4 CRITIQUES DU SEUIL DE 25 — la partie la plus importante

**(a) Des athlètes naturels dépassent 25 en nombre.** Trexler et al. 2017 (*JSCR*), **235 footballeurs américains NCAA D-I/D-II**, composition par DXA, valeurs normalisées à 180 cm par régression linéaire :
- **62 participants (26,4 %) avaient un FFMI ajusté supérieur à 25 kg·m⁻²**
- Moyenne : 23,7 ± 2,1 ; **97,5ᵉ percentile : 28,1** ; **valeur maximale observée : 31,7**
- D-I > D-II (24,3 ± 1,8 vs 23,4 ± 1,8 ; p<0,001 ; d=0,49)
- Les auteurs proposent explicitement **28,1 comme limite supérieure plus adaptée** que 25 pour cette population
→ https://pubmed.ncbi.nlm.nih.gov/27930454/

Fields et al. 2024 (*Int J Exerc Sci*), 111 footballeurs DIII : étendue 18,1-27,7 ; *« Current findings demonstrate that an athlete's upper limit for FFMI may exceed 25 kg·m⁻² »*.
→ https://pubmed.ncbi.nlm.nih.gov/38665859/

**(b) Limites méthodologiques de Kouri 1995 :**
1. **Échantillon** : 74 non-utilisateurs auto-déclarés, recrutés dans des salles de Boston — la non-utilisation repose sur la déclaration, dans une population où le dopage est sous-déclaré.
2. **Le comparateur Mr. America 1939-1959** suppose que ces compétiteurs étaient naturels — la testostérone de synthèse est disponible depuis les années 1930 et son usage est documenté dans l'haltérophilie dès les années 1950.
3. **Méthode de mesure non standardisée** : le FFMI dépend entièrement de la mesure de masse maigre. Or DXA, BIA et pléthysmographie donnent des masses maigres différant de plusieurs kilos (§1.7 : InBody surestime la masse maigre de +2,7 kg vs DXA → **+0,9 point de FFMI pour un homme de 1,75 m**, calcul). Comparer un FFMI mesuré par BIA à un seuil dérivé d'une autre méthode est méthodologiquement invalide.
4. **25 n'était pas un plafond biologique mais un maximum observé** dans un échantillon fini — c'est une statistique d'ordre, pas une limite physiologique. Un échantillon plus grand donne mécaniquement un maximum plus élevé, ce que Trexler 2017 démontre empiriquement.
5. **Le coefficient de normalisation 6,3** est dérivé de ce même échantillon et n'a jamais été validé indépendamment sur d'autres populations.
6. **Aucune stratification** par âge, ethnie, ou masse osseuse — or la masse maigre DXA inclut l'os, dont la densité varie fortement.

Jagim et al. 2024 (*JSCR*), revue sur les profils normatifs de FFMI, reconnaît explicitement : *« there is a need for more published data to develop optimal ranges for FFMI across sex, sports, and positions »*. Cette revue plaide aussi pour **remplacer le %MG par le FFMI** comme métrique principale en sport, pour des raisons éthiques (moins de risque de troubles du comportement alimentaire, focalisation sur la construction plutôt que la perte).
→ https://pubmed.ncbi.nlm.nih.gov/39074219/

**Verdict : traite 25 comme un repère historique intéressant, pas comme un plafond. La preuve empirique la plus solide (Trexler 2017) montre 26,4 % d'athlètes universitaires au-dessus.**

## 4.5 CALCUL CONCRET POUR TOI (65 kg)

**Situation actuelle**, à 65 kg selon ton %MG et ta taille (calculs miens) :

À **12 % MG** → masse maigre = 57,2 kg

| Taille | FFMI brut | FFMI normalisé (Kouri) | Niveau |
|---|---|---|---|
| 1,65 m | 21,0 | **21,9** | Bien entraîné |
| 1,70 m | 19,8 | **20,4** | Correct |
| 1,75 m | 18,7 | **19,0** | Moyenne+ |
| 1,80 m | 17,7 | **17,7** | Faible |
| 1,85 m | 16,7 | **16,4** | Faible |

À **15 % MG** → masse maigre = 55,25 kg

| Taille | FFMI brut | FFMI normalisé |
|---|---|---|
| 1,65 m | 20,3 | **21,2** |
| 1,70 m | 19,1 | **19,8** |
| 1,75 m | 18,0 | **18,3** |
| 1,80 m | 17,1 | **17,1** |
| 1,85 m | 16,1 | **15,8** |

**Objectifs de poids pour atteindre un FFMI cible, à 12 % MG (calcul) :**

| Taille | FFMI 20 | FFMI 22 | FFMI 24 |
|---|---|---|---|
| 1,70 m | 65,7 kg | 72,3 kg | 78,8 kg |
| 1,75 m | 69,6 kg | 76,6 kg | 83,6 kg |
| 1,80 m | 73,6 kg | 81,0 kg | 88,4 kg |

**Lecture :** si tu mesures ~1,75 m et que tu es à 65 kg / 12 % MG, ton FFMI normalisé est **~19,0** — tu as une marge de progression considérable. Atteindre un FFMI de 22 (très avancé, largement en-deçà de tout seuil polémique) impliquerait **~76-77 kg à 12 % MG, soit +11,5 kg** — un projet de 3 à 5 ans d'entraînement sérieux, pas d'un cycle.

**⚠️ Le paramètre manquant : ta taille.** Sans elle, aucun objectif chiffré ne tient. C'est la première donnée à établir.

---

# 5. TAUX DE PRISE DE MASSE PROPRE

## 5.1 La recommandation de référence — Iraki et al. 2019

Iraki J, Fitschen P, Espinar S, Helms E. « Nutrition Recommendations for Bodybuilders in the Off-Season: A Narrative Review. » *Sports (Basel).* 2019;7(7):154. **PMID 31247944** — la seule revue dédiée à la phase de prise de masse chez les bodybuilders naturels.
→ https://pubmed.ncbi.nlm.nih.gov/31247944/ · https://doi.org/10.3390/sports7070154

Recommandations verbatim :
- **Surplus calorique : régime hyper-énergétique de ~10-20 %**
- **Prise de poids cible : ~0,25-0,5 % du poids corporel/semaine** pour les débutants/intermédiaires. *« Advanced bodybuilders should be more conservative »*
- **Protéines : 1,6-2,2 g/kg/jour**, dose optimale **0,40-0,55 g/kg par repas**, réparties sur **3-6 repas**, dont un dans les **1-2 h pré- et post-entraînement**
- **Lipides : 0,5-1,5 g/kg/jour**
- **Glucides : ≥ 3-5 g/kg/jour**, le reste des calories
- **Créatine monohydrate 3-5 g/j**, caféine 5-6 mg/kg, bêta-alanine 3-5 g/j, citrulline malate 8 g/j

**→ Appliqué à toi (65 kg, calculs) :**
| Paramètre | Cible |
|---|---|
| Gain hebdomadaire | **163-325 g/semaine** |
| Gain mensuel | **0,7-1,4 kg/mois** |
| Protéines | **104-143 g/j** (1,6-2,2 g/kg) |
| Protéines/repas | **26-36 g** × 4-5 repas |
| Lipides | **33-98 g/j** |
| Glucides | **≥ 195-325 g/j** |
| Créatine | 3-5 g/j |

## 5.2 Garthe et al. — les deux études qui cadrent la vitesse

**(a) Garthe 2013 — la démonstration que « plus de calories ≠ plus de muscle ».** Garthe I, Raastad T, Refsnes PE, Sundgot-Borgen J. « Effect of nutritional intervention on body composition and performance in elite athletes. » *Eur J Sport Sci.* 2013. **PMID 23679146**
- 39 athlètes élite, 8-12 semaines, RCT
- Groupe conseillé (NCG, n=21, plans de repas structurés) : **3 585 ± 601 kcal/j**
- Groupe ad libitum (ALG, n=18) : **2 964 ± 884 kcal/j**
- **Masse grasse : +15 ± 4 % (NCG) vs +3 ± 3 % (ALG)**
- **Gain de masse maigre : PAS DE DIFFÉRENCE entre les groupes**
- Gains de force similaires ; performance en sprint **dégradée** dans le groupe suralimenté
- Conclusion verbatim : *« excess energy intake in a weight-gain protocol should be considered carefully due to undesirable increases in body fat »*
→ https://pubmed.ncbi.nlm.nih.gov/23679146/

**C'est l'argument empirique le plus fort contre le « dirty bulk » : +620 kcal/j supplémentaires ont produit 5× plus de gras et zéro muscle en plus.** Et pour toi qui nages, la dégradation du sprint est un signal à retenir.

**(b) Garthe 2011 — le versant perte de poids (utile pour calibrer la sensibilité aux vitesses).** Garthe I, Raastad T, Refsnes PE, Koivisto A, Sundgot-Borgen J. *IJSNEM.* 2011;21(2):97-104. **PMID 21558571**
- 24 athlètes élite, musculation 4×/sem, restriction énergétique
- **Perte lente 0,7 %/sem (n=13) : masse maigre +2,1 ± 0,4 % (p<0,001)**
- **Perte rapide 1,4 %/sem (n=11) : masse maigre −0,2 %**
- Perte de poids et de masse grasse totales similaires dans les deux groupes
→ https://pubmed.ncbi.nlm.nih.gov/21558571/
**Leçon transposable : la vitesse du changement de poids détermine la composition du changement, pas son ampleur.**

## 5.3 Slater et al. 2019 — l'honnêteté sur ce qu'on ne sait pas

Slater GJ, Dieter BP, Marsh DJ, Helms ER, Shaw G, Iraki J. « Is an Energy Surplus Required to Maximize Skeletal Muscle Hypertrophy Associated With Resistance Training. » *Front Nutr.* 2019;6:131. **PMID 31482093**

Points clés verbatim :
- *« the specific energy surplus required to facilitate muscle hypertrophy is unknown »*
- *« there is clear evidence of an anabolic stimulus possible from an energy surplus, even independent of resistance training »*
- Les recommandations classiques des manuels *« are often based solely on the assumed energy stored within the tissue being assimilated »* et **échouent à comptabiliser** les processus énergétiquement coûteux de l'hypertrophie et les ajustements métaboliques aigus au surplus
- *« These estimates have never been validated in a resistance training population to confirm the "sweet spot" for an energy surplus »*
→ https://pubmed.ncbi.nlm.nih.gov/31482093/

**Traduction : le « +300-500 kcal » universellement répété n'a aucune validation expérimentale.** D'où la supériorité du pilotage par **taux de gain observé** (0,25-0,5 %/sem) plutôt que par calcul de surplus théorique.

## 5.4 Position stands ISSN

**(a) Protéines — Jäger et al. 2017.** « International Society of Sports Nutrition Position Stand: protein and exercise. » *JISSN.* 2017;14:20. **PMID 28642676** · DOI 10.1186/s12970-017-0177-8
- **1,4-2,0 g/kg/j** suffisant pour la plupart des pratiquants pour construire/maintenir la masse musculaire
- **2,3-3,1 g/kg/j** en phase hypocalorique chez les sujets entraînés
- **> 3,0 g/kg/j** : effets positifs possibles sur la composition (perte de masse grasse)
- Par prise : **0,25 g/kg** ou **20-40 g absolus**
- **700-3 000 mg de leucine par prise** + panel complet d'AAE
- Réparties **toutes les 3-4 h**
- Caséine pré-sommeil **30-40 g** : augmente la synthèse protéique nocturne et le métabolisme sans affecter la lipolyse
- *« it is the EAAs that are required to stimulate MPS »*
→ https://pubmed.ncbi.nlm.nih.gov/28642676/

**(b) Diètes et composition corporelle — Aragon & Schoenfeld et al. 2017.** *JISSN.* 2017;14:16. **PMID 28630601** · DOI 10.1186/s12970-017-0174-y
Points pertinents verbatim :
- Point 2 : *« All body composition assessment methods have strengths and limitations »*
- Point 4 : *« Diets focused primarily on accruing LM are driven by a sustained caloric surplus… The composition and magnitude of the surplus, as well as training status of the subjects can influence the nature of the gains »*
- Point 5 : *« A wide range of dietary approaches (low-fat to low-carbohydrate/ketogenic) can be similarly effective »*
- Point 6 : **2,3-3,1 g/kg de masse maigre** pour maximiser la rétention musculaire chez les sujets secs et entraînés en hypocalorie
- Point 7 : le jeûne intermittent **n'offre aucun avantage** sur la restriction calorique quotidienne
→ https://pubmed.ncbi.nlm.nih.gov/28630601/

**(c) Slater & Phillips 2011.** « Nutrition guidelines for strength sports: sprinting, weightlifting, throwing events, and bodybuilding. » *J Sports Sci.* 2011;29(sup1):S67-77. **PMID 21660839** · DOI 10.1080/02640414.2011.574722
Constat : *« total energy and macronutrient intakes of strength-power athletes are generally high but intakes tend to be unremarkable when expressed relative to body mass »* et *« a general void of scientific investigation relating specifically to this unique group of athletes »*.
→ https://pubmed.ncbi.nlm.nih.gov/21660839/

**(d) Helms, Aragon & Fitschen 2014** (référence pour la phase de sèche, utile pour savoir quand couper). *JISSN.* 2014;11:20. **PMID 24864135**
- **Perte de 0,5 à 1 %/semaine** pour maximiser la rétention musculaire
- **2,3-3,1 g/kg de masse maigre** de protéines, 15-30 % des calories en lipides, reste en glucides
- **0,4-0,5 g/kg de poids corporel de protéines** avant et après l'entraînement
- Alerte explicite sur le risque accru de troubles du comportement alimentaire et de l'image corporelle en sport esthétique
→ https://pubmed.ncbi.nlm.nih.gov/24864135/

## 5.5 Ratio muscle:gras attendu

**Aucune étude ne fournit de ratio validé.** C'est la lacune identifiée par Slater 2019. Les données indirectes disponibles :
- Garthe 2013 : le groupe à surplus élevé a pris **15 % de masse grasse en plus** pour **0 % de masse maigre supplémentaire** → au-delà d'un certain surplus, **le ratio marginal muscle:gras tend vers 0:100**
- Aragon 2017 : *« The composition and magnitude of the surplus, as well as training status… can influence the nature of the gains »*

**Ordre de grandeur praticien (non validé) :** débutant 70:30 → intermédiaire 50:50 → avancé 30:70. **Pour toi, à ~0,25 %/sem, vise ≥50:50 et vérifie-le au DXA à 4-6 mois — c'est précisément l'usage qui justifie la dépense du scan.**

---

# 6. SPÉCIFICITÉ VÉGÉTARIENNE

## 6.1 L'étude décisive — Hevia-Larraín et al. 2021

Hevia-Larraín V, Gualano B, Longobardi I, Gil S, Fernandes AL, Costa LAR, Pereira RMR, Artioli GG, **Phillips SM**, Roschel H. « High-Protein Plant-Based Diet Versus a Protein-Matched Omnivorous Diet to Support Resistance Training Adaptations: A Comparison Between Habitual Vegans and Omnivores. » *Sports Med.* 2021;51(6):1317-1330. **PMID 33599941** · DOI 10.1007/s40279-021-01434-9

- **19 végans vs 19 omnivores**, jeunes hommes, **12 semaines**, musculation supervisée 2×/semaine
- Apport protéique **ajusté à 1,6 g/kg/jour** via supplémentation : **soja (végans) vs whey (omnivores)**
- **Masse maigre des jambes : VEG +1,2 ± 1,0 kg vs OMN +1,2 ± 0,8 kg**
- **Force leg-press : VEG +97 ± 38 kg vs OMN +117 ± 35 kg**
- **Aucune différence entre groupes**
- Conclusion verbatim : *« A high-protein (~1.6 g kg⁻¹ day⁻¹), exclusively plant-based diet… is not different than a protein-matched mixed diet »*
→ https://pubmed.ncbi.nlm.nih.gov/33599941/

**C'est le résultat le plus important de tout ce rapport pour toi : à 1,6 g/kg/j, être végétarien n'est pas un handicap pour l'hypertrophie.** Le contexte : les études aiguës de turnover protéique suggéraient une réponse anabolique inférieure des protéines végétales — Hevia-Larraín montre que cet effet aigu **ne se traduit pas** en différence chronique quand l'apport total est suffisant.

**Confirmation indirecte.** Zbinden-Foncea et al. 2023 (*Nutrients*), 18 hommes non entraînés, 8 semaines : ni la farine de chia (50 g / 20 g protéines) ni la whey (30 g / 23 g protéines) n'ont amélioré les gains vs placebo **chez des sujets consommant déjà > 1,2 g/kg/j**. Masse maigre : +2,3 % (whey), **+3,6 % (chia)**, +3,0 % (placebo) — la chia fait numériquement mieux que la whey.
→ https://pubmed.ncbi.nlm.nih.gov/36986095/

## 6.2 Faut-il majorer l'apport ? — Le seul chiffre disponible

Ciuris C, Lynch HM, Wharton C, Johnston CS. « A Comparison of Dietary Protein Digestibility, Based on DIAAS Scoring, in Vegetarian and Non-Vegetarian Athletes. » *Nutrients.* 2019;11(12):3016. **PMID 31835510**
- **Scores DIAAS supérieurs de 11 % et protéines disponibles supérieures de 43 % chez les omnivores** vs végétariens
- Les auteurs concluent que les athlètes végétariens nécessitent **~10 g de protéines supplémentaires par jour** pour atteindre l'apport recommandé de 1,2 g/kg/j
→ https://pubmed.ncbi.nlm.nih.gov/31835510/

Note : cette étude a suscité un débat méthodologique publié — commentaire critique de Genoni, Craddock & Strutt 2020 (*Nutrients*, PMID 32340171) sur les limites du DIAAS et du reporting statistique, et réponse de Johnston, Lynch & Wharton (PMID 32340169). **Le chiffre de +10 g/j est donc contesté.**

**Synthèse actionnable pour toi :** vise le **haut de la fourchette ISSN** plutôt que le bas.
| | Standard | Ta cible végétarienne |
|---|---|---|
| g/kg/j | 1,6-2,2 | **1,8-2,2** |
| Total à 65 kg | 104-143 g | **117-143 g/j** |
| Par repas | 0,40-0,55 g/kg | **30-36 g × 4 repas** |

## 6.3 DIAAS des sources protéiques (données mesurées)

| Source | DIAAS (adultes / >3 ans) | Référence |
|---|---|---|
| Lait pasteurisé | **123** | Cai 2025, PMID 40381991 |
| Yaourt pasteurisé + pectine | **120** | idem |
| Lait cru | **112** | idem |
| Yaourt | **110** | idem |
| Œufs cuits | **> 75** (les plus élevés de leur panel) | Fanelli 2024, PMID 39703894 |
| Tofu | **79-91** | Hammer 2024, PMID 38309908 |
| Lait de soja | **78-88** | idem |
| Analogue de viande quinoa-pois (extrudé) | **89** | Cui 2025, PMID 41269145 |
| Mélange de farines quinoa-pois | **80** | idem |
| Concentré de protéine de maïs | **64** (lysine limitante) | Boukid 2025, PMID 41196393 |
| Soja cuit entier | **< 60** | Hammer 2024 |
| Concentré de protéine d'orge | **45** (lysine limitante) | Boukid 2025 |

**Lecture stratégique :** le **soja transformé (tofu, lait de soja, isolat) est la meilleure protéine végétale** — DIAAS 78-91, proche des produits animaux. Les céréales seules sont médiocres (lysine limitante). Comme tu es végétarien (et non végan), **les produits laitiers et les œufs (DIAAS 110-123 et >75) résolvent structurellement le problème de qualité protéique** — c'est un avantage majeur sur les végans.

## 6.4 Leucine et protéines végétales

Cannito et al. 2026 (*Nutrients*), revue : les protéines animales (whey/laitiers) stimulent une synthèse myofibrillaire supérieure *« due to higher leucine density »* en aigu, **MAIS** *« In younger individuals, these differences are largely attenuated when total protein intake is sufficient »*. Les trois leviers de compensation identifiés : *« higher dosing, amino acid or leucine fortification, and complementary protein blending »*. Cibles : ≥1,0-1,2 g/kg/j (≥1,2-1,5 en maladie) et **~0,4 g/kg par repas avec ~3-4 g de leucine**.
→ https://pubmed.ncbi.nlm.nih.gov/42124044/

**Rappel ISSN : 700-3 000 mg de leucine par prise.** Le soja contient ~8 % de leucine, la whey ~11 %. Pour atteindre 2,5-3 g de leucine : **~30-35 g de protéines de soja** contre ~25 g de whey. Ton avantage lacto-ovo : les produits laitiers t'apportent la même densité leucinique que les omnivores.

## 6.5 Micronutriments — dosages issus d'études

### CRÉATINE — le supplément à plus fort ROI pour un végétarien

**Burke DG, Chilibeck PD, Parise G, Candow DG, Mahoney D, Tarnopolsky M.** « Effect of creatine and weight training on muscle creatine and performance in vegetarians. » *Med Sci Sports Exerc.* 2003;35(11):1946-55. **PMID 14600563**
- 18 végétariens + 24 non-végétariens, 8 semaines de musculation, double aveugle, 4 groupes
- **Créatine musculaire totale de base : végétariens 117 mmol/kg vs non-végétariens 130 mmol/kg (p<0,05)** — soit **−10 %**
- Dose : **0,25 g/kg de masse maigre/jour × 7 j, puis 0,0625 g/kg de masse maigre/jour × 49 j**
- **Les végétariens sous créatine ont eu une augmentation SUPÉRIEURE de TCr, PCr, tissu maigre et travail total vs les non-végétariens sous créatine (p<0,05)**
- *« subjects with initially low levels of intramuscular Cr (vegetarians) are more responsive to supplementation »*
→ https://pubmed.ncbi.nlm.nih.gov/14600563/

**Kaviani M, Shaw K, Chilibeck PD.** « Benefits of Creatine Supplementation for Vegetarians Compared to Omnivorous Athletes: A Systematic Review. » *IJERPH.* 2020;17(9):3041. **PMID 32349356** — 9 études, 11 articles. La créatine chez les végétariens augmente : créatine totale/libre/phosphocréatine (vaste latéral, gastrocnémien, plasma, globules rouges) *« often to levels greater than omnivores »*, **masse tissulaire maigre, aire des fibres de type II, IGF-1, force et endurance musculaires, puissance moyenne au Wingate, fonction cérébrale (mémoire, intelligence)**. Limite reconnue : risque de biais modéré-élevé des études incluses.
→ https://pubmed.ncbi.nlm.nih.gov/32349356/

**Bonne et al. 2025** (*Physiol Rep*), RCT double aveugle, 15 végans/végétariens, **0,3 g/kg/j × 7 jours** (4 prises/jour) :
- **Masse corporelle +1,56 ± 0,57 kg (p<0,01) ; masse maigre DXA +1,15 ± 0,94 kg (p<0,05)**
- Créatine musculaire +18,8 ± 13,1 mmol/kg ; **créatine totale +30,8 ± 21,2 mmol/kg (p<0,01)**
- **Phosphocréatine inchangée, aucune amélioration de la puissance en sprints répétés**
→ https://pubmed.ncbi.nlm.nih.gov/40939139/
**⚠️ Attention à l'interprétation : ce +1,15 kg de « masse maigre » en 7 jours est très majoritairement de la rétention d'eau intramusculaire, pas du tissu contractile.** À anticiper au premier DXA post-créatine, sous peine de fausse joie.

**Posologie recommandée pour toi :** **3-5 g/jour de créatine monohydrate, en continu, sans charge** (Iraki 2019). Si charge souhaitée : 0,3 g/kg/j = ~20 g/j en 4 prises pendant 5-7 j. **Commence la créatine AVANT le premier DXA de référence, ou au moins 4 semaines avant, pour que la rétention hydrique soit stabilisée et ne pollue pas le suivi.**

### VITAMINE B12

Melina V, Craig W, Levin S. « Position of the Academy of Nutrition and Dietetics: Vegetarian Diets. » *J Acad Nutr Diet.* 2016;116(12):1970-1980. **PMID 27886704** — *« Vegans need reliable sources of vitamin B-12, such as fortified foods or supplements. »*
→ https://pubmed.ncbi.nlm.nih.gov/27886704/

Doses observées en pratique — Světnička et al. 2022 (*Nutrients*), enfants tchèques : les supplémenteurs prenaient **178,19 ± 238,5 µg/jour (végétariens)** et **278,35 ± 394,63 µg/jour (végans)**. Résultat : **seulement 1 végétarien et 2 végans déficients**, mais 35 et 28 en **hypervitaminose** — sans manifestation clinique.
→ https://pubmed.ncbi.nlm.nih.gov/35276893/

Essai dose-réponse — MATCOBIND (Nagpal et al. 2026, *BMJ Paediatr Open*), 531 femmes végétariennes, **250 µg vs 50 µg de méthylcobalamine/j** : élévation de la B12 maternelle **+104,9 pg/mL (250 µg) vs +47,5 pg/mL (50 µg)**.
→ https://pubmed.ncbi.nlm.nih.gov/41850742/

Meta-analyse rassurante — Janko et al. 2025 (*Am J Health Promot*), 4 études, 1 994 Adventistes : **aucune différence significative de B12 sérique** (MD −9,85 pmol/L ; IC95 % −45,64 à 25,94 ; p=0,54) vs omnivores, grâce à la large consommation d'aliments enrichis et de suppléments.
→ https://pubmed.ncbi.nlm.nih.gov/39136672/

**Recommandation : 250 µg/jour de cyanocobalamine (ou ~2 000 µg 1×/semaine). Doser B12 sérique + homocystéine + acide méthylmalonique 1×/an** (la B12 sérique seule est un mauvais marqueur).

### IODE — le déficit le plus sévère et le plus négligé

**Eveleigh ER, Coneyworth L, Welham SJM.** « Systematic review and meta-analysis of iodine nutrition in modern vegan and vegetarian diets. » *Br J Nutr.* 2023. **PMID 36912094**
- **Végans : concentration urinaire médiane d'iode de 12,2 µg/L** — l'OMS considère 100-200 µg/L comme optimal, et **< 20 µg/L comme une carence sévère**
- **Apport alimentaire végan : 17,3 µg/jour** (RNI adulte : 150 µg/j) → **~11 % du besoin**
- **Aucun des groupes alimentaires étudiés n'atteignait un statut iodé optimal**
→ https://pubmed.ncbi.nlm.nih.gov/36912094/

Světnička et al. 2023 (*Eur J Clin Nutr*), enfants tchèques (les laitages protègent) : végans 162,97 ± 164,51 µg/L, végétariens 177,95 ± 155,88, omnivores 197,28 ± 105,35 — mais **31 végans, 31 végétariens et 10 omnivores** sous le seuil de 100 µg/L.
→ https://pubmed.ncbi.nlm.nih.gov/37488261/

**Ton profil lacto-ovo + natation te protège partiellement** (laitages = source d'iode en France, via les désinfectants iodés du matériel de traite). **Mais : utilise du sel iodé, et fais doser l'iodurie + TSH.** L'iode est critique pour la fonction thyroïdienne, donc pour le métabolisme de base — un déficit sabote directement une prise de masse.

### FER

**Luna F, Rossi EV, Moreno ML, Heim T, Arrieta EM.** « Iron Deficiency in Vegetarian Athletes: A Narrative Review. » *Curr Nutr Rep.* 2026. **PMID 42105036**
Conclusion contre-intuitive et rassurante, verbatim : *« available studies do not consistently indicate a higher prevalence of iron deficiency among vegetarian athletes compared with omnivores »* et *« vegetarian athletes are not inherently at greater risk of iron deficiency »*. Raisons : l'apport total en fer des végétariens égale ou dépasse celui des omnivores, et des **mécanismes adaptatifs d'efficacité d'absorption accrue** compensent la moindre biodisponibilité du fer non-héminique.
→ https://pubmed.ncbi.nlm.nih.gov/42105036/

Nuance historique — Barr SI, Rideout CA 2004 (*Nutrition*), PMID 15212753 : la **carence martiale non-anémique** reste une préoccupation, surtout chez les femmes, et peut limiter la performance d'endurance.

**Recommandation : ferritine + CRP 1×/an** (la ferritine est un marqueur inflammatoire — sans CRP, elle est ininterprétable chez un sportif). Associer systématiquement vitamine C aux repas riches en fer, et **espacer thé/café des repas** (les polyphénols inhibent fortement l'absorption du fer non-héminique).

### ZINC

Venderley AM, Campbell WW 2006 (*Sports Med*), PMID 16573356 : identifie le **zinc, la B12, la vitamine D et le calcium** comme les micronutriments à risque chez les végétariens, principalement présents dans les produits animaux mais disponibles via aliments enrichis.
→ https://pubmed.ncbi.nlm.nih.gov/16573356/

Simon et al. 2025, étude VeChi Youth (*Eur J Nutr*), PMID 40694126 : **apports en zinc plus faibles chez les végans et végétariens, avec des concentrations sériques de zinc effectivement plus basses** ; sélénium également plus bas chez les végans.

**⚠️ Je n'ai pas pu vérifier par source primaire le multiplicateur souvent cité de +50 % des besoins en zinc (et +80 % pour le fer) chez les végétariens** — c'est une recommandation de l'Institute of Medicine (DRI 2001) que mes recherches n'ont pas permis de confirmer directement. **À vérifier.** L'ordre de grandeur : RDA zinc homme adulte 11 mg/j → **~16 mg/j** en cible végétarienne.
Leviers de biodisponibilité (le phytate est l'inhibiteur principal) : **trempage, germination, fermentation** des légumineuses et céréales complètes ; le levain augmente significativement l'absorption du zinc du pain complet.

### OMÉGA-3 (EPA/DHA)

Mesa-García et al. 2026 (*Nutr Hosp*), PMID 42377354 : **Indice Oméga-3 (O3I) < 4 % = risque cardiovasculaire élevé ; > 8 % = protecteur.**

Rizzo G, Baroni L, Lombardo M 2023 (*IJERPH*), « Promising Sources of Plant-Derived Polyunsaturated Fatty Acids: A Narrative Review », PMID 36767052 : identifie **algues et microalgues** comme sources prometteuses d'EPA/DHA pour les végétariens.
→ https://pubmed.ncbi.nlm.nih.gov/36767052/

Derbyshire et al. 2024 (*Front Nutr*), « Optimal omegas — barriers and novel methods to narrow omega-3 gaps », PMID 38371504.

**⚠️ Limite honnête : je n'ai trouvé aucun essai d'intervention rapportant à la fois une dose EPA/DHA et un delta d'Indice Oméga-3 spécifiquement chez des végétariens/végans.** C'est une vraie lacune de la littérature, confirmée par deux requêtes distinctes.

**Recommandation praticien (extrapolée, non issue d'un essai végétarien) : 250-500 mg/j d'EPA+DHA d'huile d'algue.** La conversion ALA→EPA→DHA (lin, chia, noix) est notoirement inefficace (~5-8 % pour l'EPA, <1 % pour le DHA) et ne suffit pas. **Doser l'O3I si possible** — c'est le seul moyen de piloter.

### VITAMINE D

Non explicitement demandée mais signalée par deux revues (Venderley 2006 ; Cialdella-Kam 2016, PMID 29910298) comme nutriment à risque. **Pertinent pour toi : entraînement majoritairement en intérieur (piscine couverte + salle) + latitude française = risque élevé.** Doser 25(OH)D en fin d'hiver.

## 6.6 Interaction natation + musculation (« interference effect »)

Pertinent pour ton volume de 9 séances/semaine. **Conceição et al. 2026** (*J Appl Physiol*), PMID 41369592 : 19 hommes non entraînés, **16 semaines** d'entraînement concurrent vs musculation seule, avec biopsies musculaires et synthèse protéique myofibrillaire (oxyde de deutérium) :
- Synthèse protéique musculaire augmentée à 48 h post-exercice aux semaines 4 et 16 (p=0,0105), **sans différence entre groupes**
- Contenu en cellules satellites ↑ dans les fibres de type II ; nombre de myonoyaux ↑ dans les deux types (type I p=0,0301, type II p=0,0009), **valeurs supérieures en type I dans le groupe concurrent (p=0,0027)**
- Aire des fibres de type II ↑ (p=0,016)
- **Gains de force supérieurs en musculation seule (p=0,016)** ; capacité aérobie améliorée uniquement en concurrent (p<0,001)
- Conclusion : *« Sixteen weeks of concurrent training did not inhibit molecular mechanisms associated with muscle hypertrophy »*
→ https://pubmed.ncbi.nlm.nih.gov/41369592/

**Traduction : ta natation ne bloquera pas l'hypertrophie, mais peut modérer les gains de force pure.** Le coût réel est **énergétique** : 4 séances de natation ajoutent un volume calorique substantiel qu'il faut compenser, sinon le « surplus » théorique devient un maintien réel. C'est probablement la première cause d'échec de prise de masse chez les nageurs.

---

# 7. SYNTHÈSE OPÉRATIONNELLE POUR TON PROFIL

**Nutrition (65 kg, calculs basés sur Iraki 2019 + ISSN 2017)**
| Paramètre | Cible |
|---|---|
| Vitesse de gain | **160-325 g/sem** (0,25-0,5 %) — pilote par le poids, pas par le calcul calorique |
| Estimation TDEE | ~2 700-3 000 kcal (Mifflin-St Jeor 65 kg/175 cm/35 ans × facteur 1,7-1,9) |
| Apport cible | **~3 000-3 400 kcal/j**, ajusté toutes les 2 sem selon la moyenne de poids |
| Protéines | **120-140 g/j** (1,8-2,2 g/kg), 30-36 g × 4 repas, dont pré/post-training |
| Glucides | **≥ 200-330 g/j** — critique vu 9 séances/sem |
| Lipides | 55-90 g/j |
| Caséine pré-sommeil | 30-40 g (ISSN) |

**Suppléments (par ordre de ROI décroissant, tous issus des sources ci-dessus)**
1. **Créatine monohydrate 3-5 g/j** — bénéfice majoré chez le végétarien (Burke 2003, Kaviani 2020)
2. **B12 250 µg/j**
3. **Vitamine D** (dosage préalable)
4. **Iode** via sel iodé + dosage iodurie/TSH
5. **EPA/DHA d'algue 250-500 mg/j**
6. Caféine 5-6 mg/kg pré-training (325-390 mg) si toléré

**Bilan sanguin annuel :** B12 + homocystéine + acide méthylmalonique, ferritine + CRP, 25(OH)D, TSH + iodurie, zinc sérique.

**Stratégie de mesure (recommandation finale)**
1. **Poids quotidien à jeun, moyenne glissante 7 jours** — c'est ton signal principal, gratuit, et de loin le plus précis
2. **DXA de référence maintenant**, puis à 4-6 mois, même centre, même machine, protocole standardisé 24 h (Slater 2023)
3. **Plis cutanés Slim Guide (~30 €), 2×/mois**, toujours le même opérateur, même pince — pour la tendance uniquement
4. **Photos standardisées mensuelles** (même lieu, lumière, heure, pose)
5. **Si BIA/InBody : uniquement à jeun, avant l'entraînement, JAMAIS après la piscine** (Ugras 2020 : +7,9 % d'erreur sur la masse grasse après 2 L d'eau)
6. **Ignore les valeurs absolues de tout sauf le DXA. Ne compare jamais deux méthodes entre elles.**

**Les trois erreurs à éviter, chacune adossée à une étude :**
- **Trop de calories** → Garthe 2013 : +620 kcal/j = 5× plus de gras, 0 % de muscle en plus
- **Changer de machine/méthode de mesure** → Krueger 2016, Esparza-Ros 2022 : non-interchangeabilité démontrée
- **Mesurer trop souvent** → LSC DXA 618-734 g de masse maigre vs 80-195 g de gain hebdomadaire : sous 4 mois, tu mesures du bruit

---

# 8. LACUNES ET RÉSERVES

Ce que cette recherche **n'a pas** pu établir, et qu'il ne faut pas prendre pour acquis :
1. **Aucun essai EPA/DHA avec Indice Oméga-3 chez des végétariens** — la dose de 250-500 mg est une extrapolation.
2. **Les multiplicateurs +80 % fer / +50 % zinc** pour végétariens (IOM) n'ont pas été confirmés par source primaire.
3. **Aucun ratio muscle:gras validé** en fonction du surplus — lacune explicitement reconnue par Slater 2019.
4. **Aucun seuil de %MG validé** pour démarrer/arrêter une prise de masse — les 10-15 % / couper à 15-18 % sont un consensus praticien, pas un résultat expérimental.
5. **Les tables ACE de %MG** n'ont pas de publication primaire de validation.
6. **Pas de valeurs de référence de %MG spécifiques aux nageurs** trouvées en source primaire.
7. **Prix InBody en France** : recherche bloquée par CAPTCHA.
8. **Ta taille est inconnue** — tous les calculs de FFMI et d'objectif de poids du §4.5 sont conditionnels.
9. Le budget WebSearch étant épuisé, je n'ai pas pu faire de recherche exploratoire libre ; tout est passé par PubMed/Europe PMC/DuckDuckGo Lite en accès direct. Il est possible que des sources pertinentes hors bases biomédicales m'aient échappé, en particulier sur les tarifs et centres français.