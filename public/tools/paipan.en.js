/* Four Pillars chart · web edition (English UI)
 *
 * Same algorithm as demo/paipan.py (consistency-tested).
 *
 * Four Pillars + true solar time + hidden stems + Ten Gods -- step one of birth-time rectification.
 * License: PolyForm Noncommercial 1.0.0
 */
(function () {
  "use strict";

  var TG = "甲乙丙丁戊己庚辛壬癸";
  var DZ = "子丑寅卯辰巳午未申酉戌亥";

  var JIE_DEG = [315, 345, 15, 45, 75, 105, 135, 165, 195, 225, 255, 285];
  var JIE_ZHI = ["寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥", "子", "丑"];
  var JIE_NAME = ["Start of Spring", "Awakening of Insects", "Clear and Bright", "Start of Summer",
                  "Grain in Ear", "Minor Heat", "Start of Autumn", "White Dew",
                  "Cold Dew", "Start of Winter", "Major Snow", "Minor Cold"];

  var CANGGAN = {
    "子": ["癸"], "丑": ["己", "癸", "辛"], "寅": ["甲", "丙", "戊"],
    "卯": ["乙"], "辰": ["戊", "乙", "癸"], "巳": ["丙", "庚", "戊"],
    "午": ["丁", "己"], "未": ["己", "丁", "乙"], "申": ["庚", "壬", "戊"],
    "酉": ["辛"], "戌": ["戊", "辛", "丁"], "亥": ["壬", "甲"]
  };

  var TG_WUXING = {
    "甲": "Wood", "乙": "Wood", "丙": "Fire", "丁": "Fire", "戊": "Earth",
    "己": "Earth", "庚": "Metal", "辛": "Metal", "壬": "Water", "癸": "Water"
  };
  var SHENG = { "Wood": "Fire", "Fire": "Earth", "Earth": "Metal", "Metal": "Water", "Water": "Wood" };
  var KE = { "Wood": "Earth", "Earth": "Water", "Water": "Fire", "Fire": "Metal", "Metal": "Wood" };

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
    if (it === me) { return same ? "Companion" : "Rob Wealth"; }
    if (SHENG[me] === it) { return same ? "Eating God" : "Hurting Officer"; }
    if (KE[me] === it) { return same ? "Indirect Wealth" : "Direct Wealth"; }
    if (KE[it] === me) { return same ? "Seven Killings" : "Direct Officer"; }
    if (SHENG[it] === me) { return same ? "Indirect Resource" : "Direct Resource"; }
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

    var pillars = [["Year", yearGz], ["Month", monthGz], ["Day", day], ["Hour", hourGz]];
    var detail = pillars.map(function (p) {
      var label = p[0], gz = p[1];
      var gan = gz.charAt(0), zhi = gz.charAt(1);
      return {
        label: label,
        ganzhi: gz,
        gan: gan,
        zhi: zhi,
        ganShishen: label === "Day" ? "Day Master" : shishen(day.charAt(0), gan),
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
    "Beijing": 116.41, "Shanghai": 121.47, "Guangzhou": 113.26, "Shenzhen": 114.06,
    "Hong Kong": 114.17, "Macao": 113.54, "Taipei": 121.56, "Kaohsiung": 120.31,
    "Chengdu": 104.07, "Chongqing": 106.55, "Wuhan": 114.31, "Xi'an": 108.94,
    "Nanjing": 118.80, "Hangzhou": 120.15, "Tianjin": 117.20, "Shenyang": 123.43,
    "Harbin": 126.53, "Urumqi": 87.62, "Lhasa": 91.14, "Kunming": 102.83,
    "Changsha": 112.94, "Zhengzhou": 113.62, "Jinan": 117.00, "Fuzhou": 119.30,
    "Xiamen": 118.09, "Nanchang": 115.86, "Hefei": 117.28, "Shijiazhuang": 114.51,
    "Taiyuan": 112.55, "Hohhot": 111.75, "Nanning": 108.37, "Guiyang": 106.63,
    "Lanzhou": 103.83, "Xining": 101.78, "Yinchuan": 106.23, "Haikou": 110.20,
    "Singapore": 103.82, "Kuala Lumpur": 101.69, "Tokyo": 139.69, "Seoul": 126.98,
    "New York": -74.01, "Los Angeles": -118.24, "London": -0.13, "Sydney": 151.21
  };

  /* 标准时 vs 真太阳时对照表：两种口径都可能用到，摊开给用户自己判断 */
  function appendCompare(solarRes, stdRes) {
    var gz = function (r) { return r.detail.map(function (d) { return d.ganzhi; }); };
    var a = gz(stdRes), b = gz(solarRes);
    var same = a.join("") === b.join("");
    var html = '<div class="pp-compare">';
    html += '<h4>Two time standards compared</h4>';
    html += '<table><thead><tr><th>Standard</th><th>Year</th><th>Month</th><th>Day</th><th>Hour</th></tr></thead><tbody>';
    html += '<tr><td>UTC+8 clock time<br><small>(no correction - what most charting software does)</small></td>';
    a.forEach(function (g) { html += "<td>" + esc(g) + "</td>"; });
    html += '</tr><tr class="pp-hl"><td>True solar time<br><small>(birthplace longitude + equation of time)</small></td>';
    b.forEach(function (g) { html += "<td>" + esc(g) + "</td>"; });
    html += "</tr></tbody></table>";
    if (same) {
      html += '<p class="pp-note">Both standards give the same chart at this moment - no choice needed.</p>';
    } else {
      html += '<p class="pp-note">The two standards disagree here. Traditional practice follows <strong>true solar time</strong>; ' +
              'if you need to match an older folio produced by other software, use the clock-time row above. ' +
              'Both are shown; the choice is yours - Tieban Shenshu first lays out the facts, then does the math.</p>';
    }
    html += "</div>";
    var out = $("paipanOut");
    if (out) { out.insertAdjacentHTML("beforeend", html); }
  }

  function render(r) {
    var p = r.pillars;
    var html = "";

    html += '<div class="pp-result">';
    html += '<h3>Four Pillars</h3>';
    html += '<div class="pp-pillars">';
    r.detail.forEach(function (d) {
      html += '<div class="pp-pillar">';
      html += '<div class="pp-label">' + esc(d.label) + '</div>';
      html += '<div class="pp-gz">' + esc(d.ganzhi) + '</div>';
      html += '<div class="pp-ss">' + esc(d.ganShishen) + '</div>';
      html += '<div class="pp-cg">';
      d.canggan.forEach(function (c) {
        html += '<span class="pp-cg-item">' + esc(c.gan) + '<em>' + esc(c.shishen) + '</em></span>';
      });
      html += '</div></div>';
    });
    html += '</div>';

    html += '<p class="pp-meta"><strong>Day Master</strong>: ' + esc(r.dayMaster) +
            ' (' + esc(r.dayMasterWuxing) + ') &nbsp; <strong>Solar term in effect</strong>: ' + esc(r.jie) + '</p>';

    if (r.solarCorrectionMinutes !== 0) {
      html += '<p class="pp-meta"><strong>True solar time correction</strong>: ' +
              (r.solarCorrectionMinutes > 0 ? "+" : "") + r.solarCorrectionMinutes +
              ' min -> ' + esc(r.adjustedTime) + '</p>';

      /* 校正后跨日必须明确提示，否则用户会以为算错 */
      if (r.dateShifted) {
        html += '<p class="pp-shift">!! <strong>Correction moves the date to ' + esc(r.adjustedDate) +
                '</strong> (entered ' + esc(r.inputDate) + '). ' +
                'Your time sits right at the Zi-hour boundary, so the true solar time correction pushed it into the adjacent day: ' +
                '<strong>both the Day and Hour pillars change because of this</strong>.</p>';
      }
    }

    html += '<details class="pp-detail"><summary>Hidden stems and Ten Gods detail</summary>';
    html += '<table><thead><tr><th>Pillar</th><th>Stem-Branch</th><th>Stem Ten God</th><th>Hidden stems (Ten God)</th></tr></thead><tbody>';
    r.detail.forEach(function (d) {
      var cg = d.canggan.map(function (c) { return c.gan + " (" + c.shishen + ")"; }).join(", ");
      html += "<tr><td>" + esc(d.label) + "</td><td>" + esc(d.ganzhi) + "</td><td>" +
              esc(d.ganShishen) + "</td><td>" + esc(cg) + "</td></tr>";
    });
    html += "</tbody></table></details>";

    html += '<div class="pp-cta">';
    html += '<p><strong>With the Four Pillars pinned down, the next step is birth-time rectification.</strong> ' +
            'Already-known facts - your parents\' Chinese zodiac signs, the number of siblings - are used to converge the birth time ' +
            'to one exact instant; then the matching entries are drawn from the 12,000 canonical verses.</p>';
    html += '<p><a class="pp-btn" href="https://tiebanshenshuapp.com/?utm_source=docs&utm_medium=tool&utm_campaign=tieban_paipan" target="_blank" rel="noopener">Official site &middot; full folio &rarr;</a></p>';
    html += "</div>";

    html += '<p class="pp-note"><strong>Why might this differ from other software?</strong> ' +
            'Three common causes: (1) this tool applies true solar time correction by default (by birth longitude) and many tools do not - ' +
            'untick "Enable true solar time correction" to compare; ' +
            '(2) the Year pillar starts at Start of Spring (lichun), while some tools use 1 January or lunar new year; ' +
            '(3) whether 23:00-24:00 belongs to the same day (early Zi) or the next (late Zi) differs by school, and is switchable here.<br><br>' +
            'Solar term times are accurate to about 5-10 minutes (simplified Meeus formula). If your birth falls on the exact day of a solar term, ' +
            'verify the term time with an astronomical ephemeris before fixing the Year and Month pillars.</p>';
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
      $("paipanOut").innerHTML = '<span class="err">Year must be between 1901 and 2099</span>';
      return;
    }
    if (!Number.isInteger(mo) || mo < 1 || mo > 12) {
      $("paipanOut").innerHTML = '<span class="err">Month must be between 1 and 12</span>';
      return;
    }
    if (!Number.isInteger(d) || d < 1 || d > 31) {
      $("paipanOut").innerHTML = '<span class="err">Day must be between 1 and 31</span>';
      return;
    }
    // 校验日期真实存在
    var maxDay = new Date(y, mo, 0).getDate();
    if (d > maxDay) {
      $("paipanOut").innerHTML = '<span class="err">' + y + "-" + mo + " only has " + maxDay + " days</span>";
      return;
    }
    if (!Number.isInteger(h) || h < 0 || h > 23) {
      $("paipanOut").innerHTML = '<span class="err">Hour must be between 0 and 23</span>';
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
      $("paipanOut").innerHTML = '<span class="err">Calculation error: ' + esc(e.message) + "</span>";
    }
  }

  function initCitySelect() {
    var sel = $("ppCity");
    if (!sel) { return; }
    var names = Object.keys(CITIES).sort();
    var html = "";
    for (var i = 0; i < names.length; i++) {
      html += '<option value="' + names[i] + '"' + (names[i] === "Beijing" ? " selected" : "") +
              ">" + names[i] + " (" + CITIES[names[i]] + "&deg;)</option>";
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