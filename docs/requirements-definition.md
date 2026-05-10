# 外干し判定Webアプリ 要件定義書

## 概要

洗濯物の外干しに適しているかどうかをリアルタイムで判定するWebアプリ。
アプリを開いた時刻を起点として、現在〜約3時間後までの気象データをもとに判定・情報提供を行う。
ユーザーによる入力操作は一切不要。ブラウザの位置情報から都道府県を自動特定し、
地域の気候特性に応じて表示内容を変化させる。

---

## 機能要件

### 1. 位置情報の取得と都道府県の特定

#### 位置情報の自動取得

- ブラウザの `Geolocation API` を使用して現在地（緯度・経度）を自動取得する
- ユーザーによる手動入力は一切不要とする（位置情報の許可ダイアログのみ許容）
- 取得できない場合はエラーメッセージを表示し、デフォルト地点（東京都）にフォールバックする

#### 都道府県の特定（逆ジオコーディング）

取得した緯度・経度から都道府県を特定し、表示内容を地域に応じて最適化する。

**使用API**: [Nominatim（OpenStreetMap）](https://nominatim.openstreetmap.org/reverse)

```
GET https://nominatim.openstreetmap.org/reverse
  ?lat={緯度}
  &lon={経度}
  &format=json
  &accept-language=ja
```

レスポンスの `address.state` から都道府県名を取得する。
市区町村は `address.city` または `address.town` または `address.village` を優先順で使用する。

#### 都道府県に応じた表示の変化

| 要素 | 変化内容 |
|---|---|
| ヘッダー地名表示 | 「📍 東京都 新宿区」のように都道府県＋市区町村を表示 |
| 花粉リスク | 都道府県ごとの花粉シーズン・強度を地域プロファイルで補正 |
| 地域特性アドバイス | 積雪リスク・海沿い湿気など、地域特性に応じた注意文を動的に表示 |

#### 都道府県別・地域プロファイルの定義

以下のマッピングをJSオブジェクトとして実装に含める。

```js
const REGION_PROFILE = {
  // 北海道・東北
  "北海道":   { group: "north",   pollenMonths: [4,5],   snowRisk: true,  humidCoast: false },
  "青森県":   { group: "tohoku",  pollenMonths: [4,5],   snowRisk: true,  humidCoast: false },
  "岩手県":   { group: "tohoku",  pollenMonths: [4,5],   snowRisk: true,  humidCoast: false },
  "宮城県":   { group: "tohoku",  pollenMonths: [3,4,5], snowRisk: false, humidCoast: true  },
  "秋田県":   { group: "tohoku",  pollenMonths: [4,5],   snowRisk: true,  humidCoast: false },
  "山形県":   { group: "tohoku",  pollenMonths: [4,5],   snowRisk: true,  humidCoast: false },
  "福島県":   { group: "tohoku",  pollenMonths: [3,4,5], snowRisk: false, humidCoast: false },
  // 関東
  "茨城県":   { group: "kanto",   pollenMonths: [2,3,4], snowRisk: false, humidCoast: true  },
  "栃木県":   { group: "kanto",   pollenMonths: [2,3,4], snowRisk: false, humidCoast: false },
  "群馬県":   { group: "kanto",   pollenMonths: [2,3,4], snowRisk: false, humidCoast: false },
  "埼玉県":   { group: "kanto",   pollenMonths: [2,3,4], snowRisk: false, humidCoast: false },
  "千葉県":   { group: "kanto",   pollenMonths: [2,3,4], snowRisk: false, humidCoast: true  },
  "東京都":   { group: "kanto",   pollenMonths: [2,3,4], snowRisk: false, humidCoast: false },
  "神奈川県": { group: "kanto",   pollenMonths: [2,3,4], snowRisk: false, humidCoast: true  },
  // 中部
  "新潟県":   { group: "chubu",   pollenMonths: [3,4,5], snowRisk: true,  humidCoast: true  },
  "富山県":   { group: "chubu",   pollenMonths: [3,4,5], snowRisk: true,  humidCoast: true  },
  "石川県":   { group: "chubu",   pollenMonths: [3,4,5], snowRisk: true,  humidCoast: true  },
  "福井県":   { group: "chubu",   pollenMonths: [3,4,5], snowRisk: false, humidCoast: true  },
  "山梨県":   { group: "chubu",   pollenMonths: [2,3,4], snowRisk: false, humidCoast: false },
  "長野県":   { group: "chubu",   pollenMonths: [3,4,5], snowRisk: true,  humidCoast: false },
  "岐阜県":   { group: "chubu",   pollenMonths: [2,3,4], snowRisk: false, humidCoast: false },
  "静岡県":   { group: "chubu",   pollenMonths: [2,3,4], snowRisk: false, humidCoast: true  },
  "愛知県":   { group: "chubu",   pollenMonths: [2,3,4], snowRisk: false, humidCoast: true  },
  // 近畿
  "三重県":   { group: "kinki",   pollenMonths: [2,3,4], snowRisk: false, humidCoast: true  },
  "滋賀県":   { group: "kinki",   pollenMonths: [2,3,4], snowRisk: false, humidCoast: false },
  "京都府":   { group: "kinki",   pollenMonths: [2,3,4], snowRisk: false, humidCoast: false },
  "大阪府":   { group: "kinki",   pollenMonths: [2,3,4], snowRisk: false, humidCoast: true  },
  "兵庫県":   { group: "kinki",   pollenMonths: [2,3,4], snowRisk: false, humidCoast: true  },
  "奈良県":   { group: "kinki",   pollenMonths: [2,3,4], snowRisk: false, humidCoast: false },
  "和歌山県": { group: "kinki",   pollenMonths: [2,3,4], snowRisk: false, humidCoast: true  },
  // 中国・四国
  "鳥取県":   { group: "chugoku", pollenMonths: [3,4,5], snowRisk: true,  humidCoast: true  },
  "島根県":   { group: "chugoku", pollenMonths: [3,4,5], snowRisk: true,  humidCoast: true  },
  "岡山県":   { group: "chugoku", pollenMonths: [2,3,4], snowRisk: false, humidCoast: false },
  "広島県":   { group: "chugoku", pollenMonths: [2,3,4], snowRisk: false, humidCoast: true  },
  "山口県":   { group: "chugoku", pollenMonths: [2,3,4], snowRisk: false, humidCoast: true  },
  "徳島県":   { group: "shikoku", pollenMonths: [2,3,4], snowRisk: false, humidCoast: true  },
  "香川県":   { group: "shikoku", pollenMonths: [2,3,4], snowRisk: false, humidCoast: true  },
  "愛媛県":   { group: "shikoku", pollenMonths: [2,3,4], snowRisk: false, humidCoast: true  },
  "高知県":   { group: "shikoku", pollenMonths: [2,3,4], snowRisk: false, humidCoast: true  },
  // 九州・沖縄
  "福岡県":   { group: "kyushu",  pollenMonths: [2,3,4], snowRisk: false, humidCoast: true  },
  "佐賀県":   { group: "kyushu",  pollenMonths: [2,3,4], snowRisk: false, humidCoast: true  },
  "長崎県":   { group: "kyushu",  pollenMonths: [2,3,4], snowRisk: false, humidCoast: true  },
  "熊本県":   { group: "kyushu",  pollenMonths: [2,3,4], snowRisk: false, humidCoast: false },
  "大分県":   { group: "kyushu",  pollenMonths: [2,3,4], snowRisk: false, humidCoast: true  },
  "宮崎県":   { group: "kyushu",  pollenMonths: [2,3,4], snowRisk: false, humidCoast: true  },
  "鹿児島県": { group: "kyushu",  pollenMonths: [2,3,4], snowRisk: false, humidCoast: true  },
  "沖縄県":   { group: "okinawa", pollenMonths: [],       snowRisk: false, humidCoast: true  },
};
```

**フラグの用途**

| フラグ | 説明 |
|---|---|
| `pollenMonths` | 花粉ピーク月のリスト。現在月が含まれる場合、花粉ベーススコアを「高」にする |
| `snowRisk` | `true` の場合、冬季（12〜2月）かつ気温 < 3℃ で「凍結注意」アラートを表示 |
| `humidCoast` | `true` の場合、湿度 > 75% 時に「潮風・海沿い湿気注意」アドバイスを表示 |
| `group` | 地域グループ識別子。グループ固有のアドバイス表示に使用 |

都道府県が特定できなかった場合は、東京都のプロファイルをデフォルトとして使用する。

---

### 2. 気象データの取得

**APIについて**

- [Open-Meteo](https://open-meteo.com/) を使用する（無料・APIキー不要）
- エンドポイント: `https://api.open-meteo.com/v1/forecast`
- アプリを開いた時刻を起点とし、現在〜3時間後のデータを取得・表示する

**取得する気象パラメータ（hourlyで取得）**

| パラメータ | 説明 |
|---|---|
| `temperature_2m` | 気温（℃） |
| `relative_humidity_2m` | 相対湿度（%） |
| `precipitation_probability` | 降水確率（%） |
| `precipitation` | 降水量（mm） |
| `weather_code` | 天気コード（WMO） |
| `wind_speed_10m` | 風速（m/s） |
| `wind_direction_10m` | 風向（度） |
| `uv_index` | UVインデックス |
| `sunshine_duration` | 日照時間（秒/時間） |
| `cloud_cover` | 雲量（%） |
| `apparent_temperature` | 体感温度（℃） |

---

### 3. 花粉リスクの推定

花粉の公式リアルタイムAPIが国内では一般提供されていないため、地域プロファイルと気象データから推定スコアを算出する。

**推定ロジック（3ステップ）**

```
ステップ1: ベーススコアの決定
  地域プロファイルの pollenMonths に現在月が含まれる → ベーススコア「高」
  含まれないが 8〜10月（ブタクサ・イネ科シーズン）   → ベーススコア「中」
  それ以外                                           → ベーススコア「低」

ステップ2: 気象補正
  降水あり（weatherCode >= 50）→ スコアを1段階下げる（雨で花粉が落ちる）
  風速 > 5 m/s                → スコアを1段階上げる（花粉が飛びやすい）

ステップ3: 地域補正
  humidCoast=true かつ 湿度 > 75% → スコアをわずかに下げる（海沿いは湿度で花粉が落ちやすい）
```

**表示**

- 「低・やや低・中・やや高・高・非常に高」の6段階で表示
- 「※花粉情報は気象データと季節傾向から算出した推定値です」と必ず注記する

---

### 4. 外干し総合判定

#### 判定ロジック

100点満点のスコアを算出し、判定ランクを3段階で表示する。

**減点・加点ルール（3時間分の平均・最大値で算出）**

| 条件 | 点数変動 |
|---|---|
| 最大降水量 > 0.5mm | −60点 |
| 最大降水量 0.1〜0.5mm | −30点 |
| 平均湿度 > 80% | −25点 |
| 天気コードが雨・雪・霧（≥50） | −20点 |
| 気温 < 10℃ | −15点 |
| 風速 5〜25m/s（適度な風） | +5点 |
| 日照時間が十分（平均 > 600秒/時間） | +10点 |

**判定ランク**

| スコア | ランク | 表示色 |
|---|---|---|
| 70点以上 | ✅ 外干しOK | 緑 |
| 40〜69点 | ⚠️ 条件付きOK | 黄 |
| 39点以下 | ❌ 外干し非推奨 | 赤 |

---

### 5. 乾燥時間の推定

時系列の気象データを使い、衣類の種類ごとに「乾燥完了の推定時刻」を算出する。
現在の気象1点で線形換算するのではなく、1時間ごとの気象条件を順次評価して
進捗を累積するシミュレーション方式とする。これにより日没後（日照0秒で
sunshineFactor 低下）や翌日の天気変化も自然に反映される。

#### 乾燥係数の計算式（1時間ごとに評価）

```
dryFactor(t) = tempFactor(t) × humidityFactor(t) × windFactor(t) × sunshineFactor(t)

tempFactor     = clamp((気温 - 5) / 20, 0.3, 1.5)
humidityFactor = clamp((100 - 湿度) / 50, 0.2, 1.3)
windFactor     = clamp(1 + 風速 / 30, 0.8, 1.4)
sunshineFactor = clamp(0.7 + 日照時間秒 × 0.006, 0.5, 1.3)
```

#### 衣類ごとの基準乾燥時間

| 衣類 | 基準時間（好条件時） |
|---|---|
| Tシャツ・薄手 | 2時間 |
| 綿シャツ | 2.5時間 |
| タオル | 3時間 |
| シーツ | 4時間 |
| ジーンズ・厚手パンツ | 5時間 |
| ニット・セーター | 6時間 |

#### 時系列シミュレーションによる推定

Open-Meteo から取得した時系列データ（現在時刻 〜 48時間後）を 1 時間ごとに
参照し、「`dryFactor(t) / 基準時間`」を 1 時間あたりの進捗速度として累積する。
進捗が 1.0 に到達した時点の経過時間を推定乾燥時間とする。

```
進捗 = 0
経過時間 = 0
for 各時刻 t in [現在, 1時間後, 2時間後, ...]:
  ratePerHour = dryFactor(t) / 基準時間
  使用時間 = min(1, (1 - 進捗) / ratePerHour)
  進捗 += ratePerHour × 使用時間
  経過時間 += 使用時間
  if 進捗 >= 1.0: break

推定乾燥時間 = 経過時間
推定完了時刻 = 現在時刻 + 推定乾燥時間
```

このロジックにより、以下が自然に反映される。

- **日没後**: `sunshine_duration` が 0 となり sunshineFactor が下限近く（0.7）まで低下し、夜間の乾燥停滞が表現される
- **翌日**: 48 時間分のデータを順次消費するため、夜間に乾き切らない厚手衣類は翌日の好条件まで持ち越して計算される
- **天気変化**: 雨・曇りが含まれる時間帯は湿度上昇・日照低下を通じて進捗が鈍る

データが尽きても未完了の場合は最終時刻の dryFactor で外挿する。

- 最低乾燥時間は 0.5 時間とする
- 外干し非推奨の場合でも参考値として表示し、「（参考）」と明記する

---

### 6. 表示する情報一覧

#### ヘッダー
- 現在地名（都道府県＋市区町村）
- 最終更新時刻（例：「最終更新: 13:45」）
- 手動更新ボタン（リフレッシュ）

#### メインカード（判定結果）
- 判定ランク（アイコン・テキスト・色）
- 総合スコア（数値）
- 現在の天気アイコンと天気概況テキスト

#### 気象メトリクスカード（現在値）
- 気温・体感温度
- 湿度
- 風速・風向
- 降水確率
- UVインデックス
- 雲量
- 日照時間
- 花粉リスク（推定・6段階）

#### タイムライン（現在〜3時間後、1時間刻み）
- 時刻
- 天気アイコン
- 気温
- 降水確率
- 降水量
- 湿度

#### 乾燥時間カード（衣類ごと）
- 衣類名
- 推定乾燥時間（例：3.5時間）
- 推定完了時刻（例：14:30頃）

#### アドバイスアラート

気象データと地域プロファイルに応じて、以下を動的に生成して表示する。

**気象系（全地域共通）**

| 条件 | アドバイス例 |
|---|---|
| 降水量 > 0.5mm | 「3時間以内に雨が予想されます。外干しは避けましょう。」 |
| 降水量 0.1〜0.5mm | 「小雨の可能性があります。雨宿りできる場所を確認して。」 |
| 湿度 > 80% | 「湿度が高く乾きにくい状態です。乾燥時間が長めになります。」 |
| 風速 > 25m/s | 「強風です。洗濯物が飛ばされないよう注意してください。」 |
| 風速 5〜25m/s | 「適度な風があり、乾燥が促進されます。」 |
| 日照十分 | 「日差しが強く、外干しに最適な条件です。」 |
| 花粉リスク 高以上 | 「花粉が多い時期です。花粉症の方は室内干しも検討してください。」 |

**地域特性系（都道府県プロファイルに基づく）**

| 条件 | アドバイス例 |
|---|---|
| `snowRisk=true` かつ 12〜2月 かつ 気温 < 3℃ | 「気温が非常に低く、干した洗濯物が凍る可能性があります。日中の暖かい時間帯を狙いましょう。」 |
| `humidCoast=true` かつ 湿度 > 75% | 「海沿いの地域のため、潮風の湿気で乾きにくい場合があります。風通しの良い場所を選んで。」 |
| `group=okinawa` | 「年間を通じて湿度が高い地域です。風通しを重視した干し方がおすすめです。」 |
| `group=north` かつ 5月以前 | 「北海道は花粉シーズンが本州より遅めです。春先も花粉には注意しましょう。」 |

---

## 非機能要件

- **ユーザー入力なし**: アプリを開いた瞬間に自動で取得・判定・表示する（位置情報の許可ダイアログのみ許容）
- **レスポンシブ**: スマートフォン・タブレット・PCで見やすいレイアウト
- **ローディング表示**: 「位置情報を取得中...」「都道府県を特定中...」「天気データを取得中...」のようにステップを順番に表示する
- **エラーハンドリング**: 位置情報取得失敗・逆ジオコーディング失敗・API通信エラーそれぞれに対して分かりやすいメッセージを表示する
- **更新ボタン**: 手動で再取得できるリフレッシュボタンを設ける
- **取得時刻の表示**: 「最終更新: 13:45」のように取得日時を表示する

---

## 技術スタック

- **フレームワーク**: なし（Vanilla HTML / CSS / JavaScript のみで完結させる）
  - ※ React等を使う場合は Claude Code の判断に委ねる
- **外部API**:
  - Open-Meteo（天気データ・無料・無認証）
  - Nominatim / OpenStreetMap（逆ジオコーディング・無料・無認証）
- **位置情報**: ブラウザ標準 `navigator.geolocation`
- **外部ライブラリ**: 最小限（必要な場合のみ CDN 経由で読み込む）

---

## ファイル構成（推奨）

```
laundry-advisor/
├── index.html
├── style.css
└── app.js        // REGION_PROFILE 定義・API取得・判定ロジックをすべて含む
```

または単一ファイル構成（`index.html` 内に CSS・JS をまとめる）でも可。

---

## 備考・制約

- 花粉データはリアルタイムAPIがないため「推定値」として表示し、注意書きを必ず添える
- 乾燥時間はあくまで目安であり、素材・厚み・干し方によって異なることを注記する
- Open-Meteo の `sunshine_duration` は1時間あたりの秒数（0〜3600）で返るため、計算時に注意する
- 風速はOpen-Meteoがkm/hで返す場合があるため、`wind_speed_unit=ms` パラメータを明示的に指定すること
- Nominatim はリクエスト頻度制限（1リクエスト/秒）があるため、初回起動時に1回だけ呼び出す設計にすること
- 都道府県が特定できなかった場合は、東京都のプロファイルをデフォルトとして使用する
