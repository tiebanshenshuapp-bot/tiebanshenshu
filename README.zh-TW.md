<p align="center">
  <img src="assets/brand/banner.png" alt="鐵板神數 · 公開研究知識庫" width="100%">
</p>

<h1 align="center">鐵板神數</h1>

<p align="center">
<strong>板上釘釘，一字不易。<br>
一千二百年象數之學，一萬二千條斷語，考刻定分，只落一處。</strong>
</p>

<p align="center">
  <a href="https://docs.tiebanshenshuapp.com/?utm_source=github&utm_medium=readme&utm_campaign=tieban_research"><img src="https://img.shields.io/badge/%E5%9C%A8%E7%BA%BF%E9%98%85%E8%AF%BB-%E5%85%8D%E8%A3%85%E5%8D%B3%E7%9C%8B-855c1e" alt="線上閱讀"></a>
  <a href="https://docs.tiebanshenshuapp.com/tools/?utm_source=github&utm_medium=readme&utm_campaign=tieban_research"><img src="https://img.shields.io/badge/%E6%95%99%E5%AD%A6%E5%B7%A5%E5%85%B7-%E6%B5%8F%E8%A7%88%E5%99%A8%E5%86%85%E8%BF%90%E8%A1%8C-2f6b3a" alt="工具"></a>
  <a href="https://docs.tiebanshenshuapp.com/"><img src="https://img.shields.io/badge/4%20%E8%AF%AD%E8%A8%80-%E7%AE%80%2F%E6%B8%AF%2F%E5%8F%B0%2FEN-4a6fa5" alt="四語"></a>
</p>

<p align="center">
  <a href="README.md">簡體中文</a> ｜
  <a href="README.zh-HK.md">繁體中文（香港／澳門）</a> ｜
  <strong>正體中文（臺灣）</strong> ｜
  <a href="README.en.md">English</a>
</p>

<p align="center">
  <a href="https://docs.tiebanshenshuapp.com/?utm_source=github&utm_medium=readme&utm_campaign=tieban_research"><strong>→ 開啟知識庫</strong></a>　·　
  <a href="https://docs.tiebanshenshuapp.com/paipan/?utm_source=github&utm_medium=readme&utm_campaign=tieban_paipan"><strong>→ 四柱排盤</strong></a>　·　
  <a href="https://tiebanshenshuapp.com/?utm_source=github&utm_medium=readme&utm_campaign=tieban_research"><strong>→ 官方網站</strong></a>
</p>

---

## 目錄

