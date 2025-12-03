# API Документация для системы инвентаризации ИТ-оборудования

## Оглавление
1. [Аутентификация](#аутентификация)
2. [Управление активами](#управление-активами)
3. [Инвентаризация](#инвентаризация)
4. [Синхронизация](#синхронизация)
5. [Уведомления](#уведомления)

## Аутентификация

### POST /api/auth
Аутентификация пользователя в системе.

#### Заголовки
- `Content-Type: application/json`

#### Тело запроса
```json
{
  "username": "string",
  "password": "string"
}
```

#### Ответ
```json
{
  "success": true,
  "token": "string",
  "data": {
    "username": "string",
    "displayName": "string",
    "email": "string",
    "groups": ["string"]
  }
}
```

#### Коды ответов
- `200` - Успешная аутентификация
- `400` - Неверные данные запроса
- `401` - Неверные учетные данные
- `403` - Недостаточно прав
- `500` - Внутренняя ошибка сервера

### POST /api/auth/logout
Выход пользователя из системы.

#### Заголовки
- `Authorization: Bearer {token}`
- `Content-Type: application/json`

#### Ответ
```json
{
  "success": true,
  "message": "Выход из системы выполнен успешно"
}
```

#### Коды ответов
- `200` - Успешный выход
- `401` - Требуется токен доступа
- `403` - Неверный или просроченный токен
- `500` - Внутренняя ошибка сервера

## Управление активами

### GET /api/assets/lists
Получение всех списков активов для инвентаризации.

#### Заголовки
- `Authorization: Bearer {token}`

#### Ответ
```json
{
  "success": true,
  "data": [
    {
      "id": "number",
      "name": "string",
      "description": "string",
      "assetCount": "number",
      "createdAt": "date"
    }
  ]
}
```

#### Коды ответов
- `200` - Списки получены успешно
- `401` - Требуется токен доступа
- `403` - Недостаточно прав
- `500` - Внутренняя ошибка сервера

### GET /api/assets/lists/:listId
Получение активов из конкретного списка.

#### Параметры URL
- `listId` - ID списка активов

#### Заголовки
- `Authorization: Bearer {token}`

#### Ответ
```json
{
  "success": true,
  "data": [
    {
      "id": "number",
      "assetId": "string",
      "type": "string",
      "model": "string",
      "manufacturer": "string",
      "serialNumber": "string",
      "location": "string",
      "owner": "string",
      "status": "string",
      "qrCode": "string"
    }
  ]
}
```

#### Коды ответов
- `200` - Активы получены успешно
- `401` - Требуется токен доступа
- `403` - Недостаточно прав
- `404` - Список активов не найден
- `500` - Внутренняя ошибка сервера

### POST /api/assets/lists
Создание нового списка активов.

#### Заголовки
- `Authorization: Bearer {token}`
- `Content-Type: application/json`

#### Тело запроса
```json
{
  "name": "string",
  "description": "string",
  "assetIds": ["string"]
}
```

#### Ответ
```json
{
  "success": true,
  "message": "Список активов создан успешно",
  "data": {
    "id": "number",
    "name": "string",
    "assetCount": "number"
  }
}
```

#### Коды ответов
- `201` - Список создан успешно
- `400` - Неверные данные запроса
- `401` - Требуется токен доступа
- `403` - Недостаточно прав
- `500` - Внутренняя ошибка сервера

## Инвентаризация

### POST /api/inventory/sessions
Начало новой сессии инвентаризации.

#### Заголовки
- `Authorization: Bearer {token}`
- `Content-Type: application/json`

#### Тело запроса
```json
{
  "listId": "number",
  "userId": "string",
  "userName": "string"
}
```

#### Ответ
```json
{
  "success": true,
  "message": "Сессия инвентаризации начата",
  "data": {
    "sessionId": "number",
    "status": "string",
    "startedAt": "date"
  }
}
```

#### Коды ответов
- `201` - Сессия начата успешно
- `400` - Неверные данные запроса
- `401` - Требуется токен доступа
- `403` - Недостаточно прав
- `500` - Внутренняя ошибка сервера

### POST /api/inventory/sessions/:sessionId/scan
Сканирование актива в рамках сессии.

#### Параметры URL
- `sessionId` - ID сессии инвентаризации

#### Заголовки
- `Authorization: Bearer {token}`
- `Content-Type: application/json`

#### Тело запроса
```json
{
  "qrCode": "string",
  "assetId": "string"
}
```

#### Ответ
```json
{
  "success": true,
  "message": "Актив успешно отсканирован",
  "data": {
    "assetId": "string",
    "scanned": true,
    "scannedAt": "date"
  }
}
```

#### Коды ответов
- `200` - Актив отсканирован успешно
- `400` - Неверные данные запроса
- `401` - Требуется токен доступа
- `403` - Недостаточно прав
- `404` - Сессия инвентаризации не найдена
- `500` - Внутренняя ошибка сервера

### PUT /api/inventory/results/:resultId
Обновление результата инвентаризации.

#### Параметры URL
- `resultId` - ID результата инвентаризации

#### Заголовки
- `Authorization: Bearer {token}`
- `Content-Type: application/json`

#### Тело запроса
```json
{
  "comment": "string",
  "status": "string",
  "scanned": "boolean"
}
```

#### Ответ
```json
{
  "success": true,
  "message": "Результат инвентаризации обновлен",
  "data": {
    "id": "number",
    "assetId": "string",
    "userId": "string",
    "scanned": "boolean",
    "comment": "string",
    "status": "string",
    "scannedAt": "date",
    "createdAt": "date",
    "updatedAt": "date"
 }
}
```

#### Коды ответов
- `200` - Результат обновлен успешно
- `400` - Неверные данные запроса
- `401` - Требуется токен доступа
- `403` - Недостаточно прав
- `404` - Результат инвентаризации не найден
- `500` - Внутренняя ошибка сервера

### POST /api/inventory/sessions/:sessionId/finish
Завершение сессии инвентаризации.

#### Параметры URL
- `sessionId` - ID сессии инвентаризации

#### Заголовки
- `Authorization: Bearer {token}`

#### Ответ
```json
{
  "success": true,
  "message": "Сессия инвентаризации завершена",
  "data": {
    "sessionId": "number",
    "status": "string",
    "completedAt": "date",
    "statistics": {
      "total": "number",
      "scanned": "number",
      "unscanned": "number",
      "completionRate": "number"
    }
  }
}
```

#### Коды ответов
- `200` - Сессия завершена успешно
- `401` - Требуется токен доступа
- `403` - Недостаточно прав
- `404` - Сессия инвентаризации не найдена
- `500` - Внутренняя ошибка сервера

## Синхронизация

### POST /api/sync/assets/sync
Синхронизация данных об активах с учетной системой.

#### Заголовки
- `Authorization: Bearer {token}`

#### Ответ
```json
{
  "success": true,
  "message": "Синхронизация активов завершена",
  "data": {
    "syncedCount": "number",
    "lastSync": "date"
  }
}
```

#### Коды ответов
- `200` - Синхронизация завершена успешно
- `401` - Требуется токен доступа
- `403` - Недостаточно прав
- `500` - Внутренняя ошибка сервера

### POST /api/sync/inventory/results
Отправка результатов инвентаризации в учетную систему.

#### Заголовки
- `Authorization: Bearer {token}`
- `Content-Type: application/json`

#### Тело запроса
```json
{
  "sessionId": "number",
  "results": [
    {
      "assetId": "string",
      "scanned": "boolean",
      "comment": "string",
      "status": "string"
    }
  ]
}
```

#### Ответ
```json
{
  "success": true,
 "message": "Результаты инвентаризации успешно отправлены в учетную систему",
  "data": {
    "sentResultsCount": "number",
    "response": "object"
  }
}
```

#### Коды ответов
- `200` - Результаты отправлены успешно
- `400` - Неверные данные запроса
- `401` - Требуется токен доступа
- `403` - Недостаточно прав
- `500` - Внутренняя ошибка сервера

## Уведомления

### POST /api/notifications/unscanned
Отправка уведомления о неотсканированных активах.

#### Заголовки
- `Authorization: Bearer {token}`
- `Content-Type: application/json`

#### Тело запроса
```json
{
  "sessionId": "number",
  "userId": "string",
  "unscannedAssetsCount": "number",
  "totalAssetsCount": "number"
}
```

#### Ответ
```json
{
  "success": true,
 "message": "Уведомление о неотсканированных активах отправлено",
  "data": {
    "notificationId": "number",
    "status": "string"
  }
}
```

#### Коды ответов
- `200` - Уведомление отправлено успешно
- `400` - Неверные данные запроса
- `401` - Требуется токен доступа
- `403` - Недостаточно прав
- `500` - Внутренняя ошибка сервера

### GET /api/notifications
Получение уведомлений.

#### Параметры запроса
- `userId` - Фильтр по ID пользователя
- `type` - Фильтр по типу уведомления
- `status` - Фильтр по статусу уведомления

#### Заголовки
- `Authorization: Bearer {token}`

#### Ответ
```json
{
  "success": true,
  "data": [
    {
      "id": "number",
      "type": "string",
      "userId": "string",
      "message": "string",
      "priority": "string",
      "sentAt": "date",
      "status": "string"
    }
  ]
}
```

#### Коды ответов
- `200` - Уведомления получены успешно
- `401` - Требуется токен доступа
- `403` - Недостаточно прав
- `500` - Внутренняя ошибка сервера

### POST /api/notifications/log
Логирование события.

#### Заголовки
- `Authorization: Bearer {token}`
- `Content-Type: application/json`

#### Тело запроса
```json
{
  "level": "string",
  "message": "string",
  "userId": "string",
  "assetId": "string",
  "sessionId": "number",
  "details": "object"
}
```

#### Ответ
```json
{
  "success": true,
  "message": "Событие успешно залогировано"
}
```

#### Коды ответов
- `200` - Событие залогировано успешно
- `400` - Неверные данные запроса
- `401` - Требуется токен доступа
- `403` - Недостаточно прав
- `500` - Внутренняя ошибка сервера