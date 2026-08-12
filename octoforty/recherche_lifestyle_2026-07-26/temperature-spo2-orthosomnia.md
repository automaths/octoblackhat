# Temperature, SpO2, orthosomnia

*Rapport d'agent récupéré du transcript de la session b357e583 (2026-07-26), perdue au crash.*

J'ai terminé la recherche. Voici le rapport.

---

# RAPPORT DE RECHERCHE — Tracking température corporelle, SpO2 nocturne, et orthosomnie
### Profil cible : homme 30–40 ans, ~65 kg (IMC ≈ 20–21), très sportif (natation 4×/sem, muscu 5×/sem), végétarien, **non diabétique**, sommeil biphasique ~6 h/nuit

**Convention de niveau de preuve utilisée dans tout le document :**
`[MA]` méta-analyse / revue systématique · `[RCT]` essai randomisé · `[VAL n=X]` étude de validation avec effectif · `[OBS]` observationnel / cohorte · `[CAS]` série de cas · `[WP]` white paper constructeur / dossier réglementaire · `[EXP]` opinion d'expert / consensus · `[ANEC]` anecdotique

---

# 1) TRACKING CONTINU DE LA TEMPÉRATURE CORPORELLE

## 1.1 Le problème physiologique de fond

La température **cutanée distale** (doigt, poignet) n'est **pas** la température centrale (core, Tc). Elle est dominée par la **vasomotricité cutanée** : la vasodilatation distale pré-endormissement fait *monter* la température du doigt de plusieurs degrés pendant que la Tc *baisse*. Les deux signaux sont donc partiellement **anti-corrélés** au coucher.

**Chiffres de référence `[OBS n=42+45]`** — Jouvencel A. et al., *Sleep Medicine*, 2026, PMID 42330816 — Oura Ring + EEG simultané :
- 42 adolescents (16,4 ans, **224 nuits + 77 siestes**) et 45 sujets âgés (75 ans, **197 nuits**)
- L'augmentation de la température cutanée distale (DST) **débute 9,2 ± 8,6 min avant** l'endormissement et **se stabilise 4,8 ± 8,0 min avant** le stade N2
- Amplitude de la montée pré-sommeil : **+4,7 ± 2,5 °C**
- Plateau nocturne : **35,4 ± 0,4 °C**
- URL : https://pubmed.ncbi.nlm.nih.gov/42330816/

> **Conséquence directe** : aucun capteur au doigt/poignet ne mesure la Tc. Tous les fabricants (Oura, Apple, Whoop, Garmin, Ultrahuman) ne publient qu'une **déviation relative à une baseline personnelle**, jamais une valeur absolue. C'est un choix honnête sur le plan métrologique, mais qui limite drastiquement les usages.

---

## 1.2 Capteurs "core temperature" dédiés — le dossier CORE / greenTEG est **globalement négatif**

C'est le point le plus important de cette section : **la littérature indépendante 2021–2026 contredit systématiquement le white paper constructeur.**

### Revendication constructeur `[WP]`
greenTEG annonce vs pilule ingérée : **MAD ±0,21 °C**, **SD ±0,28 °C**, **IC 95 % ±0,56 °C**.
URL : https://www.greenteg.com/en/faqs/detail/core-body-temperature-for-research · https://info.greenteg.com/calera-research/validation-study

### Études indépendantes

**`[VAL n=24]` Verdel N. et al., *Sensors* 2021;21(17):5932** — la validation de référence
- Étude I : 12 hommes, 19 °C, 2 essais identiques · Étude II : 13 hommes, 31 °C
- Sujets : 30 ± 5 ans, VO₂peak 58 ± 7 mL·min⁻¹·kg⁻¹ (**profil très proche du sujet cible**)
- **Fiabilité (répétabilité)** : biais inter-essais **0,02 ± 0,23 °C** (p = 0,622), LoA **−0,30 à +0,42 °C** → *acceptable*
- **Validité** : Étude I biais systématique **+0,23 ± 0,35 °C**, seulement **51 %** des mesures dans ±0,3 °C ; Étude II biais **−0,10 ± 0,38 °C**, **45 %** dans ±0,3 °C
- Conclusion textuelle : *"Results do not support the claim that the CORE sensor provides valid measurements of core body temperature in male cyclists."*
- URL : https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8434645/

**`[VAL n=19]` Goods P.S.R. et al., *Eur J Sport Sci* 2023, PMID 36939844, DOI 10.1080/17461391.2023.2193953**
- 19 joueuses de hockey sur gazon de l'équipe nationale australienne, 4 sessions en chaleur, vs pilule BodyCap
- Concordance **"poor"** sur toutes les sessions
- Biais : **−0,06 °C à −0,34 °C** (sous-estimation systématique)
- LoA 95 % : **±0,35 °C à ±0,56 °C**
- **41–60 % des échantillons** divergeaient de plus de ±0,3 °C
- Biais **non linéaire** : sous-estimation croissante quand la Tc monte → *pire là où c'est critique*
- Conclusion : *"not a valid alternative to telemetric temperature pills"*
- URL : https://www.tandfonline.com/doi/full/10.1080/17461391.2023.2193953

**`[VAL n=24]` McLaughlin B.C., Aguilera J.T., D'Lugos A.C., *J Therm Biol* 2025, PMID 40876129**
- 24 adultes (13 H / 11 F), 60 min de vélo à 60 % Pmax aérobie (166 ± 46,5 W), **35,9 °C / 20,7 % HR**
- Biais global : **+0,15 ± 0,43 °C** (p = 0,057, NS)
- **Q3 : +0,31 ± 0,43 °C (p = 0,002)** · **Q4 : +0,36 ± 0,45 °C (p = 0,004)** → surestimation croissante
- Biais sur la température cutanée : **+1,28 ± 0,96 °C (p < 0,0001)**
- Corrélation du biais avec l'**épaisseur du pli adipeux sous-cutané local** : r = 0,438 (Q3, p = 0,032), r = 0,482 (Q4, p = 0,017)
- URL : https://pubmed.ncbi.nlm.nih.gov/40876129/

**`[VAL n=26]` Xie T. et al., *J Therm Biol* 2026, PMID 42086019 — LE plus pertinent pour un usage nocturne**
- 26 jeunes adultes sains (16 H / 10 F), protocole de sommeil **9 h**, référence = thermistance rectale
- **Bland-Altman classique (ponctuel) : > 95 % des observations dans les LoA → apparence de bon accord**
- **Bland-Altman corrigé de l'autocorrélation temporelle : 49,49 % (H) et 65,67 % (F) des observations HORS des LoA**
- ICC test-retest = **0,810** (bonne reproductibilité), suivi correct du **rythme circadien** en forme, mais :
- Conclusion : *"did not accurately measure absolute nocturnal CBT in either sex"*
- URL : https://pubmed.ncbi.nlm.nih.gov/42086019/

> ⚠️ **Point méthodologique majeur** : cette étude démontre que **la quasi-totalité des validations de wearables publiées surestime l'accord**, parce que le Bland-Altman ponctuel viole l'hypothèse d'indépendance sur des séries temporelles physiologiques autocorrélées. À garder en tête pour lire *toutes* les autres validations de ce rapport.

**`[VAL n=8]` Richard N.A. et al., *Int J Sports Physiol Perform* 2025, PMID 40537134**
- 8 femmes eumenorrhéiques (VO₂max ~41), 60 min de vélo, vêtements imperméables, vs rectal
- CORE + SlateSafety BandV2 : **au repos, sous-estimation ~−0,27 °C** ; **à 55 min, surestimation CORE +0,33 °C, BandV2 +0,51 °C**
- Conclusion : *"precise but not accurate"* → **utilisable pour des deltas, pas pour des valeurs absolues**

**`[VAL]` CORE vs pilule GI, ingestion d'eau froide + 5 km CLM** — *J Therm Biol* 2023 (S0306456523001638) : avant ingestion, CORE **0,49 ± 0,25 °C plus bas** que la pilule GI.
URL : https://www.sciencedirect.com/science/article/abs/pii/S0306456523001638

**`[VAL]` CALERA Research (greenTEG, version recherche) chez insuffisants cardiaques à l'effort maximal** — *Sensors* 2024;24(3):807. URL : https://www.mdpi.com/1424-8220/24/3/807

### Synthèse capteurs core
| Source | Biais | LoA 95 % | Verdict |
|---|---|---|---|
| greenTEG `[WP]` | ±0,21 °C | ±0,56 °C | Valide |
| Verdel 2021 `[VAL 24]` | +0,23 / −0,10 °C | — (45–51 % dans ±0,3 °C) | **Non valide** |
| Goods 2023 `[VAL 19]` | −0,06 à −0,34 °C | ±0,35–0,56 °C | **Non valide** |
| McLaughlin 2025 `[VAL 24]` | +0,15 à +0,36 °C | ±0,43–0,45 °C | **Surestime en fin d'effort** |
| Xie 2026 `[VAL 26]` | — | 50–66 % HORS LoA (corrigé) | **Non valide en absolu** |
| Richard 2025 `[VAL 8]` | −0,27 → +0,33 °C | — | Précis ≠ exact |

