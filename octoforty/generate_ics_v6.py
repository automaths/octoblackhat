#!/usr/bin/env python3
"""Génère planning_final_v6.ics — décomposition fine Pomodoro + pause, sans émojis.

Différences vs v5 :
- Titres sans émojis (Google Calendar / Apple Calendar n'ont pas tous une bonne lisibilité).
- Pattern C (WE) corrigé : Société matin P1→P11 finit à 11:40 (au lieu de 11:30),
  avec UNE seule pause longue 20 min après P5 (au lieu de 2 pauses), conforme à la
  convention "Société matin : pause longue 20 min après P5". Déjeuner WE 11:40–13:30.
"""

import uuid
from datetime import date, datetime, timedelta, timezone
from pathlib import Path

# Démarrage du planning : 1ère occurrence à partir d'aujourd'hui.
TODAY = date(2026, 6, 16)

DAY_TO_INT = {"MO": 0, "TU": 1, "WE": 2, "TH": 3, "FR": 4, "SA": 5, "SU": 6}


def first_dtstart(byday: list[str]) -> str:
    target_ints = {DAY_TO_INT[d] for d in byday}
    cur = TODAY
    for _ in range(7):
        if cur.weekday() in target_ints:
            return cur.strftime("%Y%m%d")
        cur += timedelta(days=1)
    raise ValueError(f"No matching day in 7 days for {byday}")


DTSTAMP = datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%SZ")


def event(summary: str, hh_start: str, hh_end: str, byday: list[str], desc: str = "") -> str:
    dt = first_dtstart(byday)
    h_start = hh_start.replace(":", "")
    h_end = hh_end.replace(":", "")
    uid = str(uuid.uuid4())
    byday_str = ",".join(byday)
    return f"""BEGIN:VEVENT
UID:{uid}
DTSTAMP:{DTSTAMP}
DTSTART;TZID=Europe/Paris:{dt}T{h_start}00
DTEND;TZID=Europe/Paris:{dt}T{h_end}00
SUMMARY:{summary}
DESCRIPTION:{desc}
RRULE:FREQ=WEEKLY;BYDAY={byday_str}
END:VEVENT"""


def add_min(h: int, m: int, delta: int) -> tuple[int, int]:
    total = h * 60 + m + delta
    return total // 60, total % 60


def time_str(h: int, m: int) -> str:
    return f"{h:02d}:{m:02d}"


def pomo_block(events: list, prefix: str, start_h: int, start_m: int,
               first_num: int, count: int, byday: list[str],
               long_after_pomo_n: int | None = None, long_pause_extra: int = 0,
               trailing_pause: bool = False) -> None:
    cur_h, cur_m = start_h, start_m
    for i in range(count):
        pomo_num = first_num + i
        end_h, end_m = add_min(cur_h, cur_m, 25)
        events.append(event(f"{prefix} P{pomo_num}",
                            time_str(cur_h, cur_m), time_str(end_h, end_m), byday))
        cur_h, cur_m = end_h, end_m
        is_last = (i == count - 1)
        if is_last and not trailing_pause:
            continue
        pause_dur = 5
        is_long = (long_after_pomo_n is not None and pomo_num == long_after_pomo_n)
        if is_long:
            pause_dur += long_pause_extra
        end_h, end_m = add_min(cur_h, cur_m, pause_dur)
        label = "Pause longue" if is_long else "Pause"
        events.append(event(label, time_str(cur_h, cur_m), time_str(end_h, end_m), byday))
        cur_h, cur_m = end_h, end_m


LMJ = ["MO", "WE", "TH"]
MAVE = ["TU", "FR"]
WE = ["SA", "SU"]
LMJ_MAVE = LMJ + MAVE

events: list[str] = []

# === Routine matinale LMJ + Ma/Ve (lever 01:00) ===
events.append(event("Icos + cafe", "01:00", "01:10", LMJ_MAVE))
events.append(event("Societe P1 (routine)", "01:10", "01:35", LMJ_MAVE,
                    "Pomo P1 de la session Societe matin"))
