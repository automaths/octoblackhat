#!/usr/bin/env python3
"""Génère planning_final_v5.ics — décomposition fine Pomodoro + pause.

Différence avec v4 : chaque bloc Pomo (Société, CDI, Prospection) est éclaté en
événements individuels de 25 min (travail) + 5 min (pause). Les pauses longues
explicites du planning (20 min après P5 du Société matin, 10 min après P4 des
sessions aprem) sont des événements à part avec le label "⏸ Pause longue".
"""

import uuid
from datetime import date, datetime, timedelta, timezone
from pathlib import Path

# Démarrage du planning : on prend la première occurrence à partir d'aujourd'hui.
# Aujourd'hui = jeudi 21 mai 2026 → les LMJ démarrent ce jeudi (TH match),
# les Ma/Ve démarrent vendredi 22, le WE démarre samedi 23.
TODAY = date(2026, 5, 21)

DAY_TO_INT = {"MO": 0, "TU": 1, "WE": 2, "TH": 3, "FR": 4, "SA": 5, "SU": 6}


def first_dtstart(byday: list[str]) -> str:
    """Renvoie YYYYMMDD de la 1ère date >= TODAY qui matche un des jours de byday."""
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
               trailing_pause: bool = False, emoji: str = "🍅") -> None:
    """Décompose un bloc Pomo en (Pomo work + pause) alternés.

    - Chaque Pomo : 25 min, label "{emoji} {prefix} P{n}"
    - Chaque pause : 5 min normalement, 5 + long_pause_extra min après le Pomo
      dont le numéro = long_after_pomo_n
    - trailing_pause=True : ajoute une pause après le dernier Pomo
      (utile quand le bloc doit "remplir" jusqu'à un horaire fixé)
    """
    cur_h, cur_m = start_h, start_m
    for i in range(count):
        pomo_num = first_num + i
        end_h, end_m = add_min(cur_h, cur_m, 25)
        events.append(event(f"{emoji} {prefix} P{pomo_num}",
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
        label = "⏸ Pause longue" if is_long else "⏸ Pause"
        events.append(event(label, time_str(cur_h, cur_m), time_str(end_h, end_m), byday))
        cur_h, cur_m = end_h, end_m


LMJ = ["MO", "WE", "TH"]
MAVE = ["TU", "FR"]
WE = ["SA", "SU"]
LMJ_MAVE = LMJ + MAVE

events: list[str] = []

# === Routine matinale LMJ + Ma/Ve (lever 01:00) ===
events.append(event("☕🚬 Icos + café", "01:00", "01:10", LMJ_MAVE))
events.append(event("🍅 Société P1 (routine)", "01:10", "01:35", LMJ_MAVE,
                    "Pomo P1 de la session Société matin"))
events.append(event("💪 Musculation", "01:35", "02:05", LMJ_MAVE))
events.append(event("❄️ Douche froide", "02:05", "02:15", LMJ_MAVE))

# === Routine WE (lever 00:00) ===
events.append(event("☕🚬 Icos + café (lever 00:00)", "00:00", "00:10", WE))

# === Pattern A — Lundi / Mercredi / Jeudi ===
# Société matin P2→P10 (long pause 20 min après P5)
pomo_block(events, "Société matin", 2, 15, 2, 9, LMJ,
           long_after_pomo_n=5, long_pause_extra=15, trailing_pause=False)
events.append(event("🏊 Piscine (trajet + nage)", "06:55", "07:50", LMJ))
events.append(event("🏃 Jogging", "07:50", "08:25", LMJ, "35 min compressé"))
# Prospection matin (2 Pomos, trailing pause pour finir à 09:25)
pomo_block(events, "Prospection matin", 8, 25, 1, 2, LMJ, trailing_pause=True, emoji="📞")
# CDI matin (5 Pomos, trailing pause pour finir à 11:55)
pomo_block(events, "CDI matin", 9, 25, 1, 5, LMJ, trailing_pause=True)
# Prospection midi (2 Pomos)
pomo_block(events, "Prospection midi", 11, 55, 1, 2, LMJ, trailing_pause=True, emoji="📞")
# Société aprem P1→P8 (long pause 10 min après P4)
pomo_block(events, "Société aprem", 12, 55, 1, 8, LMJ,
           long_after_pomo_n=4, long_pause_extra=5, trailing_pause=False)
# Prospection soir (3 Pomos)
pomo_block(events, "Prospection soir", 16, 55, 1, 3, LMJ, trailing_pause=True, emoji="📞")
events.append(event("😴 Coucher", "18:25", "18:30", LMJ,
                    "Coucher direct → sommeil 6h35"))

# === Pattern B — Mardi / Vendredi (bureau) ===
pomo_block(events, "Société matin", 2, 15, 2, 9, MAVE,
           long_after_pomo_n=5, long_pause_extra=15, trailing_pause=False)
events.append(event("🏊 Piscine (trajet + nage)", "06:55", "07:50", MAVE))
events.append(event("🚴 Trajet vélo → bureau", "07:50", "08:35", MAVE))
# Prospection bureau (2 Pomos, 55 min, pas de trailing pause)
pomo_block(events, "Prospection bureau", 8, 35, 1, 2, MAVE,
           trailing_pause=False, emoji="📞")
# CDI matin (5 Pomos, trailing pause pour 12:00)
pomo_block(events, "CDI matin", 9, 30, 1, 5, MAVE, trailing_pause=True)
events.append(event("🍽️ Déjeuner", "12:00", "13:00", MAVE))
# CDI aprem (8 Pomos, long pause 10 min après P4)
pomo_block(events, "CDI aprem", 13, 0, 1, 8, MAVE,
           long_after_pomo_n=4, long_pause_extra=5, trailing_pause=False)
events.append(event("🚴 Trajet vélo → maison", "17:00", "17:45", MAVE))
events.append(event("😴 Coucher", "17:45", "17:50", MAVE,
                    "Coucher direct → sommeil 7h15"))

# === Pattern C — Samedi / Dimanche ===
events.append(event("🎉 Sortie", "00:10", "06:00", WE,
                    "5h50 — bloc rallongé suite au lever 00:00"))
# Société matin (11 Pomos, long pause 10 min après P5)
pomo_block(events, "Société matin", 6, 0, 1, 11, WE,
           long_after_pomo_n=5, long_pause_extra=5, trailing_pause=False)
events.append(event("🍽️ Déjeuner", "11:30", "13:30", WE,
                    "Repas principal du WE"))
# Société aprem (8 Pomos, long pause 10 min après P4)
pomo_block(events, "Société aprem", 13, 30, 1, 8, WE,
           long_after_pomo_n=4, long_pause_extra=5, trailing_pause=False)
events.append(event("😴 Coucher", "17:30", "17:35", WE,
                    "Coucher direct → sommeil 6h30"))

# === Assemblage ICS ===
header = """BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Planning Personnel Pomodoro//FR
CALSCALE:GREGORIAN
METHOD:PUBLISH
X-WR-CALNAME:Planning Hebdomadaire Pomodoro v5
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

out_path = Path.home() / "Downloads" / "planning_final_v5.ics"
out_path.write_text(ics_content, encoding="utf-8")
print(f"✅ Écrit : {out_path}")
print(f"📅 {len(events)} événements générés")