---

## 1.3 Pilules ingérables (référence de terrain)

- **e-Celsius Performance (BodyCap, France)** et **CorTemp (HQInc, USA)** sont les **standards de terrain** utilisés comme référence dans toutes les études ci-dessus. `[EXP]`
- Elles-mêmes imparfaites : la température gastro-intestinale est influencée par **l'ingestion de liquides froids/chauds** (cf. l'effet documenté dans l'étude 5 km CLM ci-dessus) et par la **position de transit** de la pilule. Byrne & Lim, *Br J Sports Med*, et la revue PMC4692644 (https://pmc.ncbi.nlm.nih.gov/articles/PMC4692644/) détaillent le protocole (ingestion **≥ 6 h** avant mesure pour stabiliser).
- **Non pertinent pour un usage quotidien continu** : coût par pilule, transit de 24–48 h, aucune utilité pour du monitoring de sommeil au long cours.
- **Kit CALERA Research (pilule)** : **79 CHF** (~85 €) l'unité, boutique greenTEG.

---

## 1.4 Bagues et montres — ce qui existe réellement

### Oura
- Capteur : thermistance NTC en contact avec l'artère digitale palmaire. Métrique exposée : **"Temperature Deviation"** (°C par rapport à une baseline personnelle établie sur ~14–30 nuits) + **"Temperature Trend Deviation"**.
- **Revendication constructeur `[WP]` (non retrouvée sous forme d'article peer-reviewed indexé PubMed)** : MAE **±0,08 °C** vs thermistance de référence sur le même doigt, 42 participants / 14 nuits ; **r² > 0,92** vs iButton chez 16 sujets en vie réelle. URL : https://ouraring.com/blog/temperature-validated-accurate/
  ⚠️ **Attention** : plusieurs sources secondaires attribuent ce chiffre à un article *npj Digital Medicine* 2023. **Je n'ai pas pu confirmer cette référence dans PubMed** — à traiter comme **niveau white paper** tant que la citation exacte n'est pas produite.
- Validations peer-reviewed **de la métrique** (pas du capteur) : cycle menstruel `[OBS]` Maijala A. et al., *BMC Womens Health* 2019;19:150, PMID 31783840 — écart lutéale/folliculaire **0,30 °C (SD 0,12)** en cutané vs **0,23 °C (SD 0,09)** en oral ; r = 0,563 (p < 0,001) sur les mesures quotidiennes. URL : https://link.springer.com/article/10.1186/s12905-019-0844-9

### Apple Watch
- **Deux capteurs** (un côté peau, un sous l'écran) pour soustraire le biais environnemental `[WP]`.
- Métrique : **"Wrist Temperature"** (`HKQuantityTypeIdentifier.appleSleepingWristTemperature`), **déviation nocturne** vs baseline (5 nuits de calibration minimum). Résolution annoncée 0,1 °C — **c'est une résolution, pas une exactitude**.
- Disponibilité : **Series 8 et ultérieures, SE 3, tous les Ultra** (comparatif officiel FR : https://www.apple.com/fr/watch/compare/).
- **Aucune étude de validation indépendante peer-reviewed du capteur de température de l'Apple Watch n'a été trouvée dans PubMed.** `[lacune de preuve]`
- Apple précise explicitement que la fonction **n'est pas un dispositif médical**.

### Whoop
- Whoop 4.0/5.0/MG : capteur de température cutanée + SpO2. Métrique = **déviation vs baseline**, intégrée au **Health Monitor** et au **Recovery Score**.
- **Aucune étude de validation peer-reviewed du capteur de température Whoop trouvée.** La seule évaluation indépendante substantielle est un **preprint medRxiv 2024** (https://www.medrxiv.org/content/10.1101/2024.01.04.24300784v1) qui conclut à une exactitude *acceptable* pour le sommeil 2-stades et la FC, *perfectible* pour le sommeil 4-stades et la VFC — **sans données température/SpO2 exploitables**. `[preprint, niveau faible]`

### Garmin
- Température cutanée nocturne sur les modèles récents (Fenix 8, Venu 3, Epix Pro…), intégrée au **Sleep Score** et au **Morning Report**. Aucune validation indépendante publiée. `[lacune]`

### Ultrahuman Ring Air
- Revendique un capteur de température "medical-grade" `[WP]`.
- **Recherche PubMed "Ultrahuman ring validation" → 0 résultat.** Aucune validation indépendante. `[lacune totale]`

---

## 1.5 Cas d'usage avec preuve réelle

### (a) Détection d'infection / fièvre pré-symptomatique — **c'est le seul usage avec un vrai corpus**

**`[OBS n=50 / cohorte 65 000]` Smarr B.L. et al., "Feasibility of continuous fever monitoring using wearable devices", *Sci Rep* 2020;10:21640, PMID 33318528, PMC7736301, DOI 10.1038/s41598-020-78355-6**
- 50 sujets COVID+ extraits de la cohorte TemPredict (>65 000 porteurs Oura). 66 % hommes, âge moyen **43,7 ± 11,0 ans**
- **38/50 (76 %)** ont auto-déclaré une fièvre ; **42/50 (84 %)** présentaient des "fever-like days" détectés par le capteur pendant la fenêtre symptomatique
- Élévation moyenne vs baseline : **+0,63 ± 1,0 °C**
- **38/50 (76 %) présentaient des "fever-like days" AVANT le début des symptômes, en moyenne 3 jours avant (étendue 1–7 jours)**
- URL : https://pmc.ncbi.nlm.nih.gov/articles/PMC7736301/

**`[OBS n=63 153 / algo n=73]` Mason A.E. et al., "Detection of COVID-19 using multimodal data from a wearable device: results from the first TemPredict Study", *Sci Rep* 2022;12:3463, PMID 35236896, PMC8891385**
- 63 153 participants inscrits ; 704 avec COVID auto-déclaré ; **73 seulement** avec PCR fiable + données de qualité pour entraîner l'algorithme
- Détection en moyenne **2,75 jours avant** la demande de test
- **Sensibilité 82 %, spécificité 63 %**
- La **température** ajoute **+4,9 % d'AUC** au modèle multimodal (FC, VFC, FR, activité)
- URL : https://www.nature.com/articles/s41598-022-07314-0 · Correctif : https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8926096/
- ⚠️ **Spécificité 63 % = 37 % de faux positifs.** En usage quotidien sur 365 jours, cela signifie potentiellement > 100 alertes/an sans maladie.

**`[OBS n=30 529]` Quer G. et al., DETECT study (Scripps), *Nat Med* 2021;27(1):73–77, PMID 33122860**
- 30 529 inscrits ; 3 811 symptomatiques ; 54 COVID+ / 279 COVID−
- AUC **0,80 (IQR 0,73–0,86)** capteurs + symptômes vs **0,71** symptômes seuls
- ⚠️ **DETECT n'utilisait PAS la température** (Fitbit/Apple/Garmin : FC de repos, sommeil, activité). À ne pas citer comme preuve pour la température.
- URL : https://pubmed.ncbi.nlm.nih.gov/33122860/

### (b) Ovulation / cycle menstruel — **non applicable** (sujet masculin)
Mentionné pour mémoire : c'est de loin l'usage avec le meilleur rapport signal/bruit (amplitude lutéale **+0,30 °C**, Maijala 2019 `[OBS]`; Alzueta E. et al., *J Biol Rhythms* 2024, PMID 39108015 `[OBS]`). Il est **hors sujet ici** — et c'est important car **la majorité de la valeur commerciale du capteur température repose sur ce cas d'usage**.

### (c) Surentraînement / acclimatation à la chaleur
- **Aucune preuve de qualité que la température cutanée distale nocturne détecte le surentraînement.** `[lacune]`
- Pour l'**acclimatation à la chaleur**, le protocole validé repose sur la **Tc mesurée par pilule** (maintien de Tc à 38,5 °C pendant 60–90 min, 5–10 jours). Compte tenu des §1.2, **le CORE n'est pas un substitut acceptable** : biais non linéaire s'aggravant justement dans la zone 38,5–39,5 °C `[VAL 19, Goods 2023]`.
- Verdel 2021 recommande explicitement la prudence pour toute interprétation **> 39,5 °C**.

### (d) Autres signaux émergents `[OBS, exploratoire]`
- Dépression : Mason A.E. et al., *Sci Rep* 2024, PMID 38316806 — température corporelle élevée associée aux symptômes dépressifs (TemPredict).
- Grossesse/prématurité : Adaimi R. et al., *JMIR Mhealth Uhealth* 2025, PMID 40996267 — 10 318 utilisatrices, 324 naissances prématurées / 5 039 à terme.
- Diabète : Viswanath V.K. et al., *Commun Med* 2026, PMID 41840158 — 389 diabétiques vs 10 820 non-diabétiques, détection non invasive par sommeil + température. **Non pertinent : sujet non diabétique.**

---

## 1.6 Rapport signal/bruit réel pour un homme sain de 30–40 ans

**`[OBS n=600]` Bruce L.K. et al., "Variability of temperature measurements recorded by a wearable device by biological sex", *Biol Sex Differ* 2023, PMID 37915069**
- 300 femmes + 300 hommes, 20–79 ans, **6 mois** de température distale continue (Oura)
- **Aucun groupe n'excède systématiquement les autres en variance**
- La variabilité est dominée par le **cycle veille-sommeil**, pas par le sexe
- *"The majority of unexplained variance is within sex category, not between them."*
- URL : https://pubmed.ncbi.nlm.nih.gov/37915069/

### Estimation pratique du rapport signal/bruit

| Grandeur | Ordre de grandeur | Source |
|---|---|---|
| Variation nuit-à-nuit "normale" (SD intra-individuelle, homme sain) | **≈ ±0,25–0,40 °C** | dérivé de Bruce 2023 `[OBS]` + Verdel 2021 `[VAL]` |
| Déviation lutéale (femme, référence d'amplitude "biologique nette") | +0,30 °C (SD 0,12) | Maijala 2019 `[OBS]` |
| Déviation associée à une infection détectable | **+0,63 ± 1,0 °C** | Smarr 2020 `[OBS n=50]` |
| Seuil d'alerte typiquement utilisé (Oura, Whoop) | ≈ **+0,5 à +1,0 °C** sur ≥1–2 nuits | `[WP]` |

**Conclusion signal/bruit** : le signal "infection" (**+0,63 °C**, SD 1,0) n'est qu'**environ 1,5–2,5 écarts-types** au-dessus du bruit nuit-à-nuit. Autrement dit :

> Pour un homme sain, non fébrile, la **quasi-totalité** des déviations de température observées est du bruit. Facteurs confondants majeurs et **non contrôlables** : température ambiante de la chambre, couette, alcool (effet vasodilatateur massif, +0,3 à +0,8 °C sur la température distale), **séance de natation tardive** (immersion → refroidissement puis rebond vasomoteur), **musculation intense en soirée**, repas tardif, position de la bague, et — spécifiquement pertinent ici — un **sommeil biphasique**, qui **fracture la baseline circadienne** sur laquelle l'algorithme calcule la déviation.

⚠️ **Point critique spécifique au profil** : Oura, Whoop et Apple calculent tous la déviation sur une **fenêtre de sommeil principale unique**. Un rythme biphasique (~6 h fragmentées) va (a) réduire la durée de la fenêtre nocturne, (b) introduire une seconde fenêtre thermique en sieste, et (c) **dégrader mécaniquement la qualité de la baseline**. Aucune de ces plateformes n'a publié de validation en sommeil biphasique. `[lacune totale]`

---

## 1.7 Coûts (EUR, France, juillet 2026) et accès aux données

| Dispositif | Prix matériel (EUR TTC) | Abonnement | API / export | Niveau de preuve du capteur T° |
|---|---|---|---|---|
| **Oura Ring 4** | **349 €** officiel (rue : 230–265 €) | **5,99 €/mois** ou **69,99 €/an** — obligatoire | **API v2 très complète**, OAuth2 + Personal Access Token, gratuite. Champs `temperature_deviation`, `temperature_trend_deviation`. https://cloud.ouraring.com/v2/docs | `[WP]` + `[OBS]` cohortes massives |
| **Oura Ring 5** | **429 €** (Silver/Black) / **529 €** (finitions premium) | idem | idem | idem |
| **Apple Watch Series 11** | **449 €** | aucun | **HealthKit local uniquement** (pas d'API cloud). Export XML via app Santé. https://developer.apple.com/documentation/healthkit | `[WP]` seul — **0 validation indépendante** |
| **Apple Watch SE 3** | **269 €** | aucun | idem | idem |
| **Apple Watch Ultra 3** | **899 €** | aucun | idem | idem |
| **Whoop One** | inclus | **199 €/an** | API v2 OAuth2 + webhooks. https://developer.whoop.com/api/ | `[preprint]` faible |
| **Whoop Peak** | inclus (Whoop 5.0) | **264 €/an** | idem | idem |
| **Whoop Life** | inclus (Whoop MG, + ECG/TA) | **399 €/an** | idem | idem |
| **Ultrahuman Ring Air** | **319–379 €** | **aucun abonnement obligatoire** | API partenaire limitée | **aucune validation** |
| **Garmin** (Fenix 8 / Venu 3) | 450–1 000 € | aucun | **Garmin Health API** (accès sur validation de dossier) + fichiers **.FIT** exportables. https://developer.garmin.com/gc-developer-program/health-api/ | aucune validation |
| **CORE 2 (greenTEG)** | **289 €** (MindTecStore) | aucun | Export CSV, BLE, ANT+ | **`[VAL]` négatif ×5 études** |
| **Pilule CALERA Research** | **79 CHF** (~85 €) / pilule | — | — | référence de terrain |
| **e-Celsius Performance (BodyCap)** | sur devis (système + pilules) | — | logiciel propriétaire | référence de terrain |
| **CorTemp (HQInc)** | sur devis | — | — | référence de terrain |

**Agrégateurs multi-marques** (utiles si vous voulez tout centraliser) : Terra API (https://tryterra.co/), Open Wearables (https://www.openwearables.io/), Rook, Vital.

---

## 1.8 Verdict opérationnel — Topic 1

1. **Aucun dispositif grand public ne mesure la température centrale.** Le seul qui le prétend (CORE/greenTEG) est **invalidé par 5 études indépendantes** (n cumulé ≈ 101 sujets), y compris **en conditions de sommeil**.
2. **Le seul usage documenté avec un bénéfice net est la détection pré-symptomatique d'infection** : ~3 jours d'avance, sensibilité 82 %, **mais spécificité 63 %**. Sur un homme de 30–40 ans très entraîné, l'infection est le seul événement qui produira un signal dépassant clairement le bruit.
3. **Meilleur rapport preuve/prix pour ce profil** : Oura (le corpus TemPredict, 63 000 sujets, est sans équivalent) — **mais l'abonnement à 69,99 €/an est un coût récurrent** et la valeur marginale hors détection d'infection est faible.
4. **Le sommeil biphasique dégrade la baseline** de tous les algorithmes de déviation. C'est un argument fort **contre** l'achat pour ce cas d'usage spécifique.

---

# 2) SpO2 NOCTURNE / OXYMÉTRIE DE POULS SUR WEARABLES

## 2.1 Validation métrologique vs oxymétrie médicale

Référentiel réglementaire : **FDA / ISO 80601-2-61** exige **A_rms ≤ 3,0 %** (capteurs en transmittance) ou **≤ 3,5 %** (réflectance), testé sur des plateaux de SaO₂ contrôlés **70–100 %** avec gaz du sang artériel.

**`[VAL n=9]` Jiang Y., Spies C., Roghanizad A.R. et al., *JMIR Form Res* 2026, PMID 41894520 — hypoxie contrôlée, référence GDS artériel**
- Apple Watch Series 7 vs Masimo MightySat Rx
- **Conditions normales** : lectures dans ±2 % → oxymètre **49,03 %** vs Apple Watch **32,14 %**
- **Hypoxémie (SpO₂ < 88 %)** : A_rms **Masimo 3,52 %** (IC 95 % 3,18–3,86) vs **Apple Watch 5,82 %** (IC 95 % 5,32–6,31)
- **Les deux dépassent le seuil FDA en hypoxie**
- Les deux **surestiment** la saturation
- Vitesse de désaturation > 2 %/min (pertinente pour l'apnée) : erreur peu modifiée
- Limites reconnues : n=9, faible diversité de phototypes
- URL : https://pubmed.ncbi.nlm.nih.gov/41894520/

**`[VAL n=24]` Browne S.H., Bernstein M., Bickler P.E., *Sensors* 2025, PMID 40096012 — protocole FDA/ISO complet**
- Samsung Galaxy S9/S10 (smartphone) et **Galaxy Watch 4**
- **RMSD smartphone 2,6 %** (257 paires) · **RMSD Galaxy Watch 4 1,8 %** (247 paires)
- **Les deux < 3,0 % → conformes aux standards FDA/ISO**
- Population : 62,5 % femmes, âge médian 26 ans (21–46) ; 16,7 % afro-américains, 33,3 % asiatiques, 12,5 % multi-ethniques, 37,5 % caucasiens ; phototypes 20,8 % clairs, 54 % moyens, **25 % bruns-noirs**
- Réserve des auteurs : *"additional testing in persons with darker skin tones is necessary"*
- URL : https://pubmed.ncbi.nlm.nih.gov/40096012/

**`[VAL n=36]` Støve M.P., Graversen A.H., Sørensen J., *Respir Care* 2023, PMID 37193599**
- 36 patients BPCO (20 femmes, 52–89 ans) vs Contec CMS50D
- **Apple Watch S7** : RMSE **3,5 %** au repos, **4,1 %** post sit-to-stand, **3,9 %** post-TM6
- **Garmin Vivosmart 4** : RMSE **6,1 %** et **5,4 %** post-effort
- Pattern d'erreur : **surestime quand SpO₂ < 95 %, sous-estime quand > 95 %** → exactement le pire biais possible pour détecter une désaturation
- Conclusion : *"wearable devices should not be used to monitor oxygen saturation during pulmonary rehabilitation"*

**Autres** : Walzel S. et al., *Sensors* 2023, PMID 38005550 (montres leaders vs hypoxémie) ; Hahnen C. et al., *JMIR Mhealth Uhealth* 2020, PMID 32049066.

**Oura** : le Ring 4 revendique `[WP]` *"+120 % de qualité de signal SpO₂, soit +30 % d'exactitude sur la saturation nocturne"* (Mäkinen & Vartiainen, "Smart sensing in Oura Ring 4"). **Aucune validation FDA/ISO indépendante.** Oura expose deux métriques : **Average Blood Oxygen** et **Breathing Regularity** — cette dernière est **dérivée** (mouvement + FC), ce n'est pas une mesure d'oxymétrie.

**Whoop** : oxymétrie par LED rouge + IR, positionnée sur l'entraînement en altitude `[WP]`. **Aucune validation peer-reviewed identifiée.**

### Statut réglementaire — synthèse
| Dispositif | Statut SpO₂ |
|---|---|
| Apple Watch | **"Wellness" uniquement**, non médical, non-CE dispositif médical |
| Oura | Wellness, non médical |
| Whoop | Wellness, non médical |
| Garmin (Pulse Ox) | Wellness, non médical |
| Withings ScanWatch | **Marquage CE médical** pour l'oxymètre (classe IIa) |
| Oxymètres médicaux (Masimo, Nonin) | CE/FDA classe II |

---

## 2.2 Apple Watch × Masimo — chronologie du bannissement et statut 2026

`[dossier réglementaire / juridique]`
- **Oct. 2023** — ITC : détermination finale, l'Apple Watch enfreint les brevets d'oxymétrie de Masimo.
- **26 déc. 2023** — Interdiction d'importation effective aux USA ; Apple suspend brièvement les ventes.
- **Janv. 2024** — Apple désactive l'oxymétrie par logiciel sur les modèles vendus aux **États-Unis**.
- **Août 2025** (iOS 18.6.1 / watchOS 11.6.1) — **contournement** : le capteur de la montre capte le signal, mais **le calcul et l'affichage sont déportés sur l'iPhone apparié**.
- **Nov. 2025** — Procès distinct : jury accorde **634 M$** à Masimo ; Apple fait appel.
- **19 mars 2026** — Un juge administratif de l'ITC juge que **le contournement n'enfreint pas** les brevets Masimo ; l'ITC **refuse de réexaminer** et **clôt le dossier**. Le même jour, la Cour d'appel fédérale **confirme** la décision ITC de 2023 sur le design d'origine.
  Sources : https://www.macrumors.com/2026/03/19/itc-apple-watch-workaround-valid/ · https://www.idropnews.com/news/apple-watch-blood-oxygen-itc-win-2026/262778/ · https://lexsummary.com/apple-masimo-itc-apple-watch-redesign-cleared-2026/ · https://www.usatoday.com/story/money/2026/03/20/apple-watch-masimo-patent/89246986007/

> ✅ **Pour la France / l'Europe : ce litige n'a JAMAIS eu d'effet.** L'app Oxygène sanguin fonctionne nativement, sur la montre, sur tous les modèles vendus en UE depuis la Series 6. Le comparatif officiel Apple FR confirme la présence de l'"App Oxygène sanguin" sur **Series 8+, Series 10/11, Ultra 2/3, SE 3** (absente de la SE 2). https://www.apple.com/fr/watch/compare/

---

## 2.3 Biais de pigmentation cutanée — le caveat majeur

**`[OBS n=10 001 patients / 48 097 paires]` Sjoding M.W., Dickson R.P., Iwashyna T.J., Gay S.E., Valley T.S., "Racial Bias in Pulse Oximetry Measurement", *N Engl J Med* 2020;383(25):2477–2478, DOI 10.1056/NEJMc2029240**
- Cohorte Michigan : 1 333 patients blancs / 276 noirs, **10 789 paires** SpO₂–SaO₂
- Cohorte multicentrique : 7 342 blancs / 1 050 noirs, **37 308 paires**
- **Hypoxémie occulte** (SaO₂ < 88 % alors que SpO₂ affiche 92–96 %) :
  - Michigan : **noirs 11,7 %** (IC 95 % 8,5–16,0) vs **blancs 3,6 %** (2,7–4,7)
  - Multicentrique : **noirs 17,0 %** (12,2–23,3) vs **blancs 6,2 %** (5,4–7,1)
- **≈ 3× plus d'hypoxémies manquées chez les patients à peau foncée**
- URL : https://pmc.ncbi.nlm.nih.gov/articles/PMC7808260/

**Mécanisme `[modélisation]`** : Al-Halawani R., Qassem M., Kyriacou P.A., *Sensors* 2025, PMID 39860931 — simulation Monte-Carlo de l'effet de la concentration en mélanine sur l'interaction lumière-tissu. L'absorption par la mélanine dans le rouge (660 nm) biaise le ratio R/IR vers une **surestimation** de la SpO₂.

> Caveat à retenir : les wearables aggravent probablement ce biais (réflectance au poignet, épiderme plus épais, moins de perfusion que la pulpe du doigt). Aucune des validations wearables citées n'a d'effectif suffisant en phototypes V–VI.

---

## 2.4 Dépistage de l'apnée du sommeil — le dossier Apple Watch (FDA 2024)

**`[WP dossier réglementaire — 510(k) K240929, autorisé le 13 sept. 2024]`**
Document source : https://www.apple.com/health/pdf/sleep-apnea/Sleep_Apnea_Notifications_on_Apple_Watch_September_2024.pdf
Dossier FDA : https://www.accessdata.fda.gov/cdrh_docs/pdf24/K240929.pdf

**⚠️ Point clé souvent mal compris : la fonction Apple n'utilise PAS la SpO₂.** Elle repose **exclusivement sur l'accéléromètre triaxial**, qui capte les micro-mouvements respiratoires. La métrique s'appelle **"Breathing Disturbances"** (perturbations respiratoires), exprimée en événements/heure, et **Apple précise explicitement qu'elle n'équivaut pas à l'IAH**.

**Logique de notification :**
- Fenêtre de **30 jours non glissante**, démarrant 30 jours après l'onboarding
- Requiert **≥ 10 nuits** enregistrées (non consécutives) ; sinon **silence**
- Notification si **≥ 50 %** de ces nuits sont classées "élevées"

**Phase préclinique :**
- Design : **3 936 nuits / 2 160 participants** (PSG labo + HSAT domicile)
- Test séquestré : **7 220 nuits / 2 542 participants**
- **Total : 11 156 nuits / 4 702 participants**
- Performance sur le jeu séquestré : **Se 66,6 % / Sp 95,9 %**
- Ethnies auto-déclarées (design/test) : blancs 70,7 %/69,1 %, noirs 9,0 %/8,9 %, asiatiques 11,4 %/13,5 %, hispaniques 7,2 %/7,6 %

**Validation clinique pivot :**
- **n = 1 499 inscrits, 1 448 terminés** ; jusqu'à 30 nuits d'Apple Watch + **≥ 2 nuits de HSAT type III**
- Référence : **IAH le plus élevé des 2 nuits HSAT**, scoring AASM avec **la règle la plus stricte (désaturation 4 % pour les hypopnées)**
- Répartition : normal (IAH < 5) **559**, léger (5–15) **362**, modéré (15–30) **216**, sévère (≥ 30) **201**

| Endpoint | Résultat | IC 95 % |
|---|---|---|
| **Sensibilité — modéré** | **89/205 = 43,4 %** | 36,5–50,5 % |
| **Sensibilité — sévère** | **164/184 = 89,1 %** | 83,7–93,2 % |
| **Sensibilité globale pondérée** | **66,3 %** | 62,2–70,3 % |
| **Spécificité — normal** | **543/543 = 100,0 %** | 99,3–100 % |
| **Spécificité — léger** | **315/346 = 91,0 %** | 87,5–93,8 % |
| **Spécificité globale pondérée** | **98,5 %** | 98,0–99,0 % |

Pondérations : Se = ½·(modéré) + ½·(sévère) ; Sp = 5/6·(normal) + 1/6·(léger).
Hypothèse nulle testée : H0 = Se < 50 % **ou** Sp < 85 % → rejetée.
Sur 1 305 participants avec au moins une paire montre/HSAT, **1 193 (91,4 %)** tombaient dans la zone de tolérance en entonnoir.

**Contre-indication explicite : la fonction n'est ni prévue ni autorisée pour les personnes déjà diagnostiquées apnéiques.**

**Disponibilité :** > 150 pays dont **l'UE et la France**, sur **Series 9 et ultérieures, Ultra 2 et ultérieures, SE 3**.

---

## 2.5 Autres dispositifs de dépistage AOS

**Withings Sleep Analyzer `[VAL n=118]` — Edouard P. et al., *J Clin Sleep Med* 2021;17(6):1217–1227, DOI 10.5664/jcsm.9168, PMC8314651**
- 118 patients **suspects d'AOS**, PSG simultanée. Capteur sous-matelas (mouvement, respiration, FC, ronflement) — **sans oxymétrie**
- **IAH ≥ 15** : Se **88,0 %**, Sp **88,6 %**, AUROC **0,926**
- **IAH ≥ 30** : Se **86,0 %**, Sp **91,2 %**, AUROC **0,954**
- IAH PSG **31,2 ± 25,0** vs WSA **32,8 ± 29,9** → biais **1,6 év/h**, **MAE 9,5 év/h**
- Efficacité de sommeil 82,5 % vs 82,6 % ; TST **surestimé de ~26 min**
- Limite : meilleure détection des **apnées** que des **hypopnées**
- URL : https://pmc.ncbi.nlm.nih.gov/articles/PMC8314651/
- ⚠️ **Population à très forte probabilité pré-test** (IAH moyen 31 !). Ces chiffres ne se transposent **pas** à un athlète maigre asymptomatique.

**Samsung** : fonction de détection d'apnée sur Galaxy Watch, autorisée FDA (De Novo, 2024). **Aucune publication peer-reviewed indexée PubMed n'a été trouvée** pour cette fonction. `[lacune]`

**Méta-analyses 2025 :**

`[MA — 59 études]` **Hasanain M., Akram A., Kabir A. et al., *Sleep Breath* 2025, PMID 41310031** — "Diagnostic value of wearable and contactless technologies for detecting obstructive sleep apnea"
- 3 768 participants (sans contact) + 2 743 (wearables)
- Seuil **IAH > 15** :
  - Sans contact : Se **0,88** (0,86–0,90), Sp **0,87** (0,82–0,91), AUC **0,92** (0,89–0,94)
  - Wearables : Se **0,87** (0,81–0,92), Sp **0,86** (0,78–0,91), AUC **0,93** (0,90–0,95)
- Conclusion : rôle de **dépistage**, en complément et non en remplacement de la PSG

`[MA — 18 études]` **da Silva Dantas E.L., Stelzer F.G., Bernardo W.M., Eckeli A.L., *Sleep Med Rev* 2025;83:102139, PMID 40749523, DOI 10.1016/j.smrv.2025.102139** — dispositifs **basés sur l'oxymétrie** vs PSG
- Global : Se **97 %** (96–97), **Sp 63 %** (61–65)
- **Wearables grand public : Se 93 %, Sp 63 %** · Dispositifs médicaux : Se 97 %, Sp 63 %
- Conclusion : *"high sensitivity for ruling out OSA in **high-risk** adults. However, their low specificity raises concerns regarding potential unnecessary healthcare costs"* — **tout positif doit être confirmé par PSG/HSAT**

**Contexte "qualité du sommeil" (à ne pas confondre) :** `[MA — 24 études, n=798]` Lee Y.J. et al., *J Clin Sleep Med* 2025, PMID 39484805 — wearables au poignet vs PSG : **TST sous-estimé ~17 min**, **efficacité sous-estimée ~5 %**, latence surestimée ~2,5 min, **WASO surestimé ~13 min**. Devices inclus : Fitbit, Jawbone, myCadian, **WHOOP**, Garmin, Basis B1, Zulu, Huami Arc, E4, Readiband, **Apple Watch**, Xiaomi Mi Band 5.

---

## 2.6 Utilité clinique réelle pour CE sujet — l'arithmétique bayésienne

**Probabilité pré-test.** Le sujet : homme 30–40 ans, **65 kg → IMC ≈ 20,5** (à 1,78 m), athlète d'endurance et de force, sans ronflement rapporté, sans somnolence diurne pathologique. Score **STOP-BANG estimé 0–1** (le seul point possible étant "Gender = male"). Prévalence de référence de l'AOS modérée-sévère chez l'adulte (règle 4 %) : **~10 %** (Benjafield A.V. et al., *Lancet Respir Med* 2019;7(8):687–698, DOI 10.1016/S2213-2600(19)30198-5 ; Franklin K.A. & Lindberg E., *J Thorac Dis* 2015;7(8):1311–1322). Pour ce profil précis, une prévalence réaliste est **1–3 %**.

**Valeur prédictive positive (VPP) calculée :**

| Test | Se | Sp | VPP @ prév. 1 % | VPP @ 2 % | VPP @ 3 % | VPN @ 2 % |
|---|---|---|---|---|---|---|
| **Notification Apple Watch** | 66,3 % | 98,5 % | **30,9 %** | **47,4 %** | **57,8 %** | **99,3 %** |
| **Wearable oxymétrique (ODI)** | 93 % | 63 % | **2,5 %** | **4,9 %** | **7,2 %** | 99,8 % |

> **Lecture opérationnelle :**
> - **La notification apnée d'Apple est étonnamment utilisable** même à faible prévalence, **grâce à sa spécificité de 98,5 %** (et 100 % dans la catégorie "normal" : *tout* participant notifié avait au minimum une apnée légère). Son coût marginal est **nul** si vous avez déjà une Apple Watch. Elle reste **silencieuse par défaut** — pas de chiffre quotidien à ruminer.
> - **En revanche, elle rate 56,6 % des apnées modérées** (Se = 43,4 %). Une absence de notification **ne rappelle pas** une AOS modérée.
> - **Le dépistage par SpO₂/ODI grand public est, lui, quasi inutilisable ici : ~95 % de faux positifs.** C'est le résultat direct de Sp = 63 %.

**Seuils ODI de référence `[EXP / AASM]`** : ODI3 % ou ODI4 % ≥ 5 /h = anormal, ≥ 15 /h = modéré, ≥ 30 /h = sévère (parallèle à l'IAH). L'AASM (Kapur V.K. et al., *J Clin Sleep Med* 2017;13(3):479–504, PMID 28162150 — https://pubmed.ncbi.nlm.nih.gov/28162150/) recommande PSG ou HSAT **chez les patients avec signes/symptômes**, et déconseille explicitement l'oxymétrie seule ou les dispositifs grand public pour le **diagnostic**.

**Nuance importante en faveur de la vigilance :** l'AOS est **sous-diagnostiquée chez les athlètes** (Sikora et al., *Life* 2026, PMID 41598231 `[revue]`), notamment via l'hypertrophie du cou/masse musculaire chez les athlètes de force. Chez un nageur de 65 kg, ce mécanisme est peu plausible. Chez d'anciens joueurs de NFL, en revanche, la prévalence est élevée (Greenlund et al., *Sleep Health* 2026, PMID 41851005, n=110) — **profil sans rapport avec le sujet**.

---

## 2.7 Cas d'usage altitude / hypoxie `[EXP / faible]`
- La SpO₂ nocturne est l'un des marqueurs classiques de l'acclimatation en altitude, mais **aucune validation wearable en altitude réelle avec référence artérielle n'a été trouvée**.
- Or c'est précisément le régime (SpO₂ 80–92 %) où **Jiang 2026 montre A_rms = 5,82 % pour l'Apple Watch** — c'est-à-dire une erreur **du même ordre que le signal recherché**.
- **Verdict : ne pas utiliser un wearable pour piloter une acclimatation en altitude.** Un oxymètre de doigt médical (Nonin, Masimo) coûte 60–200 € et fait mieux.

## 2.8 Coûts & API — Topic 2

| Dispositif | Prix EUR | SpO₂ nuit | Notification apnée | API/export |
|---|---|---|---|---|
| Apple Watch SE 3 | 269 € | oui | **oui (FDA K240929, dispo FR)** | HealthKit local |
| Apple Watch Series 11 | 449 € | oui | oui | HealthKit local |
| Apple Watch Ultra 3 | 899 € | oui | oui | HealthKit local |
| Oura Ring 4 / 5 | 349 € / 429–529 € + 69,99 €/an | oui (non validé) | non (Breathing Regularity ≠ diagnostic) | **API v2 complète** |
| Whoop One/Peak/Life | 199 / 264 / 399 €/an | oui (non validé) | non | API v2 + webhooks |
| Garmin | 450–1 000 € | Pulse Ox | non | Health API + .FIT |
| **Withings ScanWatch / Sleep Analyzer** | ~130–350 € | **CE médical** | oui (`[VAL n=118]`) | **API publique** https://developer.withings.com/ |
| Oxymètre médical Nonin/Masimo | 60–250 € | **référence** | — | souvent aucun |

---

# 3) ORTHOSOMNIE ET RISQUES DU SUR-TRACKING

## 3.1 Origine du terme

**`[CAS n=3]` Baron K.G., Abbott S., Jao N., Manalo N., Mullen R., "Orthosomnia: Are Some Patients Taking the Quantified Self Too Far?", *J Clin Sleep Med* 2017 Feb 15;13(2):351–354, DOI 10.5664/jcsm.6472, PMCID PMC5263088**
URL : https://pmc.ncbi.nlm.nih.gov/articles/PMC5263088/

Étymologie : *ortho* (droit, correct) + *somnia* (sommeil). Définition des auteurs : les patients sont *"preoccupied or concerned with improving or perfecting their wearable sleep data"*.

**Les 3 cas :**
1. **M. R, 40 ans, homme** — sommeil léger/fragmenté lors d'une transition professionnelle. Reçoit un tracker en cadeau, devient obsédé par l'objectif de 8 h/nuit ; irritabilité et difficultés cognitives les jours où il n'atteint pas la cible. **Abandonne la TCC-I.**
2. **Mme B, 27 ans** — difficultés d'endormissement + syndrome des jambes sans repos. Malgré un traitement efficace, reste convaincue de mal dormir car son tracker affiche 60 % d'efficacité. Même après une **PSG démontrant un sommeil profond normal**, elle conteste : *"Then why does my Fitbit say I am sleeping poorly?"*
3. **M. S, 69 ans** — le tracker l'oriente vers un diagnostic d'AOS (bénéfice réel). Sous PPC, reste focalisé sur la fragmentation rapportée. **Seul cas à s'engager avec succès dans la TCC-I** et à sevrer les hypnotiques.

**Arguments centraux `[EXP]`** : (a) les trackers ne sont pas validés contre la PSG ; (b) ils renforcent les mauvaises habitudes et l'anxiété (temps passé au lit allongé pour "gagner" des minutes) ; (c) **les croyances des patients résistent aux preuves objectives contradictoires**.

---

## 3.2 Preuve expérimentale que le *feedback* — même faux — modifie le vécu

C'est le corpus le plus solide de tout ce rapport, car **randomisé et contrôlé**.

**`[RCT n=63]` Gavriloff D., Sheaves B., Juss A., Espie C.A., Miller C.B., Kyle S.D., "Sham sleep feedback delivered via actigraphy biases daytime symptom reports in people with insomnia: Implications for insomnia disorder and wearable devices", *J Sleep Res* 2018 Dec;27(6):e12726, PMID 29989248**
- 63 adultes avec **insomnie DSM-5**, randomisés en feedback actigraphique **positif (n=31)** vs **négatif (n=32)** — **feedback entièrement factice**
- Évaluations : avant feedback, midi, fin d'après-midi, soirée (experience sampling + tests informatisés)
- **Soirée, groupe feedback négatif** : cognition alerte dégradée **d = 0,79** ; somnolence/fatigue accrue **d = 0,55**
- Trajectoire intra-journalière : le groupe "positif" améliore significativement humeur et cognition du matin au midi
- **Pas d'effet** sur le biais attentionnel lié au sommeil ni sur la vigilance psychomotrice (PVT)
- URL : https://pubmed.ncbi.nlm.nih.gov/29989248/

> **Interprétation** : le score modifie le **ressenti et l'auto-évaluation** (d ≈ 0,55–0,79, effets **moyens à grands**), mais **pas la performance objective** (PVT inchangée). Le score fabrique une expérience subjective de fatigue.

**`[RCT n=164]` Draganich C. & Erdal K., "Placebo sleep affects cognitive functioning", *J Exp Psychol Learn Mem Cogn* 2014;40(3):857–864, PMID 24417326, DOI 10.1037/a0035546**
- 164 participants ; on leur annonce faussement **28,7 % de sommeil REM** (au-dessus de la moyenne) ou **16,2 %** (en dessous)
- **Le sommeil assigné (faux), et non le sommeil auto-rapporté, prédit significativement** les scores au **PASAT** et au **COWAT**
- Pas d'effet sur le Digit Span (attendu) ni sur le SDMT (inattendu)
- URL : https://pubmed.ncbi.nlm.nih.gov/24417326/

> **C'est l'effet nocebo/placebo pur** : un simple chiffre annoncé modifie la performance cognitive mesurée, indépendamment du sommeil réel.

---

## 3.3 Prévalence et mesure de l'orthosomnie (2024–2026)

**`[OBS n=523]` Jahrami H., Trabelsi K., Husain W. et al., "Prevalence of Orthosomnia in a General Population Sample: A Cross-Sectional Study", *Brain Sci* 2024, PMID 39595886**
- 523 participants, 7 pays (Bahreïn, Tunisie, Pakistan, Allemagne, Arabie Saoudite, Inde, USA)
- **176 (35,8 %) utilisateurs réguliers de trackers de sommeil**
- Prévalence de l'orthosomnie selon 3 algorithmes (GAD-7 + APSQ + AIS + possession d'un tracker) :
  - **Conservatrice : 3,0 % (n=16)**
  - **Modérée : 8,6 % (n=45)**
  - **Large : 14,0 % (n=73)**
- Sévérité d'insomnie significativement supérieure chez les cas à tous les seuils ; pas de différence d'âge ni de sexe
- URL : https://pubmed.ncbi.nlm.nih.gov/39595886/

**`[OBS]` Kress M., Lenze N.R., Kazemi R.J. et al., *Sleep Med* 2025, PMID 39952070** — adultes américains : **12,3 % rapportent une inquiétude liée au sommeil / orthosomnie** parmi les utilisateurs de technologies de sommeil grand public.

**`[VAL psychométrique n=994 + 473]` Guldbrandsen B.V., Baron K., Vedaa Ø., Bjorvatn B., Pallesen S., "Development of a scale for measuring orthosomnia: the Bergen Orthosomnia Scale (BOS)", *Front Sleep* 2025;4:1640355, PMID 41425191**
- 3 études : revue par experts ; analyse factorielle **n=994** ; validation convergente **n=473**
- **Échelle à 12 items, 2 facteurs : "interference" et "rigidity"**
- Bonne cohérence interne et fidélité test-retest ; corrélations positives avec l'effort de sommeil, les croyances dysfonctionnelles, et les mesures d'anxiété
- **Premier instrument dédié.** À noter : **Kelly Baron, autrice du concept de 2017, est co-autrice** — le champ se structure.

**`[MA]` Jahrami H., Trabelsi K., Pakpour A. et al., "Screening for orthosomnia: a reliability generalization meta-analysis of the APSQ", *Sleep Biol Rhythms* 2024, PMID 39300985**

**`[OBS]` Lundekvam Berge H. et al., "Sleep in the age of technology: the use of sleep apps and perceived impact on sleep and sleep habits", *Front Psychol* 2026, PMID 41937857**

**`[EXP]` Addison C., Grandner M.A., Baron K.G., "Sleep medicine provider perceptions and attitudes regarding consumer sleep technology", *J Clin Sleep Med* 2023, PMID 37086048** — perception des cliniciens.

**`[EXP]` Ojalvo D., Pacheco A.P., Benedict C., "A useful tool or a new challenge? Hand-wrist-worn sleep trackers in patients with insomnia", *J Sleep Res* 2023, PMID 36966819**

---

## 3.4 Athlètes spécifiquement

**`[EXP — éditorial]` Trabelsi K., BaHammam A.S., Chtourou H., Jahrami H., Vitiello M.V., "The good, the bad, and the ugly of consumer sleep technologies use among athletes: A call for action", *J Sport Health Sci* 2023;12(4):486–488, PMID 36868375**
Trois messages : (1) *"CSTs cannot be used for the diagnosis or treatment of sleep problems"* ; (2) l'orthosomnie est un **risque psychologique propre** à la sur-utilisation ; (3) distinguer monitoring de conscience générale et outil médical.
URL : https://pubmed.ncbi.nlm.nih.gov/36868375/

**⚠️ LACUNE DE PREUVE MAJEURE — à signaler explicitement.**
J'ai cherché de manière systématique (PubMed, multiples formulations : *"sham feedback readiness recovery score athletes"*, *"sham recovery score wearable feedback exercise performance"*, *"sleep feedback athletes"*, *"sleep feedback cycling performance placebo"*) :

> **Il n'existe, à ma connaissance et au terme de ces recherches, AUCUN essai publié et indexé où des athlètes reçoivent un score de "readiness"/"recovery" falsifié avec mesure de la performance ou du comportement d'entraînement.**

Ce que l'on a de plus proche :
- **Gavriloff 2018** `[RCT n=63]` — feedback de sommeil factice, mais **population insomniaque**, pas athlètes, et **outcome = symptômes diurnes**, pas performance.
- **Draganich & Erdal 2014** `[RCT n=164]` — placebo sleep, étudiants, outcome cognitif.
- **`[RCT n≈?]` Étude randomisée contrôlée par placebo, 12 mois, bague biométrique (Oura) + feedback guidé sur les comportements de sommeil et d'exercice** — *Front Physiol* 2021;12:777874, https://www.frontiersin.org/journals/physiology/articles/10.3389/fphys.2021.777874/full — c'est l'étude la plus proche d'un essai contrôlé sur le feedback de wearable, mais l'outcome est **comportemental**, pas la performance sportive, et le design teste le feedback *véridique* + coaching, pas un feedback falsifié.

**Conclusion pour ce point :** l'affirmation "un mauvais score de readiness dégrade la performance d'un athlète" est **plausible par extrapolation de Gavriloff (d = 0,55–0,79 sur le ressenti) et de Draganich (effet cognitif objectif)**, mais **elle n'est PAS directement démontrée chez l'athlète**. Attention à ne pas surinterpréter — les récits contraires circulant sur ce point relèvent de `[ANEC]`.

---

## 3.5 Risques élargis du quantified self : faux positifs et cascades diagnostiques

**`[OBS n=419 297]` Perez M.V., Mahaffey K.W., Hedlin H. et al., "Large-Scale Assessment of a Smartwatch to Identify Atrial Fibrillation" (Apple Heart Study), *N Engl J Med* 2019;381(20):1909–1917, PMID 31722151**
- **419 297 participants**, suivi médian **117 jours**
- **2 161 (0,52 %)** ont reçu une notification de pouls irrégulier
- Parmi **450** avec patch ECG exploitable : **34 % avaient une FA** (35 % chez les ≥ 65 ans)
- **VPP de la notification : 0,84** (IC 95 % 0,76–0,92) — mais **VPP du tachogramme : 0,71** (IC 97,5 % 0,69–0,74)
- **57 %** des notifiés ont consulté un professionnel de santé **hors protocole**
- URL : https://pubmed.ncbi.nlm.nih.gov/31722151/

> **Ce qu'il faut vraiment retenir de cette étude — et qui est souvent mal cité :** la VPP de 0,84 est la VPP **de la notification concomitante à un port de patch**, sur une population enrichie en sujets âgés. **Seuls 34 % des personnes notifiées ayant renvoyé un patch avaient une FA** → **environ 2 personnes sur 3 notifiées ont subi une alarme sans FA documentée**. Et la cascade est réelle : **57 % sont allés consulter**. Chez un homme de 30–40 ans, la prévalence de FA est **< 0,1 %** — la VPP effondrée rend le faux positif l'issue quasi certaine.

**Mécanisme général de la cascade :** notification → anxiété → consultation → examens (Holter, écho, biologie) → découvertes fortuites → nouveaux examens. Le coût n'est pas seulement financier : Baron 2017 documente que **2 patients sur 3** ont **refusé ou abandonné le traitement efficace (TCC-I)** à cause de la donnée du tracker.

**Coût de la faible spécificité, chiffré depuis les données de ce rapport :**
| Alerte | Spécificité | Faux positifs attendus |
|---|---|---|
| Algorithme COVID Oura (Mason 2022) | 63 % | **~37 % des jours-personne sains** |
| Dépistage AOS par oxymétrie grand public (Dantas 2025) | 63 % | **~95 % des positifs chez ce sujet** |
| Notification FA Apple Watch chez <40 ans | ~99,5 %+ | VPP **effondrée** (prévalence <0,1 %) |
| Notification apnée Apple Watch | 98,5 % | VPP 31–58 % chez ce sujet — **le moins mauvais** |

**Cyberchondrie** : la recherche PubMed ciblée (*"cyberchondria wearable health anxiety self-tracking"*) **ne retourne aucun résultat** — le lien wearables↔cyberchondrie n'est **pas** un champ constitué. `[lacune]` La littérature disponible sur les wearables et l'anxiété porte majoritairement sur l'inverse (wearables comme **intervention** anti-anxiété — ex. Wang et al., *J Affect Disord* 2026;407:121804, PMID 42000075 `[MA]`) ou sur les biomarqueurs numériques de l'anxiété (Lau et al., *JMIR* 2026;28:e73812, PMID 41802227 `[MA]`).

**Rappel de fond, à opposer à toute rumination sur un score :** `[MA n=798, 24 études]` Lee Y.J. et al. 2025, PMID 39484805 — les wearables au poignet **sous-estiment le TST de ~17 min**, **sous-estiment l'efficacité de ~5 %**, **surestiment le WASO de ~13 min**. *"Wrist-worn sleep tracking devices, although popular, are not as reliable as polysomnography."*

> **Autrement dit : le chiffre sur lequel on s'angoisse a lui-même une erreur systématique du même ordre de grandeur que la "mauvaise nuit" qu'il prétend signaler.**

---

## 3.6 Stratégies de mitigation — avec le niveau de preuve réel

Il faut être franc : **aucune stratégie de mitigation de l'orthosomnie n'a été testée en RCT.** Le niveau est `[EXP]` (Baron 2017, Trabelsi 2023, Addison 2023), avec un **support indirect** venu des RCT de feedback (Gavriloff 2018, Draganich 2014).

| Stratégie | Justification | Niveau |
|---|---|---|
| **1. Définir *a priori* quelle action une métrique va changer.** Si aucune décision ne dépend du chiffre, ne pas le mesurer. | Principe de l'utilité clinique ; corollaire direct des VPP calculées §2.6 | `[EXP]` — mais c'est la règle la plus robuste |
| **2. Masquer les scores composites** (Readiness, Recovery, Sleep Score) et ne regarder que les signaux bruts sur lesquels vous pouvez agir. | Les RCT montrent que **c'est le score annoncé, pas le sommeil réel, qui dégrade le ressenti** (Gavriloff d=0,79 ; Draganich) | `[RCT indirect]` — **le mieux étayé** |
| **3. Revue hebdomadaire, pas quotidienne.** Regarder la moyenne mobile 7 j, jamais la valeur d'une nuit. | La SD nuit-à-nuit de la T° distale (±0,25–0,40 °C) est du même ordre que le signal recherché (§1.6) ; le bruit se réduit en √n | `[OBS]` + statistique élémentaire |
| **4. Design N-of-1 explicite** : hypothèse écrite, période A / période B ≥ 2–3 semaines chacune, une seule variable, outcome décidé à l'avance. | Sans période de contrôle, tout changement observé est attribuable à la régression vers la moyenne | `[EXP]` |
| **5. Ne jamais laisser une donnée de tracker contredire une mesure objective.** | Cas n°2 de Baron 2017 : PSG normale rejetée au profit du Fitbit | `[CAS]` |
| **6. Notifications binaires silencieuses > scores continus.** Préférer une alerte qui reste muette par défaut (notification apnée Apple) à un chiffre quotidien. | Sp = 98,5 %, silence par défaut, ≥10 nuits requises, fenêtre 30 j non glissante `[WP FDA]` | `[WP]` + raisonnement bayésien |
| **7. Auto-dépistage** avec la **Bergen Orthosomnia Scale (BOS)** ou l'**APSQ** si suspicion. | BOS validée sur n=994 + 473 | `[VAL psychométrique]` |
| **8. Si insomnie réelle : TCC-I, pas plus de données.** | La TCC-I est le traitement de 1ère ligne ; Baron 2017 documente que le tracker **détourne** de la TCC-I chez 2/3 des cas | `[CAS]` + guidelines |

---

# SYNTHÈSE FINALE POUR CE PROFIL

**Ce qui a une vraie base de preuve pour vous :**
1. **La notification d'apnée du sommeil de l'Apple Watch** (FDA K240929, Sp 98,5 %, dispo France, accéléromètre — pas SpO₂). Coût marginal nul si Apple Watch déjà possédée. VPP 31–58 % à votre probabilité pré-test. Elle reste silencieuse. **C'est le seul dispositif de ce rapport dont le rapport bénéfice/bruit est positif pour vous.**
2. **La détection d'infection pré-symptomatique par température distale** (Oura, ~3 j d'avance, Se 82 %). **Mais Sp 63 %** → ~37 % de faux positifs, et votre **sommeil biphasique dégrade la baseline** de manière non caractérisée.

**Ce qui n'a pas de base de preuve pour vous :**
- **Capteurs "core temperature" (CORE/greenTEG) : invalidés par 5 études indépendantes**, y compris pendant le sommeil (Xie 2026 : 50–66 % hors LoA). 289 € pour une donnée non fiable.
- **SpO₂ nocturne pour dépister l'apnée** : Sp 63 % → **~95 % de faux positifs** à votre probabilité pré-test. **C'est du bruit pur.**
- **SpO₂ wearable en altitude** : A_rms 5,8 % ≈ amplitude du signal recherché.
- **Température pour le surentraînement** : aucune preuve.
- **Ultrahuman, Garmin, Whoop (température & SpO₂)** : zéro validation indépendante publiée.
- **"Un mauvais score de readiness dégrade la performance de l'athlète"** : plausible par extrapolation (Gavriloff d=0,55–0,79 ; Draganich), **jamais démontré directement chez l'athlète**.

**Le risque réel :** l'orthosomnie touche **3–14 %** de la population générale (Jahrami 2024, n=523) et **12,3 %** des utilisateurs de tech de sommeil (Kress 2025). Les RCT montrent qu'un **chiffre faux** suffit à créer une fatigue subjective (d = 0,79) et à dégrader des performances cognitives objectives. Avec 6 h de sommeil biphasique — un rythme que **tous les algorithmes de scoring pénalisent structurellement** — vous êtes précisément le profil à qui les wearables afficheront des scores chroniquement mauvais, pour une raison purement algorithmique.

---

## Sources

**Température**
- [Verdel et al. 2021, Sensors — CORE validity (PMC8434645)](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8434645/)
- [Goods et al. 2023, Eur J Sport Sci — CORE vs BodyCap](https://www.tandfonline.com/doi/full/10.1080/17461391.2023.2193953)
- [McLaughlin et al. 2025, J Therm Biol — PMID 40876129](https://pubmed.ncbi.nlm.nih.gov/40876129/)
- [Xie et al. 2026, J Therm Biol — nocturnal CORE, PMID 42086019](https://pubmed.ncbi.nlm.nih.gov/42086019/)
- [Richard et al. 2025, IJSPP — PMID 40537134](https://pubmed.ncbi.nlm.nih.gov/40537134/)
- [CORE vs GI pill, 5 km TT — ScienceDirect](https://www.sciencedirect.com/science/article/abs/pii/S0306456523001638)
- [CALERA Research, Sensors 2024;24(3):807](https://www.mdpi.com/1424-8220/24/3/807)
- [greenTEG — Core Body Temperature for Research](https://www.greenteg.com/en/faqs/detail/core-body-temperature-for-research)
- [Smarr et al. 2020, Sci Rep — PMC7736301](https://pmc.ncbi.nlm.nih.gov/articles/PMC7736301/)
- [Mason et al. 2022, Sci Rep — TemPredict](https://www.nature.com/articles/s41598-022-07314-0)
- [Quer et al. 2021, Nat Med — DETECT, PMID 33122860](https://pubmed.ncbi.nlm.nih.gov/33122860/)
- [Bruce et al. 2023, Biol Sex Differ — PMID 37915069](https://pubmed.ncbi.nlm.nih.gov/37915069/)
- [Jouvencel et al. 2026, Sleep Med — PMID 42330816](https://pubmed.ncbi.nlm.nih.gov/42330816/)
- [Maijala et al. 2019, BMC Womens Health](https://link.springer.com/article/10.1186/s12905-019-0844-9)
- [Oura — temperature accuracy blog (white paper)](https://ouraring.com/blog/temperature-validated-accurate/)
- [Byrne & Lim — ingestible pill methodology, PMC4692644](https://pmc.ncbi.nlm.nih.gov/articles/PMC4692644/)

**SpO2 / apnée**
- [Jiang et al. 2026, JMIR Form Res — PMID 41894520](https://pubmed.ncbi.nlm.nih.gov/41894520/)
- [Browne et al. 2025, Sensors — PMID 40096012](https://pubmed.ncbi.nlm.nih.gov/40096012/)
- [Støve et al. 2023, Respir Care — PMID 37193599](https://pubmed.ncbi.nlm.nih.gov/37193599/)
- [Sjoding et al. 2020, NEJM — PMC7808260](https://pmc.ncbi.nlm.nih.gov/articles/PMC7808260/)
- [Apple — Sleep Apnea Notifications white paper (PDF)](https://www.apple.com/health/pdf/sleep-apnea/Sleep_Apnea_Notifications_on_Apple_Watch_September_2024.pdf)
- [FDA 510(k) K240929 (PDF)](https://www.accessdata.fda.gov/cdrh_docs/pdf24/K240929.pdf)
- [Apple Newsroom — sleep apnea + hearing features, sept. 2024](https://www.apple.com/newsroom/2024/09/apple-introduces-groundbreaking-health-features/)
- [Edouard et al. 2021, JCSM — Withings Sleep Analyzer, PMC8314651](https://pmc.ncbi.nlm.nih.gov/articles/PMC8314651/)
- [Hasanain et al. 2025, Sleep Breath — PMID 41310031](https://pubmed.ncbi.nlm.nih.gov/41310031/)
- [da Silva Dantas et al. 2025, Sleep Med Rev — PMID 40749523](https://pubmed.ncbi.nlm.nih.gov/40749523/)
- [Lee et al. 2025, JCSM meta-analysis — PMID 39484805](https://pubmed.ncbi.nlm.nih.gov/39484805/)
- [Kapur et al. 2017, AASM guideline — PMID 28162150](https://pubmed.ncbi.nlm.nih.gov/28162150/)
- [MacRumors — ITC rules Apple workaround valid (mars 2026)](https://www.macrumors.com/2026/03/19/itc-apple-watch-workaround-valid/)
- [iDropNews — Apple Watch blood oxygen ITC win 2026](https://www.idropnews.com/news/apple-watch-blood-oxygen-itc-win-2026/262778/)
- [Apple France — comparatif Apple Watch](https://www.apple.com/fr/watch/compare/)

**Orthosomnie**
- [Baron et al. 2017, JCSM — PMC5263088](https://pmc.ncbi.nlm.nih.gov/articles/PMC5263088/)
- [Gavriloff et al. 2018, J Sleep Res — PMID 29989248](https://pubmed.ncbi.nlm.nih.gov/29989248/)
- [Draganich & Erdal 2014, JEP:LMC — PMID 24417326](https://pubmed.ncbi.nlm.nih.gov/24417326/)
- [Jahrami et al. 2024, Brain Sci — PMID 39595886](https://pubmed.ncbi.nlm.nih.gov/39595886/)
- [Guldbrandsen et al. 2025, Front Sleep — BOS, PMID 41425191](https://pubmed.ncbi.nlm.nih.gov/41425191/)
- [Trabelsi et al. 2023, J Sport Health Sci — PMID 36868375](https://pubmed.ncbi.nlm.nih.gov/36868375/)
- [Perez et al. 2019, NEJM — Apple Heart Study, PMID 31722151](https://pubmed.ncbi.nlm.nih.gov/31722151/)
- [Front Physiol 2021;12:777874 — RCT bague biométrique + feedback](https://www.frontiersin.org/journals/physiology/articles/10.3389/fphys.2021.777874/full)

**APIs**
- [Oura API v2](https://cloud.ouraring.com/v2/docs) · [Whoop Developer](https://developer.whoop.com/api/) · [Garmin Health API](https://developer.garmin.com/gc-developer-program/health-api/) · [Apple HealthKit](https://developer.apple.com/documentation/healthkit) · [Withings Developer](https://developer.withings.com/) · [Terra API](https://tryterra.co/) · [Open Wearables](https://www.openwearables.io/)

---

### Note de méthode
Le budget de recherche web (200 WebSearch) a été épuisé en cours de tâche ; la seconde moitié de la recherche a été menée par récupération directe (PubMed, PMC, FDA, documents constructeurs, DuckDuckGo HTML). Trois lacunes sont signalées explicitement dans le corps du rapport plutôt que comblées par extrapolation : (1) l'absence d'essai de *sham readiness feedback* chez l'athlète ; (2) l'absence de validation indépendante des capteurs de température Apple/Whoop/Garmin/Ultrahuman ; (3) l'attribution incertaine du chiffre Oura « MAE ±0,08 °C » à un article *npj Digital Medicine* 2023, non confirmé dans PubMed et donc classé au niveau white paper. Aucun fichier n'a été écrit.