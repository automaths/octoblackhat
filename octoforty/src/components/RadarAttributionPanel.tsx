import { useMemo, useState } from "react";
import type { PomodoroSlot } from "../data/planning";
import type { RadarNode } from "../radarTypes";

export type AttributionDecision =
  | {
      slot_id: string;
      kind: "attributed";
      node_id: string;
      /** Si présent, override la category du slot d'origine (utile pour le
       *  nœud Santé qui distingue sport/sommeil au choix de l'utilisateur). */
      categoryOverride?: string;
      note?: string;
      focus?: 1 | 2 | 3 | 4 | 5;
    }
  | { slot_id: string; kind: "skipped" | "ignored" };

type BucketMeta = { note: string; focus: 0 | 1 | 2 | 3 | 4 | 5 };
const EMPTY_META: BucketMeta = { note: "", focus: 0 };

const SKIP_KEY = "_skipped_";
const HORS_KEY = "_hors_projet_";
const SANTE_SPORT_KEY = "_sante_sport_";
const SANTE_SOMMEIL_KEY = "_sante_sommeil_";

type Props = {
  pendingTravail: PomodoroSlot[];
  pendingSport: PomodoroSlot[];
  pendingSommeil: PomodoroSlot[];
  pendingCdi: PomodoroSlot[];
  travailNodes: RadarNode[];
  santeNodeId: string | null;
  onCommit: (decisions: AttributionDecision[]) => void;
  onClose: () => void;
};

type Bucket = { key: string; name: string; cls?: string };

type SessionSummary = { label: string; count: number; optional: boolean; deep: boolean };

function summarize(slots: PomodoroSlot[]): SessionSummary[] {
  const map = new Map<string, SessionSummary>();
  for (const s of slots) {
    const cur = map.get(s.sessionLabel);
    if (cur) cur.count += 1;
    else
      map.set(s.sessionLabel, {
        label: s.sessionLabel,
        count: 1,
        optional: s.optional === true,
        deep: s.regime === "deep",
      });
  }
  return Array.from(map.values());
}

/** Décide quel slot va à quel bucket dans l'ordre chronologique des slots. */
function dispatch(
  pool: PomodoroSlot[],
  counts: Map<string, number>,
  metas: Map<string, BucketMeta>,
  santeNodeId: string | null,
): AttributionDecision[] {
  const decisions: AttributionDecision[] = [];
  const sorted = [...pool].sort((a, b) => a.start.getTime() - b.start.getTime());
  let cursor = 0;
  for (const [key, count] of counts.entries()) {
    const meta = metas.get(key);
    const note = meta?.note?.trim() || undefined;
    const focus =
      meta && meta.focus > 0 ? (meta.focus as 1 | 2 | 3 | 4 | 5) : undefined;
    for (let i = 0; i < count && cursor < sorted.length; i++) {
      const slot = sorted[cursor++];
      if (key === SKIP_KEY || key === HORS_KEY) {
        decisions.push({ slot_id: slot.id, kind: "skipped" });
      } else if (key === SANTE_SPORT_KEY && santeNodeId) {
        decisions.push({
          slot_id: slot.id,
          kind: "attributed",
          node_id: santeNodeId,
          categoryOverride: "sport",
          note,
          focus,
        });
      } else if (key === SANTE_SOMMEIL_KEY && santeNodeId) {
        decisions.push({
          slot_id: slot.id,
          kind: "attributed",
          node_id: santeNodeId,
          categoryOverride: "sommeil",
          note,
          focus,
        });
      } else {
        decisions.push({
          slot_id: slot.id,
          kind: "attributed",
          node_id: key,
          note,
          focus,
        });
      }
    }
  }
  return decisions;
}

type PoolSectionProps = {
  title: string;
  slots: PomodoroSlot[];
  buckets: Bucket[];
  counts: Map<string, number>;
  onCountsChange: (next: Map<string, number>) => void;
  metas: Map<string, BucketMeta>;
  onMetasChange: (next: Map<string, BucketMeta>) => void;
};

