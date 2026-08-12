#!/usr/bin/env python3
"""Génère planning_final_v7.ics — REFONTE rythme normal (lever 08:00).

Changements majeurs vs v6 (cycle inversé, lever 01:00) :
- Lever 08:00, coucher 01:00 → sommeil 7h FIXE tous les jours.
- Routine matinale commune : 08:00-08:30 Icos+café.
  - TT (Lun/Mer/Jeu) + WE : 08:30-09:30 Muscu + douche froide.
  - Présentiel (Mar/Ven) : 08:30-09:30 Trajet vélo -> bureau.
- Piscine + jogging SUPPRIMÉS (sport = muscu uniquement).
- Grosse session "Société soirée" tous les jours :
  - Semaine : 19:00-01:00 (12 Pomos), précédée d'une prospection.
  - WE : 18:00-01:00 (14 Pomos).
- Prospection 18:00-19:00 chaque jour de semaine
  (TT : bloc unique 17:30-19:00 = 3 Pomos ; Présentiel : 18:00-19:00 = 2 Pomos).
- WE : plus de sortie ni de CDI — Société toute la journée.

Les blocs de soirée + le coucher débordent après minuit : ils sont émis sur le
JOUR SUIVANT (BYDAY décalé +1) pour s'afficher correctement dans le calendrier.

Conventions de pause longue : "Pause longue" = 10 min (extra=5).
"""

import uuid
from datetime import date, datetime, timedelta, timezone
from pathlib import Path

TODAY = date(2026, 6, 15)

ORDER = ["MO", "TU", "WE", "TH", "FR", "SA", "SU"]
DAY_TO_INT = {d: i for i, d in enumerate(ORDER)}


def first_dtstart(byday_code: str) -> str:
    target = DAY_TO_INT[byday_code]
    cur = TODAY
    for _ in range(7):
        if cur.weekday() == target:
            return cur.strftime("%Y%m%d")
        cur += timedelta(days=1)
    raise ValueError(f"No matching day in 7 days for {byday_code}")


DTSTAMP = datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%SZ")


def shift_day(code: str, days: int) -> str:
    return ORDER[(DAY_TO_INT[code] + days) % 7]


def hhmm(total_min: int) -> str:
    """Minutes depuis 00:00 (du jour de base) -> 'HHMM', modulo 24h."""
    m = total_min % (24 * 60)
    return f"{m // 60:02d}{m % 60:02d}"


def event(summary: str, start_min: int, end_min: int, byday: list[str], desc: str = "") -> str:
    """start_min/end_min = minutes depuis 00:00 du jour de base ; peuvent dépasser
    1440 (après minuit) -> l'événement bascule sur le(s) jour(s) suivant(s)."""
    out = []
    for code in byday:
        day_shift = start_min // (24 * 60)
        eff_code = shift_day(code, day_shift)
        dt = first_dtstart(eff_code)
        uid = str(uuid.uuid4())
        out.append(f"""BEGIN:VEVENT
UID:{uid}
DTSTAMP:{DTSTAMP}
DTSTART;TZID=Europe/Paris:{dt}T{hhmm(start_min)}00
DTEND;TZID=Europe/Paris:{dt}T{hhmm(end_min)}00
SUMMARY:{summary}
DESCRIPTION:{desc}
RRULE:FREQ=WEEKLY;BYDAY={eff_code}
END:VEVENT""")
    return "\n".join(out)


def pomo_block(events: list, prefix: str, start_min: int,
               first_num: int, count: int, byday: list[str],
               long_after_pomo_n: int | None = None, long_pause_extra: int = 0,
               trailing_pause: bool = False) -> int:
    cur = start_min
    for i in range(count):
        pomo_num = first_num + i
        events.append(event(f"{prefix} P{pomo_num}", cur, cur + 25, byday))
        cur += 25
        is_last = (i == count - 1)
        if is_last and not trailing_pause:
            continue
        is_long = (long_after_pomo_n is not None and pomo_num == long_after_pomo_n)
        pause_dur = 5 + (long_pause_extra if is_long else 0)
        label = "Pause longue" if is_long else "Pause"
        events.append(event(label, cur, cur + pause_dur, byday))
        cur += pause_dur
    return cur


def H(h: int, m: int = 0) -> int:
    return h * 60 + m


