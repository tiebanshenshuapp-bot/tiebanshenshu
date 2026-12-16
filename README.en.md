<p align="center">
  <img src="assets/brand/banner.png" alt="Tieban Shenshu · Open Research Library" width="100%">
</p>

<h1 align="center">Tieban Shenshu</h1>

<p align="center">
<strong>Nailed down like iron. One character never changes.<br>
Twelve centuries of numerical cosmology. Twelve thousand verses. One converged reading.</strong>
</p>

<p align="center">
  <a href="https://docs.tiebanshenshuapp.com/en/?utm_source=github&utm_medium=readme&utm_campaign=tieban_research"><img src="https://img.shields.io/badge/Read%20online-no%20install-855c1e" alt="Read online"></a>
  <a href="https://docs.tiebanshenshuapp.com/en/tools/?utm_source=github&utm_medium=readme&utm_campaign=tieban_tools"><img src="https://img.shields.io/badge/Teaching%20tools-run%20in%20browser-2f6b3a" alt="Tools"></a>
  <a href="https://docs.tiebanshenshuapp.com/en/"><img src="https://img.shields.io/badge/4%20languages-zh%20%C2%B7%20hk%20%C2%B7%20tw%20%C2%B7%20en-4a6fa5" alt="4 languages"></a>
</p>

<p align="center">
  <a href="README.md">简体中文</a> ｜
  <a href="README.zh-HK.md">繁體中文（香港／澳門）</a> ｜
  <a href="README.zh-TW.md">正體中文（臺灣）</a> ｜
  <strong>English</strong>
</p>

<p align="center">
  <a href="https://docs.tiebanshenshuapp.com/en/?utm_source=github&utm_medium=readme&utm_campaign=tieban_research"><strong>→ Open the library</strong></a>　·　
  <a href="https://docs.tiebanshenshuapp.com/en/paipan/?utm_source=github&utm_medium=readme&utm_campaign=tieban_paipan"><strong>→ Cast a chart</strong></a>　·　
  <a href="https://tiebanshenshuapp.com/?utm_source=github&utm_medium=readme&utm_campaign=tieban_research"><strong>→ Official site</strong></a>　·　
  <a href="https://tiebanshenshuapp.com/en/trial/?utm_source=github&utm_medium=readme&utm_campaign=tieban_trial"><strong>→ Free reading</strong></a>
</p>

---

## Contents

