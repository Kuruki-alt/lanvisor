/* Lanvisor - 外干し判定アプリ
   要件定義書: docs/requirements-definition.md */

'use strict';

/* ============================================================
   1. 都道府県プロファイル（要件定義書 §1）
   ============================================================ */
const REGION_PROFILE = {
  '北海道':   { group: 'north',   pollenMonths: [4, 5],    snowRisk: true,  humidCoast: false },
  '青森県':   { group: 'tohoku',  pollenMonths: [4, 5],    snowRisk: true,  humidCoast: false },
  '岩手県':   { group: 'tohoku',  pollenMonths: [4, 5],    snowRisk: true,  humidCoast: false },
  '宮城県':   { group: 'tohoku',  pollenMonths: [3, 4, 5], snowRisk: false, humidCoast: true  },
  '秋田県':   { group: 'tohoku',  pollenMonths: [4, 5],    snowRisk: true,  humidCoast: false },
  '山形県':   { group: 'tohoku',  pollenMonths: [4, 5],    snowRisk: true,  humidCoast: false },
  '福島県':   { group: 'tohoku',  pollenMonths: [3, 4, 5], snowRisk: false, humidCoast: false },
  '茨城県':   { group: 'kanto',   pollenMonths: [2, 3, 4], snowRisk: false, humidCoast: true  },
  '栃木県':   { group: 'kanto',   pollenMonths: [2, 3, 4], snowRisk: false, humidCoast: false },
  '群馬県':   { group: 'kanto',   pollenMonths: [2, 3, 4], snowRisk: false, humidCoast: false },
  '埼玉県':   { group: 'kanto',   pollenMonths: [2, 3, 4], snowRisk: false, humidCoast: false },
  '千葉県':   { group: 'kanto',   pollenMonths: [2, 3, 4], snowRisk: false, humidCoast: true  },
  '東京都':   { group: 'kanto',   pollenMonths: [2, 3, 4], snowRisk: false, humidCoast: false },
  '神奈川県': { group: 'kanto',   pollenMonths: [2, 3, 4], snowRisk: false, humidCoast: true  },
  '新潟県':   { group: 'chubu',   pollenMonths: [3, 4, 5], snowRisk: true,  humidCoast: true  },
  '富山県':   { group: 'chubu',   pollenMonths: [3, 4, 5], snowRisk: true,  humidCoast: true  },
  '石川県':   { group: 'chubu',   pollenMonths: [3, 4, 5], snowRisk: true,  humidCoast: true  },
  '福井県':   { group: 'chubu',   pollenMonths: [3, 4, 5], snowRisk: false, humidCoast: true  },
  '山梨県':   { group: 'chubu',   pollenMonths: [2, 3, 4], snowRisk: false, humidCoast: false },
  '長野県':   { group: 'chubu',   pollenMonths: [3, 4, 5], snowRisk: true,  humidCoast: false },
  '岐阜県':   { group: 'chubu',   pollenMonths: [2, 3, 4], snowRisk: false, humidCoast: false },
  '静岡県':   { group: 'chubu',   pollenMonths: [2, 3, 4], snowRisk: false, humidCoast: true  },
  '愛知県':   { group: 'chubu',   pollenMonths: [2, 3, 4], snowRisk: false, humidCoast: true  },
  '三重県':   { group: 'kinki',   pollenMonths: [2, 3, 4], snowRisk: false, humidCoast: true  },
  '滋賀県':   { group: 'kinki',   pollenMonths: [2, 3, 4], snowRisk: false, humidCoast: false },
  '京都府':   { group: 'kinki',   pollenMonths: [2, 3, 4], snowRisk: false, humidCoast: false },
  '大阪府':   { group: 'kinki',   pollenMonths: [2, 3, 4], snowRisk: false, humidCoast: true  },
  '兵庫県':   { group: 'kinki',   pollenMonths: [2, 3, 4], snowRisk: false, humidCoast: true  },
  '奈良県':   { group: 'kinki',   pollenMonths: [2, 3, 4], snowRisk: false, humidCoast: false },
  '和歌山県': { group: 'kinki',   pollenMonths: [2, 3, 4], snowRisk: false, humidCoast: true  },
  '鳥取県':   { group: 'chugoku', pollenMonths: [3, 4, 5], snowRisk: true,  humidCoast: true  },
  '島根県':   { group: 'chugoku', pollenMonths: [3, 4, 5], snowRisk: true,  humidCoast: true  },
  '岡山県':   { group: 'chugoku', pollenMonths: [2, 3, 4], snowRisk: false, humidCoast: false },
  '広島県':   { group: 'chugoku', pollenMonths: [2, 3, 4], snowRisk: false, humidCoast: true  },
  '山口県':   { group: 'chugoku', pollenMonths: [2, 3, 4], snowRisk: false, humidCoast: true  },
  '徳島県':   { group: 'shikoku', pollenMonths: [2, 3, 4], snowRisk: false, humidCoast: true  },
  '香川県':   { group: 'shikoku', pollenMonths: [2, 3, 4], snowRisk: false, humidCoast: true  },
  '愛媛県':   { group: 'shikoku', pollenMonths: [2, 3, 4], snowRisk: false, humidCoast: true  },
  '高知県':   { group: 'shikoku', pollenMonths: [2, 3, 4], snowRisk: false, humidCoast: true  },
  '福岡県':   { group: 'kyushu',  pollenMonths: [2, 3, 4], snowRisk: false, humidCoast: true  },
  '佐賀県':   { group: 'kyushu',  pollenMonths: [2, 3, 4], snowRisk: false, humidCoast: true  },
  '長崎県':   { group: 'kyushu',  pollenMonths: [2, 3, 4], snowRisk: false, humidCoast: true  },
  '熊本県':   { group: 'kyushu',  pollenMonths: [2, 3, 4], snowRisk: false, humidCoast: false },
  '大分県':   { group: 'kyushu',  pollenMonths: [2, 3, 4], snowRisk: false, humidCoast: true  },
  '宮崎県':   { group: 'kyushu',  pollenMonths: [2, 3, 4], snowRisk: false, humidCoast: true  },
  '鹿児島県': { group: 'kyushu',  pollenMonths: [2, 3, 4], snowRisk: false, humidCoast: true  },
  '沖縄県':   { group: 'okinawa', pollenMonths: [],        snowRisk: false, humidCoast: true  },
};

