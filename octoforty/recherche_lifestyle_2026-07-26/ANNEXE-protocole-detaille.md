# Protocole nuit — corrections appliquées

*Établi le 2026-07-26 à partir du corpus `recherche_lifestyle_2026-07-26/`. Écrit pour la variante v9-ter (la préférée), mais les corrections 1 à 9 valent quelle que soit la variante retenue.*

---

## 0. La correction la plus importante : l'usage de la lampe de luminothérapie

Tu utilises l'appareil au réveil **et** pendant la session nocturne. **Le premier usage est correct, le second est le plus coûteux du protocole** — et il annule le premier.

### Le mécanisme, vérifié

La courbe de réponse de phase à la lumière bascule **au minimum de température corporelle centrale (CBTmin)** :

- lumière **avant** le CBTmin → **retard de phase** (l'horloge est repoussée, tu t'endors plus tard) ;
- lumière **après** le CBTmin → **avance de phase** (l'horloge avance, tu t'endors plus tôt).

C'est le résultat de Khalsa, Jewett, Cajochen & Czeisler 2003 (*J Physiol* 549:945-952, n=21, protocole en routine constante) : une impulsion lumineuse centrée légèrement **avant** le minimum thermique retarde le système circadien, la même impulsion légèrement **après** l'avance.

En v9-ter, ton CBTmin est estimé autour de **03:30-04:30**. Donc :

| Moment | Position vs CBTmin | Effet de 10 000 lux | Verdict |
|---|---|---|---|
| Lever n°1, 01:00 | ~3 h **avant** | Retard de phase **maximal** | ❌ **À supprimer** |
| Session 01:00-04:00 | **avant** (quasi intégralement) | Retard de phase | ❌ **À supprimer** |
| Lever définitif, 06:00 | ~2 h **après** | **Avance de phase** | ✅ **À garder et à renforcer** |

Autrement dit : chaque nuit, la lampe utilisée à 01:00 repousse ton horloge, ce qui rend l'endormissement de 21:00 mécaniquement plus difficile — puis la même lampe à 06:00 tente de la ramener. **Tu fais travailler l'appareil contre lui-même**, et la moitié « retard » est administrée pendant trois heures contre dix minutes pour la moitié « avance ».

### Pourquoi une lumière faible ne suffit pas non plus

Zeitzer, Dijk, Kronauer, Brown & Czeisler 2000 (*J Physiol*, n=23) : la relation dose-réponse est **logistique, pas linéaire**. La moitié de l'effet de retard maximal obtenu avec ~9 000 lux est déjà atteinte avec **~100 lux** — c'est-à-dire un simple éclairage de pièce, un peu plus de 1 % de la dose. La suppression de mélatonine suit la même courbe.

**Conséquence pratique : la cible n'est pas « pas de lampe », c'est « ≤50 lux ».** En dessous de 50 lux, la suppression de mélatonine reste négligeable (<10 %). Entre 50 et 100 lux, tu es déjà à mi-course du dommage maximal. C'est un seuil beaucoup plus bas que ce qu'on imagine intuitivement : une lampe de bureau classique dépasse largement 100 lux au niveau des yeux.

### Ce que ça donne concrètement

**Pendant la session nocturne 01:00-04:00 :**
- Lampe de luminothérapie **éteinte**, rangée hors de la pièce si nécessaire.
- Éclairage indirect uniquement, ambre ou rouge, température de couleur <2700 K, dirigé vers un mur ou le plafond — jamais dans le champ visuel direct.
- Écran en mode sombre, luminosité au minimum utilisable, filtre chaud actif.
- Aucun plafonnier.
- Objectif : **≤50 lux au niveau des yeux**. Si tu veux vérifier plutôt que d'estimer, n'importe quelle app de luxmètre sur téléphone donne un ordre de grandeur suffisant pour ce seuil.

**Au lever définitif de 06:00 :**
- Lampe **10 000 lux, 20 à 30 minutes**, immédiatement au lever, dans le champ visuel sans fixer directement.
- C'est ici que l'appareil sert réellement : il avance ta phase, consolide le coucher de 21:00, et dissipe l'inertie du réveil.
- La durée compte : les protocoles standards sont de 20-30 minutes. Trois ou quatre minutes, comme on le lit parfois dans les routines de biohackers, est probablement sous-dosé.
- En hiver, avec piscine couverte et lever avant l'aube, c'est aussi ta principale source de lumière de la journée — raison de plus pour ne pas l'écourter.

---

## 1 à 9 — Les autres corrections à coût nul

### 1. Phase 1 allongée à 4h30

**21:00 → 01:30** au lieu de 21:00 → 01:00.

