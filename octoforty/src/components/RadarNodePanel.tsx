import type { NodeStatus, RadarNode } from "../radarTypes";

type HistoryEntry = { weekId: string; pomodoros: number; status: NodeStatus };

type WorklogEntry = {
  date: string;
  count: number;
  note?: string;
  focus?: number;
  category?: string;
};

type Props = {
  node: RadarNode;
  onUpdate: (updated: RadarNode) => void;
  onClose: () => void;
  history?: HistoryEntry[];
  /** Breakdown sport/sommeil pour le nœud Santé uniquement. */
  santeBreakdown?: { sport: number; sommeil: number };
  /** Worklog chronologique du nœud (depuis attributions). */
  worklog?: WorklogEntry[];
};

const STATUS_BADGE: Record<NodeStatus, { label: string; cls: string }> = {
  done: { label: "Done", cls: "state-done" },
  in_progress: { label: "In progress", cls: "state-in_progress" },
  available: { label: "Available", cls: "state-available" },
  missed: { label: "Missed", cls: "state-missed" },
};

const STATUS_ACTIONS: { status: NodeStatus; label: string }[] = [
  { status: "in_progress", label: "Marquer en cours" },
  { status: "done", label: "Marquer done" },
  { status: "missed", label: "Marquer missed" },
];

function formatLogDate(iso: string): string {
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  return d.toLocaleString("fr-FR", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function RadarNodePanel({
  node,
  onUpdate,
  onClose,
  history,
  santeBreakdown,
  worklog,
}: Props) {
  const ws = node.weekly_state;
  const validated = ws.checklist.filter((c) => c.done).length;
  const total = ws.checklist.length;
  const pct = total > 0 ? (validated / total) * 100 : 0;

  function toggleChecklist(idx: number) {
    const newChecklist = ws.checklist.map((item, i) =>
      i === idx ? { ...item, done: !item.done } : item,
    );
    onUpdate({
      ...node,
      weekly_state: { ...ws, checklist: newChecklist },
    });
  }

  function setStatus(status: NodeStatus) {
    onUpdate({
      ...node,
      weekly_state: { ...ws, status },
    });
  }

  return (
    <aside className="radar-panel node-panel">
      <header className="radar-panel-header">
        <div>
          <div className={`radar-panel-kind cat-${node.category}`}>
            {node.category} · anneau {node.ring}
          </div>
          <h2>{node.name}</h2>
          <span className={`details-state ${STATUS_BADGE[ws.status].cls}`}>
            {STATUS_BADGE[ws.status].label}
          </span>
        </div>
        <button className="details-close" onClick={onClose} aria-label="Fermer">
          ✕
        </button>
      </header>

      <section>
        <h3>Pomodoros consommés</h3>
        <div className="node-pomodoros">
          <span className="node-pomodoros-count">{ws.pomodoros_consumed}</span>
          <span className="node-pomodoros-unit">P</span>
        </div>
        {santeBreakdown && (
          <div className="node-sante-breakdown">
            <span>🏃 Sport : <strong>{santeBreakdown.sport} P</strong></span>
            <span>😴 Sommeil : <strong>{santeBreakdown.sommeil} P</strong></span>
          </div>
        )}
      </section>

      {total > 0 && (
        <section>
          <h3>Pré-requis hebdo</h3>
          <ul className="node-checklist">
            {ws.checklist.map((item, i) => (
              <li key={i}>
                <label>
                  <input
                    type="checkbox"
                    checked={item.done}
                    onChange={() => toggleChecklist(i)}
                  />
                  <span className={item.done ? "checked" : ""}>{item.label}</span>
                </label>
              </li>
            ))}
          </ul>
          <div className="node-checklist-progress">
            <div className="node-checklist-bar">
              <div
                className="node-checklist-fill"
                style={{ width: `${pct}%` }}
              />
            </div>
            <span className="node-checklist-count">
              {validated} / {total} validés
            </span>
          </div>
        </section>
      )}

      <section>
        <h3>Statut</h3>
        <div className="node-actions">
          {STATUS_ACTIONS.filter((a) => a.status !== ws.status).map((a) => (
            <button
              key={a.status}
              className={`btn-status ${STATUS_BADGE[a.status].cls}`}
              onClick={() => setStatus(a.status)}
            >
              {a.label}
            </button>
          ))}
        </div>
      </section>

      {worklog && worklog.length > 0 && (
        <section>
          <h3>Worklog</h3>
          <ul className="node-worklog">
            {worklog.map((w, i) => (
              <li key={i}>
                <div className="node-worklog-head">
                  <span className="node-worklog-date">{formatLogDate(w.date)}</span>
                  <span className="node-worklog-count">{w.count} P</span>
                  {w.focus && (
                    <span className="node-worklog-focus" title={`Focus ${w.focus}/5`}>
                      {"⚡".repeat(w.focus)}
                    </span>
                  )}
                  {w.category && node.category === "sante" && (
                    <span className="node-worklog-cat">
                      {w.category === "sport" ? "🏃" : "😴"}
                    </span>
                  )}
                </div>
                {w.note && <div className="node-worklog-note">{w.note}</div>}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section>
        <h3>Historique 4 semaines</h3>
        {history && history.length > 0 ? (
          <ul className="node-history">
            {history.map((h) => (
              <li key={h.weekId}>
                <span className="node-history-week">{h.weekId}</span>
                <span className="node-history-pomodoros">{h.pomodoros} P</span>
                <span
                  className={`node-history-status ${STATUS_BADGE[h.status].cls}`}
                >
                  {STATUS_BADGE[h.status].label}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="muted">Pas d'historique disponible</p>
        )}
      </section>
    </aside>
  );
}
