# Mermaid拡張機能の使い方ガイド

## VS Code拡張機能

### 1. 拡張機能のインストール

VS Codeの拡張機能マーケットプレイスから以下のいずれかをインストール：

#### 推奨拡張機能

1. **Mermaid Preview** (bierner.markdown-mermaid)
   - 作者: Matt Bierner
   - Markdownファイル内のMermaid図をプレビュー

2. **Markdown Preview Mermaid Support** (bierner.markdown-mermaid)
   - MarkdownプレビューでMermaid図を表示

3. **Mermaid Editor** (tomoyukim.vscode-mermaid-editor)
   - 専用のMermaidエディタとプレビュー

### 2. インストール手順

1. VS Codeを開く
2. 拡張機能アイコン（左サイドバー）をクリック
3. 検索ボックスに「Mermaid」と入力
4. 希望の拡張機能を選択して「インストール」をクリック

または、コマンドパレット（`Ctrl+Shift+P`）から：
```
Extensions: Install Extensions
```
と入力して検索。

### 3. 基本的な使い方

#### 方法1: `.mmd` ファイルで使用

1. `.mmd` ファイルを作成（例: `call-graph.mmd`）
2. Mermaid構文を記述
3. 拡張機能が自動的にプレビューを表示

**例: `call-graph.mmd`**
```mermaid
flowchart LR
  A[Start] --> B[Process]
  B --> C[End]
```

#### 方法2: Markdownファイル内で使用

Markdownファイル（`.md`）内でMermaidコードブロックを使用：

````markdown
# コールグラフ

```mermaid
flowchart LR
  A[Start] --> B[Process]
  B --> C[End]
```
````

4. Markdownプレビューを開く（`Ctrl+Shift+V`）
5. Mermaid図が自動的にレンダリングされます

### 4. プレビューの表示方法

#### Mermaid Preview拡張機能の場合

1. `.mmd` ファイルを開く
2. コマンドパレット（`Ctrl+Shift+P`）を開く
3. 「Mermaid: Preview」を選択
4. プレビューが別ウィンドウで開きます

または、エディタ右上のプレビューアイコンをクリック

#### Markdown内の場合

1. Markdownファイルを開く
2. `Ctrl+Shift+V` でプレビューを表示
3. Mermaidコードブロックが自動的に図として表示されます

### 5. エクスポート機能

多くの拡張機能では、図を画像としてエクスポートできます：

1. プレビューを開く
2. 右クリックまたはメニューから「Export」を選択
3. PNG、SVG、PDFなどの形式で保存

## Mermaid CLI（コマンドライン）

### インストール

```bash
npm install -g @mermaid-js/mermaid-cli
```

### 基本的な使い方

#### 画像に変換

```bash
# SVG形式で出力
mmdc -i call-graph.mmd -o call-graph.svg

# PNG形式で出力
mmdc -i call-graph.mmd -o call-graph.png

# PDF形式で出力
mmdc -i call-graph.mmd -o call-graph.pdf
```

#### テーマの指定

```bash
# ダークテーマ
mmdc -i call-graph.mmd -o call-graph.png -t dark

# 背景色の指定
mmdc -i call-graph.mmd -o call-graph.png -b transparent

# カスタムテーマファイル
mmdc -i call-graph.mmd -o call-graph.png -t custom-theme.json
```

#### 幅と高さの指定

```bash
mmdc -i call-graph.mmd -o call-graph.png -w 1920 -H 1080
```

### 使用例

```bash
# 現在のcall-graph.mmdをPNGに変換
mmdc -i call-graph.mmd -o call-graph.png

# ダークテーマでSVG出力
mmdc -i call-graph.mmd -o call-graph.svg -t dark

# 透過背景のPNG
mmdc -i call-graph.mmd -o call-graph.png -b transparent
```

## 実践的な使い方

### 1. コールグラフの可視化

既に生成された `call-graph.mmd` を可視化する場合：

1. VS Codeで `call-graph.mmd` を開く
2. Mermaid拡張機能が自動的にプレビューを表示
3. または、コマンドパレットから「Mermaid: Preview」を選択

### 2. 画像としてエクスポート

```bash
# CLIを使用
mmdc -i call-graph.mmd -o call-graph.png

# または拡張機能のエクスポート機能を使用
```

### 3. ドキュメントに埋め込む

Markdownファイルに埋め込む場合：

````markdown
# アプリケーションのコールグラフ

```mermaid
flowchart LR
subgraph app_js[app.js]
  app_js_L1C0_L238C0["main"]
  subgraph app_js_L66C0_L231C1[ShipDashboard]
    app_js_L67C4_L72C5["constructor()"]
    app_js_L67C4_L72C5["constructor()"] --> app_js_L74C4_L78C5["init()"]
    ...
  end
end
```
````

## トラブルシューティング

### プレビューが表示されない場合

1. 拡張機能が正しくインストールされているか確認
2. VS Codeを再起動
3. ファイル拡張子が `.mmd` または `.mermaid` であることを確認
4. Mermaid構文にエラーがないか確認

### 構文エラーの確認

多くの拡張機能は構文エラーをハイライトします。エディタ下部のエラー表示を確認してください。

### パフォーマンスの問題

大きな図の場合、レンダリングに時間がかかることがあります。その場合は：
- 図を分割する
- CLIを使用して画像に変換する

## 参考リンク

- Mermaid公式ドキュメント: https://mermaid.js.org/
- Mermaid Live Editor: https://mermaid.live/
- VS Code拡張機能マーケットプレイス: https://marketplace.visualstudio.com/

