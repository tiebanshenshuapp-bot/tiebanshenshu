---
title: "Why two sites give you different four pillars: four common causes"
description: "The same birth time producing different four pillars is usually not an arithmetic error but a difference in convention: true solar time on or off, early versus late zi hour rollover, solar-term precision, time zone handling. How to check each."
---

# Why two sites give you different four pillars

> **The answer first**: four common causes — **true solar time adjustment on or off**, **how the day rolls over at the zi hour**, **how precisely the solar term moment is computed**, and **how time zones and daylight saving are handled**. Change any one of the four and the four pillars can change.

---

## Cause 1: true solar time on or off

This is the most common cause.

Most free tools use clock time directly and apply no longitude correction.

But clock time is *standard time*, a time zone drawn by people. Only the sun crossing the meridian gives *true solar time*.

One degree of longitude is four minutes.

Measured (1990-06-15 12:00, UTC+8):

| City | Longitude | Correction | Adjusted |
|---|---|---|---|
| Beijing | 116.4°E | −14.7 min | 11:45 |
| Hong Kong | 114.2°E | −23.5 min | 11:36 |
| Singapore | 103.8°E | −65.1 min | 10:54 |

Singapore is the sharp case: unadjusted it is the wu hour, adjusted it is the si hour — **a different hour pillar entirely**.

[True solar time converter →](https://tiebanshenshuapp.com/zhen-taiyangshi)

---

## Cause 2: how the day rolls over at the zi hour

Anyone born between 23:00 and 24:00 runs into this.

Two conventions:

- **Early zi**: 23:00–24:00 counts as the same day, day pillar unchanged
- **Late zi**: 23:00–24:00 counts as the next day, day pillar advances

Both have school backing and neither is simply wrong. But **different tools default to different conventions, and the result differs by a full day**.

A day pillar off by one day changes every verse retrieved afterwards.

**How to check**: see whether the tool offers an early/late zi option, and confirm which one it defaults to.

---

## Cause 3: how precisely the solar term moment is computed

The year pillar turns at lichun; the month pillar turns at each of the twelve jie.

But lichun is not a date, it is **a moment precise to the minute**.

Lichun 2024 fell at 16:27 on 4 February.

Born at 16:00 on 4 February you are in the guimao year; at 16:30 you are in the jiachen year. **Half an hour, and the year pillar changes.**

Solar term accuracy varies by method:

- Lookup tables: error can reach hours
- Simplified astronomical formulas: 5–10 minutes
- Professional ephemerides: seconds

**How to check**: take a case born on a solar term day and compare what each tool decides.

`tieban` uses the simplified Meeus formulas, with a stated error of 5–10 minutes, documented explicitly.

---

## Cause 4: time zones and daylight saving

China observed daylight saving from 1986 to 1991, when clock time ran an hour ahead of standard time.

If the birth year falls in that window and the tool applies the present time zone, the result is **off by a full hour — a whole double-hour wrong**.

Before 1949 China also ran five time zones rather than a single Beijing time.

**How to check**: confirm whether the tool handles historical time zones, or enter local mean time for the birthplace directly.

---

## Checking it yourself

Work in this order:

1. **True solar time first** — is there a longitude field in the tool? No field, no correction
2. **Then early/late zi** — anyone born after 23:00 needs this checked
3. **Then the solar term boundary** — is the birth date near lichun or another term day
4. **Then daylight saving** — is the birth year inside 1986–1991 and in summer

Get through those four and the difference is usually explained.

If all four agree and the results still differ, then one of the two really did compute it wrong.

---

## Common questions

### Is skipping true solar time wrong?

Not "wrong" — a different convention. Some schools never applied longitude correction. But know the consequence: the further the birthplace is from its time zone's reference meridian, the larger the error (65 minutes in Singapore).

### Born at 23:30 — which day is it?

Depends on the school. Early zi treats it as the same day; late zi as the next. Both are defensible, but pick one and stay with it. Mixing them means the same person gets different day pillars from different tools.

### Why is a solar term day so awkward?

Because a solar term is a moment, not a date. For someone born on the day itself, the year or month pillar depends on whether the birth moment falls before or after the term moment, and the precision of that moment differs between tools.

---

## Continue

- [Introduction to Tieban Shenshu](/en/tieban/)
- [Kaoke and dingfen](/en/kaoke/)
- [Verse numbering structure](/en/tiaowen-12000/)
- [Three-text comparison](/duipan/)
- [Data preparation checklist](/en/guides/paipan-checklist/)

<sub>This page is a public explanation and is not a basis for predicting anyone's fate. The full kaoke rule chain is outside the public scope.</sub>
