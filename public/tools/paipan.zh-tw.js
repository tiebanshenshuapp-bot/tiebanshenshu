/* 四柱排盤 · 網頁版
 *
 * 與 demo/paipan.py 使用同一套演算法，結果一致（有自動一致性測試）。
 *
 * 四柱 + 真太陽時 + 藏幹 + 十神 —— 考刻定分的第一步。
 * 這一步定準四柱與真太陽時；起數、考刻定分、取條文在正式命書流程裡繼續。
 *
 * License: PolyForm Noncommercial 1.0.0
 */
(function () {
  "use strict";

  var TG = "甲乙丙丁戊己庚辛壬癸";
  var DZ = "子醜寅卯辰巳午未申酉戌亥";

  var JIE_DEG = [315, 345, 15, 45, 75, 105, 135, 165, 195, 225, 255, 285];
  var JIE_ZHI = ["寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥", "子", "醜"];
  var JIE_NAME = ["立春", "驚蟄", "清明", "立夏", "芒種", "小暑",
                  "立秋", "白露", "寒露", "立冬", "大雪", "小寒"];

  var CANGGAN = {
    "子": ["癸"], "醜": ["己", "癸", "辛"], "寅": ["甲", "丙", "戊"],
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
    if (it === me) { return same ? "比肩" : "劫財"; }
    if (SHENG[me] === it) { return same ? "食神" : "傷官"; }
    if (KE[me] === it) { return same ? "偏財" : "正財"; }
    if (KE[it] === me) { return same ? "七殺" : "正官"; }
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

    var pillars = [["年", yearGz], ["月", monthGz], ["日", day], ["時", hourGz]];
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

  // 主要城市經度（公開地理資料）
  var CITIES = {
    "北京": 116.41, "上海": 121.47, "廣州": 113.26, "深圳": 114.06,
    "香港": 114.17, "澳門": 113.54, "臺北": 121.56, "高雄": 120.31,
    "成都": 104.07, "重慶": 106.55, "武漢": 114.31, "西安": 108.94,
    "南京": 118.80, "杭州": 120.15, "天津": 117.20, "瀋陽": 123.43,
    "哈爾濱": 126.53, "烏魯木齊": 87.62, "拉薩": 91.14, "昆明": 102.83,
    "長沙": 112.94, "鄭州": 113.62, "濟南": 117.00, "福州": 119.30,
    "廈門": 118.09, "南昌": 115.86, "合肥": 117.28, "石家莊": 114.51,
    "太原": 112.55, "呼和浩特": 111.75, "南寧": 108.37, "貴陽": 106.63,
    "蘭州": 103.83, "西寧": 101.78, "銀川": 106.23, "海口": 110.20,
    "新加坡": 103.82, "吉隆坡": 101.69, "東京": 139.69, "首爾": 126.98,
    "紐約": -74.01, "洛杉磯": -118.24, "倫敦": -0.13, "悉尼": 151.21
  };

  /* 標準時 vs 真太陽時對照表：兩種口徑都可能用到，攤開給使用者自己判斷 */
  function appendCompare(solarRes, stdRes) {
    var gz = function (r) { return r.detail.map(function (d) { return d.ganzhi; }); };
    var a = gz(stdRes), b = gz(solarRes);
    var same = a.join("") === b.join("");
    var html = '<div class="pp-compare">';
    html += '<h4>兩種時間口徑對照</h4>';
    html += '<table><thead><tr><th>口徑</th><th>年柱</th><th>月柱</th><th>日柱</th><th>時柱</th></tr></thead><tbody>';
    html += '<tr><td>東八區標準時<br><small>（不校正，多數排盤軟體預設）</small></td>';
    a.forEach(function (g) { html += "<td>" + esc(g) + "</td>"; });
    html += '</tr><tr class="pp-hl"><td>真太陽時<br><small>（按出生地經度 + 均時差校正）</small></td>';
    b.forEach(function (g) { html += "<td>" + esc(g) + "</td>"; });
    html += "</tr></tbody></table>";
    if (same) {
      html += '<p class="pp-note">本時刻兩種口徑結果一致，無需取捨。</p>';
    } else {
      html += '<p class="pp-note">兩種口徑結果不同。傳統命理實踐以<strong>真太陽時</strong>為準；' +
              '若你要與其他軟體的舊命書對齊，請以上表「標準時」一行為準。' +
              '兩種口徑都擺出來，取捨在你自己的判斷 —— 鐵板神數的規矩是先把事實擺清，再談推算。</p>';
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
            '（' + esc(r.dayMasterWuxing) + '）　<strong>所處節氣</strong>：' + esc(r.jie) + '</p>';

    if (r.solarCorrectionMinutes !== 0) {
      html += '<p class="pp-meta"><strong>真太陽時校正</strong>：' +
              (r.solarCorrectionMinutes > 0 ? "+" : "") + r.solarCorrectionMinutes +
              ' 分鐘 → ' + esc(r.adjustedTime) + '</p>';

      /* 校正後跨日必須明確提示，否則使用者會以為算錯 */
      if (r.dateShifted) {
        html += '<p class="pp-shift">⚠️ <strong>校正後日期變為 ' + esc(r.adjustedDate) +
                '</strong>（原輸入 ' + esc(r.inputDate) + '）。' +
                '因為你填的時刻接近子時邊界，真太陽時校正把它推到了相鄰的一天，' +
                '<strong>日柱與時柱會因此改變</strong>。</p>';
      }
    }

    html += '<details class="pp-detail"><summary>檢視藏干與十神明細</summary>';
    html += '<table><thead><tr><th>柱</th><th>干支</th><th>天干十神</th><th>藏幹（十神）</th></tr></thead><tbody>';
    r.detail.forEach(function (d) {
      var cg = d.canggan.map(function (c) { return c.gan + "(" + c.shishen + ")"; }).join("、");
      html += "<tr><td>" + esc(d.label) + "</td><td>" + esc(d.ganzhi) + "</td><td>" +
              esc(d.ganShishen) + "</td><td>" + esc(cg) + "</td></tr>";
    });
    html += "</tbody></table></details>";

    html += '<div class="pp-cta">';
    html += '<p><strong>四柱定準了，下一步是考刻定分。</strong>' +
            '用父母生肖、兄弟人數這些已經發生的事實，把出生時刻收斂到唯一的那一刻；' +
            '再從一萬二千條正本條文裡，調出屬於你的那一批。</p>';
    html += '<p><a class="pp-btn" href="https://tiebanshenshuapp.com/?utm_source=docs&utm_medium=tool&utm_campaign=tieban_paipan" target="_blank" rel="noopener">官網立檔請卷 →</a></p>';
    html += "</div>";

    html += '<p class="pp-note"><strong>為什麼可能和別的軟體不一樣？</strong>' +
            '三處常見差異：① 本工具預設做真太陽時校正（按出生地經度），' +
            '很多軟體不做 —— 若想對照，請取消勾選「啟用真太陽時校正」；' +
            '② 年柱以立春為界，部分軟體按元旦或正月初一；' +
            '③ 23:00–24:00 算當日（早子）還是次日（晚子），各派不同，本頁可切換。<br><br>' +
            '節氣時刻精度約 5–10 分鐘（Meeus 簡化式）。若出生時刻恰好落在節氣當天，' +
            '建議以專業天文歷複核節氣時刻，再定年柱與月柱。</p>';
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
      $("paipanOut").innerHTML = '<span class="err">年份請在 1901–2099 之間</span>';
      return;
    }
    if (!Number.isInteger(mo) || mo < 1 || mo > 12) {
      $("paipanOut").innerHTML = '<span class="err">月份請在 1–12 之間</span>';
      return;
    }
    if (!Number.isInteger(d) || d < 1 || d > 31) {
      $("paipanOut").innerHTML = '<span class="err">日期請在 1–31 之間</span>';
      return;
    }
    // 校驗日期真實存在
    var maxDay = new Date(y, mo, 0).getDate();
    if (d > maxDay) {
      $("paipanOut").innerHTML = '<span class="err">' + y + " 年 " + mo + " 月只有 " + maxDay + " 天</span>";
      return;
    }
    if (!Number.isInteger(h) || h < 0 || h > 23) {
      $("paipanOut").innerHTML = '<span class="err">小時請在 0–23 之間</span>';
      return;
    }

    var lon = useSolar ? (CITIES[city] !== undefined ? CITIES[city] : 120) : null;

    try {
      var solarRes = cast(y, mo, d, h, mi, 8, lon, earlyZi, true);
      render(solarRes);
      /* 做了真太陽時校正時，同時給出東八區標準時結果，方便使用者對照與自行取捨 */
      if (lon !== null) {
        var stdRes = cast(y, mo, d, h, mi, 8, null, earlyZi, true);
        appendCompare(solarRes, stdRes);
      }
    } catch (e) {
      $("paipanOut").innerHTML = '<span class="err">計算出錯：' + esc(e.message) + "</span>";
    }
  }

  function initCitySelect() {
    var sel = $("ppCity");
    if (!sel) { return; }
    var names = Object.keys(CITIES).sort();
    var html = "";
    for (var i = 0; i < names.length; i++) {
      html += '<option value="' + names[i] + '"' + (names[i] === "北京" ? " selected" : "") +
              ">" + names[i] + "（東經 " + CITIES[names[i]] + "°）</option>";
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
    // 預設填今天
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

  // 供一致性測試使用
  if (typeof window !== "undefined") {
    window.__PAIPAN__ = { cast: cast, CITIES: CITIES };
  }
})();