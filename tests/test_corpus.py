"""corpus 模块测试"""
import sys
import os

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from tieban import corpus


def test_stats():
    s = corpus.stats()
    assert s["total"] == 12000
    assert s["min"] == 1001
    assert s["max"] == 13000
    assert s["annotated"] + s["unannotated"] == s["total"]
    assert s["shu_groups"] == 107


def test_index_complete():
    """编号必须连续，不能有缺口。"""
    idx = corpus.load_index()
    nums = sorted(idx)
    assert len(nums) == 12000
    assert nums == list(range(1001, 13001))


def test_shu_of():
    assert corpus.shu_of(4060) == 15
    # 未标注的应返回 None
    assert corpus.shu_of(1002) is None


def test_verses_in_shu():
    v = corpus.verses_in_shu(15)
    assert 4060 in v
    assert v == sorted(v)
    assert len(v) == 27


def test_verse_url():
    assert corpus.verse_url(4060) == "https://tiebanshenshuapp.com/tw/4060/"
    assert corpus.verse_url(4060, "tw") == "https://tiebanshenshuapp.com/zhtw/tw/4060/"


def test_unannotated():
    u = corpus.unannotated()
    assert len(u) == 8838
    assert u == sorted(u)
    assert 4060 not in u


def test_no_verse_text_leaked():
    """重要：索引里不能有任何条文原文，只能有编号与结构。"""
    idx = corpus.load_index()
    for num, v in list(idx.items())[:200]:
        assert set(v.keys()) <= {"shu", "chars"}, v