LMJ = ["MO", "WE", "TH"]      # TT (télétravail)
MAVE = ["TU", "FR"]           # Présentiel (bureau)
WE = ["SA", "SU"]
ALL = LMJ + MAVE + WE

events: list[str] = []

# === Routine matinale commune ===
events.append(event("Icos + cafe", H(8), H(8, 30), ALL))
events.append(event("Musculation", H(8, 30), H(9, 20), LMJ + WE))
events.append(event("Douche froide", H(9, 20), H(9, 30), LMJ + WE))
events.append(event("Trajet velo -> bureau", H(8, 30), H(9, 30), MAVE))

# === TT — Lundi / Mercredi / Jeudi ===
pomo_block(events, "CDI matin", H(9, 30), 1, 5, LMJ, trailing_pause=True)
pomo_block(events, "Prospection midi", H(12), 1, 2, LMJ, trailing_pause=True)
pomo_block(events, "Societe aprem", H(13), 1, 9, LMJ,
           long_after_pomo_n=4, long_pause_extra=5, trailing_pause=False)
pomo_block(events, "Prospection soir", H(17, 30), 1, 3, LMJ, trailing_pause=True)
pomo_block(events, "Societe soiree", H(19), 1, 12, LMJ,
           long_after_pomo_n=6, long_pause_extra=5, trailing_pause=False)
events.append(event("Coucher", H(25), H(25, 5), LMJ,
                    "Coucher direct -> sommeil 7h (lever 08:00)"))

# === Présentiel — Mardi / Vendredi (bureau) ===
pomo_block(events, "CDI matin", H(9, 30), 1, 5, MAVE, trailing_pause=True)
events.append(event("Dejeuner", H(12), H(13), MAVE))
pomo_block(events, "CDI aprem", H(13), 1, 8, MAVE,
           long_after_pomo_n=4, long_pause_extra=5, trailing_pause=False)
events.append(event("Trajet velo -> maison", H(17), H(18), MAVE))
pomo_block(events, "Prospection soir", H(18), 1, 2, MAVE, trailing_pause=True)
pomo_block(events, "Societe soiree", H(19), 1, 12, MAVE,
           long_after_pomo_n=6, long_pause_extra=5, trailing_pause=False)
events.append(event("Coucher", H(25), H(25, 5), MAVE,
                    "Coucher direct -> sommeil 7h (lever 08:00)"))

# === Week-end — Samedi / Dimanche (Société toute la journée) ===
pomo_block(events, "Societe matin", H(9, 30), 1, 7, WE, trailing_pause=True)
events.append(event("Dejeuner", H(13), H(14), WE, "Repas principal du WE"))
pomo_block(events, "Societe aprem", H(14), 1, 8, WE,
           long_after_pomo_n=4, long_pause_extra=5, trailing_pause=False)
pomo_block(events, "Societe soiree", H(18), 1, 14, WE,
           long_after_pomo_n=7, long_pause_extra=5, trailing_pause=False)
events.append(event("Coucher", H(25), H(25, 5), WE,
                    "Coucher direct -> sommeil 7h (lever 08:00)"))

# === Assemblage ICS ===
header = """BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Planning Personnel Pomodoro//FR
CALSCALE:GREGORIAN
METHOD:PUBLISH
X-WR-CALNAME:Planning Hebdomadaire Pomodoro v7
X-WR-TIMEZONE:Europe/Paris
BEGIN:VTIMEZONE
TZID:Europe/Paris
BEGIN:DAYLIGHT
TZOFFSETFROM:+0100
TZOFFSETTO:+0200
TZNAME:CEST
DTSTART:19700329T020000
RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU
END:DAYLIGHT
BEGIN:STANDARD
TZOFFSETFROM:+0200
TZOFFSETTO:+0100
TZNAME:CET
DTSTART:19701025T030000
RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU
END:STANDARD
END:VTIMEZONE
"""

footer = "END:VCALENDAR\n"

ics_content = header + "\n".join(events) + "\n" + footer

out_path = Path.home() / "Downloads" / "planning_final_v7.ics"
out_path.write_text(ics_content, encoding="utf-8")
print(f"Ecrit : {out_path}")
n_vevent = ics_content.count("BEGIN:VEVENT")
print(f"{n_vevent} evenements VEVENT generes")
