# tieban

> 铁板神数公开工具库 — 四柱排盘、真太阳时校正、干支换算、术语检索。**零依赖**，只用 Python 标准库。

[![PyPI](https://img.shields.io/badge/pypi-tieban-4a6fa5)](https://pypi.org/project/tieban/)
[![License: MIT](https://img.shields.io/badge/code-MIT-blue.svg)](https://github.com/tiebanshenshuapp-bot/tiebanshenshu/blob/main/LICENSE)
[![docs CC BY 4.0](https://img.shields.io/badge/docs-CC%20BY%204.0-green.svg)](https://github.com/tiebanshenshuapp-bot/tiebanshenshu/blob/main/LICENSE-DOCS)

```bash
pip install tieban
```

---

## 三十秒上手

```python
>>> import tieban

# 公历年 → 干支
>>> tieban.ganzhi_of_year(1984)
'甲子'

# 四柱排盘（含真太阳时校正）
>>> chart = tieban.cast(1984, 6, 15, 0, 0, lon=114.17)
>>> chart["pillars"]
{'year': '甲子', 'month': '庚午', 'day': '己卯', 'hour': '甲子'}
>>> chart["solar_correction_minutes"]
-23.6

# 术语检索（带证据层级）
>>> tieban.term("考刻")["tier"]
'传统说法'
```

---

## 命令行也能直接用

```bash
$ tieban cast 1984 6 15 0 0 --lon 114.17
{
  "solar_correction_minutes": -23.6,
  "adjusted_time": "23:36",
  "pillars": {
    "year": "甲子", "month": "庚午", "day": "己卯", "hour": "甲子"
  },
  "day_master": "己",
  "day_master_wuxing": "土",
  ...
}

$ tieban ganzhi 1984
甲子

$ tieban jiazi 甲子
0

$ tieban verse 4060
{
  "number": 4060,
  "valid": true,
  "url": "https://tiebanshenshuapp.com/tw/4060/"
}
```

| 命令 | 作用 |
|---|---|
| `tieban cast Y M D H [Mi] --lon L` | 四柱排盘 |
| `tieban ganzhi YEAR` | 公历年 → 干支 |
| `tieban jiazi 甲子` / `jiazi 0` | 六十甲子互查 |
| `tieban term 考刻` | 术语检索 |
| `tieban cite 皇极经世` | 文献引用 |
| `tieban verse 4060` | 条文编号校验 |
| `tieban tiers` | 列出证据分层 |
| `tieban corpus stats` | 条文编号结构概况 |
| `tieban corpus shu 15` | 某所属数下的全部条文 |
| `tieban corpus url 4060` | 条文的主站地址 |

---

## 条文编号结构（公开数据集）

包内附一份 **12,000 条的编号结构索引**，不含条文原文：

```python
>>> from tieban import corpus
>>> s = corpus.stats()
>>> s["total"], s["shu_groups"]
(12000, 107)

>>> corpus.shu_of(4060)          # 这条的所属数
15
>>> corpus.verses_in_shu(15)[:6]  # 同数下的其他条文
[2182, 3284, 3699, 4060, 4776, 4787]
>>> len(corpus.unannotated())    # 原谱未标注所属数的条数
8838
>>> corpus.verse_url(4060)
'https://tiebanshenshuapp.com/tw/4060/'
```

**这份数据回答的是「一万二千条怎么编号」**，不是「第 4060 条写了什么」。
编号、所属数、字数结构全公开；条文原文按编号在主站页面可查；条文如何取用与断法不公开。

---

## 为什么会有这个包

铁板神数（又作铁版神数、鐵板神數、Tieban Shenshu）是托名北宋邵雍的传统术数体系，
以出生时刻细分到「刻」「分」的**考刻定分**著称，按数取条、依条断事。

**任何做这门术数的人都先得过历法这一关**：年柱以立春为界不是元旦，月柱以十二节为界，
真太阳时要按出生地经度校正（差 1° = 4 分钟），早子晚子换日规则各家不同。
这些全是公版知识，却少有人写成可以直接调用的代码。

这个包把这段**公开、可验证**的部分做成库，让你不必自己重算一遍。

---

## 三个诚实的边界

### 一、包只做公开的历法换算

| 做什么 | 依据 |
|---|---|
| 四柱（年月日时） | 立春分年、十二节分月、五虎遁、五鼠遁 |
| 真太阳时 | 经度差 × 4 分钟/度 + 均时差（Meeus 简化式） |
| 藏干、十神 | 地支藏干表 + 日主相对关系 |
| 干支换算 | 标准六十甲子 |

### 二、包不含什么（这是刻意的）

| 不含 | 原因 |
|---|---|
| 考刻定分完整规则链 | 属商业核心，不公开 |
| 一万二千条完整条文库 | 同上 |
| 条文在具体刻分下的取用与断法 | 同上 |
| 命书生成 | 同上 |

`check_verse_number(4060)` 只校验编号是否在公开区段（1001–13000）并给出主站地址，
**不返回条文原文**。条文原文按编号在主站公开可查。

### 三、精度说明

节气时刻误差约 **5–10 分钟**（Meeus 简化式）。若出生时刻落在节气当天，
建议用专业天文历复核。这不是免责套话，是实测值：

```
2024 立春：本库 2/4 16:21，天文历 16:27，误差 6 分钟
```

---

## 已验证的对照

仓库的 CI 每条提交都跑两套测试：

1. **网页版 vs 命令行版一致性**：12 组案例 × 15 项，全部一致
2. **已知案例对照**：

| 案例 | 本库结果 | 交叉验证 |
|---|---|---|
| 1984-06-15 00:00（香港） | 甲子 / 庚午 / 己卯 / 甲子 | 与第三方在线系统实测一致 |
| 立春前后年柱切换 | 2/4 12:00 → 癸卯年；2/4 20:00 → 甲辰年 | ✅ |
| 早子 / 晚子 | 23:30 早子 → 当日日柱；晚子 → 次日日柱 | ✅ |

---

## API 一览

### 排盘

| 函数 | 说明 |
|---|---|
| `cast(y, mo, d, h, mi=0, tz=8, lon=None, early_zi=True, late_zi_next_day=True)` | 四柱排盘，返回完整字典 |
| `local_to_ut(y, mo, d, h, mi, tz)` | 本地时间 → UTC 儒略日 |
| `expected_time_minutes(jd_ut, lon_deg, tz)` | 真太阳时校正量（分钟） |

### 历法

| 函数 | 说明 |
|---|---|
| `jdn(y, m, d)` | 公历 → 儒略日数 |
| `jd_to_date(jd)` | 儒略日数 → 公历 |
| `sun_longitude(jd)` | 太阳黄经（度） |
| `find_jie(year, deg)` | 查找某年某黄经对应的节气时刻 |
| `prev_jie(jd_ut)` | 给定时刻之前最近的节气 |

### 干支与检索

| 函数 | 说明 |
|---|---|
| `ganzhi_of_year(year)` | 公历年 → 干支年 |
| `jiazi_index(term)` | 六十甲子 → 序号（0–59） |
| `jiazi_at(n)` | 序号 → 六十甲子 |
| `check_verse_number(num)` | 条文编号校验（不返回原文） |
| `cite(work)` | 文献引用生成 |
| `term(name)` | 术语检索（含证据层级） |

### 数据

| 名称 | 内容 |
|---|---|
| `GAN` / `ZHI` | 十干 / 十二支 |
| `JIAZI` | 六十甲子 |
| `EVIDENCE_TIERS` | 五级证据分层 |

---

## 证据分层

本库的术语数据标有证据层级，引用时请勿混淆：

- **古籍原文** — 清代及以前刊本，可核书名、卷次、版本
- **传统说法** — 师传、流派自述、民间传闻，与史实分开
- **学术讨论** — 可查证的文献学研究，允许多说并存
- **社区解释** — 项目整理与说明
- **虚构样例** — 为演示格式所造，显著标注

例：「邵雍亲传铁板神数」在本库标注为**传统说法** —— 因史料可核部分只追到明代。
这是史料判断，不是对这门术数本身的否定。

---

## 协议

- **代码** MIT — 商用、修改、再分发均可，保留版权声明
- **文档** CC BY 4.0 — 转载、改编、商用均可，注明来源
- **清代及以前古籍原文** 公有领域

---

## 相关

- [研究知识库](https://docs.tiebanshenshuapp.com) — 65 页考据，每条标出处，四语
- [条文库](https://tiebanshenshuapp.com/tw/) — 按编号公开查询，12,000 条
- [在线排盘](https://tiebanshenshuapp.com/paipan) — 浏览器内运行，不上传任何数据
- [GitHub](https://github.com/tiebanshenshuapp-bot/tiebanshenshu)

## 引用

```bibtex
@software{tieban2026,
  title  = {tieban: 铁板神数公开工具库},
  author = {Tieban Shenshu Community},
  year   = {2026},
  url    = {https://github.com/tiebanshenshuapp-bot/tiebanshenshu}
}
```