| | Section | In one line |
|---|---|---|
| I | [What this art actually is](#i-what-this-art-actually-is) | Why it dares to promise an ironclad answer when other systems hedge |
| II | [Use it now, install nothing](#ii-use-it-now-install-nothing) | Chart casting and seven teaching tools, all in your browser |
| III | [What the library holds](#iii-what-the-library-holds) | 65 pages, four languages, from terminology to transmission history |
| IV | [Open-source boundary](#iv-open-source-boundary) | ✅ open / ❌ closed, item by item |
| V | [Licence](#v-licence) | Code MIT, docs CC BY 4.0 — **both commercially usable** |
| VI | [Quick start](#vi-quick-start-no-installation) | Clone and run in one command |
| VII | [How we source claims](#vii-how-we-source-claims) | Five evidence tiers, every claim labelled |
| VIII | [Contributing](#viii-contributing) | Citations, translations, tool fixes all welcome |
| IX | [Official links](#ix-official-links) | The only official addresses |
| X | [Status](#x-status) | Version, pages, tests, CI |

---

## I. What this art actually is

**Tieban Shenshu** (鐵板神數 / 铁板神数 / *Tiě Bǎn Shén Shù*), also written
**Tie Ban Shen Shu** and sometimes rendered in English as **Iron Plate Divine Numbers**
or **Iron Plate Numerology**, is a Chinese metaphysical system attributed to
Shao Yong (邵雍, 1011–1077) of the Northern Song. It belongs to the same broad
family as Bazi (八字, Four Pillars of Destiny) and Zi Wei Dou Shu (紫微斗數, Purple Star
Astrology). All three fall under **Chinese metaphysics** — the branch of traditional
Chinese thought that maps time and number onto fate — and Western readers most often
meet them under the heading
**Chinese astrology** or **Chinese numerology**.

The name carries its own claim: **板上釘釘** — *nailed to the iron plate*.

Most systems speak in tendencies. "You may lean toward…", "the general direction is…".
Tieban Shenshu does not. It returns **numbered verses**:

> Verse 4082 says one thing. Verse 10349 says another. Twelve thousand verses, each with fixed text.
> Converge the birth time to the right *ke* (刻), and exactly one verse answers. Not two. Not "probably".

**One character never changes. That is what "iron plate" means.**

### I.1 What holds that claim up

Three things:

| Pillar | What it is |
|---|---|
| **A finite corpus** | 12,000 verses is a *closed set*. Finite can be enumerated. Enumerated can be mapped one-to-one. Only a one-to-one mapping can dare to be definite |
| **Ke-convergence (考刻定分)** | Each double-hour divides into eight *ke*; each *ke* into fifteen *fen*. Kin data — parents' zodiac animals, number of siblings, spouse's animal — is used to step through the *ke* until only one reading survives |
| **A transmission rule** | Taught master-to-disciple without public texts. This is why the system is surrounded by mystique — and why nobody today can simply cite a critical edition |

That third point is now sayable out loud: **the bottleneck was never the algorithm, it is the material.**
Manuscripts are scattered across Hong Kong and Taiwan lineages, with characters that disagree
line by line. No authoritative edition exists to cite. Our first job is to make that situation legible.

### I.2 Where the mathematics comes from

Nothing here appeared from nowhere:

- **The cosmological layer** — Shao Yong's *Huangji Jingshi* (皇極經世), cycling epochs through *yuan-hui-yun-shi*.
- **The numerical layer** — Yang Xiong's *Taixuan Jing* (太玄經, Western Han), folding the *pairing* and
  *clashing* relations of stems and branches into single digits.
- **The trigram layer** — the Najia (納甲) system of the Jing Fang lineage (Han dynasty), installing
  stems and branches into the six lines of a hexagram and reading numbers from line positions.

Each layer has explicit rules and citable classical text. **How they were stitched together into
Tieban Shenshu is exactly where the manuscript traditions diverge** — and that divergence is the
first thing this repository sets out to show plainly.

> A Ming-dynasty record survives: Yang Shen's *Sheng'an Ji* (《升菴集》), juan 46, "Kangjie bu xin ming"
> (〈康節不信命〉). It establishes that this lineage was already well known by the mid-Ming.
> We checked the passage character by character against the edition — see
> [Transmission and lineage](https://docs.tiebanshenshuapp.com/en/history/?utm_source=github&utm_medium=readme&utm_campaign=tieban_history).

---

## II. Use it now, install nothing

Everything runs locally in your browser — **no registration, no upload, no real name required,
no data retained**.

| | Tool | What it does |
|---|---|---|
| 🔯 | **[Four Pillars chart](https://docs.tiebanshenshuapp.com/en/paipan/?utm_source=github&utm_medium=readme&utm_campaign=tieban_paipan)** | Gregorian birth date + hour + birthplace → year / month / day / hour pillars — a full **birth chart** with true-solar-time correction, hidden stems, and the ten gods. **Both time conventions shown side by side** — you decide |
| 🛠 | **[Teaching tool set](https://docs.tiebanshenshuapp.com/en/tools/?utm_source=github&utm_medium=readme&utm_campaign=tieban_tools)** | Gregorian→ganzhi year conversion, sexagenary lookup, term search, verse-number format check, citation generator, simplified/traditional comparison, stem-branch relations |

### Why true solar time matters

"3 p.m. Beijing time" falls in a *different double-hour* in Urumqi than in Shanghai.

Off by one double-hour and the entire ke-convergence collapses — the verse you retrieve simply
will not match. So our chart tool **presents true solar time and clock time side by side**,
spelling out longitude, equation of time, and day-boundary edge cases.

This is not hard to implement. Many online chart tools skip it. When they do, anyone born far
from the standard meridian runs one double-hour off and never finds out — and the person who is
wrong has no way to know it is the calculation, not the art.

---

## III. What the library holds

**65 pages across four languages** (Simplified Chinese, Hong Kong Traditional, Taiwan Traditional,
English) — each genuinely localised, not machine-translated.

| | Content | What you get |
|---|---|---|
| 📖 | [Overview](https://docs.tiebanshenshuapp.com/en/?utm_source=github&utm_medium=readme&utm_campaign=tieban_research) | What Tieban Shenshu is; how it differs from Bazi and Zi Wei Dou Shu |
| 🔤 | [Glossary](https://docs.tiebanshenshuapp.com/en/glossary/?utm_source=github&utm_medium=readme&utm_campaign=tieban_glossary) | Kaoke / dingfen / tiaowen / taixuan numbers / najia, defined one by one |
| 📚 | [Transmission and lineage](https://docs.tiebanshenshuapp.com/en/history/?utm_source=github&utm_medium=readme&utm_campaign=tieban_history) | Shao Yong's lineage through to Hong Kong and Taiwan, with citable Ming sources |
| ✅ | [Why "nailed to the iron plate"](https://docs.tiebanshenshuapp.com/en/accuracy/?utm_source=github&utm_medium=readme&utm_campaign=tieban_accuracy) | Finite corpus + ke-convergence + transmission rule — the three pillars |
| 🎯 | [Ke-convergence](https://docs.tiebanshenshuapp.com/en/kaoke/?utm_source=github&utm_medium=readme&utm_campaign=tieban_kaoke) | Twelve double-hours, eight ke, fifteen fen — how kin data converges the reading |
| 👪 | [Kin verification](https://docs.tiebanshenshuapp.com/en/liuqin/?utm_source=github&utm_medium=readme&utm_campaign=tieban_liuqin) | Parents' animals, sibling counts, spouse's animal — the anchors that pin the hour |
| 🔢 | [Numerical derivation](https://docs.tiebanshenshuapp.com/en/qishu/?utm_source=github&utm_medium=readme&utm_campaign=tieban_qishu) | The six-line taixuan mnemonic, the full stem-branch table, and how Najia differs |
| 📜 | [Twelve thousand verses](https://docs.tiebanshenshuapp.com/en/tiaowen-12000/?utm_source=github&utm_medium=readme&utm_campaign=tieban_12000) | Where the number comes from, how numbering works, why it must be finite |
| ☯️ | [Huangji Jingshi](https://docs.tiebanshenshuapp.com/en/huangji-jingshi/?utm_source=github&utm_medium=readme&utm_campaign=tieban_huangji) | Shao Yong's epoch cosmology and its relation to Tieban Shenshu |
| 🔬 | [How we source claims](https://docs.tiebanshenshuapp.com/en/research-methods/?utm_source=github&utm_medium=readme&utm_campaign=tieban_method) | Five evidence tiers, and how to check us |

---

## IV. Open-source boundary

One table, stated plainly. **Writing it down is not defensiveness — it tells people where to look.**

| | Contents |
|---|---|
| ✅ **Open** | Terminology, transmission history, research method, public calendar arithmetic (four pillars / ganzhi / true solar time), teaching-tool source, the entire documentation set, public bibliography |
| ❌ **Closed** | The complete 12,000-verse corpus, the full ke-convergence rule chain, commercial software source and installers, licensing and payment implementation, and all client names, birth data, readings, and orders |

**Why we cut it here:**

Calendar arithmetic is **public-domain knowledge**. Taixuan numbers belong to Yang Xiong.
Najia belongs to Jing Fang. Huangji Jingshi belongs to Shao Yong. None of it belongs to anyone.
Locking public knowledge away only forces the next person to redo the same work from scratch.

The verse corpus and ke-chain are the **commercial core**. Publish those and no independent
researcher can make a living from the field — and the field loses the people willing to do the
slow, unglamorous collation work.

So the line is drawn at: **method and material open; finished product and engineering private.**

> If you want to build your own interpretation layer, everything we publish — the terminology
> system, the evidence tiers, the taixuan mnemonic, the ke-convergence principles — is enough
> to construct one on top of any LLM. You do not need our commercial engine.

---

## V. Licence

Split by part, each different:

| Content | Licence | Commercial use |
|---|---|---|
| **Code** (`demo/`, `scripts/`, `src/`) | [MIT](LICENSE) | ✅ Free to use, keep the notice |
| **Documentation** (`src/content/docs/`, READMEs) | [CC BY 4.0](LICENSE-DOCS) | ✅ Reproduce, adapt, sell — credit required |
| **Qing-dynasty and earlier classical text** | Public domain | ✅ No copyright; use freely |
| **Third-party material** | See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) | Under its original terms |

**In one sentence**: take the code, pass on the docs, sell what you build — just keep the source link.

We do not need a licence to protect anything. The commercial core is not in this repository.

---

## VI. Quick start (no installation)

The repository ships a **zero-dependency** teaching tool. Python 3.9+ is all you need:

```bash
git clone https://github.com/tiebanshenshuapp-bot/tiebanshenshu.git
cd tiebanshenshu/demo

# 1. Sexagenary cycle: Gregorian year -> ganzhi
python tieban_open_tools.py ganzhi 1984

# 2. Look up a position in the 60-term cycle
python tieban_open_tools.py jiazi 甲子

# 3. Terminology lookup (evidence tier included)
python tieban_open_tools.py term 考刻

# 4. Verse-number format check (synthetic samples, no real verses)
python tieban_open_tools.py check 4082

# 5. Citation generator
python tieban_open_tools.py cite "皇极经世"
```

The tool **runs entirely locally** — no network, no upload, no birth data required.
See [demo/README.md](demo/README.md).

---

## VII. How we source claims

The trouble with Tieban Shenshu is this: **claims outnumber materials.**

Anyone can say "passed down from Shao Yong himself." Ask which book, which juan, which edition,
which page — and the trail goes cold. So every claim here carries an **evidence tier**:

| Tier | Meaning | How we handle it |
|---|---|---|
| **Classical text** | Qing dynasty or earlier printed editions | Quoted with title, juan, and edition |
| **Traditional account** | Lineage teaching, school self-description, folk report | Labelled as tradition, kept separate from documented fact |
| **Scholarly discussion** | Citable philological research | Sourced, multiple readings allowed |
| **Project interpretation** | Our own synthesis | Marked as editorial |
| **Synthetic example** | Fake data for format demonstration | Marked conspicuously; never mixed into body text |

**This tiering is not modesty — it is a weapon.**

When someone claims "my lineage alone is authentic," you need one question: *which book, which
juan, which edition*. No answer means legend. An answer means material. Our work is to make the
material side as thick as possible.

### A real example

A community reviewer pointed out that we had quoted only half of a sentence from Yang Shen,
that the argument was therefore incomplete, and that the title should be 《升**菴**集》 rather
than 《升庵集》. We checked the edition. They were right. We restored the full passage from
juan 46, corrected it in all four languages, and recorded the fix publicly in
[commit 1f86556](https://github.com/tiebanshenshuapp-bot/tiebanshenshu/commit/1f86556).

**Being corrected in public, and then actually changing — that is what credibility is.**

---

## VIII. Contributing

| Welcome | Please do not submit |
|---|---|
| Citations, editions, page numbers | Real birth data or personal readings |
| Translation and regional-usage corrections | Internal commercial material |
| Teaching-tool and test improvements | Verse text without provenance |
| Factual errors and dead links | Other people's private data or chat logs |
| Methodological discussion | — |

See [CONTRIBUTING.md](CONTRIBUTING.md), [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md),
and [SECURITY.md](SECURITY.md) for security reports.

---

## IX. Official links

| Purpose | Address |
|---|---|
| Official site | [tiebanshenshuapp.com](https://tiebanshenshuapp.com/?utm_source=github&utm_medium=readme&utm_campaign=tieban_research) |
| Free reading | [tiebanshenshuapp.com/en/trial/](https://tiebanshenshuapp.com/en/trial/?utm_source=github&utm_medium=readme&utm_campaign=tieban_trial) |
| Library (this project) | [docs.tiebanshenshuapp.com](https://docs.tiebanshenshuapp.com/en/?utm_source=github&utm_medium=readme&utm_campaign=tieban_research) |
| Chart casting | [docs.tiebanshenshuapp.com/en/paipan](https://docs.tiebanshenshuapp.com/en/paipan/?utm_source=github&utm_medium=readme&utm_campaign=tieban_paipan) |
| Discussions | [GitHub Discussions](https://github.com/tiebanshenshuapp-bot/tiebanshenshu/discussions) |

These are the **only official addresses**. Commercial licensing, reading commissions, and
software downloads are handled on the official site.

---

## X. Status

| Item | Value |
|---|---|
| Community edition | **v0.1.0** (numbered independently of the commercial software) |
| Library | **65 pages** (Simplified / Hong Kong / Taiwan / English, each localised) |
| Teaching tools | 7 functions, browser and Python builds, cross-checked for consistency |
| Tests | 26 consistency tests + 280 chart cross-checks |
| CI | 5 checks (tests / security gate / Markdown / docs / links) |
| Public verse samples | 0 (not released until provenance and rights are verified) |
| Changelog | [CHANGELOG.md](CHANGELOG.md) |
| Roadmap | [ROADMAP.md](ROADMAP.md) |

---

## Notice

- Tieban Shenshu has never had a single authoritative edition; manuscript characters differ
  between transmissions — laying those differences out in the open is precisely what this
  repository does.
- This project serves **cultural research and teaching**. Full derivations, reading commissions,
  and software licensing are handled on the [official site](https://tiebanshenshuapp.com/?utm_source=github&utm_medium=readme&utm_campaign=tieban_research).
- This project does not provide medical, investment, or legal advice.
- Brand and official-entry ownership: see [NOTICE.md](NOTICE.md).

---

<div align="center">

<sub>If this repository saved you a wrong turn,<br>
<a href="https://github.com/tiebanshenshuapp-bot/tiebanshenshu/stargazers"><strong>a ⭐</strong></a> is the best thanks —<br>
it helps the people who actually want to study this find it.</sub>

<br><br>

[Official site](https://tiebanshenshuapp.com/?utm_source=github&utm_medium=readme&utm_campaign=tieban_research) ｜ [Library](https://docs.tiebanshenshuapp.com/en/?utm_source=github&utm_medium=readme&utm_campaign=tieban_research) ｜ [Discussions](https://github.com/tiebanshenshuapp-bot/tiebanshenshu/discussions) ｜ [Contributing](CONTRIBUTING.md) ｜ [Security](SECURITY.md)

</div>