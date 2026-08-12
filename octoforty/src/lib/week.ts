/** Cas exceptionnels où une semaine ne commence pas un lundi 00:00.
 *  - `start` : moment où la semaine "commence" (= weekStart retourné, et
 *    référence pour générer les slots Pomodoros).
 *  - `until` : fin de la fenêtre d'activation (= lundi suivant 00:00 en général).
 *  - `from`  : optionnel. Moment à partir duquel cet override s'active. Par
 *    défaut = `start`. Utile quand la semaine "logique" commence plus tard que
 *    maintenant (ex : lundi tu décides que la semaine ne démarrera vraiment
 *    que mardi 01:00 — l'override doit déjà être actif aujourd'hui pour
 *    masquer les slots du lundi). */
const WEEK_OVERRIDES: { from?: Date; start: Date; until: Date }[] = [
  // Semaine du 5 mai 2026 : démarre exceptionnellement le mardi à 01:00
  // (le user a démarré le tracker à ce moment précis, pas à minuit lundi).
  {
    start: new Date(2026, 4, 5, 1, 0, 0, 0),
    until: new Date(2026, 4, 11, 0, 0, 0, 0), // lundi 11 mai 00:00
  },
  // Semaine du 18 mai 2026 : démarre exceptionnellement le **jeudi 21 mai à 01:00**
  // (intégration de la routine matinale + nouveau planning, début effectif jeudi).
  // Override actif dès lundi 18 mai 00:00 pour masquer Lun/Mar/Mer.
  {
    from: new Date(2026, 4, 18, 0, 0, 0, 0),
    start: new Date(2026, 4, 21, 1, 0, 0, 0),
    until: new Date(2026, 4, 25, 0, 0, 0, 0), // lundi 25 mai 00:00
  },
  // Semaine du 25 mai 2026 : on discard le lundi 25 mai (journée abandonnée) et la
  // semaine démarre exceptionnellement le **mardi 26 mai à 01:00**.
  // Override actif dès lundi 25 mai 00:00 pour masquer le lundi.
  {
    from: new Date(2026, 4, 25, 0, 0, 0, 0),
    start: new Date(2026, 4, 26, 1, 0, 0, 0),
    until: new Date(2026, 5, 1, 0, 0, 0, 0), // lundi 1 juin 00:00
  },
  // Semaine du 1 juin 2026 : reset à 0, la nouvelle semaine démarre lundi
  // 1 juin à 01:00 (lever 01:00), pas à minuit. Override actif dès lundi
  // 1 juin 00:00 pour masquer le créneau 00:00–01:00.
  {
    from: new Date(2026, 5, 1, 0, 0, 0, 0),
    start: new Date(2026, 5, 1, 1, 0, 0, 0),
    until: new Date(2026, 5, 8, 0, 0, 0, 0), // lundi 8 juin 00:00
  },
  // Semaine du 15 juin 2026 : la semaine démarre exceptionnellement le
  // **mercredi 17 juin à 01:00** (lever 01:00). Override actif dès lundi
  // 15 juin 00:00 pour masquer lundi 15, mardi 16 et le créneau 00:00–01:00.
  {
    from: new Date(2026, 5, 15, 0, 0, 0, 0),
    start: new Date(2026, 5, 17, 1, 0, 0, 0),
    until: new Date(2026, 5, 22, 0, 0, 0, 0), // lundi 22 juin 00:00
  },
];

export function weekStartOf(now: Date): Date {
  for (const o of WEEK_OVERRIDES) {
    const activeFrom = o.from ?? o.start;
    if (now >= activeFrom && now < o.until) return new Date(o.start);
  }
  const d = new Date(now);
  d.setHours(0, 0, 0, 0);
  const day = d.getDay(); // 0 = dim, 1 = lun
  const diff = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diff);
  return d;
}

export function formatWeekId(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}
