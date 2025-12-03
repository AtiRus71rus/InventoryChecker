import { DataTypes } from 'sequelize';
import { sequelize } from '../database.js';

export const InventoryResultModel = sequelize.define('InventoryResult', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
 },
  assetId: {
    type: DataTypes.STRING,
    allowNull: false,
    references: {
      model: 'assets',
      key: 'assetId'
    }
 },
  userId: {
    type: DataTypes.STRING,
    allowNull: false
  },
  scanned: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false
  },
  comment: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  status: {
    type: DataTypes.STRING,
    allowNull: true
  },
  scannedAt: {
    type: DataTypes.DATE,
    allowNull: true
 },
  createdAt: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW
  },
  updatedAt: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'inventory_results',
  timestamps: true
});