const DEFAULT_PREFECTURE = '東京都';

/* ============================================================
   2. 衣類の基準乾燥時間（要件定義書 §5）
   ============================================================ */
const CLOTHING = [
  { name: 'Tシャツ・薄手',     baseHours: 2 },
  { name: '綿シャツ',          baseHours: 2.5 },
  { name: 'タオル',            baseHours: 3 },
  { name: 'シーツ',            baseHours: 4 },
  { name: 'ジーンズ・厚手',    baseHours: 5 },
  { name: 'ニット・セーター',  baseHours: 6 },
];

const NUMERALS_KANJI = ['一', '二', '三', '四', '五', '六', '七', '八', '九'];
const POLLEN_LEVELS = ['低', 'やや低', '中', 'やや高', '高', '非常に高'];
const COMPASS_8 = ['北', '北東', '東', '南東', '南', '南西', '西', '北西'];

/* ============================================================
   3. ユーティリティ
   ============================================================ */
function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function avg(values) {
  if (values.length === 0) return 0;
  return values.reduce((s, v) => s + v, 0) / values.length;
}

function fmtTime(date) {
  const hh = String(date.getHours()).padStart(2, '0');
  const mm = String(date.getMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
}

function fmtFinishTime(baseDate, addHours) {
  const finish = new Date(baseDate.getTime() + addHours * 3600 * 1000);
  const baseDay = new Date(baseDate);
  baseDay.setHours(0, 0, 0, 0);
  const finishDay = new Date(finish);
  finishDay.setHours(0, 0, 0, 0);
  const dayDiff = Math.round((finishDay - baseDay) / (24 * 3600 * 1000));

  const time = fmtTime(finish);
  if (dayDiff === 0) return time;
  if (dayDiff === 1) return `翌 ${time}`;
  if (dayDiff === 2) return `翌々日 ${time}`;
  return `${dayDiff}日後 ${time}`;
}

// WMO Weather code → 表示用漢字（Open-Meteo 準拠）
function wmoToText(code) {
  if (code <= 1) return '晴';                       // 0=快晴, 1=主に晴れ
  if (code === 2) return '薄曇';                    // 部分曇り
  if (code === 3) return '曇';
  if (code === 45 || code === 48) return '霧';
  if (code >= 51 && code <= 57) return '小雨';
  if (code >= 61 && code <= 67) return '雨';
  if (code >= 71 && code <= 77) return '雪';
  if (code >= 80 && code <= 82) return '雨';
  if (code >= 85 && code <= 86) return '雪';
  if (code >= 95) return '雷雨';
  return '—';
}

// 風向（度）→ 8方位
function compass8(deg) {
  if (deg == null || isNaN(deg)) return '';
  const i = Math.round(deg / 45) % 8;
  return COMPASS_8[i];
}

/* ============================================================
   4. スコア計算（要件定義書 §4）
   3時間分の最大降水量・平均湿度・最大気温などを集計し、
   100点満点で加減算する。
   ============================================================ */
function calcScore(weatherWindow) {
  const maxPrecip = Math.max(...weatherWindow.map((h) => h.precipitation || 0));
  const avgHumidity = avg(weatherWindow.map((h) => h.humidity));
  const hasRainCode = weatherWindow.some((h) => h.weatherCode >= 50);
  const avgTemp = avg(weatherWindow.map((h) => h.temp));
  const avgWind = avg(weatherWindow.map((h) => h.windSpeed));
  const avgSunshine = avg(weatherWindow.map((h) => h.sunshine || 0));

  const base = 100;
  let raw = base;
  const applied = [];

  if (maxPrecip > 0.5) {
    raw -= 60;
    applied.push({ label: `最大降水量 > 0.5mm ― ${maxPrecip.toFixed(1)}mm`, value: -60 });
  } else if (maxPrecip >= 0.1) {
    raw -= 30;
    applied.push({ label: `最大降水量 0.1〜0.5mm ― ${maxPrecip.toFixed(1)}mm`, value: -30 });
  }
  if (avgHumidity > 80) {
    raw -= 25;
    applied.push({ label: `平均湿度 > 80% ― ${Math.round(avgHumidity)}%`, value: -25 });
  }
  if (hasRainCode) {
    raw -= 20;
    applied.push({ label: '天気コードが雨・雪・霧（≧50）', value: -20 });
  }
  if (avgTemp < 10) {
    raw -= 15;
    applied.push({ label: `気温 < 10℃ ― ${avgTemp.toFixed(1)}℃`, value: -15 });
  }
  if (avgWind >= 5 && avgWind <= 25) {
    raw += 5;
    applied.push({ label: `適度な風（5〜25m/s）― ${avgWind.toFixed(1)}m/s`, value: 5 });
  }
  if (avgSunshine > 600) {
    raw += 10;
    applied.push({ label: `日照時間が十分（>600秒/h）― ${Math.round(avgSunshine).toLocaleString()}秒`, value: 10 });
  }

  const final = clamp(raw, 0, 100);
  const breakdown = { base, applied, final };
  if (raw !== final) {
    breakdown.subtotal = raw;
    breakdown.clamp = final - raw;
  }
  return { score: final, breakdown };
}

/* ============================================================
   5. ランク判定（要件定義書 §4）
   70+ : 適 / 40-69 : 注 / 0-39 : 否
   ============================================================ */
function determineRank(score) {
  if (score >= 70) return { rank: 'ok',   text: 'に適す', stamp: '適' };
  if (score >= 40) return { rank: 'warn', text: '注意',   stamp: '注' };
  return { rank: 'ng', text: '不適', stamp: '否' };
}

/* ============================================================
   6. 乾燥時間推定（要件定義書 §5 を時系列に拡張）
   dryFactor = tempFactor × humidityFactor × windFactor × sunshineFactor
   各時刻の dryFactor を 1時間ごとに累積し、乾燥率が 1.0 に達した
   時点の経過時間を採用。日没後（日照=0）や翌日の天気変化を反映する。
   ============================================================ */
function calcDryFactor(w) {
  const tempFactor      = clamp((w.temp - 5) / 20, 0.3, 1.5);
  const humidityFactor  = clamp((100 - w.humidity) / 50, 0.2, 1.3);
  const windFactor      = clamp(1 + w.windSpeed / 30, 0.8, 1.4);
  const sunshineFactor  = clamp(0.7 + (w.sunshine || 0) * 0.006, 0.5, 1.3);
  return tempFactor * humidityFactor * windFactor * sunshineFactor;
}

function simulateDryHours(hourlyWeather, baseHours) {
  if (!Array.isArray(hourlyWeather) || hourlyWeather.length === 0) return baseHours;

  let progress = 0;       // 0.0 ～ 1.0（1.0で乾燥完了）
  let elapsedHours = 0;

  for (const w of hourlyWeather) {
    if (progress >= 1) break;
    const factor = calcDryFactor(w);
    const ratePerHour = factor / baseHours;  // この時刻における1時間あたりの進捗
    if (ratePerHour <= 0) continue;

    const remaining = 1 - progress;
    const fraction = Math.min(1, remaining / ratePerHour);  // この時刻のうち何時間使うか

    progress += ratePerHour * fraction;
    elapsedHours += fraction;
  }

  // データ尽きても未完了 → 最終時刻の factor で外挿
  if (progress < 1) {
    const last = hourlyWeather[hourlyWeather.length - 1];
    const ratePerHour = calcDryFactor(last) / baseHours;
    if (ratePerHour > 0) {
      elapsedHours += (1 - progress) / ratePerHour;
    } else {
      elapsedHours += 24; // 安全側のフォールバック
    }
  }

  return Math.max(0.5, elapsedHours);
}

function calcDryTimes(hourlyWeather, now) {
  return CLOTHING.map((c, i) => {
    const hours = simulateDryHours(hourlyWeather, c.baseHours);
    return {
      idx: NUMERALS_KANJI[i],
      name: c.name,
      hours,
      finishAt: fmtFinishTime(now, hours),
    };
  });
}

/* ============================================================
   7. 花粉リスク推定（要件定義書 §3）
   ============================================================ */
function estimatePollen(currentWeather, regionProfile, month) {
  let level;
  if (regionProfile.pollenMonths.includes(month)) {
    level = 4; // 高
  } else if ([8, 9, 10].includes(month)) {
    level = 2; // 中
  } else {
    level = 0; // 低
  }

  // 気象補正
  if (currentWeather.weatherCode >= 50) level -= 1;        // 雨で花粉が落ちる
  if (currentWeather.windSpeed > 5)     level += 1;        // 風で飛びやすい
  // 地域補正（海沿い × 高湿度 でわずかに下げる: 0.5段階）
  if (regionProfile.humidCoast && currentWeather.humidity > 75) level -= 0.5;

  level = clamp(Math.round(level), 0, POLLEN_LEVELS.length - 1);
  return POLLEN_LEVELS[level];
}

/* ============================================================
   8. アドバイス生成（要件定義書 §6）
   ============================================================ */
function generateAdvice(weatherWindow, currentWeather, regionProfile, pollen, month) {
  const items = [];

  const maxPrecip = Math.max(...weatherWindow.map((h) => h.precipitation || 0));
  const avgHumidity = avg(weatherWindow.map((h) => h.humidity));
  const avgWind = avg(weatherWindow.map((h) => h.windSpeed));
  const avgSunshine = avg(weatherWindow.map((h) => h.sunshine || 0));

  // 気象系
  if (maxPrecip > 0.5) {
    items.push({ text: '3時間以内に雨が予想されます。外干しは避けましょう。' });
  } else if (maxPrecip >= 0.1) {
    items.push({ text: '小雨の可能性があります。雨宿りできる場所を確認して。' });
  }
  if (avgHumidity > 80) {
    items.push({ text: '湿度が高く乾きにくい状態です。乾燥時間が長めになります。' });
  }
  if (avgWind > 25) {
    items.push({ text: '強風です。洗濯物が飛ばされないよう注意してください。' });
  } else if (avgWind >= 5) {
    items.push({ text: '適度な風があり、乾燥が促進されます。' });
  }
  if (avgSunshine > 600) {
    items.push({ text: '日差しが強く、外干しに最適な条件です。' });
  }
  if (pollen === '高' || pollen === '非常に高') {
    items.push({ text: '花粉が多い時期です。花粉症の方は室内干しも検討してください。' });
  }

  // 地域特性系
  if (regionProfile.snowRisk && [12, 1, 2].includes(month) && currentWeather.temp < 3) {
    items.push({ text: '気温が非常に低く、干した洗濯物が凍る可能性があります。日中の暖かい時間帯を狙いましょう。', region: true });
  }
  if (regionProfile.humidCoast && currentWeather.humidity > 75) {
    items.push({ text: '海沿いの地域のため、潮風の湿気で乾きにくい場合があります。風通しの良い場所を選んで。', region: true });
  }
  if (regionProfile.group === 'okinawa') {
    items.push({ text: '年間を通じて湿度が高い地域です。風通しを重視した干し方がおすすめです。', region: true });
  }
  if (regionProfile.group === 'north' && month <= 5) {
    items.push({ text: '北海道は花粉シーズンが本州より遅めです。春先も花粉には注意しましょう。', region: true });
  }

  return items.map((it, i) => ({ ...it, mark: NUMERALS_KANJI[i] }));
}

/* ============================================================
   9. buildData: 生データ → 表示用データ
   ============================================================ */
function buildData(location, rawWeather, now) {
  const month = now.getMonth() + 1;
  const profile = REGION_PROFILE[location.prefecture] || REGION_PROFILE[DEFAULT_PREFECTURE];

  // 表示・スコア用：現在 〜 3時間後（4セル）の窓
  const displayWindow = rawWeather.hourly.slice(0, 4);
  const cur = rawWeather.current;

  const { score, breakdown } = calcScore(displayWindow);
  const rank = determineRank(score);
  const pollen = estimatePollen(cur, profile, month);
  const advice = generateAdvice(displayWindow, cur, profile, pollen, month);
  // 乾燥時間：時系列全体（48時間相当）を使い、日没後や翌日も加味
  const dryTimes = calcDryTimes(rawWeather.hourly, now);

  return {
    location,
    updatedAt: fmtTime(now),
    rank: rank.rank,
    rankText: rank.text,
    rankStamp: rank.stamp,
    weatherText: wmoToText(cur.weatherCode),
    score,
    weather: {
      temp: Math.round(cur.temp),
      apparentTemp: Math.round(cur.apparentTemp),
      humidity: Math.round(cur.humidity),
      windSpeed: Math.round(cur.windSpeed),
      windDir: compass8(cur.windDir),
      pop: Math.round(cur.pop),
      uv: Math.round(cur.uv),
      cloud: Math.round(cur.cloud),
      sunshineMin: Math.round((cur.sunshine || 0) / 60),
      pollen,
    },
    timeline: displayWindow.map((h) => ({
      time: h.time,
      weather: wmoToText(h.weatherCode),
      temp: Math.round(h.temp),
      pop: Math.round(h.pop),
      humidity: Math.round(h.humidity),
    })),
    advice,
    breakdown,
    dryTimes,
    isDryReference: rank.rank === 'ng',
  };
}

/* ============================================================
   10. DOM ヘルパー & レンダリング
   ============================================================ */
const $ = (id) => document.getElementById(id);

function setState(state) { document.body.dataset.state = state; }
function setRank(rank) { document.body.dataset.rank = rank; }

function renderHeader(d) {
  $('location').textContent = `${d.location.prefecture} ${d.location.city}`;
  $('updated-time').textContent = d.updatedAt;
}

function renderVerdict(d) {
  $('rank-text').textContent = d.rankText;
  $('rank-stamp').textContent = d.rankStamp;
  $('score').textContent = d.score;
  $('weather-text').textContent = d.weatherText;
}

function renderAdvice(d) {
  $('advice').innerHTML = d.advice.map((a) => `
    <div class="v-advice-item${a.region ? ' v-advice-item--region' : ''}">
      <span class="mk">${a.mark}</span><span>${a.text}</span>
    </div>`).join('');
}

function renderBreakdown(d) {
  const b = d.breakdown;
  const totalsHtml = (b.subtotal !== undefined && b.clamp !== undefined) ? `
    <div class="bd-row bd-row--subtotal"><span class="bd-name">小計</span><span class="bd-val">${signed(b.subtotal)}</span></div>
    <div class="bd-row bd-row--clamp"><span class="bd-name">上限調整（100点超過分）</span><span class="bd-val">${signed(b.clamp)}</span></div>` : '';

  $('breakdown-body').innerHTML = `
    <h4 class="bd-h4">基本点</h4>
    <div class="bd-row"><span class="bd-name">外干し基本点</span><span class="bd-val">${signed(b.base)}</span></div>
    <h4 class="bd-h4">該当した補正</h4>
    ${b.applied.length === 0
      ? '<div class="bd-row"><span class="bd-name" style="color:var(--mute)">該当する補正なし</span><span class="bd-val">0</span></div>'
      : b.applied.map((row) => `
          <div class="bd-row bd-row--applied"><span class="bd-name">${row.label}</span><span class="bd-val">${signed(row.value)}</span></div>`).join('')}
    <div class="bd-totals">
      ${totalsHtml}
      <div class="bd-row bd-row--final"><span class="bd-name">最終スコア</span><span class="bd-val">${b.final}</span></div>
    </div>`;
}

function renderDryTimes(d) {
  $('dry-list').innerHTML = d.dryTimes.map((dt) => `
    <div class="dry-row">
      <span class="dry-num">${dt.idx}</span>
      <span>${dt.name}</span>
      <span><span class="dry-h">${dt.hours.toFixed(1)}</span><small>時間</small></span>
      <span class="dry-t">${dt.finishAt}</span>
    </div>`).join('');

  if (d.isDryReference) {
    $('dry-eyebrow').textContent = '乾燥所要時間（参考）';
    $('dry-note').textContent = '※ 外干し非推奨のため参考値です。素材・厚み・干し方によって異なります。室内干し・乾燥機の利用もご検討ください。';
  } else {
    $('dry-eyebrow').textContent = '乾燥所要時間';
    $('dry-note').textContent = '※ 素材・厚み・干し方によって異なります。あくまで目安としてご参照ください。';
  }
}

function renderMetrics(d) {
  const w = d.weather;
  $('metrics').innerHTML = `
    <div class="mt"><div class="mt-l">気 温</div><div class="mt-v">${w.temp}°<span class="mt-s">体感 ${w.apparentTemp}°</span></div></div>
    <div class="mt"><div class="mt-l">湿 度</div><div class="mt-v">${w.humidity}<span class="mt-s">%</span></div></div>
    <div class="mt"><div class="mt-l">風</div><div class="mt-v">${w.windSpeed}<span class="mt-s">m/s ${w.windDir}</span></div></div>
    <div class="mt"><div class="mt-l">降水確率</div><div class="mt-v">${w.pop}<span class="mt-s">%</span></div></div>
    <div class="mt"><div class="mt-l">紫外線</div><div class="mt-v">${w.uv}</div></div>
    <div class="mt"><div class="mt-l">雲 量</div><div class="mt-v">${w.cloud}<span class="mt-s">%</span></div></div>
    <div class="mt"><div class="mt-l">日 照</div><div class="mt-v">${w.sunshineMin}<span class="mt-s">分/h</span></div></div>
    <div class="mt"><div class="mt-l">花 粉</div><div class="mt-v">${w.pollen}</div></div>
    <p class="mt-note">※ 花粉は気象データと季節傾向から算出した推定値です。</p>`;
}

function renderTimeline(d) {
  $('timeline').innerHTML = d.timeline.map((t) => `
    <div class="tc">
      <div class="tc-t">${t.time}</div>
      <div class="tc-w">${t.weather}</div>
      <div class="tc-tm">${t.temp}°</div>
      <div class="tc-p">${t.pop}%</div>
      <div class="tc-h">湿${t.humidity}</div>
    </div>`).join('');
}

function signed(n) {
  if (n > 0) return `+${n}`;
  if (n < 0) return `−${Math.abs(n)}`;
  return `${n}`;
}

function render(d) {
  setRank(d.rank);
  renderHeader(d);
  renderVerdict(d);
  renderAdvice(d);
  renderBreakdown(d);
  renderDryTimes(d);
  renderMetrics(d);
  renderTimeline(d);
  setState('ready');
}

/* ============================================================
   11. API クライアント
   ============================================================ */

// 緯度経度を小数点1位で丸める。第三者APIに送る前に精度を粗くし、
// 約 11km 四方の格子に量子化することでプライバシーを保護する。
// Open-Meteo の気象格子（10km前後）と同等の粗さなのでスコアに影響しない。
// 都道府県は確実に維持され、市区町村は境界付近で隣接地に振れることがある。
function roundCoord(v) {
  return Math.round(v * 10) / 10;
}

// Geolocation API
function getCoords() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('このブラウザは位置情報に対応していません'));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => resolve({
        lat: roundCoord(pos.coords.latitude),
        lon: roundCoord(pos.coords.longitude),
      }),
      (err) => reject(err),
      { timeout: 12000, maximumAge: 5 * 60 * 1000, enableHighAccuracy: false }
    );
  });
}

