import { useCallback, useEffect, useMemo } from "react";
import { useTauriStore } from "./useTauriStore";
import { INITIAL_NODES, INITIAL_KPIS } from "../data/radar";
import { DEFAULT_INVENTORY } from "../data/defaultInventory";
import { getPomodoroSlots, type PomodoroSlot } from "../data/planning";
import { weekStartOf, formatWeekId } from "../lib/week";
import type {
  DailyObjectives,
  InventoryItem,
  NodeStatus,
  Objective,
  PomodoroAttribution,
  RadarNode,
  WeeklyKpi,
  WeekSnapshot,
} from "../radarTypes";

export type WorklogEntry = {
  date: string;
  count: number;
  note?: string;
  focus?: number;
  category?: string;
};

export type HistoryEntry = {
  weekId: string;
  pomodoros: number;
  status: NodeStatus;
};

export type AttributionDecision =
  | {
      slot_id: string;
      kind: "attributed";
      node_id: string;
      categoryOverride?: string;
      note?: string;
      focus?: 1 | 2 | 3 | 4 | 5;
    }
  | { slot_id: string; kind: "skipped" | "ignored" };

export type WeekPrepDecision = {
  perNode: Record<string, "carry" | "carry-reset-checklist" | "archive">;
};

export type RadarStateHook = ReturnType<typeof useRadarState>;

type UseRadarStateOptions = {
  now?: Date;
  /** Appelé une fois quand N slots CDI viennent d'être auto-attribués. */
  onCdiAutoAttributed?: (count: number) => void;
};

/** Hook central : nodes + attributions + snapshots + slots dérivés + actions.
 *  Tout le métier vit ici, App.tsx ne fait que de la composition. */
