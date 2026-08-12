# Recherche métriques cognitives

*Rapport d'agent récupéré du transcript de la session b357e583 (2026-07-26), perdue au crash.*

# Métriques cognitives et subjectives validées pour le self-tracking — revue de littérature primaire

Deux articles ont été lus en texte intégral (Van Dongen 2003, Basner 2011) ; le reste provient d'abstracts PubMed/Europe PMC. Le budget WebSearch de la session a été épuisé en cours de route, la suite a été faite par requêtes directes PubMed + API Europe PMC. Les points que je n'ai **pas** pu vérifier sur la source primaire sont signalés explicitement.

---

## 1. PVT — le seul vrai gold standard, et il tient ses promesses

### 1.1 Van Dongen, Maislin, Mullington & Dinges 2003, *Sleep* 26(2):117-126

**Lu en intégralité.** C'est l'étude la plus pertinente pour ton cas (6 h/nuit chronique).

Protocole : n = 48 adultes sains 21-38 ans, confinement labo, randomisation à 4 h / 6 h / 8 h de *time in bed* pendant **14 nuits consécutives**, ou 0 h pendant 3 jours (88 h d'éveil). Tests toutes les 2 h. PVT = 10 min, ISI aléatoire 2-10 s, **lapse = RT > 500 ms**, comptés par bout de 10 min.

Résultats chiffrés qui comptent :

| Condition | Après 14 jours, équivalent en privation totale |
|---|---|
| 8 h TIB | Aucun déficit cumulatif. β (pente) non différent de zéro : **t₃₀ = 0.77, P = 0.45** |
| **6 h TIB** | **Lapses PVT et mémoire de travail (DSST) ≈ 1 nuit blanche complète (24 h d'éveil)** |
| 4 h TIB | Lapses + mémoire de travail ≈ **2 nuits blanches** ; débit cognitif (SAST) ≈ 1 nuit blanche |

Autres chiffres exacts :
- **Durée d'éveil critique ξ = 15.84 ± 0.73 h** (e.t.). Au-delà, les lapses s'accumulent de façon quasi-linéaire avec l'« éveil excessif cumulé ». Corollaire : **besoin de sommeil quotidien = 24 − 15.84 = 8.16 ± 0.73 h/j**.
- **Écart-type inter-individuel de ξ = 3.58 ± 1.19 h.** Énorme. Certains sujets ont un ξ de ~12 h, d'autres de ~19 h. C'est l'argument le plus fort pour le N-of-1 : la moyenne de groupe ne te dit rien sur toi.
- Le modèle « éveil excessif cumulé » explique **83.0 % de la variance** des données PVT, toutes conditions confondues (chronique + TSD dans un seul modèle quasi-linéaire).
- Courbure θ des lapses PVT : 0.78 ± 0.04 (restriction chronique), 0.57 ± 0.19 (TSD) → accumulation quasi-linéaire, **pas** de plateau.
- Corrélation entre sommeil habituel pré-étude (actigraphie, 5 j) et vitesse de dégradation : r₃₂ = 0.29, P = 0.048 (les gros dormeurs habituels souffrent plus).
- La théorie du « core sleep » à 6 h est explicitement réfutée : SWS et puissance δ non-REM sont *conservés* dans toutes les conditions, alors que la performance s'effondre. La physiologie du sommeil **ne suit pas** la dégradation cognitive.

**Le point le plus important pour toi — la dissociation subjectif/objectif :**
- SSS et KSS montent d'environ **1 point seulement** sur 14 jours à 4 h ou 6 h, contre **> 2 points** en 3 jours de privation totale.
- Courbure θ de la SSS : **0.86 ± 0.14** (0 h, quasi-linéaire) contre **0.24 ± 0.04** (chronique, saturation rapide). KSS : 0.81 ± 0.16 vs 0.16 ± 0.03.
- Aucune différence significative de somnolence subjective entre 4 h et 6 h (F₁,₃₀ = 0.10, P = 0.75), alors que les performances diffèrent d'un facteur ~2.
- Citation textuelle : *« Surprisingly, by the end of the 14 days of sleep restriction, when performance was at its worst levels, subjects in the 4 h and 6 h sleep period conditions reported feeling only slightly sleepy. »* Et : *« subjects either cannot reliably introspect with regard to their actual sleepiness levels, or as long as they are receiving at least approximately 4 h of sleep nightly they do not experience a sense of sleepiness anywhere near the levels found for total sleep deprivation. »*

**Verdict pour un dormeur biphasique 6 h/nuit : tu ne peux pas te fier à ton ressenti de somnolence. C'est mécaniquement le signal qui sature le plus vite. Si tu veux savoir si ton protocole 6 h te coûte quelque chose, tu dois mesurer, pas ressentir.** (Nuance : la biphasie n'est pas la restriction du protocole — la sieste réduit l'éveil continu et donc l'« éveil excessif » au sens du modèle. Le modèle de Van Dongen prédit d'ailleurs qu'un split sleep est moins coûteux qu'une monophasie de même durée totale. Mais ça reste à vérifier sur toi.)

URL : https://academic.oup.com/sleep/article-abstract/26/2/117/2709164 — PDF : https://www.highperformanceroutines.com/wp-content/uploads/2022/09/The-Cumulative-Cost-of-Additional-Wakefulness.pdf

### 1.2 PVT-B 3 min — Basner, Mollicone & Dinges 2011, *Acta Astronautica* 69:949-959

**Lu en intégralité.** N = 74 (34 F, 22-45 ans) ; TSD 33 h (n = 31) + PSD 5 nuits × 4 h TIB (n = 43) ; **1656 paires de tests** PVT-B/PVT-10.

Paramètres PVT-B : **3 min, ISI 2-4 s** (raccourci exprès pour augmenter la densité de stimuli), matériel PVT-192.

| Métrique | Effet PVT-B vs PVT-10 (perte de taille d'effet) | Verdict |
|---|---|---|
| **Mean 1/RT (vitesse de réponse)** | −16 % TSD / −32 % PSD, **reste grand (d > 0.8) dans les deux** | **Métrique primaire recommandée** |
| **Slowest 10 % 1/RT** | −16 % TSD / −15 % PSD, reste grand | Excellente, capte l'instabilité d'état |
| **Performance score** | −7 % TSD / −28 % PSD | Bonne, très interprétable |
| Lapses (seuil 355 ms) | −20 % TSD / −17 % PSD | Bonne **si** seuil ajusté |
| Lapses (seuil 500 ms) | −26 % TSD / −10 % PSD | **Perd sa sensibilité en 3 min** |
| Fastest 10 % RT | −17 % TSD / **−67.8 % PSD**, effet devient petit (0.2-0.5) | **À jeter** |

Points opérationnels précis :
- Réduction de durée de **70 %**, mais nombre de stimuli seulement **−32.4 %** (62.3 vs 93.6 stimuli, p < 0.001). Perte moyenne de taille d'effet : **22.7 %** seulement (plage 6.9 à 67.8 %). Compromis jugé acceptable par les auteurs.
- **Sur PVT-B il faut abaisser le seuil de lapse de 500 à 355 ms.** Sur PVT-B les RT sont plus rapides et la fréquence de lapses tombe à 5.3 % vs 9.6 % (p < 0.001). Avec 355 ms, plus aucune différence de sensibilité entre PVT-B et PVT-10 pour toutes les variables (tous P > 0.15), sauf le fastest 10 % en PSD. Effets pour les lapses : 1.38 (355 ms) vs 1.49 (500 ms) en TSD ; 0.65 vs 0.76 en PSD.
- Performance score = 100 % − (lapses + faux départs) / (stimuli valides + faux départs). Faux départ = RT < 100 ms.
- Le temps sur tâche est un effet massif dans le modèle (F₉,₈₀₃₇₂ = 127.9, P < 0.0001) : **ne compare jamais des sessions de durées différentes.**
- Roach et al. : la version 90 s n'est **pas** un substitut acceptable. Une version 5 min atteint la sensibilité du 10 min, mais uniquement validée en TSD.

**Absence d'effet d'apprentissage — citation textuelle de Basner 2011 (§1) :**
> *« An advantage of the PVT over nearly all other cognitive tests is that it is virtually unaffected by either aptitude (inter-subject variability) or learning (intra-subject variability)—that is, PVT performance does not improve as a function of repeated administration. The test has high reliability, with intra-class correlations measuring test-retest reliability above 0.8. »* (réf. Dorrian, Rogers & Dinges 2005)

Confirmé indépendamment par Van Dongen 2003 : les lapses PVT ont été choisis comme métrique primaire *précisément* parce qu'ils « displayed no learning curve and no significant cumulative impairment in the 8 h sleep period condition », alors que le DSST et le SAST, eux, montrent des courbes d'apprentissage nettes qu'il a fallu corriger graphiquement.

URLs : https://pubmed.ncbi.nlm.nih.gov/22025811/ — PDF libre : https://www.med.upenn.edu/uep/assets/user-content/documents/Basner2011-ValidityandsensitivityofabriefPVT.pdf

### 1.3 Implémentations gratuites — lesquelles sont réellement validées

| Outil | Statut | Validation | Verdict |
|---|---|---|---|
| **PC-PVT 2.0** (Reifman, Kumar, Khitrov, Liu, Ramakrishnan — *J Neurosci Methods* 2018, PMID 29679703) — https://pcpvt.bhsai.org | Gratuit, Windows 10, Walter Reed / BHSAI | **Caractérisé sur 44 configurations matérielles PC ; 15 configs mesurent les RT avec un délai moyen < 10 ms, erreur comparable au PVT-192 de référence.** Inclut modélisation prédictive de l'alerte avec horaires sommeil/veille et caféine | **Le meilleur choix gratuit. C'est la seule implémentation dont la latence matérielle a été mesurée et publiée.** |
| **PsyToolkit PVT-B** — https://www.psytoolkit.org/experiment-library/pvtb.html | Gratuit, open source, code téléchargeable (zip), version tactile disponible | Implémente Basner 2011 ; normes Thomann 2014 sur sujets sains : **mean 1/RT = 4.51 ± 0.42** | Bon si tu veux intégrer/adapter le code. **Attention : la doc PsyToolkit n'énonce pas de garantie de précision temporelle navigateur.** |
| **2B-Alert App** (Reifman et al., *J Sleep Res* 2019, PMID 30033688) | Gratuit | Validé sur 21 sujets, 62 h TSD. **Apprentissage bayésien de ton profil trait-like ; précision comparable au pic après seulement 12 PVT.** | Très pertinent : il apprend *ton* ξ individuel. Exactement l'esprit N-of-1. |
| PVT smartphone génériques (ex. Pahari et al., *Sci Rep* 2025, PMID 41203634) | Variable | RT systématiquement plus lents mais **r = 0.94-0.96 avec desktop** | Utilisable si tu ne compares **que** tes propres sessions sur le **même** appareil. Jamais à des normes externes. |
| Apps « Reaction Time » du store | Aucune validation | — | **Bruit.** Pas d'ISI aléatoire 2-10 s, pas de gestion des faux départs, pas de contrôle de la durée. Ce n'est pas un PVT. |
| PsychoPy / jsPsych | Frameworks, pas des tests validés | Des implémentations PVT existent mais aucune n'a de papier de validation dédié à ma connaissance | Correct si tu réimplémentes fidèlement Basner 2011 et que tu documentes ta latence hardware |

**Protocole recommandé pour toi :** PVT-B 3 min, **même heure chaque jour** (le PVT est massivement circadien — cf. Fig. 3 de Basner, l'amplitude circadienne dépasse largement l'effet d'une nuit courte), même appareil, même position. Métriques à logger : **mean 1/RT** (primaire), slowest 10 % 1/RT, lapses à 355 ms, faux départs. Compte 2 semaines de baseline avant toute inférence.

---

## 2. Les autres tests cognitifs — presque tous du bruit pour du tracking quotidien

### 2.1 Le problème structurel : le paradoxe de fiabilité

**Hedge, Powell & Sumner 2018, *Behav Res Methods* 50(3):1166-1186, PMID 28726177.** C'est l'article qui devrait te faire renoncer au Stroop et compagnie.

ICC test-retest mesurés (n = 42-62 selon l'étude) :

| Tâche | ICC test-retest |
|---|---|
| Go/no-go (erreurs de commission) | 0.76 |
| Posner (effet d'indiçage) | 0.70 |
| **Stroop (coût RT)** | **0.60-0.66** |
| **Flanker (coût RT)** | **0.40-0.57** |
| Stop-signal SSRT | 0.36-0.49 |
| SNARC (RT) | 0.22 |
| **Navon (coût RT local)** | **0.14** |
| **Navon (coût RT global)** | **0.00** |
| SNARC (erreurs) | 0.03 |

Le mécanisme : *« the very reason such tasks produce robust and easily replicable experimental effects — low between-participant variability — makes their use as correlational tools problematic. »* Une tâche construite comme une **différence entre deux conditions** (congruent − incongruent) soustrait le signal stable et ne laisse que du bruit. Le PVT échappe à ça parce que sa mesure est un **score absolu**, pas un score de différence.

Conséquence directe : avec un ICC de 0.6, environ 40 % de la variance jour-à-jour de ton score Stroop est de l'erreur de mesure. Pour détecter un effet réel il te faudrait des dizaines de sessions par condition.

Compare à l'ICC > 0.8 du PVT.

### 2.2 Sensibilité différentielle à la fatigue aiguë

D'après les données recueillies, le classement est le suivant :
- **Très sensible** : attention soutenue / vigilance (PVT), mémoire de travail, inhibition intentionnelle, **précision** en task-switching.
- **Modérément sensible** : Stroop (mais uniquement à des doses fortes — Amri et al. 2026, PMID 41824810, rapportent ηp² = 0.50 sous restriction de sommeil chez des karatékas d'élite, et jusqu'à 0.90 après exercice ; à l'inverse Öster et al. 2026, PMID 41395726, sur des « quick returns » raccourcissant le sommeil de 46 min en moyenne, trouvent des effets sur l'attention simple, la mémoire épisodique et le Stroop *« small and overlapped zero »*).
- **Peu sensible** : détection de signal auditif, RT simple après une seule nuit blanche.
- Constat récurrent (Sun et al. 2025, PMID 40766906) : la privation de sommeil dégrade **la précision plus que la vitesse** sur les tâches exécutives — donc si tu suis un Stroop en ne regardant que le RT, tu regardes la mauvaise variable.

**Traduction pratique : à ton niveau de perturbation (6 h régulières, pas de nuit blanche), le Stroop ne détectera rien. C'est exactement la zone où Öster et al. trouvent des intervalles de confiance chevauchant zéro.**

### 2.3 Le procès du brain training

**Owen, Hampshire, Grahn et al. 2010, *Nature*, PMID 20407435.** 11 430 participants, 6 semaines d'entraînement en ligne sur des tâches cognitives. Gains sur les tâches entraînées, **aucun transfert vers des tâches non entraînées**.

Implication pour le self-tracking, souvent mal comprise : le problème n'est pas seulement « le brain training ne marche pas ». C'est que **si un test s'améliore avec la pratique, il est inutilisable comme instrument de mesure longitudinal** — tu ne peux plus distinguer « je vais mieux » de « je suis devenu bon au test ». C'est la raison exacte pour laquelle Dinges a bâti tout son programme sur le PVT.

### 2.4 Batteries commerciales

- **CANTAB** : test-retest hétérogène. Ismatullina et al. 2026 (PMID 42117360, n = 101) : ICC = 0.72 pour Spatial Working Memory errors (bon), mais **fiabilité médiocre pour Stockings of Cambridge** (planification). Payant, cher.
- **NIH Toolbox Cognition Battery** : ICC test-retest = 0.77 pour le nouveau Visual Reasoning Test (n = 190, intervalle 1-14 j ; Slotkin et al., *Psychol Assess* 2026, PMID 41182775), validité convergente r = .48-.65 avec le QI total. Gratuit pour la recherche, mais conçu pour des mesures **annuelles**, pas quotidiennes.
- **Cambridge Brain Sciences** : dérive directement des tâches d'Owen. Payant. Je n'ai pas trouvé de données de fiabilité test-retest publiées indépendamment.

**Verdict global section 2 : pour du tracking quotidien, tout sauf le PVT est du bruit. Garde éventuellement un n-back 2 hebdomadaire par curiosité, mais ne construis aucune décision dessus** (test-retest n-back rapporté entre r = 0.27 et 0.77 avec effets d'apprentissage explicites — Sultana et al. 2026, PMID 41794338).

---

## 3. Échelles subjectives — l'argument le plus contre-intuitif de la revue

### 3.1 Le papier de Saw, Main & Gastin 2016

**Br J Sports Med 50(11):281-291, PMID 26423706.** Revue systématique, **56 études originales** rapportant des mesures subjectives et objectives concurrentes du bien-être athlétique.

Conclusions textuelles (abstract) :
> *« Subjective measures reflected acute and chronic training loads with superior sensitivity and consistency than objective measures. »*
> *« Subjective and objective measures of athlete well-being generally did not correlate. »*
> Le bien-être subjectif **se dégrade** avec une augmentation aiguë de charge et avec une charge chronique, et **s'améliore** avec une diminution aiguë de charge.

Recommandation des auteurs : utiliser les mesures subjectives seules ou en méthode mixte.

**Nuance capitale que le titre du papier fait disparaître, et qu'il faut absolument retenir dans ton cas : ce résultat porte sur la *charge d'entraînement*. Il ne se transpose PAS au domaine du sommeil, où Van Dongen 2003 démontre l'exact inverse — le subjectif sature et ment. Les deux résultats sont vrais et non contradictoires : ils portent sur des constructs différents.**

Donc : **subjectif pour la charge d'entraînement et la récupération ; objectif (PVT) pour la dette de sommeil et la vigilance.** Ne mélange pas les deux logiques.

URLs : https://pubmed.ncbi.nlm.nih.gov/26423706/ — texte libre : https://dro.deakin.edu.au/articles/journal_contribution/Monitoring_the_athlete_training_response_Subjective_self-reported_measures_trump_commonly_used_objective_measures_A_systematic_review/20899435

### 3.2 Échelles de somnolence

| Instrument | Construct | Items / durée | Psychométrie | Verdict |
|---|---|---|---|---|
| **KSS** (Karolinska Sleepiness Scale) | Somnolence **d'état**, ici et maintenant | 1 item, échelle 1-9 | Validée contre performance en labo (Gillberg, Kecklund & Åkerstedt 1994, *Sleep*, PMID 7939123) et contre EEG/EOG (Kaida et al. 2006, *Clin Neurophysiol*, PMID 16679057). Analogues EEG construits par Putilov & Donskaya 2013 (PMID 23474052) | **Vaut le coup — 5 secondes, gratuit, domaine public. Mais lis Van Dongen : elle sature en restriction chronique. Sers-t'en pour capter le circadien intra-journée, pas la dette cumulée.** |
| **SSS** (Stanford Sleepiness Scale) | Idem, état | 1 item, 7 points | Hoddes et al. 1973 | Redondante avec la KSS ; Van Dongen note que les résultats SSS et KSS étaient « nearly identical ». **Choisis-en une.** |
| **ESS** (Epworth) | Propension **trait** à s'endormir dans 8 situations, sur « les dernières semaines » | 8 items, ~2 min | Unidimensionnelle et fiable globalement (revue Morris et al. 2026, *Sleep Med Rev*, PMID 42308820) ; test-retest r = 0.69-0.98 selon les adaptations ; **invariance de mesure entre sexes jamais formellement testée** | **Bruit si tu la passes souvent** — c'est un instrument de dépistage clinique conçu pour un état stable sur plusieurs semaines. Passe-la 1×/trimestre au maximum, comme un check de sécurité (score ≥ 11 = orientation médicale). |

### 3.3 Humeur et surentraînement

| Instrument | Structure | Psychométrie | Verdict |
|---|---|---|---|
| **BRUMS / Brunel Mood Scale** (version courte du POMS) | **24 items, 6 facteurs** : colère, confusion, dépression, fatigue, tension, vigueur | Cohérence interne **α > .70** systématiquement, à travers de très nombreuses adaptations linguistiques (Terry et al. ; validations lituanienne PMID 35457734, grecque PMID 38133101, bangla PMID 35734562, arabe PMID 37623309, chinoise PMID 24702192, malaisiennes PMID 24149128 / 22375206) | **Vaut le coup. Le meilleur rapport signal/temps du lot** (~1 min). Le pattern « iceberg inversé » (vigueur ↓, fatigue ↑) est le marqueur classique d'overreaching. Hebdomadaire. |
| **POMS complet** | 65 items | Historique, bien validé | **Trop long pour du tracking récurrent.** Le BRUMS le remplace. |
| **RESTQ-Sport** | 76-77 items, 19 échelles (stress général/sport × récupération) | Corrélations de validité de construct avec ARSS/SRSS : **r = .31 à −.77** ; α = .75-.87 pour les échelles courtes apparentées (Brauers et al. 2024, *J Sports Sci*, PMID 38451830). Revalidation IRT (Khusaini et al. 2024) : variance expliquée 56.9 %, indices de fiabilité personne/item 0.95 et 0.93. Prédicteur d'overtraining : importance 0.83 dans un modèle AUC-ROC 0.94 (Qian & Lee 2025, PMID 40545715) | **Excellent instrument, mauvais outil de tracking : 76 items est intenable en routine.** Réserve-le à 2-3 passations/an, ou en cas de suspicion de surentraînement. |
| **Multi-Component Training Distress Scale (MTDS)** | 22 items, 6 facteurs (Main & Grove 2009) | **Je n'ai pas pu récupérer le papier de développement original.** Aucun résultat sur Europe PMC | **Non vérifié — ne l'adopte pas sur ma seule mention.** Le BRUMS couvre le même terrain avec une base de validation bien plus large. |

### 3.4 Le « Hooper index » / questionnaires bien-être 5 items

Les 5 items canoniques : fatigue, qualité de sommeil, courbatures (DOMS), stress, humeur — chacun sur une échelle 1-5 ou 1-7.

**Constat le plus important de ma recherche : ces questionnaires sont omniprésents dans la littérature sportive (7 études récentes retrouvées d'un coup : PMID 41994358, 41858994, 40566477, 41003592, 41788876, 41150491, 41470776) et je n'ai trouvé aucune étude de validation psychométrique formelle de l'index de Hooper.** Aucune publication ne rapporte sa structure factorielle, sa cohérence interne, sa fiabilité test-retest ni sa MDC. Les articles l'emploient sans jamais discuter sa validité de construct.

Ce qui plaide quand même pour :
- Il **bouge** dans le bon sens et au bon moment. Bell et al. 2025 (PMID 40566477) : protocole d'overreaching squat 5 jours → dégradation maximale du Hooper Wellness Index **au jour 3**, récupération complète nécessitant 14 jours d'affûtage. C'est de la sensibilité au changement démontrée.
- Il corrèle avec la charge interne : Perazzetti et al. 2025 (PMID 41003592), modèles mixtes, **s-RPE × Hooper Index p = 0.001**, s-RPE × item fatigue p = 0.001.
- Dans un modèle de machine learning multi-capteurs (Xu 2026, PMID 41788876), les features les plus prédictives de la fatigue sont : **wellness score 18.5 %, ACWR 16.2 %, HRV matinale 13.8 %** — le subjectif bat le physiologique.
- Kadlubowski et al. 2026 (PMID 41858994) : *« Subjective fatigue (Hooper, VAS) mirrored objective markers »* de récupération neuromusculaire sur 72 h.

**Verdict : vaut le coup, avec les yeux ouverts.** C'est un instrument *pragmatiquement* validé (sensible au changement, corrélé aux charges) mais *psychométriquement* non validé. Concrètement : ne compare jamais ton score au score de quelqu'un d'autre, ne l'interprète qu'en écart à ta propre baseline roulante, et sache que sa fiabilité test-retest est inconnue — donc n'agis que sur des mouvements amples et persistants (≥ 2-3 jours), jamais sur une valeur isolée.

### 3.5 sRPE et échelles de Borg

- **Borg 6-20 (RPE)** : conçue pour se caler linéairement sur la FC (RPE × 10 ≈ bpm). Adaptée à l'effort continu.
- **Borg CR10 (category-ratio)** : ratio-scaling, mieux adaptée aux efforts intermittents et à la charge de session. **C'est celle que Foster utilise pour le sRPE.**
- **sRPE = RPE (CR10) × durée de séance en minutes**, mesuré ~30 min après la fin.

Validité de construct établie par corrélation avec la FC et le lactate sanguin (Tabben et al. 2015, *J Sports Med Phys Fitness*, PMID 25908242) et avec les TRIMP à travers de nombreux sports (Yang et al. 2024, *Front Neurosci*, PMID 38846717). Revue de validité/fiabilité : Haddad et al. 2017, *Front Neurosci*, PMID 29163016. Comparaison criterion validity / test-retest des méthodes de charge : Wallace et al. 2014, *J Strength Cond Res*, PMID 24662229. Comparaison CR10 vs CR100 : Scott et al. 2013, PMID 22450253.

**Verdict : vaut clairement le coup. Rapport coût/information imbattable (10 secondes/séance), c'est la brique de base de tout ratio charge aiguë/chronique.** Deux règles : utilise **CR10**, et **toujours à ≥ 30 min post-séance** (avant, le RPE est contaminé par la fin de séance).

### 3.6 Instruments mensuels/trimestriels

| Instrument | Items | Seuils / MCID |
|---|---|---|
| **PSS-10** (Perceived Stress Scale) | 10 | α = 0.749-0.881 selon les validations ; structure 1 ou 2 facteurs selon la population (Chen et al. 2025, PMID 41345732 ; Milo et al. 2026, PMID 41920141). **Test-retest peu rapporté** |
| **PHQ-9** | 9 | **MCID = 5 points** |
| **GAD-7** | 7 | **MCID = 4 points** |
| **PSQI** | 19 | **MCID = 3 points** ; test-retest **ICC = 0.987** (IC 0.972-0.994, adaptation turque) ; cut-off > 5 = mauvais dormeur ; version brève (B-PSQI) corrèle r = 0.905-0.925 avec la version complète |

**Verdict : vaut le coup en cadence mensuelle ou trimestrielle, jamais plus souvent.** Le PSQI demande de recomposer le mois écoulé — le passer chaque semaine n'a aucun sens. Les MCID te donnent le seuil au-dessus duquel un changement est réel : **un mouvement de 2 points sur le PHQ-9 est du bruit, pas une information.** C'est exactement le genre de garde-fou qui manque dans 99 % des apps de tracking.

Note pour ton profil : PHQ-9 et GAD-7 sont des instruments **cliniques** de dépistage. Chez un individu sain ils vont plafonner au sol (effet plancher) et ne bougeront quasiment jamais. Leur valeur est purement celle d'un filet de sécurité, pas d'un signal d'optimisation.

---

## 4. EMA / mood tracking — fréquence, compliance, biais

**Williams, Hagger et al. 2021, *J Med Internet Res*, PMID 33656451.** Revue systématique + méta-analyse de la compliance à l'EMA mobile chez l'adulte.

Chiffres :
- **Compliance globale poolée : 81.9 % (IC 95 % : 79.1-84.4)**, sans différence significative clinique/non-clinique.
- Protocoles typiques : durée médiane **7 jours** (non-clinique) à **12 jours** (clinique), **5 prompts/jour**, **8-10 items par prompt**.
- La compliance est associée au **nombre de prompts** et au **nombre d'items par prompt** dans les échantillons non-cliniques.
- Constat méthodologique sévère : moins de la moitié des études rapportent les données de base — nombre de prompts délivrés (21 %), critères de validité de réponse (35 %), latence de réponse (36 %).

Autres éléments :
- Le micro-EMA (Ponnada et al. 2021, PMID 33688843 ; Le et al. 2025, PMID 41431709) montre qu'un temps d'interaction très court et une charge cognitive faible permettent des fréquences très élevées (jusqu'à 1 prompt/5-15 min) en maintenant la participation. C'est la piste smartwatch.
- Edney et al. 2023 (*JMIR*, PMID 37856188) : RCT sur l'effet des récompenses et de la longueur du protocole sur les taux de réponse.

**Sur le biais de rétrospection**, la littérature est convergente et c'est la raison d'être même de l'EMA : les mesures rétrospectives (« comment était votre semaine ») sont dominées par le *peak-end effect* et par l'état actuel du répondant. Une mesure momentanée n'a pas ce biais — mais elle en a un autre, la **réactivité de mesure** (le fait de mesurer modifie le construit). Je n'ai pas trouvé de quantification propre de la réactivité dans les résultats récupérés ; c'est une limite honnête de cette revue.

**Recommandation opérationnelle :** 3 prompts/jour maximum, ≤ 8 items, prompts semi-aléatoires dans des fenêtres fixes (pas à heure fixe pile, sinon tu anticipes). Sous 80 % de compliance sur 2 semaines, réduis la fréquence — au-dessous, tes données manquantes ne sont plus aléatoires (les prompts ratés sont précisément ceux des mauvais jours), ce qui biaise tout.

**Apps validées :** aucune app grand public n'a de validation psychométrique publiée. Les plateformes utilisées en recherche (LifeData, mEMA/ilumivu, ExpiWell, Ethica, ou une PWA maison) sont des **conteneurs** — c'est l'instrument que tu y mets qui est validé ou non. Ton app perso de Pomodoros est donc, de ce point de vue, aussi légitime qu'une app commerciale, à condition d'y mettre des items validés (KSS, BRUMS, items Hooper).

---

## 5. Focus / productivité — le maillon faible

### 5.1 Existe-t-il des métriques de « deep work » validées ?

**Non.** Le « temps en deep work » n'a aucune existence psychométrique : pas d'instrument, pas de validation, pas de norme. C'est un concept de vulgarisation (Newport), pas un construct mesuré.

Ce qui existe et qui s'en approche :

| Instrument | Structure | Psychométrie |
|---|---|---|
| **Flow State Scale-2 / Dispositional Flow Scale-2** (Jackson & Eklund) | 36 items, **9 facteurs** (structure hiérarchique de 2e ordre) ; FSS-2 = état, DFS-2 = trait | Validation polonaise (Józefowicz, Kowalczyk-Grębska & Brzezicka 2022, *Front Psychol*, PMID 35548501) : ajustement CFA satisfaisant, **fiabilité ω ≥ 0.7 sur les 9 facteurs**. Validation transculturelle turque/écossaise/australienne : structure 9 facteurs confirmée, **CFI 0.916-0.951**, invariance de mesure partielle |
| **Flow Short Scale / Flusskurzskala (Rheinberg)** | 10 items de flow + 3 items d'inquiétude | Utilisée comme référence d'auto-évaluation fiable du flow dans les designs temps-réel (Genc et al. 2026, *Psychophysiology*, PMID 41947271) : validité concurrente démontrée entre mesure temps-réel et FSS post-tâche |
| **Psychological Flow Scale (PFS)** | 9 items, 3 facteurs (Absorption, Effortless Control, Intrinsic Reward) | Wojtasiński et al. 2025, *PLoS One*, PMID 41348766 : CFA multiniveau, **fiabilité RkF = 1.00** pour les scores agrégés, **Rc = 0.88** pour la sensibilité essai-à-essai. Mais validité convergente avec la FSS seulement **modérée : r = .28-.39** |

À lire en contrepoint : Lee-Shi & Ley 2022, *Front Psychol*, PMID 36275287, « A critique of the Dispositional Flow Scale-2 (DFS-2) and Flow State Scale-2 (FSS-2) » — sur la confusion état/trait dans ces instruments. Et Huang et al. 2022 (PMID 35221144) montrent que l'équivalence de mesure de la DFS-2 entre populations est « unsatisfactory ».

**Verdict : la Flow Short Scale (10 items, 30 s) est le seul instrument de « focus » que je recommanderais, et seulement en post-session.** La DFS-2 à 36 items est disproportionnée. Attention au r = .28-.39 entre PFS et FSS : ces échelles ne mesurent pas tout à fait la même chose, ce qui est un signal de faiblesse du construct lui-même.

### 5.2 La technique Pomodoro — le verdict empirique est ambivalent, voire défavorable

Trois études directement pertinentes, toutes récentes :

1. **Biwer, Wiradhany, Oude Egbrink & de Bruin 2023, *Br J Educ Psychol*, PMID 36859717**, « Understanding effort regulation: Comparing 'Pomodoro' breaks and self-regulated breaks ». Pauses Pomodoro systématiques vs pauses auto-régulées : **bénéfices sur l'humeur et sur l'efficience**, à quantité de tâche accomplie comparable. **Favorable.**

2. **Smits, Wenzel & de Bruin 2025, *Behav Sci*, PMID 40723645**, comparant auto-régulé / Pomodoro / Flowtime. Résultat : **les pauses Pomodoro ont conduit à une montée *plus rapide* de la fatigue, et Pomodoro comme Flowtime à une baisse *plus rapide* de la motivation** par rapport aux pauses auto-régulées — sans différence sur les niveaux finaux de fatigue et de motivation. **Défavorable.**

3. **Ogut 2025, *BMC Med Educ*, PMID 41107936**, scoping review sur la rétention en anatomie : intervalles Pomodoro structurés vs auto-rythmés, sur 3 RCT — **~20 % de fatigue en moins, +0.5 point de distractibilité, +0.4 point de motivation. Favorable.** Mais c'est une scoping review sur un domaine d'étude très spécifique et un très petit nombre d'essais.

**Verdict : la technique Pomodoro n'est PAS validée. Deux études convergentes du même laboratoire (de Bruin, Maastricht) trouvent des résultats opposés selon le design, et la seule synthèse favorable repose sur 3 RCT en pédagogie médicale.** Le résultat de Smits 2025 est particulièrement intéressant pour toi : imposer des pauses à intervalle fixe peut interrompre des états productifs et accélérer l'épuisement motivationnel par rapport à des pauses choisies au bon moment.

Ce que ça implique concrètement : **ton compteur de Pomodoros est un excellent proxy de temps de travail, mais un mauvais proxy de qualité de travail, et le protocole 25/5 lui-même n'a pas de base probante.** C'est le candidat n°1 pour une vraie expérience N-of-1 (voir section 6) : Pomodoro fixe vs pauses auto-régulées, en alternance randomisée par blocs, avec la Flow Short Scale + un décompte de travail utile en outcome.

### 5.3 Sommeil / HRV / exercice → performance cognitive le lendemain

- **Schwarz et al. 2026, *Sleep*, PMID 41091823.** Étude longitudinale intensive **21 jours, N = 326** (jeunes et âgés). Analyses **intra-personne** : une durée de sommeil inférieure à *sa propre moyenne* (**p < .001**) et une qualité de sommeil inférieure à *sa propre moyenne* (**p < .05**) prédisent une moins bonne performance (vitesse de traitement) le lendemain. C'est la démonstration la plus propre que le design N-of-1 sur sommeil→cognition fonctionne. Tailles d'effet non données dans l'abstract.
- **Exercice aigu et cognition** : la synthèse de référence actuelle est **Chang, Ren, Li, Ai, Kao & Etnier 2025, *Psychological Bulletin* 151(2):240-259** — méta-revue de **30 revues systématiques avec méta-analyses**, première synthèse méta-analytique du champ. Je n'ai pas pu extraire les tailles d'effet agrégées, mais l'ordre de grandeur classique du champ (Chang et al. 2012, Lambourne & Tomporowski) est **d ≈ 0.1-0.2** — c'est-à-dire **petit**.
- **HRV** : les données sont décevantes pour la cognition. Carvalho et al. 2026 (*Sports Med*, PMID 41348148) sur 14 nageurs de haut niveau en surcharge : *« HRV indices, particularly supine RMSSD and mean HR, were the most sensitive markers of training load variation, while sleep, strength and power, and swimming performance remained stable. »* → la HRV suit **la charge d'entraînement**, pas la performance. Song et al. 2026 (PMID 42061838) trouvent la HRV prédictive de la douleur du lendemain (p = .03), pas de la cognition. **Je n'ai trouvé aucune étude établissant une relation HRV → performance cognitive du lendemain avec une taille d'effet exploitable.**
- Je n'ai pas pu accéder aux analyses de Marco Altini (blog/Medium, pas indexées PubMed). Son message public récurrent — la HRV n'a de sens qu'en écart normalisé à sa propre baseline roulante de 60 jours, et jamais en valeur absolue — est cohérent avec ce que montre la littérature ci-dessus, mais je ne peux pas le sourcer en littérature primaire ici.

**Verdict : l'effet « ma HRV du matin prédit ma journée cognitive » n'a pas de support probant. C'est le mythe le plus répandu du quantified self.** Le sommeil de la nuit précédente, lui, prédit bien la cognition du lendemain, en intra-personne (Schwarz 2026). L'exercice aigu a un effet réel mais **petit** — trop petit pour être détecté sur toi sans des dizaines d'observations par condition.

---

## 6. Méthodologie N-of-1 — comment ne pas se raconter d'histoires

### 6.1 Le standard de reporting

**CENT 2015 (CONSORT Extension for N-of-1 Trials)** — Vohra, Shamseer, Sampson et al. :
- Statement : *BMJ* 2015, **PMID 25976398** ; et *J Clin Epidemiol* 2016, **PMID 26272792**
- Explanation & Elaboration : *J Clin Epidemiol* 2016, **PMID 26272791**
- Qualité de reporting des essais N-of-1 publiés 1985-2013 : Li, Gao, Punja et al. 2016, **PMID 26769257** (évaluée avec CENT 2015 + échelle **RoBiNT** — Risk of Bias in N-of-1 Trials)
- Pour les designs à cas unique comportementaux : famille de guidelines **SCRIBE** (2016-2017)

Revue méthodologique récente et complète : De Carvalho et al. 2026, *Br J Clin Pharmacol*, **PMID 41355573**, « N-of-1 Trials in Clinical Research: Methodological Foundations, Statistical Approaches and Implementation Challenges ».

### 6.2 Les quatre pièges, avec les chiffres

**(a) Autocorrélation.** C'est le piège n°1 et il est fatal si ignoré. Tes séries quotidiennes (sommeil, humeur, PVT) sont fortement autocorrélées : le jour J ressemble au jour J−1. Traiter N jours comme N observations indépendantes gonfle massivement ton taux de faux positifs.

Chiffres de la simulation de **Linden 2026, *Eval Health Prof*, PMID 40662481** (interrupted time series, séries de 10 à 100 périodes, autocorrélation testée de −0.90 à +0.90) :
- **Les études à 10 périodes produisent systématiquement des estimations non fiables.**
- **Plus l'autocorrélation est forte, plus la taille d'effet requise pour être détectable est grande.**
- Les études courtes exigent des effets plus grands.

→ Concrètement : **compte 60+ jours minimum** par phase pour une inférence, et modélise explicitement l'autocorrélation (AR(1) dans un modèle mixte, ou dynamic regression). L'étude d'Oirschot, Hendrickx & Pisters 2025 (PMID 41010764) illustre la bonne pratique : n-of-1 avec **dynamic regression modelling (analyse de séries temporelles)** — et son résultat mérite d'être médité : *« inconsistent association patterns »* entre les 12 participants, chacun ayant ses propres déterminants.

**(b) Randomisation et alternance.** L'essai N-of-1 valide n'est pas de l'observation, c'est un **crossover randomisé sur soi-même** : plusieurs paires/blocs de périodes A-B, ordre randomisé dans chaque bloc, avec **washout** entre périodes. Exemple de protocole propre : Wang et al. 2025, *Curr Dev Nutr*, PMID 41282518 — 5 traitements × 3 répétitions chacun en ordre randomisé, analyse **bayésienne** aux niveaux individuel ET agrégé.

L'analyse bayésienne est particulièrement adaptée au N-of-1 : elle donne une distribution de probabilité de *ton* effet plutôt qu'un p-value binaire, et elle permet d'emprunter de la force à une série d'essais N-of-1.

**(c) Corrélations spurieuses / tests multiples.** C'est le piège spécifique du quantified self : tu as 30 variables trackées, ça fait 435 corrélations bivariées possibles. À α = 0.05, **tu attends ~22 corrélations « significatives » par pur hasard.** Ajoute l'autocorrélation temporelle (deux séries tendancielles corrèlent presque toujours) et le problème explose.

Parades, par ordre d'efficacité :
1. **Pré-enregistrer une hypothèse unique avant de regarder les données.** C'est de loin la plus puissante et la moins coûteuse.
2. Correction FDR (Benjamini-Hochberg) — c'est ce que Basner 2011 utilise pour ses comparaisons multiples inter-bouts, avec des seuils marqués \*p<0.05, \*\*p<0.01, \*\*\*p<0.001 après ajustement.
3. Séparer explicitement une phase exploratoire (génération d'hypothèses, aucun p-value publié) d'une phase confirmatoire (une hypothèse, un test).

**(d) Puissance.** Avec un ICC de 0.8 (PVT), une observation quotidienne, une autocorrélation modérée, tu peux espérer détecter des effets **moyens à grands** (d ≥ 0.5) sur 8-12 semaines de design alterné. Tu ne détecteras **jamais** un effet de d = 0.15 (ordre de grandeur de l'exercice aigu sur la cognition). Il faut accepter cette limite dès la conception : **choisis des interventions dont tu attends un effet gros, sinon ne fais pas l'expérience.**

### 6.3 Mouvement Quantified Self / personal science

**Kloppenborg, Price Ball, Jonas, Wolf & Greshake Tzovaras 2024, *R Soc Open Sci*, DOI 10.1098/rsos.240275** — co-design du **Personal Science Wiki**, système de gestion de connaissances communautaire pour la personal science. Cosigné par Gary Wolf (cofondateur de Quantified Self). Identifie les barrières au passage à l'échelle de la communauté. C'est la référence académique la plus propre du mouvement.

À signaler aussi, comme mise en garde : Li, Chen & Wei 2026 (*Digital Health*, DOI 10.1177/20552076261452392) identifient des « **broken ladders** » dans l'usage des wearables — quand les défauts de conception (données inexactes, algorithmes opaques) créent « decision paralysis, distress, and motivation crowding ». Le tracking a un coût psychologique réel, et le **motivation crowding** (la mesure qui remplace la motivation intrinsèque) est un risque documenté. Pour quelqu'un qui track déjà ses Pomodoros, c'est à surveiller.

---

## Synthèse opérationnelle — ce que je garderais

**Quotidien (< 5 min au total)**
| Quoi | Quand | Pourquoi |
|---|---|---|
| **PVT-B 3 min** (PC-PVT ou PsyToolkit), métriques mean 1/RT + slowest 10 % 1/RT + lapses à **355 ms** | Heure fixe, même appareil, chaque jour | **La seule mesure objective sans effet d'apprentissage, ICC > 0.8, sensible à la dette de sommeil que ton ressenti ne détecte pas** |
| **KSS** (1 item) | Au moment du PVT | 5 s, gratuit, capte le circadien. Sature en chronique — ne pas surinterpréter |
| **5 items Hooper** (fatigue, sommeil, courbatures, stress, humeur) | Au réveil | Sensible au changement même si psychométriquement non validé. Interpréter en écart à sa propre baseline uniquement |
| **sRPE** (Borg **CR10** × minutes) | ≥ 30 min après chaque séance | Le meilleur rapport signal/temps de tout le tracking sportif |

**Hebdomadaire (~2 min)**
- **BRUMS 24 items** — pattern vigueur↓ / fatigue↑ = signal d'overreaching. α > .70, très largement validé.
- Optionnel : **Flow Short Scale** (10 items) sur une session de travail représentative.

**Mensuel/trimestriel (~5 min)**
- **PSQI** (MCID 3 pts), **PSS-10**, éventuellement PHQ-9 (MCID 5) / GAD-7 (MCID 4) comme filet de sécurité. **N'agis que sur des changements ≥ MCID.**
- ESS 1×/trimestre max (score ≥ 11 → avis médical).

**À jeter**
- Stroop / flanker / Navon / SNARC en tracking quotidien (**ICC 0.00 à 0.66** — Hedge 2018).
- Toute app « brain training » comme instrument de mesure (Owen 2010 : gains spécifiques à la tâche = ta mesure dérive).
- Les apps « Reaction Time » du store, non validées.
- **La HRV comme prédicteur de performance cognitive** — aucun support probant trouvé. (Elle reste utile comme marqueur de charge d'entraînement : c'est même le plus sensible selon Carvalho 2026.)
- POMS 65 items, RESTQ-Sport 77 items en routine (trop longs ; garde le RESTQ pour 2-3 passations/an).
- Le ressenti de somnolence comme indicateur de dette de sommeil chronique — **Van Dongen 2003 démontre qu'il ment**.

**La première expérience N-of-1 que je ferais à ta place**

Deux candidats, par ordre de rendement attendu :

1. **Ta biphasie 6 h est-elle réellement neutre ?** Blocs alternés randomisés de 2 semaines : biphasique 6 h vs monophasique 7.5-8 h. Outcome primaire : mean 1/RT au PVT-B à heure fixe. Van Dongen te donne l'ordre de grandeur attendu (d très grand entre 6 h et 8 h TIB monophasiques après 14 j) — c'est un effet largement détectable. Modèle mixte avec AR(1). **C'est l'expérience à plus fort enjeu et à plus forte puissance.**

2. **Pomodoro fixe vs pauses auto-régulées**, blocs randomisés de 1 semaine, outcome = Flow Short Scale + décompte de travail utile. Motivé par la contradiction Biwer 2023 / Smits 2025 — la littérature ne tranche pas, donc la réponse ne peut venir que de toi.

Dans les deux cas : **une seule hypothèse, pré-enregistrée par écrit avant de commencer, ≥ 60 jours, ordre randomisé, autocorrélation modélisée.** Tout le reste du tracking reste descriptif et ne sert à générer que des hypothèses futures — jamais à conclure.

---

## Sources

- [Van Dongen et al. 2003, *Sleep* 26(2):117-126 — The Cumulative Cost of Additional Wakefulness](https://academic.oup.com/sleep/article-abstract/26/2/117/2709164) · [PDF intégral](https://www.highperformanceroutines.com/wp-content/uploads/2022/09/The-Cumulative-Cost-of-Additional-Wakefulness.pdf)
- [Basner, Mollicone & Dinges 2011, *Acta Astronautica* 69:949-959 — Validity and sensitivity of PVT-B](https://pubmed.ncbi.nlm.nih.gov/22025811/) · [PDF intégral UPenn](https://www.med.upenn.edu/uep/assets/user-content/documents/Basner2011-ValidityandsensitivityofabriefPVT.pdf)
- [Reifman et al. 2018, *J Neurosci Methods* — PC-PVT 2.0](https://pubmed.ncbi.nlm.nih.gov/29679703/) · logiciel gratuit : https://pcpvt.bhsai.org
- [Reifman et al. 2019, *J Sleep Res* — 2B-Alert App](https://pubmed.ncbi.nlm.nih.gov/30033688/)
- [PsyToolkit — PVT-B (gratuit, open source)](https://www.psytoolkit.org/experiment-library/pvtb.html) · [version tactile](https://www.psytoolkit.org/experiment-library/pvtb_touch.html)
- [Hedge, Powell & Sumner 2018, *Behav Res Methods* — The reliability paradox](https://pubmed.ncbi.nlm.nih.gov/28726177/) · [texte intégral PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC5990556/)
- [Owen et al. 2010, *Nature* — Putting brain training to the test](https://pubmed.ncbi.nlm.nih.gov/20407435/)
- [Saw, Main & Gastin 2016, *Br J Sports Med* 50:281-291](https://pubmed.ncbi.nlm.nih.gov/26423706/) · [texte libre Deakin](https://dro.deakin.edu.au/articles/journal_contribution/Monitoring_the_athlete_training_response_Subjective_self-reported_measures_trump_commonly_used_objective_measures_A_systematic_review/20899435)
- [Kaida et al. 2006, *Clin Neurophysiol* — validation KSS vs EEG](https://pubmed.ncbi.nlm.nih.gov/16679057/) · [Gillberg, Kecklund & Åkerstedt 1994, *Sleep*](https://pubmed.ncbi.nlm.nih.gov/7939123/)
- [Brauers et al. 2024, *J Sports Sci* — ARSS/SRSS vs RESTQ-Sport-76](https://pubmed.ncbi.nlm.nih.gov/38451830/) · [Qian & Lee 2025 — RESTQ et overtraining](https://pubmed.ncbi.nlm.nih.gov/40545715/)
- [Haddad et al. 2017, *Front Neurosci* — revue sRPE](https://pubmed.ncbi.nlm.nih.gov/29163016/) · [Tabben et al. 2015](https://pubmed.ncbi.nlm.nih.gov/25908242/) · [Wallace et al. 2014](https://pubmed.ncbi.nlm.nih.gov/24662229/)
- [Williams et al. 2021, *J Med Internet Res* — compliance EMA, méta-analyse](https://pubmed.ncbi.nlm.nih.gov/33656451/)
- [Józefowicz et al. 2022, *Front Psychol* — validation DFS-2/FSS-2](https://pubmed.ncbi.nlm.nih.gov/35548501/) · [Lee-Shi & Ley 2022 — critique](https://pubmed.ncbi.nlm.nih.gov/36275287/)
- [Biwer et al. 2023, *Br J Educ Psychol* — Pomodoro vs pauses auto-régulées](https://pubmed.ncbi.nlm.nih.gov/36859717/) · [Smits et al. 2025, *Behav Sci*](https://pubmed.ncbi.nlm.nih.gov/40723645/) · [Ogut 2025, *BMC Med Educ*](https://pubmed.ncbi.nlm.nih.gov/41107936/)
- [Vohra et al. 2015, *BMJ* — CENT 2015](https://pubmed.ncbi.nlm.nih.gov/25976398/) · [J Clin Epidemiol](https://pubmed.ncbi.nlm.nih.gov/26272792/) · [Explanation & Elaboration](https://pubmed.ncbi.nlm.nih.gov/26272791/)
- [Linden 2026, *Eval Health Prof* — simulation taille d'effet × longueur × autocorrélation](https://pubmed.ncbi.nlm.nih.gov/40662481/) · [De Carvalho et al. 2026, *Br J Clin Pharmacol* — revue méthodo N-of-1](https://pubmed.ncbi.nlm.nih.gov/41355573/)
- [Schwarz et al. 2026, *Sleep* — sommeil intra-personne → cognition du lendemain, 21 j, N=326](https://pubmed.ncbi.nlm.nih.gov/41091823/)
- [Chang et al. 2025, *Psychol Bull* 151(2):240-259 — méta-revue exercice aigu × cognition](https://pubmed.ncbi.nlm.nih.gov/40509712/)
- [Kloppenborg, Ball, Jonas, Wolf & Greshake Tzovaras 2024, *R Soc Open Sci* — Personal Science Wiki](https://doi.org/10.1098/rsos.240275)

**Limites de cette revue à connaître :** Van Dongen 2003 et Basner 2011 ont été lus en texte intégral. Tout le reste repose sur des abstracts. Trois choses que je n'ai **pas** pu vérifier sur source primaire et que tu ne devrais pas prendre pour argent comptant : (1) le papier de développement du **MTDS** (Main & Grove 2009) — introuvable sur Europe PMC ; (2) le papier original de **Hooper & Mackinnon 1995** et l'absence formelle de validation de son index — mon constat repose sur l'absence de résultats dans mes recherches, ce qui est une preuve faible ; (3) les **valeurs d'ICC de Van Dongen 2004** sur la stabilité trait-like de la vulnérabilité PVT, non retrouvées. Les tailles d'effet agrégées de la méta-revue Chang 2025 n'ont pas non plus pu être extraites.