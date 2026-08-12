export type PomodoroCategory =
  | "société"
  | "prospection"
  | "sport"
  | "sommeil"
  | "cdi";

/** Régime de bloc. Le corpus est net : le Pomodoro de 30 min convient aux tâches
 *  fragmentables à activation difficile (prospection, admin, mail), mais il CASSE
 *  le flow sur le travail de conception, qui demande 60-90 min sans changement de
 *  contexte. Un « deep » se lit comme 2-3 Pomodoros à enchaîner sans bascule. */
export type BlocRegime = "sprint" | "deep";

export type PomodoroSlot = {
  id: string;
  start: Date;
  end: Date;
  category: PomodoroCategory;
  sessionLabel: string;
  /** Bloc que le plan ne rend pas obligatoire. Depuis le 2026-07-26 : uniquement
   *  le week-end (phase 2, sport, sieste). En semaine tout est ferme. */
  optional?: boolean;
  regime?: BlocRegime;
};

type SessionDef = {
  startHour: number;
  startMinute: number;
  count: number;
  category: PomodoroCategory;
  label: string;
  /** Index (0-based) du Pomodoro APRÈS lequel survient une pause longue.
   *  Décale d'autant les slots suivants pour rester aligné sur l'ICS réel
   *  (sinon le modèle 30 min fixe avance de 15-20 min en fin de session). */
  longPauseAfterIndex?: number;
  /** Minutes de pause longue EN PLUS des 5 min standard déjà incluses dans le
   *  slot de 30 min : 15 pour une pause longue de 20 min, 5 pour une de 10 min. */
  longPauseExtraMin?: number;
  /** Bloc facultatif : il figure au planning mais ne pas l'honorer n'est pas un
   *  écart. Réservé au week-end depuis le 2026-07-26. */
  optional?: boolean;
  regime?: BlocRegime;
};

const SLOT_DURATION_MS = 30 * 60 * 1000;

// v9-ter — regénéré le 2026-07-26 depuis PLAN-RYTHME.md et PLAN-JOURNEE.md.
//
// L'ancre est le coucher de 21:00, sept jours sur sept.
//
//   21:00–01:00  Sommeil phase 1
//   01:00–04:00  Session Société nocturne
//   04:00–06:00  Sommeil phase 2      ← optionnel le WEEK-END seulement
//   06:00–06:30  Lever + lampe 20-30 min (non compté)
//   06:30–07:30  Sport                ← tous les jours de semaine ; WE optionnel
//   08:00–19:00  Journée de travail
//   19:00        FIN DU TRAVAIL — dîner protéiné, douche chaude 19:30, descente
//                lumineuse. Les deux dernières heures appartiennent au coucher.
//
// Trois changements par rapport à la version précédente :
//  1. La journée s'arrête à 19:00 et non à 21:00 : une journée qui va jusqu'au
//     coucher est incompatible avec le coucher.
//  2. Bloc profond 08:00-10:00 SANCTUARISÉ pour la Société les jours de
//     télétravail — rien de réactif avant qu'il soit fini.
//  3. Deux régimes de blocs (sprint 30 min / deep 60-90 min) au lieu d'une
//     grille uniforme qui alignait jusqu'à 9 Pomodoros identiques d'affilée.
//
// Le sport est désormais quotidien en semaine (5 séances socle) ; seul le
// week-end reste conditionnel, puisque la sortie décidée à 01:00 supprime la
// phase 2 et donc la séance.

/** Nuit et lever — identiques tous les jours, c'est l'ancre.
 *  `weekend` rend la phase 2 et le sport optionnels. */
function nuitEtLever(suffix: string, weekend = false): SessionDef[] {
  return [
    { startHour: 1, startMinute: 0, count: 6, category: "société",
      label: weekend ? `Société nocturne ${suffix} (ou sortie)` : `Société nocturne ${suffix}`,
      regime: "deep" },
    { startHour: 4, startMinute: 0, count: 4, category: "sommeil",
      label: `Sommeil phase 2 ${suffix}`, ...(weekend ? { optional: true } : {}) },
    // 06:00-06:30 lever + lampe : non compté, mais c'est lui qui rend le sport
    // de 06:30 tenable (dissipe l'inertie) et qui avance la phase.
    { startHour: 6, startMinute: 30, count: 2, category: "sport",
      label: `Sport ${suffix}`, ...(weekend ? { optional: true } : {}) },
  ];
}

/** Sommeil phase 1 : 21:00 → 01:00, débordant sur le lendemain. */
function sommeilPhase1(suffix: string): SessionDef {
  return { startHour: 21, startMinute: 0, count: 8, category: "sommeil", label: `Sommeil phase 1 ${suffix}` };
}

// TT (télétravail) — Lundi / Mercredi / Jeudi
const PATTERN_LMJ: SessionDef[] = [
  ...nuitEtLever("TT"),
  // 07:30-08:00 repas post-séance.
  // 08:00-10:00 : le seul créneau où se cumulent l'après-nadir, la lumière du
  // matin déjà prise et le sport déjà fait. Rien de réactif avant la fin.
  { startHour: 8, startMinute: 0, count: 4, category: "société", label: "Société — bloc profond TT", regime: "deep" },
  { startHour: 10, startMinute: 0, count: 5, category: "cdi", label: "CDI matin TT", regime: "deep" },
  // 12:30-14:00 déjeuner (sieste seulement si le besoin est là).
  { startHour: 14, startMinute: 0, count: 4, category: "prospection", label: "Prospection TT", regime: "sprint" },
  { startHour: 16, startMinute: 0, count: 6, category: "cdi", label: "CDI aprem TT", regime: "sprint" },
  // 19:00 fin du travail · 19:00-19:30 dîner · 19:30 douche chaude · descente.
  sommeilPhase1("TT"),
];