export function useRadarState({
  now = new Date(),
  onCdiAutoAttributed,
}: UseRadarStateOptions = {}) {
  const [nodes, setNodes, nodesLoaded] = useTauriStore<RadarNode[]>(
    "radar-nodes-v2",
    INITIAL_NODES,
  );
  const [attributions, setAttributions, attribsLoaded] = useTauriStore<PomodoroAttribution[]>(
    "radar-attributions-v2",
    [],
  );
  const [snapshots, setSnapshots, snapsLoaded] = useTauriStore<WeekSnapshot[]>(
    "radar-week-snapshots-v2",
    [],
  );
  const [inventory, setInventory, inventoryLoaded] = useTauriStore<InventoryItem[]>(
    "radar-inventory-v1",
    DEFAULT_INVENTORY,
  );
  const [kpis, setKpis, kpisLoaded] = useTauriStore<WeeklyKpi[]>(
    "radar-kpis-v1",
    INITIAL_KPIS,
  );
  const [objectivesDaily, setObjectivesDaily, objDailyLoaded] =
    useTauriStore<DailyObjectives>("radar-objectives-daily-v1", {});
  const [objectivesTodo, setObjectivesTodo, objTodoLoaded] = useTauriStore<
    Objective[]
  >("radar-objectives-todo-v1", []);
  const loaded =
    nodesLoaded &&
    attribsLoaded &&
    snapsLoaded &&
    inventoryLoaded &&
    kpisLoaded &&
    objDailyLoaded &&
    objTodoLoaded;

  const weekStart = useMemo(() => weekStartOf(now), [now]);
  const weekId = useMemo(() => formatWeekId(weekStart), [weekStart]);

  const allSlots = useMemo(
    () => getPomodoroSlots(weekStart, now),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [weekId],
  );

  const pendingSlots = useMemo<PomodoroSlot[]>(() => {
    const handled = new Set(attributions.map((a) => a.slot_id));
    return allSlots.filter((s) => !handled.has(s.id));
  }, [allSlots, attributions]);

  const pending = useMemo(
    () => ({
      travail: pendingSlots.filter(
        (s) => s.category === "société" || s.category === "prospection",
      ),
      sport: pendingSlots.filter((s) => s.category === "sport"),
      sommeil: pendingSlots.filter((s) => s.category === "sommeil"),
      cdi: pendingSlots.filter((s) => s.category === "cdi"),
    }),
    [pendingSlots],
  );

  const updateNode = useCallback(
    (updated: RadarNode) => {
      setNodes(nodes.map((n) => (n.id === updated.id ? updated : n)));
    },
    [nodes, setNodes],
  );

  const incKpi = useCallback(
    (id: string, delta: number) => {
      const todayKey = new Date().toISOString().slice(0, 10);
      setKpis(
        kpis.map((k) => {
          if (k.id !== id) return k;
          const next: WeeklyKpi = {
            ...k,
            count: Math.max(0, k.count + delta),
          };
          if (k.dailyTarget != null) {
            // Si on a changé de jour, le compteur du jour repart de 0.
            const base = k.dayKey === todayKey ? k.dayCount ?? 0 : 0;
            next.dayKey = todayKey;
            next.dayCount = Math.max(0, base + delta);
          }
          return next;
        }),
      );
    },
    [kpis, setKpis],
  );

  const setKpiTarget = useCallback(
    (id: string, target: number) => {
      setKpis(
        kpis.map((k) =>
          k.id === id ? { ...k, target: Math.max(0, target) } : k,
        ),
      );
    },
    [kpis, setKpis],
  );

  // Auto-attribution CDI : route tout slot category="cdi" vers le nœud CDI.
  // Note : on garde pending.cdi.length comme dépendance pour ne déclencher
  // qu'à un vrai changement de quantité (vs une nouvelle référence à chaque render).
  const cdiPendingCount = pending.cdi.length;
  useEffect(() => {
    if (!loaded) return; // Skip auto-attribution until SQLite load completes
    if (cdiPendingCount === 0) return;
    const cdiNode = nodes.find((n) => n.id === "cdi");
    if (!cdiNode) return;
    const nowIso = new Date().toISOString();
    const slotsToAttribute = pending.cdi;
    const newAttrs: PomodoroAttribution[] = slotsToAttribute.map((slot) => ({
      slot_id: slot.id,
      attributed_at: nowIso,
      kind: "attributed",
      node_id: cdiNode.id,
      category: slot.category,
    }));
    setNodes(
      nodes.map((n) =>
        n.id === "cdi"
          ? {
              ...n,
              weekly_state: {
                ...n.weekly_state,
                pomodoros_consumed:
                  n.weekly_state.pomodoros_consumed + slotsToAttribute.length,
                status:
                  n.weekly_state.status === "available"
                    ? ("in_progress" as NodeStatus)
                    : n.weekly_state.status,
              },
            }
          : n,
      ),
    );
    setAttributions([...attributions, ...newAttrs]);
    onCdiAutoAttributed?.(slotsToAttribute.length);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cdiPendingCount]);

  const commitAttributions = useCallback(
    (decisions: AttributionDecision[]) => {
      if (decisions.length === 0) return;
      const slotById = new Map(allSlots.map((s) => [s.id, s] as const));
      const inc = new Map<string, number>();
      const newAttrs: PomodoroAttribution[] = [];
      const nowIso = new Date().toISOString();
      for (const d of decisions) {
        const slot = slotById.get(d.slot_id);
        newAttrs.push(
          d.kind === "attributed"
            ? {
                slot_id: d.slot_id,
                attributed_at: nowIso,
                kind: "attributed",
                node_id: d.node_id,
                category: d.categoryOverride ?? slot?.category,
                note: d.note,
                focus: d.focus,
              }
            : { slot_id: d.slot_id, attributed_at: nowIso, kind: d.kind },
        );
        if (d.kind === "attributed") {
          inc.set(d.node_id, (inc.get(d.node_id) ?? 0) + 1);
        }
      }
      const updatedNodes = nodes.map((n) => {
        const delta = inc.get(n.id) ?? 0;
        if (delta === 0) return n;
        return {
          ...n,
          weekly_state: {
            ...n.weekly_state,
            pomodoros_consumed: n.weekly_state.pomodoros_consumed + delta,
            status:
              n.weekly_state.status === "available"
                ? ("in_progress" as NodeStatus)
                : n.weekly_state.status,
          },
        };
      });
      setNodes(updatedNodes);
      setAttributions([...attributions, ...newAttrs]);
    },
    [allSlots, attributions, nodes, setAttributions, setNodes],
  );

  const resetCurrentWeekCounters = useCallback(() => {
    setNodes(
      nodes.map((n) => ({
        ...n,
        weekly_state: {
          pomodoros_consumed: 0,
          checklist: n.weekly_state.checklist.map((c) => ({ ...c, done: false })),
          status: "available",
        },
      })),
    );
    setAttributions([]);
    setKpis(kpis.map((k) => ({ ...k, count: 0, dayCount: 0 })));
  }, [kpis, nodes, setAttributions, setKpis, setNodes]);

  const applyWeekPrep = useCallback(
    (decision: WeekPrepDecision) => {
      const snap: WeekSnapshot = { weekId, nodes, kpis };
      setSnapshots([...snapshots, snap]);

      const carriedNodes: RadarNode[] = [];
      for (const n of nodes) {
        const action = decision.perNode[n.id] ?? "carry";
        if (action === "archive") continue;
        const resetChecklist = action === "carry-reset-checklist";
        carriedNodes.push({
          ...n,
          weekly_state: {
            pomodoros_consumed: 0,
            checklist: resetChecklist
              ? n.weekly_state.checklist.map((c) => ({ ...c, done: false }))
              : n.weekly_state.checklist,
            status: "available",
          },
        });
      }
      setNodes(carriedNodes);
      setAttributions([]);
      setKpis(kpis.map((k) => ({ ...k, count: 0, dayCount: 0 })));
    },
    [kpis, nodes, setKpis, setNodes, setAttributions, setSnapshots, snapshots, weekId],
  );

  const getNodeWorklog = useCallback(
    (nodeId: string): WorklogEntry[] => {
      const groups = new Map<string, WorklogEntry>();
      for (const a of attributions) {
        if (a.kind !== "attributed" || a.node_id !== nodeId) continue;
        const key = `${a.attributed_at}|${a.note ?? ""}|${a.focus ?? ""}|${a.category ?? ""}`;
        const existing = groups.get(key);
        if (existing) {
          existing.count += 1;
        } else {
          groups.set(key, {
            date: a.attributed_at,
            count: 1,
            note: a.note,
            focus: a.focus,
            category: a.category,
          });
        }
      }
      return Array.from(groups.values()).sort((a, b) =>
        b.date.localeCompare(a.date),
      );
    },
    [attributions],
  );

  const getSanteBreakdown = useCallback(
    (nodeId: string): { sport: number; sommeil: number } => {
      let sport = 0;
      let sommeil = 0;
      for (const a of attributions) {
        if (a.kind !== "attributed" || a.node_id !== nodeId) continue;
        if (a.category === "sport") sport++;
        else if (a.category === "sommeil") sommeil++;
      }
      return { sport, sommeil };
    },
    [attributions],
  );

  const getNodeHistory = useCallback(
    (nodeId: string): HistoryEntry[] => {
      const recent = snapshots.slice(-4);
      const entries: HistoryEntry[] = [];
      for (const snap of recent) {
        const n = snap.nodes.find((x) => x.id === nodeId);
        if (!n) continue;
        entries.push({
          weekId: snap.weekId,
          pomodoros: n.weekly_state.pomodoros_consumed,
          status: n.weekly_state.status,
        });
      }
      return entries;
    },
    [snapshots],
  );

  const addInventoryItem = useCallback(
    (item: Omit<InventoryItem, "id">) => {
      const id =
        typeof crypto !== "undefined" && "randomUUID" in crypto
          ? crypto.randomUUID()
          : `inv-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      setInventory([...inventory, { id, ...item }]);
    },
    [inventory, setInventory],
  );

  const updateInventoryItem = useCallback(
    (id: string, patch: Partial<Omit<InventoryItem, "id">>) => {
      setInventory(inventory.map((i) => (i.id === id ? { ...i, ...patch } : i)));
    },
    [inventory, setInventory],
  );

  const removeInventoryItem = useCallback(
    (id: string) => {
      setInventory(inventory.filter((i) => i.id !== id));
    },
    [inventory, setInventory],
  );

  return {
    loaded,
    nodes,
    attributions,
    snapshots,
    inventory,
    kpis,
    weekStart,
    weekId,
    allSlots,
    pending,
    updateNode,
    incKpi,
    setKpiTarget,
    commitAttributions,
    resetCurrentWeekCounters,
    applyWeekPrep,
    getNodeWorklog,
    getSanteBreakdown,
    getNodeHistory,
    addInventoryItem,
    updateInventoryItem,
    removeInventoryItem,
    objectivesDaily,
    setObjectivesDaily,
    objectivesTodo,
    setObjectivesTodo,
    /** Pour l'import : remplacer en bloc l'état complet */
    replaceAll: (next: {
      nodes: RadarNode[];
      attributions: PomodoroAttribution[];
      snapshots: WeekSnapshot[];
      inventory?: InventoryItem[];
      kpis?: WeeklyKpi[];
      objectivesDaily?: DailyObjectives;
      objectivesTodo?: Objective[];
    }) => {
      setNodes(next.nodes);
      setAttributions(next.attributions);
      setSnapshots(next.snapshots);
      setInventory(next.inventory ?? []);
      setKpis(next.kpis ?? INITIAL_KPIS);
      setObjectivesDaily(next.objectivesDaily ?? {});
      setObjectivesTodo(next.objectivesTodo ?? []);
    },
  };
}
