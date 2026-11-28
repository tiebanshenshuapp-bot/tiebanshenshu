#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
排盘 JS-Python 一致性测试 / Paipan Parity Test

网页版（docs/tools/paipan.js）与命令行版（demo/paipan.py）
必须给出完全相同的四柱、日主、节气、真太阳时校正量、藏干与十神。

需要：node（缺失时跳过并返回 0）

用法：
    python tests/test_paipan_parity.py

退出码：0 一致或跳过 / 1 不一致 / 2 环境错误
"""

import io
import json
import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

DRIVER = r'''
const fs = require("fs");

function fakeEl(id) {
  return {
    id: id, value: "", _html: "", dataset: {}, style: {}, checked: false,
    get innerHTML() { return this._html; },
    set innerHTML(v) { this._html = v; },
    addEventListener: function () {},
    querySelector: function () { return null; },
    querySelectorAll: function () { return []; }
  };
}
const EL = {};
global.document = {
  readyState: "complete",
  getElementById: function (i) { if (!EL[i]) { EL[i] = fakeEl(i); } return EL[i]; },
  querySelector: function () { return null; },
  addEventListener: function () {}
};
global.window = {};

const src = fs.readFileSync("docs/tools/paipan.js", "utf8");
eval(src);
const P = global.window.__PAIPAN__;

const cases = [
  [1984, 6, 15, 0, 0, 8, null, true],
  [1984, 6, 15, 0, 0, 8, 114.17, true],
  [2024, 2, 10, 12, 0, 8, 116.41, true],
  [2024, 2, 4, 12, 0, 8, null, true],
  [2024, 2, 4, 20, 0, 8, null, true],
  [2000, 1, 1, 0, 0, 8, null, true],
  [2026, 11, 29, 14, 0, 8, 116.41, true],
  [1990, 5, 20, 23, 30, 8, 116.41, true],
  [1990, 5, 20, 23, 30, 8, 116.41, false],
  [1975, 12, 31, 6, 15, 8, 121.47, true],
  [2010, 8, 8, 8, 8, 8, 113.26, true],
  [1950, 1, 1, 0, 0, 8, 103.82, true],
  [1930, 7, 7, 19, 45, 8, 121.56, true],
  [2088, 12, 31, 23, 59, 8, 116.41, false],
];

const out = cases.map(function (c) {
  try {
    const r = P.cast(c[0], c[1], c[2], c[3], c[4], c[5], c[6], c[7], true);
    return {
      in: c.slice(0, 8),
      p: r.pillars,
      dm: r.dayMaster,
      jie: r.jie,
      corr: r.solarCorrectionMinutes,
      adj: r.adjustedTime,
      adjDate: r.adjustedDate,
      shifted: r.dateShifted,
      detail: r.detail.map(function (d) {
        return {
          l: d.label, gz: d.ganzhi, ss: d.ganShishen,
          cg: d.canggan.map(function (x) { return x.gan + ":" + x.shishen; })
        };
      })
    };
  } catch (e) {
    return { in: c.slice(0, 8), err: String(e) };
  }
});
console.log(JSON.stringify(out));
'''


def main():
    if not os.path.isdir(os.path.join(ROOT, "demo")):
        print("错误：请在仓库根目录运行", file=sys.stderr)
        return 2

    try:
        subprocess.run(["node", "--version"], capture_output=True, check=True)
    except (FileNotFoundError, OSError, subprocess.CalledProcessError):
        print("跳过：未安装 node")
        return 0

    js_file = os.path.join(ROOT, "docs", "tools", "paipan.js")
    py_file = os.path.join(ROOT, "demo", "paipan.py")
    for f in (js_file, py_file):
        if not os.path.exists(f):
            print(f"错误：缺少 {f}", file=sys.stderr)
            return 2

    driver = os.path.join(ROOT, "_paipan_parity.cjs")
    io.open(driver, "w", encoding="utf-8").write(DRIVER)

    try:
        r = subprocess.run(["node", driver], capture_output=True, text=True,
                           encoding="utf-8", errors="replace", cwd=ROOT)
    finally:
        if os.path.exists(driver):
            os.remove(driver)

    if r.returncode != 0:
        print("Node 执行失败：", r.stderr[:800], file=sys.stderr)
        return 1

    js = json.loads(r.stdout)

    sys.path.insert(0, os.path.join(ROOT, "demo"))
    import paipan as PY

    errors = []
    checks = 0

    for item in js:
        y, mo, d, h, mi, tz, lon, ez = item["in"]
        label = f"{y}-{mo:02d}-{d:02d} {h:02d}:{mi:02d} lon={lon} ez={ez}"

        if "err" in item:
            errors.append(f"{label}: JS 抛错 {item['err']}")
            continue

        try:
            pr = PY.cast(y, mo, d, h, mi, tz, lon, ez, True)
        except Exception as e:
            errors.append(f"{label}: Python 抛错 {e}")
            continue

        # 四柱
        for k in ("year", "month", "day", "hour"):
            checks += 1
            if item["p"][k] != pr["pillars"][k]:
                errors.append(f"{label} {k}柱: JS={item['p'][k]} PY={pr['pillars'][k]}")

        # 日主 / 节气
        checks += 1
        if item["dm"] != pr["day_master"]:
            errors.append(f"{label} 日主: JS={item['dm']} PY={pr['day_master']}")
        checks += 1
        if item["jie"] != pr["jie"]:
            errors.append(f"{label} 节气: JS={item['jie']} PY={pr['jie']}")

        # 真太阳时
        checks += 1
        if abs(item["corr"] - pr["solar_correction_minutes"]) > 0.2:
            errors.append(f"{label} 校正量: JS={item['corr']} PY={pr['solar_correction_minutes']}")
        checks += 1
        if item["adj"] != pr["adjusted_time"]:
            errors.append(f"{label} 校正后时间: JS={item['adj']} PY={pr['adjusted_time']}")

        # 藏干与十神
        for jd, pd in zip(item["detail"], pr["detail"]):
            checks += 1
            if jd["gz"] != pd["ganzhi"]:
                errors.append(f"{label} {jd['l']}柱干支不一致")
            checks += 1
            if jd["ss"] != pd["gan_shishen"]:
                errors.append(f"{label} {jd['l']}天干十神: JS={jd['ss']} PY={pd['gan_shishen']}")
            checks += 1
            jcg = [x.split(":")[1] for x in jd["cg"]]
            pcg = [x["shishen"] for x in pd["canggan"]]
            if jcg != pcg:
                errors.append(f"{label} {jd['l']}藏干十神: JS={jcg} PY={pcg}")

    print(f"排盘一致性：{len(js)} 组案例 × 约 {checks // max(1, len(js))} 项 = {checks} 项检查")
    if errors:
        print(f"\n[FAIL] {len(errors)} 处不一致：")
        for e in errors[:25]:
            print("  " + e)
        return 1

    print("[PASS] 网页版与命令行版排盘结果完全一致")
    return 0


if __name__ == "__main__":
    sys.exit(main())