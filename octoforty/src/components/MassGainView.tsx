import { useMemo, useState } from "react";
import { useMassGain, localDateKey } from "../hooks/useMassGain";
import {
  MEAL_CATEGORIES,
  MEAL_EXAMPLES,
  type Macros,
  type MassGainNote,
  type MassGainTargets,
  type MealExample,
} from "../data/massGain";

const NOTE_PLACEHOLDER =
  "Note ce que tu manges, comme ça te vient —\n" +
  "ex : « 3 œufs durs, shaker mass, 200g skyr + granola, poignée d'amandes »";

type GaugeProps = {
  label: string;
  unit: string;
  value: number; // estimé
  target: number;
  accent: string;
};

function Gauge({ label, unit, value, target, accent }: GaugeProps) {
  const pct = target > 0 ? Math.min(100, Math.round((value / target) * 100)) : 0;
  const remaining = Math.max(0, target - value);
  return (
    <div className="mg-gauge">
      <div className="mg-gauge-head">
        <span className="mg-gauge-label">{label}</span>
        <span className="mg-gauge-val">
          {value}
          <span className="mg-gauge-target"> / {target} {unit}</span>
        </span>
      </div>
      <div className="mg-gauge-bar" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
        <div className="mg-gauge-fill" style={{ width: `${pct}%`, background: accent }} />
      </div>
      <div className="mg-gauge-rest">
        {remaining > 0 ? `reste ${remaining} ${unit}` : "cible atteinte ✓"}
      </div>
    </div>
  );
}

export function MassGainView() {
  const mg = useMassGain();
  const todayKey = localDateKey();
  const day = mg.getDay(todayKey);

  const activeCount = day.notes.filter((n) => n.active && n.text.trim() !== "").length;
  const [weightDraft, setWeightDraft] = useState(day.weight != null ? String(day.weight) : "");
  const [editTargets, setEditTargets] = useState(false);

  const est: Macros = day.estimate ?? { kcal: 0, p: 0, g: 0, l: 0 };
  const t = mg.targets;

  const dateLabel = useMemo(
    () =>
      new Intl.DateTimeFormat("fr-FR", { weekday: "long", day: "numeric", month: "long" }).format(
        new Date(),
      ),
    [],
  );

  function handleAdvice() {
    mg.requestAdvice(todayKey);
  }

  function saveWeight() {
    const v = parseFloat(weightDraft.replace(",", "."));
    mg.setWeight(todayKey, Number.isFinite(v) ? v : null);
  }

  return (
    <div className="massgain-view">
      <div className="mg-inner">
      <div className="mg-header">
        <h2>Prise de masse</h2>
        <span className="mg-date">{dateLabel}</span>
      </div>

      {/* Bandeau cibles */}
      <section className="mg-targets">
        <div className="mg-targets-row">
          <span className="mg-targets-title">Cibles du jour</span>
          <button type="button" className="mg-link" onClick={() => setEditTargets((v) => !v)}>
            {editTargets ? "Fermer" : "Ajuster"}
          </button>
        </div>
        {editTargets ? (
          <TargetEditor targets={t} onSave={(nt) => { mg.setTargets(nt); setEditTargets(false); }} />
        ) : (
          <div className="mg-targets-chips">
            <span className="mg-chip">{t.kcal} kcal</span>
            <span className="mg-chip">{t.p} g prot</span>
            <span className="mg-chip">{t.g} g gluc</span>
            <span className="mg-chip">{t.l} g lip</span>
          </div>
        )}
      </section>

      {/* Jauges « reste à manger » */}
      <section className="mg-gauges">
        <Gauge label="Calories" unit="kcal" value={est.kcal} target={t.kcal} accent="#e8893b" />
        <Gauge label="Protéines" unit="g" value={est.p} target={t.p} accent="#3bb0e8" />
        <Gauge label="Glucides" unit="g" value={est.g} target={t.g} accent="#7ad15a" />
        <Gauge label="Lipides" unit="g" value={est.l} target={t.l} accent="#e8c63b" />
      </section>

      {/* Notes persistantes du jour — le coach agrège celles qui sont actives */}
      <section className="mg-log">
        <div className="mg-notes-head">
          <span className="mg-notes-title">Notes du jour</span>
          <span className="mg-notes-hint">
            Coche les notes à inclure — le coach prend toutes les actives en entrée.
          </span>
        </div>

        <ul className="mg-notes" role="list">
          {day.notes.map((note) => (
            <NoteRow
              key={note.id}
              note={note}
              onToggle={() => mg.toggleNoteActive(todayKey, note.id)}
              onLabel={(label) => mg.updateNote(todayKey, note.id, { label })}
              onText={(text) => mg.updateNote(todayKey, note.id, { text })}
              onRemove={() => mg.removeNote(todayKey, note.id)}
            />
          ))}
        </ul>

        <button type="button" className="mg-note-add" onClick={() => mg.addNote(todayKey)}>
          + Ajouter une note
        </button>

        <button
          type="button"
          className="mg-advice-btn"
          onClick={handleAdvice}
          disabled={activeCount === 0}
          title={activeCount === 0 ? "Active au moins une note avec du texte" : undefined}
        >
          Demander l'avis du coach
          {activeCount > 0 ? ` (${activeCount} note${activeCount > 1 ? "s" : ""})` : ""}
        </button>
      </section>

      {/* Encart verdict */}
      {day.estimate && (
        <section className="mg-verdict">
          <p className="mg-verdict-text">📊 {day.estimate.verdict}</p>
          <p className="mg-verdict-sugg">💡 {day.estimate.suggestion}</p>
        </section>
      )}

      {/* Pesée */}
      <section className="mg-weigh">
        <label className="mg-weigh-label" htmlFor="mg-weight">
          Pesée du matin
        </label>
        <div className="mg-weigh-row">
          <input
            id="mg-weight"
            type="text"
            inputMode="decimal"
            className="mg-weigh-input"
            value={weightDraft}
            onChange={(e) => setWeightDraft(e.target.value)}
            onBlur={saveWeight}
            placeholder="65.0"
            aria-label="Poids du jour en kg"
          />
          <span className="mg-weigh-unit">kg</span>
        </div>
      </section>

      {/* Banque d'exemples de repas */}
      <section className="mg-ideas">
        <div className="mg-ideas-head">
          <h3>Idées de repas</h3>
          <p className="mg-ideas-hint">
            Végé, no-cook / shakers. Marque tes favoris avec ★ — dis-moi aussi ceux qui te parlent.
          </p>
        </div>
        {MEAL_CATEGORIES.map((cat) => {
          const meals = MEAL_EXAMPLES.filter((m) => m.category === cat.key);
          return (
            <div key={cat.key} className="mg-ideas-group">
              <h4 className="mg-ideas-title">{cat.title}</h4>
              <ul className="mg-meal-list" role="list">
                {meals.map((m) => (
                  <MealCard
                    key={m.id}
                    meal={m}
                    fav={mg.favorites.includes(m.id)}
                    onToggleFav={() => mg.toggleFavorite(m.id)}
                  />
                ))}
              </ul>
            </div>
          );
        })}
      </section>
      </div>
    </div>
  );
}

