import { useState } from "react";
import type { RadarNode } from "../radarTypes";

type Props = {
  nodes: RadarNode[];
  onConfirm: (decision: WeekPrepDecision) => void;
  onCancel: () => void;
};

export type NodeAction = "carry" | "carry-reset-checklist" | "archive";

export type WeekPrepDecision = {
  /** Pour chaque nœud existant, ce qu'on en fait */
  perNode: Record<string, NodeAction>;
  /** Reconduit avec compteur P à 0 (toujours), checklist selon NodeAction */
};

const ACTION_LABEL: Record<NodeAction, string> = {
  carry: "Reconduire (garder checklist)",
  "carry-reset-checklist": "Reconduire (reset checklist)",
  archive: "Archiver",
};

const ACTION_HINT: Record<NodeAction, string> = {
  carry: "Le nœud reste, ses pré-requis non cochés restent à faire",
  "carry-reset-checklist": "Le nœud reste, checklist remise à 0",
  archive: "Le nœud disparaît du radar (reste dans l'historique)",
};

export function RadarWeekPrepPanel({ nodes, onConfirm, onCancel }: Props) {
  const [perNode, setPerNode] = useState<Record<string, NodeAction>>(() => {
    const init: Record<string, NodeAction> = {};
    for (const n of nodes) {
      // par défaut : reconduire avec checklist reset si elle est cochée à 100%,
      // sinon reconduire en gardant la checklist (encore à faire)
      const total = n.weekly_state.checklist.length;
      const done = n.weekly_state.checklist.filter((c) => c.done).length;
      const allDone = total > 0 && done === total;
      init[n.id] = allDone ? "carry-reset-checklist" : "carry";
    }
    return init;
  });

  function setAction(nodeId: string, action: NodeAction) {
    setPerNode({ ...perNode, [nodeId]: action });
  }

  const summary = {
    carry: 0,
    "carry-reset-checklist": 0,
    archive: 0,
  };
  for (const a of Object.values(perNode)) summary[a]++;

  function handleConfirm() {
    onConfirm({ perNode });
  }

  return (
    <aside className="radar-panel weekprep-panel">
      <header className="radar-panel-header">
        <div>
          <div className="radar-panel-kind">Préparer la semaine suivante</div>
          <h2>{nodes.length} nœuds en cours</h2>
        </div>
        <button className="details-close" onClick={onCancel} aria-label="Annuler">
          ✕
        </button>
      </header>

      <section>
        <p className="muted">
          Décide pour chaque nœud : on le garde, on reset sa checklist, ou on
          l'archive ? Tu peux ensuite ouvrir une session Claude Code si tu veux
          ajouter / éditer des nœuds plus profondément.
        </p>
      </section>

      <section>
        <h3>Nœuds actuels</h3>
        <ul className="weekprep-list">
          {nodes.map((n) => {
            const total = n.weekly_state.checklist.length;
            const done = n.weekly_state.checklist.filter((c) => c.done).length;
            const action = perNode[n.id];
            return (
              <li
                key={n.id}
                className={`weekprep-item action-${action}`}
              >
                <div className="weekprep-head">
                  <strong>{n.name}</strong>
                  <span className="weekprep-meta">
                    {n.weekly_state.pomodoros_consumed} P · {n.weekly_state.status}
                    {total > 0 && ` · checklist ${done}/${total}`}
                  </span>
                </div>
                <div className="weekprep-actions">
                  {(["carry", "carry-reset-checklist", "archive"] as NodeAction[]).map(
                    (a) => (
                      <button
                        key={a}
                        className={`weekprep-action ${action === a ? "active" : ""}`}
                        onClick={() => setAction(n.id, a)}
                        title={ACTION_HINT[a]}
                      >
                        {ACTION_LABEL[a]}
                      </button>
                    ),
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="attr-footer">
        <div className="weekprep-summary">
          <span>Reconduits : <strong>{summary.carry + summary["carry-reset-checklist"]}</strong></span>
          <span>Archivés : <strong>{summary.archive}</strong></span>
        </div>
        <button className="btn-attribute has-backlog" onClick={handleConfirm}>
          Démarrer la semaine
        </button>
        <p className="muted weekprep-foot">
          Le compteur Pomodoros et les attributions sont remis à zéro.
          L'état actuel est archivé dans l'historique.
        </p>
      </section>
    </aside>
  );
}
