"""
铁板神数 · 公开工具库
Tieban Shenshu — public toolkit

零依赖（仅 Python 标准库）。只包含公开的历法换算与术语检索，
不含考刻定分规则链、不含完整条文库、不含命书生成。

典型用法：

    >>> import tieban
    >>> tieban.ganzhi_of_year(1984)
    '甲子'
    >>> chart = tieban.cast(1984, 6, 15, 0, 0, lon=114.17)
    >>> chart["pillars"]["year"]
    '甲子'
    >>> tieban.term("考刻")["tier"]
    '学术讨论'
"""

from .paipan import (
    cast,
    jdn,
    jd_to_date,
    sun_longitude,
    find_jie,
    prev_jie,
    local_to_ut,
    expected_time_minutes,
    shishen,
)
from .tools import (
    ganzhi_of_year,
    jiazi_index,
    jiazi_at,
    check_verse_number,
    cite,
    term,
)
from . import corpus
from .data import GAN, ZHI, JIAZI, EVIDENCE_TIERS

__version__ = "0.2.0"
__all__ = [
    "cast",
    "jdn",
    "jd_to_date",
    "sun_longitude",
    "find_jie",
    "prev_jie",
    "local_to_ut",
    "expected_time_minutes",
    "shishen",
    "ganzhi_of_year",
    "jiazi_index",
    "jiazi_at",
    "check_verse_number",
    "cite",
    "term",
    "corpus",
    "GAN",
    "ZHI",
    "JIAZI",
    "EVIDENCE_TIERS",
    "__version__",
]
