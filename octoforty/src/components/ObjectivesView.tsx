import { useMemo, useState } from "react";
import type { DailyObjectives, Objective } from "../radarTypes";

type Props = {
  daily: DailyObjectives;
  setDaily: (v: DailyObjectives) => void;
  todo: Objective[];
  setTodo: (v: Objective[]) => void;
};

function newId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `obj-${Date.now()}-${Math.floor(Math.random() * 1e6)}`;
}

function isoDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/** Lundi 00:00 de la semaine contenant `d` (semaine calendaire ISO, lundi → dimanche). */
function mondayOf(d: Date): Date {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  const day = x.getDay(); // 0 = dim, 1 = lun
  x.setDate(x.getDate() + (day === 0 ? -6 : 1 - day));
  return x;
}

const dayFmt = new Intl.DateTimeFormat("fr-FR", {
  weekday: "long",
  day: "numeric",
  month: "long",
});

type DayCardProps = {
  date: Date;
  isToday: boolean;
  items: Objective[];
  onAdd: (text: string) => void;
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
};

function DayCard({ date, isToday, items, onAdd, onToggle, onRemove }: DayCardProps) {
  const [draft, setDraft] = useState("");
  const doneCount = items.filter((it) => it.done).length;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    onAdd(text);
    setDraft("");
  }

  const label = dayFmt.format(date);

  return (
    <section className={`obj-day${isToday ? " obj-day--today" : ""}`}>
      <header className="obj-day-head">
        <h3>{label}</h3>
        <span className="obj-day-count">
          {items.length > 0 ? `${doneCount}/${items.length}` : "—"}
          {isToday && <span className="obj-today-badge">aujourd'hui</span>}
        </span>
      </header>

      <ul className="obj-list" role="list">
        {items.length === 0 && (
          <li className="obj-empty">Aucun objectif pour ce jour.</li>
        )}
        {items.map((it) => (
          <li key={it.id} className={`obj-item${it.done ? " obj-item--done" : ""}`}>
            <label className="obj-check">
              <input
                type="checkbox"
                checked={it.done}
                onChange={() => onToggle(it.id)}
              />
              <span className="obj-text">{it.text}</span>
            </label>
            <button
              type="button"
              className="obj-remove"
              aria-label={`Supprimer « ${it.text} »`}
              onClick={() => onRemove(it.id)}
            >
              ×
            </button>
          </li>
        ))}
      </ul>

      <form className="obj-add" onSubmit={submit}>
        <input
          type="text"
          placeholder="Nouvel objectif…"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          aria-label={`Ajouter un objectif — ${label}`}
        />
        <button type="submit" className="obj-add-btn" aria-label="Ajouter">
          +
        </button>
      </form>
    </section>
  );
}

export function ObjectivesView({ daily, setDaily, todo, setTodo }: Props) {
  const [weekOffset, setWeekOffset] = useState(0);
  const [todoDraft, setTodoDraft] = useState("");

  const todayIso = isoDate(new Date());

  const weekDays = useMemo(() => {
    const base = mondayOf(new Date());
    base.setDate(base.getDate() + weekOffset * 7);
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(base);
      d.setDate(d.getDate() + i);
      return d;
    });
  }, [weekOffset]);

  const weekLabel = useMemo(() => {
    const first = weekDays[0]!;
    const last = weekDays[6]!;
    const f = new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "short" });
    return `${f.format(first)} → ${f.format(last)}`;
  }, [weekDays]);

  function mutateDay(key: string, fn: (items: Objective[]) => Objective[]) {
    setDaily({ ...daily, [key]: fn(daily[key] ?? []) });
  }

  // ----- Todo générale -----
  function addTodo(e: React.FormEvent) {
    e.preventDefault();
    const text = todoDraft.trim();
    if (!text) return;
    setTodo([...todo, { id: newId(), text, done: false }]);
    setTodoDraft("");
  }
  const todoDone = todo.filter((t) => t.done).length;

  return (
    <div className="objectives-view">
      <div className="obj-header">
        <h2>Objectifs</h2>
        <div className="obj-week-nav" role="group" aria-label="Navigation semaine">
          <button type="button" onClick={() => setWeekOffset((o) => o - 1)} aria-label="Semaine précédente">
            ‹
          </button>
          <span className="obj-week-label">
            {weekLabel}
            {weekOffset === 0 && <em> · cette semaine</em>}
          </span>
          <button type="button" onClick={() => setWeekOffset((o) => o + 1)} aria-label="Semaine suivante">
            ›
          </button>
          {weekOffset !== 0 && (
            <button type="button" className="obj-week-today" onClick={() => setWeekOffset(0)}>
              Aujourd'hui
            </button>
          )}
        </div>
      </div>

      <div className="obj-days">
        {weekDays.map((d) => {
          const key = isoDate(d);
          return (
            <DayCard
              key={key}
              date={d}
              isToday={key === todayIso}
              items={daily[key] ?? []}
              onAdd={(text) =>
                mutateDay(key, (items) => [...items, { id: newId(), text, done: false }])
              }
              onToggle={(id) =>
                mutateDay(key, (items) =>
                  items.map((it) => (it.id === id ? { ...it, done: !it.done } : it)),
                )
              }
              onRemove={(id) =>
                mutateDay(key, (items) => items.filter((it) => it.id !== id))
              }
            />
          );
        })}
      </div>

      <section className="obj-todo">
        <header className="obj-todo-head">
          <h3>Todo générale</h3>
          <span className="obj-day-count">
            {todo.length > 0 ? `${todoDone}/${todo.length}` : "—"}
          </span>
        </header>
        <p className="obj-todo-hint">
          Objectifs non rattachés à un jour précis — le backlog à caser quand tu peux.
        </p>
        <ul className="obj-list" role="list">
          {todo.length === 0 && <li className="obj-empty">Rien en attente.</li>}
          {todo.map((it) => (
            <li key={it.id} className={`obj-item${it.done ? " obj-item--done" : ""}`}>
              <label className="obj-check">
                <input
                  type="checkbox"
                  checked={it.done}
                  onChange={() =>
                    setTodo(todo.map((t) => (t.id === it.id ? { ...t, done: !t.done } : t)))
                  }
                />
                <span className="obj-text">{it.text}</span>
              </label>
              <button
                type="button"
                className="obj-remove"
                aria-label={`Supprimer « ${it.text} »`}
                onClick={() => setTodo(todo.filter((t) => t.id !== it.id))}
              >
                ×
              </button>
            </li>
          ))}
        </ul>
        <form className="obj-add" onSubmit={addTodo}>
          <input
            type="text"
            placeholder="Ajouter au backlog…"
            value={todoDraft}
            onChange={(e) => setTodoDraft(e.target.value)}
            aria-label="Ajouter à la todo générale"
          />
          <button type="submit" className="obj-add-btn" aria-label="Ajouter">
            +
          </button>
        </form>
      </section>
    </div>
  );
}
