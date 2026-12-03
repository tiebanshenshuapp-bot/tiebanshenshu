---
title: "鐵板神數上手指引"
description: "從零開始瞭解鐵板神數：先讀什麼、三個必須分清的概念、常見誤區，以及可本地運行的教學工具。"
---

# 快速上手 / Getting Started

> 5 分鐘瞭解這個倉庫能給你什麼。

---

## 一、你可能是哪一類人

選一條，直接跳過去：

| 你是 | 去這裏 |
|---|---|
| 🔍 好奇"鐵板神數到底是什麼" | [第 2 節](#二如果你只是好奇) |
| 🛠 想動手跑點東西 | [第 3 節](#三如果你想动手) |
| 📚 想研究文獻與源流 | [第 4 節](#四如果你想做研究) |
| 🌐 想幫忙翻譯或糾錯 | [第 5 節](#五如果你想贡献) |
| 💼 想用商業版 | [第 6 節](#六如果你想要完整功能) |

---

## 二、如果你只是好奇

### 花 3 分鐘讀這個

**[入門總覽](/zh-hk/)** —— 一次講清楚：
這是什麼、跟八字有什麼不同、源流哪些清楚哪些不清楚。

### 再花 2 分鐘看這個

**[術語表](/zh-hk/glossary/)** —— 看到"考刻""定分""條文"這些詞不再懵。

### 如果你只有一個問題

看 **[FAQ](/zh-hk/faq/)**，16 個最常見的問題。

---

## 三、如果你如果想動手

### 環境要求

**只需 Python 3.9+**。不需要 pip install 任何東西。

檢查：

```bash
python --version
```

### 跑起來

```bash
git clone https://github.com/tiebanshenshuapp-bot/tiebanshenshu.git
cd tiebanshenshu/demo
```

然後試這五條：

```bash
# 1. 1984 年是什麼年？
python tieban_open_tools.py ganzhi 1984
# → 1984 年 → 甲子

# 2. 甲子在六十甲子裏排第幾？
python tieban_open_tools.py jiazi 甲子
# → 甲子 是六十甲子第 1 位。

# 3. "考刻"到底什麼意思？
python tieban_open_tools.py term 考刻

# 4. 條文編號 4082 格式對不對？
python tieban_open_tools.py check 4082

# 5. 引用《皇極經世》該怎麼寫？
python tieban_open_tools.py cite 皇極經世
```

### 想看全部功能

```bash
python tieban_open_tools.py --help
python tieban_open_tools.py term x --list    # 列出所有術語
```

### 想要機器可讀輸出

```bash
python tieban_open_tools.py --json ganzhi 1984
```

輸出：

```json
{
  "year": 1984,
  "ganzhi": "甲子",
  "tiangan_wuxing": "木",
  "dizhi_wuxing": "水"
}
```

### 自己驗證它沒有偷偷聯網

```bash
# Windows PowerShell
Select-String -Path tieban_open_tools.py -Pattern "import.*requests|urllib|socket"

# macOS / Linux
grep -E "import.*(requests|urllib|socket)" tieban_open_tools.py
```

**應該沒有任何輸出。** 如果有，説明有問題，請報 Issue。

### 跑測試

```bash
python -m unittest discover -s tests -v
```

應該看到 `Ran 26 tests ... OK`。

---

## 四、如果你想做研究

### 先讀方法論

**[研究方法](/zh-hk/research-methods/)** —— 我們的判斷標準、引用規範、如何評價可信度。

### 再看源流

**[源流與異説](/zh-hk/history/)** —— 時間線、關鍵證據、哪些問題尚在討論。

### 然後自己核查

我們**強烈建議**你不要只信我們。核查方法：

| 你要核查的 | 去哪裏查 |
|---|---|
| 楊慎的考辨 | 《升菴集》卷四十六〈康節不信命〉原文 |
| 邵雍生平 | 《宋史·邵雍傳》 |
| 《皇極經世》內容 | 原書或權威整理本 |
| 條文內容 | 你自己手上的抄本或影印本 |

### 歡迎反駁我們

見 [研究方法 · 第八節](/zh-hk/research-methods/#八如果你要反驳我们)。

---

## 五、如果你想貢獻

### 最容易的三種貢獻

| 類型 | 怎麼做 |
|---|---|
| 報告錯誤 | 開 Issue，説明哪一句、錯在哪、依據是什麼 |
| 改進翻譯 | 特別是香港/台灣用語差異 |
| 補充文獻出處 | 書名 + 版本 + 頁碼 |

### 先讀這個

**[貢獻指南](https://github.com/tiebanshenshuapp-bot/tiebanshenshu/blob/main/CONTRIBUTING.md)** —— 10 分鐘讀完，避免白做。

### 不要提交這些

- ❌ 真實生辰、姓名、命書
- ❌ 來源不明的條文全文
- ❌ 從禁止商用項目複製的內容
- ❌ 算命廣告

---

## 六、如果你想要完整功能

本倉庫是**研究社區**，不是商業產品。

| 你需要 | 去哪裏 |
|---|---|
| 完整條文庫 | 官方網站 |
| 排盤、考刻定分 | 官方網站 |
| 生成命書 | 官方網站 |
| 免費試用 | https://tiebanshenshuapp.com/trial?utm_source=github&utm_medium=referral&utm_campaign=tieban_community&utm_content=trial_cta |

官方網站：**https://tiebanshenshuapp.com**

---

## 七、常見卡點

### "`python` 命令找不到"

試 `python3`（macOS/Linux）或 `py`（Windows）。

### "中文顯示成亂碼"

**Windows PowerShell** 先設置編碼：

```powershell
$env:PYTHONIOENCODING="utf-8"
```

### "`ganzhi 1984-01-15` 算出來是甲子，但我查別的軟件是癸亥"

**這不是 bug。**

本工具的 `ganzhi` 是按**公元年份**直接換算。
命理上排年柱應以**立春**為界，1984 年 1 月出生的人，
命理年柱仍屬 1983 年（癸亥）。

工具的説明裏已經提示了這一點。見 [FAQ Q11](/zh-hk/faq/)。

### "工具為什麼不排八字？"

因為排八字涉及多個流派差異：

- 立春分年（精確到分秒，需天文計算）
- 真太陽時（需出生地經緯度）
- 子時換日（23:00 還是 00:00，各家不同）

這些差異會導致**排出的結果不同**。
我們不提供一個"假裝權威"的排盤，而是把這個邊界説清楚。

---

## 八、下一步

| 想繼續 | 去 |
|---|---|
| 深入術語 | [術語表](/zh-hk/glossary/) |
| 瞭解源流 | [源流與異説](/zh-hk/history/) |
| 瞭解我們的方法論 | [研究方法](/zh-hk/research-methods/) |
| 參與建設 | [貢獻指南](https://github.com/tiebanshenshuapp-bot/tiebanshenshu/blob/main/CONTRIBUTING.md) |
| 看計劃 | [路線圖](https://github.com/tiebanshenshuapp-bot/tiebanshenshu/blob/main/ROADMAP.md) |

---

*最後更新：2026-11-27*