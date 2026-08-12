import { useCallback } from "react";
import type {
  DailyObjectives,
  InventoryItem,
  Objective,
  PomodoroAttribution,
  RadarNode,
  WeeklyKpi,
  WeekSnapshot,
} from "../radarTypes";

type Snapshot = {
  nodes: RadarNode[];
  attributions: PomodoroAttribution[];
  snapshots: WeekSnapshot[];
  inventory: InventoryItem[];
  kpis?: WeeklyKpi[];
  objectivesDaily?: DailyObjectives;
  objectivesTodo?: Objective[];
};

type ExportFormat = {
  type: "octoforty-export";
  version: 1;
  exported_at: string;
} & Snapshot;

type Options = {
  current: Snapshot;
  onImport: (data: Snapshot) => void;
  onMessage: (msg: string) => void;
};

export function useDataIO({ current, onImport, onMessage }: Options) {
  const exportToFile = useCallback(() => {
    const payload: ExportFormat = {
      type: "octoforty-export",
      version: 1,
      exported_at: new Date().toISOString(),
      ...current,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `octoforty-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    onMessage("Export téléchargé");
  }, [current, onMessage]);

  const importFromFile = useCallback(
    async (file: File) => {
      try {
        const text = await file.text();
        const parsed = JSON.parse(text) as Partial<ExportFormat>;
        if (parsed.type !== "octoforty-export") {
          onMessage("Fichier non reconnu (type invalide)");
          return;
        }
        if (
          !Array.isArray(parsed.nodes) ||
          !Array.isArray(parsed.attributions) ||
          !Array.isArray(parsed.snapshots)
        ) {
          onMessage("Fichier corrompu (champs manquants)");
          return;
        }
        if (
          !confirm(
            "Importer va écraser l'état actuel (nœuds, attributions, snapshots, inventaire, objectifs). Continuer ?",
          )
        ) {
          return;
        }
        onImport({
          nodes: parsed.nodes,
          attributions: parsed.attributions,
          snapshots: parsed.snapshots,
          inventory: Array.isArray(parsed.inventory) ? parsed.inventory : [],
          kpis: Array.isArray(parsed.kpis) ? parsed.kpis : undefined,
          objectivesDaily:
            parsed.objectivesDaily && typeof parsed.objectivesDaily === "object"
              ? parsed.objectivesDaily
              : undefined,
          objectivesTodo: Array.isArray(parsed.objectivesTodo)
            ? parsed.objectivesTodo
            : undefined,
        });
        onMessage("Import OK");
      } catch {
        onMessage("Erreur de lecture du fichier");
      }
    },
    [onImport, onMessage],
  );

  return { exportToFile, importFromFile };
}