function NoteRow({
  note,
  onToggle,
  onLabel,
  onText,
  onRemove,
}: {
  note: MassGainNote;
  onToggle: () => void;
  onLabel: (v: string) => void;
  onText: (v: string) => void;
  onRemove: () => void;
}) {
  return (
    <li className={`mg-note${note.active ? "" : " mg-note--off"}`}>
      <div className="mg-note-head">
        <input
          type="checkbox"
          className="mg-note-check"
          checked={note.active}
          onChange={onToggle}
          aria-label={note.active ? "Désactiver cette note" : "Activer cette note"}
        />
        <input
          type="text"
          className="mg-note-label"
          value={note.label}
          onChange={(e) => onLabel(e.target.value)}
          placeholder="Repas / moment (ex : Petit-déj)"
          aria-label="Libellé de la note"
        />
        <button
          type="button"
          className="mg-note-del"
          onClick={onRemove}
          aria-label="Supprimer cette note"
          title="Supprimer"
        >
          ✕
        </button>
      </div>
      <textarea
        className="mg-log-text mg-note-text"
        value={note.text}
        onChange={(e) => onText(e.target.value)}
        placeholder={NOTE_PLACEHOLDER}
        rows={3}
        aria-label={`Contenu de la note ${note.label || ""}`}
      />
    </li>
  );
}

function MealCard({
  meal,
  fav,
  onToggleFav,
}: {
  meal: MealExample;
  fav: boolean;
  onToggleFav: () => void;
}) {
  const { macros: ma } = meal;
  return (
    <li className={`mg-meal${fav ? " mg-meal--fav" : ""}`}>
      <button
        type="button"
        className={`mg-meal-star${fav ? " is-fav" : ""}`}
        aria-pressed={fav}
        aria-label={fav ? `Retirer ${meal.label} des favoris` : `Marquer ${meal.label} comme favori`}
        onClick={onToggleFav}
      >
        {fav ? "★" : "☆"}
      </button>
      <div className="mg-meal-body">
        <div className="mg-meal-top">
          <span className="mg-meal-label">
            {meal.emoji} {meal.label}
          </span>
          <span className="mg-meal-kcal">{ma.kcal} kcal</span>
        </div>
        <p className="mg-meal-compo">{meal.composition}</p>
        {meal.variants && meal.variants.length > 0 && (
          <ul className="mg-meal-variants" role="list">
            {meal.variants.map((v) => (
              <li key={v.label}>
                <b>{v.label}</b> — {v.swap}
              </li>
            ))}
          </ul>
        )}
        <div className="mg-meal-macros">
          <span>{ma.p} P</span>
          <span>{ma.g} G</span>
          <span>{ma.l} L</span>
        </div>
      </div>
    </li>
  );
}

function TargetEditor({ targets, onSave }: { targets: MassGainTargets; onSave: (t: MassGainTargets) => void }) {
  const [k, setK] = useState(String(targets.kcal));
  const [p, setP] = useState(String(targets.p));
  const [g, setG] = useState(String(targets.g));
  const [l, setL] = useState(String(targets.l));

  function num(s: string, fallback: number): number {
    const v = parseInt(s, 10);
    return Number.isFinite(v) && v > 0 ? v : fallback;
  }

  return (
    <div className="mg-target-editor">
      <label>kcal <input value={k} onChange={(e) => setK(e.target.value)} inputMode="numeric" /></label>
      <label>prot <input value={p} onChange={(e) => setP(e.target.value)} inputMode="numeric" /></label>
      <label>gluc <input value={g} onChange={(e) => setG(e.target.value)} inputMode="numeric" /></label>
      <label>lip <input value={l} onChange={(e) => setL(e.target.value)} inputMode="numeric" /></label>
      <button
        type="button"
        className="mg-link"
        onClick={() =>
          onSave({
            kcal: num(k, targets.kcal),
            p: num(p, targets.p),
            g: num(g, targets.g),
            l: num(l, targets.l),
          })
        }
      >
        Enregistrer
      </button>
    </div>
  );
}
