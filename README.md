# Lanvisor — 外干し判定 Web アプリ

ブラウザを開いた瞬間に、現在地の気象データから「今日、外干しが適しているか」を判定します。
位置情報の許可ダイアログ以外、ユーザー入力は不要です。

**公開URL**: https://kuruki-alt.github.io/lanvisor/

## 機能

- 位置情報から都道府県・市区町村を自動特定
- スコア（0〜100点）と判定（適 / 注 / 否）を朱印・墨印で表示
- 衣類6種類の乾燥完了時刻を**時系列シミュレーション**で推定（日没後・翌日の天気変化を反映）
- 花粉リスクを地域プロファイル＋気象から6段階で推定
- 気象系・地域特性系のアドバイス自動生成（海沿い湿気・凍結注意・沖縄/北海道）
- スコアの内訳を折り畳みで表示（要件書のロジックに沿った加減点を可視化）

## 技術スタック

| 項目 | 採用 |
|---|---|
| フレームワーク | なし（Vanilla HTML / CSS / JavaScript） |
| 日本語フォント | [Shippori Mincho](https://fonts.google.com/specimen/Shippori+Mincho)（Google Fonts CDN） |
| 気象データ | [Open-Meteo](https://open-meteo.com/)（無料・無認証） |
| 逆ジオコーディング | [Nominatim / OpenStreetMap](https://nominatim.openstreetmap.org/)（無料・無認証） |
| 位置情報 | ブラウザ標準 `navigator.geolocation` |
| ホスティング | GitHub Pages（main ブランチ直デプロイ） |

## ローカル起動

`navigator.geolocation` は `file://` プロトコルだとブロックされるため、ローカル HTTP サーバ経由で開きます。

```bash
python3 -m http.server 8765
open http://localhost:8765/
```

## ファイル構成

```
lanvisor/
├── index.html                       # メイン画面
├── style.css                        # Mokuhanga デザインスタイル
├── app.js                           # API連携・判定ロジック・レンダリング
├── icon.png                         # アプリロゴ／favicon
├── .nojekyll                        # GitHub Pages の Jekyll 処理を無効化
├── docs/
│   └── requirements-definition.md   # 要件定義書
└── wireframes/
    ├── designs/                     # デザイン10案比較
    ├── sticker-variants/            # Sticker on Cork ベース 10案
    └── mokuhanga/                   # 採用デザイン3パターン（適 / 注 / 否）
```

## デザインの方針

「LLM 生成物っぽさ」を排除するため、絵文字（チェックマーク・気象アイコン）は使用せず、判定は朱印・墨印の漢字一文字（適／注／否）で表現しています。気象アイコンも漢字（晴／曇／雨）と細い線画で統一。日本語フォントは Shippori Mincho に一本化。

## ロジックの要点（要件書より）

### スコア計算

ベース 100 点から要件書 §4 の加減算を適用し、0〜100 にクランプ。

### 乾燥時間の時系列シミュレーション

旧仕様の「現在の気象 1 点で線形換算」ではなく、48 時間相当のデータを 1 時間ごとに参照し、`(dryFactor / 基準時間)` を進捗速度として累積。進捗 1.0 到達までの実時間を採用するため、日没後（日照0秒で sunshineFactor 低下）や翌日の天気変化が自動的に反映されます。詳細は `docs/requirements-definition.md` §5。

## ライセンス

未定。
