import { useState } from "react";
import { RadarGraph } from "./components/RadarGraph";
import { RadarListView } from "./components/RadarListView";
import { InventoryView } from "./components/InventoryView";
import { ObjectivesView } from "./components/ObjectivesView";
import { MassGainView } from "./components/MassGainView";
import { RadarStatsPanel } from "./components/RadarStatsPanel";
import { RadarNodePanel } from "./components/RadarNodePanel";
import { RadarAttributionPanel } from "./components/RadarAttributionPanel";
import { RadarWeekPrepPanel } from "./components/RadarWeekPrepPanel";
import { ToastRegion } from "./components/ToastRegion";
import { useRadarState } from "./hooks/useRadarState";
import { useDataIO } from "./hooks/useDataIO";
import { useToasts } from "./hooks/useToasts";

type Mode = "stats" | "attribution" | "weekprep";
type View = "radar" | "list" | "inventory" | "objectives" | "massgain";

export default function App() {
  const { toasts, push: pushToast } = useToasts();

  const radar = useRadarState({
    onCdiAutoAttributed: (count) =>
      pushToast(`${count} Pomodoro${count > 1 ? "s" : ""} CDI auto-attribué${count > 1 ? "s" : ""}`),
  });

  const io = useDataIO({
    current: {
      nodes: radar.nodes,
      attributions: radar.attributions,
      snapshots: radar.snapshots,
      inventory: radar.inventory,
      kpis: radar.kpis,
      objectivesDaily: radar.objectivesDaily,
      objectivesTodo: radar.objectivesTodo,
    },
    onImport: radar.replaceAll,
    onMessage: pushToast,
  });

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [mode, setMode] = useState<Mode>("stats");
  const [view, setView] = useState<View>("radar");

  // Clé date LOCALE (la journée commence à 01:00 Paris — une clé UTC pointerait
  // sur la veille). Doit matcher le format de ObjectivesView.isoDate.
  const localToday = new Date();
  const todayObjKey = `${localToday.getFullYear()}-${String(localToday.getMonth() + 1).padStart(2, "0")}-${String(localToday.getDate()).padStart(2, "0")}`;
  const todayObjectives = radar.objectivesDaily[todayObjKey] ?? [];
  function toggleTodayObjective(id: string) {
    const items = radar.objectivesDaily[todayObjKey] ?? [];
    radar.setObjectivesDaily({
      ...radar.objectivesDaily,
      [todayObjKey]: items.map((it) =>
        it.id === id ? { ...it, done: !it.done } : it,
      ),
    });
  }

  const selected = radar.nodes.find((n) => n.id === selectedId) ?? null;
  const travailNodes = radar.nodes.filter((n) => n.category === "travail");
  const santeNode = radar.nodes.find((n) => n.category === "sante");
  const backlogCount = radar.pending.travail.length;

  function handleResetCounters() {
    if (
      !confirm(
        "Reset les compteurs et attributions de la semaine en cours (sans archiver) ?",
      )
    )
      return;
    radar.resetCurrentWeekCounters();
    pushToast("Compteurs remis à zéro");
  }

  function renderPanel() {
    if (mode === "weekprep") {
      return (
        <RadarWeekPrepPanel
          nodes={radar.nodes}
          onConfirm={(d) => {
            radar.applyWeekPrep(d);
            setMode("stats");
            setSelectedId(null);
            pushToast("Nouvelle semaine démarrée");
          }}
          onCancel={() => setMode("stats")}
        />
      );
    }
    if (mode === "attribution") {
      return (
        <RadarAttributionPanel
          pendingTravail={radar.pending.travail}
          pendingSport={radar.pending.sport}
          pendingSommeil={radar.pending.sommeil}
          pendingCdi={radar.pending.cdi}
          travailNodes={travailNodes}
          santeNodeId={santeNode?.id ?? null}
          onCommit={(decisions) => {
            radar.commitAttributions(decisions);
            setMode("stats");
            if (decisions.length > 0) {
              pushToast(`${decisions.length} P traités`);
            }
          }}
          onClose={() => setMode("stats")}
        />
      );
    }
    if (selected) {
      const breakdown =
        selected.category === "sante"
          ? radar.getSanteBreakdown(selected.id)
          : undefined;
      return (
        <RadarNodePanel
          node={selected}
          onUpdate={radar.updateNode}
          onClose={() => setSelectedId(null)}
          history={radar.getNodeHistory(selected.id)}
          santeBreakdown={breakdown}
          worklog={radar.getNodeWorklog(selected.id)}
        />
      );
    }
    return (
      <RadarStatsPanel
        nodes={radar.nodes}
        weekId={radar.weekId}
        weekStart={radar.weekStart}
        backlogCount={backlogCount}
        allSlots={radar.allSlots}
        attributions={radar.attributions}
        kpis={radar.kpis}
        onIncKpi={radar.incKpi}
        onSetKpiTarget={radar.setKpiTarget}
        todayObjectives={todayObjectives}
        onToggleObjective={toggleTodayObjective}
        onClickAttribute={() => setMode("attribution")}
        onClickReset={() => setMode("weekprep")}
        onClickResetCounters={handleResetCounters}
        onExport={io.exportToFile}
        onImport={io.importFromFile}
      />
    );
  }

  if (!radar.loaded) {
    return (
      <div className="app" style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100vh" }}>
        <p style={{ color: "#888", fontFamily: "sans-serif" }}>Chargement…</p>
      </div>
    );
  }

  return (
    <div className="app">
      <div className="main">
        <div className="graph-area">
          <h1 className="sr-only">OctoForty — radar hebdo de priorisation</h1>

          <div
            className="view-toggle"
            role="group"
            aria-label="Mode d'affichage du radar"
          >
            <button
              type="button"
              aria-pressed={view === "radar"}
              onClick={() => setView("radar")}
            >
              Radar
            </button>
            <button
              type="button"
              aria-pressed={view === "list"}
              onClick={() => setView("list")}
            >
              Liste
            </button>
            <button
              type="button"
              aria-pressed={view === "inventory"}
              onClick={() => setView("inventory")}
            >
              Inventaire
            </button>
            <button
              type="button"
              aria-pressed={view === "objectives"}
              onClick={() => setView("objectives")}
            >
              Objectifs
            </button>
            <button
              type="button"
              aria-pressed={view === "massgain"}
              onClick={() => setView("massgain")}
            >
              Prise de masse
            </button>
          </div>

          {view === "radar" && (
            <RadarGraph
              nodes={radar.nodes}
              selectedId={selectedId}
              onSelect={setSelectedId}
            />
          )}
          {view === "list" && (
            <RadarListView
              nodes={radar.nodes}
              selectedId={selectedId}
              onSelect={setSelectedId}
            />
          )}
          {view === "inventory" && (
            <InventoryView
              inventory={radar.inventory}
              onAdd={radar.addInventoryItem}
              onUpdate={radar.updateInventoryItem}
              onRemove={radar.removeInventoryItem}
            />
          )}
          {view === "objectives" && (
            <ObjectivesView
              daily={radar.objectivesDaily}
              setDaily={radar.setObjectivesDaily}
              todo={radar.objectivesTodo}
              setTodo={radar.setObjectivesTodo}
            />
          )}

          {view === "massgain" && <MassGainView />}

          {view !== "inventory" && view !== "objectives" && view !== "massgain" && renderPanel()}
          <ToastRegion toasts={toasts} />
        </div>
      </div>
    </div>
  );
}
