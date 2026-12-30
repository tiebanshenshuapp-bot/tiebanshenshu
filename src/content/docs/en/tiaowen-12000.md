---
title: "Tieban Shenshu 12,000 Clauses: What the Number Means"
description: "What does '12,000 clauses' mean in Tieban Shenshu? Where the figure comes from, why editions differ in count, how numbering works, and why one number can point to different text across editions."
---

# What "12,000 Clauses" Means

> How these clauses are derived: [Deriving the numbers](/en/qishu/).
> How to read a finished report: [Reading a report](/en/reading-a-report/).

People searching "Tieban Shenshu 12,000 clauses" usually want three answers:

1. Is the number real?
2. What exactly are the clauses?
3. Why do some sources say 12,000 and others something else?

This page explains **how the corpus is organised and where the number comes from**.
It contains **no clause text**.

---

## The short answer

**"About twelve thousand" is a traditional figure of scale, not an exact constant.**

| Claim | Nature |
|---|---|
| "Roughly 12,000 clauses" | Traditional figure describing order of magnitude |
| Exact count | **Varies by base edition and editorial method** |
| "Every clause applies to someone" | False. The clauses are a **lookup corpus**, not per-person verdicts |

Different sources quote 11,949 / 12,000 / 12,046 / 25,000+.
**That is usually different base editions, not attribution.**

---

## What a clause is

Tieban Shenshu output is not analysis — it is **numbered verdict text**.

```
number  →  text (classical source)  →  optional age annotation  →  source edition
```

So "12,000 clauses" describes the **size of the numbered corpus**.

It is not 12,000 destinies, not 12,000 universal statements, and it cannot exhaust
every person.

---

## Where the numbers come from

A starting number is derived from the birth time, then positioned by *ke*
(quarter-hour block) and *fen* (minute), and finally mapped to clause numbers.

| Step | Effect on the number |
|---|---|
| True solar time correction | If wrong, the hour is wrong, so is the start number, and so is every clause |
| Hour calibration | Different calibration → different clause for the same person |
| Edition mapping table | Different editions use different number spaces |

**A clause number is not an ID — it is a position looked up under a given calibration
and a given edition.**

---

## 3b. What we actually hold: measured numbers

Above I said the count varies with the edition. Words are cheap, so here is the corpus this repository actually holds, laid out.

### Four corpora and their size

| Corpus | Entries | Number range | Character |
|---|---|---|---|
| Common reader (TB12K) | **12,000** | 1001–13000 | continuous, no gaps |
| A second common reader (T24V) | **23,999** | 1001–25000 | also continuous, wider range |
| Shaozi Shenshu (our collation copy) | **12,288** | 1111–12888 | material from a different lineage |
| Republican-era manuscript (MINCUO) | **4,607** | 1111–9887 | retrieval by ke, hand-copied |

**The 12,000 figure of the common reader is precisely verifiable**: numbers 1001 to 13000, every one present, one line of code settles it.

```python
nums = sorted(corpus.load_index())
print(nums == list(range(1001, 13001)))   # True
```

### How long a verse is

| Measure | Value |
|---|---|
| Shortest | 3 characters |
| Longest | 24 characters |
| Median | **10 characters** |
| Mean | 11.2 characters |
| Total across 12,000 | **134,948 characters** |

**A median of ten characters** is the quantified version of "Tieban gives you a sentence, not an analysis".
134,948 characters is barely longer than a novella. That is the entire core corpus of the system.

### The finding that matters: only 6.67% of shared numbers agree

Comparing the common reader against the second corpus, number by number:

| | Entries | Share |
|---|---|---|
| Numbers held by both | **12,000** | 100% |
| Text identical | **800** | **6.67%** |
| Text different | **11,200** | **93.33%** |

**93.33% disagree.** That is not a rounding error. That is two different things.

Method: both sides were normalised to a single character standard (punctuation stripped, variant forms unified), then matched exactly. One character of difference counts as a mismatch. So 6.67% is a **floor** — the real divergence is likely larger, since differences erased by normalisation were not counted.

**What it means**: if you hold two different editions of Tieban Shenshu, the same number often points at a different sentence. Look up book A's number in book B and you will frequently find something else entirely.

> **Evidence tier**: every figure above is **measured by this repository**, and the method is reproducible (corpus and scripts are in the repo). Which edition is "more correct" is outside this page's scope.

---

## 4. Three texts, one number: why numbering cannot be mixed across editions

The 6.67% above already makes the point. Here is a concrete case.

**Number 1111**:

