import winston from 'winston';

// Имитация базы данных для хранения уведомлений
let notifications = [];
let currentNotificationId = 1;

// Настройка логирования
const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json()
  ),
 defaultMeta: { service: 'inventory-notifications' },
 transports: [
    new winston.transports.File({ filename: 'logs/error.log', level: 'error' }),
    new winston.transports.File({ filename: 'logs/combined.log' })
  ]
});

// Если не в продакшене, добавляем вывод в консоль
if (process.env.NODE_ENV !== 'production') {
  logger.add(new winston.transports.Console({
    format: winston.format.simple()
  }));
}

/**
 * Отправка уведомления о неотсканированных активах
 */
export async function sendUnscannedNotification(req, res) {
  try {
    const { sessionId, userId, unscannedAssetsCount, totalAssetsCount } = req.body;
    
    if (!sessionId || !userId) {
      return res.status(400).json({ success: false, message: 'ID сессии и пользователя обязательны' });
    }
    
    if (unscannedAssetsCount <= 0) {
      return res.status(400).json({ success: false, message: 'Количество неотсканированных активов должно быть больше 0' });
    }
    
    // Формирование уведомления
    const notification = {
      id: currentNotificationId++,
      type: 'unscanned_assets',
      userId: userId,
      sessionId: sessionId,
      message: `В сессии инвентаризации осталось ${unscannedAssetsCount} неотсканированных активов из ${totalAssetsCount}.`,
      priority: 'high',
      sentAt: new Date(),
      status: 'sent'
    };
    
    notifications.push(notification);
    
    // В реальной системе здесь будет отправка push-уведомления пользователю
    console.log(`Уведомление отправлено пользователю ${userId}: ${notification.message}`);
    
    res.json({ 
      success: true, 
      message: 'Уведомление о неотсканированных активах отправлено', 
      data: { notificationId: notification.id, status: notification.status } 
    });
  } catch (error) {
    console.error('Ошибка при отправке уведомления о неотсканированных активах:', error.message);
    res.status(500).json({ success: false, message: 'Ошибка сервера при отправке уведомления' });
  }
}

/**
 * Получение уведомлений
 */
export async function getNotifications(req, res) {
  try {
    const { userId, type, status } = req.query;
    
    let filteredNotifications = notifications;
    
    // Фильтрация уведомлений по параметрам запроса
    if (userId) {
      filteredNotifications = filteredNotifications.filter(n => n.userId == userId);
    }
    
    if (type) {
      filteredNotifications = filteredNotifications.filter(n => n.type === type);
    }
    
    if (status) {
      filteredNotifications = filteredNotifications.filter(n => n.status === status);
    }
    
    res.json({ success: true, data: filteredNotifications });
  } catch (error) {
    console.error('Ошибка при получении уведомлений:', error.message);
    res.status(500).json({ success: false, message: 'Ошибка сервера при получении уведомлений' });
  }
}

/**
 * Логирование события
 */
export async function logEvent(req, res) {
  try {
    const { level, message, userId, assetId, sessionId, details } = req.body;
    
    // Валидация уровня логирования
    const validLevels = ['error', 'warn', 'info', 'http', 'verbose', 'debug'];
    if (!validLevels.includes(level)) {
      return res.status(400).json({ success: false, message: 'Недопустимый уровень логирования' });
    }
    
    // Логирование события
    logger.log(level, message, {
      userId,
      assetId,
      sessionId,
      details,
      timestamp: new Date()
    });
    
    res.json({ success: true, message: 'Событие успешно залогировано' });
  } catch (error) {
    console.error('Ошибка при логировании события:', error.message);
    res.status(500).json({ success: false, message: 'Ошибка сервера при логировании события' });
  }
}

/**
 * Логирование действий пользователя
 */
export function logUserAction(userId, action, details = {}) {
  logger.info(`User action: ${action}`, {
    userId,
    details,
    timestamp: new Date()
  });
}

/**
 * Логирование ошибок
 */
export function logError(error, context = {}) {
  logger.error('Error occurred', {
    message: error.message,
    stack: error.stack,
    context,
    timestamp: new Date()
  });
}

export { logger };