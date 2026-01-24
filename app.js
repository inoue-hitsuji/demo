// 船舶データのサンプル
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
    {
        id: 2,
        name: 'オーシャンドリーム',
        type: '客船',
        status: 'in-port',
        position: { x: 70, y: 25 },
        speed: 0,
        course: null,
        destination: '東京港',
        eta: '-',
        cargo: '乗客 850名'
    },
    {
        id: 3,
        name: 'シーストーム',
        type: 'タンカー',
        status: 'at-sea',
        position: { x: 50, y: 70 },
        speed: 15.2,
        course: 45,
        destination: '名古屋港',
        eta: '2024-01-16 08:00',
        cargo: '原油 50,000トン'
    },
    {
        id: 4,
        name: 'ハーバーライト',
        type: 'コンテナ船',
        status: 'maintenance',
        position: { x: 20, y: 80 },
        speed: 0,
        course: null,
        destination: '整備ドック',
        eta: '2024-01-20 00:00',
        cargo: '-'
    },
    {
        id: 5,
        name: 'ネプチューン',
        type: '貨物船',
        status: 'at-sea',
        position: { x: 80, y: 60 },
        speed: 20.3,
        course: 270,
        destination: '大阪港',
        eta: '2024-01-15 18:45',
        cargo: '自動車 200台'
    }
];

// アプリケーションの状態管理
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

    // イベントリスナーの設定
    setupEventListeners() {
        const searchInput = document.getElementById('searchInput');
        searchInput.addEventListener('input', (e) => {
            this.filterShips(e.target.value);
        });
    }

    // 船舶リストのフィルタリング
    filterShips(searchTerm) {
        const term = searchTerm.toLowerCase().trim();
        this.filteredShips = this.ships.filter(ship => 
            ship.name.toLowerCase().includes(term)
        );
        this.renderShipList();
    }

    // 船舶リストのレンダリング
    renderShipList() {
        const shipList = document.getElementById('shipList');
        shipList.innerHTML = '';

        this.filteredShips.forEach(ship => {
            const li = document.createElement('li');
            li.className = `ship-item ${ship.id === this.selectedShipId ? 'active' : ''}`;
            li.innerHTML = `
                <div class="ship-item-header">
                    <span class="ship-name">${ship.name}</span>
                    <span class="ship-status ${ship.status}">${this.getStatusText(ship.status)}</span>
                </div>
                <div class="ship-info">
                    ${ship.type} | ${ship.destination}
                </div>
            `;
            li.addEventListener('click', () => this.selectShip(ship.id));
            shipList.appendChild(li);
        });

        this.renderMap();
    }

    // 船舶の選択
    selectShip(shipId) {
        this.selectedShipId = shipId;
        this.renderShipList();
        this.renderShipDetails();
    }

    // 船舶詳細のレンダリング
    renderShipDetails() {
        const shipDetails = document.getElementById('shipDetails');
        const ship = this.ships.find(s => s.id === this.selectedShipId);

        if (!ship) {
            shipDetails.innerHTML = `
                <div class="welcome-message">
                    <h2>船舶を選択してください</h2>
                    <p>左側のリストから船舶を選択すると、詳細情報が表示されます。</p>
                </div>
            `;
            return;
        }

        shipDetails.innerHTML = `
            <div class="detail-grid">
                <div class="detail-card">
                    <h3>船舶名</h3>
                    <div class="value">${ship.name}</div>
                    <div class="sub-value">${ship.type}</div>
                </div>
                <div class="detail-card">
                    <h3>状態</h3>
                    <div class="value">${this.getStatusText(ship.status)}</div>
                </div>
                <div class="detail-card">
                    <h3>速度</h3>
                    <div class="value">${ship.speed} <span style="font-size: 14px;">ノット</span></div>
                </div>
                <div class="detail-card">
                    <h3>針路</h3>
                    <div class="value">${ship.course !== null ? `${ship.course}°` : '-'}</div>
                </div>
                <div class="detail-card">
                    <h3>目的地</h3>
                    <div class="value">${ship.destination}</div>
                </div>
                <div class="detail-card">
                    <h3>到着予定</h3>
                    <div class="value">${ship.eta}</div>
                </div>
                <div class="detail-card">
                    <h3>積載物</h3>
                    <div class="value">${ship.cargo}</div>
                </div>
            </div>
        `;
    }

    // マップのレンダリング
    renderMap() {
        const shipMarkers = document.getElementById('shipMarkers');
        shipMarkers.innerHTML = '';

        this.ships.forEach(ship => {
            const marker = document.createElement('div');
            marker.className = `ship-marker ${ship.status} ${ship.id === this.selectedShipId ? 'selected' : ''}`;
            marker.style.left = `${ship.position.x}%`;
            marker.style.top = `${ship.position.y}%`;
            marker.title = `${ship.name} - ${this.getStatusText(ship.status)}`;
            marker.addEventListener('click', () => this.selectShip(ship.id));
            shipMarkers.appendChild(marker);
        });
    }

    // ステータステキストの取得
    getStatusText(status) {
        const statusMap = {
            'in-port': '入港中',
            'at-sea': '航行中',
            'maintenance': '整備中'
        };
        return statusMap[status] || status;
    }

    // リアルタイム更新のシミュレーション
    startRealTimeUpdates() {
        setInterval(() => {
            this.updateShipPositions();
        }, 3000); // 3秒ごとに更新
    }

    // 船舶位置の更新（航行中の船舶のみ）
    updateShipPositions() {
        this.ships.forEach(ship => {
            if (ship.status === 'at-sea' && ship.speed > 0) {
                // 位置をランダムに少し移動（実際の実装ではGPSデータを使用）
                ship.position.x = Math.max(5, Math.min(95, ship.position.x + (Math.random() - 0.5) * 2));
                ship.position.y = Math.max(5, Math.min(95, ship.position.y + (Math.random() - 0.5) * 2));
                
                // 速度も少し変動
                ship.speed = Math.max(10, Math.min(25, ship.speed + (Math.random() - 0.5) * 0.5));
            }
        });
        
        // 選択中の船舶が変更されていない場合のみマップを更新
        if (this.selectedShipId) {
            this.renderMap();
        } else {
            this.renderMap();
        }
    }
}

// アプリケーションの初期化
document.addEventListener('DOMContentLoaded', () => {
    new ShipDashboard();
});

