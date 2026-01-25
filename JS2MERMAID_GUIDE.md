# js2mermaid インストール・実行ガイド

## 概要

`js2mermaid` は、JavaScriptファイルからクラス図やコールグラフをMermaid形式で出力するツールです。

## インストール手順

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

## 実行手順

### 基本的な使い方

#### 標準出力に表示する場合

```bash
npx js2mermaid --format call-graph app.js
```

#### ファイルに保存する場合

```bash
npx js2mermaid --format call-graph app.js > call-graph.mmd
```

### コマンドオプション

- `--format`: 出力形式を指定
  - `call-graph`: コールグラフ（デフォルト）
  - `class-diagram`: クラス図
- `--debug`: デバッグ情報を出力
- `-h, --help`: ヘルプ情報を表示

### 使用例

#### コールグラフを生成

```bash
# 単一ファイル
npx js2mermaid app.js > call-graph.mmd

# 複数ファイル
npx js2mermaid app.js utils.js > call-graph.mmd

# ディレクトリ全体
npx js2mermaid src/ > call-graph.mmd
```

#### クラス図を生成

```bash
npx js2mermaid --format class-diagram app.js > class-diagram.mmd
```

## トラブルシューティング

### エラー: Cannot find module 'debug'

**原因**: `debug` モジュールがインストールされていない

**解決方法**:
```bash
npm install debug
```

### エラー: Cannot find module 'optionator'

**原因**: `optionator` モジュールがインストールされていない

**解決方法**:
```bash
npm install optionator
```

### エラー: Cannot find module 'glob'

**原因**: `glob` モジュールがインストールされていない

**解決方法**:
```bash
npm install glob
```

### すべての依存関係を一度にインストール

```bash
npm install debug optionator glob
```

## セキュリティ確認

インストール後、セキュリティ監査を実行することを推奨します：

```bash
npm audit
```

既知の脆弱性がないか確認できます。

## 出力ファイルの可視化

生成された `.mmd` ファイルは以下の方法で可視化できます：

### 1. Mermaid Live Editor（オンライン）

1. https://mermaid.live/ にアクセス
2. 生成された `.mmd` ファイルの内容をコピー＆ペースト
3. 自動的に図が表示されます

### 2. VS Code拡張機能

- 「Mermaid Preview」拡張機能をインストール
- `.mmd` ファイルを開いてプレビューを表示

### 3. GitHub/GitLab

README.mdなどに以下のように記述すると自動でレンダリングされます：

````markdown
```mermaid
flowchart LR
  ...
```
````

### 4. コマンドライン（画像として出力）

```bash
npm install -g @mermaid-js/mermaid-cli
mmdc -i call-graph.mmd -o call-graph.png
```

## 注意事項

1. **依存関係の問題**: `js2mermaid` の `package.json` に依存関係が不完全に定義されているため、手動でインストールが必要です。

2. **Node.js バージョン**: Node.js 16.0.0以上が必要です。

3. **メンテナンス状況**: パッケージの最終更新から1年以上経過している可能性があります。定期的に `npm audit` でセキュリティ確認を行ってください。

## 参考リンク

- GitHubリポジトリ: https://github.com/maeda-m/js2mermaid
- npmパッケージ: https://www.npmjs.com/package/js2mermaid
- Mermaid公式: https://mermaid.js.org/

