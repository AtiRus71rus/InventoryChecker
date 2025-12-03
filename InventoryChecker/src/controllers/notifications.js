import express from 'express';
const notificationsRouter = express.Router();
import { authenticateToken, authorizeAdmin } from '../../middleware/auth.js';
import { sendUnscannedNotification, getNotifications, logEvent } from './notificationsController.js';

// Маршруты для уведомлений
notificationsRouter.post('/unscanned', authenticateToken, authorizeAdmin, sendUnscannedNotification);
notificationsRouter.get('/', authenticateToken, authorizeAdmin, getNotifications);
notificationsRouter.post('/log', authenticateToken, authorizeAdmin, logEvent);

export { notificationsRouter };