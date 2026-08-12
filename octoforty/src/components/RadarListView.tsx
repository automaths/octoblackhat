import type { NodeStatus, RadarNode } from "../radarTypes";

type Props = {
  nodes: RadarNode[];
  selectedId: string | null;
  onSelect: (id: string | null) => void;
};

const STATUS_LABEL: Record<NodeStatus, string> = {
  done: "Terminé",
  in_progress: "En cours",
  available: "Disponible",
  missed: "Manqué",
};

const RING_LABEL = ["Centre", "Anneau 1", "Anneau 2", "Anneau 3", "Anneau 4", "Anneau 5"];

/** Vue liste sémantique équivalente au radar SVG.
 *  - Boutons natifs : focus clavier + Enter/Espace gratuits
 *  - aria-pressed pour signaler la sélection
 *  - Tri par anneau puis par angle pour rester cohérent avec le radar */
export function RadarListView({ nodes, selectedId, onSelect }: Props) {
  const sorted = [...nodes].sort((a, b) => {
    if (a.ring !== b.ring) return a.ring - b.ring;
    return a.position_angle - b.position_angle;
  });

  return (
    <div className="radar-list-view">
      <h2>Nœuds du radar</h2>
      <ul className="radar-list" role="list">
        {sorted.map((n) => {
          const ws = n.weekly_state;
          const checklistDone = ws.checklist.filter((c) => c.done).length;
          const total = ws.checklist.length;
          const isSelected = n.id === selectedId;
          const checklistInfo =
            total > 0 ? ` · checklist ${checklistDone}/${total}` : "";
          return (
            <li key={n.id}>
              <button
                type="button"
                className="radar-list-btn"
                aria-pressed={isSelected}
                onClick={() => onSelect(isSelected ? null : n.id)}
              >
                <span>
                  <span className="radar-list-name">{n.name}</span>
                  <span className="radar-list-meta">
                    {RING_LABEL[n.ring]} · {STATUS_LABEL[ws.status]}
                    {checklistInfo}
                  </span>
                </span>
                <span className="radar-list-count" aria-label={`${ws.pomodoros_consumed} Pomodoros`}>
                  {ws.pomodoros_consumed} P
                </span>
                <span
                  className={`details-state ${stateCls(ws.status)}`}
                  aria-hidden="true"
                >
                  {STATUS_LABEL[ws.status]}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function stateCls(s: NodeStatus): string {
  return `state-${s}`;
}