// Nominatim 逆ジオコーディング（要件書 §1: 初回起動時に1回だけ）
async function reverseGeocode(lat, lon) {
  const url = `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json&accept-language=ja&zoom=10`;
  const res = await fetch(url, { headers: { 'Accept': 'application/json' } });
  if (!res.ok) throw new Error(`Nominatim ${res.status}`);
  const json = await res.json();
  const addr = json.address || {};

  const prefecture = addr.state || addr.province || DEFAULT_PREFECTURE;
  let city = addr.city || addr.town || addr.village || '';
  // city が prefecture と同一になるケース（東京都など）への対応
  if (city && city === prefecture) {
    city = addr.suburb || addr.city_district || addr.county || '';
  }
  return { prefecture, city };
}

// Open-Meteo 気象データ取得（風速単位は ms 明示・要件書 備考）
async function fetchWeather(lat, lon) {
  const params = new URLSearchParams({
    latitude: String(lat),
    longitude: String(lon),
    hourly: [
      'temperature_2m',
      'relative_humidity_2m',
      'precipitation_probability',
      'precipitation',
      'weather_code',
      'wind_speed_10m',
      'wind_direction_10m',
      'uv_index',
      'sunshine_duration',
      'cloud_cover',
      'apparent_temperature',
    ].join(','),
    wind_speed_unit: 'ms',
    timezone: 'Asia/Tokyo',
    forecast_days: '2',
  });
  const url = `https://api.open-meteo.com/v1/forecast?${params}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Open-Meteo ${res.status}`);
  return res.json();
}

