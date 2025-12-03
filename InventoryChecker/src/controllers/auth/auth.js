// auth.js
import express from 'express';
const authRouter = express.Router();
import { postAuth, logout } from './authController.js';
import { authenticateToken } from '../../middleware/auth.js';
import { authConfig } from '../../config/authconfig.js';

authRouter.post('/', postAuth);
authRouter.post('/logout', authenticateToken, logout);

export { authRouter };