Quatre heures représentent 2,7 cycles de sommeil : tu te réveilles avec une probabilité élevée d'être en sommeil profond, donc avec l'inertie maximale — jusqu'à une trentaine de minutes de rendement dégradé, c'est-à-dire une session nocturne qui démarre amputée. 4h30 fait trois cycles complets **et** ajoute 30 minutes de sommeil.

Réserve honnête : le cycle de 90 minutes est une moyenne de population, avec ±20 minutes de variance individuelle. Cette correction est classée modérée-spéculative, contrairement aux autres.

### 2. Suppression du café de 01:00

Avec un coucher à 04:00, un café pris à 01:00 laisse environ **70 % de la dose encore active** au moment de te rendormir. La règle issue de la revue Gardiner 2023 (*Sleep Med Rev*, 24 études) est de 8,8 heures avant le sommeil ; un essai contrôlé de 2025 admet 100 mg jusqu'à 4 heures avant le coucher.

Ton créneau de 3 heures n'est conforme à aucune des deux. Si tu ne peux pas t'en passer : **100 mg maximum, pris immédiatement au réveil de 01:00**, jamais plus tard dans la session.

Corollaire côté journée : dernier café diurne au moins 8,8 heures avant 21:00, soit **avant 12:00**.

### 3. Obscurité totale pendant la phase 2

Masque ou occultants, 0 lux, sur le créneau 04:00-06:00. C'est la phase qui porte ton sommeil paradoxal, celle où le déficit est attendu.

### 4. Douche chaude 90 minutes avant le coucher

**19:30 pour un coucher à 21:00.** Eau à 40-42,5 °C, une dizaine de minutes. Haghayegh 2019 (*Sleep Med Rev*, méta-analyse de 17 études) : latence d'endormissement réduite de **36 %**, avec un optimum précisément à 90 minutes avant le coucher.

C'est la correction au meilleur rapport effet/effort de la liste, et elle attaque directement le point faible d'un coucher à 21:00 : s'endormir alors que la pression de sommeil n'est pas encore maximale.

### 5. Chambre à 18-19 °C

Le froid favorise le sommeil profond.

### 6. Protocole de rendormissement — le maillon fragile du système

Se rendormir à 04:00 après trois heures de travail est ce qui peut faire basculer silencieusement le protocole de 6 h à 5 h de sommeil. À traiter comme une procédure, pas comme une intention :

- arrêt strict du travail **30 minutes avant** la phase 2, soit 03:30 ;
- écrans éteints, extinction progressive des dernières lumières sur les 15 dernières minutes ;
- **noter par écrit où tu en es et quelle est la prochaine action** — une tâche laissée inachevée est un antagoniste puissant de l'endormissement (effet Zeigarnik), et l'écrire suffit à le désamorcer ;
- pas de grand volume de liquide, pas d'exercice ;
- si l'endormissement échoue au-delà de 20 minutes : sortir du lit, lumière très basse, activité monotone, retour au lit à la somnolence. C'est le contrôle du stimulus standard en TCC de l'insomnie — rester au lit à essayer est ce qui installe l'insomnie durable.

### 7. Le dîner remplace toute nutrition nocturne

**Un dîner protéiné à 19:00-19:30 : 40-45 g de protéines**, sources végétales mélangées, au moins 2,5 g de leucine.

Trommelen 2023 (*Cell Rep Med*, quadruple traceur isotopique) montre que la réponse anabolique à une grosse dose est **plus ample et plus prolongée, au-delà de 12 heures**, avec une oxydation des acides aminés négligeable. Il n'y a donc **aucune raison anabolique de manger à 01:00**.

Et surtout, **pas de glucides pendant la session nocturne** : en désalignement circadien, la même prise alimentaire produit une aire sous courbe de glucose et d'insuline plus élevée et une dépense énergétique plus basse (Kubicki 2026, chambre calorimétrique). Si la faim gêne réellement : 20-25 g de protéine seule.

### 8. Le sport au lever de 01:00 — validé, avec une réserve sur la lumière

*Révisé le 2026-07-26 (v2) : le sport est placé **après la phase 2**, au lever de 06:00 — pas au lever de 01:00. Pas de phase 2 (soir de sortie) → pas de sport ce jour-là. Type de sport libre.*

**C'est le meilleur placement possible, et de loin.** Youngstedt, Elliott & Kripke 2019 (*J Physiol* 597(8), n=99, 1 h de tapis roulant modéré sur 3 jours consécutifs, à huit heures du nycthémère) ont établi la courbe de réponse de phase à l'exercice : gros retards entre 19:00 et 22:00, **grosses avances à 07:00** et entre 13:00 et 16:00, et un effet quasi nul à 01:00 (−0,3 h) comme à 04:00 (−0,1 h).

Autrement dit, à 01:00 l'exercice était simplement neutre. **À 06:00-07:00, il avance activement ta phase** — il consolide ton coucher de 21:00 au lieu de le subir.

