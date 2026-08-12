# Training load metrics ACWR TRIMP sRPE TSS

*Rapport d'agent récupéré du transcript de la session b357e583 (2026-07-26), perdue au crash.*

## Rapport de recherche — Validité des métriques de charge d'entraînement pour l'auto-monitoring

**Sujet cible** : homme 30-40 ans, ~65 kg, très entraîné, non professionnel, natation 4x/sem + musculation 5x/sem (≈9 séances/semaine).

**Note de transparence méthodologique** : recherche effectuée via PubMed/Europe PMC (API REST), littérature primaire privilégiée. Deux points à signaler d'emblée : (1) je n'ai **pas** trouvé de publication *Sports Medicine* 2024 de Wang et al. intitulée « Are Acute:Chronic Workload Ratios of Any Use for Injury Prevention? » — la référence existante du groupe Wang/Shrier est Wang et al. 2020 *Sports Med*, complétée par une série 2022-2025 (détaillée plus bas) ; la citation demandée est vraisemblablement erronée. (2) Il n'existe **aucune rétractation ni erratum formel** sur Gabbett 2016 BJSM (vérifié : aucune notice indexée) — seulement des demandes publiées dans la littérature de lettres/éditoriaux.

---

# 0. Verdict exécutif

| Métrique | Verdict 2025-2026 | Niveau de preuve |
|---|---|---|
| **ACWR** (prédiction de blessure) | **Mort**. Artefact statistique, aucune preuve causale, seuils arbitraires | Critique méthodologique convergente + inférence causale (fort) |
| **ACWR** (usage descriptif) | Marginal, remplaçable par « variation % de la charge absolue » | Opinion d'expert |
| **sRPE** | **La métrique la plus valide et la plus rentable** pour ce profil | Méta-analyse (r=0.74) + >36 études de validation |
| **Monotonie/Strain (Foster)** | Plausible, preuve originale faible (n=25, 1998), jamais répliquée à haut niveau | Cohorte observationnelle unique |
| **TRIMP** | Valide en endurance cardiaque continue ; **invalide en musculation, dégradé en natation** | Validation convergente (modéré) |
| **TSS / CTL-ATL-TSB / modèle fitness-fatigue** | **Non identifiable statistiquement** ; composante « fatigue » sans valeur prédictive ajoutée | Analyse bayésienne 2025 (fort contre) |
| **Whoop Strain / Garmin Training Load / Polar Cardio Load** | **Algorithmes propriétaires non validés en tant que construits** dans la littérature évaluée par les pairs | Absence de preuve |
| **Volume musculation (séries dures/sem)** | **Meilleure métrique dose-réponse disponible** | Méta-régression bayésienne (fort) |
| **VBT / seuils de perte de vitesse** | Effets réels mais **seuil non reproductible d'une séance à l'autre** | Méta-analyse + étude de fiabilité (mitigé) |
| **RIR / RPE musculation** | Précision ±1 répétition, suffisant pour autorégulation | Étude de validité (modéré) |
| **CSS (critical swim speed)** | **Fiable et valide** (CV<4%) ; D' non fiable | Étude de fiabilité (fort) |
| **Questionnaires bien-être brefs** | **Supérieurs aux marqueurs objectifs** pour détecter la réponse à la charge | Revue systématique BJSM (fort) |
| **Blessure antérieure, sommeil, charge chronique absolue** | Les vrais prédicteurs | Revues systématiques + cohortes prospectives |

---

# 1. ACWR — anatomie d'une démolition

## 1.1 L'origine : Gabbett 2016

**Gabbett TJ. The training-injury prevention paradox: should athletes be training smarter and harder? *Br J Sports Med*. 2016;50(5):273-280.** PMID 26758673. DOI 10.1136/bjsports-2015-095788
https://pmc.ncbi.nlm.nih.gov/articles/PMC4789704/

Chiffres exacts de l'article princeps (**niveau de preuve : revue narrative — le plus bas niveau pour une recommandation**) :
- **« Sweet spot » : ACWR 0.8–1.3** (« could be considered the training "sweet spot" »)
- **« Danger zone » : ACWR ≥1.5** → risque de blessure « **2 à 4 fois supérieur dans les 7 jours suivants** »
- Bowlers de cricket : ACWR ≤0.99 → ~4 % de probabilité de blessure
- Course à très haute vitesse en rugby league : RR **2.7 (IC95 % 1.2–6.5)**
- Augmentations hebdomadaires ≥15 % → risque de blessure 21–49 % ; <10 % → risque <10 %
- Modèle prédictif rapporté : taux de vrais positifs 62 % (n=121 blessures), faux positifs 13 %, **rapport de vraisemblance positif 70.0 (IC95 % 45.1–108.8)** — ce dernier chiffre est mathématiquement invraisemblable pour une prédiction de blessure et constitue l'un des points d'attaque de la littérature critique.

Point crucial : la figure « courbe en U » qui a fait le tour du monde est une **illustration conceptuelle**, pas un résultat empirique agrégé. Elle est reproduite dans des milliers de présentations comme si elle était une méta-analyse.

**Statut de rétractation** : aucun avis de rétractation, correction ou expression of concern n'est indexé sur Gabbett 2016 (PMID 26758673) ni sur Blanch & Gabbett 2016. Les appels à retrait sont restés au stade de lettres et d'éditoriaux. **C'est un fait important : l'article le plus critiqué de la médecine du sport des 10 dernières années reste dans la littérature sans annotation.**

## 1.2 La démolition conceptuelle et statistique

**Impellizzeri FM, Tenan MS, Kempton T, Novak A, Coutts AJ. Acute:Chronic Workload Ratio: Conceptual Issues and Fundamental Pitfalls. *Int J Sports Physiol Perform*. 2020;15(6):907-913.** PMID 32502973. DOI 10.1123/ijspp.2019-0864
https://journals.humankinetics.com/view/journals/ijspp/15/6/article-p907.xml

**Niveau de preuve : critique méthodologique (théorie statistique + inférence causale).** Conclusion textuelle : *« there is no evidence supporting the use of ACWR in training-load-management systems or for training recommendations aimed at reducing injury risk »* et *« manipulating ACWR in practical settings in order to change injury rates remains a conjecture and an overinterpretation of the available data »*.

