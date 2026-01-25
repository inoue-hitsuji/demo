# Mermaid完全ガイド - js2mermaid と可視化方法

## 概要

このガイドでは、JavaScriptファイルからMermaid形式のコールグラフやクラス図を生成する方法と、生成されたMermaidファイルを可視化する方法を説明します。

**主な内容:**
- `js2mermaid` のインストールと実行方法
- VS Code拡張機能での可視化
- Mermaid CLIでの画像変換
- トラブルシューティング

---

## パート1: js2mermaid のインストールと実行

### 1. パッケージのインストール

```bash
npm install --save-dev js2mermaid
```

または、`package.json` に直接追加：

```json
{
  "devDependencies": {
    "js2mermaid": "^0.9.2"
  }
}
```

その後、`npm install` を実行。

### 2. 不足している依存関係のインストール

**重要**: `js2mermaid` の `package.json` に依存関係が不完全に定義されているため、以下のパッケージを手動でインストールする必要があります：

```bash
npm install debug optionator glob
```

または、`package.json` に追加：

```json
{
  "dependencies": {
    "debug": "^4.4.3",
    "glob": "^13.0.0",
    "optionator": "^0.9.4"
  }
}
```

### 3. インストール確認

```bash
npx js2mermaid --help
```

正常に動作すれば、ヘルプが表示されます。

### 4. 実行手順

#### 基本的な使い方

**標準出力に表示する場合:**
```bash
npx js2mermaid --format call-graph app.js
```

**ファイルに保存する場合:**
```bash
npx js2mermaid --format call-graph app.js > call-graph.mmd
```

#### コマンドオプション

- `--format`: 出力形式を指定
  - `call-graph`: コールグラフ（デフォルト）
  - `class-diagram`: クラス図
- `--debug`: デバッグ情報を出力
- `-h, --help`: ヘルプ情報を表示

#### 使用例

**コールグラフを生成:**
```bash
# 単一ファイル
npx js2mermaid app.js > call-graph.mmd

# 複数ファイル
npx js2mermaid app.js utils.js > call-graph.mmd

# ディレクトリ全体
npx js2mermaid src/ > call-graph.mmd
```

**クラス図を生成:**
```bash
npx js2mermaid --format class-diagram app.js > class-diagram.mmd
```

### 5. セキュリティ確認

インストール後、セキュリティ監査を実行することを推奨します：

```bash
npm audit
```

既知の脆弱性がないか確認できます。

---

## パート2: Mermaidファイルの可視化

生成された `.mmd` ファイルを可視化する方法を説明します。

### 方法1: VS Code拡張機能 - Mermaid Chart（推奨・動作確認済み）

#### Mermaid Chart 拡張機能について

**Mermaid Chart** は、VS CodeでMermaidファイルを可視化する拡張機能です。`.mmd` ファイルを直接開いてプレビューできるため、`call-graph.mmd` の可視化に最適です。

#### インストール手順

1. VS Codeを開く
2. 左サイドバーの拡張機能アイコン（四角が4つ並んだアイコン）をクリック
3. 検索ボックスに「Mermaid Chart」と入力
4. **Mermaid Chart** 拡張機能を選択して「インストール」をクリック
   - 拡張機能ID: `tomoyukim.vscode-mermaid-editor` または類似のもの
   - 検索結果に複数ある場合は、評価やダウンロード数が多いものを選択

または、コマンドパレット（`Ctrl+Shift+P`）から：
```
Extensions: Install Extensions
```
と入力し、「Mermaid Chart」で検索。

#### プレビューの表示方法

**`.mmd` ファイルで使用:**

1. **ファイルを開く**
   - `call-graph.mmd` をVS Codeで開く

2. **コマンドパレットからプレビューを表示**
   - `Ctrl+Shift+P`（Mac: `Cmd+Shift+P`）でコマンドパレットを開く
   - 「Mermaid Chart: Preview Diagram」と入力して選択
   - または、「mermaid chart」と入力すると候補が表示されるので、「Mermaid Chart: Preview Diagram」を選択

3. **プレビューの確認**
   - プレビューが別タブまたは分割画面で開きます
   - コールグラフが図として表示されます
   - リアルタイムで編集内容が反映されます

#### エクスポート機能

Mermaid Chart拡張機能では、図を画像としてエクスポートできます：

1. プレビューを開いた状態で
2. プレビュー画面を右クリック
3. 「Export」または「Save Image」を選択
4. PNG、SVG、PDFなどの形式で保存

#### その他のVS Code拡張機能

以下の拡張機能も利用可能です：

1. **Mermaid Preview** (bierner.markdown-mermaid)
   - 作者: Matt Bierner
   - Markdownファイル内のMermaid図をプレビュー

2. **Markdown Preview Mermaid Support** (bierner.markdown-mermaid)
   - MarkdownプレビューでMermaid図を表示

3. **Mermaid Editor** (tomoyukim.vscode-mermaid-editor)
   - 専用のMermaidエディタとプレビュー

### 方法2: Mermaid Live Editor（オンライン）

1. https://mermaid.live/ にアクセス
2. 生成された `.mmd` ファイルの内容をコピー＆ペースト
3. 自動的に図が表示されます
4. 右上の「Actions」からPNG/SVGとしてダウンロード可能

