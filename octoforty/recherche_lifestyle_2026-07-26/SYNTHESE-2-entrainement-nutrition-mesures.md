# Synthèse 2 — Entraînement concurrent, charge, nutrition, tests

*Produite le 2026-07-26 à partir du corpus récupéré.*

# Rapport — Entraînement, charge, nutrition et mesures
### Profil : H ~65 kg, ovo-lacto-végétarien, natation 4×/sem (matin) + musculation 5×/sem (soir), prise de masse propre, sommeil biphasique ~6 h, travail intense
*Source : corpus `recherche_lifestyle_2026-07-26/` (11 fichiers lus). Tous les chiffres proviennent du corpus. Les points où le corpus est fragile ou se contredit sont signalés en ⚠️.*

---

## 0. Avertissement de fiabilité du corpus

Trois faiblesses structurelles pèsent sur tout ce qui suit :

1. **Tous les fichiers sont des rapports « récupérés d'un transcript perdu au crash »**, non re-vérifiés. Plusieurs signalent eux-mêmes que le budget de recherche web (200/200) a été épuisé en cours de mission — le fichier `quantified-self-biomarqueurs` liste explicitement ce qu'il n'a **pas** pu vérifier (PURE grip↔mortalité, erreurs-types DEXA/BIA/plis, seuil FFMI 25, vitesse de prise de masse 0,25–0,5 %/sem, besoins protéiques du végétarien).
2. **Le fichier `99-BRUT-grip` n'est pas un rapport** : c'est un dump de recherche non synthétisé, rempli de 403, de captchas, de « no items found », et d'au moins une donnée manifestement corrompue (« chaque variable de protocole contrôlée est associée à +20,59 kg de force de préhension »). Ses tables de normes (saut vertical Topend Sports, wall sit « based on my personal experiences », VO₂max « normes dérivées de sources désormais inconnues ») sont **des conventions commerciales, pas de la science**. Je ne les utilise que là où d'autres fichiers les corroborent.
3. **Ta taille n'apparaît nulle part.** Tous les calculs de FFMI et tout objectif de poids sont conditionnels.

---

# 1. ENTRAÎNEMENT CONCURRENT

## 1.1 L'interférence n'est pas ton problème — et le corpus est net là-dessus

**Schumann et al. 2022, *Sports Medicine*** — 43 études, 1 090 participants, protocoles ≥4 sem, volume de musculation apparié :

| Issue | SMD (IC 95 %) | p | I² |
|---|---|---|---|
| Force maximale | **−0,06** (−0,20 ; 0,09) | 0,446 | **0,00 %** |
| Hypertrophie | **−0,01** (−0,16 ; 0,18) | 0,919 | **0,00 %** |
| Force explosive | **−0,28** (−0,48 ; −0,08) | **0,007** | 35,8 % |

Hétérogénéité **nulle** sur force max et hypertrophie : le résultat est robuste, pas un artefact de dilution. Aucun modérateur significatif (modalité, ordre, fréquence, âge, statut). Confirmé par l'umbrella review **Held et al. 2026** (17 méta-analyses, 144 études, 1 492 participants) et par **Conceição et al. 2026** (*J Appl Physiol*, 16 semaines, biopsies + synthèse myofibrillaire au D₂O) : *« Sixteen weeks of concurrent training did not inhibit molecular mechanisms associated with muscle hypertrophy »* — mais **gains de force supérieurs en musculation seule (p=0,016)**.

**Où l'interférence existe réellement :**
- **Séance rapprochée uniquement** : SMD −0,31 (−0,62 ; −0,01), p=0,043 à ≤20 min d'écart. **Abolie à ≥3 h** (p>0,05).
- **Robineau et al. 2016** (58 rugbymen, 7 sem, randomisés 0 h / 6 h / 24 h) : gains inférieurs en développé couché et demi-squat **seulement dans le groupe 0 h**. 6 h ≈ 24 h ≈ muscu seule.
- **Arsoniadis et al. 2022** (spécifique natation) : **~7 h de récupération** suffisent, aucune interférence sur force max ni endurance musculaire.
- **Modalité** : la course est la seule modalité interférente documentée — Lundberg 2022, fibres de type I, **SMD −0,81 pour la course, aucun effet pour le vélo**. Natation et vélo = non portants, quasi aucune contrainte excentrique.

> **Verdict : natation 06:30 → muscu 18:00 = ~11 h d'écart. Tu es au-delà de tous les seuils testés (3 h, 6 h, 7 h). Cet aspect de ta programmation ne nécessite aucun changement.** Ton facteur limitant n'est pas l'interférence moléculaire.

⚠️ **Réserve majeure et explicite du corpus** : *« Aucune méta-analyse n'a testé la natation comme modalité aérobie dans un design concurrent centré hypertrophie. »* Tout ce qui concerne « la natation comme cardio du haut du corps » est une inférence mécaniste — **NIVEAU FAIBLE**. Par ailleurs, **Wilson 2012** (corrélations dose-réponse fréquence r=−0,26 à −0,35, durée r=−0,29 à −0,75) **n'est pas répliqué** par Schumann 2022 avec une méthodologie plus stricte : traiter la dose-réponse du cardio comme *plausible, non établie*.

## 1.2 Le vrai facteur limitant : récupération, disponibilité énergétique, épaule