Griefs :
- **Couplage mathématique** : la charge aiguë (7 j) est incluse dans le dénominateur chronique (28 j) → corrélation spurieuse structurelle.
- **Propriétés statistiques du ratio** : distribution non normale, hétéroscédasticité, interprétation ambiguë (un ACWR de 1.5 ne signifie pas la même chose à 1000 UA/sem qu'à 5000 UA/sem).
- **Discrétisation arbitraire** (binning) : Andrade et al. ont recensé **14 méthodes de découpage différentes** dans 20 études.
- **Absence totale de tentative d'estimation d'effet causal.**

**Lolli L, Batterham AM, Hawkins R, Kelly DM, Strudwick AJ, Thorpe R, Gregson W, Atkinson G. Mathematical coupling causes spurious correlation within the conventional acute-to-chronic workload ratio calculations. *Br J Sports Med*. 2019;53(15):921-922.** PMID 29101104. DOI 10.1136/bjsports-2017-098110
https://europepmc.org/article/MED/29101104

Le contre-argument : **Coyne JOC, Nimphius S, Newton RU, Haff GG. Does Mathematical Coupling Matter to the Acute to Chronic Workload Ratio? *Int J Sports Physiol Perform*. 2019;14(10):1447-1454.** PMID 31672929 — corrélations couplé/découplé r = 0.55–0.99, effets « triviaux ». **Réfuté par** : Lolli L, Batterham AM, MacMillan G, Gregson W, Atkinson G. *Int J Sports Physiol Perform*. 2020;15(5):600. PMID 32240976. DOI 10.1123/ijspp.2019-0949 (le fait que couplé et découplé soient corrélés ne réfute pas le biais ; c'est une confusion entre association et biais d'estimation).

**Windt J, Gabbett TJ. Is it all for naught? What does mathematical coupling mean for acute:chronic workload ratios? *Br J Sports Med*. 2019;53(16):988-990.** PMID 29807930 — défense du camp Gabbett.

## 1.3 Le coup fatal : le dénominateur aléatoire

**Impellizzeri FM, Woodcock S, Coutts AJ, Fanchini M, McCall A, Vigotsky AD. What Role Do Chronic Workloads Play in the Acute to Chronic Workload Ratio? Time to Dismiss ACWR and Its Underlying Theory. *Sports Med*. 2021;51(3):581-592.** PMID 33151481. DOI 10.1007/s40279-020-01378-6
https://europepmc.org/article/MED/33151481

**Niveau de preuve : réanalyse de données + simulation.** Résultat : remplacer le dénominateur chronique par un **dénominateur artificiel/aléatoire** produit des associations avec la blessure **similaires** à l'ACWR réel. L'ACWR n'apporte donc rien au-delà de la charge aiguë brute. C'est une démonstration de destruction de construit.

**Réplication indépendante bayésienne** : **Carbone L, Sampietro M, Cicognini A, García-Sillero M, Vargas-Molina S. Is the Relationship between Acute and Chronic Workload a Valid Predictive Injury Tool? A Bayesian Analysis. *J Clin Med*. 2022;11(19):5945.** PMID 36233815. DOI 10.3390/jcm11195945 — footballeurs argentins : *« the ACWR ratio, using internal load monitoring, is no better than a synthetic ACWR created from a random denominator to predict the probability of injury »*.

## 1.4 Le problème d'inférence causale (2020-2026) — la littérature la plus solide

Groupe Shrier/Wang (McGill), **niveau de preuve : épidémiologie causale appliquée + cohortes prospectives**.

| Étude | Design / n | Résultat clé |
|---|---|---|
| **Wang C, Vargas JT, Stokes T, Steele R, Shrier I. Analyzing Activity and Injury: Lessons Learned from the ACWR. *Sports Med*. 2020;50(7):1243-1254.** PMID 32125672. DOI 10.1007/s40279-020-01280-1 | Revue méthodologique | Ratios inadaptés pour représenter un changement d'activité ; problèmes d'EWMA, de discrétisation, de données éparses, biais chez les blessés. Recommande des stratégies d'inférence causale. |
| **Wang C, Stokes T, Vargas JT, Steele R, Wedderkopp N, Shrier I. Predicting Injury Risk Over Changes in Physical Activity in Children Using the ACWR. *Am J Epidemiol*. 2022;191(4):665-673.** PMID 34849538. DOI 10.1093/aje/kwab280 | Cohorte prospective, **n=1 660 enfants 6-17 ans**, GAMM | Risque de blessure **plat à ~3 %** entre −60 % et **+30 %** de variation d'activité ; monte à **4.5 %** pour un triplement. **Aucune courbe en U, aucun « sweet spot »**. |
| **Wang C, Kaufman JS, Steele RJ, Shrier I. Target trial framework for determining the effect of changes in training load on injury risk. *BMJ Open Sport Exerc Med*. 2024;10(3):e002037.** PMID 38975026. DOI 10.1136/bmjsem-2024-002037 | Commentaire méthodologique | Il faut émuler un essai randomisé hypothétique ; les analyses ACWR ne définissent même pas une question causale. |
| **Wang C, Kaufman JS, Shrier I. Exposure misclassification: an "immortal time" bias in observational studies of training load and injury. *J Clin Epidemiol*. 2024;176:111581.** PMID 39447997. DOI 10.1016/j.jclinepi.2024.111581 | Commentaire méthodologique | La charge est souvent mesurée **à la fin** de la période de suivi → les blessés précoces ont mécaniquement une charge plus basse. **Biais de temps immortel** → explique artificiellement le « paradoxe » (charge élevée = protection). |
| **Wang C, Eliason P, Galarneau JM, Emery CA, Yusuf S, Steele RJ, Kaufman JS, Shrier I. The intention-to-treat effect of changes in planned participation on injury risk in adolescent ice hockey players: A target trial emulation. *J Sci Med Sport*. 2025;28(2):132-139.** PMID 39490317. DOI 10.1016/j.jsams.2024.09.007 | **Émulation d'essai cible, n=2 633 joueurs, 115 821 player-trials** | Risque de base 1.9 %. RR **1.62** (×2 de participation), **1.91** (×3), **2.35** (×5) vs baseline 4 semaines. **« Injury risk increases consistently (no sweet spots) »** → relation **monotone croissante**, pas en U. |
| **Wang C, Abrahamowicz M, Beauchamp ME, Kaufman JS, Steele RJ, Jespersen E, Wedderkopp N, Shrier I. Time-Varying Associations Between Physical Activity and Injury Risk Among Children. *Paediatr Perinat Epidemiol*. 2026;40(2):210-217.** PMID 40518591. DOI 10.1111/ppe.70040 | **Weighted cumulative exposure, n=1 667**, fenêtre 20 semaines | Activité **il y a 10-20 semaines = protectrice** ; activité **il y a 2-9 semaines = risque accru**. Enfants très actifs récemment après inactivité : **HR 1.63**. → La bonne fenêtre chronique est **~5 mois**, pas 28 jours. Détruit le choix 7:28. |

**Healthy worker survivor effect / confusion variable dans le temps (2026)** :
**Yu Y, Hu G. The Load Management Paradox: Correcting the Healthy-Worker Survivor Effect in NBA Injury Modeling. arXiv:2603.26935 (soumis 27 mars 2026).**
https://arxiv.org/abs/2603.26935
**Niveau de preuve : preprint méthodologique (non revu par les pairs) — à pondérer.** n=78 594 observations joueur-match, 771 joueurs, 2 439 blessures, 3 saisons NBA. Modèle marginal structurel piecewise-exponentiel (IPTW + WCE). Conclusion : conditionner sur la participation induit un **biais de collider sévère** piloté par une aptitude latente non observée → l'association « charge élevée = moins de blessures » s'inverse vers le positif après correction (atténuation 1-2 % à 63-78 % selon la pénalisation). **C'est l'explication mécaniste du « paradoxe » de Gabbett : ce n'est pas un paradoxe, c'est un biais de sélection.**

## 1.5 Les revues systématiques : ce qu'elles disent vraiment

| Revue | n | Verdict |
|---|---|---|
| **Griffin A, Kenny IC, Comyns TM, Lyons M. *Sports Med*. 2020;50:561-580.** PMID 31691167. DOI 10.1007/s40279-019-01218-2 | 22 articles, NOS médian 8 | Favorable à l'ACWR dans un système multifactoriel ; recommande EWMA. **Pré-démolition, à considérer comme obsolète.** |
| **Andrade R, Wik EH, Rebelo-Marques A, Blanch P, Whiteley R, Espregueira-Mendes J, Gabbett TJ. *Sports Med*. 2020;50:1613-1635.** PMID 32572824. DOI 10.1007/s40279-020-01308-6 | 20 études, **2 375 blessures, 1 234 athlètes** (âge moyen 24 ans) | **95 % des études utilisent la version couplée** ; blocs 1:4 semaines ; **14 méthodes de binning différentes**. Association ACWR élevé ↔ blessure, mais « hétérogénéité méthodologique limitant la force des recommandations ». |
| **Qin W, Li R, Chen L. Acute to chronic workload ratio (ACWR) for predicting sports injury risk: a systematic review and meta-analysis. *BMC Sports Sci Med Rehabil*. 2025.** PMID 41029871. DOI 10.1186/s13102-025-01332-x | **22 études de cohorte** | Fenêtre 0.8-1.3 = incidence la plus basse, **56 % (IC95 % 0.14–0.94)** — un intervalle de confiance de cette largeur est une non-information. Conclusion des auteurs : **application prudente en raison de la variabilité méthodologique et de l'hétérogénéité**. |

## 1.6 EWMA vs moyenne glissante

Le débat Williams et al. 2017 (BJSM) proposant l'EWMA comme supérieure a été absorbé par la critique plus fondamentale : **si le construit est invalide, la méthode de lissage est sans objet** (Impellizzeri 2020, Wang 2020). Étude de comparaison récente : **Cloosterman KLA et al. Comparison of Weekly Training Load and ACWR Methods to Estimate Change in Training Load in Running. *J Athl Train*. 2024.** PMID 38291782. À noter aussi **Cloosterman KLA et al. Association Between GPS-Based Training Load and Injury Risk in Recreational Runners: A Large Prospective Study. *J Athl Train*. 2026.** PMID 42181776 — pertinent car c'est une population récréative.

Et pour la course, à grande échelle : **Schuster Brandt Frandsen J et al. How much running is too much? Identifying high-risk running sessions in a 5200-person cohort study. *Br J Sports Med*. 2025.** PMID 40623829 — l'unité pertinente est **la séance individuelle à risque**, pas un ratio hebdomadaire.

## 1.7 Consensus 2025-2026

**L'ACWR est mort comme prédicteur de blessure.** Position adossée à :
- **West S, Shrier I, Impellizzeri FM, Clubb J, Ward P, Bullock G. Training-Load Management Ambiguities and Weak Logic: Creating Potential Consequences in Sport Training and Performance. *Int J Sports Physiol Perform*. 2025;20(3):481-484.** PMID 39255956. DOI 10.1123/ijspp.2024-0158 — critique des recommandations arbitraires (règle des 10 %, 0.8-1.3, etc.) comme dépourvues de base scientifique.
- **Impellizzeri FM, Shrier I, McLaren SJ, Coutts AJ, McCall A, Slattery K, Jeffries AC, Kalkhoven JT. Understanding Training Load as Exposure and Dose. *Sports Med*. 2023;53(9):1667-1679.** PMID 37022589. DOI 10.1007/s40279-023-01833-0 — cadre épidémiologique : *« if it cannot be connected to a plausible mediator of a relevant response (outcome), it is likely of little use in practice »*.
- **Kalkhoven JT, Watsford ML, Coutts AJ, Edwards WB, Impellizzeri FM. Training Load and Injury: Causal Pathways and Future Directions. *Sports Med*. 2021;51(6):1137-1150.** PMID 33400216. DOI 10.1007/s40279-020-01413-6 — la charge d'entraînement (interne, psychophysiologique) n'est **pas** un substitut de la charge mécanique tissulaire, qui est le vrai médiateur de la blessure de surcharge.

**Usage résiduel légitime** : purement **descriptif**, comme signal d'alerte grossier sur un changement relatif. Mais « j'ai augmenté de 40 % cette semaine par rapport à mes 4 dernières » est strictement plus informatif, plus interprétable et sans artefact que « mon ACWR est à 1.4 ». **Recommandation : abandonner le ratio, suivre la charge absolue et sa variation en pourcentage.**

Signalons que la publication ACWR continue massivement en 2025-2026 (IA, clustering, feature engineering — PMID 42099088, 40700417, 42051624). **Ce n'est pas un signal de validité : c'est de la production académique sur un construit mort.**

---

# 2. sRPE / session-RPE (Foster)

## 2.1 Les articles fondateurs

**Foster C. Monitoring training in athletes with reference to overtraining syndrome. *Med Sci Sports Exerc*. 1998;30(7):1164-1168.** PMID 9662690. DOI 10.1097/00005768-199807000-00023
https://europepmc.org/article/MED/9662690
**Niveau : cohorte observationnelle unique, n=25 athlètes expérimentés.** Introduction de :
- **Charge séance = RPE (CR-10) × durée (min)** → unités arbitraires (UA)
- **Monotonie = moyenne des charges quotidiennes / écart-type des charges quotidiennes** (sur 7 jours)
- **Strain = charge hebdomadaire totale × monotonie**
Résultat : *« a high percentage of illnesses could be accounted for when individual athletes exceeded individually identifiable training thresholds, mostly related to the strain of training »*.
**Limite critique : n=25, design observationnel, seuils individuels identifiés post-hoc. Ce résultat n'a jamais été répliqué avec un design robuste.** La monotonie et le strain doivent être traités comme **hypothèses heuristiques, pas comme preuves** (niveau : cohorte unique / opinion d'expert dérivée).

**Foster C, Florhaug JA, Franklin J, Gottschall L, Hrovatin LA, Parker S, Doleshal P, Dodge C. A new approach to monitoring exercise training. *J Strength Cond Res*. 2001;15(1):109-115.** PMID 11708692. DOI 10.1519/1533-4287(2001)015<0109:ANATME>2.0.CO;2
https://europepmc.org/article/MED/11708692
Validation contre méthode FC : *« the relationship between the exercise score derived using the session RPE method and the HR method was highly consistent, although the absolute score was significantly greater with the session RPE method »*. Conclusion : méthode valide, **indépendante du mode et de l'intensité**.

## 2.2 Validité — les chiffres

