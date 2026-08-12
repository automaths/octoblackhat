export type NodeCategory = "travail" | "sante";
export type NodeStatus = "available" | "in_progress" | "done" | "missed";

export type ChecklistItem = { label: string; done: boolean };

export type WeeklyState = {
  pomodoros_consumed: number;
  checklist: ChecklistItem[];
  status: NodeStatus;
};

export type RadarNode = {
  id: string;
  name: string;
  ring: 0 | 1 | 2 | 3 | 4 | 5;
  position_angle: number;
  category: NodeCategory;
  weekly_state: WeeklyState;
};

export type PomodoroAttribution =
  | {
      slot_id: string;
      attributed_at: string;
      kind: "attributed";
      node_id: string;
      /** Catégorie d'origine du slot (société/prospection/sport/sommeil/cdi).
       *  Permet de calculer le breakdown sport vs sommeil sur le nœud Santé. */
      category?: string;
      /** Note libre 1 ligne sur ce qui a été fait pendant ces Pomodoros. */
      note?: string;
      /** Niveau de focus ressenti, 1 (cuit) à 5 (en flow). */
      focus?: 1 | 2 | 3 | 4 | 5;
    }
  | {
      slot_id: string;
      attributed_at: string;
      kind: "skipped" | "ignored";
    };

/** Objectif chiffré hebdomadaire (compteur + cible), indépendant des Pomodoros.
 *  Ex. appels de prospection, RDV de qualification. Reset au passage de semaine. */
export type WeeklyKpi = {
  id: string;
  label: string;
  /** Cible à atteindre sur la semaine. */
  target: number;
  /** Avancement courant sur la semaine. */
  count: number;
  /** Unité affichée, ex. "appels", "RDV". */
  unit?: string;
  /** Sous-objectif journalier optionnel (ex. 50 appels/jour). */
  dailyTarget?: number;
  /** Jour courant suivi (YYYY-MM-DD) ; sert à auto-reset le compteur du jour. */
  dayKey?: string;
  /** Avancement du jour courant (valable seulement si dayKey === aujourd'hui). */
  dayCount?: number;
};

export type WeekSnapshot = {
  weekId: string;
  nodes: RadarNode[];
  /** KPIs figés au reset hebdo (optionnel pour compat snapshots antérieurs). */
  kpis?: WeeklyKpi[];
};

export type UserState = {
  last_attribution_at: string | null;
};

export type InventoryItem = {
  id: string;
  name: string;
  category: string;
  quantity: number;
};

/** Un objectif (du jour ou de la todo générale). */
export type Objective = {
  id: string;
  text: string;
  done: boolean;
};

/** Objectifs par jour, indexés par date ISO locale `YYYY-MM-DD`. */
export type DailyObjectives = Record<string, Objective[]>;