**Ce que coûte 6 h de sommeil (chiffres du corpus, à lire avec leurs réserves) :**
- Privation **totale aiguë** (Lamon 2021) : MPS −18 %, cortisol +21 %, testostérone −24 %. ⚠️ Le corpus signale lui-même que **l'extrapolation à 6 h chroniques est abusive**.
- 8 nuits à 5 h (Leproult & Van Cauter 2011, JAMA) : testostérone **−10,3 % en diurne, −13,4 % l'après-midi**, vigueur POMS 28→19.
- **Saner et al. 2020** (biopsies) : synthèse myofibrillaire 1,53 %/j (8 h) → **1,24 (−19 %)** sous restriction 4 h → **1,61 avec HIIE (restauration complète)**. Tolérance au glucose et respiration mitochondriale abolies par la restriction, **entièrement préservées avec l'exercice**. → *L'entraînement est lui-même protecteur.* ⚠️ Mais aucune preuve qu'il protège testostérone, vigilance ou risque de blessure.
- **Craven 2022** (227 outcomes) : **−7,56 % de performance à ≤6 h/24 h**, ~0,4 % par heure d'éveil avant l'effort. Une séance à 18:00 après un lever à 05:45 (≈13 h d'éveil) ≈ **−5,2 %** vs la même à 10:00.
- **Knowles 2022** (9 nuits à 5 h, sujets entraînés) : le tonnage soulevé baisse de **<1 % (invisible)** mais **la vitesse de barre chute jusqu'à 15 %** et le cortisol monte de **42 %**. → *Si tu ne suis que les charges, tu ne vois rien venir.*
- **Lundstrom 2025** (n=26 nageurs élite) : la durée de sommeil prédit la performance **R²=0,881** ; le % de sommeil profond **R²=0,883**.
- **Covassin 2022** (JACC, protocole hospitalier) : en restriction de sommeil **et** surplus calorique, le gras se dépose préférentiellement en **abdominal et viscéral** — invisible sur la balance.
- ⚠️ **Contrepoint honnête que le corpus tient à souligner** : Borba 2024 (~6 h chroniques) et Dáttilo 2020 montrent que **l'hypertrophie et la récupération fonctionnelle sont plus robustes que ne le suggèrent les biomarqueurs hormonaux**. Il existe un écart systématique entre l'alarmisme des marqueurs et les résultats fonctionnels. Le risque réel est cumulatif et indirect (partition métabolique, disponibilité énergétique, qualité technique), pas une amputation directe de la MPS.

**Disponibilité énergétique — le risque n°1 selon le corpus.** Chez 26 nageurs élite, **69 % ont une disponibilité énergétique sous-optimale** ; l'EA prédit le sommeil profond (R²=0,448) et le REM (R²=0,425). Et **Kuikman 2022** (méta-analyse) est le résultat décisif : chez les athlètes sous-performants, ce qui bouge est **masse grasse (d=−0,29), métabolisme de repos (d=−0,63), leptine (d=−0,72)** ; **cortisol et testostérone sont INCHANGÉS**. → *Le détecteur n'est pas hormonal, c'est le poids hebdomadaire à jeun et l'appétit.*
⚠️ Le chaînon « végétarien → faible EA » est un **raisonnement mécaniste** : aucune des études citées ne porte sur des végétariens.

**Épaule — le point de rupture prévisible.** Crawl ≈ 2 000 rotations d'épaule/séance × 4/sem, cumulées aux poussées/tirages. Prévalence « swimmer's shoulder » 40–90 %.
- **Salamh 2025** (19 études, 7 802 athlètes) : facteurs de risque = **amplitude articulaire, force en rotation réduite, antécédent de douleur locale, blessure antérieure, charge d'entraînement**. « Trois des cinq sont identifiables par un pré-dépistage objectif. »
- **Barry 2021** (revue systématique, 15 études, natation) : *« There was no evidence of an association between training load and pain »*. → **Suivre ta charge ne protégera pas ton épaule.** Ce qui protège : la force de la coiffe et le contrôle scapulaire (**Quarmby 2023** : l'entraînement en force **prévient** les blessures d'épaule et de coude).

## 1.3 Ce qui devrait changer dans la programmation

| # | Changement | Chiffre / justification |
|---|---|---|
| 1 | **Ne rien changer à l'écart natation/muscu** | 11 h ≫ 3 h et 6 h. Le seul point du programme déjà optimal. |
| 2 | **Volume : palier « efficience intermédiaire » 11–18 séries fractionnaires/sem/muscle — pas 19–29** | Pelland 2026 (67 études, n=2 058, méta-régression bayésienne) : β=**0,24 % d'hypertrophie par série**. Passer de 20→15 séries coûte **~1,2 % d'hypertrophie théorique** sur un cycle. Ne jamais descendre sous 8–10. |
| 3 | **Plafond ≤10 séries fractionnaires/muscle/séance, séance ≤75 min** | Remmert 2025 : PUOS hypertrophie ~11 séries/séance, force ~2 séries directes. ⚠️ C'est un *point d'infériorité indétectable*, **pas** une démonstration de nocivité. |
| 4 | **Fréquence 2×/sem/muscle, pas plus** | Pelland : force 1→2 séances, ES 12,72 % → **17,32 %** (prob. postérieure 100 %). Hypertrophie : β=0,32 %/séance, **91,3 % de proba >0 → effet négligeable**. |
| 5 | **Compter en séries *fractionnaires*** | Une série indirecte (dips→triceps) = **0,5**, directe = 1. Ce modèle bat nettement « total » et « direct » (2×log BF = 9,48 / 10,29 en hypertrophie ; 18,21 / 45,96 en force). |
| 6 | **Placer la séance de tirage lourd le seul jour sans natation (samedi)** | Inférence mécaniste, NIVEAU FAIBLE — mais coût nul. C'est le seul jour où dorsaux/deltoïdes/triceps ne sortent pas de 55 min de crawl. |
| 7 | **RIR 2–3 sur les polyarticulaires bas du corps, 1–2 haut du corps, 0–1 sur l'isolation uniquement** | Refalo 2023 : perte de vitesse à 4 min post-effort — **échec −25 %, 1-RIR −13 %, 3-RIR −8 %**. Refalo 2024 : échec vs 2-RIR/1-RIR = **hypertrophie du quadriceps identique** sur 8 semaines. Avec 6 h de sommeil, c'est l'arbitrage le plus rentable du programme. |
| 8 | **Terminer toute muscu avant 19:00** | Protège le bloc 21:00–01:00, celui qui capte l'essentiel du sommeil lent profond et le pic de GH. ⚠️ Méta-analyse Stutz 2019 citée mais **non vérifiée directement** dans le corpus. |
| 9 | **Abandonner le deload systématique → checkpoint toutes les 6–8 sem** | Coleman 2024 (*PeerJ*) : un deload imposé d'une semaine a eu un **effet négatif sur la force du bas du corps**, aucun effet sur l'hypertrophie. Bell 2025 : le risque de NFOR sans deload est faible. Forme du deload si déclenché : **volume −40 à −50 %, charge et fréquence maintenues**. |
| 10 | **Jogging ≤1×/sem, ≤30 min, le mercredi ; vélotaf strictement Z1–Z2** | La course est la seule modalité interférente. Le vélotaf pèse **300–500 kcal/jour** : c'est le facteur qui transforme silencieusement un lean bulk en maintenance. |
| 11 | **Protéine nocturne 30–40 g pendant la fenêtre 01:00–04:00** | Le **seul avantage anabolique unique** de ton rythme : tu peux faire ce que la littérature « pre-sleep protein » cherche à faire, en plein milieu de la nuit. Coût nul, NIVEAU FAIBLE. |
| 12 | **Sieste 90–120 min vers 13:00** | Le corpus la désigne comme **le levier unique le plus rentable** : PSG 2026 — le sommeil profond sature dès la 1ʳᵉ heure, mais **le REM ne s'ajoute qu'en 2ᵉ heure**, et le REM est ton déficit probable (40–70 min vs 90–120 pour une nuit pleine). C'est la seule intervention qui te fait franchir 7 h/24 h. ⚠️ Contrepoint dans le même corpus : méta-analyse GRADE (35 études, n=489) — après privation, la sieste n'a *« NO significant effects on sleepiness and fatigue »*. Ni 25 ni 90 min ne dégradent la nuit suivante si terminée avant 15:00. |
| 13 | **Coiffe des rotateurs 2×/sem, contrôle scapulaire, pas de développé militaire lourd un jour de natation intense** | Salamh 2025. La musculation n'est pas ici un facteur de risque à compenser : c'est **le facteur protecteur**, à condition d'équilibrer tirages et poussées. |
| 14 | **Ajustement en cas de sommeil dégradé : couper 20–25 % du volume, jamais l'intensité** | L'intensité relative est ce qui préserve la force et le signal hypertrophique par série. |
| 15 | **Ne pas chercher le « bon » modèle de périodisation** | Zhang 2026 (29 études, 704 participants) : linéaire vs ondulatoire — force haut du corps SMD **0,08**, squat **0,08**, composition corporelle équivalente. Le choix doit être dicté par la logistique, pas la physiologie. |

⚠️ **Réserves à garder** : Pelland 2026 porte sur des interventions courtes (10,4 ± 4,5 sem) et des sujets jeunes (25,2 ans) majoritairement peu avancés — les auteurs le soulignent. Aucune donnée n'existe sur le sommeil biphasique chez l'athlète de force ; **Moen et al. 2026** (*BMJ Open*) constate qu'il n'existe toujours aucune synthèse du biphasique chez l'adulte actif. Tout le §1.2 est une interpolation entre des points de données non contigus.

---

# 2. CHARGE D'ENTRAÎNEMENT

## 2.1 Verdict par métrique

| Métrique | Verdict | Niveau de preuve |
|---|---|---|
| **sRPE** | ✅ **La seule à garder.** Métrique la plus valide et la plus rentable pour ce profil | Méta-analyse r=0,74 + >36 études de validation |
| **Séries dures/muscle/sem** | ✅ **Meilleure métrique dose-réponse en musculation** | Méta-régression bayésienne, prob. postérieure **100 %** |
| **CSS (natation)** | ✅ Fiable et valide, CV<4 % | Étude de fiabilité (fort) |
| **ACWR** | ❌ **Mort.** Artefact statistique | Critique convergente + inférence causale (fort **contre**) |
| **TSS / CTL / ATL / TSB / « Form »** | ❌ **Statistiquement non identifiable** | Analyse bayésienne 2025 (fort contre) |
| **TRIMP** (toutes variantes) | ❌ Invalide en musculation, dégradé en natation | Validation convergente (modéré) |
| **Whoop Strain / Garmin Load / Polar Cardio Load** | ❌ Aucune validation de construit par les pairs | Absence de preuve |
| **VFC quotidienne** | ❌ Classée **non fiable** pour le surmenage | Revue systématique |
| **VBT / seuils de perte de vitesse** | ❌ Accord inter-séances inacceptable | Méta-analyse + fiabilité (mitigé) |
| **Monotonie / Strain (Foster)** | ⚠️ Heuristique gratuite, jamais répliquée | Cohorte unique n=25, 1998 |

## 2.2 L'ACWR : ce que dit exactement le corpus (et il est brutal)

- **Origine** : Gabbett 2016 (BJSM) est une **revue narrative** — le plus bas niveau de preuve pour une recommandation. La « courbe en U » qui a fait le tour du monde est une **illustration conceptuelle**, pas un résultat empirique agrégé, republiée ≥7 fois comme si elle était validée. Le rapport de vraisemblance positif rapporté (**70,0**, IC 45,1–108,8) est mathématiquement invraisemblable pour une prédiction de blessure.
- **Couplage mathématique** : la charge aiguë (7 j) est incluse dans le dénominateur chronique (28 j) → corrélation spurieuse structurelle. Andrade 2020 recense **14 méthodes de découpage différentes dans 20 études** ; 95 % utilisent la version couplée.
- **Le coup fatal — Impellizzeri 2021** (*Sports Med*) : remplacer le dénominateur chronique par un **dénominateur aléatoire** produit des associations avec la blessure **similaires**. Réplication bayésienne indépendante (Carbone 2022) : *« no better than a synthetic ACWR created from a random denominator »*.
- **Inférence causale (groupe Shrier/Wang, McGill)** :
  - Wang 2022, n=1 660 enfants, GAMM : risque **plat à ~3 % entre −60 % et +30 %** de variation d'activité ; 4,5 % pour un triplement. **Aucune courbe en U, aucun sweet spot.**
  - Wang 2025, **émulation d'essai cible, n=2 633, 115 821 player-trials** : RR **1,62 (×2), 1,91 (×3), 2,35 (×5)**. *« Injury risk increases consistently (no sweet spots) »* → relation **monotone croissante**.
  - Wang 2026, weighted cumulative exposure, fenêtre 20 sem : l'activité **d'il y a 10–20 semaines est protectrice**, celle des **2–9 dernières semaines augmente le risque** (HR 1,63 pour « très actif récemment après inactivité »). → **La bonne fenêtre chronique est ~5 mois, pas 28 jours. Le paramétrage 7:28 est détruit.**
  - Wang 2024 : biais de **temps immortel** — la charge est souvent mesurée à la fin de la période de suivi, donc les blessés précoces ont mécaniquement une charge plus basse. Cela explique artificiellement le « paradoxe » de Gabbett.
  - ⚠️ Yu & Hu 2026 (arXiv, **preprint non revu par les pairs, à pondérer**) : biais de collider sévère ; l'association « charge élevée = moins de blessures » s'inverse après correction.
- **La méta-analyse « favorable » ne l'est pas** : Qin 2025 (22 cohortes) rapporte la fenêtre 0,8–1,3 avec une incidence de **56 % (IC 95 % 0,14–0,94)** — *un intervalle de confiance de cette largeur est une non-information*.
- ⚠️ Point factuel important relevé par le corpus : **aucune rétractation, correction ou expression of concern n'est indexée sur Gabbett 2016.** L'article le plus critiqué de la médecine du sport des 10 dernières années reste dans la littérature sans annotation — et la publication ACWR continue massivement en 2025-2026 (IA, clustering). **Ce n'est pas un signal de validité : c'est de la production académique sur un construit mort.**

## 2.3 TSS / CTL / ATL / TSB — cassé à la racine

TSS, CTL/ATL/TSB (TrainingPeaks), Fitness/Fatigue (Intervals.icu), Training Load Focus (Garmin), Cardio Load (Polar) sont tous dérivés du **modèle impulsion-réponse de Banister (1975)**.

**Marchal et al. 2025** (*Sci Rep*), analyse bayésienne : le modèle est **mal conditionné**, les paramètres de fitness et de fatigue sont **non identifiables**, et **l'ajout des paramètres de fatigue n'améliore pas la prédiction (p > 0,40)**.

> Le CTL, l'ATL et le TSB n'ont pas de fondement statistique. La « forme » est un nombre calculé à partir d'un modèle dont on a démontré qu'il ne peut pas être identifié à partir des données. Les constantes de temps 7 et 42 jours sont des valeurs d'usine, et le modèle mal conditionné signifie qu'on ne peut de toute façon pas les récupérer à partir de tes données.

En plus : le TSS exige une mesure de **puissance externe** — inexistante en natation, et **aucune définition valide en musculation**. **Kontro 2026** invalide l'idée même d'un score unique agrégeant natation et musculation. Et le corpus note le résultat le plus parlant : *« Je n'ai identifié aucune étude évaluée par les pairs validant le TSS comme mesure de dose, ni le TSB comme prédicteur de performance. »*

## 2.4 TRIMP — inadapté aux deux modalités que tu pratiques

- **En musculation** : la FC est déterminée par la pression intra-thoracique, le Valsalva et la densité des séries — **pas** par la contrainte mécanique ni la proximité de l'échec. Un 3×3 à 90 % 1RM génère une FC moyenne **inférieure** à un circuit léger. Falk Neto 2020 : en modalité mixte, le sRPE bat le TRIMP d'Edwards et de Banister ; seul le sRPE corrélait au lactate à 30 min (**r=0,596, p=0,015**).
- **En natation** : bradycardie d'immersion + nature intervallée → **sous-estimation de ~9 %** (García-Ramos 2015, TRIMPc). Et la FC optique au poignet en natation est **inexploitable** : Cosoli 2022 — l'écart moyen passe de **13 à 56 bpm** et se dégrade avec l'intensité. Il faut une ceinture (Polar H10 : concordance ≥0,99 vs ECG, MAPE <1 %, ~90 €).
- L'**iTRIMP**, la seule variante vraiment valide (r²=0,90–0,99 avec les paramètres du SNA), **exige un test lactate individuel** → non praticable.

## 2.5 sRPE — la métrique à garder, et comment

**Validité** : méta-analyse Liu 2023 (16 études incluses) — corrélation sRPE ↔ charge FC **globale r=0,74** ; **CR-10 r=0,69 vs CR-100 r=0,80 → la CR-100 est supérieure**. Musculation : ICC de fiabilité **0,88** (Day 2004, discrimine 50/70/90 % du 10RM). Natation : r=0,55–0,94 en corrélations **individuelles** (Wallace 2009, n=12, 20 séances) — l'amplitude montre une forte variabilité inter-individuelle, **l'étalonnage doit être personnel**.

**Protocole de collecte (chaque détail est sourcé) :**
- `Charge = RPE (CR-100) × durée CHRONOMÉTRÉE en minutes`
- **10–30 min après la fin** de la séance (Uchida 2014 : pas de différence 10 vs 30 min). ⚠️ Le fichier biomarqueurs dit « ≥30 min » ailleurs — contradiction mineure, sans conséquence.
- **Seul, sur téléphone, sans partenaire à côté** : Minett 2022 — la présence de pairs **augmente** le sRPE.
- **Durée chronométrée réelle, jamais estimée** : Edwards 2024 — les séances agréables sont perçues plus courtes, les désagréables plus longues (P<0,01).
- Question exacte : « à quel point cette séance était-elle difficile/intense ? »
- **Deux compteurs strictement séparés : UA-natation et UA-musculation. Ne jamais les additionner.** Justification chiffrée : les métriques de charge ne mesurent pas la même chose — sRPE↔TRIMP r=0,49, sRPE↔charge biomécanique r=0,25 (Scheltinga 2026) ; Dai 2025 : r=0,811 sur ergomètre vs **r=0,258 en entraînement fonctionnel**.

## 2.6 Protocole minimal viable — le tableau de bord

**Une ligne par jour, dans un tableur ou dans OctoForty. Aucun abonnement, aucun capteur propriétaire, aucun algorithme fermé — et c'est précisément l'ensemble qui a le meilleur support probant du dossier.**

```
QUOTIDIEN   Date | Modalité | Durée chronométrée (min) | RPE CR-100 | UA
            Séries dures par groupe (musculation) | RIR moyen
            Sommeil (h, total 24 h sieste incluse) | Fatigue/7 | Courbatures/7 | Stress/7 | Qualité sommeil/7
            Poids à jeun (au réveil, après miction)

HEBDO       UA-natation | UA-musculation (jamais sommés) | mètres nagés
            Séries fractionnaires par groupe
            Δ% de charge vs moyenne des 4 dernières semaines  ← PAS d'ACWR, PAS de seuil
            Poids : moyenne lissée + pente sur 14–21 j | Tour de taille
            Test de performance à charge fixe (ex. 5 reps @ charge fixe en développé couché)

6–8 SEM     Test CSS : 200 m + 400 m maximaux
```

**Les 6 items de niveau A (preuve forte, coût nul), classés :**

1. **sRPE par séance** — méta-analyse r=0,74, ICC 0,88.
2. **Séries dures (≤3–4 RIR) par groupe musculaire par semaine** — la seule métrique de dose avec une probabilité postérieure de 100 %.
3. **RIR sur les séries clés** — précision **−0,17 ± 1,00 rép** (prédiction 1-RIR), **0,65 ± 0,78 rép** (3-RIR), n=24. ⚠️ Biais connu de **sous-estimation** qui ne s'améliore pas avec le temps (Remmert 2023, pente −0,077 rép) : *si tu notes 2 RIR, tu es probablement à 1.*
4. **Bien-être quotidien, 4–5 items, 20 secondes** (indice de Hooper : sommeil / fatigue / courbatures / stress, 1–7). **Saw 2016** (revue systématique BJSM, 56 études) : *« Subjective measures reflected acute and chronic training loads with superior sensitivity and consistency than objective measures. »* R² jusqu'à 0,45 avec la charge aiguë (Nobari 2020). ⚠️ Nuance essentielle : **Campbell 2021** (14 109 points de données) trouve <5 % de variance expliquée — mais ce n'est pas contradictoire : *le bien-être ne PRÉDIT pas la charge, il RÉPOND à la charge. C'est un indicateur d'état, pas un prédicteur.* ⚠️ Le corpus signale aussi que la **validation psychométrique de l'indice de Hooper n'a pas pu être vérifiée** (« preuve faible, repose sur une absence de résultats »).
5. **Durée de sommeil sur 24 h, blocs + sieste explicitement agrégés** — sinon tes dashboards afficheront « 4 h ». R²=0,881 pour prédire la performance chez 26 nageurs élite.
6. **Poids corporel hebdomadaire à jeun** — à 65 kg pour 9 séances/semaine, c'est le garde-fou le plus important, et **le seul qui détecte un problème que ni le cortisol ni la testostérone ne révéleront** (Kuikman 2022).

**Le remplaçant de l'ACWR :** comparer la charge de la semaine à la **moyenne des 4 dernières**, exprimée en pourcentage. Même information, sans couplage mathématique, sans seuil arbitraire, interprétable. **Et surtout : ne pas s'imposer de seuil.** Les données causales les plus solides montrent que **les variations de ±30 % sont sans conséquence documentée** ; ce sont les multiplications (×2, ×3) qui comptent, et surtout après une période creuse. En musculation, **Camargo 2026** montre qu'une progression de **+120 %/semaine n'a pas atténué l'hypertrophie** vs +20 % chez des sujets entraînés.

**Règle de décision (sans elle, ne track pas) :**
> ≥2 marqueurs déclenchés → semaine à **volume −40 à −50 %**, charges et fréquence maintenues.
> 1 seul marqueur → couper la dernière série de chaque exercice pendant 3–4 jours.

Seuils de déclenchement : performance à charge fixe **−2 reps ou −10 % de vitesse sur 2 semaines** · sRPE hebdo **+>30 % en 1 semaine** · bien-être **<70 % de ta moyenne perso pendant 3 jours** · FC de repos **+5–7 bpm sur 3 jours** · poids **−0,5 % en lean bulk** = déficit énergétique · grip **−10 % vs référence**.

**Sur la VFC** : **Roete 2021** (revue systématique sur les marqueurs de surmenage fonctionnel) classe explicitement **VO₂max et VFC comme NON fiables** ; fiables = **puissance maximale, FC, RPE, scores DALDA**. Lipka 2025 : 13/19 études montrent une corrélation, donc 6/19 non. **Plews 2014** : corrélation VFC↔performance **−0,02 sur 1 jour** (c'est zéro), **−0,28 sur 7 jours**, plateau dès 3–4 jours → *si tu la gardes, 3 mesures/semaine suffisent, en moyenne mobile 7 j, jamais en valeur isolée, toujours croisée avec la FC de repos.* ⚠️ Attention à la **saturation parasympathique** : chez un pratiquant de haut volume d'endurance, hausses **et** baisses signalent une adaptation négative.

**Monotonie de Foster** : preuve originale n=25, 1998, seuils identifiés post-hoc, jamais répliquée. À traiter comme heuristique. Mais l'observation est pertinente : **9 séances/semaine sur un rythme fixe produit une monotonie structurellement élevée** — c'est exactement le scénario que Foster identifiait comme problématique. Coût nul de faire varier délibérément la charge quotidienne (vraies séances faciles alternant avec des séances dures) plutôt que d'homogénéiser.

**Ce qu'il ne faut PAS suivre :** ACWR (toutes versions) · TSS/CTL/ATL/TSB · Whoop Strain / Garmin Training Status / Polar Cardio Load · TRIMP · VFC quotidienne isolée · VBT (Liao 2021 : **aucune différence significative vs %1RM** sur 6 études ; Jukic 2023 : *« One Velocity Loss Threshold Does Not Fit All »*, l'accord inter-séances sur le volume produit est **inacceptable**) · lactate (sensibilité inférieure au sRPE) · tonnage comme métrique principale (n'intègre ni le ROM ni la proximité de l'échec).

**Ce que ça implique pour OctoForty** : le coût total d'implémentation est **trois champs par séance** (modalité, durée chronométrée, RPE) plus **cinq curseurs 1–7 le matin**. Tout le reste est du calcul.

---

# 3. NUTRITION & SUPPLÉMENTATION

## 3.1 D'abord : confronter les cibles actuelles de l'app au corpus

| Paramètre | Cible OctoForty | Ce que dit le corpus | Verdict |
|---|---|---|---|
| **Calories** | **3 400 kcal** | Maintenance estimée **2 900–3 300** (concurrent) ou **~2 700–3 000** (body-comp, Mifflin × 1,7–1,9) ; surplus recommandé **+200 à +350 kcal** → **3 100–3 600** | ⚠️ **Plausible mais dans le haut.** Deux fichiers du corpus donnent des maintenances différentes. **Slater 2019** est explicite : *« the specific energy surplus required to facilitate muscle hypertrophy is unknown »* et les recommandations classiques *« have never been validated in a resistance training population »*. → **Ne pilote pas par ce chiffre, pilote par le taux de gain observé.** |
| **Protéines** | **145 g** (2,23 g/kg) | 117–143 g (supplémentation, body-comp) · 130–145 g (concurrent) · 104–143 g (Iraki) · 104 g (référence Galpin 1,6 g/kg) | ⚠️ **Au sommet ou juste au-dessus de toutes les fourchettes du corpus.** Sans risque, mais sans bénéfice documenté au-delà de ~143 g. **Hevia-Larraín 2021** (19 végans vs 19 omnivores, 12 sem) : à **1,6 g/kg apparié**, masse maigre des jambes **+1,2 ± 1,0 kg (VEG) vs +1,2 ± 0,8 kg (OMN)** — *aucune différence*. |
| **Glucides** | **480 g** (7,4 g/kg) | ≥5–6 g/kg = **325–390 g** (concurrent, « le levier le plus directement anti-interférence ») · ≥3–5 g/kg = **195–325 g** (Iraki) | ⚠️ **Nettement au-dessus de toute recommandation du corpus.** Ce n'est pas nocif — c'est le remplissage calorique — mais le chiffre n'est adossé à rien dans le dossier. |
| **Lipides** | **95 g** (1,46 g/kg) | 0,5–1,5 g/kg = **33–98 g** | ✅ Haut de fourchette, cohérent. |

**La cible qui manque et qui compte davantage : le taux de gain.** 0,25–0,5 %/semaine à 65 kg = **+163 à +325 g/semaine (0,7–1,4 kg/mois)**.

**L'argument empirique décisif — Garthe 2013** (39 athlètes élite, RCT, 8–12 sem) : groupe encadré 3 585 kcal/j vs ad libitum 2 964 kcal/j.
- Masse grasse : **+15 ± 4 % vs +3 ± 3 %**
- Gain de masse maigre : **AUCUNE différence**
- Gains de force similaires, **performance en sprint dégradée** dans le groupe suralimenté.
> **+620 kcal/j ont produit 5× plus de gras et zéro muscle supplémentaire.** Et la dégradation du sprint est un signal direct pour un nageur.

Symétrique (Garthe 2011) : perte lente 0,7 %/sem → masse maigre **+2,1 %** ; perte rapide 1,4 %/sem → **−0,2 %**, pour une perte de poids totale identique. **La vitesse détermine la composition du changement, pas son ampleur.**

⚠️ **Aucun ratio muscle:gras validé n'existe** (lacune explicitement reconnue par Slater 2019). Ordre de grandeur praticien non validé : débutant 70:30 → intermédiaire 50:50 → avancé 30:70.

## 3.2 Les 4 interventions qui comptent vraiment

### ① Piloter l'énergie par le poids, pas par le compteur de calories — **impact le plus élevé**

C'est la conclusion convergente de trois fichiers, et c'est aussi le plus contre-intuitif quand on a déjà une app qui compte les macros.

**Pourquoi le compteur ne peut pas être l'instrument de pilotage** (fichier `outils-tracking-nutrition`, référence = eau doublement marquée) :

| Méthode | Sous-déclaration vs DLW |
|---|---|
| Relevés + rappels 24 h | **10–20 %** |
| Questionnaires de fréquence | 20–30 % |
| Adultes classés sous-déclarants (Goldberg vs DLW) | **58–60 %** |

> *« Votre apport calorique absolu n'est pas identifiable. »* Seul le **bilan énergétique**, via le poids débruité, est observable.

Et l'estimation par photo/LLM ne sauve pas : MAPE poids **36,3 % (GPT-4o) / 37,3 % (Claude 3.5 Sonnet)**, MAPE énergie **35,8 %**, avec **sous-estimation systématique s'aggravant avec la portion** (pentes de biais −0,23 à −0,50). Les postes qui font exploser l'erreur — **huile, sauces, fromages, oléagineux** — sont justement des piliers caloriques d'un régime végétarien.
⚠️ Le fichier annonce « ±25–40 % par repas » alors que **toutes ses propres données donnent 31,9–37,3 %** : la borne basse de 25 % n'est soutenue par rien. Et le « 10–15 % après pesée des postes denses » est **une extrapolation non chiffrée** — c'est le passage le plus spéculatif du fichier, et c'est celui qui fonde sa recommandation pratique.

**Ce qui marche, chiffré** : ancrer un LLM sur une base faisant autorité au lieu de sa connaissance interne fait **chuter la MAE de 63 %** (DietAI24, *Commun Med* 2025). → Le LLM doit produire `[{aliment, quantité_g, confiance}]`, **jamais des kcal**, résolu contre **Ciqual 2025** (3 484 aliments × 74 constituants, gratuit, licence Etalab 2.0, DOI 10.57745/RDMHWY) — la seule base couvrant correctement fer, B12, zinc, iode, calcium, vit. D, EPA/DHA sur des aliments **français** cuisinés. Open Food Facts : *« aucun micronutriment fiable »*. MyFitnessPal : validité **médiocre** sur l'énergie, les glucides ET les protéines (43 athlètes, référence ESHA). Cronometer est meilleur — ⚠️ mais **la même étude montre qu'il échoue précisément sur le fer** (fiabilité inter-évaluateur) **et sur les vitamines A et D** (validité), soit trois des nutriments critiques d'un régime végétarien ; le fichier ne relève pas cette contradiction.

**Le protocole de pilotage :**
- **Pesée quotidienne**, un seul point, **au réveil après miction**. Bruit journalier **±1 à 1,5 kg** ⚠️ (chiffre donné **sans source**, et probablement conservateur pour un sujet lean de 65 kg).
- **Moyenne mobile exponentielle**, α=0,1 → demi-vie ~6–7 jours. **Interpoler les jours manqués avant de lisser.**
- **Pente estimée par régression linéaire sur la tendance lissée, fenêtre glissante 14–21 jours** — jamais par différence entre deux points. **Jamais d'ajustement calorique sur moins de 14 jours.**
- **Afficher la tendance, jamais le poids brut** (la fréquence de pesée est associée à la restriction cognitive chez les sujets à faible auto-compassion).
- **Tour de taille hebdomadaire** — métrique n°2 après le poids, à cause de Covassin 2022 (dépôt viscéral sous restriction de sommeil + surplus). Heuristique du corpus : **au-delà de +1 cm par +2 kg pris, couper 150 kcal**.
- Un TDEE adaptatif fait mieux qu'une formule : erreur médiane **135 kcal/j vs 335**, r=0,869 vs 0,595, sur 748 utilisateurs / 100 jours. Stabilisation en 14–30 j. ⚠️ Le paramètre clé pour un lean bulk, **ρ ≈ 5 000–6 000 kcal/kg** (et non 7 700, valeur pour de la graisse pure), **n'a aucune citation** — c'est une heuristique d'ingénieur, et c'est pourtant elle qui pilote toute la boucle de correction.
- **Le biais du log n'est un problème que s'il est variable.** Un biais constant est absorbé par un TDEE adaptatif. → **Ne change jamais de méthode d'estimation sans 2–3 semaines de recalibration**, et tague chaque jour d'un `flag_confiance` (pesé / photo / de tête) en surveillant la dérive de sa distribution.

**Marqueur de vérification** : la pente de poids lissée sur 14–21 j, cible **+163 à +325 g/sem** ; poids **stable ou en baisse** = ton vélotaf (300–500 kcal/j) a mangé ton surplus.

### ② Protéines : 117–143 g/j, en 4–5 prises calibrées sur la leucine — **et tu es lacto-ovo, sers-t'en**

Le déclencheur de la MPS est le **seuil de leucine ~2,5–3 g par prise**. C'est de là que découlent les doses, pas du gramme de protéine :

| Source | DIAAS | Leucine (% du poids protéique) | Dose pour ~2,7 g de leucine |
|---|---|---|---|
| **Whey isolate** | **1,09–1,25** | **10–12 %** | **25 g** |
| Lait / caséine | 1,18 / 1,23 | 9,5 % | ~27 g |
| Œuf entier | 1,13 (œufs cuits >75) | 8,5 % | ~30 g |
| **Soja (isolat, tofu)** | **0,84–0,91** | 7,5–8 % | **32–35 g** |
| Pois (isolat) | 0,62–0,82 | 8,0 % | 33–35 g |
| Mélange pois+riz 70/30 | ~0,80–0,90 | ~8 % | 35–40 g |
| **Riz seul** | **0,37–0,47** | 8,0 % | ❌ à ne jamais utiliser seul |

**Prescription** : **1,8–2,2 g/kg = 117–143 g/j**, en **4–5 prises de 25–35 g** espacées de 3–4 h, dont **une prise de 30–40 g pendant la fenêtre nocturne 01:00–04:00**.

⚠️ **Contradiction interne du corpus, à trancher explicitement** :
- Le fichier `supplémentation-végétarien` conclut : *« Tu n'es pas vegan : utilise la whey. »* Argument : DIAAS 1,09–1,25 vs 0,62–0,90 ; 10–12 % de leucine vs 8 % ; et surtout **contamination aux métaux lourds** — Clean Label Project 2025 (160+ produits, 35 862 points de données) : **77 % des poudres végétales dépassent le seuil Prop 65 plomb vs 28 % pour la whey**, cadmium **×5** en végétal, **×110** entre chocolat et vanille, et le **bio est ×3 pire** (la contamination vient du sol, pas des pesticides).
- Le fichier `entraînement-concurrent` recommande à l'inverse « soja/tofu/tempeh en priorité, isolat de pois ou mélange soja-pois-riz ».
- ⚠️ Et le rapport Clean Label Project est lui-même **contesté** : les seuils Prop 65 (0,5 µg/j de plomb) sont franchis par une portion de légumes-feuilles bio ou une barre de chocolat noir, ce ne sont **pas** des seuils toxicologiques, et l'organisme vend de la certification.
- **Arbitrage raisonnable** : à apport total suffisant, **Hevia-Larraín 2021 montre qu'il n'y a aucune différence de résultat**. Le choix whey vs soja est donc une question de commodité (25 g vs 33 g par prise) et de préférence éthique, pas d'efficacité. Le seul point non contesté : **ne jamais prendre de protéine de riz seule**, et préférer nature/vanille au chocolat.

**Marqueur de vérification** : aucun marqueur sanguin ne vérifie l'apport protéique. Le vérificateur est le **taux de gain de masse maigre au DXA à 4–6 mois** (§4).

### ③ Créatine monohydrate 5 g/j — le seul supplément qui adresse tes deux particularités

**Pourquoi le ROI est plus élevé chez toi que chez un omnivore :**
- Apport alimentaire : ~1–2 g/j chez un omnivore, **~0,1–0,3 g/j chez un ovo-lacto-végétarien**.
- **Burke et al. 2003** (MSSE, 18 végétariens + 24 non-végétariens, 8 sem, double aveugle) : créatine musculaire totale de base **117 mmol/kg (végétariens) vs 130 (non-végétariens), soit −10 %**. Et : *« subjects with initially low levels of intramuscular Cr (vegetarians) are more responsive to supplementation »* — les végétariens supplémentés ont eu une augmentation **supérieure** de TCr, PCr, tissu maigre et travail total (p<0,05).
- ⚠️ Le corpus donne aussi **−20 à −30 %** (position stand ISSN, 90–110 vs 120–130 mmol/kg) — **incohérence numérique** avec les −10 % de Burke. Le plafond de saturation est identique (~150–160 mmol/kg), donc la fenêtre de gain absolu est plus grande dans les deux cas.
- Kaviani 2020 (revue systématique, 9 études) : gains *« often to levels greater than omnivores »*. ⚠️ Risque de biais modéré-élevé des études incluses.

**Dose** : **5 g/j en continu, sans charge**, tous les jours y compris off (le mécanisme est la saturation, pas un effet aigu). Saturation en ~28 jours. La charge (0,3 g/kg = ~19,5 g/j × 5–7 j) n'apporte rien à long terme et cause l'essentiel des troubles digestifs. Timing indifférent. **Forme : monohydrate, point final** — HCl et Kre-Alkalyn ont **0 RCT de supériorité** et le claim de la Kre-Alkalyn est *« explicitement qualifié d'infondé »* par l'ISSN. Coût : ~25–35 €/kg → **0,13–0,18 €/jour**.

**L'usage le plus spécifique à ton cas — la dose cognitive ponctuelle :**
- **Gordji-Nejad 2024** (*Sci Rep*) : dose unique de **0,35 g/kg** pendant une nuit de privation de sommeil → prévention de la chute du pH cérébral, amélioration de la performance cognitive et de la vitesse de traitement. Effet à ~3 h, pic vers 4 h.
- Suivi 2026 (*Nutrients* 18(8):1192) : **0,2 g/kg** suffit, effet sur les tâches logiques, la vitesse de traitement langagier et le **PVT**.
- Mécanisme : le stress cellulaire de la privation lève partiellement la restriction de la barrière hémato-encéphalique.
- **Application** : **13 g (0,2 g/kg) fractionnés en 2 prises vers 00:00–00:30**, avant la session 01:00–04:00, **1–2×/semaine maximum**, sur les nuits à forte charge cognitive. C'est **le remplaçant de la caféine sur le seul créneau où elle est absolument interdite** (§3.3).
- ⚠️ **Le fichier biomarqueurs contredit partiellement** : sur la cognition, *« la promesse "les végétariens en bénéficient plus" ne tient pas »* — le RCT le plus large (n=123, moitié végétariens) ne trouve pas de bénéfice supérieur, et une méta-analyse 2024 (16 RCT, 492 participants) trouve un effet sur mémoire et vitesse de traitement mais **aucun sur la cognition globale ni l'exécutif**. → *Supplémenter pour le muscle est solide ; pour le cerveau, c'est la dose aiguë sous privation qui est étayée, pas la dose chronique.*

**Deux pièges de mesure à connaître :**
1. **Bonne 2025** : 0,3 g/kg × 7 j chez des végans → **masse maigre DXA +1,15 ± 0,94 kg**, très majoritairement de l'**eau intramusculaire**, phosphocréatine inchangée, aucun gain de puissance. → **Commence la créatine ≥4 semaines avant ton DXA de référence**, sous peine de fausse joie.
2. La créatine **élève artificiellement la créatininémie** et fait chuter le DFG *estimé*. Ce n'est pas une atteinte rénale. → **Signale-la à ton médecin, ou demande la cystatine C.** Aucun signal de toxicité rénale (jusqu'à 30 g/j pendant 5 ans, ISSN).

