---
title: "品質基線：我哋自己同自己定嘅門檻"
description: "呢個網站嘅 Lighthouse 實測紀錄同修復歷史，全部可以重現。包括每一處失敗項、原因同修復方式。"
---

> 呢一頁記錄我哋自己嘅品質實測數據 —— 包括唔及格嘅部分。
> 唔粉飾、唔揀好睇嘅截圖，採集方式寫清楚，任何人都可以重現。
>

> Lighthouse 實測紀錄。可重現。
> 採集時間：2026-11-28 13:20 (UTC+8)
> 工具：Chrome DevTools MCP · Lighthouse · mobile emulation

---

## 目前分數

| 頁面 | Performance | Accessibility | Best Practices | SEO | 失敗項 |
|---|---|---|---|---|---|
| `/` 入門總覽 | — | **100** | **100** | **100** | 0 |
| `/tools/` 線上工具 | — | **100** | **100** | **100** | 0 |

> Performance 冇單獨列出（頁面係純靜態 HTML，冇 JS 阻塞，Lighthouse 冇生成獨立效能報告）。

---

## 修復歷史

### 2026-11-28 · hreflang 相對路徑（SEO 91 → 100）

**問題**：Lighthouse 報 `hreflang` 稽核失敗，5 條 hreflang 全部無效。

**根因**：`docs/_layouts/default.html` 入面 hreflang 嘅 `href` 用咗相對路徑：

```html
<link rel="alternate" hreflang="zh-Hans" href="/">
```

但 Google 規範明確要求 hreflang 必須係**絕對 URL**（含協議同域名）。
相對路徑會直接被忽略 —— 即係話**四語 hreflang 宣告全部作廢**，
Google 建立唔到四個語言版本之間嘅對應關係。

**修復**：

```html
<link rel="alternate" hreflang="zh-Hans"
      href="https://docs.tiebanshenshuapp.com/">
```

**驗證**：線上實測 5 條 hreflang 全部係絕對 URL（見下）。

```
<link rel="alternate" hreflang="zh-Hans"     href="https://.../">
<link rel="alternate" hreflang="zh-Hant-HK"  href="https://.../zh-hk/">
<link rel="alternate" hreflang="zh-Hant-TW"  href="https://.../zh-tw/">
<link rel="alternate" hreflang="en"          href="https://.../en/">
<link rel="alternate" hreflang="x-default"   href="https://.../">
```

---

## 點樣重現

1. 開 Chrome DevTools（MCP 或手動）
2. Lighthouse → Mode: navigation → Device: mobile
3. 揀 Accessibility / Best Practices / SEO
4. 跑稽核

---

## 持續要求

任何改動之後如果出現以下情況，一定要修：

| 情況 | 門檻 |
|---|---|
| Accessibility < 100 | 必修 |
| Best Practices < 100 | 必修 |
| SEO < 100 | 必修 |
| 任何 audit 報 fail | 必須查明 |

**注意**：100 分唔代表用戶體驗完美，只代表呢四項自動檢查冇問題。
真實用戶效能、可用性仲要人手判斷。
