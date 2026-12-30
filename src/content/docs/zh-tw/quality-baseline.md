---
title: "品質基線：我們自己給自己定的門檻"
description: "這個網站的 Lighthouse 實測紀錄與修復歷史，全部可重現。包括每一處失敗項、原因和修復方式。"
---

> 這一頁記錄我們自己的品質實測資料 —— 包括不及格的部分。
> 不粉飾、不挑好看的截圖，採集方式寫清楚，任何人都能重現。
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

> Performance 未單獨給出（頁面為純靜態 HTML，無 JS 阻塞，Lighthouse 未產生獨立效能報告）。

---

## 修復歷史

### 2026-11-28 · hreflang 相對路徑（SEO 91 → 100）

**問題**：Lighthouse 報 `hreflang` 稽核失敗，5 條 hreflang 全部無效。

**根因**：`docs/_layouts/default.html` 中 hreflang 的 `href` 用了相對路徑：

```html
<link rel="alternate" hreflang="zh-Hans" href="/">
```

而 Google 規範明確要求 hreflang 必須是**絕對 URL**（含協定與網域）。
相對路徑會被直接忽略 —— 意味著**四語 hreflang 宣告全部作廢**，
Google 無法建立四個語言版本之間的對應關係。

**修復**：

```html
<link rel="alternate" hreflang="zh-Hans"
      href="https://docs.tiebanshenshuapp.com/">
```

**驗證**：線上實測 5 條 hreflang 均為絕對 URL（見下）。

```
<link rel="alternate" hreflang="zh-Hans"     href="https://.../">
<link rel="alternate" hreflang="zh-Hant-HK"  href="https://.../zh-hk/">
<link rel="alternate" hreflang="zh-Hant-TW"  href="https://.../zh-tw/">
<link rel="alternate" hreflang="en"          href="https://.../en/">
<link rel="alternate" hreflang="x-default"   href="https://.../">
```

---

## 如何重現

1. 開啟 Chrome DevTools（MCP 或手動）
2. Lighthouse → Mode: navigation → Device: mobile
3. 選擇 Accessibility / Best Practices / SEO
4. 跑稽核

---

## 持續要求

任何改動後若出現以下情況，必須修：

| 情況 | 門檻 |
|---|---|
| Accessibility < 100 | 必修 |
| Best Practices < 100 | 必修 |
| SEO < 100 | 必修 |
| 任意 audit 報 fail | 必須查明 |

**注意**：100 分不代表使用者體驗完美，只代表這四項自動檢查無問題。
真實使用者效能、可用性仍需人工判斷。
