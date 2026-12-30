"""
铁板神数 · 命令行入口

装完包直接可用：

    tieban cast 1984 6 15 0 0 --lon 114.17
    tieban ganzhi 1984
    tieban jiazi 甲子
    tieban term 考刻
    tieban cite 皇极经世
    tieban verse 4060

为什么要有 CLI：
    多数人是先看到 `tieban cast ...` 这一行命令觉得有用，
    才会去 pip install —— 不是反过来。
"""
import argparse
import json
import sys

from . import (
    cast, ganzhi_of_year, jiazi_index, jiazi_at,
    check_verse_number, cite, term, __version__,
)


def _dump(obj) -> None:
    print(json.dumps(obj, ensure_ascii=False, indent=2))


def _build() -> argparse.ArgumentParser:
    p = argparse.ArgumentParser(
        prog="tieban",
        description="铁板神数公开工具库 — 四柱排盘、真太阳时校正、干支换算、术语检索",
        epilog="示例：tieban cast 1984 6 15 0 0 --lon 114.17",
    )
    p.add_argument("-V", "--version", action="version", version="tieban " + __version__)
    sub = p.add_subparsers(dest="cmd", required=True)

    c = sub.add_parser("cast", help="四柱排盘（含真太阳时校正）")
    c.add_argument("year", type=int)
    c.add_argument("month", type=int)
    c.add_argument("day", type=int)
    c.add_argument("hour", type=int)
    c.add_argument("minute", type=int, nargs="?", default=0)
    c.add_argument("--tz", type=float, default=8.0, help="时区偏移，默认 8")
    c.add_argument("--lon", type=float, default=None, help="出生地经度（东经为正）")
    c.add_argument("--late-zi", action="store_true", help="启用晚子换日")

    g = sub.add_parser("ganzhi", help="公历年 → 干支年")
    g.add_argument("year", type=int)

    j = sub.add_parser("jiazi", help="六十甲子序号查询")
    j.add_argument("term", help="如 甲子；也可传序号 0-59")

    t = sub.add_parser("term", help="术语检索（含证据层级）")
    t.add_argument("name")

    ci = sub.add_parser("cite", help="文献引用生成")
    ci.add_argument("work")

    v = sub.add_parser("verse", help="条文编号校验（不返回原文）")
    v.add_argument("num", type=int)

    sub.add_parser("tiers", help="列出五级证据分层")

    co = sub.add_parser("corpus", help="条文编号结构（不含原文）")
    co.add_argument("action", choices=["stats", "shu", "url", "unannotated"],
                    help="stats=概况；shu=某所属数下的条文；url=主站地址；unannotated=未标注清单")
    co.add_argument("value", nargs="?", help="shu 时为所属数；url 时为编号")
    co.add_argument("--lang", default="zh", choices=["zh", "tw"], help="url 的语言版本")
    return p


def main(argv=None) -> int:
    args = _build().parse_args(argv)

    if args.cmd == "cast":
        r = cast(
            args.year, args.month, args.day, args.hour, args.minute,
            tz=args.tz, lon=args.lon,
            late_zi_next_day=args.late_zi,
        )
        _dump(r)
        # 警告打到 stderr，不污染 JSON 输出（方便管道处理）
        for w in r.get("warnings", []):
            print("警告: " + w, file=sys.stderr)
    elif args.cmd == "ganzhi":
        print(ganzhi_of_year(args.year))
    elif args.cmd == "jiazi":
        s = args.term.strip()
        if s.isdigit():
            print(jiazi_at(int(s)))
        else:
            print(jiazi_index(s))
    elif args.cmd == "term":
        _dump(term(args.name))
    elif args.cmd == "cite":
        print(cite(args.work))
    elif args.cmd == "verse":
        _dump(check_verse_number(args.num))
    elif args.cmd == "tiers":
        from .data import EVIDENCE_TIERS
        for i, t in enumerate(EVIDENCE_TIERS, 1):
            print("%d. %s" % (i, t))
    elif args.cmd == "corpus":
        from . import corpus
        if args.action == "stats":
            _dump(corpus.stats())
        elif args.action == "shu":
            if args.value is None:
                print("用法：tieban corpus shu 15", file=sys.stderr)
                return 2
            nums = corpus.verses_in_shu(int(args.value))
            print("所属数 %s 共 %d 条：" % (args.value, len(nums)))
            for n in nums:
                print("  %d  %s" % (n, corpus.verse_url(n, args.lang)))
        elif args.action == "url":
            if args.value is None:
                print("用法：tieban corpus url 4060", file=sys.stderr)
                return 2
            print(corpus.verse_url(int(args.value), args.lang))
        elif args.action == "unannotated":
            nums = corpus.unannotated()
            print("原谱未标注所属数的条文共 %d 条（约占 %.0f%%）：" % (
                len(nums), 100.0 * len(nums) / 12000))
            print("  前 20 条:", nums[:20])
            print("  完整清单：python -c \"from tieban import corpus; print(corpus.unannotated())\"")
    return 0


if __name__ == "__main__":
    sys.exit(main())
