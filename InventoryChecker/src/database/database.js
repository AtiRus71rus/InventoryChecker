import { Sequelize } from 'sequelize';
import { config } from '../config/itamConfig.js';
import config from 'dotenv/config'

export const sequelize = new Sequelize(
 config.db.database || 'inventory_db',
  config.db.username || 'user',
  config.db.password || 'password',
  {
    host: process.env.ITAM_HOST || 'localhost',
    dialect: 'mariadb',
    storage: config.db.storage || './database.sqlite',
    logging: config.db.logging
  }
);

// Подключение моделей
import { AssetModel } from './models/AssetModel.js';
import { InventoryResultModel } from './models/InventoryResultModel.js';

// Определение связей
AssetModel.hasMany(InventoryResultModel, { foreignKey: 'assetId', sourceKey: 'assetId' });
InventoryResultModel.belongsTo(AssetModel, { foreignKey: 'assetId', targetKey: 'assetId' });

export async function initializeDatabase() {
  try {
    await sequelize.authenticate();
    console.log('Соединение с базой данных установлено успешно.');

    // Синхронизация моделей
    await sequelize.sync({ alter: true });
    console.log('Модели синхронизированы с базой данных.');
  } catch (error) {
    console.error('Ошибка при подключении к базе данных:', error);
  }
}