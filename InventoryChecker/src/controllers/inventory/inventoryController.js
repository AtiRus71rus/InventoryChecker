import { InventoryResult } from '../../models/InventoryResult.js';
import { Asset } from '../../models/Asset.js';

// Имитация базы данных для хранения сессий инвентаризации и результатов
let inventorySessions = new Map();
let inventoryResults = new Map();
let currentSessionId = 1;
let currentResultId = 1;

/**
 * Начало сессии инвентаризации
 */
export async function startInventorySession(req, res) {
  try {
    const { listId, userId, userName } = req.body;
    
    if (!listId) {
      return res.status(400).json({ success: false, message: 'ID списка активов обязателен' });
    }
    
    // Здесь должен быть код для получения списка активов по listId
    // Пока просто создаем сессию
    
    const session = {
      id: currentSessionId++,
      listId: listId,
      userId: userId,
      userName: userName,
      status: 'active',
      startedAt: new Date(),
      scannedAssets: [],
      unscannedAssets: [] // будет заполнен при завершении сессии
    };
    
    inventorySessions.set(session.id, session);
    
    res.status(201).json({ 
      success: true, 
      message: 'Сессия инвентаризации начата', 
      data: { sessionId: session.id, status: session.status, startedAt: session.startedAt } 
    });
  } catch (error) {
    console.error('Ошибка при начале сессии инвентаризации:', error.message);
    res.status(500).json({ success: false, message: 'Ошибка сервера при начале сессии инвентаризации' });
  }
}

/**
 * Сканирование актива
 */
export async function scanAsset(req, res) {
  try {
    const { sessionId, qrCode, assetId } = req.body;
    
    if (!sessionId) {
      return res.status(400).json({ success: false, message: 'ID сессии обязателен' });
    }
    
    if (!qrCode && !assetId) {
      return res.status(400).json({ success: false, message: 'Необходимо указать QR-код или ID актива' });
    }
    
    const session = inventorySessions.get(parseInt(sessionId));
    if (!session) {
      return res.status(404).json({ success: false, message: 'Сессия инвентаризации не найдена' });
    }
    
    // Поиск актива по QR-коду или ID
    let foundAsset = null;
    
    // Здесь должен быть код для поиска актива в списке активов
    // Пока используем тестовую логику
    
    // Создание или обновление результата инвентаризации
    const existingResult = Array.from(inventoryResults.values()).find(
      result => result.sessionId === sessionId && (result.qrCode === qrCode || result.assetId === assetId)
    );
    
    let result;
    if (existingResult) {
      // Обновляем существующий результат
      existingResult.scanned = true;
      existingResult.scannedAt = new Date();
      result = existingResult;
    } else {
      // Создаем новый результат
      result = new InventoryResult(
        currentResultId++,
        assetId,
        session.userId,
        true, // scanned
        '', // comment
        'scanned', // status
        new Date(), // scannedAt
        new Date(), // createdAt
        new Date()  // updatedAt
      );
      result.qrCode = qrCode;
      result.sessionId = sessionId;
      inventoryResults.set(result.id, result);
    }
    
    // Добавляем актив в список отсканированных для сессии
    if (!session.scannedAssets.includes(result.assetId)) {
      session.scannedAssets.push(result.assetId);
    }
    
    res.json({ 
      success: true, 
      message: 'Актив успешно отсканирован', 
      data: { 
        assetId: result.assetId, 
        scanned: result.scanned, 
        scannedAt: result.scannedAt 
      } 
    });
  } catch (error) {
    console.error('Ошибка при сканировании актива:', error.message);
    res.status(500).json({ success: false, message: 'Ошибка сервера при сканировании актива' });
  }
}

/**
 * Обновление результата инвентаризации
 */
export async function updateInventoryResult(req, res) {
  try {
    const { resultId } = req.params;
    const { comment, status, scanned } = req.body;
    
    const result = inventoryResults.get(parseInt(resultId));
    if (!result) {
      return res.status(404).json({ success: false, message: 'Результат инвентаризации не найден' });
    }
    
    // Обновляем поля, если они переданы
    if (comment !== undefined) {
      result.comment = comment;
    }
    
    if (status !== undefined) {
      result.status = status;
    }
    
    if (scanned !== undefined) {
      result.scanned = scanned;
    }
    
    result.updatedAt = new Date();
    
    res.json({ 
      success: true, 
      message: 'Результат инвентаризации обновлен', 
      data: { id: result.id, ...result } 
    });
  } catch (error) {
    console.error('Ошибка при обновлении результата инвентаризации:', error.message);
    res.status(500).json({ success: false, message: 'Ошибка сервера при обновлении результата' });
  }
}

/**
 * Получение результатов инвентаризации
 */
export async function getInventoryResults(req, res) {
  try {
    const { sessionId, assetId, userId } = req.query;
    
    let results = Array.from(inventoryResults.values());
    
    // Фильтрация результатов по параметрам запроса
    if (sessionId) {
      results = results.filter(result => result.sessionId == sessionId);
    }
    
    if (assetId) {
      results = results.filter(result => result.assetId == assetId);
    }
    
    if (userId) {
      results = results.filter(result => result.userId == userId);
    }
    
    res.json({ success: true, data: results });
  } catch (error) {
    console.error('Ошибка при получении результатов инвентаризации:', error.message);
    res.status(500).json({ success: false, message: 'Ошибка сервера при получении результатов' });
  }
}

/**
 * Завершение сессии инвентаризации
 */
export async function finishInventorySession(req, res) {
  try {
    const { sessionId } = req.params;
    
    const session = inventorySessions.get(parseInt(sessionId));
    if (!session) {
      return res.status(404).json({ success: false, message: 'Сессия инвентаризации не найдена' });
    }
    
    // Проверяем, есть ли неотсканированные активы
    // Здесь должна быть логика получения списка активов для этой сессии и сравнения с отсканированными
    // Пока просто устанавливаем статус завершенной сессии
    
    session.status = 'completed';
    session.completedAt = new Date();
    
    // Подсчет статистики
    const totalAssets = session.scannedAssets.length; // В реальной системе это будет общее количество активов в списке
    const scannedCount = session.scannedAssets.length;
    const unscannedCount = totalAssets - scannedCount;
    
    session.statistics = {
      total: totalAssets,
      scanned: scannedCount,
      unscanned: unscannedCount,
      completionRate: totalAssets > 0 ? (scannedCount / totalAssets) * 100 : 0
    };
    
    res.json({ 
      success: true, 
      message: 'Сессия инвентаризации завершена', 
      data: { 
        sessionId: session.id, 
        status: session.status, 
        completedAt: session.completedAt,
        statistics: session.statistics
      } 
    });
  } catch (error) {
    console.error('Ошибка при завершении сессии инвентаризации:', error.message);
    res.status(500).json({ success: false, message: 'Ошибка сервера при завершении сессии' });
  }
}