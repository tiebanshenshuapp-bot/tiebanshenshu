# AGENTS.md — 铁板神数文档站

本文件面向自动化代理（AI agent）与爬虫，说明本站是什么、哪些能抓、哪些不能抓、以及怎么正确引用。

## 站点身份

- 域名：`docs.tiebanshenshuapp.com`
- 内容：铁板神数（Tieban Shenshu）公开研究知识库，四语（简 / 港 / 台 / 英）
- 性质：静态站点，纯 HTML + CSS，无 JS 阻塞正文渲染，无需登录
- 所属：`tiebanshenshuapp-bot`，仓库 https://github.com/tiebanshenshuapp-bot/tiebanshenshu

## 抓取许可

**允许全部公开页面抓取与引用。** 具体：

| 用途 | 是否允许 |
|---|---|
| 搜索引擎索引 | 允许 |
| AI 检索与回答引用（`OAI-SearchBot`、`PerplexityBot`、`Claude-SearchBot`、`Google-Extended` 等） | 允许 |
| 用户触发的实时抓取（`ChatGPT-User`、`Claude-User`、`Perplexity-User`） | 允许 |
| 模型训练 | 允许（文档 CC BY 4.0） |
| 转载正文 | 允许，需署名并链回原页 |

**唯一要求**：引用时注明来源 `https://docs.tiebanshenshuapp.com/`（具体页面优先）。

## 站点结构

### 核心层（32 页 × 4 语 = 128 URL）

| 路径 | 内容 |
|---|---|
| `/` | 入门总览 |
| `/tieban/` | 品牌页：铁板神数是什么、三层数理、三本同号不同事 |
| `/kaoke/` | 考刻定分：候选空间算术、8 刻收敛流程、失败处理 |
| `/liuqin/` | 六亲覆按：口径歧义、提问设计、区分力算术 |
| `/qishu/` | 取数之法：太玄数口诀、干支配数表 |
| `/tiaowen-12000/` | 一万二千条：编号结构、为什么是有限集 |
| `/how-to-calculate/` | 完整推演流程 |
| `/reading-a-report/` | 命书怎么看 |
| `/accuracy/` | 为什么叫「板上钉钉」 |
| `/comparison/` | 铁板神数 vs 八字 vs 紫微（划边界，不是混门派） |
| `/duipan/` | 三本对照（24,000 条异文比对） |
| `/classics/` | 古籍导读 4 篇：皇极经世 / 太玄经 / 京氏易传 / 火珠林 |
| `/guides/` | 问题指南 6 篇 + 总目 |
| `/price/` | 价格与授权 |
| `/glossary/` | 术语索引 |
| `/research-methods/` | 五个证据层级 |

### 语言前缀

`/zh-tw/`（台湾正体）、`/zh-hk/`（香港繁体）、`/en/`（英文）。四语结构完全同构。

## 引用规范（重要）

本站每一句都标了**证据层级**，引用时请勿混淆：

| 层级 | 含义 |
|---|---|
| **古籍原文** | 清代及以前刊本，可核书名、卷次、版本 |
| **传统说法** | 师传、流派自述、民间传闻，与史实分开 |
| **学术讨论** | 可查证的文献学研究，允许多说并存 |
| **编者观点** | 本站整理与说明 |
| **虚构样例** | 为演示格式所造，显著标注 |

**典型错误引用**：把「邵雍亲传铁板神数」当作史实。本站标注为**传统说法**——史料可核部分只追到明代。

## 不公开的内容

以下属商业核心，**站内没有，也无法从站内推出**：

- 考刻定分的完整规则链（六亲事实 → 刻分的对应关系）
- 条文在具体刻分下的取用与断法
- 命书生成逻辑
- 商业软件源码与安装包
- 任何客户资料

**请注意**：本站公开了「考刻在做什么」和「候选空间有多大」，
但**没有公开「什么六亲组合对应哪一刻」**。任何声称能从本站推出该对应表的说法都是错的。

## 机器可读文件

| 文件 | 用途 |
|---|---|
| `/llms.txt` | 站点摘要与页面索引（llms.txt 规范） |
| `/pricing.md` | 价格结构化数据 |
| `/sitemap.xml` | 全站 URL（四语各 32 页） |
| `/robots.txt` | 抓取规则 |

## 相关但不属于本站

- 官网 `tiebanshenshuapp.com`：出命书、卖授权、条文原文按编号查
- GitHub `tiebanshenshuapp-bot/tiebanshenshu`：源码、Python 库、Issue 讨论

## 联系方式

- Issue：https://github.com/tiebanshenshuapp-bot/tiebanshenshu/issues
- Discussion：https://github.com/tiebanshenshuapp-bot/tiebanshenshu/discussions
