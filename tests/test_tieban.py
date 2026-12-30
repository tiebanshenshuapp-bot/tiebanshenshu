"""tieban 单元测试。CI 直接跑：python -m pytest tests/ -v"""
import sys
import os

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

import tieban


def test_version():
    assert tieban.__version__ == "0.3.0"


def test_ganzhi_of_year():
    assert tieban.ganzhi_of_year(1984) == "甲子"
    assert tieban.ganzhi_of_year(2024) == "甲辰"
    assert tieban.ganzhi_of_year(2000) == "庚辰"
    # 60 年一循环
    assert tieban.ganzhi_of_year(1984) == tieban.ganzhi_of_year(2044)


def test_jiazi():
    assert len(tieban.JIAZI) == 60
    assert tieban.JIAZI[0] == "甲子"
    assert tieban.JIAZI[59] == "癸亥"
    assert tieban.jiazi_index("甲子") == 0
    assert tieban.jiazi_index("癸亥") == 59
    assert tieban.jiazi_at(0) == "甲子"
    assert tieban.jiazi_at(60) == "甲子"
    # 六十甲子首尾相接
    for i in range(60):
        assert tieban.jiazi_index(tieban.jiazi_at(i)) == i


def test_cast_known_case():
    """已知案例：1984-06-15 00:00 香港（东经 114.17）"""
    r = tieban.cast(1984, 6, 15, 0, 0, lon=114.17)
    p = r["pillars"]
    assert p["year"] == "甲子"
    assert p["month"] == "庚午"
    assert p["day"] == "己卯"
    assert p["hour"] == "甲子"


def test_solar_correction():
    """真太阳时校正量应在合理区间（香港约 -23 分钟）"""
    r = tieban.cast(1984, 6, 15, 0, 0, lon=114.17)
    corr = r["solar_correction_minutes"]
    assert -30 < corr < -15, "实际 %r" % corr


def test_longitude_shift():
    """经度差 15° 应造成约 60 分钟差异"""
    a = tieban.cast(2000, 1, 1, 12, 0, lon=120.0)
    b = tieban.cast(2000, 1, 1, 12, 0, lon=105.0)
    diff = a["solar_correction_minutes"] - b["solar_correction_minutes"]
    assert 55 < diff < 65, "实际 %r" % diff


def test_check_verse_number():
    r = tieban.check_verse_number(4060)
    assert r["valid"] is True
    assert r["url"].endswith("/4060/")
    assert r["range"] == [1001, 13000]
    # 越界
    assert tieban.check_verse_number(1)["valid"] is False
    assert tieban.check_verse_number(20000)["valid"] is False


def test_term():
    t = tieban.term("考刻")
    assert t["tier"] in tieban.EVIDENCE_TIERS
    # 未收录也要给出可用结构而非抛错
    u = tieban.term("这个术语不存在")
    assert u["tier"] is None


def test_cite():
    c = tieban.cite("皇极经世")
    assert "皇极经世" in c
    # 升菴集 的字形是考据重点
    assert "菴" in tieban.cite("升庵集")


def test_evidence_tiers():
    assert tieban.EVIDENCE_TIERS == [
        "古籍原文", "传统说法", "学术讨论", "社区解释", "虚构样例"
    ]


def test_data_integrity():
    assert len(tieban.GAN) == 10
    assert len(tieban.ZHI) == 12
    for i, gz in enumerate(tieban.JIAZI):
        assert gz == tieban.GAN[i % 10] + tieban.ZHI[i % 12]

def test_warnings_no_lon():
    """未传 lon 必须给出警告，不能静默返回校正 0。"""
    r = tieban.cast(1984, 6, 15, 0, 0)
    assert any("未提供出生地经度" in w for w in r["warnings"])


def test_warnings_large_correction():
    """大校正（新加坡）必须给出提示。"""
    r = tieban.cast(1990, 6, 15, 12, 0, lon=103.8, tz=8)
    assert any("超过 1 小时" in w for w in r["warnings"])


def test_no_false_warning_on_date_rollback():
    """早子换日导致的日期回退不应报「跨整点」。"""
    r = tieban.cast(1984, 6, 15, 0, 0, lon=114.17)
    assert r["adjusted_time"] == "23:36"
    assert r["warnings"] == []


def test_warnings_present_key():
    """warnings 键必须始终存在（空列表也算）。"""
    r = tieban.cast(1990, 6, 15, 12, 0, lon=116.4, tz=8)
    assert "warnings" in r
    assert isinstance(r["warnings"], list)