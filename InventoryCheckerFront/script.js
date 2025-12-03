// Скрипт для приложения инвентаризации ИТ-оборудования

// Моковые данные для демонстрации
let mockAssets = [
    {
        id: 'IT001',
        type: 'Ноутбук',
        model: 'Dell XPS 13',
        manufacturer: 'Dell',
        serialNumber: 'SN123456789',
        location: 'Офис 101',
        currentOwner: 'Иванов И.И.',
        status: 'inventory',
        photo: ''
    },
    {
        id: 'IT002',
        type: 'Монитор',
        model: 'LG 24UP550-W',
        manufacturer: 'LG',
        serialNumber: 'SN987654321',
        location: 'Офис 102',
        currentOwner: 'Петров П.П.',
        status: 'pending',
        photo: ''
    },
    {
        id: 'IT003',
        type: 'Сервер',
        model: 'HP ProLiant DL380',
        manufacturer: 'HP',
        serialNumber: 'SN456789123',
        location: 'Серверная 1',
        currentOwner: 'Сидоров С.С.',
        status: 'completed',
        photo: ''
    }
];

// Моковые данные для инвентаризаций
let mockInventories = [
    {
        id: 1,
        name: "Инвентаризация офиса №1",
        administrator: "Иванов И.И.",
        commission: ["Петров П.П.", "Сидоров С.С.", "Козлов К.К."],
        slots: [
            {id: "slot1", date: "2025-01-15", time: "09:00-10:00"},
            {id: "slot2", date: "2025-01-15", time: "10:00-11:00"},
            {id: "slot3", date: "2025-01-15", time: "11:00-12:00"}
        ],
        assets: [] // Массив для хранения ID ассетов
    },
    {
        id: 2,
        name: "Инвентаризация серверной",
        administrator: "Смирнов С.С.",
        commission: ["Волков В.В.", "Медведев М.М."],
        slots: [
            {id: "slot4", date: "2025-01-16", time: "13:00-14:00"},
            {id: "slot5", date: "2025-01-16", time: "14:00-15:00"}
        ],
        assets: [] // Массив для хранения ID ассетов
    },
    {
        id: 3,
        name: "Инвентаризация склада",
        administrator: "Кузнецов К.К.",
        commission: ["Попов П.П.", "Васильев В.В.", "Новиков Н.Н.", "Морозов М.М."],
        slots: [
            {id: "slot6", date: "2025-01-17", time: "09:00-10:00"},
            {id: "slot7", date: "2025-01-17", time: "10:00-11:0"},
            {id: "slot8", date: "2025-01-17", time: "13:00-14:00"},
            {id: "slot9", date: "2025-01-17", time: "14:00-15:00"}
        ],
        assets: [] // Массив для хранения ID ассетов
    }
];

// Моковые данные для администраторов
const mockAdmins = [
    "Иванов И.И.",
    "Смирнов С.С.",
    "Кузнецов К.К.",
    "Попов П.П.",
    "Васильев В.В.",
    "Петров П.П."
];

// Моковые данные для членов комиссии
const mockCommissionMembers = [
    "Иванов И.И.",
    "Смирнов С.С.",
    "Кузнецов К.К.",
    "Попов П.П.",
    "Васильев В.В.",
    "Петров П.П.",
    "Сидоров С.С.",
    "Козлов К.К.",
    "Волков В.В.",
    "Медведев М.М.",
    "Новиков Н.Н.",
    "Морозов М.М."
];

// Функция для сохранения данных в localStorage
function saveDataToLocalStorage() {
    try {
        localStorage.setItem('inventoryAppAssets', JSON.stringify(mockAssets));
        localStorage.setItem('inventoryAppInventories', JSON.stringify(mockInventories));
    } catch (error) {
        console.error('Ошибка при сохранении данных в localStorage:', error);
    }
}

// Функция для загрузки данных из localStorage
function loadDataFromLocalStorage() {
    try {
        const savedAssets = localStorage.getItem('inventoryAppAssets');
        const savedInventories = localStorage.getItem('inventoryAppInventories');
        
        if (savedAssets) {
            mockAssets = JSON.parse(savedAssets);
        }
        
        if (savedInventories) {
            mockInventories = JSON.parse(savedInventories);
        }
    } catch (error) {
        console.error('Ошибка при загрузке данных из localStorage:', error);
    }
}

// Загружаем данные при инициализации
loadDataFromLocalStorage();

// Функция для показа уведомлений
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Показываем уведомление
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Удаляем уведомление через 3 секунды
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Экспортируем функции для использования на других страницах
window.InventoryApp = {
    get mockAssets() {
        return mockAssets;
    },
    get mockInventories() {
        return mockInventories;
    },
    mockAdmins: mockAdmins,
    mockCommissionMembers: mockCommissionMembers,
    showNotification: showNotification,
    updateAssetPhoto: function(assetId, photoData) {
        const asset = this.mockAssets.find(a => a.id === assetId);
        if (asset) {
            asset.photo = photoData;
            saveDataToLocalStorage(); // Сохраняем изменения
            return true;
        }
        return false;
    },
    // Добавляем метод для сохранения данных
    saveData: function() {
        saveDataToLocalStorage();
    }
};

document.addEventListener('DOMContentLoaded', function() {
    // Обработчик кнопки входа
    const loginBtn = document.getElementById('login-btn');
    if (loginBtn) {
        loginBtn.addEventListener('click', function() {
            window.location.href = 'login.html';
        });
    }
});