function PoolSection({
  title,
  slots,
  buckets,
  counts,
  onCountsChange,
  metas,
  onMetasChange,
}: PoolSectionProps) {
  const total = slots.length;
  const used = useMemo(() => {
    let s = 0;
    for (const v of counts.values()) s += v;
    return s;
  }, [counts]);
  const remaining = total - used;
  const summaries = useMemo(() => summarize(slots), [slots]);

  if (total === 0) return null;

  function inc(key: string) {
    if (remaining <= 0) return;
    const next = new Map(counts);
    next.set(key, (next.get(key) ?? 0) + 1);
    onCountsChange(next);
  }

  function dec(key: string) {
    const cur = counts.get(key) ?? 0;
    if (cur === 0) return;
    const next = new Map(counts);
    next.set(key, cur - 1);
    onCountsChange(next);
  }

  function setMeta(key: string, patch: Partial<BucketMeta>) {
    const next = new Map(metas);
    const cur = next.get(key) ?? EMPTY_META;
    next.set(key, { ...cur, ...patch });
    onMetasChange(next);
  }

  function isSkipKey(key: string): boolean {
    return key === SKIP_KEY || key === HORS_KEY;
  }

  function isSanteShortcutKey(key: string): boolean {
    return key === SANTE_SPORT_KEY || key === SANTE_SOMMEIL_KEY;
  }

  return (
    <section className="attr-pool-section">
      <h3>{title}</h3>
      <div className="attr-pool">
        <div className="attr-pool-count">
          <span className="attr-pool-num">{remaining}</span>
          <span className="attr-pool-unit">/ {total} P</span>
        </div>
        {summaries.length > 0 && (
          <ul className="attr-pool-detail">
            {summaries.map((s) => (
              <li key={s.label} className={s.optional ? "is-optional" : undefined}>
                {s.label} · <strong>{s.count} P</strong>
                {s.optional && <span className="attr-optional-tag">optionnel</span>}
                {s.deep && <span className="attr-deep-tag" title="Bloc profond : enchaîner 2-3 Pomodoros sans changer de contexte">profond</span>}
              </li>
            ))}
          </ul>
        )}
      </div>
      <ul className="attr-buckets">
        {buckets.map((b) => {
          const cur = counts.get(b.key) ?? 0;
          const meta = metas.get(b.key) ?? EMPTY_META;
          const showMeta =
            cur > 0 && !isSkipKey(b.key) && !isSanteShortcutKey(b.key);
          return (
            <li key={b.key} className={b.cls}>
              <div className="attr-bucket-row">
                <span className="attr-bucket-name">{b.name}</span>
                <div className="attr-bucket-stepper">
                  <button
                    className="attr-step-btn"
                    onClick={() => dec(b.key)}
                    disabled={cur === 0}
                    aria-label="Retirer 1 P"
                  >
                    −
                  </button>
                  <span className="attr-bucket-count">{cur}</span>
                  <button
                    className="attr-step-btn"
                    onClick={() => inc(b.key)}
                    disabled={remaining === 0}
                    aria-label="Ajouter 1 P"
                  >
                    +
                  </button>
                </div>
              </div>
              {showMeta && (
                <div className="attr-bucket-meta">
                  <input
                    className="attr-bucket-note"
                    type="text"
                    placeholder="Sur quoi exactement ? (optionnel)"
                    value={meta.note}
                    onChange={(e) => setMeta(b.key, { note: e.target.value })}
                    maxLength={120}
                  />
                  <div className="attr-bucket-focus">
                    <span className="attr-bucket-focus-label">Focus</span>
                    {([1, 2, 3, 4, 5] as const).map((f) => (
                      <button
                        key={f}
                        className={`attr-focus-btn ${meta.focus >= f ? "active" : ""}`}
                        onClick={() =>
                          setMeta(b.key, { focus: meta.focus === f ? 0 : f })
                        }
                        aria-label={`Focus ${f}`}
                        title={`Focus ${f}/5`}
                      >
                        ⚡
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function RadarAttributionPanel({
  pendingTravail,
  pendingSport,
  pendingSommeil,
  pendingCdi,
  travailNodes,
  santeNodeId,
  onCommit,
  onClose,
}: Props) {
  const [countsTravail, setCountsTravail] = useState<Map<string, number>>(
    new Map(),
  );
  const [countsSante, setCountsSante] = useState<Map<string, number>>(
    new Map(),
  );
  const [metasTravail, setMetasTravail] = useState<Map<string, BucketMeta>>(
    new Map(),
  );
  const [metasSante, setMetasSante] = useState<Map<string, BucketMeta>>(
    new Map(),
  );

  const pendingSante = useMemo(
    () => [...pendingSport, ...pendingSommeil],
    [pendingSport, pendingSommeil],
  );

  const travailBuckets: Bucket[] = [
    ...travailNodes.map((n) => ({ key: n.id, name: n.name })),
    { key: HORS_KEY, name: "Hors-projet (admin, urgence…)", cls: "bucket-hors" },
    ...(santeNodeId
      ? [
          { key: SANTE_SPORT_KEY, name: "🏃 Santé · Sport", cls: "bucket-sante" },
          { key: SANTE_SOMMEIL_KEY, name: "😴 Santé · Sommeil", cls: "bucket-sante" },
        ]
      : []),
    { key: SKIP_KEY, name: "Skip (j'ai pas fait)", cls: "bucket-skip" },
  ];

  const santeBuckets: Bucket[] = santeNodeId
    ? [
        { key: SANTE_SPORT_KEY, name: "🏃 Santé · Sport" },
        { key: SANTE_SOMMEIL_KEY, name: "😴 Santé · Sommeil" },
        { key: SKIP_KEY, name: "Skip (j'ai pas fait)", cls: "bucket-skip" },
      ]
    : [{ key: SKIP_KEY, name: "Skip (j'ai pas fait)", cls: "bucket-skip" }];

  const totalAttribué = sumMap(countsTravail) + sumMap(countsSante);

  function handleCommit() {
    const decisions: AttributionDecision[] = [
      ...dispatch(pendingTravail, countsTravail, metasTravail, santeNodeId),
      ...dispatch(pendingSante, countsSante, metasSante, santeNodeId),
    ];
    // CDI → ignored
    for (const s of pendingCdi) {
      decisions.push({ slot_id: s.id, kind: "ignored" });
    }
    onCommit(decisions);
  }

  const totalToTreat =
    pendingTravail.length +
    pendingSport.length +
    pendingSommeil.length +
    pendingCdi.length;

  return (
    <aside className="radar-panel attribution-panel">
      <header className="radar-panel-header">
        <div>
          <div className="radar-panel-kind">Attribution</div>
          <h2>{totalToTreat} P à traiter</h2>
        </div>
        <button className="details-close" onClick={onClose} aria-label="Fermer">
          ✕
        </button>
      </header>

      <PoolSection
        title="Travail"
        slots={pendingTravail}
        buckets={travailBuckets}
        counts={countsTravail}
        onCountsChange={setCountsTravail}
        metas={metasTravail}
        onMetasChange={setMetasTravail}
      />

      <PoolSection
        title="Santé"
        slots={pendingSante}
        buckets={santeBuckets}
        counts={countsSante}
        onCountsChange={setCountsSante}
        metas={metasSante}
        onMetasChange={setMetasSante}
      />

      {pendingCdi.length > 0 && (
        <section>
          <h3>Ignoré (hors radar)</h3>
          <ul className="attr-ignored">
            <li>CDI · {pendingCdi.length} P (auto-ignoré au commit)</li>
          </ul>
        </section>
      )}

      <section className="attr-footer">
        <div className="attr-remaining">
          Total attribué : <strong>{totalAttribué} P</strong>
        </div>
        <button
          className="btn-attribute has-backlog"
          onClick={handleCommit}
          disabled={totalAttribué === 0 && pendingCdi.length === 0}
        >
          Valider et fermer
        </button>
      </section>
    </aside>
  );
}

function sumMap(m: Map<string, number>): number {
  let s = 0;
  for (const v of m.values()) s += v;
  return s;
}