// Présentiel (bureau) — Mardi / Vendredi
// ⚠️ Le bloc profond de 08:00 n'existe pas ces jours-là : le trajet le mange.
//    La session nocturne porte donc seule le travail profond du mardi et du
//    vendredi — raison de plus pour ne pas la gaspiller en tâches réactives.
const PATTERN_MARVEN: SessionDef[] = [
  ...nuitEtLever("présentiel"),
  // 07:30-08:30 repas, douche, trajet vélo → bureau.
  { startHour: 8, startMinute: 30, count: 2, category: "prospection", label: "Prospection bureau présentiel", regime: "sprint" },
  { startHour: 9, startMinute: 30, count: 5, category: "cdi", label: "CDI matin présentiel", regime: "deep" },
  // 12:00-13:00 déjeuner.
  { startHour: 13, startMinute: 0, count: 8, category: "cdi", label: "CDI aprem présentiel", longPauseAfterIndex: 3, longPauseExtraMin: 15, regime: "sprint" },
  // 17:15-18:00 trajet vélo → maison. 19:00 fin, dîner, douche.
  sommeilPhase1("présentiel"),
];

// Week-end — Samedi / Dimanche. Pas de CDI ni de prospection.
// C'est ici, et seulement ici, que la sortie décidée à 01:00 rend la phase 2 et
// le sport optionnels. Note : le corpus préfère des nuits de sortie FIXES,
// arrêtées d'avance, à une décision improvisée chaque nuit.
const PATTERN_WEEKEND: SessionDef[] = [
  ...nuitEtLever("WE", true),
  { startHour: 8, startMinute: 0, count: 8, category: "société", label: "Société matin WE", regime: "deep" },
  // 12:00-13:00 déjeuner.
  { startHour: 13, startMinute: 0, count: 3, category: "sommeil", label: "Sieste de rattrapage WE", optional: true },
  { startHour: 14, startMinute: 30, count: 8, category: "société", label: "Société aprem WE", longPauseAfterIndex: 3, longPauseExtraMin: 15, regime: "sprint" },
  sommeilPhase1("WE"),
];

// Index 0 = Lundi, 6 = Dimanche
const PATTERNS: SessionDef[][] = [
  PATTERN_LMJ,     // Lundi
  PATTERN_MARVEN,  // Mardi
  PATTERN_LMJ,     // Mercredi
  PATTERN_LMJ,     // Jeudi
  PATTERN_MARVEN,  // Vendredi
  PATTERN_WEEKEND, // Samedi
  PATTERN_WEEKEND, // Dimanche
];

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

function formatId(d: Date): string {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}T${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
}

function makeSlotStart(weekStart: Date, dayOffset: number, hour: number, minute: number): Date {
  const d = new Date(weekStart.getTime());
  d.setDate(d.getDate() + dayOffset);
  d.setHours(hour, minute, 0, 0);
  return d;
}

export function getPomodoroSlots(weekStart: Date, now: Date): PomodoroSlot[] {
  const slots: PomodoroSlot[] = [];
  const nowMs = now.getTime();
  const weekStartMs = weekStart.getTime();

  for (let dayOffset = 0; dayOffset < 7; dayOffset++) {
    // Détermine le jour réel (peut ne pas être lundi si weekStart est un override)
    const dayDate = new Date(weekStart.getTime());
    dayDate.setDate(dayDate.getDate() + dayOffset);
    const jsDow = dayDate.getDay(); // 0 = dim, 1 = lun, ..., 6 = sam
    const patternIndex = jsDow === 0 ? 6 : jsDow - 1; // 0 = lun, ..., 6 = dim
    const sessions = PATTERNS[patternIndex]!;
    for (const session of sessions) {
      for (let i = 0; i < session.count; i++) {
        let offset = i * 30;
        if (
          session.longPauseAfterIndex !== undefined &&
          session.longPauseExtraMin !== undefined &&
          i > session.longPauseAfterIndex
        ) {
          offset += session.longPauseExtraMin;
        }
        const totalMinutes = session.startHour * 60 + session.startMinute + offset;
        const hour = Math.floor(totalMinutes / 60);
        const minute = totalMinutes % 60;
        const start = makeSlotStart(weekStart, dayOffset, hour, minute);
        const startMs = start.getTime();
        if (startMs < weekStartMs) continue; // weekStart override (semaine qui ne démarre pas à minuit)
        if (startMs >= nowMs) continue;
        const end = new Date(startMs + SLOT_DURATION_MS);
        slots.push({
          id: formatId(start),
          start,
          end,
          category: session.category,
          sessionLabel: session.label,
          ...(session.optional ? { optional: true } : {}),
          ...(session.regime ? { regime: session.regime } : {}),
        });
      }
    }
  }

  return slots;
}
