import { useLocalStorage } from "./useLocalStorage";
import {
  DEFAULT_TARGETS,
  activeLog,
  estimateLog,
  migrateTargets,
  normalizeDay,
  type DayEstimate,
  type MassGainDay,
  type MassGainNote,
  type MassGainState,
  type MassGainTargets,
} from "../data/massGain";

const STORAGE_KEY = "octoforty.massGain.v1";

function newId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  return `n-${Date.now().toString(36)}-${Math.floor(Math.random() * 1e6).toString(36)}`;
}

/** Clé date LOCALE YYYY-MM-DD (même convention que le reste de l'app). */
export function localDateKey(d: Date = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function useMassGain() {
  const [state, setState] = useLocalStorage<MassGainState>(STORAGE_KEY, {
    targets: DEFAULT_TARGETS,
    days: {},
    favorites: [],
  });

  // Tolère un état persisté antérieur sans `favorites`.
  const favorites = state.favorites ?? [];

  // Cibles recalibrées le 2026-07-26 : un état persisté encore sur les cibles
  // d'origine est remonté au vol. Un réglage personnalisé passe intact.
  const targets = migrateTargets(state.targets);

  function getDay(key: string): MassGainDay {
    return normalizeDay(state.days[key]);
  }

  function mutateDay(key: string, patch: Partial<MassGainDay>) {
    const prev = normalizeDay(state.days[key]);
    setState({ ...state, days: { ...state.days, [key]: { ...prev, ...patch } } });
  }

  function mutateNotes(key: string, fn: (notes: MassGainNote[]) => MassGainNote[]) {
    const prev = normalizeDay(state.days[key]);
    mutateDay(key, { notes: fn(prev.notes) });
  }

  function addNote(key: string, label = "") {
    mutateNotes(key, (notes) => [
      ...notes,
      { id: newId(), label, text: "", active: true },
    ]);
  }

  function updateNote(key: string, id: string, patch: Partial<MassGainNote>) {
    mutateNotes(key, (notes) => notes.map((n) => (n.id === id ? { ...n, ...patch } : n)));
  }

  function removeNote(key: string, id: string) {
    mutateNotes(key, (notes) => notes.filter((n) => n.id !== id));
  }

  function toggleNoteActive(key: string, id: string) {
    mutateNotes(key, (notes) =>
      notes.map((n) => (n.id === id ? { ...n, active: !n.active } : n)),
    );
  }

  function setWeight(key: string, weight: number | null) {
    mutateDay(key, { weight });
  }

  function setTargets(targets: MassGainTargets) {
    setState({ ...state, targets });
  }

  /**
   * Lance l'estimation du jour à partir des notes ACTIVES agrégées.
   * Aujourd'hui : mock local synchrone.
   * Demain : remplacé par un appel Claude (même signature, juste async).
   */
  function requestAdvice(key: string): DayEstimate {
    const day = normalizeDay(state.days[key]);
    const estimate = estimateLog(activeLog(day.notes), targets);
    mutateDay(key, { estimate });
    return estimate;
  }

  function toggleFavorite(mealId: string) {
    const set = new Set(favorites);
    if (set.has(mealId)) set.delete(mealId);
    else set.add(mealId);
    setState({ ...state, favorites: [...set] });
  }

  return {
    targets,
    favorites,
    getDay,
    addNote,
    updateNote,
    removeNote,
    toggleNoteActive,
    setWeight,
    setTargets,
    requestAdvice,
    toggleFavorite,
  };
}
