import express from 'express';
const assetsRouter = express.Router();
import { authenticateToken, authorizeAdmin } from '../../middleware/auth.js';
import { getAssets, getAssetById, createAssetList, getAssetLists } from './assetsController.js';

// Получение списка активов для инвентаризации
assetsRouter.get('/lists', authenticateToken, authorizeAdmin, getAssetLists);
assetsRouter.get('/lists/:listId', authenticateToken, authorizeAdmin, getAssets);
assetsRouter.get('/:id', authenticateToken, authorizeAdmin, getAssetById);
assetsRouter.post('/lists', authenticateToken, authorizeAdmin, createAssetList);

export { assetsRouter };