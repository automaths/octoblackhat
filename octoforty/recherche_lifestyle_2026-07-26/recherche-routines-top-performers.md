# Recherche routines top performers

*Rapport d'agent récupéré du transcript de la session b357e583 (2026-07-26), perdue au crash.*

J'ai couvert les six axes via une quinzaine de requêtes et des lectures de sources primaires. Voici le rapport complet.

---

# État de l'art 2024–2026 : routines, systèmes de productivité et lifestyle design des top performers

Rapport de recherche web — juillet 2026. Niveaux de preuve utilisés : **[A]** méta-analyses / réplications multi-labos, **[B]** études contrôlées isolées ou données observationnelles massives, **[C]** biographique/anecdotique documenté, **[D]** folklore ou marketing non vérifié.

---

## 1. Science du travail profond et des rythmes ultradiens

### 1.1 Durée optimale des blocs : 90 min n'est pas un chiffre magique, mais la fourchette 50–90 min est robuste

- La théorie des cycles ultradiens (BRAC, ~90 min d'alternance haute énergie / récupération) est **partiellement validée** : des études EEG anciennes trouvent des oscillations de performance, mais avec une forte variabilité individuelle (pics observés entre ~80 et ~96 min selon les personnes et le type de tâche), et certaines études ne trouvent **aucun rythme régulier de 90 min** ([PubMed 7870505](https://pubmed.ncbi.nlm.nih.gov/7870505/), [synthèse critique](https://flow.yattask.app/blog/en/find-your-focus-cycle)). **[B, avec caveat]**
- Données observationnelles DeskTime (2025) : les 10 % de travailleurs les plus productifs alternent **~75 min de travail / ~33 min de pause** (évolution du fameux 52/17 de 2014) ([exoplan](https://exoplan.io/blog/ultradian-rhythms/)). **[B — corrélationnel, pas causal]**
- Pomodoro 25–30 min : un scoping review 2025 trouve des résultats positifs dans 88 % des études examinées, surtout pour **démarrer, lutter contre la procrastination et les environnements distrayants** ; une étude Maastricht 2025 comparant Pomodoro / Flowtime / pauses auto-régulées montre que la **prévisibilité** des pauses aide surtout les profils facilement distraits, mais que Pomodoro peut **casser le flow** sur les tâches profondes ([MDPI Behav. Sci. 2025](https://www.mdpi.com/2076-328X/15/7/861), [PMC12292963](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12292963/)). **[B]**

**Implication concrète pour toi** : tes Pomodoros de 30 min sont excellents pour la prospection (tâche fragmentable, à activation difficile — 250 appels/sem se prêtent parfaitement à des sprints chronométrés). En revanche, pour le travail de conception (produit, code, stratégie), la littérature converge vers des **blocs de 60–90 min sans interruption**, quitte à les composer de 2–3 Pomodoros enchaînés sans pause complète (micro-pause de 2 min debout, sans changer de contexte). Recommandation : **deux régimes distincts dans ton app** — "sprint mode" (30 min, prospection/admin) et "deep mode" (90 min, création) — et tracker les deux séparément.

### 1.2 Plafond de deep work soutenable : ~4 h/jour, convergence remarquable

- Ericsson, Krampe & Tesch-Römer (1993), l'étude des violonistes de Berlin : les meilleurs pratiquaient **~3,5 h/jour de pratique délibérée, en sessions ≤ 90 min**, avec siestes ; au-delà de 4 h, aucun bénéfice, et des données suggèrent que le rendement décroît déjà après 2 h ([résumé Matuschak](https://notes.andymatuschak.org/zEkCRJXM9NYCXxzFoDaNhL), [analyse LessWrong](https://www.lesswrong.com/posts/pWiAuhBmWskgESM4R/how-long-can-people-be-productive-in-time-period)). **[B]** — attention : c'est une étude observationnelle célèbre, pas un RCT, et la revue LessWrong souligne l'absence d'études de haute qualité mesurant directement ce plafond. Le "4 h/jour" est une **convergence d'indices** (Ericsson + G.H. Hardy : « Four hours' creative work a day is about the limit » + enquête IIT années 50 : productivité des chercheurs maximale à 10–20 h/semaine), pas une loi démontrée.
- Données réelles : le travailleur du savoir moyen n'atteint que **2 h 48 de travail productif/jour** et souvent **~1 h de vrai focus** ; 40 % n'ont jamais 30 min consécutives sans interruption ([RescueTime](https://blog.rescuetime.com/work-life-balance-study-2019), [Scrum.org](https://www.scrum.org/resources/blog/8-hour-workday-myth-why-youre-only-productive-28-hours)). **[B]** Donc si tu sécurises 3–4 h de deep work réel/jour, tu es déjà dans le top percentile.

**Implication** : en cumulant CDI + boîte, ton risque n'est pas de manquer d'heures mais de dépasser le budget cognitif quotidien de travail *intense*. Compte un **budget global de ~4 h/jour de travail à pleine concentration tous projets confondus** (le CDI en consomme une partie), le reste devant être du travail "shallow" (appels de routine, admin, emails) qui obéit à d'autres limites.

### 1.3 Task switching et résidu attentionnel

- Sophie Leroy (2009, *Organizational Behavior and Human Decision Processes*) : le **résidu attentionnel** — une partie du cortex reste "accrochée" à la tâche précédente, surtout si elle est **inachevée ou sous pression temporelle** ; performance dégradée sur la tâche suivante ([ResearchGate](https://www.researchgate.net/publication/46489122_Why_is_it_so_Hard_to_do_My_Work_The_Challenge_of_Attention_Residue_when_Switching_Between_Work_Tasks), [synthèse](https://get-alfred.ai/blog/attention-residue)). **[B]**
- Rubinstein, Meyer & Evans (2001) : le coût de bascule + "resumption lag" peut consommer **20–40 % du temps productif** sur du travail complexe ([via Taskcoach](https://taskcoach.ai/blog/kanban-wip-limits-littles-law/)). Le travailleur numérique moyen bascule d'app **~1 200 fois/jour** (~4 h/sem de réorientation) ([Psychology Today](https://www.psychologytoday.com/us/blog/social-instincts/202604/the-habit-you-dont-realize-is-hurting-your-productivity)). **[B]**
- Antidote validé par Leroy elle-même : le **"Ready-to-Resume plan"** — avant de lâcher une tâche inachevée, écrire 1 min où on en est et quelle est la prochaine action. Réduit significativement le résidu. **[B]** Pratique : ajoute un champ "note de reprise" à la fin de chaque Pomodoro interrompu dans ton app.

### 1.4 Fatigue décisionnelle : à manier avec prudence

- L'**ego depletion** (modèle "réservoir de volonté" de Baumeister) est une victime majeure de la crise de réplication : réplication multi-labos (23 labos, 2 141 participants) compatible avec un **effet nul** ([Hogrefe](https://econtent.hogrefe.com/doi/10.1027/1864-9335/a000398), [PMC8134656](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8134656/)). **[A — contre]**
- Mais le phénomène pratique "une longue série de décisions dégrade les suivantes" (juges, médecins) reste observé, et des travaux 2024–2025 suggèrent que l'effet existe sous **manipulations intenses** ([SAGE 2025](https://journals.sagepub.com/doi/10.1177/18344909251386084), [GCBS](https://gc-bs.org/articles/the-depleted-mind-the-science-of-decision-fatigue-and-ego-depletion/)). **[B, contesté]**
- **Conclusion pratique** : ne fonde pas ton système sur "économiser la volonté" (science fragile), mais fonde-le sur la **réduction du nombre de décisions par la routine** (tenues, repas, planning fait la veille) — ce qui marche pour une raison plus solide : l'automaticité des habitudes et l'élimination du coût de switching. Même prescription, meilleure justification.

---

## 2. Systèmes concrets de personnes réelles : documenté vs mythe

### Fondateurs / CEOs

| Personne | Pratique | Statut |
|---|---|---|
| **Sam Altman** | Source primaire ([blog.samaltman.com/productivity](https://blog.samaltman.com/productivity)) : matinées sanctuarisées (« I don't let anyone schedule anything then »), réunions l'après-midi en 15–20 min ou 2 h (jamais 1 h par défaut), listes papier annuelles/mensuelles/quotidiennes réécrites souvent avec étoiles pour l'important, sommeil = facteur n°1 (tracker Emfit, chambre froide/sombre), muscu lourde 3×/sem + un peu de HIIT, jeûne ~15 h/jour, peu de sucre. Principe cardinal : « Productivity in the wrong direction isn't worth anything at all. » | **[C — auto-rapporté mais primaire]** |
| **Elon Musk** | Time-blocking par tranches de 5 min : **largement mythifié**. Il time-blocke agressivement et fait des semaines très longues, mais le "tout en blocs de 5 min" n'est pas rigoureusement documenté et lui-même a nuancé ([ysamphy](https://ysamphy.com/elon-musk-time-blocking/)). Ne pas imiter : son système repose sur des assistants et une tolérance au chaos non transférables. | **[D]** |
| **Naval Ravikant** | « Work like a lion, not a cow » : sprints intenses quand l'inspiration/l'énergie est là, puis vraie récupération ; « un marathon de sprints ». Dénonce les 80–120 h/sem comme du signaling : « Nobody really works 80 to 120 hours a week at high output. » Les outputs sont non-linéaires — c'est la qualité du jugement au sommet de forme qui paie ([sources](https://hardfork.substack.com/p/work-like-a-lion-not-like-a-cow), [Goodreads](https://www.goodreads.com/quotes/9221706-forty-hour-workweeks-are-a-relic-of-the-industrial-age)). | **[C — philosophie cohérente, pas un protocole]** |

### Écrivains / chercheurs prolifiques (Alex Pang, *Rest*, 2016)

Pattern historique remarquablement stable, bien documenté par correspondances et journaux ([Rest](https://www.goodreads.com/book/show/29502354-rest), [deliberate.rest](https://deliberate.rest/?tag=4-hours)) **[C, mais convergent avec Ericsson]** :
- **Darwin** : ~3 sessions de 90 min (7h45–12h), « I've done a good day's work » à midi, puis marches quotidiennes (Sandwalk) — a produit 19 livres.
- **Hemingway, Stephen King, Maya Angelou** : journée d'écriture terminée après ~4 h, tous les jours.
- Point clé de Pang souvent oublié : le repos des grands producteurs était **actif et délibéré** (marche, alpinisme, musique, sieste), pas du scrolling. Et beaucoup s'arrêtaient **au milieu d'une phrase** (Hemingway) pour faciliter la reprise du lendemain — exactement le mécanisme "Ready-to-Resume" de Leroy, découvert empiriquement.
- Le pattern "matin créatif / après-midi physique-social" est le plus répliqué de l'histoire des routines créatives (cf. aussi Mason Currey, *Daily Rituals*).

### Entrepreneurs hybrides (ton cas exact)

Recherche académique (Raffiee & Feng, *Academy of Management Journal*) : les **hybrid entrepreneurs** (lancement en parallèle d'un CDI) ont des taux de survie de leur venture **supérieurs** à ceux qui plongent full-time — sélection de meilleures opportunités, moins de pression financière ([NC State Poole](https://poole.ncsu.edu/thought-leadership/article/how-hybrid-entrepreneurs-balance-a-traditional-job-while-simultaneously-starting-a-new-venture%EF%BF%BC/)). **[B]** Ta configuration n'est pas un pis-aller, c'est statistiquement la voie la plus sûre.

---

## 3. Métriques trackables et pratiques de revue : niveau de preuve

### Ce que la recherche valide le plus fortement

1. **Le monitoring de progrès lui-même** — Harkin et al. 2016, méta-analyse de 138 études, ~20 000 participants : effet moyen-à-fort du suivi de progression sur l'atteinte d'objectifs ; effet renforcé quand le progrès est **enregistré physiquement** et **rapporté publiquement** ([via loggd](https://loggd.life/tools/weekly-review)). **[A]** → Ton app de radar hebdo est en soi une intervention validée. Ajouter un mécanisme de reporting public/accountability (partenaire, communauté) est le levier n°1 restant.
2. **Implementation intentions** (Gollwitzer & Sheeran 2006, méta-analyse, d ≈ 0,65) : formuler « quand [situation], alors [action] » (ex. « lundi 6h30, j'ouvre le CRM et je lance le premier appel »). **[A]** — le plus fort effet documenté en psychologie des objectifs.
3. **Revue hebdomadaire** : la revue GTD n'a pas de RCT dédié, mais ses composants sont validés — la planification hebdo réduit les tâches inachevées et la rumination hors travail (effet Zeigarnik : Masicampo & Baumeister 2011 — *planifier* une tâche inachevée suffit à libérer la mémoire de travail) ([synthèses](https://www.antoinebuteau.com/personal-productivity-and-knowledge-management-series-3-the-weekly-review-is-the-system-and-youre-probably-skipping-it/)). **[B]** Cadence : hebdo > quotidien ou mensuel — 7 jours est le plus petit intervalle où les patterns deviennent visibles.
4. **Streaks** : le monitoring marche (cf. Harkin), mais Lally et al. (2010) montrent que **rater un jour ne casse pas l'automaticité** ; le danger est la rupture consécutive. Règle validée : **"never miss twice"** ([synthèse](https://blog.cohorty.app/the-psychology-of-streaks-why-they-work-and-when-they-backfire/)). **[B]** Design d'app : préférer un compteur "% de jours tenus sur 28 jours glissants" à un streak binaire qui s'effondre à zéro (démotivation documentée après rupture).
5. **WIP limits** : pas de RCT sur le kanban personnel, mais le mécanisme (coût de switching 20–40 %) est solide ; les praticiens convergent vers **2–3 items "en cours" max** ([Atlassian](https://www.atlassian.com/agile/kanban/wip-limits), [Taskcoach/Little's Law](https://taskcoach.ai/blog/kanban-wip-limits-littles-law/)). **[B pour le mécanisme, C pour la pratique]** → Dans ton radar : limite dure de **3 projets actifs/semaine** ; les autres en "backlog" explicite.
6. **OKRs personnels** : aucune preuve académique directe ; ce qui est validé dedans, c'est la spécificité des objectifs (Locke & Latham, goal-setting theory — **[A]**, l'un des résultats les plus répliqués de la psycho des organisations) et le suivi de progrès. Tes KPIs (250 appels/sem, RDV qualif) sont exactement des "objectifs spécifiques + difficiles" au sens de Locke & Latham — garde-les.
7. **Journaling** : preuves modérées ; l'expressive writing (Pennebaker) a des effets bien-être **[B]**, le journaling de gratitude des effets petits-à-moyens **[B]**. Le plus utile pour toi : un **journal de décisions** (prédiction + relecture à 3 mois) — pratique des investisseurs, non testée académiquement **[C]** mais alignée avec la littérature sur la calibration.

### Métriques à ajouter à ton app (par ordre de valeur)

1. **Deep work hours/jour** (blocs "deep mode" ≥ 60 min complétés avec focus ≥ 4/5) — cible 2–4 h, jamais plus de 4–5.
2. **Time-to-first-deep-block** : minutes entre réveil (ou début de dispo) et premier bloc profond. Pas de littérature dédiée, mais proxy direct du pattern "matin sanctuarisé" universel chez les producteurs documentés. **[C mais très actionnable]**
3. **Ratio maker/manager par jour** (Paul Graham, [essai fondateur](https://www.paulgraham.com/makersschedule.html) ; une réunion d'1 h au milieu de l'après-midi = ~4 h d'interruption effective — [synthèse](https://get-alfred.ai/blog/makers-schedule-vs-managers-schedule)). Tracke le **nombre de fragments** de ta journée, pas seulement les heures : 4 h en un bloc ≠ 4 h en 8 morceaux.
4. **Note de reprise remplie ? (oui/non)** sur chaque bloc interrompu — opérationnalise Leroy.
5. **% de jours "never miss twice"** sur les habitudes clés (appels, sport, sommeil).
6. **Score énergie subjectif matin (1–5)** en plus du focus par Pomodoro — 10 secondes, et c'est l'entrée du système de périodisation (§4).
7. **Lead measures vs lag measures** pour la prospection : tu trackes déjà les deux (appels = lead, RDV qualif = lag) ; ajoute le **taux de conversion appels→RDV par créneau horaire** pour trouver tes fenêtres d'appel optimales — et caler la prospection sur tes heures de basse énergie créative (l'appel à froid demande de l'activation, pas de la profondeur).

---

## 4. Gestion de l'énergie vs gestion du temps : périodisation

- **Le concept** : transposer la périodisation sportive (cycles charge/décharge) au travail cognitif. Preuve directe chez les knowledge workers : faible (**[C]**, essais conceptuels — [jamesstuber.com](https://jamesstuber.com/periodization/), [OMD Ventures](https://omdventures.com/essays/periodizationworklife)) ; mais les mécanismes sont validés : la charge cognitive totale d'une journée dégrade l'attention soutenue **du lendemain** ([PMC9982770](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9982770/)) **[B]**, et l'énergie suit un cycle hebdomadaire mesurable avec récupération dépendant du week-end ([Weigelt 2021, J. Organizational Behavior](https://onlinelibrary.wiley.com/doi/full/10.1002/job.2514)) **[B]**.
- **Deload weeks** : en musculation, une semaine de décharge toutes les 4–8 semaines est standard ; un RCT 2024 montre qu'une semaine de deload **ne coûte rien en adaptations** ([PMC10809978](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10809978/)). Transposition cognitive non testée mais raisonnable. **Protocole suggéré** : cycles de 6 semaines — 5 semaines à pleine charge, 1 semaine à ~60 % (pas d'objectif d'appels, maintenance seulement, plus de récupération active). Ton radar hebdo peut l'automatiser (semaine 6 = objectifs réduits automatiquement).
- **Micro-pauses** : méta-analyse PLOS One 2022 (22 études) — les micro-pauses (< 10 min) améliorent significativement le bien-être et réduisent la fatigue ; pour la **performance sur tâches très exigeantes, il faut des pauses plus longues** ; plus la pause est longue, plus le gain de performance est grand ([PLOS One](https://journals.plos.org/plosone/article?id=10.1371%2Fjournal.pone.0272460)). 2–3 min d'activité légère toutes les 30 min réduisent fatigue et inconfort ([revue](https://www.tandfonline.com/doi/full/10.1080/23311916.2022.2026206)). **[A]** → Tes pauses inter-Pomodoro : debout, mouvement, pas d'écran.
- **HRV comme signal précoce** : la suppression de HRV (RMSSD nocturne, moyenne glissante 7 jours vs baseline 60 jours) est associée au stress physiologique et aux marqueurs précoces de surentraînement ; les wearables grand public (Oura, Whoop, Garmin, Apple Watch) sont désormais **validés pour la HRV nocturne** ([PMC12367097](https://pmc.ncbi.nlm.nih.gov/articles/PMC12367097/), [revue MDPI 2026](https://www.mdpi.com/1424-8220/26/1/3), [Wu Tsai Alliance](https://humanperformancealliance.org/playbook/does-heart-rate-variability-detect-overtraining/)). **[B — utile en tendance, pas en valeur absolue quotidienne]** Signaux composites de burnout à surveiller : HRV en baisse sur 7+ jours + FC repos en hausse + latence d'endormissement accrue + chute de motivation subjective. Aucun seul signal ne suffit ; la concordance de 3 oui.
- ⚠️ **Ton sommeil biphasique 6 h** : je dois le signaler car c'est le point le plus discordant de ton système avec la littérature. Le consensus (National Sleep Foundation, panel 2021 ; [ScienceDirect](https://www.sciencedirect.com/science/article/pii/S2352721821000309), [Sleep Foundation](https://www.sleepfoundation.org/how-sleep-works/polyphasic-sleep)) : le biphasique **n'est pas nocif en soi** (la sieste est même le pattern de Churchill, Darwin, et validé par Ericsson chez les violonistes), mais **6 h totales est sous le besoin de ~95 % des adultes**, et la dette chronique dégrade précisément ce que tu optimises (consolidation mémorielle, jugement, HRV) — souvent sans conscience subjective du déficit. Le facteur critique validé est la **durée totale**, pas le découpage. Test objectif : si ta HRV nocturne et ta latence d'endormissement (< 5 min = signe de dette) se dégradent en tendance, c'est le sommeil, pas le planning, qu'il faut ajuster. Sam Altman, dont tu partages le profil d'optimisation, classe le sommeil comme **le** facteur n°1.
- Ton sport quotidien (natation + muscu) est ton meilleur atout : l'exercice est le seul "enhancer" cognitif à preuve de niveau **[A]** (effet sur fonctions exécutives, humeur, sommeil). La natation fait office de récupération active et de "diffuse mode" (les marches de Darwin) — beaucoup rapportent leurs meilleures idées pendant ; garde un moyen de capture d'idées immédiat en sortie de bassin.

---

## 5. Mesure automatique sans friction

| Outil | Type | API/Export | Verdict |
|---|---|---|---|
| **ActivityWatch** ([activitywatch.net](https://activitywatch.net/blog/activitywatch-vs-rescuetime/)) | Open source, 100 % local, macOS/Win/Linux | **API REST locale (localhost:5600), buckets JSON, export complet** — idéal pour alimenter ton app perso par script | **Meilleur choix pour toi** : gratuit, privé, scriptable, watchers fenêtre active + AFK + navigateur |
| **RescueTime** ([comparatif](https://timingapp.com/blog/rescuetime-alternatives/)) | SaaS passif multi-device | API REST correcte, score de productivité auto | Bien mais cloud, abonnement, catégorisation rigide |
| **Rize** ([rize.io](https://rize.io/blog/rize-vs-rescuetime)) | SaaS avec catégorisation IA, notifications de pauses | Export CSV, intégration calendrier | Le plus "coach", 13–19 $/mois |
| **Calendriers (Google Calendar API)** | Déjà en place | Trivial | Calcule automatiquement ratio maker/manager et fragmentation à partir des events |
| **Wearable (Oura/Whoop/Garmin/Apple Health)** | HRV, sommeil, readiness | Oura API v2 et Whoop API sont propres ; Apple Health exportable via raccourcis/HealthKit | La seule mesure *physiologique* passive validée ([validation](https://pmc.ncbi.nlm.nih.gov/articles/PMC12367097/)) |
| **Keystroke dynamics / digital phenotyping** | Recherche : vitesse de frappe, taux de backspace corrélés à l'humeur/stress ([JMIR 2024](https://www.jmir.org/2024/1/e51269), [scoping review JMIR 2026](https://www.jmir.org/2026/1/e84146)) | Pas de produit consumer mûr | **[B en recherche, pas actionnable en 2026]** — à ignorer pour l'instant |

**Architecture recommandée** : ActivityWatch (temps d'écran réel par app, détection AFK) + Google Calendar (blocs planifiés) + wearable (HRV/sommeil) → un script nocturne qui pousse 5 chiffres dans ton radar hebdo : deep hours réelles vs planifiées, fragments/jour, time-to-first-deep-block, HRV 7j vs baseline, écart plan/réel. **Règle d'or anti-friction : tout ce qui demande une saisie manuelle > 10 s/jour sera abandonné — seuls le focus 1–5 (déjà en place) et l'énergie matin 1–5 méritent d'être manuels.**

---

## 6. Anti-patterns documentés

- **Crowding-out de la motivation intrinsèque** : le feedback quantifié crée une dépendance mesurable — réduction d'activité quand le tracker n'est pas disponible ; « je ne courais plus pour me sentir bien, je courais pour le loguer » ([ResearchGate](https://www.researchgate.net/publication/363287723_Motivations_and_Challenges_Related_to_the_Use_of_Fitness_Self-tracking_Technology), [Science-Based Medicine](https://sciencebasedmedicine.org/biohacking-backfires-when-self-tracking-can-harm/)). **[B]** Cas emblématique : l'**orthosomnie** — l'anxiété du score de sommeil qui dégrade le sommeil.
- **Personal quantification bias** : même librement choisi, le tracking peut réduire le plaisir et la persistance en transformant l'activité en travail ([Etkin 2016, via Medium](https://riikkaiivanainen.medium.com/the-personal-quantification-bias-how-tracking-makes-your-life-worse-even-when-you-choose-it-14aadc664c9b)). **[B]**
- **Loi de Goodhart appliquée à toi-même** : quand la métrique devient la cible, elle cesse d'être une bonne mesure. Risque concret avec 250 appels/sem : optimiser le *nombre* d'appels au détriment de leur qualité. Parade : toujours apparier une métrique de volume (appels) avec une métrique de qualité (taux de RDV, taux de show-up) — ce que tu fais déjà.
- **Garde-fous pratiques** : (1) max **5–7 métriques actives** simultanément, revues des métriques elles-mêmes chaque trimestre (en supprimer une pour chaque ajout) ; (2) les métriques physiologiques se lisent **en tendance hebdo, jamais en réaction quotidienne** ; (3) prévoir des fenêtres sans tracking (la semaine de deload est le bon moment) ; (4) le tracking sert la revue hebdo — s'il n'a pas changé une décision en 4 semaines, supprimer la métrique.

---

## Synthèse : les 10 changements à plus fort rendement pour ton système

1. **Deux régimes de blocs** : 30 min pour la prospection, 90 min pour la création — plafond de ~4 h/jour de travail intense total (Ericsson, tous projets confondus, CDI inclus).
2. **Sanctuariser le premier bloc du jour** pour la boîte (pattern Altman/Darwin/universel) et tracker le **time-to-first-deep-block**.
3. **Note de reprise obligatoire** en fin de bloc interrompu (Leroy, "Ready-to-Resume") — 1 champ texte dans ton app.
4. **WIP limit de 3 projets actifs** dans le radar hebdo ; le reste en backlog visible.
5. **Périodisation 5+1** : toutes les 6 semaines, une semaine à 60 % d'objectifs, automatisée dans l'app.
6. **HRV nocturne (RMSSD, tendance 7 j) + FC repos** via wearable comme système d'alarme burnout — 3 signaux concordants = deload immédiat.
7. **Score énergie matin 1–5** (manuel, 5 s) croisé avec le focus par Pomodoro pour cartographier tes vraies fenêtres et y placer création vs appels.
8. **ActivityWatch en local + script** pour l'écart plan/réel et la fragmentation — zéro saisie.
9. **Streaks en "never miss twice"** (% sur 28 j glissants) plutôt qu'en chaîne binaire.
10. **Point de vigilance sommeil** : le biphasique est défendable, 6 h totales est le maillon faible probable du système ; arbitre sur données (HRV, latence d'endormissement), pas sur ressenti. Et garder à l'esprit l'aphorisme d'Altman qui résume la littérature : la productivité dans la mauvaise direction ne vaut rien — la revue hebdo sert d'abord à vérifier la direction, ensuite la vitesse.

Sources principales : [Ericsson 1993](https://notes.andymatuschak.org/zEkCRJXM9NYCXxzFoDaNhL) · [LessWrong — heures productives](https://www.lesswrong.com/posts/pWiAuhBmWskgESM4R/how-long-can-people-be-productive-in-time-period) · [Leroy — attention residue](https://www.researchgate.net/publication/46489122_Why_is_it_so_Hard_to_do_My_Work_The_Challenge_of_Attention_Residue_when_Switching_Between_Work_Tasks) · [Méta-analyse Pomodoro/Flowtime 2025](https://www.mdpi.com/2076-328X/15/7/861) · [Réplication ego depletion](https://econtent.hogrefe.com/doi/10.1027/1864-9335/a000398) · [Sam Altman — Productivity](https://blog.samaltman.com/productivity) · [Pang — Rest](https://www.goodreads.com/book/show/29502354-rest) · [Hybrid entrepreneurship](https://poole.ncsu.edu/thought-leadership/article/how-hybrid-entrepreneurs-balance-a-traditional-job-while-simultaneously-starting-a-new-venture%EF%BF%BC/) · [Méta-analyse micro-pauses PLOS One](https://journals.plos.org/plosone/article?id=10.1371%2Fjournal.pone.0272460) · [Validation HRV wearables](https://pmc.ncbi.nlm.nih.gov/articles/PMC12367097/) · [Consensus polyphasique NSF](https://www.sciencedirect.com/science/article/pii/S2352721821000309) · [ActivityWatch vs RescueTime](https://activitywatch.net/blog/activitywatch-vs-rescuetime/) · [Self-tracking backfires](https://sciencebasedmedicine.org/biohacking-backfires-when-self-tracking-can-harm/) · [Paul Graham — Maker's Schedule](https://www.paulgraham.com/makersschedule.html) · [RescueTime — données focus](https://blog.rescuetime.com/work-life-balance-study-2019) · [Streaks & Lally](https://blog.cohorty.app/the-psychology-of-streaks-why-they-work-and-when-they-backfire/) · [WIP limits](https://www.atlassian.com/agile/kanban/wip-limits) · [Charge cognitive J+1](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9982770/) · [Deload RCT](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10809978/) · [Keystroke phenotyping JMIR](https://www.jmir.org/2024/1/e51269) · [Naval — lion](https://hardfork.substack.com/p/work-like-a-lion-not-like-a-cow)