events.append(event("Musculation", "01:35", "02:05", LMJ_MAVE))
events.append(event("Douche froide", "02:05", "02:15", LMJ_MAVE))

# === Routine WE (lever 00:00) ===
events.append(event("Icos + cafe (lever 00:00)", "00:00", "00:10", WE))

# === Pattern A — Lundi / Mercredi / Jeudi ===
pomo_block(events, "Societe matin", 2, 15, 2, 9, LMJ,
           long_after_pomo_n=5, long_pause_extra=15, trailing_pause=False)
events.append(event("Piscine (trajet + nage)", "06:55", "07:50", LMJ))
events.append(event("Jogging", "07:50", "08:25", LMJ, "35 min compresse"))
pomo_block(events, "Prospection matin", 8, 25, 1, 2, LMJ, trailing_pause=True)
pomo_block(events, "CDI matin", 9, 25, 1, 5, LMJ, trailing_pause=True)
pomo_block(events, "Prospection midi", 11, 55, 1, 2, LMJ, trailing_pause=True)
pomo_block(events, "Societe aprem", 12, 55, 1, 8, LMJ,
           long_after_pomo_n=4, long_pause_extra=5, trailing_pause=False)
pomo_block(events, "Prospection soir", 16, 55, 1, 3, LMJ, trailing_pause=True)
events.append(event("Coucher", "18:25", "18:30", LMJ,
                    "Coucher direct -> sommeil 6h35"))

# === Pattern B — Mardi / Vendredi (bureau) ===
pomo_block(events, "Societe matin", 2, 15, 2, 9, MAVE,
           long_after_pomo_n=5, long_pause_extra=15, trailing_pause=False)
events.append(event("Piscine (trajet + nage)", "06:55", "07:50", MAVE))
events.append(event("Trajet velo -> bureau", "07:50", "08:35", MAVE))
pomo_block(events, "Prospection bureau", 8, 35, 1, 2, MAVE,
           trailing_pause=False)
pomo_block(events, "CDI matin", 9, 30, 1, 5, MAVE, trailing_pause=True)
events.append(event("Dejeuner", "12:00", "13:00", MAVE))
pomo_block(events, "CDI aprem", 13, 0, 1, 8, MAVE,
           long_after_pomo_n=4, long_pause_extra=5, trailing_pause=False)
events.append(event("Trajet velo -> maison", "17:00", "17:45", MAVE))
events.append(event("Coucher", "17:45", "17:50", MAVE,
                    "Coucher direct -> sommeil 7h15"))

# === Pattern C — Samedi / Dimanche ===
events.append(event("Sortie", "00:10", "06:00", WE,
                    "5h50 - bloc rallonge suite au lever 00:00"))
# Societe matin (11 Pomos, long pause 20 min apres P5 -> fin 11:40)
pomo_block(events, "Societe matin", 6, 0, 1, 11, WE,
           long_after_pomo_n=5, long_pause_extra=15, trailing_pause=False)
events.append(event("Dejeuner", "11:40", "13:30", WE,
                    "Repas principal du WE"))
pomo_block(events, "Societe aprem", 13, 30, 1, 8, WE,
           long_after_pomo_n=4, long_pause_extra=5, trailing_pause=False)
events.append(event("Coucher", "17:30", "17:35", WE,
                    "Coucher direct -> sommeil 6h30"))

# === Assemblage ICS ===
header = """BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Planning Personnel Pomodoro//FR
CALSCALE:GREGORIAN
METHOD:PUBLISH
X-WR-CALNAME:Planning Hebdomadaire Pomodoro v6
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

out_path = Path.home() / "Downloads" / "planning_final_v6.ics"
out_path.write_text(ics_content, encoding="utf-8")
print(f"Ecrit : {out_path}")
print(f"{len(events)} evenements generes")
