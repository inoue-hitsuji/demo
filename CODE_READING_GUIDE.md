# コードリーディングガイド

## 📚 理解のための読み方：5段階アプローチ

### 🎯 第1段階：エントリーポイントを理解する（最重要）

**どこから読むべきか：**
```234:236:app.js
// アプリケーションの初期化
document.addEventListener('DOMContentLoaded', () => {
    new ShipDashboard();
});
```

**注目ポイント：**
- ページが読み込まれたら`ShipDashboard`クラスのインスタンスを作成
- これが全ての始まり

---

### 📊 第2段階：データ構造を理解する

**どこを読む：**
```2:63:app.js
let shipsData = [
    {
        id: 1,
        name: 'マリンブルー号',
        type: '貨物船',
        status: 'at-sea',
        position: { x: 30, y: 40 },
        speed: 18.5,
        course: 135,
        destination: '横浜港',
        eta: '2024-01-15 14:30',
        cargo: 'コンテナ 120個'
    },
    // ... 他の船舶データ
];
```

**注目ポイント：**
- 各船舶がどんな情報を持っているか
- `status`の値：`'at-sea'`, `'in-port'`, `'maintenance'`
- `position`はマップ上の座標（x, y）

---

### 🏗️ 第3段階：HTMLの構造を確認する

**どこを読む：**
```index.html```の主要な要素

**注目ポイント：**
- `id="shipList"` → 船舶リストを表示する場所
- `id="shipDetails"` → 詳細情報を表示する場所
- `id="shipMarkers"` → マップ上のマーカーを表示する場所
- `id="searchInput"` → 検索入力欄

**理解のコツ：**
JavaScriptはこれらの`id`を使って要素を取得し、内容を書き換える

---

### 🎨 第4段階：クラスの全体像を把握する

**どこを読む：**
```66:78:app.js
class ShipDashboard {
    constructor() {
        this.ships = [...shipsData];
        this.selectedShipId = null;
        this.filteredShips = [...shipsData];
        this.init();
    }

    init() {
        this.renderShipList();
        this.setupEventListeners();
        this.startRealTimeUpdates();
    }
```

**注目ポイント：**
- **状態管理**：`this.ships`, `this.selectedShipId`, `this.filteredShips`
- **初期化の流れ**：
  1. `renderShipList()` → リストを表示
  2. `setupEventListeners()` → イベントを設定
  3. `startRealTimeUpdates()` → 自動更新を開始

**理解のコツ：**
クラスは「状態（データ）」と「操作（メソッド）」の2つで構成されている

---

### 🔄 第5段階：機能ごとに理解する（順番に読む）

#### 5-1. 検索機能の流れ

**読む順序：**
1. ```81:86:app.js
   setupEventListeners() {
       const searchInput = document.getElementById('searchInput');
       searchInput.addEventListener('input', (e) => {
           this.filterShips(e.target.value);
       });
   }
   ```
   → 検索欄に入力があると`filterShips()`が呼ばれる

2. ```89:95:app.js
   filterShips(searchTerm) {
       const term = searchTerm.toLowerCase().trim();
       this.filteredShips = this.ships.filter(ship => 
           ship.name.toLowerCase().includes(term)
       );
       this.renderShipList();
   }
   ```
   → フィルタリングして、リストを再表示

**データの流れ：**
```
ユーザー入力 → filterShips() → filteredShips更新 → renderShipList()
```

---

#### 5-2. リスト表示の仕組み

**読む順序：**
```98:119:app.js
renderShipList() {
    const shipList = document.getElementById('shipList');
    shipList.innerHTML = '';  // 一旦クリア

    this.filteredShips.forEach(ship => {
        const li = document.createElement('li');  // 要素を作成
        li.className = `ship-item ${ship.id === this.selectedShipId ? 'active' : ''}`;
        li.innerHTML = `...`;  // HTMLを設定
        li.addEventListener('click', () => this.selectShip(ship.id));  // クリックイベント
        shipList.appendChild(li);  // DOMに追加
    });

    this.renderMap();  // マップも更新
}
```

**理解のコツ：**
- `innerHTML = ''`で一旦クリア
- `forEach`で各船舶ごとに要素を作成
- `appendChild`でDOMに追加

---

#### 5-3. 船舶選択の流れ

**読む順序：**
```122:126:app.js
selectShip(shipId) {
    this.selectedShipId = shipId;
    this.renderShipList();
    this.renderShipDetails();
}
```

**データの流れ：**
```
クリック → selectShip() → selectedShipId更新 → リスト再表示 → 詳細表示
```

---

#### 5-4. 詳細表示の仕組み

