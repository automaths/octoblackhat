import type { PomodoroSlot } from "../data/planning";
import type {
  NodeCategory,
  NodeStatus,
  Objective,
  PomodoroAttribution,
  RadarNode,
  WeeklyKpi,
} from "../radarTypes";
import { RadarCalendarView } from "./RadarCalendarView";

type Props = {
  nodes: RadarNode[];
  weekId: string;
  weekStart: Date;
  backlogCount: number;
  allSlots: PomodoroSlot[];
  attributions: PomodoroAttribution[];
  kpis: WeeklyKpi[];
  onIncKpi: (id: string, delta: number) => void;
  onSetKpiTarget: (id: string, target: number) => void;
  todayObjectives: Objective[];
  onToggleObjective: (id: string) => void;
  onClickAttribute: () => void;
  onClickReset: () => void;
  onClickResetCounters: () => void;
  onExport: () => void;
  onImport: (file: File) => void;
};

type SkipStat = {
  total: number;
  done: number;
  skipped: number;
  ignored: number;
  pending: number;
  rate: number;
};

const CATEGORY_LABEL: Record<NodeCategory, string> = {
  travail: "Travail",
  sante: "Santé",
};

const CATEGORY_ORDER: NodeCategory[] = ["travail", "sante"];

const STATUS_LABEL: Record<NodeStatus, { icon: string; label: string; cls: string }> = {
  done: { icon: "✓", label: "done", cls: "state-done" },
  in_progress: { icon: "◐", label: "in progress", cls: "state-in_progress" },
  available: { icon: "○", label: "available", cls: "state-available" },
  missed: { icon: "✗", label: "missed", cls: "state-missed" },
};

function formatWeekId(weekId: string): string {
  const d = new Date(weekId);
  if (isNaN(d.getTime())) return weekId;
  const day = d.getDate();
  const month = d.toLocaleDateString("fr-FR", { month: "short" });
  return `Sem du ${day} ${month}`;
}

function computeSkipStat(
  allSlots: PomodoroSlot[],
  attributions: PomodoroAttribution[],
): SkipStat {
  const attrById = new Map(attributions.map((a) => [a.slot_id, a] as const));
  let total = 0;
  let done = 0;
  let skipped = 0;
  let ignored = 0;
  let pending = 0;
  for (const slot of allSlots) {
    total++;
    const a = attrById.get(slot.id);
    if (!a) pending++;
    else if (a.kind === "skipped") skipped++;
    else if (a.kind === "ignored") ignored++;
    else done++;
  }
  // Skip rate = skipped sur les Pomodoros déjà traités (skip + done), pour
  // éviter qu'il décroisse mécaniquement quand le pending grossit
  const treated = skipped + done;
  return {
    total,
    done,
    skipped,
    ignored,
    pending,
    rate: treated > 0 ? skipped / treated : 0,
  };
}

