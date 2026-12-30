#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
四柱排盘 / Four Pillars Chart Casting

只做**公开可验证的历法换算**，不涉及任何私有取数、考刻或条文。

## 能做什么
- 公历日期时间 → 四柱（年/月/日/时）
- 年柱以**立春**为界；月柱以**十二节**为界
- 真太阳时校正（经度差 + 均时差）
- 早子 / 晚子两种规则
- 地支藏干、十神（相对日主）

## 不能做什么
- 不起数（不推导条文编号）
- 不做考刻定分
- 不含任何条文内容
- 不给个人命运判断

## 算法依据（全部公开）

| 项 | 依据 |
|---|---|
| 干支纪日 | 儒略日 + 固定偏移（用已知案例标定） |
| 年柱分界 | 立春（不是元旦，不是正月初一） |
| 月柱分界 | 十二节（立春→寅，惊蛰→卯，…） |
| 月干 | 五虎遁（甲己之年丙作首…） |
| 时柱 | 五鼠遁（甲己还加甲…） |
| 太阳黄经 | Meeus《Astronomical Algorithms》简化式 |
| 真太阳时 | 经度差 × 4 分钟/度 + 均时差 |

精度：节气时刻误差约 5–10 分钟。临界时刻建议用专业天文历复核。

License: PolyForm Noncommercial 1.0.0
"""

import math

TIANGAN = "甲乙丙丁戊己庚辛壬癸"
DIZHI = "子丑寅卯辰巳午未申酉戌亥"

JIE_DEG = [315, 345, 15, 45, 75, 105, 135, 165, 195, 225, 255, 285]
JIE_ZHI = ["寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥", "子", "丑"]
JIE_NAME = ["立春", "惊蛰", "清明", "立夏", "芒种", "小暑",
            "立秋", "白露", "寒露", "立冬", "大雪", "小寒"]

DIZHI_CANGGAN = {
    "子": ["癸"],
    "丑": ["己", "癸", "辛"],
    "寅": ["甲", "丙", "戊"],
    "卯": ["乙"],
    "辰": ["戊", "乙", "癸"],
    "巳": ["丙", "庚", "戊"],
    "午": ["丁", "己"],
    "未": ["己", "丁", "乙"],
    "申": ["庚", "壬", "戊"],
    "酉": ["辛"],
    "戌": ["戊", "辛", "丁"],
    "亥": ["壬", "甲"],
}

TIANGAN_WUXING = {
    "甲": "木", "乙": "木", "丙": "火", "丁": "火", "戊": "土",
    "己": "土", "庚": "金", "辛": "金", "壬": "水", "癸": "水",
}

# 五行生克 → 十神
WUXING_SHENG = {"木": "火", "火": "土", "土": "金", "金": "水", "水": "木"}
WUXING_KE = {"木": "土", "土": "水", "水": "火", "火": "金", "金": "木"}


def jdn(y, m, d):
    """公历 -> 儒略日数（整数）"""
    if m <= 2:
        y -= 1
        m += 12
    a = y // 100
    b = 2 - a + a // 4
    return int(365.25 * (y + 4716)) + int(30.6001 * (m + 1)) + d + b - 1524


def jd_to_date(jd):
    """儒略日（含小数）-> (年, 月, 日, 小时小数)"""
    j = int(math.floor(jd + 0.5))
    f = jd + 0.5 - j
    a = j + 32044
    b = (4 * a + 3) // 146097
    c = a - (146097 * b) // 4
    dd = (4 * c + 3) // 1461
    e = c - (1461 * dd) // 4
    mm = (5 * e + 2) // 153
    day = e - (153 * mm + 2) // 5 + 1
    month = mm + 3 - 12 * (mm // 10)
    year = 100 * b + dd - 4800 + mm // 10
    return year, month, day, f * 24


def sun_longitude(jd):
    """太阳视黄经（度）。Meeus 简化式，精度约 0.01°。"""
    t = (jd - 2451545.0) / 36525.0
    l0 = 280.46646 + 36000.76983 * t + 0.0003032 * t * t
    m = 357.52911 + 35999.05029 * t - 0.0001537 * t * t
    mr = math.radians(m)
    c = ((1.914602 - 0.004817 * t - 0.000014 * t * t) * math.sin(mr)
         + (0.019993 - 0.000101 * t) * math.sin(2 * mr)
         + 0.000289 * math.sin(3 * mr))
    omega = 125.04 - 1934.136 * t
    apparent = l0 + c - 0.00569 - 0.00478 * math.sin(math.radians(omega))
    return apparent % 360


def find_jie(year, deg):
    """求 year 年太阳黄经达到 deg 的儒略日（UT）。

    搜索窗口从该年 1 月 1 日前 45 天起，覆盖 420 天。
    这样能覆盖当年 2 月的立春（315°），避免"从春分起找"而错过。
    """
    start = jdn(year, 1, 1) - 0.5 - 45
    lo, hi = start, start + 420
    for _ in range(70):
        mid = (lo + hi) / 2
        diff = (sun_longitude(mid) - deg) % 360
        if diff > 180:
            lo = mid
        else:
            hi = mid
    return (lo + hi) / 2


def prev_jie(jd_ut):
    """jd_ut 之前最近的「节」：(儒略日, 索引)"""
    y = jd_to_date(jd_ut)[0]
    best = None
    for yy in (y - 1, y, y + 1):
        for i, deg in enumerate(JIE_DEG):
            j = find_jie(yy, deg)
            if j <= jd_ut and (best is None or j > best[0]):
                best = (j, i)
    return best


def local_to_ut(y, mo, d, h, mi, tz):
    """当地日期时间 -> UT 儒略日"""
    return jdn(y, mo, d) - 0.5 + (h + mi / 60.0 - tz) / 24.0


def expected_time_minutes(jd_ut, lon_deg, tz):
    """均时差（分钟）"""
    t = (jd_ut - 2451545.0) / 36525.0
    l0 = math.radians((280.46646 + 36000.76983 * t) % 360)
    m = math.radians((357.52911 + 35999.05029 * t) % 360)
    e = 0.016708634 - 0.000042037 * t
    eps = math.radians(23.439291 - 0.0130042 * t)
    y = math.tan(eps / 2) ** 2
    eot = (y * math.sin(2 * l0)
           - 2 * e * math.sin(m)
           + 4 * e * y * math.sin(m) * math.cos(2 * l0)
           - 0.5 * y * y * math.sin(4 * l0)
           - 1.25 * e * e * math.sin(2 * m))
    return math.degrees(eot) * 4


def shishen(day_gan, other_gan):
    """十神：other_gan 相对 day_gan 的关系"""
    me = TIANGAN_WUXING[day_gan]
    it = TIANGAN_WUXING[other_gan]
    same_polarity = (TIANGAN.index(day_gan) % 2) == (TIANGAN.index(other_gan) % 2)

    if it == me:
        return "比肩" if same_polarity else "劫财"
    if WUXING_SHENG[me] == it:
        return "食神" if same_polarity else "伤官"
    if WUXING_KE[me] == it:
        return "偏财" if same_polarity else "正财"
    if WUXING_KE[it] == me:
        return "七杀" if same_polarity else "正官"
    if WUXING_SHENG[it] == me:
        return "偏印" if same_polarity else "正印"
    return "?"


def cast(y, mo, d, h, mi=0, tz=8, lon=None, early_zi=True, late_zi_next_day=True):
    """排四柱。

    参数：
        y, mo, d, h, mi : 当地公历日期时间
        tz              : 时区（默认 +8）
        lon             : 出生地经度（东经为正）。给定时启用真太阳时校正
        early_zi        : True=早子（23:00 算当日）；False=晚子（23:00 算次日）
        late_zi_next_day: 配合 early_zi，控制 23 点是否让日柱进位

    返回 dict，含四柱、藏干、十神、校正量、节气信息。
    """
    hour = h
    minute = mi
    corr = 0.0
    date_rolled = False
    d_in = d

    if lon is not None:
        jd_ut0 = local_to_ut(y, mo, d, h, mi, tz)
        lon_corr = (lon - tz * 15) * 4
        eot = expected_time_minutes(jd_ut0, lon, tz)
        corr = lon_corr + eot
        total = h * 60 + mi + corr
        while total < 0:
            total += 1440
            d -= 1
        while total >= 1440:
            total -= 1440
            d += 1
        hour = int(total // 60)
        minute = int(total % 60)
        date_rolled = (d != d_in)

    # 日柱：以（校正后的）当地日期为准
    day_carry = 1 if (hour >= 23 and not early_zi and late_zi_next_day) else 0
    day_jdn = jdn(y, mo, d) + day_carry
    n = (day_jdn + 49) % 60
    day = TIANGAN[n % 10] + DIZHI[n % 12]

    # 年柱：以立春为界（用校正后的时刻折算 UT 判断）
    jd_ut = local_to_ut(y, mo, d, hour, minute, tz)
    lichun = find_jie(y, 315)
    year_used = y if jd_ut >= lichun else y - 1
    yn = (year_used - 4) % 60
    year_gz = TIANGAN[yn % 10] + DIZHI[yn % 12]

    # 月柱：以节为界 + 五虎遁
    _, jie_idx = prev_jie(jd_ut)
    month_zhi = JIE_ZHI[jie_idx]
    month_stem_start = {"甲": "丙", "己": "丙", "乙": "戊", "庚": "戊", "丙": "庚",
                        "辛": "庚", "丁": "壬", "壬": "壬", "戊": "甲", "癸": "甲"}[year_gz[0]]
    month_gan = TIANGAN[(TIANGAN.index(month_stem_start) + JIE_ZHI.index(month_zhi)) % 10]
    month_gz = month_gan + month_zhi

    # 时柱：五鼠遁
    hour_idx = ((hour + 1) % 24) // 2
    hour_stem_start = {"甲": "甲", "己": "甲", "乙": "丙", "庚": "丙", "丙": "戊",
                       "辛": "戊", "丁": "庚", "壬": "庚", "戊": "壬", "癸": "壬"}[day[0]]
    hour_gz = TIANGAN[(TIANGAN.index(hour_stem_start) + hour_idx) % 10] + DIZHI[hour_idx]

    # 藏干与十神
    pillars = [("年", year_gz), ("月", month_gz), ("日", day), ("时", hour_gz)]
    detail = []
    for label, gz in pillars:
        gan, zhi = gz[0], gz[1]
        detail.append({
            "label": label,
            "ganzhi": gz,
            "gan": gan,
            "zhi": zhi,
            "gan_shishen": "日主" if label == "日" else shishen(day[0], gan),
            "canggan": [
                {"gan": g, "shishen": shishen(day[0], g)}
                for g in DIZHI_CANGGAN[zhi]
            ],
            "gan_wuxing": TIANGAN_WUXING[gan],
        })

    # 警告：把「可能算错」的情况明确说出来，而不是静默返回
    warnings = []
    if lon is None:
        warnings.append(
            "未提供出生地经度（lon），真太阳时校正为 0。"
            "出生时间靠近时辰边界时，时柱可能整体偏一格。"
            "请传入 --lon（东经为正、西经为负）后重算。"
        )
    elif abs(corr) >= 60:
        warnings.append(
            "真太阳时校正达 %.1f 分钟（超过 1 小时）。" % corr
            + "这通常意味着出生地经度与所用时区基准差距很大"
            "（例如新加坡用 UTC+8 但经度仅 103.8°E），请确认经度是否正确。"
        )
    if abs(corr) > 0 and minute != mi and hour != h and not date_rolled:
        # 时刻本身跨过整点，且不是日期回退造成的
        warnings.append(
            "校正后时刻跨了小时边界（%02d:%02d → %02d:%02d），时柱已改变。"
            % (h, mi, hour, minute)
        )

    return {
        "input": {
            "date": f"{y}-{mo:02d}-{d:02d}",
            "time": f"{h:02d}:{mi:02d}",
            "tz": tz,
            "lon": lon,
            "early_zi": early_zi,
        },
        "solar_correction_minutes": round(corr, 1),
        "adjusted_time": f"{hour:02d}:{minute:02d}",
        "adjusted_date": f"{y}-{mo:02d}-{d:02d}",
        "pillars": {
            "year": year_gz,
            "month": month_gz,
            "day": day,
            "hour": hour_gz,
        },
        "day_master": day[0],
        "day_master_wuxing": TIANGAN_WUXING[day[0]],
        "jie": JIE_NAME[jie_idx],
        "detail": detail,
        "warnings": warnings,
        "disclaimer": (
            "本排盘只做公开历法换算，不含起数、考刻定分或任何条文内容，"
            "不构成命运预测依据。"
        ),
    }