### ④ Corriger les carences réelles — sur bilan sanguin, pas à l'aveugle

**Priorité 1 (à faire sans discussion) :**

| Supplément | Dose 65 kg | Marqueur de vérification | Cible |
|---|---|---|---|
| **B12** cyanocobalamine | **250 µg/j** (ou 2 000 µg/sem) | **holoTC** en 1ʳᵉ intention, + **MMA** si limite | holoTC **>50 pmol/L** (ou >35) · MMA **<270 nmol/L** · homocystéine **<10 µmol/L** (idéal <9) · B12 sérique **>400 pg/mL / >360 pmol/L** |
| **Vitamine D3** (lanoline ou lichen) | **2 000 UI/j** au repas le plus gras, toute l'année | **25(OH)D**, dosée **en février-mars** (nadir) | **30–50 ng/mL** (Attia : 40–60) |
| **Fer** ⚠️ **DOSER AVANT, JAMAIS SUPPLÉMENTER À L'AVEUGLE** | Si ferritine <35–40 : **65–100 mg élémentaire, 1 jour sur 2** + 200 mg vit. C | **Ferritine + CRP obligatoirement** | **>35 µg/L** (concurrent) ou **40–90 µg/L** (biomarqueurs) — repère : homme végétarien ≈64 vs omnivore 115 |
| **Bilan sanguin** | — | 1×/an, fév.-mars, à jeun 12 h, **≥24–48 h sans séance intense** | 40–80 € labo privé |

