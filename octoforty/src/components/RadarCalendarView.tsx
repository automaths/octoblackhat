import type { PomodoroSlot } from "../data/planning";
import type { PomodoroAttribution } from "../radarTypes";

type Props = {
  weekStart: Date;
  allSlots: PomodoroSlot[]; // tous les slots écoulés de la semaine
  attributions: PomodoroAttribution[];
};

type DayTotals = {
  total: number;
  attributedTravail: number;
  attributedSante: number;
  skipped: number;
  ignored: number;
  pending: number;
};

function dayKey(d: Date): string {
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
}

function isSameDay(a: Date, b: Date): boolean {
  return dayKey(a) === dayKey(b);
}

const DAYS_SHORT = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];

export function RadarCalendarView({
  weekStart,
  allSlots,
  attributions,
}: Props) {
  const attrBySlot = new Map<string, PomodoroAttribution>();
  for (const a of attributions) attrBySlot.set(a.slot_id, a);

  // Calcule le max de slots par jour pour normaliser la largeur visuelle
  let maxPerDay = 0;
  const days: { date: Date; totals: DayTotals }[] = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(weekStart);
    d.setDate(d.getDate() + i);
    const daySlots = allSlots.filter((s) => isSameDay(s.start, d));
    const totals: DayTotals = {
      total: 0,
      attributedTravail: 0,
      attributedSante: 0,
      skipped: 0,
      ignored: 0,
      pending: 0,
    };
    for (const slot of daySlots) {
      totals.total++;
      const a = attrBySlot.get(slot.id);
      if (!a) totals.pending++;
      else if (a.kind === "skipped") totals.skipped++;
      else if (a.kind === "ignored") totals.ignored++;
      else if (a.kind === "attributed") {
        if (a.category === "sport" || a.category === "sommeil") {
          totals.attributedSante++;
        } else {
          totals.attributedTravail++;
        }
      }
    }
    if (totals.total > maxPerDay) maxPerDay = totals.total;
    days.push({ date: d, totals });
  }

  return (
    <div className="cal-view">
      {days.map((day, i) => {
        const t = day.totals;
        const widthPct = maxPerDay > 0 ? (t.total / maxPerDay) * 100 : 0;
        return (
          <div key={i} className="cal-row">
            <div className="cal-day-label">
              {DAYS_SHORT[i]}{" "}
              <span className="cal-day-num">{day.date.getDate()}</span>
            </div>
            <div className="cal-day-track">
              {t.total === 0 ? (
                <div className="cal-empty">—</div>
              ) : (
                <div
                  className="cal-day-bar"
                  style={{ width: `${widthPct}%` }}
                  title={`${t.total} P`}
                >
                  {t.attributedTravail > 0 && (
                    <div
                      className="cal-bit cal-bit-travail"
                      style={{ flexGrow: t.attributedTravail }}
                      title={`Travail : ${t.attributedTravail} P`}
                    />
                  )}
                  {t.attributedSante > 0 && (
                    <div
                      className="cal-bit cal-bit-sante"
                      style={{ flexGrow: t.attributedSante }}
                      title={`Santé : ${t.attributedSante} P`}
                    />
                  )}
                  {t.skipped > 0 && (
                    <div
                      className="cal-bit cal-bit-skipped"
                      style={{ flexGrow: t.skipped }}
                      title={`Skip : ${t.skipped} P`}
                    />
                  )}
                  {t.ignored > 0 && (
                    <div
                      className="cal-bit cal-bit-ignored"
                      style={{ flexGrow: t.ignored }}
                      title={`Ignoré : ${t.ignored} P`}
                    />
                  )}
                  {t.pending > 0 && (
                    <div
                      className="cal-bit cal-bit-pending"
                      style={{ flexGrow: t.pending }}
                      title={`Pending : ${t.pending} P`}
                    />
                  )}
                </div>
              )}
            </div>
            <div className="cal-day-count">{t.total}</div>
          </div>
        );
      })}
      <div className="cal-legend">
        <span>
          <span className="cal-dot cal-bit-travail" />
          travail
        </span>
        <span>
          <span className="cal-dot cal-bit-sante" />
          santé
        </span>
        <span>
          <span className="cal-dot cal-bit-skipped" />
          skip
        </span>
        <span>
          <span className="cal-dot cal-bit-ignored" />
          CDI
        </span>
        <span>
          <span className="cal-dot cal-bit-pending" />
          à attribuer
        </span>
      </div>
    </div>
  );
}