/* ============================================================
   12. Open-Meteo レスポンス → rawWeather 形式に変換
   ============================================================ */
function mapOpenMeteo(json, now) {
  const h = json.hourly;
  if (!h || !Array.isArray(h.time)) {
    throw new Error('気象データの形式が想定と異なります');
  }

  // 現在時刻に最も近い hourly インデックスを探す
  const targetMs = now.getTime();
  let curIdx = 0;
  let minDiff = Infinity;
  for (let i = 0; i < h.time.length; i++) {
    const t = new Date(h.time[i]).getTime();
    const diff = Math.abs(t - targetMs);
    if (diff < minDiff) {
      minDiff = diff;
      curIdx = i;
    }
  }

  // 現在以降の全 hourly（48時間相当）を保持。
  // 表示・スコア計算は buildData 側で先頭4セルに切り出す。
  // 乾燥時間計算では日没後・翌日も加味するため全件を使う。
  const hourly = [];
  for (let idx = curIdx; idx < h.time.length; idx++) {
    hourly.push({
      time: fmtTime(new Date(h.time[idx])),
      temp: h.temperature_2m[idx] ?? 0,
      humidity: h.relative_humidity_2m[idx] ?? 0,
      pop: h.precipitation_probability?.[idx] ?? 0,
      precipitation: h.precipitation?.[idx] ?? 0,
      weatherCode: h.weather_code?.[idx] ?? 0,
      windSpeed: h.wind_speed_10m?.[idx] ?? 0,
      windDir: h.wind_direction_10m?.[idx] ?? 0,
      uv: h.uv_index?.[idx] ?? 0,
      sunshine: h.sunshine_duration?.[idx] ?? 0,
      cloud: h.cloud_cover?.[idx] ?? 0,
    });
  }

  if (hourly.length === 0) {
    throw new Error('気象データに有効な時刻が含まれていません');
  }

  return {
    current: {
      ...hourly[0],
      apparentTemp: h.apparent_temperature?.[curIdx] ?? hourly[0].temp,
    },
    hourly,
  };
}

