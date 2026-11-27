ライブ楽曲回収トラッカー 5グループ公開準備版（2026-11-27）

このZIPは5つの独立したViteプロジェクトです。全体を1つのリポジトリにアップロードしないでください。
既存3グループのApp.tsxは前回海外・画像表示修正版と同一です。蓮ノ空・μ'sは追加監査版です。
蓮ノ空・μ'sの全個別タブ、全楽曲外部逆引き、実歌唱者監査は未完了です。完全網羅版とは表示しないでください。

1. 現在のGitHubファイルと参加記録をバックアップする。
2. 各trackerフォルダの中身を対応するリポジトリのルートへ配置（src/App.tsxはsrc内、public内の画像はpublic内、index.htmlとsocial-meta.mjsとvite.config.mjsはルート）。既存3グループは同じVercelプロジェクト・公開ドメインを維持する。
3. 既存プロジェクトのpackage.json、lockfile、main.tsx、独自のVite設定は確認のうえ維持可能。新規2グループは同梱のpackage.jsonとsrc/main.tsxを使用。Vite設定は重複させない。既存vite.config.ts/js等がある場合は新しいmjsに置換するか、既存設定へstatic-social-metaプラグインを統合する。既存の追加設定があれば統合を優先する。package.jsonを変更した場合はnpm installでlockfileを更新しコミットする。
4. VercelのSettings > Environment VariablesにSITE_URLを設定（Production、実際の公開URLのオリジン、例 https://example.vercel.app）。VercelのVERCEL_PROJECT_PRODUCTION_URLが利用可能なら自動取得するが、カスタムドメインを使う場合はSITE_URLを推奨。5グループそれぞれ別値。パス・#・クエリは含めない。
5. npm install / npm run build（出力dist）、npm run preview。VercelでmainをデプロイしReadyを確認する。実際の本番URLにアクセスして記録・4枚共有・バックアップを試す。
6. 公開ページのHTMLソースに絶対URLのog:image（og-image.png）とtwitter:image（social-icon.png）が入っているか、画像URLがログイン不要でHTTP 200かを確認する。X/noteで新しいリンクをプレビュー。キャッシュやサービス側の仕様で表示が遅れる場合がある。

ファビコン=ブラウザタブ、OGP=note等のリンクカード、twitter:card=summary（Xの小型カードを希望する設定）。サービス側が実際の表示を決定する。

検証範囲：TSXのトランスパイル、ChromiumでReact 18.2.0の画面操作（本番依存関係18.3.1とは異なる）、Storage・OS共有のモック、静的HTML変換。Vite依存関係のインストールやnpm run build、Vercelへのデプロイ、実機・実X/note投稿は行えていない。
audit/のCSVとJSONに追加・保留・残存監査状況を記録。外部逆引き欄は部分照合を含む。キャラクター編成と実歌唱者は別であり、収録バーチャル音声は生歌唱としない。
