import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { authRouter } from './src/controllers/auth/auth.js';
import { assetsRouter } from './src/controllers/assets/assets.js';
import { inventoryRouter } from './src/controllers/inventory/inventory.js';
import { syncRouter } from './src/controllers/sync/sync.js';
import { notificationsRouter } from './src/controllers/notifications/notifications.js';
import { config } from './src/config/itamConfig.js';

const app = express();

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRouter);
app.use('/api/assets', assetsRouter);
app.use('/api/inventory', inventoryRouter);
app.use('/api/sync', syncRouter);
app.use('/api/notifications', notificationsRouter);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Internal server error' });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

const PORT = config.port || 300;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});