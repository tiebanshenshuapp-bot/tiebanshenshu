---
title: "Quality Baseline: The Thresholds We Set Ourselves"
description: "This site's measured Lighthouse results and repair history, fully reproducible. Every failure, its cause, and how it was fixed."
---

> This page records our own measured quality data — including the parts that failed.
> Nothing polished, no flattering screenshots, the collection method written out so anyone can reproduce it.
>

> Lighthouse measurements. Reproducible.
> Collected: 2026-11-28 13:20 (UTC+8)
> Tooling: Chrome DevTools MCP · Lighthouse · mobile emulation

---

## Current scores

| Page | Performance | Accessibility | Best Practices | SEO | Failures |
|---|---|---|---|---|---|
| `/` Getting started | — | **100** | **100** | **100** | 0 |
| `/tools/` Online tools | — | **100** | **100** | **100** | 0 |

> Performance is not reported separately (the pages are static HTML with no blocking JS, so Lighthouse produced no standalone performance report).

---

## Repair history

### 2026-11-28 · relative hreflang paths (SEO 91 → 100)

**Problem**: Lighthouse reported an `hreflang` audit failure; all five hreflang declarations were invalid.

**Root cause**: in `docs/_layouts/default.html` the hreflang `href` used relative paths:

```html
<link rel="alternate" hreflang="zh-Hans" href="/">
```

Google's specification requires hreflang to be an **absolute URL**, protocol and host included.
Relative paths are ignored outright — meaning **all four language declarations were void**,
and Google could not establish the correspondence between the four versions.

**Fix**:

```html
<link rel="alternate" hreflang="zh-Hans"
      href="https://docs.tiebanshenshuapp.com/">
```

**Verification**: all five hreflang tags measured live are absolute URLs (below).

```
<link rel="alternate" hreflang="zh-Hans"     href="https://.../">
<link rel="alternate" hreflang="zh-Hant-HK"  href="https://.../zh-hk/">
<link rel="alternate" hreflang="zh-Hant-TW"  href="https://.../zh-tw/">
<link rel="alternate" hreflang="en"          href="https://.../en/">
<link rel="alternate" hreflang="x-default"   href="https://.../">
```

---

## How to reproduce

1. Open Chrome DevTools (MCP or manually)
2. Lighthouse → Mode: navigation → Device: mobile
3. Select Accessibility / Best Practices / SEO
4. Run the audit

---

## Standing requirements

After any change, the following must be fixed:

| Condition | Threshold |
|---|---|
| Accessibility < 100 | must fix |
| Best Practices < 100 | must fix |
| SEO < 100 | must fix |
| any audit reporting fail | must investigate |

**Note**: 100 does not mean the user experience is perfect — only that these four automated checks report no problem.
Real-world performance and usability still require human judgement.

<sub>When citing this page, please credit https://docs.tiebanshenshuapp.com/en/quality-baseline/</sub>