**Méta-analyse la plus solide** :
**Liu H, Yang W, Liu H, Bao D, Cui Y, Ho IMK, Li Q. Meta-analysis of criterion-related validity of session-RPE in adolescent athletes. *BMC Sports Sci Med Rehabil*. 2023;15:96.** PMID 37573328. DOI 10.1186/s13102-023-00712-5
https://europepmc.org/article/MED/37573328
**Niveau : méta-analyse.** 1 798 études screenées → **16 incluses**. Corrélation sRPE ↔ charge FC :
- **globale r = 0.74** (forte à très forte)
- **CR-10 : r = 0.69** (Fisher's z = 0.85)
- **CR-100 : r = 0.80** (Fisher's z = 1.09) → **la CR-100 est supérieure**
Conclusion : sRPE utilisable **en méthode autonome** (stand-alone).

**Revue de validation** : **Haddad M, Stylianides G, Djaoui L, Dellal A, Chamari K. Session-RPE Method for Training Load Monitoring: Validity, Ecological Usefulness, and Influencing Factors. *Front Neurosci*. 2017;11:612.** PMID 29163016. DOI 10.3389/fnins.2017.00612 — **36 études de validation** recensées, méthode utilisable seule.

**Corrélations rapportées, par contexte** (niveau : études de validité concurrente) :

| Contexte | r vs référence FC | Source |
|---|---|---|
| Football australien (CR-10 et CR-100) | **r = 0.83** vs TRIMP Banister et Edwards | Scott TJ et al. *J Strength Cond Res*. 2013;27:270-276. PMID 22450253 |
| Football canadien (n=20, 713 séances) | **r = 0.65–0.91** (Polar TRIMP), **0.69–0.91** (Edwards) | Clarke N et al. *J Strength Cond Res*. 2013. PMID 23222076 |
| Handball féminin élite (2026) | **r = 0.78** vs TRIMP | Struzik A, Nadobnik J, Stępień-Słodkowska M. *Sci Rep*. 2026. PMID 42162102 |
| Aviron professionnel (n=30, 194 séances) | **r = 0.758** (IC95 % 0.543–0.876) ; ICC 0.755. **Ergomètre r = 0.811 ; entraînement fonctionnel r = 0.258** | Dai X, Yan J, Bi X. *BMC Sports Sci Med Rehabil*. 2025. PMID 40646576 |
| Danse (96 séances) | **r = 0.72** vs Edwards TL | Surgenor B, Wyon M. *Med Probl Perform Art*. 2019. PMID 30826815 |
| Course en extérieur (n=12) | **sRPE vs TRIMP r = 0.49** ; sRPE vs charge biomécanique cumulée **r = 0.25** | Scheltinga BL, Buurke JH, Kok JN, Reenalda J. *Sports Med Open*. 2026. PMID 41758294 |

**Point capital de Scheltinga 2026 et Dai 2025 : les différentes métriques de charge ne mesurent pas la même chose.** Corrélations faibles à modérées entre sRPE, TRIMP et charge mécanique → **elles ne sont pas interchangeables**. Le sRPE capture la charge psychophysiologique globale ; il ne capture **pas** la charge mécanique tissulaire (le médiateur des blessures de surcharge, cf. Kalkhoven 2021).

## 2.3 Musculation

**Day ML, McGuigan MR, Brice G, Foster C. Monitoring exercise intensity during resistance training using the session RPE scale. *J Strength Cond Res*. 2004;18(2):353-358.** PMID 15142026. DOI 10.1519/R-13113.1
https://europepmc.org/article/MED/15142026
**Niveau : étude de validité/fiabilité.** n=9 hommes + 10 femmes, 3 intensités (50 %/10RM, 70 %/10RM, 90 %/10RM). sRPE discrimine les intensités (H > M > L, p≤0.05). **ICC de fiabilité du sRPE = 0.88.**

**Egan AD, Winchester JB, Foster C, McGuigan MR. Using session RPE to monitor different methods of resistance exercise. *J Sports Sci Med*. 2006;5:289-295.** PMID 24260002 — n=14, sRPE discrimine traditionnel vs super-slow vs puissance maximale.

**Revue 2025 sur les échelles RPE en musculation** : **Petro JL, Ferrari G, Cardozo LA, Vargas-Molina S, Carbone L, Kreider RB, Bonilla DA. Rating of Perceived Exertion Scales in Resistance Training: A Systematic Review. *Sports Health*. 2025;17(1).** PMID 38910451. DOI 10.1177/19417381241260412 — **18 études**, corrélations positives modérées entre échelles RPE, vitesse moyenne et % 1RM. OMNI-RES et RIR sont les deux échelles principales.

## 2.4 Natation

**Wallace LK, Slattery KM, Coutts AJ. The ecological validity and application of the session-RPE method for quantifying training loads in swimming. *J Strength Cond Res*. 2009;23(1):33-38.** PMID 19002069. DOI 10.1519/JSC.0b013e3181874512
https://europepmc.org/article/MED/19002069
**Niveau : étude de validité écologique.** n=12 nageurs compétitifs, 20 séances. Corrélations **individuelles** :
- sRPE ↔ méthodes basées FC : **r = 0.55–0.94** (p<0.05)
- sRPE ↔ distance : **r = 0.37–0.81** (p<0.05)
Note : l'amplitude 0.55–0.94 montre une **forte variabilité inter-individuelle** — l'étalonnage doit être personnel.

**García-Ramos A et al. *Eur J Sport Sci*. 2015.** PMID 24942164. DOI 10.1080/17461391.2014.922621 — TRIMP corrigé (TRIMPc) chez nageurs élite : **r = 0.724** avec sRPE ; TRIMPc **~9 % supérieur** au TRIMP classique. Confirme que le TRIMP standard **sous-estime** la charge en natation intervallée.

## 2.5 Timing de collecte et échelle

**Uchida MC, Teixeira LF, Godoi VJ, Marchetti PH, Conte M, Coutts AJ, Bacurau RF. Does the timing of measurement alter session-RPE in boxers? *J Sports Sci Med*. 2014;13(1):59-65.** PMID 24570606
https://europepmc.org/article/MED/24570606
**Niveau : essai croisé, n=8 boxeurs, 3 intensités.** *« There was no significant effect of measurement time on session-RPE values »* — mesures à 10 ou 30 min post-exercice équivalentes.

**Rebelo A, Pereira JR, Martinho DV, Valente-Dos-Santos J. RPE in professional volleyball: a systematic review. *J Hum Kinet*. 2023;86:107-118.** PMID 37229414. DOI 10.5114/jhk/161614 — **14 études**, toutes CR-10. Recommandation : collecte **10 à 30 min après la fin**, et formulation **« à quel point la séance était-elle difficile/intense ? »** plutôt qu'une question générique.

**Facteurs contaminants (à connaître pour l'auto-monitoring)** :
- **Présence de pairs** : le sRPE augmente en présence d'autrui vs réponse écrite isolée — **Minett GM, Fels-Camilleri V, Bon JJ, Impellizzeri FM, Borg DN. Peer Presence Increases Session Ratings of Perceived Exertion. *Int J Sports Physiol Perform*. 2022;17(1):106-110.** PMID 34560668. → **Corollaire pour ce sujet : noter son RPE seul, sur téléphone, sans partenaire d'entraînement à côté.**
- **Perception du temps** : la durée subjective biaise la charge estimée — **Edwards AM et al. *J Strength Cond Res*. 2024.** PMID 39808816 : séances agréables perçues plus courtes, désagréables plus longues (P<0.01). → **Utiliser la durée chronométrée réelle, jamais estimée.**
- **RPE terminal** : le sRPE est indépendant du RPE de fin de séance — Hornsby JH et al. *J Strength Cond Res*. 2013. PMID 23302757.

**Verdict sRPE : la seule métrique de ce dossier qui combine validité méta-analytique (r=0.74), fiabilité (ICC 0.88), applicabilité multi-modale (musculation ET natation), coût nul et réplication massive.**

---

# 3. TRIMP et variantes

## 3.1 Les variantes

| Variante | Formule / principe | Validité | Limite |
|---|---|---|---|
| **Banister TRIMP** | durée × ΔFC ratio × facteur exponentiel (pondération lactate, sexe-spécifique) | r = 0.58–0.83 vs sRPE | Pondération générique, non individualisée |
| **Edwards TRIMP** (summated HR zones) | Σ (temps en zone i × coefficient i, 1-5) | r = 0.52–0.92 vs sRPE selon sport | Zones arbitraires |
| **Lucia TRIMP** | 3 zones délimitées par VT1/VT2 | Prédit la redistribution leucocytaire en VTT enduro (Kirkwood 2021, PMID 33926145) mais la vibration était un meilleur prédicteur (ΔR² 0.63–0.89) | Nécessite un test d'effort avec seuils ventilatoires |
| **iTRIMP / TRIMPᶦ (Manzi)** | facteur exponentiel dérivé de la **courbe lactate-FC individuelle** | **La plus valide.** Manzi V et al. *Am J Physiol Heart Circ Physiol*. 2009;296:H1733-40. PMID 19329770 : relation dose-réponse avec paramètres du SNA **r² = 0.90–0.99**. Malone S, Collins K. *J Strength Cond Res*. 2016. PMID 27776080 : iTRIMP ↔ VO₂max **r=0.77**, économie de course **r=0.78**, Yo-Yo **r=0.60–0.69** | **Exige un test lactate individuel** → non praticable pour un récréatif |

Fiabilité générale : **Ulmer J et al. *Biol Sport*. 2019;36(2).** PMID 31223197 — erreur typique **12.2 %**, corrélation test-retest **r = 0.75**.

## 3.2 Pourquoi le TRIMP est inadapté à ce sujet

**En musculation — niveau de preuve : rationnel physiologique + validation indirecte (faible-modéré).** La FC pendant un travail de force est déterminée par la pression intra-thoracique, la manœuvre de Valsalva, la densité des séries et la masse musculaire recrutée — **pas** par la contrainte mécanique ni la proximité de l'échec, qui sont les vrais médiateurs de l'adaptation et du dommage. Un 3×3 à 90 % 1RM (contrainte mécanique maximale) génère une FC moyenne inférieure à un circuit léger. **Aucune étude n'établit la validité du TRIMP comme mesure de dose en musculation.** Corrélat empirique : **Falk Neto JH et al. *Front Physiol*. 2020;11:919.** PMID 32903483 — en fitness fonctionnel (modalité mixte force/métabolique), le **sRPE était supérieur au TRIMP d'Edwards et de Banister** ; seul le sRPE corrélait avec le lactate à 30 min post-séance (**r = 0.596, p = 0.015**).

**En natation — niveau de preuve : modéré.** Trois problèmes cumulés :
1. **Bradycardie d'immersion et position horizontale** → FC systématiquement abaissée pour une même consommation d'oxygène par rapport au travail terrestre (physiologie établie ; **niveau : mécanisme physiologique, pas d'essai dédié identifié dans cette recherche**).
2. **Nature intervallée** → le TRIMP standard sous-estime : correction nécessaire de **~9 %** (García-Ramos 2015, PMID 24942164).
3. **Contrainte pratique** : mesure FC fiable en bassin nécessite une ceinture waterproof avec mémoire (Polar H10 : validé, concordance ≥0.99 vs ECG, MAPE <1 % — **Blalock ACE, Riemann BL, Flatt AA. *Auton Neurosci*. 2026.** PMID 42275859), pas un capteur optique poignet (dégradation marquée à l'effort — **Moghaddam M et al. *Sensors*. 2025.** PMID 41516615 : précision maximale au repos, dégradation progressive avec l'intensité du mouvement).

**Verdict TRIMP : à ne pas utiliser pour ce profil.** Le rapport effort/information est défavorable et la validité de construit s'effondre sur les deux modalités pratiquées.

---

# 4. TSS, PMC (CTL/ATL/TSB), modèles fitness-fatigue, wearables

## 4.1 Le modèle de Banister et sa descendance

Le TSS (TrainingPeaks), le CTL/ATL/TSB du Performance Management Chart, le Fitness/Fatigue d'Intervals.icu, le Training Load Focus de Garmin, le Cardio Load de Polar sont tous des dérivés d'un même modèle : **la réponse impulsionnelle de Banister (1975)**, où la performance = fitness (constante de temps longue, ~42 j) − fatigue (constante de temps courte, ~7 j).

**La critique décisive (2025)** :
**Marchal A, Benazieb O, Weldegebriel Y, Méline T, Imbach F. Statistical flaws of the fitness-fatigue sports performance prediction model. *Sci Rep*. 2025;15.** PMID 39881202. DOI 10.1038/s41598-025-88153-7
https://europepmc.org/article/MED/39881202
**Niveau : analyse statistique bayésienne — fort.** Résultats :
- Le modèle est **mal conditionné** (« ill-conditioned »)
- **Mauvaise identifiabilité des paramètres de fitness et de fatigue** (les paramètres ne sont pas estimables de façon unique à partir des données)
- **L'ajout des paramètres de fatigue n'améliore pas significativement la capacité prédictive (p > 0.40)**

**Conséquence directe : le CTL, l'ATL et le TSB de TrainingPeaks n'ont pas de fondement statistique solide. La « forme » (TSB) est un nombre calculé à partir d'un modèle dont on a démontré qu'il ne peut pas être identifié à partir des données. Les constantes de temps par défaut (7 et 42 jours) sont des valeurs d'usine, non individualisées, et le modèle mal conditionné signifie qu'on ne peut de toute façon pas les récupérer à partir de vos données.**

Contre-point (à charge modérée) : **Wang W, Zhao Y, Hou X, Yu W, Ren H. *PLoS One*. 2025.** PMID 41335608 — n=13, 12 semaines de cyclisme, **R² 0.61–0.95** avec sélection d'indicateurs optimaux, mais **R² minimum de 0.32** chez certains individus. Autrement dit : après optimisation individuelle et sélection post-hoc des indicateurs, le modèle explique entre 32 % et 95 % de la variance. **Ce n'est pas un outil de pilotage.**

Développement 2026 : **Kontro H, Mastracci A, Cheung SS, MacInnis MJ. The three-dimensional impulse-response model. *PLoS One*. 2026.** PMID 41650016 — reconnaît que réduire la charge à une seule métrique en supposant que la réponse adaptative est indépendante du type d'entraînement est faux. **Cela invalide au passage l'idée même d'un « TSS » unique agrégeant natation et musculation.**

Application à l'overreaching : **Busso T, Chalencon S. *Eur J Appl Physiol*. 2025.** PMID 39709585 — modèle à paramètres variables dans le temps (moindres carrés récursifs) distinguant fatigue aiguë et surcharge chez des nageurs. **Recherche, pas outil pratique.**

## 4.2 TSS spécifiquement

Le TSS est défini à partir du **FTP** (puissance critique fonctionnelle) : TSS = (durée × NP × IF) / (FTP × 3600) × 100. **Il exige une mesure de puissance externe.** En natation il n'existe pas de mesure de puissance ; le « swim TSS » de TrainingPeaks est dérivé du **Threshold Pace** (fonctionnellement équivalent au CSS, voir §6). En musculation, **il n'existe aucune définition valide du TSS** — les implémentations sont des approximations FC ou RPE ad hoc.

**Je n'ai identifié aucune étude évaluée par les pairs validant le TSS comme mesure de dose, ni validant le TSB comme prédicteur de performance.** C'est en soi le résultat le plus important : une métrique utilisée par des millions d'athlètes sans littérature de validation.

## 4.3 Wearables — ce qui est validé et ce qui ne l'est pas

**Ce qui EST validé (niveau : études de validité concurrente, modéré à fort)** :

| Mesure | Validité | Source |
|---|---|---|
| **FC par ceinture pectorale (Polar H10)** | Concordance ≥0.99 vs ECG, MAPE <1 %, LoA95 % −1.5 à +1.7 ms | Blalock ACE, Riemann BL, Flatt AA. *Auton Neurosci*. 2026;265:103447. PMID 42275859. DOI 10.1016/j.autneu.2026.103447 |
| **FC PPG au repos / sommeil** | Bias minimal, CCC >0.99 au repos ; **dégradation avec l'intensité** ; brassard (Whoop) et Polar Verity Sense > poignet | Moghaddam M, Collins JP, Gardner CE, Rabel MC. *Sensors*. 2025;26(1):176. PMID 41516615 |
| **VO₂max Garmin (algorithme Firstbeat)** | Valide/acceptable dans **7 études** vs mesure de référence | Železnik Mežan L. *Front Sports Act Living*. 2025. PMID 41477023. DOI 10.3389/fspor.2025.1707991 |
| **Seuil lactate estimé (wearables)** | Validé dans **3 études seulement** ; utilité douteuse en sport élite | idem |
| **VFC (RMSSD) en ultra-court terme** | Mesure robuste, associée à l'activité parasympathique | Esco MR, Fields AD, Mohammadnabi MA, Kliszczewicz BM. *Sensors*. 2025;26(1):3. PMID 41516438 |
| **Durée de sommeil (Whoop, Garmin)** | Utilisable en suivi longitudinal ; sensible aux perturbations (−11.3 min par heure de décalage horaire, n=52) | Maynard JR et al. *Sports Health*. 2026. PMID 41272436 |

**Ce qui n'est PAS validé (absence de preuve, pas preuve d'absence — mais après une recherche ciblée, l'absence est frappante)** :
- **Whoop Strain** (échelle 0-21) : aucune étude de validation de construit identifiée. C'est une transformation propriétaire non publiée de la charge cardiaque, avec les mêmes limites que le TRIMP (donc invalide en musculation, dégradée en natation), habillée d'une échelle non linéaire arbitraire.
- **Garmin Training Load / Acute Load / Training Status / Load Focus** : aucune validation par les pairs identifiée. Repose sur l'EPOC estimé par Firstbeat — **l'algorithme VO₂max de Firstbeat est validé, mais son extrapolation en score de charge ne l'est pas.**
- **Polar Cardio Load / Muscle Load / Perceived Load** : aucune validation identifiée.
- **Intervals.icu Fitness/Fatigue/Form** : implémentation ouverte du modèle de Banister → hérite intégralement des défauts démontrés par Marchal 2025 (non-identifiabilité). Son avantage sur TrainingPeaks est la transparence, pas la validité.

**Étude de référence sur les scores de « readiness » composites** : **Spetz L, Rogestedt J, Nilsson R, Mattsson CM, Larsen FJ. *Sports Med Open*. 2025.** PMID 41369808 — n=20 athlètes d'endurance élite, 1 an. Corrélations entre questions de readiness et leurs contreparties objectives **r = 0.39–0.81**, avec forte variabilité individuelle. Conclusion : **les analyses personnalisées sont plus précises que les moyennes de groupe** → un score « readiness » calibré sur une population moyenne est peu informatif pour un individu.

**Verdict wearables : conserver le hardware (FC, sommeil, VFC), ignorer les scores composites propriétaires.** Le capteur est validé ; l'algorithme qui l'agrège en un score marketing ne l'est pas.

---

# 5. Musculation — les métriques qui comptent

## 5.1 La dose de référence : les séries hebdomadaires

**Pelland JC, Remmert JF, Robinson ZP, Hinson SR, Zourdos MC. The Resistance Training Dose Response: Meta-Regressions Exploring the Effects of Weekly Volume and Frequency on Muscle Hypertrophy and Strength Gains. *Sports Med*. 2026 Feb;56(2):481-505.** PMID 41343037. DOI 10.1007/s40279-025-02344-w
https://pubmed.ncbi.nlm.nih.gov/41343037/
**Niveau : méta-régression bayésienne — le plus haut niveau disponible sur cette question.** **67 études, 2 058 participants** (79.1 % hommes, 20.9 % femmes ; âge moyen 25.16 ± 5.22 ans).
- **Probabilité postérieure que la pente marginale du volume dépasse zéro : 100 % pour l'hypertrophie ET pour la force.**
- **Rendements décroissants** dans les deux cas, **plus marqués pour la force** que pour l'hypertrophie.
- **Fréquence** : probabilité postérieure 100 % pour la force ; **<100 % pour l'hypertrophie** → la fréquence compte davantage pour la force que pour la masse, à volume égal.

**Traduction opérationnelle : le nombre de séries dures par groupe musculaire par semaine est la métrique de dose la mieux étayée en musculation. Point.** Aucune autre métrique de ce dossier ne bénéficie d'un niveau de preuve comparable.

Nuances importantes :
- **Robinson ZP, Steele J, Helms ER, Trexler ET, Hall ME, Huang C, Pelland JC, Remmert JF, Hinson SR, Mikula SA, Hamaïde AA, Zourdos MC. bioRxiv 2025.** DOI 10.1101/2025.07.24.666533 — design unilatéral intra-sujet répliqué, n=16 récréatifs, 2 phases de 11 semaines. **~16 vs ~8 séries/sem** : avantage hypertrophique détectable (**+1.8 cm² [95 % HDI : 0.29 ; 3.41], probabilité postérieure 98.77 %**) mais **pas d'avantage sur la force maximale** (+3.48 kg [95 % HDI : −5.1 ; 12.15]). **Et : « gross variability in training outcomes does not necessarily indicate true inter-individual differences »** — la variabilité apparente des réponses individuelles est largement du bruit de mesure. **Preprint, non revu par les pairs.**
- **Camargo JBB et al. *J Appl Physiol*. 2026.** PMID 42461790 — une progression de volume de **+120 %/semaine n'a pas atténué l'hypertrophie** vs +20 % chez des sujets entraînés. **Contredit directement la logique de « pics dangereux » de l'ACWR appliquée à la musculation.**
- **Enes A et al. *J Sports Sci*. 2025.** PMID 39869076 — **+4 séries toutes les deux semaines** : meilleure progression du 1RM que le volume constant, **sans bénéfice supplémentaire sur l'épaisseur musculaire**.

## 5.2 Volume-load (séries × reps × kg) et tonnage

**Niveau : modéré.** Utilité démontrée :
- **Hornsby WG et al. *Sports*. 2018;6(4):137.** PMID 30400302 — volume-load avec et sans déplacement de barre : **r ≥ 0.78, p<0.001** → le déplacement peut être omis.
- **Flannery R et al. *Eur J Sport Sci*. 2024.** PMID 39607292 — le volume-load suit efficacement la charge externe en modalité mixte (dynamique, pliométrique, maximal, efforts répétés).
- **Goli et al. *Int J Exerc Sci*. 2026.** PMID 42006449 — quand le volume-load est égalisé, ROM partielle vs complète produisent des changements similaires d'épaisseur du gastrocnémien → le volume-load est un égaliseur valide.

**Limites décisives** : le volume-load n'intègre ni le ROM, ni les groupes musculaires impliqués, ni la proximité de l'échec. **Un 5×10 à 60 % non poussé produit un volume-load supérieur à un 4×5 à 85 % près de l'échec, pour un stimulus hypertrophique et une contrainte mécanique inférieurs.** C'est pourquoi la méta-régression de Pelland 2026 utilise les **séries**, pas le tonnage.

**Recommandation : compter les séries dures (≤3-4 RIR) par groupe musculaire par semaine. Le tonnage total est un indicateur secondaire, utile uniquement en intra-exercice pour vérifier la progression.**

## 5.3 VBT et seuils de perte de vitesse (VL)

**La méta-analyse de référence** :
**Jukic I, Castilla AP, Ramos AG, Van Hooren B, McGuigan MR, Helms ER. The Acute and Chronic Effects of Implementing Velocity Loss Thresholds During Resistance Training: A Systematic Review, Meta-Analysis, and Critical Evaluation. *Sports Med*. 2023;53(1):177-214.** PMID 36178597. DOI 10.1007/s40279-022-01754-4
https://pmc.ncbi.nlm.nih.gov/articles/PMC9807551/
**Niveau : méta-analyse. 18 études aiguës + 19 longitudinales.**
- Effets chroniques : **la perte de vitesse n'influence PAS les gains de force ni d'endurance de force**
- **Hypertrophie** : associée positivement à une VL plus élevée — **b = 0.006 (IC95 % 0.001 ; 0.012)** par point de %VL
- **CMJ** : association négative — **b = −0.040 (IC95 % −0.079 ; −0.001)**
- **Sprint** : b = 0.001 (IC95 % 0.001 ; 0.002)
- **Vitesse à charge sous-maximale** : b = −0.018 (IC95 % −0.029 ; −0.006)
→ **Compromis : VL élevée = plus d'hypertrophie, moins de qualités explosives. VL basse = préservation de la puissance, force équivalente.**

**Méta-analyse dose-réponse** : **Zhang X, Feng S, Li H. *Healthcare (Basel)*. 2023;11(3):337.** PMID 36766912. DOI 10.3390/healthcare11030337 — **9 études, 336 hommes entraînés**. Relation **non linéaire en U inversé** entre VL et gain de 1RM (p<0.05 pour la dose-réponse et la non-linéarité). **Optimum : VL 20-30 %.** Relation linéaire négative entre VL et gain de 1RM **par répétition effectuée** → les VL basses sont plus **efficientes**.

**Méta-analyse de programmation** : **Zhang X, Li H, Feng S, Su S. *Int J Sports Med*. 2023;44(12):857-864.** PMID 37196672. DOI 10.1055/a-2095-8254 — **27 études, 693 sujets entraînés**. Réglages optimaux : **VL 15-30 %, intensité 70-80 % 1RM, 3-5 séries, repos 2-4 min, 7-12 semaines.**

**VBT vs %1RM** : **Liao KF, Wang XX, Han MY, Li LL, Nassis GP, Li YM. *PLoS One*. 2021;16(11):e0259790.** PMID 34793506 — **6 études, 124 participants** : **aucune différence significative** sur le 1RM squat (MD 3.03 kg ; IC95 % −3.55 ; 9.61 ; I²=0 %), le saut, le sprint ou le changement de direction. **La VBT n'est pas supérieure au %1RM classique.**

**Le problème de fiabilité qui disqualifie la VBT pour un récréatif** :
**Jukic I, Prnjak K, McGuigan MR, Helms ER. One Velocity Loss Threshold Does Not Fit All: Consideration of Sex, Training Status, History, and Personality Traits. *Sports Med Open*. 2023;9(1):80.** PMID 37668949. DOI 10.1186/s40798-023-00626-z
https://pmc.ncbi.nlm.nih.gov/articles/PMC10480128/
**n=46 (15 F, 31 H).** **L'accord sur le volume de travail entre deux séances de test au même seuil de VL n'est pas acceptable.** Le sexe, la charge, le niveau de force, les pratiques d'entraînement et même **la stabilité émotionnelle** affectent la relation répétitions-vitesse. **Le même seuil de VL ne produit pas le même volume d'une séance à l'autre chez le même individu.**

Corollaire : **Haischer MH, Carzoli JP, Cooke DM, Pelland JC, Remmert JF, Zourdos MC. *J Hum Kinet*. 2023.** PMID 37229411 — **n=56**. Ni la vitesse concentrique moyenne d'une répétition à 70 % 1RM (**R² = 0.004, p = 0.637**) ni la perte de vitesse (**R² = 0.011, p = 0.445**) ne prédisent le nombre total de répétitions. Meilleur modèle : R² = 0.259, SEE 2.21 répétitions. → **« Utilisation prudente de cette méthode ».**

**Verdict VBT : effets réels mais modestes, non supérieurs au %1RM, coût matériel réel (encodeur linéaire ou capteur IMU), fiabilité inter-séances inacceptable pour le seuil. Non recommandé pour ce profil.**

## 5.4 RIR / RPE-musculation (autorégulation façon Helms)

**Robinson ZP, Pelland JC, Remmert JF, Refalo MC, Jukic I, Steele J, Zourdos MC. Exploring the Dose-Response Relationship Between Estimated Resistance Training Proximity to Failure, Strength Gain, and Muscle Hypertrophy: A Series of Meta-Regressions. *Sports Med*. 2024;54:2209-2231.** PMID 38970765. DOI 10.1007/s40279-024-02069-2
https://europepmc.org/article/MED/38970765
**Niveau : méta-régression.**
- **Force** : relation **négligeable** avec la proximité de l'échec
- **Hypertrophie** : pentes marginales négatives pour le RIR → **l'hypertrophie augmente à mesure que les séries se terminent plus près de l'échec**

**Précision du RIR (le point critique pour l'auto-monitoring)** :
**Refalo MC, Remmert JF, Pelland JC, Robinson ZP, Zourdos MC, Hamilton DL, Fyfe JJ, Helms ER. Accuracy of Intraset Repetitions-in-Reserve Predictions During the Bench Press Exercise. *J Strength Cond Res*. 2024.** PMID 37967832. DOI 10.1519/JSC.0000000000004653
**n=24 (12 H, 12 F).** Précision absolue élevée : **−0.17 ± 1.00 répétition (prédiction 1-RIR)** et **0.65 ± 0.78 répétition (prédiction 3-RIR)**. Équivalence statistique entre types de prédiction, séries et séances. Conclusion : *« RIR prescriptions may be used in research and practice to inform the proximity to failure achieved upon set termination »*.

Nuance : **Remmert JF et al. *Percept Mot Skills*. 2023.** PMID 37436724 — n=9, 6 semaines : **la précision du RIR ne s'améliore pas significativement avec le temps**, avec une tendance croissante à **sous-estimer** le RIR (pente marginale −0.077 rép). → **Le RIR est précis d'emblée mais ne s'affine pas ; attention au biais de sous-estimation qui pousse à s'entraîner plus près de l'échec qu'on ne le croit.**

Cadre de référence : **Pelland JC, Robinson ZP, Remmert JF, Cerminaro RM, Benitiz B, John TA, Helms ER, Zourdos MC. Methods for Controlling and Reporting Resistance Training Proximity to Failure. *Sports Med*. 2022;52:1461-1472.** PMID 35247203. DOI 10.1007/s40279-022-01667-2 — les prescriptions en % conduisent à une **large dispersion du RIR effectif** entre individus ; les relations vitesse-RIR **varient d'une série à l'autre, entre plages de charge et entre exercices**.

Étude 2025 confirmant la non-interchangeabilité : **Paulsen G, Myrholt R, Mentzoni F, Solberg PA. *PeerJ*. 2025;13:e19797.** PMID 40832580 — **n=19, 2 972 mesures**. Corrélation vitesse ↔ RIR perçu : **r² moyen ≈ 0.3** en squat et développé couché. *« Complementary but not interchangeable perspectives. »*

**Verdict : le RIR est l'outil d'autorégulation validé pour ce profil. Précision ±1 répétition, coût nul, applicable à tous les exercices.**

---

# 6. Natation

## 6.1 CSS / Critical Swim Speed — la métrique externe de référence

**Scott BE, Burden R, Dekerle J. Stroke-Specific Swimming Critical Speed Testing: Balancing Feasibility and Scientific Rigour. *J Hum Kinet*. 2024.** PMID 38380294. DOI 10.5114/jhk/170882
https://europepmc.org/article/MED/38380294
**Niveau : étude de fiabilité. n=32 nageurs de niveau national** (papillon n=7, dos n=8, brasse n=7, crawl n=10).
- Performances 200 m et 400 m : **CV < 2 %**
- **CSS dérivée : erreur typique ≤ 0.04 m·s⁻¹, CV < 4 % — fiable pour les 4 nages**
- **D' (capacité de distance supra-critique) : erreur typique 4 à 9 m, CV 13 à 45 % — NON fiable**

**Traduction : le test 200 m + 400 m maximaux donne une CSS fiable. Le D' est du bruit. Ne suivez que la CSS.**

**Validité physiologique** : **Nikitakis IS, Paradisis GP, Bogdanis GC, Toubekis AG. *Sports (Basel)*. 2019;7(1):25.** PMID 30669295 — la **CSS ≈ MLSS** (maximal lactate steady state) chez enfants (1.092 ± 0.071 vs 1.083 ± 0.065 m·s⁻¹ ; p=0.12) et adolescents (1.315 ± 0.068 vs 1.297 ± 0.056 m·s⁻¹ ; p=0.12). → **La CSS est un proxy valide du seuil métabolique, obtenu sans prise de sang ni laboratoire.**

**Valeur prédictive de performance** : **Demarie S, Chirico E, Billat V. *Sports (Basel)*. 2022;10(12):201.** PMID 36548498 — n=14 pentathlètes : la vitesse critique est **plus prédictive et discriminante** de la performance au 200 m crawl que le VO₂peak et les seuils lactiques.

**Utilité en programmation** : **Piatrikova E, Willsmer NJ, Sousa AC, Gonzalez JT, Williams S. Individualizing Training in Swimming: Evidence for Utilizing the Critical Speed and Critical Stroke Rate Concepts. *Int J Sports Physiol Perform*. 2020;15(6).** PMID 31991399. DOI 10.1123/ijspp.2019-0546
**n=12 nageurs très entraînés, 15 semaines de HIIT prescrit par CSS + fréquence de cycle critique.** Résultats (moyenne ± limites de confiance 90 %) : **CSS +5.4 ± 1.6 %**, vitesse150s +2.5 ± 0.9 %, vitesse180s +3.0 ± 0.9 %, **fréquence de cycle +6.4 ± 3.0 %**, **index de nage +4.2 ± 3.6 %**, D' −25.2 ± 7.5 %. **Records personnels améliorés de −1.2 ± 1.3 % à −1.6 ± 0.9 % malgré une réduction du volume d'entraînement ≥25 %.**
→ **Résultat majeur pour ce sujet : prescrire par CSS permet d'améliorer la performance en réduisant le volume d'un quart.**

Simplification pratique 2026 : **Bulte KR, Mitchell LLG, Siegel R, Hunter A, Brooks ER, Saunders PU, Hoffmann SM. *Int J Sports Physiol Perform*. 2026.** PMID 42009301. DOI 10.1123/ijspp.2025-0372 — n=31, intégration trapézoïdale vs logiciel spécialisé : **r = 0.999, R² = 0.999, P<0.001**, différence 0.040 m. Calculable dans un tableur.

## 6.2 Fréquence de cycle et DPS (distance par cycle)

Index de nage (SI = vitesse × DPS) et fréquence de cycle critique : sensibles aux changements techniques et réactifs à l'entraînement (Piatrikova 2020, +6.4 % SR, +4.2 % SI). **Niveau : étude d'intervention unique — modéré.** Utilité principale : **détecter la dégradation technique sous fatigue**. Un DPS qui chute à vitesse constante = fatigue technique, signal plus spécifique qu'un RPE global.

## 6.3 Lactate

**Brisola GMP, Claus GM, Zagatto AM. *Res Q Exerc Sport*. 2023.** PMID 35344471 — n=20 joueuses de water-polo : *« The physiological markers (i.e., plasma hormone and glutamine concentration, SIgA, and lnRMSSD) showed little sensitivity to detect changes in training load and swimming performance »*, alors que le sRPE capturait les variations pertinentes.
**Verdict : lactate non recommandé pour un récréatif** — coût, invasivité, sensibilité inférieure au sRPE, et la CSS fournit déjà le seuil sans prélèvement.

## 6.4 Ce que fait réellement la communauté natation

**Barry L, Lyons M, McCreesh K, Powell C, Comyns T. International survey of training load monitoring practices in competitive swimming: How, what and why not? *Phys Ther Sport*. 2022;53:51-59.** PMID 34814022. DOI 10.1016/j.ptsp.2021.11.005 — **n=31 professionnels** : 84 % suivent la charge, 81 % combinent interne + externe. **Volume/kilométrage : 96 %. sRPE : 92 %.** Les deux métriques dominantes sont aussi les deux les moins coûteuses.

**Barry L, Lyons M, McCreesh K, Powell C, Comyns T. The relationship between training load and pain, injury and illness in competitive swimming: A systematic review. *Phys Ther Sport*. 2021;48:154-163.** PMID 33486408. DOI 10.1016/j.ptsp.2021.01.002
**Niveau : revue systématique, 15 études.** Résultat : *« There was no evidence of an association between training load and pain, while there may be some evidence to suggest a relationship between training load and injury or illness. »*
→ **En natation spécifiquement, la charge d'entraînement n'est PAS associée à la douleur. Suivre la charge en espérant prévenir l'épaule du nageur n'a pas de base probante.**

---

# 7. Ce qui prédit réellement blessure et surmenage

## 7.1 Le monitoring subjectif bat le monitoring objectif

**Saw AE, Main LC, Gastin PB. Monitoring the athlete training response: subjective self-reported measures trump commonly used objective measures: a systematic review. *Br J Sports Med*. 2016 Mar;50(5):281-291.** PMID 26423706. PMCID PMC4789708. DOI 10.1136/bjsports-2015-094758
https://pmc.ncbi.nlm.nih.gov/articles/PMC4789708/
**Niveau : revue systématique — fort. 56 études originales** avec mesures subjectives et objectives concurrentes.
Résultats textuels :
- *« Subjective and objective measures of athlete well-being generally did not correlate. »*
- *« Subjective measures reflected acute and chronic training loads with superior sensitivity and consistency than objective measures. »*
- *« Subjective well-being was typically impaired with an acute increase in training load, and also with chronic training, while an acute decrease in training load improved subjective well-being. »*

**C'est l'une des conclusions les plus robustes du champ : 4 questions à 20 secondes battent des milliers d'euros de capteurs.**

**Nuance essentielle (à ne pas escamoter)** : **Campbell PG, Stewart IB, Sirotic AC, Drovandi C, Foy BH, Minett GM. *J Sports Sci*. 2021;39(11):1206-1215.** PMID 33404378. DOI 10.1080/02640414.2020.1870303 — **14 109 points de données** (cricket, rugby league, football), arbres de classification/régression : taux d'erreur validé croisé **>0.89**, **<5 % de la variance expliquée**. Conclusion : *« wellness items have limited predictive capacity in relation to internal and external load measures »*.
→ **Interprétation correcte : le bien-être ne PRÉDIT pas la charge (ce sont deux constructs différents). Mais il RÉPOND à la charge (Saw 2016). Le bien-être est un indicateur d'état, pas un prédicteur.** Les deux résultats sont compatibles.

**Indice de Hooper** (sommeil, fatigue, courbatures, stress ; 1-7 chacun) : le plus utilisé.
- **Nobari H, Aquino R, Clemente FM et al. *Physiol Behav*. 2020;225:113117.** PMID 32750432 — n=29 U16, 20 semaines : indicateurs de bien-être associés modérément-largement à la charge aiguë, monotonie et strain (**r = 0.46–0.67**) ; **l'indice de Hooper global était le meilleur prédicteur de la charge aiguë (R² = 0.45)**.
- **Andersen TR, Kästner B, Arvig M et al. *Front Sports Act Living*. 2023.** PMID 38162701 — n=39 jeunes internationaux : corrélation charge ↔ bien-être (P=0.02), bien-être ↔ stress **r² = 0.14** (P=0.03).
- **Leupold O et al. *Sports Health*. 2025.** PMID 39584796 — n=30 gymnastes universitaires, 4 mois : corrélations significatives entre **chaque** variable de bien-être et la charge hebdomadaire (P<0.01).

**Niveau global pour les échelles brèves de bien-être : modéré (cohortes prospectives convergentes, pas de RCT).** Corrélations avec la charge de l'ordre de **r = 0.4 à 0.7**, R² ≈ 0.14 à 0.45.

## 7.2 Blessure antérieure : le prédicteur le plus constant

**Niveau : revues systématiques multiples convergentes — fort.**
- **Joachim MR, Kuik ML, Krabak BJ et al. Risk Factors for Running-Related Injury in High School and Collegiate Cross-country Runners: A Systematic Review. *J Orthop Sports Phys Ther*. 2024;54(1).** PMID 37970801. DOI 10.2519/jospt.2023.11550 — **24 études** : **prédicteurs les plus forts = sexe féminin et blessure antérieure (les deux non modifiables)**. Preuve de certitude modérée pour les facteurs de RED-S (déficit énergétique relatif) → blessures de stress osseux. Preuve limitée pour : **changements de volume, sommeil dégradé, spécialisation** (facteurs modifiables).
- **Salamh P, Bullock G, Chester R et al. Risk Factors Associated with New Onset of Shoulder Pain and Injury Among the Athletic Population: A Systematic Review. *Int J Sports Phys Ther*. 2025.** PMID 40041538. DOI 10.26603/001c.129462 — **19 études, 7 802 athlètes** (dont natation). Facteurs les plus significatifs : **amplitude articulaire, force réduite, antécédent de douleur locale/régionale, blessure antérieure, charge d'entraînement**. Niveau de preuve II. **« Trois des cinq facteurs de risque significatifs sont identifiables par un pré-dépistage objectif. »** → **Très pertinent pour ce sujet : natation + développé = épaule à haut risque. Le dépistage force + amplitude est actionnable.**
- **Quarmby A et al. *Front Sports Act Living*. 2023.** PMID 38162697 — **34 études** en escalade : blessure antérieure et force de préhension réduite associées au risque ; **l'entraînement en force PRÉVIENT les blessures d'épaule et de coude** ; preuve **contradictoire** pour le volume d'entraînement.

## 7.3 Sommeil

- **Murphy C, Svansdottir SA, Dupuy O, Louis J. Does overreaching from endurance-based training impair sleep? *PLoS One*. 2024;19(5):e0303748.** PMID 38809828. DOI 10.1371/journal.pone.0303748 — **réduction significative de l'efficacité objective du sommeil de −2.0 % (p<0.01) sans changement de la qualité subjective** (k=3 études actigraphiques). → **La perception du sommeil ne détecte pas le surmenage ; la mesure objective si (faiblement).**
- **Lundstrom EA, De Souza MJ, Conklin ME, Williams NI. Sleep Quality Impacts Training Responses and Performance in Elite Swimmers. *Eur J Sport Sci*. 2025.** PMID 41290517. DOI 10.1002/ejsc.70090 — **n=26 nageurs élite** : contrôlé pour le sexe, **la durée de sommeil prédit la performance (R² = 0.881 ; p<0.001)** ; le **% de sommeil lent profond prédit la performance (R² = 0.883 ; p<0.001)**. **Directement applicable à ce sujet.**
- **Xu X et al. *Front Physiol*. 2026.** PMID 41797846 — **>220 coureurs récréatifs, suivi Garmin sur 1 an** : charges élevées → réduction du sommeil profond et REM, augmentation du sommeil léger et des éveils, VFC abaissée. **Relation bidirectionnelle** : sommeil insuffisant → allure plus lente et efficience réduite le lendemain. Durée moyenne 6.61 ± 0.69 h (insuffisante). **Population récréative — la plus proche du sujet.**

## 7.4 Détection du surmenage (overreaching)

**Roete AJ, Elferink-Gemser MT, Otter RTA, Stoter IK, Lamberts RP. A Systematic Review on Markers of Functional Overreaching in Endurance Athletes. *Int J Sports Physiol Perform*. 2021;16(8).** PMID 34108275. DOI 10.1123/ijspp.2021-0024
**Niveau : revue systématique.** Marqueurs **fiables** : **puissance maximale, fréquence cardiaque, RPE, scores DALDA**. Marqueurs **NON fiables** : **VO₂max et VFC**.
→ **La VFC quotidienne, très populaire dans les apps, n'est pas un marqueur fiable de surmenage fonctionnel.** Confirmé par la synthèse HRV/surentraînement : **Lipka A, Luthardt C, Tognaccioli T, Cairo B, Abreu RM. *Physiol Rep*. 2025.** PMID 40405528 — 13/19 études montrent une corrélation, donc 6/19 non : hétérogénéité importante.

Autres marqueurs :
- **Cognition** : **Symons IK, Bruce L, Main LC. *Sports Med Open*. 2023;9:69.** PMID 37552398. DOI 10.1186/s40798-023-00614-3 — **7/7 études** montrent un déclin cognitif avec surmenage/surentraînement, notamment allongement du temps de réaction (Stroop). **Cohérence remarquable.**
- **Disponibilité énergétique** : **Kuikman MA, Coates AM, Burr JF. *Sports Med*. 2022;52:2925-2941.** PMID 35819582. DOI 10.1007/s40279-022-01723-x — chez les athlètes sous-performants : **masse grasse d=−0.29 (p=0.02), métabolisme de repos d=−0.63 (p=0.03), leptine d=−0.72 (p<0.0001)** ; **cortisol et testostérone inchangés**. → **Chez un sujet de 65 kg avec 9 séances/semaine, la disponibilité énergétique est un risque de premier plan, et les marqueurs hormonaux classiques ne le détecteront pas. Le poids corporel et l'appétit sont plus informatifs.**
- **Musculation spécifiquement** : **Bell L, Ruddock A, Boriel J et al. *J Funct Morphol Kinesiol*. 2025;10(2):227.** PMID 40566477 — protocole de surcharge 5 jours en squat : **1RM +4.8-5.2 %**, mais **échelle de récupération perçue dégradée de 41.5 % au jour 3**. La dégradation subjective précède et dépasse largement l'effet sur la performance.

---

# 8. Recommandations pratiques, graduées par niveau de preuve

## Niveau A — à faire (preuve forte, coût quasi nul)

**1. sRPE sur chaque séance** *(méta-analyse, r=0.74 ; ICC 0.88 en musculation ; r=0.55-0.94 en natation)*
- Formule : **RPE (CR-10 ou CR-100) × durée chronométrée en minutes** = UA
- **Utiliser la CR-100** si possible : validité supérieure (r=0.80 vs 0.69) et meilleure résolution
- **Collecte : 10-30 min après la fin**, seul, question exacte « à quel point cette séance était-elle difficile/intense ? »
- **Tenir deux compteurs séparés : UA-natation et UA-musculation.** Ne jamais les additionner en un score unique — c'est exactement l'erreur invalidée par Kontro 2026 et démontrée par les corrélations faibles entre modalités (Dai 2025 : r=0.811 ergomètre vs 0.258 fonctionnel).

**2. Séries dures par groupe musculaire par semaine** *(méta-régression bayésienne, 67 études, 2 058 sujets, probabilité postérieure 100 %)*
- Compter les séries à **≤3-4 RIR**. Rendements décroissants au-delà d'une zone individuelle ; l'avantage ~16 vs ~8 séries/sem est détectable en hypertrophie mais pas en force.
- **Attention épaules chez ce sujet** : additionner les séries de poussée verticale/horizontale aux 4 séances de natation. La charge cumulée sur la coiffe est le vrai point de tension.

**3. RIR sur les séries clés** *(validité ±1 répétition, n=24)*
- Précision de −0.17 ± 1.00 rép (1-RIR) et 0.65 ± 0.78 rép (3-RIR). Suffisant pour autoréguler.
- **Corriger le biais connu de sous-estimation** : si vous notez 2 RIR, vous êtes probablement à 1.

**4. Bien-être quotidien, 4 items, 20 secondes** *(revue systématique BJSM, 56 études : les mesures subjectives battent les objectives)*
- Sommeil / Fatigue / Courbatures / Stress, échelle 1-7 (indice de Hooper). R² jusqu'à 0.45 avec la charge aiguë.
- **Le signal utile est la déviation par rapport à VOTRE ligne de base**, pas la valeur absolue. Un score dégradé 3 jours de suite = signal réel (cf. Bell 2025 : −41.5 % de récupération perçue au jour 3 d'une surcharge).

**5. Durée de sommeil** *(R²=0.881 pour prédire la performance chez 26 nageurs élite)*
- La seule métrique wearable dont le rapport preuve/coût est clairement favorable pour ce profil.

**6. Poids corporel hebdomadaire à jeun** *(marqueurs de faible disponibilité énergétique : masse grasse d=−0.29, RMR d=−0.63, leptine d=−0.72)*
- À 65 kg pour 9 séances/semaine, c'est le garde-fou le plus important, et le seul qui détecte un problème que ni le cortisol ni la testostérone ne révéleront.

## Niveau B — utile (preuve modérée)

**7. CSS testée toutes les 6-8 semaines** *(erreur typique ≤0.04 m·s⁻¹, CV<4 %, n=32 ; ≈ MLSS)*
- Protocole : **200 m et 400 m maximaux** (récupération complète entre les deux, idéalement 2 jours).
- **CSS = (400 − 200) / (t400 − t200)** en m·s⁻¹.
- Sert à (a) prescrire les allures d'intervalles, (b) mesurer le progrès aérobie **sans** empiler du volume. Rappel Piatrikova 2020 : prescription par CSS = +5.4 % de CSS et records personnels améliorés **avec 25 % de volume en moins**.
- **Ignorer le D'** (CV 13-45 %, non fiable).

**8. Volume de nage hebdomadaire en mètres** *(96 % des praticiens ; charge externe simple)*
- Complément au sRPE-natation, pas remplacement. Le couple externe (m) / interne (UA) est le standard de fait.

**9. DPS / fréquence de cycle sur une série étalon**
- Détecte la dégradation technique sous fatigue, plus spécifique qu'un RPE global.

**10. Variation en % de la charge absolue, pas d'ACWR**
- Comparer la charge de la semaine à la **moyenne des 4 dernières** et exprimer en pourcentage. Même information que l'ACWR, sans couplage mathématique, sans seuil arbitraire, interprétable.
- **Ne pas s'imposer un seuil**. Les données causales les plus solides (Wang 2025, n=2 633, 115 821 trials) montrent une relation **monotone** (RR 1.62 / 1.91 / 2.35 pour ×2 / ×3 / ×5), sans « sweet spot ». Wang 2022 (n=1 660) : risque **plat entre −60 % et +30 %**. En musculation, Camargo 2026 montre que **+120 %/sem n'altère pas l'adaptation**.
- **Traduction : les variations de ±30 % sont sans conséquence documentée. Ce sont les multiplications (×2, ×3) qui comptent, et surtout après une période creuse (Wang 2026 : HR 1.63 pour « très actif récemment après inactivité »).**

## Niveau C — optionnel, faible valeur ajoutée

**11. Monotonie et strain de Foster**
- Calculables gratuitement à partir des données déjà collectées. **Mais : preuve originale = n=25, 1998, seuils post-hoc, jamais répliquée.** À traiter comme heuristique. Utilité réelle pour ce sujet : la monotonie est probablement **structurellement élevée** avec 9 séances/semaine régulières — ce qui, si l'hypothèse de Foster est correcte, plaide pour une variabilité délibérée des charges quotidiennes plutôt que pour un plateau constant.

## Niveau D — à ne PAS faire

| À abandonner | Raison |
|---|---|
| **ACWR** (couplé, découplé, EWMA, seuils 0.8-1.3/1.5) | Artefact statistique ; dénominateur aléatoire équivalent ; aucune preuve causale ; relation réelle monotone, pas en U |
| **TSS / CTL / ATL / TSB / « Form »** | Modèle sous-jacent **non identifiable statistiquement** ; composante fatigue sans valeur prédictive (p>0.40) ; aucune définition valide en musculation |
| **Whoop Strain, Garmin Training Load / Training Status, Polar Cardio Load** | Algorithmes propriétaires, aucune validation par les pairs identifiée ; dérivés de la FC → invalides en musculation, dégradés en natation |
| **TRIMP** (toutes variantes) | Invalide en musculation ; sous-estime la natation intervallée de ~9 % ; l'iTRIMP valide exige un test lactate individuel |
| **VFC quotidienne comme marqueur de surmenage** | Explicitement classée **non fiable** pour le surmenage fonctionnel (Roete 2021) ; hétérogénéité forte (13/19 études) |
| **VBT / seuils de perte de vitesse** | Non supérieure au %1RM (méta-analyse, 6 études) ; **accord inter-séances inacceptable** sur le volume produit ; coût matériel |
| **Lactate** | Sensibilité inférieure au sRPE (Brisola 2023) ; la CSS donne le seuil sans prélèvement |
| **Tonnage / volume-load comme métrique principale** | N'intègre ni la proximité de l'échec ni le ROM ; la méta-régression de référence utilise les **séries** |

## Le tableau de bord minimal — une ligne par jour

```
Date | Modalité | Durée (min) | RPE | UA | RIR moyen (musc) | Séries dures/groupe
Sommeil (h) | Fatigue /7 | Courbatures /7 | Stress /7 | Sommeil-qualité /7
Hebdo : UA-nat | UA-musc | m nagés | séries/groupe | Δ% vs moy. 4 sem | poids
Toutes 6-8 sem : test CSS (200 m + 400 m)
```

Un tableur suffit. **Aucun des éléments de ce tableau de bord ne nécessite d'abonnement, de capteur propriétaire ou d'algorithme fermé — et c'est précisément l'ensemble qui a le meilleur support probant du dossier.**

## Points de vigilance spécifiques à ce profil

1. **Épaule** — natation 4x + musculation 5x. C'est le point de rupture prévisible. La revue de Salamh 2025 (19 études, 7 802 athlètes) identifie **amplitude articulaire, force en rotation, antécédent de douleur** comme facteurs dépistables objectivement. **Mais la revue systématique de Barry 2021 (15 études) conclut à une absence d'association entre charge d'entraînement et douleur en natation** — donc : le suivi de charge ne protégera pas l'épaule. Ce qui protège : la force de la coiffe et de la scapula (l'entraînement en force est un facteur **protecteur** démontré, cf. Quarmby 2023), et le dépistage de l'amplitude/force. **La musculation n'est pas ici un facteur de risque à compenser, c'est le facteur protecteur — à condition d'équilibrer tirages et poussées.**

2. **Disponibilité énergétique à 65 kg** — 9 séances/semaine. Kuikman 2022 : chez les athlètes sous-performants, ce sont **masse grasse, métabolisme de repos et leptine** qui bougent, **pas** cortisol ni testostérone. Le poids hebdomadaire à jeun et l'évolution de l'appétit sont vos indicateurs. Joachim 2024 identifie les facteurs de RED-S comme prédicteurs de **blessures de stress osseux** avec certitude modérée.

3. **Charge chronique absolue comme facteur protecteur** — c'est le seul élément du modèle de Gabbett qui survit, mais reformulé : Wang 2026 montre que **l'activité réalisée il y a 10-20 semaines est protectrice** tandis que celle des 2-9 dernières semaines augmente le risque. Autrement dit, **la capacité construite sur des mois protège ; la charge très récente expose**. La fenêtre pertinente est de ~5 mois, pas 28 jours — ce qui invalide au passage tout le paramétrage 7:28.

4. **Monotonie structurelle** — 9 séances/semaine sur un rythme fixe produit un profil très peu variable. C'est le scénario exact que Foster 1998 identifiait comme problématique. **Preuve faible, mais coût nul de l'appliquer** : faire varier délibérément la charge quotidienne (séances vraiment faciles alternant avec des séances dures) plutôt que d'homogénéiser.

---

## Sources

**ACWR — origine et critique**
- [Gabbett 2016, *Br J Sports Med* 50(5):273-280 — The training-injury prevention paradox](https://pmc.ncbi.nlm.nih.gov/articles/PMC4789704/)
- [Impellizzeri et al. 2020, *Int J Sports Physiol Perform* 15(6):907-913 — Conceptual Issues and Fundamental Pitfalls](https://journals.humankinetics.com/view/journals/ijspp/15/6/article-p907.xml)
- [Impellizzeri et al. 2021, *Sports Med* 51(3):581-592 — Time to Dismiss ACWR and Its Underlying Theory](https://europepmc.org/article/MED/33151481)
- [Impellizzeri et al. 2023, *Sports Med* 53(9):1667-1679 — Understanding Training Load as Exposure and Dose](https://europepmc.org/article/MED/37022589)
- [Kalkhoven et al. 2021, *Sports Med* 51(6):1137-1150 — Training Load and Injury: Causal Pathways](https://europepmc.org/article/MED/33400216)
- [West et al. 2025, *Int J Sports Physiol Perform* 20(3):481-484 — Training-Load Management Ambiguities and Weak Logic](https://europepmc.org/article/MED/39255956)
- [Lolli et al. 2019, *Br J Sports Med* 53(15):921-922 — Mathematical coupling causes spurious correlation](https://europepmc.org/article/MED/29101104)
- [Coyne et al. 2019, *Int J Sports Physiol Perform* 14(10):1447-1454 — Does Mathematical Coupling Matter?](https://europepmc.org/article/MED/31672929)
- [Lolli et al. 2020, *Int J Sports Physiol Perform* 15(5):600 — Comment on Coyne et al.](https://europepmc.org/article/MED/32240976)
- [Windt & Gabbett 2019, *Br J Sports Med* 53(16):988-990 — Is it all for naught?](https://europepmc.org/article/MED/29807930)
- [Carbone et al. 2022, *J Clin Med* 11(19):5945 — Bayesian Analysis](https://europepmc.org/article/MED/36233815)

**ACWR — inférence causale**
- [Wang et al. 2020, *Sports Med* 50(7):1243-1254 — Lessons Learned from the ACWR](https://link.springer.com/article/10.1007/s40279-020-01280-1)
- [Wang et al. 2022, *Am J Epidemiol* 191(4):665-673 — Predicting Injury Risk in Children Using the ACWR](https://europepmc.org/article/MED/34849538)
- [Wang et al. 2024, *BMJ Open Sport Exerc Med* 10(3):e002037 — Target trial framework](https://europepmc.org/article/MED/38975026)
- [Wang, Kaufman & Shrier 2024, *J Clin Epidemiol* 176:111581 — Immortal time bias](https://europepmc.org/article/MED/39447997)
- [Wang et al. 2025, *J Sci Med Sport* 28(2):132-139 — Target trial emulation, ice hockey](https://europepmc.org/article/MED/39490317)
- [Wang et al. 2026, *Paediatr Perinat Epidemiol* 40(2):210-217 — Time-Varying Associations](https://europepmc.org/article/MED/40518591)
- [Shrier et al. 2022, *J Sci Med Sport* 25(7):574-578 — Causal effects, workload and injury risk](https://europepmc.org/article/MED/35469755)
- [Yu & Hu 2026, arXiv:2603.26935 — The Load Management Paradox: Healthy-Worker Survivor Effect in NBA](https://arxiv.org/abs/2603.26935)

**ACWR — revues systématiques**
- [Griffin et al. 2020, *Sports Med* 50:561-580](https://europepmc.org/article/MED/31691167)
- [Andrade et al. 2020, *Sports Med* 50:1613-1635](https://europepmc.org/article/MED/32572824)
- [Qin, Li & Chen 2025, *BMC Sports Sci Med Rehabil* — SR & meta-analysis](https://europepmc.org/article/MED/41029871)
- [Cloosterman et al. 2024, *J Athl Train* — Comparison of ACWR Methods in Running](https://pubmed.ncbi.nlm.nih.gov/38291782/)
- [Frandsen et al. 2025, *Br J Sports Med* — 5200-person running cohort](https://pubmed.ncbi.nlm.nih.gov/40623829/)

**sRPE**
- [Foster 1998, *Med Sci Sports Exerc* 30(7):1164-1168 — Monitoring training / overtraining syndrome](https://europepmc.org/article/MED/9662690)
- [Foster et al. 2001, *J Strength Cond Res* 15(1):109-115 — A new approach to monitoring exercise training](https://europepmc.org/article/MED/11708692)
- [Liu et al. 2023, *BMC Sports Sci Med Rehabil* — Meta-analysis of sRPE criterion validity](https://europepmc.org/article/MED/37573328)
- [Haddad et al. 2017, *Front Neurosci* 11:612 — sRPE review](https://europepmc.org/article/MED/29163016)
- [Day et al. 2004, *J Strength Cond Res* 18(2):353-358 — sRPE in resistance training](https://europepmc.org/article/MED/15142026)
- [Wallace, Slattery & Coutts 2009, *J Strength Cond Res* 23(1):33-38 — sRPE in swimming](https://europepmc.org/article/MED/19002069)
- [Uchida et al. 2014, *J Sports Sci Med* 13(1):59-65 — Timing of sRPE measurement](https://europepmc.org/article/MED/24570606)
- [Rebelo et al. 2023, *J Hum Kinet* — RPE in volleyball SR](https://europepmc.org/article/MED/37229414)
- [Scott et al. 2013, *J Strength Cond Res* 27:270-276 — CR10 vs CR100 validity](https://europepmc.org/article/MED/22450253)
- [Minett et al. 2022, *Int J Sports Physiol Perform* 17(1):106-110 — Peer presence increases sRPE](https://europepmc.org/article/MED/34560668)
- [Scheltinga et al. 2026, *Sports Med Open* — Do Training Load Metrics Agree?](https://europepmc.org/article/MED/41758294)
- [Dai, Yan & Bi 2025, *BMC Sports Sci Med Rehabil* — sRPE validity in rowers](https://europepmc.org/article/MED/40646576)
- [Petro et al. 2025, *Sports Health* — RPE scales in resistance training SR](https://europepmc.org/article/MED/38910451)

**TRIMP**
- [Manzi et al. 2009, *Am J Physiol Heart Circ Physiol* 296:H1733-40 — Individualized TRIMP](https://europepmc.org/article/MED/19329770)
- [Malone & Collins 2016, *J Strength Cond Res* — iTRIMP in hurling](https://europepmc.org/article/MED/27776080)
- [García-Ramos et al. 2015, *Eur J Sport Sci* — Modified TRIMP in elite swimmers](https://europepmc.org/article/MED/24942164)
- [Falk Neto et al. 2020, *Front Physiol* 11:919 — sRPE vs TRIMP in functional fitness](https://europepmc.org/article/MED/32903483)
- [Ulmer et al. 2019, *Biol Sport* 36(2) — TRIMP reliability](https://europepmc.org/article/MED/31223197)
- [Struzik et al. 2026, *Sci Rep* — TRIMP and sRPE in elite women's handball](https://pubmed.ncbi.nlm.nih.gov/42162102/)

**Modèles fitness-fatigue et wearables**
- [Marchal et al. 2025, *Sci Rep* — Statistical flaws of the fitness-fatigue model](https://europepmc.org/article/MED/39881202)
- [Wang et al. 2025, *PLoS One* — Fitness-fatigue model with longitudinal data](https://europepmc.org/article/MED/41335608)
- [Kontro et al. 2026, *PLoS One* — Three-dimensional impulse-response model](https://europepmc.org/article/MED/41650016)
- [Busso & Chalencon 2025, *Eur J Appl Physiol* — Recursive least squares, overreaching](https://europepmc.org/article/MED/39709585)
- [Blalock, Riemann & Flatt 2026, *Auton Neurosci* 265:103447 — Polar H10 HRV validity](https://europepmc.org/article/MED/42275859)
- [Moghaddam et al. 2025, *Sensors* 26(1):176 — Wearable HR monitor placement accuracy](https://europepmc.org/article/MED/41516615)
- [Železnik Mežan 2025, *Front Sports Act Living* — Wearables for VO2max and lactate threshold](https://europepmc.org/article/MED/41477023)
- [Esco et al. 2025, *Sensors* 26(1):3 — HRV via mobile devices](https://europepmc.org/article/MED/41516438)
- [Spetz et al. 2025, *Sports Med Open* — Validating subjective ratings with wearable data](https://europepmc.org/article/MED/41369808)
- [Maynard et al. 2026, *Sports Health* — WHOOP 3.0 travel and sleep in WTA players](https://europepmc.org/article/MED/41272436)

**Musculation**
- [Pelland et al. 2026, *Sports Med* 56(2):481-505 — Resistance Training Dose Response meta-regressions](https://pubmed.ncbi.nlm.nih.gov/41343037/)
- [Robinson et al. 2024, *Sports Med* — Proximity to failure meta-regressions](https://europepmc.org/article/MED/38970765)
- [Pelland et al. 2022, *Sports Med* — Methods for Controlling and Reporting Proximity to Failure](https://europepmc.org/article/MED/35247203)
- [Refalo et al. 2024, *J Strength Cond Res* — Accuracy of intraset RIR predictions](https://europepmc.org/article/MED/37967832)
- [Remmert et al. 2023, *Percept Mot Skills* — Changes in RIR accuracy over 6 weeks](https://europepmc.org/article/MED/37436724)
- [Jukic et al. 2023, *Sports Med* 53(1):177-214 — Velocity loss thresholds SR/MA](https://pmc.ncbi.nlm.nih.gov/articles/PMC9807551/)
- [Jukic et al. 2023, *Sports Med Open* 9(1):80 — One Velocity Loss Threshold Does Not Fit All](https://pmc.ncbi.nlm.nih.gov/articles/PMC10480128/)
- [Zhang, Feng & Li 2023, *Healthcare* 11(3):337 — Velocity loss dose-response meta-analysis](https://europepmc.org/article/MED/36766912)
- [Zhang et al. 2023, *Int J Sports Med* 44(12):857-864 — VBT training variables SR/MA](https://europepmc.org/article/MED/37196672)
- [Liao et al. 2021, *PLoS One* 16(11):e0259790 — VBT vs percentage-based training](https://europepmc.org/article/MED/34793506)
- [Haischer et al. 2023, *J Hum Kinet* — Predicting reps from velocity](https://europepmc.org/article/MED/37229411)
- [Paulsen et al. 2025, *PeerJ* 13:e19797 — Velocity vs perceived RIR](https://europepmc.org/article/MED/40832580)
- [Hornsby et al. 2018, *Sports* 6(4):137 — Volume-load with vs without displacement](https://europepmc.org/article/MED/30400302)
- [Camargo et al. 2026, *J Appl Physiol* — +120% volume progression](https://pubmed.ncbi.nlm.nih.gov/42461790/)
- [Enes et al. 2025, *J Sports Sci* — Volume progression in female athletes](https://europepmc.org/article/MED/39869076)
- [Robinson et al. 2025, bioRxiv — Individual-level volume responses (preprint)](https://doi.org/10.1101/2025.07.24.666533)

**Natation**
- [Scott, Burden & Dekerle 2024, *J Hum Kinet* — Stroke-specific CSS testing reliability](https://europepmc.org/article/MED/38380294)
- [Piatrikova et al. 2020, *Int J Sports Physiol Perform* 15(6) — Critical speed and critical stroke rate](https://europepmc.org/article/MED/31991399)
- [Nikitakis et al. 2019, *Sports* 7(1):25 — CSS vs MLSS](https://europepmc.org/article/MED/30669295)
- [Demarie, Chirico & Billat 2022, *Sports* 10(12):201 — CV vs physiological thresholds](https://europepmc.org/article/MED/36548498)
- [Bulte et al. 2026, *Int J Sports Physiol Perform* — Trapezoidal integration for D'](https://europepmc.org/article/MED/42009301)
- [Barry et al. 2021, *Phys Ther Sport* — Training load and pain/injury/illness in swimming SR](https://europepmc.org/article/MED/33486408)
- [Barry et al. 2022, *Phys Ther Sport* — International survey of swimming load monitoring](https://europepmc.org/article/MED/34814022)
- [Brisola, Claus & Zagatto 2023, *Res Q Exerc Sport* — Load monitoring in water polo](https://europepmc.org/article/MED/35344471)
- [Lundstrom et al. 2025, *Eur J Sport Sci* — Sleep quality in elite swimmers](https://europepmc.org/article/MED/41290517)

**Bien-être, blessure, surmenage**
- [Saw, Main & Gastin 2016, *Br J Sports Med* 50(5):281-291 — Subjective measures trump objective measures](https://pmc.ncbi.nlm.nih.gov/articles/PMC4789708/)
- [Campbell et al. 2021, *J Sports Sci* — Predictive capacity of wellness](https://europepmc.org/article/MED/33404378)
- [Nobari et al. 2020, *Physiol Behav* 225:113117 — Hooper index and acute load](https://europepmc.org/article/MED/32750432)
- [Andersen et al. 2023, *Front Sports Act Living* — Hooper index in youth football](https://europepmc.org/article/MED/38162701)
- [Leupold et al. 2025, *Sports Health* — Wellness monitoring in college gymnastics](https://europepmc.org/article/MED/39584796)
- [Joachim et al. 2024, *J Orthop Sports Phys Ther* — Risk factors for running-related injury SR](https://europepmc.org/article/MED/37970801)
- [Salamh et al. 2025, *Int J Sports Phys Ther* — Shoulder pain risk factors SR](https://europepmc.org/article/MED/40041538)
- [Quarmby et al. 2023, *Front Sports Act Living* — Overuse injury risk factors in climbers](https://europepmc.org/article/MED/38162697)
- [Roete et al. 2021, *Int J Sports Physiol Perform* — Markers of functional overreaching SR](https://europepmc.org/article/MED/34108275)
- [Murphy et al. 2024, *PLoS One* 19(5):e0303748 — Overreaching and sleep](https://europepmc.org/article/MED/38809828)
- [Kuikman, Coates & Burr 2022, *Sports Med* — Markers of low energy availability in overreached athletes](https://europepmc.org/article/MED/35819582)
- [Symons, Bruce & Main 2023, *Sports Med Open* 9:69 — Overtraining and cognitive function](https://europepmc.org/article/MED/37552398)
- [Lipka et al. 2025, *Physiol Rep* — HRV and overtraining in soccer](https://europepmc.org/article/MED/40405528)
- [Bell et al. 2025, *J Funct Morphol Kinesiol* 10(2):227 — 5-day back squat overreaching](https://europepmc.org/article/MED/40566477)
- [Xu et al. 2026, *Front Physiol* — Training-sleep in Chinese recreational runners](https://europepmc.org/article/MED/41797846)