| Source | Text |
|---|---|
| Common reader | 「如履虎尾，翼翼小心」 — "as if treading on a tiger's tail, wary and careful" |
| Republican manuscript | 「子時初刻弟兄稀，妻非趙姓必分離，長子水土得全保，父母宮中數不齊」 |

One is an eight-character aphorism. The other is a twenty-eight-character judgement covering four matters at once.

**This is not a copying error. It is two different verse-composition systems:**

| | Common reader | Republican manuscript |
|---|---|---|
| Retrieval basis | by number | by ke |
| Content of one entry | a single line | four matters combined (siblings / spouse / children / parents) |
| Typical length | 10 characters | 30 characters |
| Information density | low — needs interpretation | high — states facts directly |

**So "which one is the authentic text" may be the wrong question.** The right one is: **is the set you hold organised by number, or by ke?**

[See the full three-text comparison →](/duipan/)

---

## 5. How far we publish

This section is about the boundary, because many people assume that having the verses means having the core.

### Public

- **Verse text**: searchable by number, one set simplified and one traditional, 24,000 pages in total (main site)
- **Numbering structure**: 1001–13000, continuous, verifiable
- **Scale statistics**: every figure in section 3b
- **Three-text comparison**: variant readings side by side, for you to judge

### Not public

- **Retrieval rules**: which batch to pull at a given ke
- **Interpretation**: how the same batch reads at different ke positions
- **The kaoke correspondence table**: which kin data maps to which ke

### Why the line is drawn there

**One: publishing the verse text costs nothing.** Twelve thousand static texts can be copied by anyone. What has value is **which one to take, under what conditions**.

**Two: publishing the retrieval rules would mislead.** The sources disagree (see 6.67%), so publishing one set presents it as the standard answer.

**Three: a verse without a ke means nothing.** A number alone cannot point at a person. You can look up what verse 4060 says, but whether 4060 is *yours* depends on the ke position — and that depends on kaoke.

> Want to see how kaoke converges a moment to one ke? See [Kaoke and dingfen](/en/kaoke/).
> Want to see how eight candidates are narrowed? See [The six relations](/en/liuqin/).

---

## 6. Why editions differ in count

| Source of difference | How it shows |
|---|---|
| Different base editions (Qing print / Republican lithograph / modern transcription) | Different entries and wording |
| Whether "chart-casting instructions" occupy numbers | Some editions inflate the count with instructional entries |
| Whether duplicates are merged | Some editors merge, some keep |
| Simplified/traditional and punctuation policy | The same clause has different text across editions |
| Whether appendices are counted | Some editions count collation appendices in the total |

**Our own measurement** (statement of fact only): in publicly available corpora,
the same clause number carries substantially different text across two sources even
after normalising character variants. That means **number spaces are not portable
between editions**.

---

## 7. What this means in practice

### If you are researching
- Fix which base edition you use first, or numbers cannot be compared
- Cite **edition + number**, never the number alone
- Never assemble clauses across editions

### If you are using software
- Within one product the numbering is self-consistent
- After an edition change, historical readings should keep their original version
- This is precisely why serious products preserve historical snapshots

### If you are evaluating a claim
Ask whether it states: which base edition, how the count was obtained, and how the
number space is defined.

**Any claim that says "12,000 clauses" without naming an edition cannot support research use.**

---

## 8. Common misconceptions

**"12,000 clauses = 12,000 destiny patterns."** No — it is a verdict-text corpus.

**"More clauses means more authentic."** Not necessarily; counts differ mostly by editorial policy.

**"I can search a clause number and find 'mine'."** A number without **calibration and edition** means nothing.

**"A '12,000 clauses full download' gives me the core asset."** Circulated texts are usually
partial transcriptions with no edition metadata — and even a complete text cannot locate an
individual **without hour calibration**.

---

## 9. Evidence grading

| Claim | Grade |
|---|---|
| "About 12,000" is a traditional figure of scale | Verifiable (consistent across public sources) |
| Count varies by edition and editorial method | Verifiable (measured) |
| Calibration + edition are required for a number to mean anything | Traditional + logically necessary |
| Number spaces are not portable across editions | **Our own measurement** |
| Which edition is most authoritative | **Scholarly dispute — we do not adjudicate** |

---

> Official site: [tiebanshenshuapp.com](https://tiebanshenshuapp.com) ｜
> [官网立档](https://tiebanshenshuapp.com/?utm_source=docs&utm_medium=article&utm_campaign=tieban_en) ｜
> [Clause lookup](https://tiebanshenshuapp.com/tiaowen-chaxun/)