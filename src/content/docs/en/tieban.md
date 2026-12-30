---
title: "What Is Tieban Shenshu: Ke Calibration, Hour Verification & Verse Lookup"
description: "What Tieban Shenshu is: how kaoke converges a birth moment to a single ke and fen, how the twelve thousand verses are numbered, and why three editions assign different subjects to the same number. Includes four-pillars charting, verse lookup and a three-text comparison."
---

# What Is Tieban Shenshu

**Tieban Shenshu** (also written 鐵板神數, 鐵版神數, 铁板神数, 铁版神数; Tie Ban Shen Shu)
is a Chinese divination system traditionally attributed to Shao Yong of the Northern Song.

It does not offer a tendency. It gives you **a number**.

---

## What it is, in one minute

Other systems talk about "general direction", "indirect wealth is strong". Tieban does not.

What it does:

1. **Kaoke and dingfen** — subdivide the birth moment from the double-hour down into *ke* and *fen*, then cross-check it ke by ke against kin data (parents' zodiac signs, number of siblings, spouse's sign) until the time **converges to a single ke**
2. **Retrieval by number** — once converged, pull the matching group from the twelve thousand numbered verses
3. **Reading by verse** — verse 4060 says what it says

"Nailed to the plate" describes exactly this correspondence: **one moment, one verse.**

---

## Three layers of derivation, each with a checkable source

| Layer | What it settles | Classical source |
|---|---|---|
| **Image-number** | How time is graduated | Shao Yong, *Huangji Jingshi* — [guide →](/classics/huangji-jingshi/) |
| **Numerical order** | How stems and branches become numbers | Yang Xiong, *Taixuanjing* — [guide →](/classics/taixuanjing/) |
| **Hexagram qi** | How stems and branches are lodged in hexagrams | Jing Fang, *Jingshi Yizhuan* — [guide →](/classics/jingshi-yizhuan/) |

How these three layers are joined is **not consistent** across the surviving manuscripts — and that is the real origin of every school division today.

---

## Three tools you can use right now

### 1. Four Pillars chart

Enter a Gregorian date, a time and a birthplace; get the four pillars, true solar time correction, hidden stems, and the ten gods.

[**→ Open the chart tool**](/en/paipan/)

One plain fact: **one degree of longitude is four minutes.** Singapore runs on UTC+8 but sits at 103.8°E — nearly 65 minutes from the 120°E meridian.
For a birth time near a double-hour boundary, the hour pillar shifts by a whole slot.

### 2. Verse lookup

Each of the twelve thousand verses has its own page, numbered 1001–13000, **continuous with no gaps**.

