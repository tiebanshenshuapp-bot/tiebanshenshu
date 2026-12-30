"""
铁板神数 · 公开检索工具

只包含公开的换算与查询：
- 公历年 → 干支
- 六十甲子序号查询
- 条文编号格式校验（不返回条文原文，原文在主站按编号可查）
- 文献引用生成
- 术语检索（含证据层级标注）

不含：考刻规则链、条文取用规则、命书生成。
"""
import functools

from .data import GAN, ZHI, JIAZI, TERMS, EVIDENCE_TIERS


def ganzhi_of_year(year: int) -> str:
    """公历年 → 干支年（以立春为界；本函数按春节前的公历年近似，
    精确到日需用 paipan.cast）。

    >>> ganzhi_of_year(1984)
    '甲子'
    >>> ganzhi_of_year(2024)
    '甲辰'
    """
    idx = (year - 4) % 60
    return JIAZI[idx]


def jiazi_index(term: str) -> int:
    """六十甲子 → 序号（0–59）。找不到抛 KeyError。

    >>> jiazi_index("甲子")
    0
    >>> jiazi_index("癸亥")
    59
    """
    try:
        return JIAZI.index(term)
    except ValueError:
        raise KeyError("不在六十甲子中: %r" % term)


def jiazi_at(n: int) -> str:
    """序号 → 六十甲子（对 60 取模）。

    >>> jiazi_at(0)
    '甲子'
    >>> jiazi_at(60)
    '甲子'
    """
    return JIAZI[n % 60]


def check_verse_number(num: int, lo: int = 1001, hi: int = 13000) -> dict:
    """校验条文编号是否在公开编号范围内，并返回结构信息。

    注意：本函数**不返回条文原文**。原文按编号在主站公开页面可查：
        https://tiebanshenshuapp.com/tw/{num}/

    >>> r = check_verse_number(4060)
    >>> r["valid"]
    True
    >>> r["url"].endswith("/4060/")
    True
    """
    ok = isinstance(num, int) and lo <= num <= hi
    return {
        "number": num,
        "valid": ok,
        "range": [lo, hi],
        "url": ("https://tiebanshenshuapp.com/tw/%d/" % num) if ok else None,
        "note": (
            "编号 1001–13000 为公开条文编号区段。条文原文在主站按编号公开可查；"
            "条文在具体刻分下的取用与断法属考刻规则链，不在公开范围。"
        ),
    }


def cite(work: str) -> str:
    """生成文献引用字符串。支持简繁两种写法，未收录则返回「未收录」提示。

    >>> "皇极经世" in cite("皇极经世")
    True
    """
    from .data import CITATIONS
    key = work.strip()
    if key in CITATIONS:
        return CITATIONS[key]
    for k, v in CITATIONS.items():
        if key in k or k in key:
            return v
    return "未收录：%s。可提交出处至 https://github.com/tiebanshenshuapp-bot/tiebanshenshu/issues" % work


def term(name: str) -> dict:
    """术语检索，返回定义与证据层级。

    >>> t = term("考刻")
    >>> t["tier"] in EVIDENCE_TIERS
    True
    """
    key = name.strip()
    if key in TERMS:
        return dict(TERMS[key])
    for k, v in TERMS.items():
        if key in k or k in key:
            return dict(v)
    return {
        "term": name,
        "tier": None,
        "definition": "未收录。可提交至 https://github.com/tiebanshenshuapp-bot/tiebanshenshu/issues",
    }