### 方法3: Mermaid CLI（コマンドライン）

#### インストール

```bash
npm install -g @mermaid-js/mermaid-cli
```

#### 基本的な使い方

**画像に変換:**
```bash
# SVG形式で出力
mmdc -i call-graph.mmd -o call-graph.svg

# PNG形式で出力
mmdc -i call-graph.mmd -o call-graph.png

# PDF形式で出力
mmdc -i call-graph.mmd -o call-graph.pdf
```

**テーマの指定:**
```bash
# ダークテーマ
mmdc -i call-graph.mmd -o call-graph.png -t dark

# 背景色の指定
mmdc -i call-graph.mmd -o call-graph.png -b transparent

# カスタムテーマファイル
mmdc -i call-graph.mmd -o call-graph.png -t custom-theme.json
```

**幅と高さの指定:**
```bash
mmdc -i call-graph.mmd -o call-graph.png -w 1920 -H 1080
```

**使用例:**
```bash
# 現在のcall-graph.mmdをPNGに変換
mmdc -i call-graph.mmd -o call-graph.png

# ダークテーマでSVG出力
mmdc -i call-graph.mmd -o call-graph.svg -t dark

# 透過背景のPNG
mmdc -i call-graph.mmd -o call-graph.png -b transparent
```

### 方法4: GitHub/GitLab

README.mdなどに以下のように記述すると自動でレンダリングされます：

````markdown
```mermaid
flowchart LR
  A[Start] --> B[Process]
  B --> C[End]
```
````

---

## パート3: 実践的なワークフロー

### 完全なワークフロー例

1. **コールグラフの生成:**
   ```bash
   npx js2mermaid app.js > call-graph.mmd
   ```

2. **VS Codeで可視化（Mermaid Chart拡張機能を使用）:**
   - `call-graph.mmd` を開く
   - コマンドパレット（`Ctrl+Shift+P`）から「Mermaid Chart: Preview Diagram」を選択
   - プレビューで確認

3. **画像としてエクスポート（必要に応じて）:**
   ```bash
   mmdc -i call-graph.mmd -o call-graph.png
   ```

4. **ドキュメントに埋め込む:**
   - MarkdownファイルにMermaidコードブロックとして追加
   - または、生成した画像を参照

---

## パート4: トラブルシューティング

### js2mermaid 関連のエラー

#### エラー: Cannot find module 'debug'

**原因**: `debug` モジュールがインストールされていない

**解決方法:**
```bash
npm install debug
```

#### エラー: Cannot find module 'optionator'

**原因**: `optionator` モジュールがインストールされていない

**解決方法:**
```bash
npm install optionator
```

#### エラー: Cannot find module 'glob'

**原因**: `glob` モジュールがインストールされていない

**解決方法:**
```bash
npm install glob
```

#### すべての依存関係を一度にインストール

```bash
npm install debug optionator glob
```

### Mermaid拡張機能関連のエラー

#### プレビューが表示されない場合

1. 拡張機能が正しくインストールされているか確認
2. VS Codeを再起動
3. ファイル拡張子が `.mmd` または `.mermaid` であることを確認
4. Mermaid構文にエラーがないか確認

#### 構文エラーの確認

多くの拡張機能は構文エラーをハイライトします。エディタ下部のエラー表示を確認してください。

#### パフォーマンスの問題

大きな図の場合、レンダリングに時間がかかることがあります。その場合は：
- 図を分割する
- CLIを使用して画像に変換する

---

## パート5: 注意事項

1. **依存関係の問題**: `js2mermaid` の `package.json` に依存関係が不完全に定義されているため、手動でインストールが必要です。

2. **Node.js バージョン**: Node.js 16.0.0以上が必要です。

3. **メンテナンス状況**: `js2mermaid` パッケージの最終更新から1年以上経過している可能性があります。定期的に `npm audit` でセキュリティ確認を行ってください。

4. **ファイル形式**: Mermaidファイルは `.mmd` または `.mermaid` 拡張子を使用します。

---

## 参考リンク

### js2mermaid
- GitHubリポジトリ: https://github.com/maeda-m/js2mermaid
- npmパッケージ: https://www.npmjs.com/package/js2mermaid

### Mermaid
- Mermaid公式ドキュメント: https://mermaid.js.org/
- Mermaid Live Editor: https://mermaid.live/
- VS Code拡張機能マーケットプレイス: https://marketplace.visualstudio.com/

### Mermaid CLI
- npmパッケージ: https://www.npmjs.com/package/@mermaid-js/mermaid-cli

---

## クイックリファレンス

### js2mermaid コマンド

```bash
# コールグラフ生成
npx js2mermaid app.js > call-graph.mmd

# クラス図生成
npx js2mermaid --format class-diagram app.js > class-diagram.mmd
```

### Mermaid CLI コマンド

```bash
# PNG変換
mmdc -i call-graph.mmd -o call-graph.png

# SVG変換（ダークテーマ）
mmdc -i call-graph.mmd -o call-graph.svg -t dark
```

### VS Code ショートカット

- `Ctrl+Shift+P`: コマンドパレットを開く
- `Ctrl+Shift+V`: Markdownプレビューを表示

