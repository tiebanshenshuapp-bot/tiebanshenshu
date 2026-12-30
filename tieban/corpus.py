"""
铁板神数 · 条文编号结构数据（公开部分）

这份数据解答一个具体问题：**一万二千条是怎么编号的？**

它不含条文原文，只含编号与结构关系：
- 编号 1001–13000
- 每条所属数（若原谱有标注）
- 编号 → 主站页面地址

为什么这份数据值得公开：
  竞品公开了完整的 434KB 条文文本，所以排第一。但那不只是数据，
  它是商业核心。我们不公开原文，公开的是**编号结构** ——
  这是研究方法层面的事，也正是知识库一直在讲的东西。

用法：

    >>> from tieban.corpus import load_index, verses_in_shu, verse_url
    >>> idx = load_index()
    >>> len(idx)
    12000
    >>> verses_in_shu(15)[:5]
    [2182, 3284, 3699, 4776, 4787]
    >>> verse_url(4060)
    'https://tiebanshenshuapp.com/tw/4060/'
"""
import json
import os

_DATA = None


def _path():
    return os.path.join(os.path.dirname(__file__), "corpus_index.json")


def load_index() -> dict:
    """载入条文索引。返回 {编号(int): {"shu": int|None, "chars": int}}"""
    global _DATA
    if _DATA is None:
        with open(_path(), encoding="utf-8") as f:
            raw = json.load(f)
        _DATA = {int(k): v for k, v in raw.items()}
    return _DATA


def verse_url(num: int, lang: str = "zh") -> str:
    """条文对应的主站地址。

    >>> verse_url(4060)
    'https://tiebanshenshuapp.com/tw/4060/'
    >>> verse_url(4060, "tw")
    'https://tiebanshenshuapp.com/zhtw/tw/4060/'
    """
    if lang in ("tw", "hk", "hant"):
        return "https://tiebanshenshuapp.com/zhtw/tw/%d/" % num
    return "https://tiebanshenshuapp.com/tw/%d/" % num


def verses_in_shu(shu: int) -> list:
    """返回某所属数下的全部条文编号，升序。

    >>> verses_in_shu(15)[:3]
    [2182, 3284, 3699]
    """
    idx = load_index()
    return sorted(n for n, v in idx.items() if v.get("shu") == shu)


def shu_of(num: int):
    """某条文的所属数；原谱未标注则返回 None。

    >>> shu_of(4060)
    15
    """
    return load_index().get(num, {}).get("shu")


def unannotated() -> list:
    """返回原谱未标注所属数的条文编号（升序）。

    这批条文约占三分之二，是校勘工作量的主要来源。
    """
    idx = load_index()
    return sorted(n for n, v in idx.items() if v.get("shu") is None)


def stats() -> dict:
    """索引概况。

    >>> s = stats()
    >>> s["total"]
    12000
    """
    idx = load_index()
    with_shu = [v for v in idx.values() if v.get("shu") is not None]
    return {
        "total": len(idx),
        "annotated": len(with_shu),
        "unannotated": len(idx) - len(with_shu),
        "shu_groups": len(set(v["shu"] for v in with_shu)),
        "min": min(idx),
        "max": max(idx),
        "source": "https://tiebanshenshuapp.com/tw/",
        "note": "仅含编号与结构，不含条文原文。原文按编号在主站页面公开可查。",
    }