export function RadarStatsPanel({
  nodes,
  weekId,
  weekStart,
  backlogCount,
  allSlots,
  attributions,
  kpis,
  onIncKpi,
  onSetKpiTarget,
  todayObjectives,
  onToggleObjective,
  onClickAttribute,
  onClickReset,
  onClickResetCounters,
  onExport,
  onImport,
}: Props) {
  const pomodorosByCategory = new Map<NodeCategory, number>();
  const statusCount: Record<NodeStatus, number> = {
    done: 0,
    in_progress: 0,
    available: 0,
    missed: 0,
  };
  let maxPomodoros = 0;
  for (const n of nodes) {
    const prev = pomodorosByCategory.get(n.category) ?? 0;
    const next = prev + n.weekly_state.pomodoros_consumed;
    pomodorosByCategory.set(n.category, next);
    if (next > maxPomodoros) maxPomodoros = next;
    statusCount[n.weekly_state.status] += 1;
  }

  const todayKey = new Date().toISOString().slice(0, 10);

  return (
    <aside className="radar-panel stats-panel">
      <header className="radar-panel-header">
        <div className="radar-panel-kind">Stats semaine</div>
        <h2>{formatWeekId(weekId)}</h2>
      </header>

      {kpis.length > 0 && (
        <section>
          <h3>Objectifs semaine</h3>
          <ul className="kpi-list">
            {kpis.map((k) => {
              const pct =
                k.target > 0
                  ? Math.min(100, Math.round((k.count / k.target) * 100))
                  : 0;
              const reached = k.target > 0 && k.count >= k.target;
              // Compteur du jour : valable seulement si suivi aujourd'hui,
              // sinon on l'affiche à 0 (auto-reset au changement de jour).
              const dayCount =
                k.dailyTarget != null && k.dayKey === todayKey
                  ? k.dayCount ?? 0
                  : 0;
              const dayPct =
                k.dailyTarget && k.dailyTarget > 0
                  ? Math.min(100, Math.round((dayCount / k.dailyTarget) * 100))
                  : 0;
              const dayReached =
                k.dailyTarget != null &&
                k.dailyTarget > 0 &&
                dayCount >= k.dailyTarget;
              return (
                <li key={k.id} className={`kpi-item ${reached ? "kpi-reached" : ""}`}>
                  <div className="kpi-head">
                    <span className="kpi-label">{k.label}</span>
                    <span className="kpi-value">
                      {k.count}
                      <span className="kpi-target">
                        {" / "}
                        <input
                          type="number"
                          className="kpi-target-input"
                          min={0}
                          value={k.target}
                          onChange={(e) =>
                            onSetKpiTarget(k.id, Number(e.target.value) || 0)
                          }
                          aria-label={`Cible ${k.label}`}
                        />
                        {k.unit ? ` ${k.unit}` : ""}
                      </span>
                    </span>
                  </div>
                  <div className="kpi-bar-track">
                    <div className="kpi-bar-fill" style={{ width: `${pct}%` }} />
                  </div>
                  {k.dailyTarget != null && (
                    <div className={`kpi-daily ${dayReached ? "kpi-reached" : ""}`}>
                      <div className="kpi-daily-head">
                        <span>Aujourd'hui</span>
                        <span className="kpi-daily-value">
                          {dayCount} / {k.dailyTarget}
                        </span>
                      </div>
                      <div className="kpi-bar-track kpi-bar-track-sm">
                        <div
                          className="kpi-bar-fill kpi-bar-fill-daily"
                          style={{ width: `${dayPct}%` }}
                        />
                      </div>
                    </div>
                  )}
                  <div className="kpi-controls">
                    <button
                      type="button"
                      className="kpi-btn"
                      onClick={() => onIncKpi(k.id, -1)}
                      disabled={k.count === 0}
                      aria-label={`-1 ${k.label}`}
                    >
                      −1
                    </button>
                    <button
                      type="button"
                      className="kpi-btn kpi-btn-plus"
                      onClick={() => onIncKpi(k.id, 1)}
                      aria-label={`+1 ${k.label}`}
                    >
                      +1
                    </button>
                    <button
                      type="button"
                      className="kpi-btn"
                      onClick={() => onIncKpi(k.id, 5)}
                      aria-label={`+5 ${k.label}`}
                    >
                      +5
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <section>
        <h3>Objectifs du jour</h3>
        {todayObjectives.length === 0 ? (
          <p className="stats-obj-empty">
            Aucun objectif pour aujourd'hui. Ajoute-en dans l'onglet Objectifs.
          </p>
        ) : (
          <ul className="stats-obj-list" role="list">
            {todayObjectives.map((o) => (
              <li
                key={o.id}
                className={`stats-obj-item${o.done ? " stats-obj-item--done" : ""}`}
              >
                <label className="stats-obj-check">
                  <input
                    type="checkbox"
                    checked={o.done}
                    onChange={() => onToggleObjective(o.id)}
                  />
                  <span className="stats-obj-text">{o.text}</span>
                </label>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section>
        <h3>Pomodoros consommés</h3>
        <ul className="stats-bars">
          {CATEGORY_ORDER.map((cat) => {
            const count = pomodorosByCategory.get(cat) ?? 0;
            const pct = maxPomodoros > 0 ? (count / maxPomodoros) * 100 : 0;
            return (
              <li key={cat}>
                <div className="stats-bar-row">
                  <span className="stats-bar-label">{CATEGORY_LABEL[cat]}</span>
                  <span className="stats-bar-value">{count} P</span>
                </div>
                <div className="stats-bar-track">
                  <div
                    className={`stats-bar-fill cat-${cat}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section>
        <h3>État des nœuds</h3>
        <ul className="stats-status">
          {(Object.keys(STATUS_LABEL) as NodeStatus[]).map((s) => (
            <li key={s} className={STATUS_LABEL[s].cls}>
              <span className="stats-status-icon">{STATUS_LABEL[s].icon}</span>
              <span className="stats-status-label">{STATUS_LABEL[s].label}</span>
              <span className="stats-status-count">{statusCount[s]}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="stats-actions">
        <button
          className={`btn-attribute ${backlogCount > 0 ? "has-backlog" : ""}`}
          onClick={onClickAttribute}
          disabled={backlogCount === 0}
        >
          {backlogCount > 0 ? `Attribuer ${backlogCount} P →` : "Aucun P à attribuer"}
        </button>
        <button className="btn-reset" onClick={onClickResetCounters}>
          Reset compteurs (semaine en cours)
        </button>
        <button className="btn-reset" onClick={onClickReset}>
          Préparer la semaine →
        </button>
        <div className="stats-io">
          <button
            type="button"
            className="btn-export"
            onClick={onExport}
            title="Télécharger un JSON avec tout l'état actuel"
          >
            ⤓ Export
          </button>
          <label className="btn-import" title="Importer un JSON exporté précédemment">
            ⤒ Import
            <input
              type="file"
              accept="application/json,.json"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) onImport(f);
                e.target.value = "";
              }}
            />
          </label>
        </div>
      </section>

      {allSlots.length > 0 && (
        <>
          <section>
            <h3>Calendrier hebdo</h3>
            <RadarCalendarView
              weekStart={weekStart}
              allSlots={allSlots}
              attributions={attributions}
            />
          </section>

          {(() => {
            const s = computeSkipStat(allSlots, attributions);
            const pct = Math.round(s.rate * 100);
            return (
              <section>
                <h3>Skip rate</h3>
                <div className="skip-rate-global">
                  <div className="skip-rate-row">
                    <span className="skip-rate-label">{s.total} P écoulés</span>
                    <span
                      className={`skip-rate-pct ${pct >= 50 ? "hot" : pct >= 20 ? "warn" : ""}`}
                    >
                      {pct}%
                    </span>
                  </div>
                  <div className="skip-rate-bar">
                    <div
                      className="skip-rate-fill"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="skip-rate-detail">
                    {s.skipped} skip · {s.done} fait · {s.pending} pending · {s.ignored} ignoré
                  </div>
                </div>
              </section>
            );
          })()}
        </>
      )}
    </aside>
  );
}
