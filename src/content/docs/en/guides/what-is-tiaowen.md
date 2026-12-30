---
title: "What a verse actually is, and why there are twelve thousand"
description: "A verse is a numbered statement: number 4060 says what it says. The twelve thousand form a closed set numbered 1001–13000. What a verse is, how the numbering works, why the set is finite, and the difference between retrieval and interpretation."
---

# What a verse actually is

> **The answer first**: a verse is a **numbered statement** — one number maps to one fixed piece of text. The twelve thousand form a closed set numbered 1001 to 13000. Once kaoke has converged the birth moment to a single ke, the matching group is retrieved from that set. That is what "derive a number, look up a verse" means.

---

## What one looks like

Open any verse and you see:

- **Number**: 4060
- **Belonging number** (suoshu): 15
- **Text**: 喜气盈门，物色更新 — "joy fills the house, all things renewed"
- **Length**: 9 characters

That is all. No explanation, no derivation — one sentence and one number.

**This is exactly where it differs from other systems.** Others hand you an analysis; this hands you a sentence plus a number.

---

## Where twelve thousand comes from

The number has a specific origin:

The range is **1001–13000**, twelve thousand positions, **continuous with no gaps**.

Not 1 to 12000 — it starts at 1001. Why it starts there is a question of the original edition's format, and the manuscript traditions disagree.

The continuity can be verified in code:

```python
from tieban import corpus
idx = corpus.load_index()
nums = sorted(idx)
print(nums == list(range(1001, 13001)))   # True
```

[Verse numbering in detail →](/en/tiaowen-12000/)

---

## Why a finite set matters

This is the crucial point.

The combinations in BaZi are astronomical — infinite once luck cycles and annual pillars are included — so its interpretive space is open.

The verses of Tieban Shenshu are a **fixed twelve thousand**. That set is closed.

"Nailed to the plate" is, mathematically, this: **choose one element from a finite set and the result is necessarily unique.**

That is why it can afford to be absolute. The set is finite, so once the choice is made there is nothing else it could be.

---

## The missing suoshu problem

The record structure has a "belonging number" field which, in principle, every verse should carry.

The actual situation:

| | Verses | Share |
|---|---|---|
| With a suoshu annotation | 3,162 | 26% |
| **Without** | **8,838** | **74%** |

The annotated 3,162 spread across 107 distinct suoshu values.

**Seventy-four percent unannotated means most verses currently cannot be mapped automatically to a derived number.**

That is the central gap in the collation work — not missing verse text (the text exists), but missing the relation "this verse belongs to that number".

```python
from tieban import corpus
print(len(corpus.unannotated()))        # 8838
print(len(corpus.verses_in_shu(15)))    # 27
```

---

## Retrieval is not interpretation

This is the most commonly confused point.

**Retrieval** is a technical step. The ke position is fixed, and a matching group of verses is pulled out by rule. This step has a definite answer.

**Interpretation** is a reading step. The verse says "joy fills the house, all things renewed" — what does that mean for this specific person? This step has no definite answer.

The same verse, under different ke positions and different kin cross-checks, is retrieved and read differently.

**So which verse you drew is determinate; what it means is not.**

This site publishes the verse text (searchable by number) and the numbering structure. It does not publish the rule chain for retrieval and interpretation.

---

## Three texts, same number, different subject

Comparison turned up something: the same number frequently addresses a different subject in different texts.

Number 1111:

- The common reader: 「如履虎尾，翼翼小心」 — "as if treading on a tiger's tail, wary and careful", a single short line
- The Republican-era manuscript: 「子時初刻弟兄稀，妻非趙姓必分離…」 — a compound judgement covering four matters at once

Across the 12,000 numbers that can be cross-compared, the count where all three texts agree is **zero**.

[See the full comparison →](/duipan/)

---

## Common questions

### Are the verses fixed, or can they be changed?

The wording varies between editions — character forms, punctuation, occasionally whole sentences. The numbering system, 1001–13000, is fixed. What is fixed is the numbering frame, not every character of every line.

### What does verse 4060 say?

「喜气盈门，物色更新」, nine characters, suoshu 15. It can be looked up by number on the main site: tiebanshenshuapp.com/tw/4060/.

### Why do some verses have no suoshu?

The original edition never annotated them. 8,838 of the 12,000 (74%) are in that state. This is a condition of the manuscripts, not an omission during editing. Filling them in means going back to the manuscripts verse by verse, which is the main difficulty of the collation work.

### Can I interpret the verses myself?

Technically yes, but be clear about the boundary: the retrieval and interpretation rule chain is not public. You can read the text, but "how this verse applies at your ke position" is on the closed side.

---

## Continue

- [Introduction to Tieban Shenshu](/en/tieban/)
- [Kaoke and dingfen](/en/kaoke/)
- [Verse numbering structure](/en/tiaowen-12000/)
- [Three-text comparison](/duipan/)
- [Data preparation checklist](/en/guides/paipan-checklist/)

<sub>This page is a public explanation and is not a basis for predicting anyone's fate. The full kaoke rule chain is outside the public scope.</sub>