[**→ Verse index**](https://tiebanshenshuapp.com/tw/)

### 3. Three-text comparison

The same number, as it appears in two common readers and one Republican-era manuscript — what does each actually say?

[**→ Open the comparison**](/duipan/)

---

## A fact you may not have heard

Comparing the three texts turned up this: **the same number frequently addresses a different subject.**

Take 1111:

- The common reader: 「如履虎尾，翼翼小心」 — "as if treading on a tiger's tail, wary and careful", a single short line in the style of a BaZi aphorism
- The Republican-era manuscript: 「子時初刻弟兄稀，妻非趙姓必分離，長子水土得全保，父母宮中數不齊」 — one judgement covering four matters at once

**This is not a copying error. It is two different verse-composition systems:**

| | Common reader | Republican manuscript |
|---|---|---|
| Retrieval basis | by number | by ke |
| Content of one entry | a single line | four matters combined |
| Typical length | around 10 characters | around 30 characters |

Across the 12,000 numbers that can be cross-compared, **the count where all three texts agree is zero**.

So "which one is the authentic text" may be the wrong question. The right one is: **is the set you hold organised by number, or by ke?**

[**→ See the full comparison**](/duipan/)

---

## Common questions

### How does Tieban differ from BaZi?

They share the four pillars and **diverge after them**.

- BaZi: four pillars → strength and configuration → judgement (a **tendency**, open to discussion, multi-valued)
- Tieban: four pillars → kaoke → retrieval by number (a **number**, single-valued)

[Comparison of the three systems →](/en/comparison/)

### "板" or "版" — which character?

**Both are in use and both refer to the same system.** 板 evokes "nailed to the plate"; 版 evokes woodblock printing. Hong Kong and Taiwan mostly write 鐵版神數; the mainland mostly writes 铁板神数. Try both when searching.

### How are the twelve thousand numbered?

The range is **1001–13000**, twelve thousand positions, **continuous with no gaps**.
Of these, 3,162 carry a *suoshu* annotation (107 groups); **8,838 (74%) do not** — that ratio is itself direct evidence of the collation workload.

[Verse numbering in detail →](/en/tiaowen-12000/)

### How much does true solar time actually shift things?

One degree of longitude is four minutes. Measured (1990-06-15 12:00, UTC+8):

| City | Longitude | Correction | Adjusted |
|---|---|---|---|
| Beijing | 116.4°E | −14.7 min | 11:45 |
| Hong Kong | 114.2°E | −23.5 min | 11:36 |
| Singapore | 103.8°E | **−65.1 min** | **10:54** |

For Singapore against the 120°E meridian, the same "twelve noon" moves the hour pillar from guisi to jiawu.

### How exactly is kaoke computed?

**The full rule chain is not public.** It is the commercial core; publishing it would leave no independent researcher able to make a living from it.

What is public: the terminology, the lineage research, the research method, and the open calendar conversions.

[The public part of kaoke →](/en/kaoke/)

### What is public and what is not?

**Public**: individual verse texts, term definitions, lineage research, research method, open calendar conversion (four pillars, stems and branches, true solar time), teaching tool source code, all documentation, public bibliography.

**Not public**: the complete kaoke rule chain, verse retrieval and interpretation at a specific ke, report generation logic, commercial software source and installers, and any client data.

### Is there a version callable from code?

Yes. `tieban` is a zero-dependency Python package:

```bash
pip install git+https://github.com/tiebanshenshuapp-bot/tiebanshenshu.git
tieban cast 1984 6 15 0 0 --lon 114.17
```

Four-pillars charting, true solar time correction, stem-branch conversion, the 12,000-verse numbering structure, and five-tier evidence-graded term search.
**No kaoke rule chain, no verse retrieval, no report generation.**

[GitHub repository →](https://github.com/tiebanshenshuapp-bot/tiebanshenshu)

---

## Evidence tiers

Every statement on this site is graded, and the grades should not be mixed when citing:

- **Classical text** — editions from the Qing or earlier; title, volume and edition can be checked
- **Traditional account** — lineage claims, school self-descriptions, folk transmission, kept separate from documented history
- **Scholarly discussion** — verifiable philological research, where multiple readings may stand
- **Editorial view** — this site's own organisation and explanation
- **Illustrative example** — constructed to demonstrate a format, clearly marked

For example: "Shao Yong personally transmitted Tieban Shenshu" is graded here as a **traditional account** — the documented record only reaches the Ming. That is a judgement about the historical record, not a denial of the system itself.

[Research methods in detail →](/en/research-methods/)

---

## Where to start reading

| What you want | Where to go |
|---|---|
| Understand what this is | [Getting started](/en/getting-started/) |
| Look up a term | [Glossary](/en/glossary/) |
| Cast a chart yourself | [Four Pillars chart](/en/paipan/) |
| Look up a verse | [Verse index](https://tiebanshenshuapp.com/tw/) |
| See how three texts differ | [Three-text comparison](/duipan/) |
| Read guides to the classics | [Classics](/classics/) |
| Use it from code | [GitHub](https://github.com/tiebanshenshuapp-bot/tiebanshenshu) |

<sub>This page is public research material. It is not a basis for predicting anyone's fate, and does not replace medical, legal or investment advice.</sub>
