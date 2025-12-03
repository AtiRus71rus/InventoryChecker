import express from 'express';
const syncRouter = express.Router();
import { authenticateToken, authorizeAdmin } from '../../middleware/auth.js';
import { syncAssets, sendInventoryResults, checkForConflicts } from './syncController.js';

// Маршруты для синхронизации с учетной системой
syncRouter.post('/assets/sync', authenticateToken, authorizeAdmin, syncAssets);
syncRouter.post('/inventory/results', authenticateToken, authorizeAdmin, sendInventoryResults);
syncRouter.get('/conflicts', authenticateToken, authorizeAdmin, checkForConflicts);

export { syncRouter };