**読む順序：**
```129:176:app.js
renderShipDetails() {
    const shipDetails = document.getElementById('shipDetails');
    const ship = this.ships.find(s => s.id === this.selectedShipId);

    if (!ship) {
        // 選択されていない場合の表示
        return;
    }

    shipDetails.innerHTML = `
        <div class="detail-grid">
            <!-- 詳細情報のHTML -->
        </div>
    `;
}
```

**理解のコツ：**
- `find()`で選択された船舶を探す
- 見つかったらHTMLを生成して`innerHTML`で設定

---

#### 5-5. マップ表示の仕組み

**読む順序：**
```179:192:app.js
renderMap() {
    const shipMarkers = document.getElementById('shipMarkers');
    shipMarkers.innerHTML = '';

    this.ships.forEach(ship => {
        const marker = document.createElement('div');
        marker.className = `ship-marker ${ship.status} ...`;
        marker.style.left = `${ship.position.x}%`;  // 位置を設定
        marker.style.top = `${ship.position.y}%`;
        marker.addEventListener('click', () => this.selectShip(ship.id));
        shipMarkers.appendChild(marker);
    });
}
```

**理解のコツ：**
- `position.x`と`position.y`を`%`で指定して位置を決める
- 各マーカーにクリックイベントを設定

---

#### 5-6. リアルタイム更新の仕組み

**読む順序：**
1. ```205:209:app.js
   startRealTimeUpdates() {
       setInterval(() => {
           this.updateShipPositions();
       }, 3000);
   }
   ```
   → 3秒ごとに`updateShipPositions()`を呼ぶ

2. ```212:230:app.js
   updateShipPositions() {
       this.ships.forEach(ship => {
           if (ship.status === 'at-sea' && ship.speed > 0) {
               // 位置を更新
               ship.position.x = Math.max(5, Math.min(95, ...));
               ship.position.y = Math.max(5, Math.min(95, ...));
               ship.speed = Math.max(10, Math.min(25, ...));
           }
       });
       this.renderMap();  // マップを更新
   }
   ```
   → 航行中の船舶の位置を更新して、マップを再描画

---

## 🎯 理解を深めるためのチェックポイント

### 状態管理の理解
- `this.ships`：全船舶データ（元データ）
- `this.filteredShips`：検索で絞り込んだ船舶データ
- `this.selectedShipId`：現在選択されている船舶のID

### データの流れ
```
shipsData（初期データ）
    ↓
this.ships（コピー）
    ↓
this.filteredShips（検索でフィルタ）
    ↓
renderShipList()（画面に表示）
```

### イベントの流れ
```
ユーザー操作
    ↓
イベント発火（click, input）
    ↓
メソッド呼び出し（selectShip, filterShips）
    ↓
状態更新（selectedShipId, filteredShips）
    ↓
再レンダリング（renderShipList, renderShipDetails）
```

---

## 💡 実践的な読み方のコツ

1. **ブラウザで動かしながら読む**
   - 実際に動作を確認しながらコードを読むと理解が深まる

2. **console.logを追加して確認**
   ```javascript
   console.log('filteredShips:', this.filteredShips);
   ```

3. **メソッドを1つずつ理解する**
   - 一度に全部を理解しようとせず、1つのメソッドを完全に理解してから次へ

4. **データの変化を追う**
   - メソッドの前後で`this.ships`や`this.selectedShipId`がどう変わるか確認

5. **HTMLとJavaScriptの対応を確認**
   - HTMLの`id`とJavaScriptの`getElementById`の対応を確認

---

## 🔍 よく使われるJavaScriptのパターン

### 1. DOM要素の取得
```javascript
document.getElementById('shipList')
```

### 2. 要素の作成と追加
```javascript
const li = document.createElement('li');
li.innerHTML = '...';
parentElement.appendChild(li);
```

### 3. イベントリスナー
```javascript
element.addEventListener('click', () => { ... });
```

### 4. 配列操作
```javascript
array.filter(item => condition)  // フィルタリング
array.find(item => condition)   // 検索
array.forEach(item => { ... })  // 繰り返し
```

### 5. テンプレートリテラル
```javascript
`文字列 ${変数} 文字列`
```

---

## 📝 理解度チェック

以下の質問に答えられれば、コードを理解できています：

1. アプリケーションはどこから始まりますか？
2. 船舶データはどこに保存されていますか？
3. 検索機能はどのように動作しますか？
4. 船舶をクリックすると何が起こりますか？
5. マップ上の船舶の位置はどのように決まりますか？
6. リアルタイム更新はどのように実現されていますか？
7. `this.ships`と`this.filteredShips`の違いは何ですか？