| | 章節 | 一句話 |
|---|---|---|
| 一 | [這門術數是什麼](#一鐵板神數是什麼) | 為什麼它敢「板上釘釘」，別的術數不敢 |
| 二 | [立刻能用，不用裝東西](#二立刻能用不用裝任何東西) | 排盤、八個教學工具，全在瀏覽器裡跑 |
| 三 | [知識庫有什麼](#三知識庫有什麼) | 65 頁，四語，從術語到源流 |
| 四 | [開源邊界：什麼在這裡，什麼不在這裡](#四開源邊界) | ✅ 開源的 / ❌ 不開源的，逐條列清 |
| 五 | [協議](#五協議) | 程式碼 MIT / 文件 CC BY 4.0，**都可以商用** |
| 六 | [快速開始](#六快速開始無需安裝) | 克隆下來一行命令就跑 |
| 七 | [我們怎麼考據](#七我們怎麼考據) | 五個證據層級，每條都標 |
| 八 | [參與貢獻](#八參與貢獻) | 補文獻、糾譯文、修工具都歡迎 |
| 九 | [官方入口](#九官方入口) | 唯一正式地址 |
| 十 | [狀態](#十狀態) | 版本、頁數、測試、CI |

---

## 一、鐵板神數是什麼

鐵板神數，又作 **鐵版神數**、**鐵版神數**、**Tieban Shenshu**。

它的名號裡就帶著它最狠的地方——**板上釘釘**。

別的術數講「傾向」「可能」「大方向」。鐵板神數不講這個。
它給的是**編號斷語**：第 4082 條寫什麼，第 10349 條寫什麼，一萬二千條各有其文。
同一組出生時間，考刻定分之後，落到哪一條，就是哪一條。

**一字不易，是為「鐵板」。**

### 1.1 它憑什麼敢這樣

三件事撐住它：

| 撐點 | 具體是什麼 |
|---|---|
| **有窮的斷語體系** | 一萬二千條是**有限集**。有限就能窮舉，窮舉就能一一對應，一一對應才敢下斷語 |
| **考刻收斂** | 同一個時辰分八刻，一刻十五分。用六親（父母生肖、兄弟人數、配偶屬相）逐刻覆按，把時間從「兩小時」收斂到「一刻十一分」——落點唯一了，斷語才唯一 |
| **單傳規矩** | 歷代不立文字公開傳授，抄本互有出入，這正是它被神秘化的原因，也是它今天值得認真整理的原因 |

第三點今天可以說了：**這門學問的門檻不在演算法，在材料。** 抄本散在港臺各家、字句互有異同，
沒有一份可直接引用的善本定本。我們做的事，第一步就是把這些材料理清楚。

### 1.2 它的數理從哪來

鐵板神數的數理框架不憑空而生：

- **象數一層**：北宋邵雍一系的《皇極經世》，以元會運世推演氣運。
- **數序一層**：西漢揚雄《太玄經》的太玄數，把干支的「合」與「衝」折算成數字。
- **卦氣一層**：漢代京房一系的納甲，干支裝入八卦六爻，按爻位取數。

這三套各有明確規則，各有古籍原文可查。它們被拼進鐵板神數的具體方式，
在傳世抄本之間並不統一——**這是今天所有分歧的真正起點**，也是本倉庫要攤開講的第一件事。

> 明代楊慎《升菴集》卷四十六〈康節不信命〉留下了可核的記載，
> 說明這一路體系在明代中葉已相當流行。原文與版本我們逐字核過，見
> [源流與傳承](https://docs.tiebanshenshuapp.com/history/?utm_source=github&utm_medium=readme&utm_campaign=tieban_research)。

---

## 二、立刻能用，不用裝任何東西

全部在瀏覽器本地執行——**不註冊、不上傳、不問真實姓名、不留任何資料**。

| | 工具 | 能做什麼 |
|---|---|---|
| 🔯 | **[四柱排盤](https://docs.tiebanshenshuapp.com/paipan/?utm_source=github&utm_medium=readme&utm_campaign=tieban_paipan)** | 公曆生日 + 時辰 + 出生地 → 年／月／日／時四柱、真太陽時校正、地支藏幹、十神。**兩種時間口徑並列擺出**，取捨在你 |
| 🛠 | **[教學工具集](https://docs.tiebanshenshuapp.com/tools/?utm_source=github&utm_medium=readme&utm_campaign=tieban_tools)** | 公曆年轉幹支 / 六十甲子序號 / 術語檢索 / 條文編號格式校驗 / 文獻引用生成 / 繁簡對照 / 干支關係 |

### 為什麼真太陽時要緊

同一個「北京時間下午三點」，在烏魯木齊和在上海，落在的是**不同時辰**。

排盤差一個時辰，考刻全盤皆錯，取出來的條文自然對不上。
所以我們的排盤把**真太陽時與鐘錶時兩套結果並列呈現**，並把經度、時差、跨日臨界點全部寫出來。

這一步不難，但很多線上排盤都省掉了。省掉之後，邊遠地區出生的人會一直差一個時辰而不自知——
錯的人不知道是自己錯了，只會以為是這門術數的錯。

---

## 三、知識庫有什麼

**65 頁，四語（簡體 / 香港 / 臺灣 / 英文），每頁各自本地化，不是機翻。**

| | 內容 | 看什麼 |
|---|---|---|
| 📖 | [入門總覽](https://docs.tiebanshenshuapp.com/?utm_source=github&utm_medium=readme&utm_campaign=tieban_research) | 鐵板神數是什麼、與八字和紫微斗數的區別 |
| 🔤 | [術語索引](https://docs.tiebanshenshuapp.com/glossary/?utm_source=github&utm_medium=readme&utm_campaign=tieban_glossary) | 考刻 / 定分 / 條文 / 太玄數 / 納甲，逐條定義 |
| 📚 | [源流與傳承](https://docs.tiebanshenshuapp.com/history/?utm_source=github&utm_medium=readme&utm_campaign=tieban_history) | 邵雍一系到港臺傳承，楊慎原文可核 |
| ✅ | [為什麼叫「板上釘釘」](https://docs.tiebanshenshuapp.com/accuracy/?utm_source=github&utm_medium=readme&utm_campaign=tieban_accuracy) | 有窮條文 + 考刻收斂 + 單傳規矩，三條撐起「一字不易」 |
| 🎯 | [考刻定分](https://docs.tiebanshenshuapp.com/kaoke/?utm_source=github&utm_medium=readme&utm_campaign=tieban_kaoke) | 十二時辰八刻十五分，怎麼用六親逐刻覆按收斂 |
| 👪 | [六親覆按](https://docs.tiebanshenshuapp.com/liuqin/?utm_source=github&utm_medium=readme&utm_campaign=tieban_liuqin) | 父母生肖、兄弟人數、配偶屬相 —— 收斂時辰的校驗錨點 |
| 🔢 | [取數之法](https://docs.tiebanshenshuapp.com/qishu/?utm_source=github&utm_medium=readme&utm_campaign=tieban_qishu) | 太玄數六句口訣、干支配數表、納甲一路的差異 |
| 📜 | [一萬二千條](https://docs.tiebanshenshuapp.com/tiaowen-12000/?utm_source=github&utm_medium=readme&utm_campaign=tieban_12000) | 這個數字從哪來、編號怎麼排、為什麼是有限集 |
| ☯️ | [皇極經世](https://docs.tiebanshenshuapp.com/huangji-jingshi/?utm_source=github&utm_medium=readme&utm_campaign=tieban_huangji) | 邵雍的元會運世與鐵板神數的關係 |
| 🔬 | [我們怎麼考據](https://docs.tiebanshenshuapp.com/research-methods/?utm_source=github&utm_medium=readme&utm_campaign=tieban_method) | 五個證據層級，你自己怎麼驗我們 |

**問題指南** —— 按你真正會問的問題寫，不按術語寫。[總目](https://docs.tiebanshenshuapp.com/zh-tw/guides/?utm_source=github&utm_medium=readme&utm_campaign=tieban_guides) · 六篇，四語各一份。

| 你可能正在問 | 直接看 |
|---|---|
| 出生時辰不確定，還能算嗎？ | [先分清「不知道」的三種情況](https://docs.tiebanshenshuapp.com/zh-tw/guides/unknown-birth-time/?utm_source=github&utm_medium=readme&utm_campaign=tieban_guides) |
| 想排盤，要事先準備什麼？ | [六項清單](https://docs.tiebanshenshuapp.com/zh-tw/guides/paipan-checklist/?utm_source=github&utm_medium=readme&utm_campaign=tieban_guides) |
| 為什麼不同網站排出的四柱不一樣？ | [四個常見原因](https://docs.tiebanshenshuapp.com/zh-tw/guides/why-different-results/?utm_source=github&utm_medium=readme&utm_campaign=tieban_guides) |
| 六親資訊怎麼拿來對？ | [鐵板神數的六親怎麼對](https://docs.tiebanshenshuapp.com/zh-tw/guides/liuqin-how-to-check/?utm_source=github&utm_medium=readme&utm_campaign=tieban_guides) |
| 「條文」到底是什麼？ | [條文是什麼、為何它不解釋](https://docs.tiebanshenshuapp.com/zh-tw/guides/what-is-tiaowen/?utm_source=github&utm_medium=readme&utm_campaign=tieban_guides) |
| 鐵板神數和八字該選哪個？ | [兩者給的東西不一樣](https://docs.tiebanshenshuapp.com/zh-tw/guides/tieban-vs-bazi/?utm_source=github&utm_medium=readme&utm_campaign=tieban_guides) |

---

## 四、開源邊界

一張表說清。**寫清楚不是為了防備，是為了讓人知道該去哪裡找什麼。**

| | 內容 |
|---|---|
| ✅ **開源** | 術語解釋、源流考據、研究方法、公開曆法換算（四柱 / 干支 / 真太陽時）、教學工具原始碼、知識庫全部文件、公開文獻索引 |
| ❌ **不開源** | 完整一萬二千條條文庫、考刻定分完整規則鏈、商業軟體原始碼與安裝包、授權與支付實現、客戶姓名與生辰與命書與訂單 |

**為什麼這麼切**：

曆法換算是**公版知識**，太玄數是揚雄的，納甲是京房的，皇極經世是邵雍的——這些從來不屬於任何人。
把公版知識鎖起來，只會讓人重走一遍老路。

而條文庫與考刻鏈是**商業核心**。公開了，就沒有獨立研究者能靠它吃飯，
最後受損的是整個領域——沒人再有動力去做那些又慢又累的校勘工作。

所以界線畫在：**方法與材料公開，成品與工程私有。**

> 如果你要自己搭一套解讀能力，我們公開的術語體系、證據分層、太玄數口訣、考刻原理，
> 足夠你結合任意 LLM 自行構建。不需要我們的商業引擎。

---

## 五、協議

分部分授權，各部分不同：

| 內容 | 協議 | 能不能商用 |
|---|---|---|
| **程式碼**（`demo/`、`scripts/`、`src/`） | [MIT](LICENSE) | ✅ 隨便用，保留版權宣告 |
| **文件**（`src/content/docs/`、README） | [CC BY 4.0](LICENSE-DOCS) | ✅ 轉載、改編、商用都行，註明來源 |
| **清代及以前古籍原文** | 公有領域 | ✅ 古書無版權，自由使用 |
| **第三方素材** | 見 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) | 按其原許可 |

**一句話**：程式碼拿去用，文件拿去傳，商用也可以，把來源帶上就行。

我們不需要用許可證保護什麼——真正的商業核心根本不在這裡。

---

## 六、快速開始（無需安裝）

倉庫自帶一個**零依賴**教學工具，Python 3.9+ 直接跑：

```bash
git clone https://github.com/tiebanshenshuapp-bot/tiebanshenshu.git
cd tiebanshenshu/demo

# 1. 干支換算：公曆年 → 干支
python tieban_open_tools.py ganzhi 1984

# 2. 六十甲子序號查詢
python tieban_open_tools.py jiazi 甲子

# 3. 術語查詢（含證據層級標註）
python tieban_open_tools.py term 考刻

# 4. 條文編號格式校驗（虛構樣例，不含真實條文）
python tieban_open_tools.py check 4082

# 5. 文獻引用生成
python tieban_open_tools.py cite "皇極經世"
```

工具**只在本地執行**，不聯網、不上傳、不需要生辰資料。詳見 [demo/README.md](demo/README.md)。

---

## 七、我們怎麼考據

鐵板神數的麻煩在於：**說法比材料多。**

一句「邵雍親傳」人人會說，但追到哪本書、哪一卷、哪個版本、哪一頁，就斷了。
所以本倉庫給每條內容標一個**證據層級**：

| 層級 | 含義 | 處理方式 |
|---|---|---|
| **古籍原文** | 清代及以前刊本 | 引用並標註書名、卷次、版本 |
| **傳統說法** | 師傳、流派自述、民間傳聞 | 標明為傳統說法，與史實分開 |
| **學術討論** | 可查證的文獻學研究 | 給出出處，允許多說並存 |
| **社群解釋** | 本專案整理與說明 | 標明為編者觀點 |
| **虛構樣例** | 為演示格式造的假資料 | 顯著標註為虛構，絕不混入正文 |

**這套分層不是自謙，是武器。**

當有人說「我這派才是正宗」時，你只要問一句「哪本書、哪一卷、哪一版」。
答不上來的，就是傳說；答得上來的，才是材料。
我們做的，是把材料這一側儘量補厚。

### 一個真例項子

社群曾指出我們引用楊慎時只引了半句，論證不完整，且書名應作《升**菴**集》而非《升庵集》。
我們核了原書，確認對方對，補全卷一四十六〈康節不信命〉全文，四語同步修正，
公開記錄在 [提交 1f86556](https://github.com/tiebanshenshuapp-bot/tiebanshenshu/commit/1f86556)。

**能被人當場指出錯、並且改了，這件事本身就是可信度。**

---

## 八、參與貢獻

| 歡迎 | 請勿提交 |
|---|---|
| 補文獻出處、版本、頁碼 | 真實生辰八字與個人命書 |
| 糾術語翻譯與港臺用語差異 | 商業內部資料 |
| 改進教學工具與測試 | 來源不明的條文全文 |
| 報告事實錯誤與死鏈 | 他人隱私與聊天記錄 |
| 討論研究方法 | — |

流程見 [CONTRIBUTING.md](CONTRIBUTING.md)，行為準則見 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)，
安全問題見 [SECURITY.md](SECURITY.md)。

---

## 九、官方入口

| 用途 | 地址 |
|---|---|
| 官方網站 | [tiebanshenshuapp.com](https://tiebanshenshuapp.com/?utm_source=github&utm_medium=readme&utm_campaign=tieban_research) |
| 知識庫（本站） | [docs.tiebanshenshuapp.com](https://docs.tiebanshenshuapp.com/?utm_source=github&utm_medium=readme&utm_campaign=tieban_research) |
| 四柱排盤 | [docs.tiebanshenshuapp.com/paipan](https://docs.tiebanshenshuapp.com/paipan/?utm_source=github&utm_medium=readme&utm_campaign=tieban_paipan) |
| 討論區 | [Discussions](https://github.com/tiebanshenshuapp-bot/tiebanshenshu/discussions) |

以上為**唯一正式入口**。商業授權、命書立檔、軟體下載均在官網完成。

---

## 十、狀態

| 專案 | 值 |
|---|---|
| 社群版版本 | **v0.1.0**（獨立編號，與商業軟體版本無關） |
| 知識庫 | **65 頁**（簡體 / 香港 / 臺灣 / 英文 四語，各自本地化） |
| 教學工具 | 7 個功能，瀏覽器 + Python 雙版本，結果一致性已測 |
| 測試 | 26 項一致性測試 + 280 項排盤對照 |
| CI | 5 項檢查（測試 / 安全門 / Markdown / 文件 / 連結） |
| 公開條文示例 | 0 條（底本與權利核實前不釋出） |
| 更新記錄 | [CHANGELOG.md](CHANGELOG.md) |
| 路線圖 | [ROADMAP.md](ROADMAP.md) |

---

## 宣告

- 鐵板神數條文向無善本定本，坊間抄本文字互有出入——本倉庫所做的，正是把這些出入擺到明面上。
- 本專案為**傳統文化研究與教學**用途。完整推演、命書立檔與軟體授權見[官方網站](https://tiebanshenshuapp.com/?utm_source=github&utm_medium=readme&utm_campaign=tieban_research)。
- 本專案不提供醫療、投資、法律建議。
- 品牌名稱與官方入口歸屬見 [NOTICE.md](NOTICE.md)。

---

<div align="center">

<sub>如果這個倉庫幫你少走一次彎路，<br>
<a href="https://github.com/tiebanshenshuapp-bot/tiebanshenshu/stargazers"><strong>點一個 ⭐</strong></a> 是最好的支援——<br>
它能讓更多真正想研究的人找到這裡。</sub>

<br><br>

[官方網站](https://tiebanshenshuapp.com/?utm_source=github&utm_medium=readme&utm_campaign=tieban_research) ｜ [知識庫](https://docs.tiebanshenshuapp.com/?utm_source=github&utm_medium=readme&utm_campaign=tieban_research) ｜ [討論區](https://github.com/tiebanshenshuapp-bot/tiebanshenshu/discussions) ｜ [參與貢獻](CONTRIBUTING.md) ｜ [安全問題](SECURITY.md)

</div>