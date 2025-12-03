import express from 'express';
const inventoryRouter = express.Router();
import { authenticateToken, authorizeAdmin } from '../../middleware/auth.js';
import { 
  startInventorySession, 
  scanAsset, 
  updateInventoryResult, 
  getInventoryResults, 
  finishInventorySession 
} from './inventoryController.js';

// Маршруты для инвентаризации
inventoryRouter.post('/sessions', authenticateToken, authorizeAdmin, startInventorySession);
inventoryRouter.post('/sessions/:sessionId/scan', authenticateToken, authorizeAdmin, scanAsset);
inventoryRouter.put('/results/:resultId', authenticateToken, authorizeAdmin, updateInventoryResult);
inventoryRouter.get('/results', authenticateToken, authorizeAdmin, getInventoryResults);
inventoryRouter.post('/sessions/:sessionId/finish', authenticateToken, authorizeAdmin, finishInventorySession);

export { inventoryRouter };