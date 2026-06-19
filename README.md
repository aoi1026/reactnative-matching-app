<div align="center">

# 🏥 ケアマッチ (CareMatch)

### 介護施設マッチング & 介護人材求人 モバイルアプリ

**要介護者・ご家族と介護施設をつなぐ「施設マッチング」**と、
**介護人材向けの「求人サービス」**を、ひとつのアプリで提供する React Native アプリです。

<br/>

![Expo](https://img.shields.io/badge/Expo-SDK%2052-000020?style=flat&logo=expo&logoColor=white)
![React Native](https://img.shields.io/badge/React%20Native-0.76-61DAFB?style=flat&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?style=flat&logo=typescript&logoColor=white)
![expo-router](https://img.shields.io/badge/expo--router-v4-1B1F23?style=flat)
![typecheck](https://img.shields.io/badge/tsc-0%20errors-success?style=flat)
![expo--doctor](https://img.shields.io/badge/expo--doctor-18%2F18%20passed-success?style=flat)

<br/>

<img src="docs/screenshots/02-home.png" width="240" alt="ホーム" />
&nbsp;&nbsp;
<img src="docs/screenshots/05-matching-result.png" width="240" alt="マッチング診断結果" />
&nbsp;&nbsp;
<img src="docs/screenshots/06-facility-detail.png" width="240" alt="施設詳細" />

</div>

---

## 📖 概要

介護系サービスを展開する企業向けに想定したモバイルアプリです。生産性の高い **Expo + expo-router + TypeScript** 構成を採用し、**高齢者・ご家族にも使いやすい UI/UX とアクセシビリティ**を最優先に設計しています。

アプリは大きく2つのサービスで構成されます。

| サービス | 対象ユーザー | 提供価値 |
|----------|--------------|----------|
| 🏠 **施設マッチング** | 要介護者・ご家族 | 条件に合う介護施設をAI診断・検索し、見学/空室を問い合わせ |
| 💼 **求人サービス** | 介護人材（求職者） | 資格・希望に合った介護のお仕事を検索・応募 |

---

## 📱 スクリーンショット

<table>
  <tr>
    <td align="center"><img src="docs/screenshots/01-onboarding.png" width="200"/><br/><b>オンボーディング</b><br/><sub>3画面スワイプ導入</sub></td>
    <td align="center"><img src="docs/screenshots/02-home.png" width="200"/><br/><b>ホーム</b><br/><sub>診断CTA・注目施設・新着求人</sub></td>
    <td align="center"><img src="docs/screenshots/03-matching-step1.png" width="200"/><br/><b>マッチング診断 ①</b><br/><sub>要介護度を選択</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/04-matching-step4.png" width="200"/><br/><b>マッチング診断 ④</b><br/><sub>重視点を複数選択</sub></td>
    <td align="center"><img src="docs/screenshots/05-matching-result.png" width="200"/><br/><b>診断結果</b><br/><sub>マッチ度スコア＋理由</sub></td>
    <td align="center"><img src="docs/screenshots/06-facility-detail.png" width="200"/><br/><b>施設詳細</b><br/><sub>費用・設備・口コミ・問い合わせ</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/07-facilities.png" width="200"/><br/><b>施設をさがす</b><br/><sub>検索・フィルタ・並び替え</sub></td>
    <td align="center"><img src="docs/screenshots/08-jobs.png" width="200"/><br/><b>求人をさがす</b><br/><sub>職種・雇用形態フィルタ</sub></td>
    <td align="center"><img src="docs/screenshots/09-job-detail.png" width="200"/><br/><b>求人詳細</b><br/><sub>給与・要項・待遇・応募</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/11-favorites.png" width="200"/><br/><b>お気に入り</b><br/><sub>施設・求人を保存して比較</sub></td>
    <td align="center"><img src="docs/screenshots/10-profile.png" width="200"/><br/><b>マイページ</b><br/><sub>利用状況・各種設定</sub></td>
    <td align="center"><sub>※ 画面は実機（Web ビルド）から<br/>キャプチャした実際のスクリーンショットです</sub></td>
  </tr>
</table>

---

## ✨ 主な機能

### 🏠 施設マッチング
- **AIマッチング診断** — 5つの質問（要介護度・エリア・予算・重視点・施設タイプ）に答えると、重み付けスコアリングで最適な施設をランキング表示。各施設に **マッチ度（0–100%）** と **おすすめ理由** を提示
- **施設検索** — 施設名/エリア/特徴のフリーワード検索 ＋ 施設種別フィルタ ＋ 並び替え（おすすめ / 料金が安い / 評価が高い）
- **施設詳細** — 月額費用・入居一時金・空室状況・サービス設備・受け入れ可能な要介護度（◯/✕一覧）・口コミ評価・基本情報。**見学/空室の問い合わせ**と電話導線を固定フッターに常設
- **お気に入り登録** — カード上のハートからワンタップ保存

### 💼 求人サービス
- **求人検索** — 職種（介護職員・看護師・ケアマネ 等）と雇用形態（正社員・パート 等）でフィルタ ＋ フリーワード検索。**注目求人を優先表示**
- **求人詳細** — 給与（月給/時給）・仕事内容・募集要項・応募資格・待遇福利厚生。**ワンタップ応募**

### 🧩 共通
- **オンボーディング** — サービス価値を伝える3画面のスワイプ導入
- **お気に入り** — 施設・求人をタブ切り替えで一覧・比較
- **マイページ** — 利用状況サマリ（お気に入り / 問い合わせ / 応募の件数）と各種設定メニュー

---

## 🏗 技術スタック

| 領域 | 採用技術 |
|------|----------|
| フレームワーク | **Expo SDK 52** / React Native 0.76 |
| 言語 | **TypeScript**（strict） |
| ナビゲーション | **expo-router v4**（ファイルベースルーティング・型付きルート） |
| 状態管理 | React Context + hooks（`src/store/AppStore.tsx`） |
| UI 基盤 | 自作デザインシステム（`src/theme`）＋ 再利用コンポーネント群 |
| その他 | expo-linear-gradient / expo-haptics / @expo/vector-icons / react-native-safe-area-context |

---

## 📁 ディレクトリ構成

```
matching-jon/
├─ app/                       # expo-router の画面（ファイルベースルーティング）
│  ├─ _layout.tsx             # ルートスタック ＋ AppStoreProvider
│  ├─ index.tsx               # エントリ（→ onboarding へリダイレクト）
│  ├─ onboarding.tsx          # オンボーディング
│  ├─ (tabs)/                 # ボトムタブ（5タブ）
│  │  ├─ _layout.tsx
│  │  ├─ index.tsx            # ホーム
│  │  ├─ facilities.tsx       # 施設をさがす
│  │  ├─ jobs.tsx             # 求人をさがす
│  │  ├─ favorites.tsx        # お気に入り
│  │  └─ profile.tsx          # マイページ
│  ├─ facility/[id].tsx       # 施設詳細
│  ├─ job/[id].tsx            # 求人詳細
│  └─ matching/               # マッチング診断フロー
│     ├─ _layout.tsx
│     ├─ index.tsx            # 質問ステッパー（5ステップ）
│     └─ result.tsx           # 診断結果
│
├─ src/
│  ├─ theme/                  # デザイントークン（色・余白・角丸・タイポ・影）
│  ├─ components/             # 再利用UIコンポーネント（14種）
│  ├─ data/                   # ドメイン型 ＆ モックデータ（施設/求人/設問）
│  ├─ store/                  # アプリ状態（お気に入り・問い合わせ・応募・診断）
│  └─ utils/                  # フォーマッタ ＆ マッチングスコアリング
│
├─ assets/                    # アプリアイコン・スプラッシュ
├─ scripts/generate-assets.js # ブランドカラーのプレースホルダー画像生成（依存なし）
└─ docs/screenshots/          # README 用スクリーンショット
```

---

## 🚀 セットアップ & 起動

```bash
# 1. 依存インストール
npm install

# 2. 開発サーバー起動（表示されたQRコードを Expo Go アプリで読み取り）
npm start

# プラットフォーム別の起動
npm run ios       # iOS シミュレータ
npm run android   # Android エミュレータ
npm run web       # ブラウザ

# 型チェック
npm run typecheck
```

> 💡 プレースホルダーのアプリアイコン/スプラッシュは `node scripts/generate-assets.js` で再生成できます（実運用ではデザイン画像に差し替えてください）。

---

## 🧠 マッチングロジック

`src/utils/matching.ts` に診断のスコアリングを実装。各観点を重み付けして **0–100 のマッチ度**と「おすすめ理由」を算出し、降順に並べて提示します。

| 観点 | 重み | 判定内容 |
|------|:----:|----------|
| 要介護度の受け入れ可否 | **35** | 施設の受け入れ範囲に該当するか |
| エリアの一致 | **25** | 希望都道府県と一致するか |
| 予算（月額上限）の適合 | **20** | 月額下限/上限が予算内か（部分点あり） |
| 重視するサービスの一致 | **15** | 選択タグの一致率に比例 |
| 施設種別の希望一致 | **5** | 希望タイプと一致するか |
| 評価によるタイブレーク | **+α** | 高評価の施設をわずかに優遇 |

```ts
// 例: 要介護3・東京都・月25万円以内・「24時間看護/機能訓練/医療連携」重視
// → 「特養 みどりの杜」がマッチ度 96% で1位、理由を添えて表示
```

---

## 🧩 主要コンポーネント（`src/components`）

| コンポーネント | 役割 |
|----------------|------|
| `Button` | バリアント/サイズ/アイコン/触覚フィードバック対応の汎用ボタン |
| `FacilityCard` / `JobCard` | 施設・求人の一覧カード（お気に入り・マッチ度バッジ対応） |
| `OptionCard` | 診断のラジオ/チェックボックス選択カード |
| `FilterChips` | 横スクロールの絞り込みチップ |
| `SearchBar` | クリア機能付き検索入力 |
| `ProgressBar` | 診断ステップの進捗表示 |
| `Tag` / `Rating` / `InfoRow` / `EmptyState` / `SectionHeader` / `Screen` | 表示用プリミティブ |

---

## 🎨 UI/UX で配慮した点

- **アクセシビリティ** — 大きめのタップ領域（最低44pt）、高コントラスト、`accessibilityRole` / `accessibilityLabel` / `accessibilityState` を全インタラクションに付与
- **読みやすさ** — 高齢者・ご家族の利用を想定し、本文は十分な行間・文字サイズ
- **触覚フィードバック** — ボタン・選択操作に Haptics を付与
- **安心感のあるデザイン** — 落ち着いたティール × ウォームアクセントのブランドカラー、やわらかい影と角丸で統一
- **一貫したデザイントークン** — 色・余白・タイポ・影をすべて `src/theme` に集約し、画面間でブレない設計

---

## 🔌 実運用に向けた拡張ポイント

現状はフロントエンド完結のデモ（モックデータ・インメモリ状態）です。次の差し替えで本番化できます。

- `src/data/*` のモック → REST/GraphQL API クライアント
- `src/store/AppStore.tsx` → 永続化（AsyncStorage / SecureStore）＋ サーバ同期
- 認証（サインイン/サインアップ）、問い合わせ・応募の実送信
- プッシュ通知（expo-notifications）、地図表示（react-native-maps）、画像アップロード、チャット相談

---

## ✅ 品質チェック（検証済み）

| チェック | 結果 |
|----------|------|
| `tsc --noEmit`（型チェック） | ✅ エラー 0 |
| `npx expo-doctor` | ✅ 18/18 checks passed |
| `npx expo export`（Metro バンドル） | ✅ 成功（全ルート・全 import の解決を確認） |
| 実機（Web ビルド）動作確認 | ✅ 全画面・診断フローの動作をスクリーンショットで確認 |

---

## ©️ 著作権 / Copyright

本プロジェクトの著作権は **aoi-webstudio** に帰属します。

> © 2026 **aoi-webstudio**. All rights reserved.
> This project and its source code are the exclusive property of aoi-webstudio.
> Unauthorized copying, distribution, or use is prohibited.

---

<div align="center">
<sub>Built with ❤️ using Expo + React Native + TypeScript</sub><br/>
<sub>© 2026 aoi-webstudio — All rights reserved.</sub>
</div>