**Le protocole devient auto-renforçant.** C'est le vrai gain de ce changement : à 06:00, la lampe et le sport poussent désormais dans le **même sens**, tous deux en zone d'avance de phase. Là où l'organisation précédente t'imposait une lampe proscrite à 01:00 et un exercice neutre, tu as maintenant deux synchroniseurs alignés qui verrouillent l'ancre de 21:00. Plus rien ne travaille contre le reste.

**La séquence du lever :**

| Heure | Action | Fonction |
|---|---|---|
| 06:00 | Lever, **lampe 10 000 lux 20-30 min** | Dissipe l'inertie **et** avance la phase |
| ~06:30 | Séance de sport | Avance la phase, et l'inertie est déjà dissipée |
| ~07:30 | Repas post-séance | Voir §9 |
| 08:00 | Journée normale | — |

Le bloc 06:00-08:00, jusqu'ici « à allouer », a désormais une fonction claire. Et la lampe résout au passage le problème d'inertie que posait un sport immédiatement au réveil : c'est exactement l'outil fait pour ça, et il est ici pleinement autorisé.

**Le réveil de 06:00 est aussi meilleur que celui de 01:00.** Deux heures de sommeil représentent environ 1,3 cycle : tu sors probablement de sommeil léger ou paradoxal. Le réveil de 01:00, après 4 h, tombe en revanche à 2,7 cycles, avec une probabilité élevée d'être en sommeil profond — c'est ce qui justifie toujours la correction n°1 (phase 1 allongée à 4h30).

**Sur le type de sport, aucune contrainte.** À titre d'information et non de règle : sous restriction de sommeil, c'est l'habileté technique fine qui se dégrade le plus (−20,9 %), loin devant l'endurance (−5,55 %) et la force maximale (−2,85 %). Si une séance technique se passe mal un jour, tu sais où chercher.

**La conséquence à surveiller : le volume d'entraînement.** Avec une seule fenêtre de sport par jour, conditionnée à la phase 2, tu passes mécaniquement de 9 séances par semaine à 5 ou 7 selon tes sorties. Ce n'est pas neutre : le corpus établit que ton volume d'entraînement élevé est précisément ce qui te **protégeait** le mieux de la restriction de sommeil — l'exercice intense annule intégralement l'effet de la restriction sur la synthèse protéique musculaire (Saner 2020, 1,61 vs 1,53 en contrôle contre 1,24 en restriction seule). Si tu veux conserver le volume, il faudra une seconde fenêtre dans la journée ; sinon, c'est un arbitrage assumé.

### 8bis. Musculation le soir — à éviter

Deux raisons convergentes. D'une part, les performances réalisées l'après-midi et le soir sont systématiquement dégradées par la restriction de sommeil, celles du matin largement épargnées. D'autre part, sur 9 nuits à 5 h, Knowles 2022 mesure un tonnage **inchangé (moins de 1 % d'écart, donc totalement invisible)** alors que la vitesse concentrique chute jusqu'à **−15 %**, le cortisol monte de **+42 %** et la détresse d'entraînement de **+84 %**.

Autrement dit : si tu ne suis que les charges soulevées, tu ne vois rien venir. Tu produis le même volume à vitesse plus basse et sous un stress hormonal nettement plus élevé — la définition d'un volume coûteux et improductif.

Corollaire de pilotage : **arrêter chaque série à −20 % de perte de vitesse**. C'est un garde-fou auto-ajustant, qui adapte automatiquement le volume à ton état réel du jour.

### 9. Nutrition autour de la séance de 06:30

*Révisé le 2026-07-26 (v2) : avec le sport déplacé après la phase 2, la règle « rien à 01:00 » redevient pleinement valable — il n'y a plus d'entraînement à cette heure.*

**Rien à 01:00.** La session nocturne est du travail, pas de l'effort physique : aucune raison anabolique de manger, et l'argument contre les glucides tient à plein — en désalignement circadien, la même prise produit une glycémie et une insulinémie plus hautes pour une dépense énergétique plus basse (Kubicki 2026, chambre calorimétrique). Si la faim gêne réellement, 20-25 g de protéine seule.

**Le point d'attention : tu t'entraînes à jeun depuis environ 11 heures.** Dîner à 19:30, séance à 06:30. Pour un profil de 65 kg en prise de masse, c'est le vrai sujet nutritionnel de cette organisation.

Deux façons de le traiter, au choix :

