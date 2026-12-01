<p align="center">
  <img src="assets/brand/banner.png" alt="Tieban Shenshu · Open Research Knowledge Base" width="100%">
</p>

<h1 align="center">Tieban Shenshu · Open Research Knowledge Base</h1>

<p align="center">
<strong>52 documents in 4 languages. Every claim is labelled with its evidence tier —<br>what comes from primary sources, what is merely oral tradition, and what remains unresolved.</strong>
</p>

<p align="center">
  <a href="https://tiebanshenshuapp-bot.github.io/tiebanshenshu/"><img src="https://img.shields.io/badge/Read%20Online-No%20install-855c1e" alt="read"></a>
  <a href="https://tiebanshenshuapp-bot.github.io/tiebanshenshu/tools/"><img src="https://img.shields.io/badge/7%20Tools-Runs%20in%20browser-2f6b3a" alt="tools"></a>
  <a href="https://tiebanshenshuapp-bot.github.io/tiebanshenshu/"><img src="https://img.shields.io/badge/4%20Languages-ZH%2FHK%2FTW%2FEN-4a6fa5" alt="langs"></a>
</p>

<p align="center">
  <a href="README.md">简体中文</a> ｜
  <a href="README.zh-HK.md">繁體中文（香港／澳門）</a> ｜
  <a href="README.zh-TW.md">正體中文（台灣）</a> ｜
  <strong>English</strong>
</p>

<p align="center">
  <a href="https://tiebanshenshuapp-bot.github.io/tiebanshenshu/"><strong>→ Open the knowledge base</strong></a>　·　
  <a href="https://tiebanshenshuapp-bot.github.io/tiebanshenshu/paipan/"><strong>→ Free Four Pillars chart</strong></a>
</p>

---

## Why this repository exists

> Ninety percent of what is written online about Tieban Shenshu repeats the same three lines:
>
> "Passed down by Shao Yong himself." "A secret of the emperors." "Extremely accurate."

**None of those three has documentary support.**

We are not the fourth parrot. This repository does one thing:
it takes each claim apart and labels where the evidence comes from —
a primary source, oral tradition, academic discussion, or our own inference.

For example: the name you see, 鐵板神數, appears in Qing-dynasty texts as 鐵版神數.
Whether 版 or 板 is correct varies across surviving copies. That detail will not make
a reading more accurate — but it determines whether what you are reading can be trusted.

---

## What you get

