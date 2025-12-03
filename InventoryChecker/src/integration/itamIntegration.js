import axios from 'axios';
import { config } from '../config/itamConfig.js';
import { Asset } from '../models/Asset.js';

/**
 * Класс для интеграции с ИТАМ системой
 */
export class ITAMIntegration {
  constructor() {
    this.apiBaseURL = config.itam.apiUrl;
    this.username = config.itam.username;
    this.password = config.itam.password;
  }

  /**
   * Получение токена аутентификации
   */
  async authenticate() {
    try {
      const response = await axios.post(`${this.apiBaseURL}/auth`, {
        username: this.username,
        password: this.password
      });
      
      this.token = response.data.token;
      return this.token;
    } catch (error) {
      console.error('Ошибка аутентификации в ИТАМ системе:', error.message);
      throw error;
    }
  }

  /**
   * Получение списка активов из ИТАМ системы
   */
  async getAssets(filters = {}) {
    try {
      const headers = {
        'Authorization': `Bearer ${this.token}`
      };
      
      const response = await axios.get(`${this.apiBaseURL}/assets`, {
        headers,
        params: filters
      });
      
      // Преобразование данных под внутреннюю модель
      const assets = response.data.map(item => new Asset(
        item.id,
        item.assetId,
        item.type,
        item.model,
        item.manufacturer,
        item.serialNumber,
        item.location,
        item.owner,
        item.status,
        item.qrCode,
        item.createdAt,
        item.updatedAt
      ));
      
      return assets;
    } catch (error) {
      console.error('Ошибка получения активов из ИТАМ системы:', error.message);
      throw error;
    }
  }

  /**
   * Получение актива по ID из ИТАМ системы
   */
  async getAssetById(assetId) {
    try {
      const headers = {
        'Authorization': `Bearer ${this.token}`
      };
      
      const response = await axios.get(`${this.apiBaseURL}/assets/${assetId}`, {
        headers
      });
      
      const item = response.data;
      return new Asset(
        item.id,
        item.assetId,
        item.type,
        item.model,
        item.manufacturer,
        item.serialNumber,
        item.location,
        item.owner,
        item.status,
        item.qrCode,
        item.createdAt,
        item.updatedAt
      );
    } catch (error) {
      console.error('Ошибка получения актива из ИТАМ системы:', error.message);
      throw error;
    }
  }

  /**
   * Отправка результатов инвентаризации в ИТАМ систему
   */
  async sendInventoryResults(results) {
    try {
      const headers = {
        'Authorization': `Bearer ${this.token}`,
        'Content-Type': 'application/json'
      };
      
      const response = await axios.post(`${this.apiBaseURL}/inventory/results`, {
        results: results,
        timestamp: new Date(),
        source: 'mobile_inventory_app'
      }, {
        headers
      });
      
      return response.data;
    } catch (error) {
      console.error('Ошибка отправки результатов инвентаризации в ИТАМ систему:', error.message);
      throw error;
    }
  }

  /**
   * Получение отчета об инвентаризации из ИТАМ системы
   */
  async getInventoryReport(filters = {}) {
    try {
      const headers = {
        'Authorization': `Bearer ${this.token}`
      };
      
      const response = await axios.get(`${this.apiBaseURL}/reports/inventory`, {
        headers,
        params: filters
      });
      
      return response.data;
    } catch (error) {
      console.error('Ошибка получения отчета об инвентаризации из ИТАМ системы:', error.message);
      throw error;
    }
  }
}