*Pourquoi le lacto-ovo n'est pas protégé sur la B12* : consommation moyenne d'un lacto-ovo non supplémenté **<1 µg/j, soit moins de la moitié de l'ANC de 2,4 µg/j**. Et les chiffres les plus parlants du corpus : **77 % des lacto-ovo-végétariens sont sous le seuil d'holoTC** (92 % des végans), **68 % au-dessus du seuil de MMA**, **38 % avec homocystéine >12**. La B12 sérique seule est un mauvais marqueur (elle dose aussi l'haptocorrine, biologiquement inerte) → **faux négatifs**. ⚠️ Contrepoint dans le même corpus : chez 81 coureurs, la B12 était adéquate chez **~80 % des trois groupes grâce à la supplémentation** — c'est-à-dire que le problème est réglé par 0,05 €/jour.

*Pourquoi le fer est le seul où se tromper coûte plus cher que ne rien faire* : pas d'excrétion active, hémochromatose héréditaire ~1/200 en Europe du Nord-Ouest, fer libre pro-oxydant. Et l'**hepcidine culmine 3 à 6 h après une séance** en bloquant l'absorption — avec 9 séances/semaine tu passes une large partie de tes journées en fenêtre d'absorption réduite. → Prise **au lever à jeun, avant la natation**, jamais avec le shaker (le calcium inhibe), jamais avec thé (**−50 à −70 %**) ni café (−40 à −60 %). Schéma **un jour sur deux** : la prise quotidienne induit un pic d'hepcidine de ~24 h qui bride la suivante.
⚠️ **Contradiction du corpus sur le risque de base** : **Luna 2026** (*Curr Nutr Rep*) conclut que *« vegetarian athletes are not inherently at greater risk of iron deficiency »* (apports totaux équivalents + adaptation de l'absorption), tandis que le fichier supplémentation décrit un « triple cumul » de risque élevé. → **Le dosage tranche, pas le raisonnement.**

**Priorité 2 :**

| Supplément | Dose | Marqueur | Note |
|---|---|---|---|
| **Oméga-3 huile d'algues** | ⚠️ **250–500 mg/j** (body-comp, perf) **vs 1 000–2 000 mg/j** (supplémentation) **vs 1 000–1 500 mg/j en triglycérides ≥12 sem** (biomarqueurs) | **Indice oméga-3** : <4 % risque · 4–8 % intermédiaire · **>8 % cible** | ⚠️ **Contradiction numérique franche (facteur 4–8) entre trois fichiers.** Le seul chiffre d'intervention réel du corpus tranche : **8 semaines à 800 mg DHA/j d'algue font passer des végans de 4,8 % à 8,4 %** → viser ~800–1 000 mg/j est le compromis défendable. **Délai de réponse 8–12 semaines** : ne pas retester avant. Conversion ALA→EPA 5–8 %, ALA→DHA 0,5–1 % : le lin et les noix ne suffisent pas. Test OmegaQuant ~55 $, goutte de sang séché. |
| **Zinc** bisglycinate | 10–15 mg/j (cible d'apport 15–16 mg/j, **UL 40**) | Zinc plasmatique **>12 µmol/L** (50 % des végans en dessous) | Le soir, loin du fer et du calcium. ⚠️ Le multiplicateur « +50 % des besoins chez le végétarien » (IOM) **n'a pas pu être confirmé en source primaire** par deux fichiers indépendants. Ne pas prendre 50 mg « pour la testostérone » : ça n'élève la T que chez les carencés, et à haute dose ça **induit une carence en cuivre**. |
| **Iode** | 100–150 µg/j, **ou simplement du sel iodé** (UL 600) | **TSH** (0,5–2,5) | ⚠️ **Ne jamais utiliser d'algues (kombu, kelp)** : teneurs massivement supra-UL, risque de dysthyroïdie iatrogène. Le sel « de mer » et le rose de l'Himalaya n'en contiennent quasiment pas. Un déficit thyroïdien sabote directement une prise de masse. Ton statut lacto-ovo te protège partiellement. |
| **Sélénium** | 50–70 µg/j sélénométhionine (UL 255) | — | Sols européens pauvres. ⚠️ **Noix du Brésil : 50 à >400 µg par noix selon l'origine, variation ×10** → 1 noix/jour maximum, et pas en plus d'un supplément. |

**Le sujet qui n'est pas un supplément mais qui pèse plus que la moitié de la liste — la caféine.**
**Gardiner 2023** (*Sleep Med Rev*, méta-analyse de 24 études) : la caféine coûte **−45 min de temps de sommeil total**, **−7 % d'efficacité**, **+12 min de WASO**, et surtout **−11,4 min de sommeil profond N3**. Avec 6 h totales, tu ne peux amputer ni l'un ni l'autre. Et les seuils temporels sont bien plus stricts que la règle folklorique des 6 h :
- **107 mg** (un café de 250 mL) → **≥8,8 h avant le coucher**
- **217,5 mg** (un comprimé) → **≥13,2 h avant le coucher**

Ancré sur un coucher à 21:00 : **200–260 mg → au plus tard 07:45** · **100 mg → au plus tard 12:10**.
> **Protocole : 200 mg (3 mg/kg) vers 05:45–06:00 avant la natation. Optionnel : ≤100 mg avant 12:00. Après 12:15 : zéro, aucune exception. Entre 01:00 et 04:00 : zéro absolu** — 100 mg à 01:00 exigerait un coucher pas avant 09:50.

⚠️ **Contradiction dans le corpus** : Iraki 2019, cité tel quel dans deux fichiers, recommande **5–6 mg/kg = 325–390 mg** ; le fichier supplémentation retient **3–4 mg/kg = 195–260 mg** en s'appuyant sur la position ISSN. Sur ton profil, la borne basse est la bonne : la dose n'est pas le facteur limitant, l'heure l'est.

**Substitut sur le créneau nocturne** : créatine 13 g à 00:00–00:30 (§③) · lumière vive >1 000 lux **de 01:00 à 02:00 seulement** puis chaude/tamisée après 02:30 · 18–19 °C · collation protéinée (25 g) plutôt que glucidique · **L-théanine 100–200 mg** — ⚠️ *la théanine n'annule PAS l'effet de la caféine sur le sommeil* : elle masque l'inconfort subjectif sans lever le blocage adénosinergique. C'est l'erreur la plus répandue.

## 3.3 Ce qu'il faut arrêter d'acheter (verdict net du corpus)

| Produit | Raison |
|---|---|
| **BCAA** | *« Le gadget n°1 »*. Wolfe 2017 : *« l'affirmation selon laquelle les BCAA stimulent la MPS est injustifiée »*. La MPS exige les **9 AAE** ; 3 AAE isolés déclenchent mTOR sans les briques → plafonnement, voire compétition sur le transporteur LAT1. À 120–140 g de protéines/j tu ingères déjà **20–25 g de BCAA quotidiens**. |
| **HMB** | Résultats spectaculaires issus quasi exclusivement d'**un seul groupe de recherche**, tailles d'effet supérieures à celles des stéroïdes. Réplications indépendantes chez le sujet entraîné bien nourri : **nulles**. |
| **Glutamine, Tribulus, DAA, ZMA, arginine orale, brûleurs, recovery blends, créatine HCl** | Inefficaces ou inférieurs. Règle simple sur les blends : **si l'étiquette ne donne pas les mg de chaque ingrédient, n'achète pas.** |
| **Antioxydants haute dose en chronique (vit. C ≥1 g/j, vit. E)** | ⚠️ **Potentiellement contre-productif** : le stress oxydatif de l'exercice est un signal d'adaptation (Nrf2, biogenèse mitochondriale). Vitamine C = usage **ponctuel et ciblé** (avec le fer, avec le collagène), pas 1 g/jour. |
| **Bêta-alanine** | Fenêtre d'efficacité **60–240 s**. Ta natation de 55 min continue : **aucune pertinence**. Aucun effet sur la composition corporelle (méta-analyse GRADE 2022), aucun sur les sprints répétés (2026). Priorité 3 conditionnelle. |
| **Bicarbonate** | 19,5 g avant une natation matinale = détresse GI. Applicabilité nulle. |
| **Mélatonine en routine** | ⚠️ **Spécifiquement risqué chez toi** : ta contrainte n'est pas de t'endormir à 21:00 (la pression homéostatique est énorme), c'est d'**être opérationnel à 01:00**. Effets résiduels sur la vigilance. Et ajouter un chronobiotique exogène à contretemps peut désorganiser un rythme que tu as réussi à stabiliser. |
| **Ashwagandha** | Signal correct sur stress/sommeil, faible sur force/testostérone. ⚠️ **Signal d'hépatotoxicité** (avertissements d'agences européennes), études majoritairement financées par les fabricants d'extraits. Si essai : KSM-66 300 mg le soir, **8 semaines maximum**. |
| **CGM chez le non-diabétique** | ⚠️ Voir §4.5 — *« le plus mauvais investissement du dossier »*, ~1 440 €/an. |

---

# 4. TESTS ET MESURES

## 4.1 La batterie recommandée

### GRATUIT — le socle

| Test | Fréquence | Protocole | Valeurs de référence |
|---|---|---|---|
| **Poids à jeun** | Quotidien | Réveil, après miction, avant entraînement. **Moyenne mobile EWMA α=0,1**, pente sur 14–21 j | Cible **+163 à +325 g/sem** (0,25–0,5 %). Bruit journalier ±1–1,5 kg ⚠️ (non sourcé) |
| **Tour de taille** | Hebdo | Même repère anatomique | Heuristique : **>+1 cm par +2 kg pris → couper 150 kcal** (Covassin 2022) |
| **CSS natation (200 m + 400 m)** | **6–8 semaines** | Échauffement 600–800 m → **400 m CLM** → 10–15 min souple → **200 m CLM**. Récupération complète, idéalement 2 jours entre les deux | `CSS = 200/(T400−T200)` m/s · **Allure CSS/100 m = (T400−T200)/2** — raccourci exact, pas de calculatrice. **Erreur typique ≤0,04 m/s, CV<4 %, ICC 0,70–0,90**, fiable pour les 4 nages. **CSS ≈ MLSS** (Nikitakis 2019). Progrès détectable ≈ **2–3 s/100 m** |
| **DPS + fréquence de cycle** | Chaque séance | Messages `length` du fichier .FIT (durée, cycles, nage, SWOLF par longueur) | Cible sur 6 mois : passer de **~17–19 à ~14–15 cycles/25 m à allure CSS constante**. Grille DPS crawl : débutant 1,0–1,3 m · amateur régulier 1,3–1,7 · bon amateur 1,7–2,0 · masters compétitif 2,0–2,3 · élite 2,1–2,6 |
| **e1RM / reps à charge fixe** | Hebdo (charge fixe) + 8–12 sem (e1RM) | 5 reps @ charge fixe en développé couché | Déclenchement : **−2 reps ou −10 % de vitesse sur 2 semaines** |
| **DOTS / IPF GL** | À chaque test 1RM | Formules exactes dans le corpus (`DOTS = 500/poly4(bw) × total`) | Voir tableau §4.2 |
| **Test de Cooper 12 min** | 1–2×/an | Piste plate, effort maximal réel | `VO₂max = (distance_m − 504,9)/44,73`. **SEE 3,0–3,5 ml/kg/min**, r≈0,90 |
| **Pompes max** | Trimestriel | — | Yang 2019 (1 104 pompiers, 10 ans) : **>40 vs <10 → IRR 0,04 (IC 0,01–0,36)**, −96 % d'événements CV. ⚠️ IC extrêmement large, 37 événements seulement : **signal, pas facteur de risque calibré** |

### PAYANT BON MARCHÉ — <100 € une fois

| Test | Coût | Fréquence | Validation | Normes |
|---|---|---|---|---|
| **Dynamomètre Camry EH101** | **~25–35 €** | Mensuel | vs Jamar Plus (*Nutrients* 2024) : **r=0,969 (max) / 0,974 (moyenne)**, **ICC 0,968/0,971**, biais **0,8 kg global mais 0,1 kg chez l'homme**, LoA **−5,3 à +5,4** | **iGRIPS 2025 (~2,4 M d'adultes)**, homme 35-39 : P5 33,8 · P25 43,0 · **P50 49,5** · P75 56,0 · P95 65,3. Dodds 2014 (n=49 964) : **pic médian masculin 51 kg entre 29 et 39 ans**. Seuil sarcopénie EWGSOP2 : **<27 kg**. **À 65 kg avec 5 séances/sem, tu devrais être ≥50 kg ; sous 45 kg = signal de faiblesse de la chaîne d'avant-bras** (la natation ne sollicite pas la préhension) |
| **My Jump 2 (CMJ)** | **~12 €** | Mensuel | Balsalobre-Fernández 2015 vs plateforme de force : **r=0,995, ICC=0,997, biais 1,1 ± 0,5 cm**. My Jump Lab 2024 : r>0,91 | **CHMS (n=5 188)**, homme 35-39 : P5 28,8 · P25 36,3 · **P50 43,5** · P75 50,2 · P95 56,2 |
| **Pince Slim Guide** | **~30 €** | 2×/mois | *« la seule pince à bas coût suffisamment précise pour un usage professionnel »* | ⚠️ **Tendance uniquement** : J&P 7 sites **sous-estime le %MG de 7,22 points chez l'homme** (Kuo 2020). Pinces mécaniques vs numériques : différences significatives sur **7 plis sur 9**. **Même pince, même opérateur, à vie** |
| **Ceinture Polar H10** | ~90 € | — | Concordance **≥0,99 vs ECG, MAPE <1 %** | Le seul capteur FC exploitable en natation |
| **Bilan sanguin** | **40–80 €/an** (labo privé, non remboursé sans ordonnance ; **60–70 % remboursé avec**) | 1×/an, fév.-mars | — | B12 + homocystéine (+ holoTC/MMA si B12 entre 150 et 360 pmol/L) · ferritine **+ CRP** · 25(OH)D · TSH · zinc · testostérone **+ SHBG** |

### PAYANT PLUS LOURD

| Test | Coût FR | Fréquence | Le calcul qui tranche |
|---|---|---|---|
| **DXA** | **80–300 €, cible réaliste 120–180 €** | **Tous les 4–6 mois, MÊME machine** | **LSC masse maigre 618–734 g** (Henriksen 2021, Slater 2023) vs gain de **80–195 g de masse maigre/semaine** → il faut **4 à 9 semaines minimum** pour dépasser le seuil de détection. **Mesurer plus souvent, c'est acheter du bruit au prix du signal.** ⚠️ **Hologic et GE Lunar ne sont PAS interchangeables** : changer de centre = repartir de zéro. Dose : **2–4 µSv** = ~½ journée d'irradiation naturelle (vs 2,5–3,0 **mSv** pour un CT) → **la dose n'est pas un facteur limitant** |
| **CPET labo** | **108,46 €** (EQRP002) · **124 €** avec échanges gazeux (GLRP004) · certains CMES **35–45 €** · **77 € remboursés sur prescription** | 1×/an | Référence absolue. Note : le VO₂max est **spécifique au mode d'exercice** — ta montre ne le calcule jamais depuis la nage |
| **InBody / BIA salle** | **0–30 €** ⚠️ (prix France non vérifié, recherche bloquée par CAPTCHA) | Tendance seulement | **Potter 2022, 795 Marines vs iDXA** : MAE **3,9 pts de %MG**, biais **−3,4 pts**, masse maigre **+2,7 kg**, r²=0,96. → **excellente reproductibilité, décalage systématique**. Un facteur de correction de 3 % rapproche des valeurs DXA |

**Où faire un DXA en France** : annuaire national avec carte — **zenit.fit/outils/dexa/** (13 centres rien qu'en Île-de-France) · DexaScan Paris (Puteaux, formule « Dexa Suivi » = 2 scans sur 18 mois). Distinction juridique clé : **l'ostéodensitométrie** (sur prescription) est remboursée à 70 % ; **l'analyse de composition corporelle** est sans ordonnance et **non prise en charge** — même appareil, même examen, indication différente.

## 4.2 Valeurs de référence chiffrées — où tu te situes

**Force (Strength Level, percentiles sur 48,7 M de développés couchés / 25,0 M de squats / 23,0 M de soulevés de terre) — 1RM en kg à 65 kg :**

| Mouvement | Novice (P20) | **Intermédiaire (P50)** | Avancé (P80) | Élite (P95) |
|---|---|---|---|---|
| Développé couché | 59 | **79** (1,22×) | 102 (1,57×) | 128 (**1,97×**) |
| Squat | 79 | **107** (1,65×) | 139 (2,14×) | 174 (**2,68×**) |
| Soulevé de terre | 95 | **127** (1,95×) | 164 (2,52×) | 204 (**3,14×**) |
| Développé militaire | 35 | **50** (0,77×) | 67 | 85 (1,31×) |
| Tractions (reps) | 7 | **14** | 23 | 32 |
| **Total** | 257 | **323** (DOTS 256) | 397 (DOTS 315) | 475 (DOTS 376) |

⚠️ **Deux avertissements du corpus lui-même** : (a) Strength Level repose sur des **lifts auto-déclarés**, les catégories hautes sont « probablement optimistes » ; (b) **les ratios ×poids de corps sont mécaniquement flatteurs à 65 kg** — loi carré-cube, exposant théorique b=0,67. À percentile identique, un lifter de 65 kg affiche des ratios **8–13 % supérieurs** à un lifter de 100 kg. → **Utilise DOTS ou IPF GL, pas les multiples du poids de corps**, si tu te compares à quelqu'un.

**VO₂max — ⚠️ deux jeux de normes incohérents dans le corpus :**

| Percentile | Cooper/ACSM (H 30-39) | FRIEND (H 30-39) |
|---|---|---|
| P25 | 35,9 | 34,5 |
| **P50** | **42,4** | **40,0** |
| P75 | 49,2 | 46,0 |
| P95 | 59,8 | 54,3 |

⚠️ **Écart de 2,4 ml/kg/min à la médiane, et de 5,5 au P95** — populations différentes (ACLS = volontaires sains, FRIEND = CPET clinique). Et les **tables catégorielles** qui circulent partout (« average 35–39, good 44–50 ») sont **incohérentes avec les percentiles** : elles classeraient un homme au P50 en « above average ». Le fichier BRUT en contient une, sourcée « ces normes ont été dérivées de plusieurs sources désormais inconnues ». **Utilise les percentiles, jamais les étiquettes.**

Cibles : plancher **49,2** (P75) → **59,8** (P95 pour ton âge). Seuil « elite » de Mandsager 2018 (n=122 007) : **~48 ml/kg/min**, avec aHR **0,20** (élite vs low) et *« no observed upper limit of benefit »* ; passer de « low » à « above average » ≈ **−70 % de mortalité toutes causes**. **Être « low fitness » pèse plus lourd que fumer** (HR 1,41).

⚠️ **Piège spécifique à ta situation** : un gain de 8 kg en lean bulk fera **baisser mécaniquement ton ml/kg/min de ~11 %** à VO₂ absolu constant. Ne l'interprète pas comme une perte de forme. En natation (corps porté par l'eau), la bonne expression est le **VO₂ absolu en L/min**. Suis les deux.

**Natation — repères crawl :**

| Profil | 50 m | 100 m | 400 m | 1500 m | CSS |
|---|---|---|---|---|---|
| Loisir confirmé / triathlète moyen | 35-42 s | 1:20-1:35 | 6:30-7:30 | 27-32 min | — |
| **Bon amateur (≈A/BB USMS)** | 32-36 s | 1:12-1:20 | 6:00-6:40 | 26-29 min | **1:20-1:40/100 m** |
| Masters compétitif national (AAA/AAAA) | 28-30 s | 1:03-1:07 | 5:14-5:38 | 22:54-24:00 | **1:05-1:20/100 m** |

Standards USMS 2026 LCM, hommes 35-39, niveau **A** : 50 = 33,21 · 100 = 1:13,51 · 200 = 2:47,20 · **400 = 6:09,05** · 1500 = 26:10,40.
**Points World Aquatics** : `P = 1000 × (B/T)³` (tronqué à l'entier), B = record du monde en vigueur (LCM : 50=20,88 · 100=46,40 · 400=3:39,96). C'est **le seul indicateur qui met 50 m et 1500 m sur la même échelle** → utile pour identifier ton profil vitesse/endurance. Ordres de grandeur : 150–250 = loisir régulier · 250–400 = bon amateur/masters national · 700–800 = élite masters. ⚠️ La formule est cubique : gagner 100 points en bas d'échelle est **beaucoup** plus facile qu'en haut.

**Composition corporelle :**
- Table ACE (H) : essentielle 2-5 % · **athlètes 6-13 %** · fitness 14-17 % · acceptable 18-24 % · obésité ≥25 %. ⚠️ **Conventions professionnelles sans publication primaire de validation**, et **inutilisables sans préciser la méthode** : 15 % au DXA, 15 % à la pince J&P et 15 % à la Withings désignent trois réalités physiques différentes.
- **Lean bulk** : démarrer entre **~10 et ~15 % (DXA)**, couper vers **15-18 %**. ⚠️ **Aucune étude randomisée ne valide ces seuils** — consensus de praticiens, lacune reconnue par Slater 2019. Ne pas descendre durablement sous 8-10 % : Mitchell 2018 (9 bodybuilders naturels) documente de fortes baisses de testostérone totale/libre et d'IGF-1, attribuées au **déficit énergétique prolongé** (protéines maintenues à 2,8–3,1 g/kg), récupération en 4 semaines.
- ⚠️ **Aucune valeur de référence de %MG spécifique aux nageurs n'a été trouvée en source primaire.**

**FFMI** : `FFMI = MMG/taille²`, `normalisé = FFMI + 6,3 × (1,80 − taille)`. À 65 kg / 12 % MG (MMG 57,2 kg) : **1,70 m → 20,4** · **1,75 m → 19,0** · **1,80 m → 17,7**. Pour atteindre un FFMI de 22 à 1,75 m il faudrait **~76-77 kg à 12 % MG, soit +11,5 kg — un projet de 3 à 5 ans, pas d'un cycle.**
⚠️ **Le seuil de 25 de Kouri 1995 n'est pas un plafond biologique** : **Trexler 2017** (235 footballeurs NCAA, DXA) trouve **26,4 % des athlètes au-dessus de 25**, moyenne 23,7 ± 2,1, **97,5ᵉ percentile 28,1, maximum 31,7** — les auteurs proposent **28,1**. Kouri reposait sur 74 non-utilisateurs **auto-déclarés** recrutés dans des salles de Boston, comparés aux Mr. America 1939-1959 « supposés naturels » alors que la testostérone de synthèse existe depuis les années 1930. Et **le FFMI dépend entièrement de la méthode** : l'InBody surestime la masse maigre de +2,7 kg vs DXA → **+0,9 point de FFMI**.
⚠️ **Piège arithmétique** relevé par le corpus sur le seuil « FFMI ≥ 20 » de Galpin : à 1,75 m, il exigerait 61,3 kg de masse maigre, soit **~6 % de MG à 65 kg — inatteignable**. Le seuil n'est opérationnel qu'à ≤~1,70 m, ou implique un objectif de poids nettement supérieur.

## 4.3 Calendrier et budget consolidés

| Fréquence | Test | Coût |
|---|---|---|
| **Quotidien** | Poids · sRPE · 4 items de bien-être · sommeil 24 h agrégé | 0 € (balance ~30 € une fois) |
| **Hebdo** | Tour de taille · reps à charge fixe · Δ% de charge · séries fractionnaires par groupe | 0 € |
| **2×/mois** | Plis cutanés (tendance) · photos standardisées (même lieu, lumière, heure, pose) | 30 € une fois |
| **Mensuel** | Grip (Camry) · CMJ (My Jump 2) | 42 € une fois |
| **6–8 semaines** | **Test CSS 200/400** · e1RM sur les basiques | 0 € |
| **4–6 mois** | **DXA, même machine** | 120–180 € × 2–3/an |
| **1×/an** | Bilan sanguin (fév.-mars) · CPET · batterie fonctionnelle complète | 40–80 € + 108–130 € (77 € remboursés) |

**Budget réaliste année 1 : ~100 € de matériel une fois + 400–700 €/an** (2–3 DXA + bilan + CPET). Le socle gratuit couvre à lui seul l'essentiel du pilotage.

**Ordre imposé si tu fais la batterie complète sur une semaine** (du moins au plus fatigant) : composition corporelle (**48 h de repos avant**) → évaluation du mouvement → force (grip, holds) → puissance (sauts) → endurance musculaire → anaérobie → VO₂max → steady-state.

## 4.4 Protocoles de standardisation — sans eux, la variabilité de mesure dépasse le signal

- **Sang** : même labo, même heure matinale, **à jeun 12 h, ≥24–48 h après la dernière séance intense**. Les effets d'une séance persistent plusieurs jours ; la posture modifie l'hématocrite. La ferritine est une protéine de phase aiguë (**+20 à +50 % pendant 24–72 h après un effort**) → toujours avec CRP.
- **BIA** : ⚠️ **Ugras 2020** — chez l'homme, la masse grasse est surestimée de **+2,08 % après 500 mL d'eau, +3,80 % à 1 L, +5,88 % à 1,5 L, +7,92 % à 2 L**. Nickerson 2017 : erreur de **2,5–4,9 % après exercice**. → **Même heure (matin), à jeun, vessie vide, AVANT l'entraînement, JAMAIS après la piscine**, et uniquement en moyennes glissantes 7–14 jours. Avec 4 natations/semaine, ta BIA sera systématiquement bruitée sinon.
- **Grip (protocole ASHT)** : assis, épaule en adduction, **coude fléchi à 90°**, avant-bras neutre, poignet 0–30° d'extension, **2ᵉ position de poignée**, 3 essais par main en alternance, 15–30 s de repos, **les deux mains**. Choisis une fois pour toutes entre « moyenne des 3 » et « meilleur » et n'en change plus. **Même heure, hors séance, jamais après une séance de tirage.**
- **DXA** : standardiser diète et activité **24 h avant** réduit encore l'erreur biologique (Slater 2023). Même machine, idéalement même opérateur.
- **Bod Pod** (si l'occasion se présente) : ⚠️ effet d'apprentissage marqué — SEM du %MG **1,04 % sur les essais (1,2) contre 0,66 % sur (3,4)** → **jeter le premier essai**. Et exiger la **mesure** du volume gazeux thoracique, pas sa prédiction (25–37 % de grosses erreurs selon l'équation).
- **Règle transversale** : **ne jamais comparer deux méthodes entre elles.** Choisis-en une par variable et garde-la. Les valeurs absolues sont fausses partout sauf au DXA ; **seuls les deltas intra-méthode sont informatifs.**

## 4.5 Ce qu'il ne faut PAS mesurer

| À éviter | Raison chiffrée |
|---|---|
| **SWOLF** | Une requête PubMed sur « SWOLF » ne renvoie **aucune étude de validation**. Addition d'unités hétérogènes sans justification biomécanique. **Dégénéré** : 22 s/17 cycles et 17 s/22 cycles donnent le même SWOLF 39 pour **30 % d'écart de vitesse**. **Gaming trivial** par allongement de la coulée. **Non comparable** entre bassins (le SWOLF 50 m vaut **2,1–2,3×** le 25 m, pas 2× — la « normalisation ×25/longueur » des calculateurs est arithmétiquement fausse) ni entre appareils (Garmin compte des **cycles**, Apple ne publie pas sa définition). Usage résiduel valide : suivi longitudinal **à allure contrôlée** uniquement. **Suis DPS et fréquence de cycle séparément** : ils se lisent et se diagnostiquent |
| **D′ (natation)** | **CV 13–45 %** — inexploitable |
| **FMS** | Sensibilité **24,7 %**, spécificité 85,7 %, VPP 42,8 %, **AUC 0,587**. *« Findings do not support the predictive validity of the FMS. »* **76 % des blessures futures ne sont pas détectées** |
| **Dead hang, farmer's carry, wall sit, planche** | ⚠️ **Aucune donnée normative publiée en population.** Ce qui circule vient de sites de fitness et de calculateurs commerciaux ; les tables « par âge » sont **générées algorithmiquement**. Les normes de wall sit du fichier BRUT sont littéralement *« based on my personal experiences »* du développeur du test. Et le corpus contient un **écart de facteur 2 à 4 non commenté sur le dead hang** (Galpin : min 30 s, optimal 60 s+ · Attia : standard 2 min). → **Usage strictement intra-individuel, protocole verrouillé** |
| **Sit-to-rise** | Cohorte 51-80 ans. À 35 ans, un 10/10 est attendu et n'apporte **aucune information discriminante** |
| **Scores composites de wearables** (Sleep score, Readiness, Recovery, Strain) | **Aucune validation par les pairs.** Et ⚠️ **orthosomnie** : Gavriloff 2018 (RCT n=63) — un feedback actigraphique **entièrement factice** dégrade la cognition alerte (**d=0,79**) et augmente la somnialence/fatigue (**d=0,55**), sans aucun effet sur le PVT objectif. → **masquer les scores composites**, ne garder que les signaux bruts |
| **Stades de sommeil des wearables** | de Zambotti 2024 : corrects *« about 50%–70% of the time »*, algorithmes non divulgués. Head-to-head sans financement industriel (n=62) : spécificité éveil **Apple Watch S8 52,2 % · Whoop 4.0 40,1 % · Garmin Vivosmart 4 29,4 %** ; biais N3 −25,2 min / +31,5 / +44,4 ; WASO MAPE Garmin **1 217 %**. **40–54 % des époques d'ÉVEIL classées « sommeil léger » par tous les appareils.** → Fiable : **timing, régularité, TST moyenné ≥7 nuits, FC de repos nocturne**. Bruit : WASO, latence, minutes de profond, % REM |
| **CGM chez le non-diabétique** | ⚠️ *« Pas une absence de preuve, une réfutation. »* **Della Corte 2026** (*AJCN*, 382 adultes sains, 1 022 tests de référence) : la réponse individuelle = réponse de référence de l'individu × IG moyen de l'aliment ; erreur de prédiction **0,78 mmol/L < variabilité test-retest 1,02 mmol/L** → réfutation directe du modèle ZOE/Levels/Signos. **Machine à faux positifs** : Shilo 2024 (n=8 315) — **40 % des « normaux » reclassés en prédiabète** par pure variabilité biologique. **Invalide à l'effort** : MARD **8 % à jeun → 22 % en effort modéré** ; LoA −26 à +27 mg/dL. **Coût France : 59,90 €/capteur (14 j) → ~1 440 €/an, 0 € remboursé, pas d'API publique.** Le HOMA-IR annuel donne l'essentiel |
| **Capteur de température CORE (289 €)** | **Invalidé par 5 études indépendantes** ; en sommeil, **49,5 % (H) des observations hors limites d'agrément** |
| **SpO2 grand public pour l'apnée** | Se 93 %, **Sp 63 %** ; à une prévalence pré-test de 1-3 % (ton profil) → **VPP 2,5-7,2 %, soit ~95 % de faux positifs** |
| **Horloges épigénétiques** (« Speed of Aging », 325 $) | **Aucun gold standard** (papier 2025 sur 14 horloges), erreur type **±3-5 ans**, DunedinPACE mesure un **taux, pas des années**. « Le premier poste à sacrifier » |
| **Tests cognitifs type Stroop/flanker en quotidien** | ICC **0,00–0,66** (Hedge 2018 : Stroop 0,60-0,66, flanker 0,40-0,57, Navon global **0,00**). Les apps « Reaction Time » du store = **bruit**. Le seul instrument défendable est le **PVT-B 3 min** (mean 1/RT, lapses à **355 ms** et non 500 ms), même heure, même appareil, **2 semaines de baseline avant toute inférence** |

## 4.6 Le point le plus important de cette section

Le corpus formule une règle unique qui commande tout le reste :

> **« Une métrique sans règle de décision attachée ne doit pas être trackée. »**

Appliquée à ton cas, cela élimine la testostérone annuelle (⚠️ le corpus la recommande **et** démontre qu'elle est inchangée en sous-performance, sans jamais y attacher d'action autre que « dormir plus » — même reproche que celui adressé aux scores propriétaires), la VFC quotidienne, et l'intégralité des scores composites. Ce qui reste est court, gratuit, et suffisant.

---

# 5. Ce sur quoi le corpus est faible ou se contredit — récapitulatif

| # | Point | Nature du problème |
|---|---|---|
| 1 | **Oméga-3 : 250–500 vs 1 000–1 500 vs 1 000–2 000 mg/j** | **Contradiction numérique franche (facteur 4–8)** entre trois fichiers. Le seul essai chiffré (800 mg DHA/j → O3I 4,8→8,4 % en 8 sem) tranche pratiquement. Deux fichiers admettent par ailleurs qu'**aucun essai EPA/DHA avec delta d'indice oméga-3 chez des végétariens n'a été trouvé** |
| 2 | **Whey vs protéines végétales** | Deux fichiers donnent des recommandations opposées. Hevia-Larraín 2021 les réconcilie : à apport apparié, **aucune différence** |
| 3 | **Caféine : 3–4 mg/kg vs 5–6 mg/kg** | Iraki 2019 vs ISSN. Sur ton profil, la dose n'est pas la variable critique — l'heure l'est |
| 4 | **Créatine : stocks végétariens −10 % vs −20-30 %** | Burke 2003 vs position ISSN. Direction identique, magnitude incohérente. Et **le fichier biomarqueurs contredit le bénéfice cognitif chronique** chez les végétariens |
| 5 | **Créatine : 3–20 g/j (Galpin) vs 5 g (ISSN) vs 7,5 g (Johnson)** | Facteur 7 non arbitré dans le fichier longévité |
| 6 | **Maintenance calorique : 2 900–3 300 vs 2 700–3 000** | Deux fichiers, deux estimations. Renforce la conclusion : **piloter par le poids, pas par le calcul** |
| 7 | **Cibles de l'app : 480 g de glucides, 145 g de protéines** | **Au-dessus de toute fourchette du corpus** (325–390 g et 117–143 g). Pas nocif, mais non adossé |
| 8 | **Panel SYNLAB « Sportif confirmé » à 193 €** recommandé ⭐ | **Viole la règle finale du fichier qui le recommande** : 8 de ses 13 marqueurs (CoQ10, SOD, glutathion peroxydase, anti-LDL oxydés, LBP, CPK, Mg érythrocytaire, sélénium) n'ont **aucune cible chiffrée ni règle de décision** dans le corpus, et le fichier dit ailleurs que **les cibles oxLDL n'existent pas**. Il lui manque en plus B12/homocystéine et l'indice oméga-3 — les deux marqueurs les plus discriminants du régime végétarien. **Le bilan à 40–80 € ciblé est meilleur** |
| 9 | **VO₂max : Cooper/ACSM vs FRIEND** | Écart de 2,4 ml/kg/min à la médiane, 5,5 au P95. Les tables **catégorielles** qui circulent sont incohérentes avec les deux |
| 10 | **Fer : risque élevé (fichier supplémentation) vs risque non majoré (Luna 2026)** | Contradiction directe. Le dosage tranche |
| 11 | **Sieste : « levier n°1 » vs méta-analyse GRADE trouvant aucun effet après privation** | Deux fichiers, deux conclusions |
| 12 | **Tout le fichier `99-BRUT-grip`** | Non synthétisé, données corrompues, normes commerciales, échecs de collecte non expurgés. **Ne pas s'appuyer dessus seul** |
| 13 | **Le fichier `protocoles-longévité`** | Sans objet ici : Johnson à 2 250 kcal en restriction, dernier repas à midi, 6 h d'exercice/sem ; Attia 3 h/sem. Tous les volumes sont **sous-dosés** pour 9 séances/semaine, et aucun des quatre protocoles ne couvre le sommeil biphasique. Le corpus dit lui-même de **ne pas s'appuyer sur ce fichier** pour le sommeil, la natation, l'entraînement concurrent ou la nutrition végétarienne |
| 14 | **Le fichier `nutrition-entraînement-lite`** | **Tronqué** : seules les sections 8 (réserves) et 9 (sources) subsistent. Le corps du rapport a été perdu |
| 15 | **Lacunes assumées et irréductibles** | Aucun ratio muscle:gras validé · aucun seuil de %MG validé pour démarrer/arrêter une prise de masse · aucune valeur de %MG spécifique aux nageurs · le multiplicateur zinc/fer IOM non confirmé · aucune méta-analyse sur la natation en design concurrent · aucune synthèse du biphasique chez l'adulte actif (*BMJ Open* 2026) · **et ta taille est inconnue** |

---

## En une phrase par section

1. **L'écart de 11 h entre natation et muscu est le point le plus solide de ton programme — n'y touche pas ; ce qu'il faut ajuster, c'est le volume (11–18 séries fractionnaires, ≤10/séance, 2×/muscle/sem), la proximité de l'échec (RIR 2–3 sur les basiques), et l'heure de fin (19:00), parce que ton facteur limitant est la récupération et la disponibilité énergétique, pas l'interférence moléculaire.**
2. **Garde le sRPE (CR-100 × durée chronométrée, deux compteurs séparés) et les séries dures par muscle ; jette l'ACWR, le TSS/CTL/ATL/TSB, le TRIMP, les Strain propriétaires et la VFC quotidienne — le tableau de bord entier tient en une ligne par jour dans un tableur.**
3. **Quatre choses comptent : piloter l'énergie par la pente de poids lissée (pas par le compteur, dont l'erreur est de 10–20 % et non identifiable), 117–143 g de protéines en prises calibrées sur la leucine, 5 g de créatine par jour, et la correction ciblée de B12/D/fer/oméga-3 sur un bilan sanguin annuel à 40–80 € — plus un couvre-feu caféine à 12:15.**
4. **La batterie utile est presque entièrement gratuite (poids, tour de taille, CSS 200/400 toutes les 6–8 semaines, DPS, reps à charge fixe, Cooper) ; ajoute 42 € de dynamomètre Camry et de My Jump 2, un DXA tous les 4–6 mois sur la même machine, et un bilan sanguin par an — et ignore le SWOLF, le FMS, le CGM et tous les scores composites.**agentId: a30836aae1d237045 (use SendMessage with to: 'a30836aae1d237045', summary: '<5-10 word recap>' to continue this agent)
<usage>subagent_tokens: 322718
tool_uses: 26
duration_ms: 816528</usage>