- **Ne rien changer avant, et charger juste après.** Le dîner de 40-45 g de protéines couvre l'organisme au-delà de 12 heures (Trommelen 2023, quadruple traceur isotopique), donc tu n'es pas à découvert sur le plan protéique. Il suffit alors d'un vrai repas post-séance vers 07:30, protéines **et** glucides cette fois — à 07:30 tu es en phase biologique de matin, l'objection circadienne aux glucides ne s'applique plus.
- **Prendre quelque chose au lever de 06:00**, si l'entraînement à jeun ne te réussit pas. Dans ce cas, plutôt liquide et léger, pour ne pas t'entraîner sur un estomac plein.

La première option est la plus simple et la mieux étayée. Commence par là.

---

## 10. Régularité — la condition qui décide de tout

L'indice de régularité du sommeil prédit la mortalité **mieux que la durée** : −20 à −48 % de mortalité toutes causes pour les quintiles supérieurs (Windred 2024, plus de 10 millions d'heures d'actigraphie, n=60 977). Et à l'inverse, le 5e percentile de régularité contre la médiane donne un risque relatif de 1,53 (Cribb 2023, *eLife*, UK Biobank).

C'est le seul axe sur lequel ce protocole peut être **supérieur** à une vie normale — et c'est aussi ce qu'un week-end de rattrapage détruit intégralement. Un biphasique en semaine suivi d'un rattrapage monophasique le week-end produit exactement le profil du 5e percentile : la dette **et** l'irrégularité maximale, le pire des deux mondes.

Donc : **7 jours sur 7**, ou à défaut deux nuits consolidées **fixes** (vendredi et samedi, 21:00-06:30), jamais un rattrapage opportuniste au gré des circonstances.

### La solution retenue : ancre fixe, deuxième bloc optionnel

*Ajouté le 2026-07-26 — c'est la structure que Nicolas a choisie, et elle est meilleure que les deux options ci-dessus.*

La phase 1 reste **strictement fixe à 21:00-01:00, sept jours sur sept**, y compris le week-end. C'est au lever de 01:00 que se prend la décision de sortir ou non. Si tu sors, tu sautes la phase 2 de 04:00-06:00 et tu rattrapes en sieste dans la journée.

**Cette structure préserve l'essentiel de la régularité**, parce que l'indice de régularité mesure la probabilité d'être dans le même état à la même heure d'un jour à l'autre : un coucher et un lever identiques tous les jours de l'année maintiennent l'ancre, et seul le second bloc varie. C'est très différent d'un rattrapage opportuniste, qui déplace l'ancre elle-même — le schéma du 5e percentile, celui qui donne un risque relatif de 1,53.

Deux conditions pour que ça tienne :

- **La sieste de rattrapage doit être une vraie sieste** : 90 à 120 minutes, terminée **avant 15:00**. Le sommeil paradoxal, qui est précisément ton déficit, ne s'ajoute qu'à partir de la deuxième heure. Éviter la plage 45-75 minutes, qui fait remonter en plein sommeil profond.
- **La décision se prend à 01:00, pas à 21:00.** Ne jamais décaler le coucher de 21:00 « parce que je sors ce soir » — c'est exactement ce qui détruirait l'ancre.

---

## 11. La règle d'arrêt — à fixer maintenant, pas quand tu en auras besoin

Van Dongen 2003 (*SLEEP* 26(2):117-126) est le résultat qui rend ton ressenti inutilisable comme instrument : à 6 h chroniques, la performance objective se dégrade de façon quasi linéaire **sans jamais atteindre de plateau**, pendant que la somnolence ressentie sature. Après 14 jours, les sujets à 6 h avaient les performances d'une nuit blanche complète — et se déclaraient « légèrement somnolents ». La sensation « ça marche très bien » est le produit attendu du régime, pas une information sur son innocuité.

D'où la règle, à écrire avant d'en avoir besoin :

> **Si sur une fenêtre de 3 semaines, deux métriques objectives ou plus dégradent simultanément en tendance — test de vigilance, vitesse de barre à charge fixe, variabilité cardiaque nocturne — le protocole est à revoir, quelle que soit la sensation.**

Signaux d'alerte qui imposent un arrêt immédiat, indépendamment de ce qui précède :

- latence d'endormissement à 21:00 dépassant régulièrement 25-30 minutes (le traitement est l'avance de phase par la lumière du matin, **pas** de se coucher encore plus tôt) ;
- échec répété du rendormissement de 04:00 au-delà de 20 minutes ;
- **multiplication des infections respiratoires** — c'est le risque le plus concret et le plus coûteux : à 5-6 h de sommeil, le risque de rhume est multiplié par 4,2 (Prather 2015). Le vrai coût du protocole n'est pas −2,85 % de force maximale, c'est de perdre deux semaines d'entraînement.

---

## Ce qui reste non appliqué faute de décision

Voir la section « décisions » — quatre points qui ne peuvent pas être tranchés sans arbitrage : la variante retenue, le sort de la natation de 06:30, la sieste, et le total de 6 h contre 7 h.
