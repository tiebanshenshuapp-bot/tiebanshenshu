/* 四柱排盘 · 网页版
 *
 * 与 demo/paipan.py 使用同一套算法，结果一致（有自动一致性测试）。
 *
 * 四柱 + 真太阳时 + 藏干 + 十神 —— 考刻定分的第一步。
 * 这一步定准四柱与真太阳时；起数、考刻定分、取条文在正式命书流程里继续。
 *
 * License: PolyForm Noncommercial 1.0.0
 */
(function () {
  "use strict";

  var TG = "甲乙丙丁戊己庚辛壬癸";
  var DZ = "子丑寅卯辰巳午未申酉戌亥";

  var JIE_DEG = [315, 345, 15, 45, 75, 105, 135, 165, 195, 225, 255, 285];
  var JIE_ZHI = ["寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥", "子", "丑"];
  var JIE_NAME = ["立春", "惊蛰", "清明", "立夏", "芒种", "小暑",
                  "立秋", "白露", "寒露", "立冬", "大雪", "小寒"];

  var CANGGAN = {
    "子": ["癸"], "丑": ["己", "癸", "辛"], "寅": ["甲", "丙", "戊"],
    "卯": ["乙"], "辰": ["戊", "乙", "癸"], "巳": ["丙", "庚", "戊"],
    "午": ["丁", "己"], "未": ["己", "丁", "乙"], "申": ["庚", "壬", "戊"],
    "酉": ["辛"], "戌": ["戊", "辛", "丁"], "亥": ["壬", "甲"]
  };

  var TG_WUXING = {
    "甲": "木", "乙": "木", "丙": "火", "丁": "火", "戊": "土",
    "己": "土", "庚": "金", "辛": "金", "壬": "水", "癸": "水"
  };
  var SHENG = { "木": "火", "火": "土", "土": "金", "金": "水", "水": "木" };
  var KE = { "木": "土", "土": "水", "水": "火", "火": "金", "金": "木" };

  function jdn(y, m, d) {
    if (m <= 2) { y -= 1; m += 12; }
    var a = Math.floor(y / 100);
    var b = 2 - a + Math.floor(a / 4);
    return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + b - 1524;
  }

  function sunLongitude(jd) {
    var t = (jd - 2451545.0) / 36525.0;
    var l0 = 280.46646 + 36000.76983 * t + 0.0003032 * t * t;
    var m = 357.52911 + 35999.05029 * t - 0.0001537 * t * t;
    var mr = m * Math.PI / 180;
    var c = (1.914602 - 0.004817 * t - 0.000014 * t * t) * Math.sin(mr)
          + (0.019993 - 0.000101 * t) * Math.sin(2 * mr)
          + 0.000289 * Math.sin(3 * mr);
    var omega = 125.04 - 1934.136 * t;
    var app = l0 + c - 0.00569 - 0.00478 * Math.sin(omega * Math.PI / 180);
    return ((app % 360) + 360) % 360;
  }

  function findJie(year, deg) {
    var start = jdn(year, 1, 1) - 0.5 - 45;
    var lo = start, hi = start + 420;
    for (var i = 0; i < 70; i++) {
      var mid = (lo + hi) / 2;
      var diff = ((sunLongitude(mid) - deg) % 360 + 360) % 360;
      if (diff > 180) { lo = mid; } else { hi = mid; }
    }
    return (lo + hi) / 2;
  }

  function jdToYear(jd) {
    var j = Math.floor(jd + 0.5);
    var a = j + 32044;
    var b = Math.floor((4 * a + 3) / 146097);
    var c = a - Math.floor(146097 * b / 4);
    var dd = Math.floor((4 * c + 3) / 1461);
    var e = c - Math.floor(1461 * dd / 4);
    var mm = Math.floor((5 * e + 2) / 153);
    return 100 * b + dd - 4800 + Math.floor(mm / 10);
  }

  function prevJie(jd) {
    var y = jdToYear(jd);
    var best = null;
    for (var k = -1; k <= 1; k++) {
      var yy = y + k;
      for (var i = 0; i < JIE_DEG.length; i++) {
        var j = findJie(yy, JIE_DEG[i]);
        if (j <= jd && (best === null || j > best.jd)) {
          best = { jd: j, idx: i };
        }
      }
    }
    return best;
  }

  function localToUt(y, mo, d, h, mi, tz) {
    return jdn(y, mo, d) - 0.5 + (h + mi / 60 - tz) / 24;
  }

  function eotMinutes(jd) {
    var t = (jd - 2451545.0) / 36525.0;
    var l0 = ((280.46646 + 36000.76983 * t) % 360) * Math.PI / 180;
    var m = ((357.52911 + 35999.05029 * t) % 360) * Math.PI / 180;
    var e = 0.016708634 - 0.000042037 * t;
    var eps = (23.439291 - 0.0130042 * t) * Math.PI / 180;
    var yy = Math.pow(Math.tan(eps / 2), 2);
    var eot = yy * Math.sin(2 * l0)
            - 2 * e * Math.sin(m)
            + 4 * e * yy * Math.sin(m) * Math.cos(2 * l0)
            - 0.5 * yy * yy * Math.sin(4 * l0)
            - 1.25 * e * e * Math.sin(2 * m);
    return eot * 180 / Math.PI * 4;
  }

  function shishen(dayGan, otherGan) {
    var me = TG_WUXING[dayGan];
    var it = TG_WUXING[otherGan];
    var same = (TG.indexOf(dayGan) % 2) === (TG.indexOf(otherGan) % 2);
    if (it === me) { return same ? "比肩" : "劫财"; }
    if (SHENG[me] === it) { return same ? "食神" : "伤官"; }
    if (KE[me] === it) { return same ? "偏财" : "正财"; }
    if (KE[it] === me) { return same ? "七杀" : "正官"; }
    if (SHENG[it] === me) { return same ? "偏印" : "正印"; }
    return "?";
  }

  var HOUR_STEM_START = {
    "甲": "甲", "己": "甲", "乙": "丙", "庚": "丙", "丙": "戊",
    "辛": "戊", "丁": "庚", "壬": "庚", "戊": "壬", "癸": "壬"
  };
  var MONTH_STEM_START = {
    "甲": "丙", "己": "丙", "乙": "戊", "庚": "戊", "丙": "庚",
    "辛": "庚", "丁": "壬", "壬": "壬", "戊": "甲", "癸": "甲"
  };

  function cast(y, mo, d, h, mi, tz, lon, earlyZi, lateZiNextDay) {
    tz = (tz === undefined || tz === null) ? 8 : tz;
    mi = mi || 0;
    if (earlyZi === undefined) { earlyZi = true; }
    if (lateZiNextDay === undefined) { lateZiNextDay = true; }

    var y0 = y, mo0 = mo, d0 = d, h0 = h;
    var hour = h, minute = mi, corr = 0;

    if (lon !== null && lon !== undefined) {
      var jdUt0 = localToUt(y, mo, d, h, mi, tz);
      var lonCorr = (lon - tz * 15) * 4;
      corr = lonCorr + eotMinutes(jdUt0);
      var total = h * 60 + mi + corr;
      while (total < 0) { total += 1440; d -= 1; }
      while (total >= 1440) { total -= 1440; d += 1; }
      hour = Math.floor(total / 60);
      minute = Math.floor(total % 60);
    }

    var dayCarry = (hour >= 23 && !earlyZi && lateZiNextDay) ? 1 : 0;
    var dayJdn = jdn(y, mo, d) + dayCarry;
    var n = ((dayJdn + 49) % 60 + 60) % 60;
    var day = TG.charAt(n % 10) + DZ.charAt(n % 12);

    var jdUt = localToUt(y, mo, d, hour, minute, tz);
    var lichun = findJie(y, 315);
    var yearUsed = jdUt >= lichun ? y : y - 1;
    var yn = ((yearUsed - 4) % 60 + 60) % 60;
    var yearGz = TG.charAt(yn % 10) + DZ.charAt(yn % 12);

    var pj = prevJie(jdUt);
    var monthZhi = JIE_ZHI[pj.idx];
    var ms = MONTH_STEM_START[yearGz.charAt(0)];
    var monthGan = TG.charAt((TG.indexOf(ms) + JIE_ZHI.indexOf(monthZhi)) % 10);
    var monthGz = monthGan + monthZhi;

    var hourIdx = Math.floor(((hour + 1) % 24) / 2);
    var hs = HOUR_STEM_START[day.charAt(0)];
    var hourGz = TG.charAt((TG.indexOf(hs) + hourIdx) % 10) + DZ.charAt(hourIdx);

    var pillars = [["年", yearGz], ["月", monthGz], ["日", day], ["时", hourGz]];
    var detail = pillars.map(function (p) {
      var label = p[0], gz = p[1];
      var gan = gz.charAt(0), zhi = gz.charAt(1);
      return {
        label: label,
        ganzhi: gz,
        gan: gan,
        zhi: zhi,
        ganShishen: label === "日" ? "日主" : shishen(day.charAt(0), gan),
        canggan: CANGGAN[zhi].map(function (g) {
          return { gan: g, shishen: shishen(day.charAt(0), g) };
        }),
        ganWuxing: TG_WUXING[gan]
      };
    });

    return {
      solarCorrectionMinutes: Math.round(corr * 10) / 10,
      inputDate: y0 + "-" + ("0" + mo0).slice(-2) + "-" + ("0" + d0).slice(-2),
      adjustedTime: ("0" + hour).slice(-2) + ":" + ("0" + minute).slice(-2),
      adjustedDate: y + "-" + ("0" + mo).slice(-2) + "-" + ("0" + d).slice(-2),
      dateShifted: (y !== y0 || mo !== mo0 || d !== d0),
      pillars: { year: yearGz, month: monthGz, day: day, hour: hourGz },
      dayMaster: day.charAt(0),
      dayMasterWuxing: TG_WUXING[day.charAt(0)],
      jie: JIE_NAME[pj.idx],
      detail: detail
    };
  }

  // ---------------- UI ----------------

  function $(id) { return document.getElementById(id); }

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
                    .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  // 主要城市经度（公开地理数据）
  var CITIES = {
    "北京": 116.41, "上海": 121.47, "广州": 113.26, "深圳": 114.06,
    "香港": 114.17, "澳门": 113.54, "台北": 121.56, "高雄": 120.31,
    "成都": 104.07, "重庆": 106.55, "武汉": 114.31, "西安": 108.94,
    "南京": 118.80, "杭州": 120.15, "天津": 117.20, "沈阳": 123.43,
    "哈尔滨": 126.53, "乌鲁木齐": 87.62, "拉萨": 91.14, "昆明": 102.83,
    "长沙": 112.94, "郑州": 113.62, "济南": 117.00, "福州": 119.30,
    "厦门": 118.09, "南昌": 115.86, "合肥": 117.28, "石家庄": 114.51,
    "太原": 112.55, "呼和浩特": 111.75, "南宁": 108.37, "贵阳": 106.63,
    "兰州": 103.83, "西宁": 101.78, "银川": 106.23, "海口": 110.20,
    "新加坡": 103.82, "吉隆坡": 101.69, "东京": 139.69, "首尔": 126.98,
    "纽约": -74.01, "洛杉矶": -118.24, "伦敦": -0.13, "悉尼": 151.21
  };

  /* 标准时 vs 真太阳时对照表：两种口径都可能用到，摊开给用户自己判断 */
  function appendCompare(solarRes, stdRes) {
    var gz = function (r) { return r.detail.map(function (d) { return d.ganzhi; }); };
    var a = gz(stdRes), b = gz(solarRes);
    var same = a.join("") === b.join("");
    var html = '<div class="pp-compare">';
    html += '<h4>两种时间口径对照</h4>';
    html += '<table><thead><tr><th>口径</th><th>年柱</th><th>月柱</th><th>日柱</th><th>时柱</th></tr></thead><tbody>';
    html += '<tr><td>东八区标准时<br><small>（不校正，多数排盘软件默认）</small></td>';
    a.forEach(function (g) { html += "<td>" + esc(g) + "</td>"; });
    html += '</tr><tr class="pp-hl"><td>真太阳时<br><small>（按出生地经度 + 均时差校正）</small></td>';
    b.forEach(function (g) { html += "<td>" + esc(g) + "</td>"; });
    html += "</tr></tbody></table>";
    if (same) {
      html += '<p class="pp-note">本时刻两种口径结果一致，无需取舍。</p>';
    } else {
      html += '<p class="pp-note">两种口径结果不同。传统命理实践以<strong>真太阳时</strong>为准；' +
              '若你要与其他软件的旧命书对齐，请以上表「标准时」一行为准。' +
              '两种口径都摆出来，取舍在你自己的判断 —— 铁板神数的规矩是先把事实摆清，再谈推算。</p>';
    }
    html += "</div>";
    var out = $("paipanOut");
    if (out) { out.insertAdjacentHTML("beforeend", html); }
  }

  function render(r) {
    var p = r.pillars;
    var html = "";

    html += '<div class="pp-result">';
    html += '<h3>四柱</h3>';
    html += '<div class="pp-pillars">';
    r.detail.forEach(function (d) {
      html += '<div class="pp-pillar">';
      html += '<div class="pp-label">' + esc(d.label) + '柱</div>';
      html += '<div class="pp-gz">' + esc(d.ganzhi) + '</div>';
      html += '<div class="pp-ss">' + esc(d.ganShishen) + '</div>';
      html += '<div class="pp-cg">';
      d.canggan.forEach(function (c) {
        html += '<span class="pp-cg-item">' + esc(c.gan) + '<em>' + esc(c.shishen) + '</em></span>';
      });
      html += '</div></div>';
    });
    html += '</div>';

    html += '<p class="pp-meta"><strong>日主</strong>：' + esc(r.dayMaster) +
            '（' + esc(r.dayMasterWuxing) + '）　<strong>所处节气</strong>：' + esc(r.jie) + '</p>';

    if (r.solarCorrectionMinutes !== 0) {
      html += '<p class="pp-meta"><strong>真太阳时校正</strong>：' +
              (r.solarCorrectionMinutes > 0 ? "+" : "") + r.solarCorrectionMinutes +
              ' 分钟 → ' + esc(r.adjustedTime) + '</p>';

      /* 校正后跨日必须明确提示，否则用户会以为算错 */
      if (r.dateShifted) {
        html += '<p class="pp-shift">⚠️ <strong>校正后日期变为 ' + esc(r.adjustedDate) +
                '</strong>（原输入 ' + esc(r.inputDate) + '）。' +
                '因为你填的时刻接近子时边界，真太阳时校正把它推到了相邻的一天，' +
                '<strong>日柱与时柱会因此改变</strong>。</p>';
      }
    }

    html += '<details class="pp-detail"><summary>查看藏干与十神明细</summary>';
    html += '<table><thead><tr><th>柱</th><th>干支</th><th>天干十神</th><th>藏干（十神）</th></tr></thead><tbody>';
    r.detail.forEach(function (d) {
      var cg = d.canggan.map(function (c) { return c.gan + "(" + c.shishen + ")"; }).join("、");
      html += "<tr><td>" + esc(d.label) + "</td><td>" + esc(d.ganzhi) + "</td><td>" +
              esc(d.ganShishen) + "</td><td>" + esc(cg) + "</td></tr>";
    });
    html += "</tbody></table></details>";

    html += '<div class="pp-cta">';
    html += '<p><strong>四柱定准了，下一步是考刻定分。</strong>' +
            '用父母生肖、兄弟人数这些已经发生的事实，把出生时刻收敛到唯一的那一刻；' +
            '再从一万二千条正本条文里，调出属于你的那一批。</p>';
    html += '<p><a class="pp-btn" href="https://tiebanshenshuapp.com/?utm_source=docs&utm_medium=tool&utm_campaign=tieban_paipan" target="_blank" rel="noopener">官网立档请卷 →</a></p>';
    html += "</div>";

    html += '<p class="pp-note"><strong>为什么可能和别的软件不一样？</strong>' +
            '三处常见差异：① 本工具默认做真太阳时校正（按出生地经度），' +
            '很多软件不做 —— 若想对照，请取消勾选「启用真太阳时校正」；' +
            '② 年柱以立春为界，部分软件按元旦或正月初一；' +
            '③ 23:00–24:00 算当日（早子）还是次日（晚子），各派不同，本页可切换。<br><br>' +
            '节气时刻精度约 5–10 分钟（Meeus 简化式）。若出生时刻恰好落在节气当天，' +
            '建议以专业天文历复核节气时刻，再定年柱与月柱。</p>';
    html += "</div>";

    $("paipanOut").innerHTML = html;
  }

  function doPaipan() {
    var y = Number($("ppYear").value);
    var mo = Number($("ppMonth").value);
    var d = Number($("ppDay").value);
    var h = Number($("ppHour").value);
    var mi = Number($("ppMinute").value) || 0;
    var city = $("ppCity").value;
    var earlyZi = $("ppEarlyZi").checked;
    var useSolar = $("ppSolar").checked;

    if (!Number.isInteger(y) || y < 1901 || y > 2099) {
      $("paipanOut").innerHTML = '<span class="err">年份请在 1901–2099 之间</span>';
      return;
    }
    if (!Number.isInteger(mo) || mo < 1 || mo > 12) {
      $("paipanOut").innerHTML = '<span class="err">月份请在 1–12 之间</span>';
      return;
    }
    if (!Number.isInteger(d) || d < 1 || d > 31) {
      $("paipanOut").innerHTML = '<span class="err">日期请在 1–31 之间</span>';
      return;
    }
    // 校验日期真实存在
    var maxDay = new Date(y, mo, 0).getDate();
    if (d > maxDay) {
      $("paipanOut").innerHTML = '<span class="err">' + y + " 年 " + mo + " 月只有 " + maxDay + " 天</span>";
      return;
    }
    if (!Number.isInteger(h) || h < 0 || h > 23) {
      $("paipanOut").innerHTML = '<span class="err">小时请在 0–23 之间</span>';
      return;
    }

    var lon = useSolar ? (CITIES[city] !== undefined ? CITIES[city] : 120) : null;

    try {
      var solarRes = cast(y, mo, d, h, mi, 8, lon, earlyZi, true);
      render(solarRes);
      /* 做了真太阳时校正时，同时给出东八区标准时结果，方便用户对照与自行取舍 */
      if (lon !== null) {
        var stdRes = cast(y, mo, d, h, mi, 8, null, earlyZi, true);
        appendCompare(solarRes, stdRes);
      }
    } catch (e) {
      $("paipanOut").innerHTML = '<span class="err">计算出错：' + esc(e.message) + "</span>";
    }
  }

  function initCitySelect() {
    var sel = $("ppCity");
    if (!sel) { return; }
    var names = Object.keys(CITIES).sort();
    var html = "";
    for (var i = 0; i < names.length; i++) {
      html += '<option value="' + names[i] + '"' + (names[i] === "北京" ? " selected" : "") +
              ">" + names[i] + "（东经 " + CITIES[names[i]] + "°）</option>";
    }
    sel.innerHTML = html;
  }

  function init() {
    initCitySelect();
    var btn = document.querySelector('[data-act="paipan"]');
    if (btn) {
      btn.addEventListener("click", doPaipan);
    }
    var ids = ["ppYear", "ppMonth", "ppDay", "ppHour", "ppMinute"];
    ids.forEach(function (id) {
      var el = $(id);
      if (el) {
        el.addEventListener("keydown", function (ev) {
          if (ev.key === "Enter") { ev.preventDefault(); doPaipan(); }
        });
      }
    });
    // 默认填今天
    if ($("ppYear")) {
      var now = new Date();
      $("ppYear").value = now.getFullYear();
      $("ppMonth").value = now.getMonth() + 1;
      $("ppDay").value = now.getDate();
      $("ppHour").value = 12;
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  // 供一致性测试使用
  if (typeof window !== "undefined") {
    window.__PAIPAN__ = { cast: cast, CITIES: CITIES };
  }
})();