| | Content | Description |
|---|---|---|
| 📖 | **[Overview](https://tiebanshenshuapp-bot.github.io/tiebanshenshu/en/)** | What Tieban Shenshu is, how it differs from Bazi, and which origin claims hold up |
| 🔤 | **[Glossary](https://tiebanshenshuapp-bot.github.io/tiebanshenshu/en/glossary/)** | Kaoke / Dingfen / Tiaowen / Taixuan numbers — each with an **evidence tier** |
| 📚 | **[Origins and disputes](https://tiebanshenshuapp-bot.github.io/tiebanshenshu/en/history/)** | Timeline, Yang Shen's original criticism in *Sheng'an Ji*, and what remains unresolved |
| ✅ | **[Is it accurate? An honest analysis](https://tiebanshenshuapp-bot.github.io/tiebanshenshu/en/accuracy/)** | Barnum effect, confirmation bias, post-hoc fitting in kaoke — neither hype nor dismissal |
| 🔬 | **[Research methods](https://tiebanshenshuapp-bot.github.io/tiebanshenshu/en/research-methods/)** | Our criteria, citation rules, and how to check us yourself |
| 💻 | **[Command-line tools](demo/README.md)** | Zero-dependency Python, works offline in batch |

## Use it right now, nothing to install

| | Tool | What it does |
|---|---|---|
| 🔯 | **[Four Pillars chart](https://tiebanshenshuapp-bot.github.io/tiebanshenshu/paipan/)** | Enter a Gregorian date, time and birthplace to get the year/month/day/hour pillars, true-solar-time correction, hidden stems and Ten Gods. **Both time conventions are shown** so you can judge for yourself |
| 🛠 | **[Seven teaching tools](https://tiebanshenshuapp-bot.github.io/tiebanshenshu/tools/)** | Year to ganzhi / 60-cycle lookup / term search / verse-number format check / citation generator / simplified-traditional conversion / ganzhi relations |

Everything runs locally in your browser — **no sign-up, no data upload, no real name required**.

---

## Going further

- 🌍 **[Public project survey](research/README.md)** —— Licence analysis of 19 related GitHub repositories (reproducible, with evidence)
- 📋 **[Quality baseline](https://tiebanshenshuapp-bot.github.io/tiebanshenshu/quality-baseline/)** — The bar we hold ourselves to, including failures
- 🤝 **[Contributing](CONTRIBUTING.md)** —— Corrections, missing citations and translations are all welcome
- ❓ **[FAQ](https://tiebanshenshuapp-bot.github.io/tiebanshenshu/en/faq/)**

---

## Scope, stated up front

**Public**: terminology, historical origins, research methods, public calendar conversion (Four Pillars, ganzhi).
**Not public**: the complete verse corpus, the kaoke/dingfen algorithm, the commercial source code.
These are the core of the commercial product; publishing them would leave no room for independent developers to make a living.

**Code is MIT, documentation is CC BY 4.0 — both may be used commercially.**

Use the code freely. Republish the docs freely. The only requirement is
**attribution**. We do not need a licence to protect anything: the real
commercial core (the complete verse corpus, the kaoke algorithm, the
application source) is not in this repository at all.

The commercial edition and full functionality live at —
<a href="https://tiebanshenshuapp.com?utm_source=github&utm_medium=referral&utm_campaign=tieban_community&utm_content=readme_link">tiebanshenshuapp.com</a>
(one line is enough; we are not selling here).

---

<p align="center">
<sub>If this repository saved you a wrong turn,<br>
<a href="https://github.com/tiebanshenshuapp-bot/tiebanshenshu/stargazers"><strong>a ⭐ is the best support</strong></a>
— it helps the people who genuinely want to research this find their way here.</sub>
</p>

---

## What this is

This repository is the **public research community and educational demo project** for **Tieban Shenshu** (鐵板神數 / 铁板神数, also written 鐵版神數 — "Iron Plate Divine Numbers").

Tieban Shenshu is a Qing-dynasty Chinese numerology system attributed by tradition to Shao Yong (邵雍, 1011–1077) of the Northern Song. It is known for **kaoke** (考刻) — narrowing a birth time to a specific fifteen-minute *ke* — and for mapping derived numbers to numbered verses (條文 / tiaowen) in a corpus of roughly twelve thousand entries.

It is a historical divination text worth studying as literature, and a tradition whose origins and authenticity remain actively debated.

**What we publish here:**

- Introductory material, terminology, and a research index
- Independent, runnable **educational tools** (no commercial engine involved)
- Citation methods and source provenance for public literature
- A small number of **clearly attributed** public excerpts

**What we do not publish here:**

- The private commercial engine, the complete verse corpus, or the full kaoke rule set
- Commercial client source code, installers, licensing, or payment implementation
- Any customer name, birth data, reading report, or order record

> **The commercial software and its private algorithms are not part of this repository.** For full functionality, visit the official website.

---

## Official links

| Purpose | URL | Status |
|---|---|---|
| Official website | https://tiebanshenshuapp.com?utm_source=github&utm_medium=referral&utm_campaign=tieban_community&utm_content=readme_link | Verified reachable |
| Free trial | https://tiebanshenshuapp.com/trial?utm_source=github&utm_medium=referral&utm_campaign=tieban_community&utm_content=trial_cta | Verified as a live trial page |

> These are the **only official entry points**. This community does not distribute commercial software and does not claim lineage authority on behalf of any school.

---

## Quick start (no installation)

This repository ships a **zero-dependency** educational tool. Python 3.9+ is all you need:

```bash
git clone https://github.com/tiebanshenshuapp-bot/tiebanshenshu.git
cd tiebanshenshu/demo

# 1. Sexagenary cycle: Gregorian year -> ganzhi
python tieban_open_tools.py ganzhi 1984

# 2. Look up a position in the 60-term cycle
python tieban_open_tools.py jiazi 甲子

# 3. Terminology lookup (labels "traditional account" vs "scholarly discussion")
python tieban_open_tools.py term 考刻

# 4. Verse-number format check (synthetic samples only, no real verses)
python tieban_open_tools.py check 4082

# 5. Citation generator
python tieban_open_tools.py cite "皇极经世"
```

The tool runs **entirely locally**. It makes no network calls, uploads nothing, and never asks for birth data. See [demo/README.md](demo/README.md).

---

## Documentation map

| Topic | English |
|---|---|
| Overview | [docs/en/index.md](https://tiebanshenshuapp-bot.github.io/tiebanshenshu/en/) |
| Getting started | [docs/en/getting-started.md](https://tiebanshenshuapp-bot.github.io/tiebanshenshu/en/getting-started/) |
| Glossary | [docs/en/glossary.md](https://tiebanshenshuapp-bot.github.io/tiebanshenshu/en/glossary/) |
| History and debates | [docs/en/history.md](https://tiebanshenshuapp-bot.github.io/tiebanshenshu/en/history/) |
| Research methods | [docs/en/research-methods.md](https://tiebanshenshuapp-bot.github.io/tiebanshenshu/en/research-methods/) |
| FAQ | [docs/en/faq.md](https://tiebanshenshuapp-bot.github.io/tiebanshenshu/en/faq/) |

Other languages: [简体中文](README.md) ｜ [繁體中文（香港／澳門）](README.zh-HK.md) ｜ [正體中文（台灣）](README.zh-TW.md)

---

## How we treat this material

Three rules.

**1. Separate the evidence layers**

| Layer | Meaning | How we handle it |
|---|---|---|
| Classical text | Content from Qing-era or earlier editions | Quoted with edition and source noted |
| Traditional account | Lineage claims, school self-descriptions, folklore | Explicitly labelled "traditional account", not treated as fact |
| Scholarly discussion | Verifiable philological research | Sourced, with competing views allowed |
| Community note | Our own editorial explanation | Marked as editorial |
| Synthetic sample | Fabricated data used only to demonstrate a format | **Prominently labelled as fictitious** |

**2. We do not claim orthodoxy**

The origins, authorship, and transmission of Tieban Shenshu are genuinely disputed. As early as the Ming dynasty, Yang Shen (楊慎) criticised contemporaries for "falsely attributing *Dading shu* and *Chunzi shu* to Kangjie [Shao Yong]". We assert **no** claim of being "the only authentic lineage", "imperially transmitted secret", or "personally transmitted by Shao Yong".

**3. We make no fate claims**

This project is about **texts and culture**, not prediction services. As a historical divination text, Tieban Shenshu is not a basis for any prediction. Do not use it to make medical, financial, legal, or major life decisions.

---

## Contributing

We welcome:

- Additional bibliographic references, editions, and page numbers
- Corrections to terminology and regional usage (Hong Kong / Taiwan)
- Improvements to the educational tool's readability and tests
- Reports of factual errors
- Methodological challenges to our approach

Please read [CONTRIBUTING.md](CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) first.

**Please do not submit**: real birth data, personal names, reading reports, internal commercial material, or unattributed full verse texts.

For security reports, see [SECURITY.md](SECURITY.md).

---

## FAQ

**Q: Does this repository contain all 12,000 verses?**
A: No. We include only a **very small number** of attributed public excerpts (cumulative cap: 30). The complete corpus is a private commercial asset.

**Q: Can I use this code commercially?**
A: Yes. Code is **MIT**, documentation is **CC BY 4.0** — commercial use is allowed with attribution. See the licence section below.

**Q: How does this relate to the official website?**
A: https://tiebanshenshuapp.com?utm_source=github&utm_medium=referral&utm_campaign=tieban_community&utm_content=readme_link is the sole official entry point for the full commercial service. This repository is an independent knowledge and research project — it is neither the commercial edition nor a second divination site.

**Q: Is the tool accurate?**
A: The tool performs only **publicly verifiable deterministic computation** (sexagenary conversion, index lookup, format checking). It does not implement the private derivation chain and produces no personal readings.

More in the [FAQ](https://tiebanshenshuapp-bot.github.io/tiebanshenshu/en/faq/).

---

## Version and status

| Item | Value |
|---|---|
| Community edition | **v0.1.0** (independent numbering, unrelated to the commercial product) |
| Documentation | 52 documents (13 each: zh-Hans / zh-HK / zh-TW / en) |
| Educational tool | 6 commands, zero external dependencies |
| Tests | 26, all passing |
| CI | 5 checks (tests / safety / markdown / docs / links) |
| Public verse excerpts | **0** (not published until the base edition and rights are verified) |
| Changes | see [CHANGELOG.md](CHANGELOG.md) |
| Plans | see [ROADMAP.md](ROADMAP.md) |

> **Honest note**: this repository currently has **no verified traffic data**.
> We do not buy stars, traffic, or reviews. Any view or indexing figure is marked
> "unknown" until a verifiable source exists.

---

## Licence and commercial boundary

| Content | Licence | Commercial use |
|---|---|---|
| Our own code (`demo/`, `scripts/`, `src/`) | [MIT](LICENSE) | ✅ Allowed, keep the noticed |
| Our own documentation (`src/content/docs/`, README) | [CC BY 4.0](LICENSE-DOCS) | ✅ Allowed, attribution required |
| Qing-era public-domain classical text | Public domain | ✅ Free to use |
| Third-party material | See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) | Per its original licence |

> **Note**: Code is **MIT**, documentation is **CC BY 4.0** — both are standard, recognised licences that permit commercial use. The only obligation is attribution. We claim no exclusive rights over public-domain classical text.
>
> Public-domain classical text is not itself copyrightable, and we claim no exclusive rights over it.

---

## Notice

- There is no authoritative critical edition of the Tieban Shenshu corpus; manuscript copies differ in wording.
- This project is for cultural research, digital humanities, and education. It constitutes **no basis for any prediction**.
- This project provides no medical, financial, or legal advice.
- Brand and official entry point attribution: see [NOTICE.md](NOTICE.md).

---

[Official website](https://tiebanshenshuapp.com?utm_source=github&utm_medium=referral&utm_campaign=tieban_community&utm_content=readme_link) ｜ [Free trial](https://tiebanshenshuapp.com/trial?utm_source=github&utm_medium=referral&utm_campaign=tieban_community&utm_content=trial_cta) ｜ [Discussions](https://github.com/tiebanshenshuapp-bot/tiebanshenshu/discussions) ｜ [Contributing](CONTRIBUTING.md) ｜ [Security](SECURITY.md)