/* ============================================================
   13. 状態管理ヘルパー
   ============================================================ */
function setLoadingText(text) { $('loading-text').textContent = text; }
function showError(message) {
  $('error-text').textContent = message;
  setState('error');
}

/* ============================================================
   14. ブートストラップ
   - 初回: Geolocation → Nominatim → Open-Meteo
   - 更新ボタン: 位置情報はキャッシュし Open-Meteo のみ再取得
     （要件書 §1: Nominatim は初回起動時に1回だけ）
   ============================================================ */
let cachedCoords = null;
let cachedLocation = null;

async function bootstrap() {
  setState('loading');

  // 1. 位置情報（Geolocation）
  if (!cachedCoords) {
    setLoadingText('位置情報を取得中...');
    try {
      cachedCoords = await getCoords();
    } catch (err) {
      console.warn('位置情報取得に失敗。東京都新宿区にフォールバック:', err);
      cachedCoords = { lat: 35.7, lon: 139.7 };
      cachedLocation = { prefecture: '東京都', city: '新宿区' };
    }
  }

  // 2. 逆ジオコーディング（Nominatim）
  if (!cachedLocation) {
    setLoadingText('都道府県を特定中...');
    try {
      cachedLocation = await reverseGeocode(cachedCoords.lat, cachedCoords.lon);
    } catch (err) {
      console.warn('逆ジオコーディング失敗。東京都デフォルト:', err);
      cachedLocation = { prefecture: '東京都', city: '' };
    }
  }

  // 3. 気象データ取得（Open-Meteo）
  setLoadingText('天気データを取得中...');
  let rawWeather;
  try {
    const json = await fetchWeather(cachedCoords.lat, cachedCoords.lon);
    rawWeather = mapOpenMeteo(json, new Date());
  } catch (err) {
    console.error('気象データ取得失敗:', err);
    showError(`気象データを取得できませんでした。${err.message ? `（${err.message}）` : ''}`);
    return;
  }

  // 4. データ変換 → 描画
  const data = buildData(cachedLocation, rawWeather, new Date());
  render(data);
}

/* ============================================================
   15. 初期化 & イベント
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  bootstrap();
  $('refresh').addEventListener('click', bootstrap);
  $('error-retry').addEventListener('click', bootstrap);
});
