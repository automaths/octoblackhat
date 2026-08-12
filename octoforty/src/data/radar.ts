import type { RadarNode, WeeklyKpi, WeeklyState } from "../radarTypes";

/** Objectifs chiffrés de la semaine (compteurs business dev), à part des Pomodoros.
 *  Reset au passage de semaine, cibles éditables dans l'app. */
export const INITIAL_KPIS: WeeklyKpi[] = [
  {
    id: "appels-prospection",
    label: "Appels de prospection",
    target: 250,
    count: 0,
    unit: "appels",
    dailyTarget: 50,
  },
  {
    id: "rdv-qualif",
    label: "RDV de qualification",
    target: 5,
    count: 0,
    unit: "RDV",
  },
];

const emptyWeeklyState = (): WeeklyState => ({
  pomodoros_consumed: 0,
  checklist: [],
  status: "available",
});

export const INITIAL_NODES: RadarNode[] = [
  {
    id: "sante",
    name: "Santé",
    ring: 0,
    position_angle: 0,
    category: "sante",
    weekly_state: emptyWeeklyState(),
  },

  // Ring 1 — top priorité
  {
    id: "cdi",
    name: "CDI",
    ring: 1,
    position_angle: 0,
    category: "travail",
    weekly_state: emptyWeeklyState(),
  },
  {
    id: "appels-clients",
    name: "Appels clients",
    ring: 1,
    position_angle: 120,
    category: "travail",
    weekly_state: emptyWeeklyState(),
  },
  {
    id: "octoscraper",
    name: "Octoscraper",
    ring: 1,
    position_angle: 240,
    category: "travail",
    weekly_state: emptyWeeklyState(),
  },

  // Ring 2
  {
    id: "octoforty",
    name: "OctoForty",
    ring: 2,
    position_angle: 60,
    category: "travail",
    weekly_state: emptyWeeklyState(),
  },
  {
    id: "octolead",
    name: "Octolead",
    ring: 2,
    position_angle: 180,
    category: "travail",
    weekly_state: emptyWeeklyState(),
  },
  {
    id: "octoclaap",
    name: "Octoclaap",
    ring: 2,
    position_angle: 300,
    category: "travail",
    weekly_state: emptyWeeklyState(),
  },

  // Ring 3
  {
    id: "linkedin",
    name: "LinkedIn",
    ring: 3,
    position_angle: 30,
    category: "travail",
    weekly_state: emptyWeeklyState(),
  },
  {
    id: "octoflow",
    name: "Octoflow",
    ring: 3,
    position_angle: 150,
    category: "travail",
    weekly_state: emptyWeeklyState(),
  },
  {
    id: "website",
    name: "Website",
    ring: 3,
    position_angle: 270,
    category: "travail",
    weekly_state: emptyWeeklyState(),
  },
  {
    id: "marc-aurele",
    name: "Marc Aurele",
    ring: 3,
    position_angle: 90,
    category: "travail",
    weekly_state: emptyWeeklyState(),
  },
];
