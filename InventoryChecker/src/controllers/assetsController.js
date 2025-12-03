import { Asset } from '../models/Asset.js';
import { config } from '../config/itamConfig.js';
import axios from 'axios';

// Имитация базы данных для хранения списков активов
let assetLists = new Map();
let currentListId = 1;

/**
 * Получение списка активов из ИТАМ системы
 */
export async function getAssetsFromITAM() {
  try {
    // Здесь будет интеграция с ИТАМ системой
    // Пока возвращаем тестовые данные
    const response = await axios.get(`${config.itam.apiUrl}/assets`, {
      auth: {
        username: config.itam.username,
        password: config.itam.password
      }
    });
    
    return response.data;
  } catch (error) {
    console.error('Ошибка при получении активов из ИТАМ:', error.message);
    // Возвращаем тестовые данные при ошибке
    return generateTestAssets();
  }
}

/**
 * Генерация тестовых данных активов
 */
function generateTestAssets() {
  const testAssets = [];
  for (let i = 1; i <= 100; i++) {
    testAssets.push({
      id: i,
      assetId: `ASSET-${i.toString().padStart(6, '0')}`,
      type: ['Ноутбук', 'Монитор', 'Сервер', 'Принтер', 'Мышь', 'Клавиатура'][Math.floor(Math.random() * 6)],
      model: `Модель ${Math.floor(Math.random() * 100)}`,
      manufacturer: ['Dell', 'HP', 'Lenovo', 'Apple', 'Acer', 'Asus'][Math.floor(Math.random() * 6)],
      serialNumber: `SN${Math.random().toString(36).substring(2, 15)}`,
      location: ['Москва', 'СПб', 'Новосибирск', 'Екатеринбург'][Math.floor(Math.random() * 4)],
      owner: `Сотрудник ${Math.floor(Math.random() * 50)}`,
      status: ['Активен', 'На ремонте', 'В резерве', 'Списан'][Math.floor(Math.random() * 4)],
      qrCode: `QR${Math.random().toString(36).substring(2, 15)}`
    });
  }
  return testAssets;
}

/**
 * Получение всех списков активов
 */
export async function getAssetLists(req, res) {
  try {
    const lists = Array.from(assetLists.values()).map(list => ({
      id: list.id,
      name: list.name,
      description: list.description,
      assetCount: list.assets.length,
      createdAt: list.createdAt
    }));
    
    res.json({ success: true, data: lists });
  } catch (error) {
    console.error('Ошибка при получении списков активов:', error.message);
    res.status(500).json({ success: false, message: 'Ошибка сервера при получении списков активов' });
  }
}

/**
 * Получение активов для конкретного списка
 */
export async function getAssets(req, res) {
  try {
    const { listId } = req.params;
    const assetList = assetLists.get(parseInt(listId));
    
    if (!assetList) {
      return res.status(404).json({ success: false, message: 'Список активов не найден' });
    }
    
    res.json({ success: true, data: assetList.assets });
  } catch (error) {
    console.error('Ошибка при получении активов:', error.message);
    res.status(500).json({ success: false, message: 'Ошибка сервера при получении активов' });
 }
}

/**
 * Получение конкретного актива по ID
 */
export async function getAssetById(req, res) {
  try {
    const { id } = req.params;
    let foundAsset = null;
    
    // Поиск актива во всех списках
    for (const [listId, list] of assetLists) {
      const asset = list.assets.find(a => a.assetId === id || a.id === parseInt(id));
      if (asset) {
        foundAsset = asset;
        break;
      }
    }
    
    if (!foundAsset) {
      return res.status(404).json({ success: false, message: 'Актив не найден' });
    }
    
    res.json({ success: true, data: foundAsset });
  } catch (error) {
    console.error('Ошибка при получении актива по ID:', error.message);
    res.status(500).json({ success: false, message: 'Ошибка сервера при получении актива' });
  }
}

/**
 * Создание нового списка активов
 */
export async function createAssetList(req, res) {
  try {
    const { name, description, assetIds } = req.body;
    
    if (!name) {
      return res.status(400).json({ success: false, message: 'Название списка обязательно' });
    }
    
    // Получаем все активы из ИТАМ
    const allAssets = await getAssetsFromITAM();
    
    // Фильтруем активы по переданным ID, если они указаны
    let filteredAssets = allAssets;
    if (assetIds && Array.isArray(assetIds) && assetIds.length > 0) {
      filteredAssets = allAssets.filter(asset => assetIds.includes(asset.assetId) || assetIds.includes(asset.id));
    }
    
    // Создаем новый список активов
    const newList = {
      id: currentListId++,
      name: name,
      description: description || '',
      assets: filteredAssets,
      createdAt: new Date()
    };
    
    assetLists.set(newList.id, newList);
    
    res.status(201).json({ 
      success: true, 
      message: 'Список активов создан успешно', 
      data: { id: newList.id, name: newList.name, assetCount: newList.assets.length } 
    });
  } catch (error) {
    console.error('Ошибка при создании списка активов:', error.message);
    res.status(500).json({ success: false, message: 'Ошибка сервера при создании списка активов' });
  }
}