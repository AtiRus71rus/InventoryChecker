// authController.js
import ActiveDirectory from 'activedirectory2';
import jwt from 'jsonwebtoken';
import { config } from '../../config/itamConfig.js';

export async function postAuth(req, res) {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ success: false, message: 'Логин и пароль обязательны' });
  }

  const adConfig = {
    url: config.ldap.url,
    baseDN: config.ldap.baseDN,
    username: username,
    password: password,
  };

  const ad = new ActiveDirectory(adConfig);

  try {
    // Аутентификация пользователя
    const authResult = await authenticateUser(ad, username, password);
    if (!authResult.authenticated) {
      console.log(`Пользователь ${username} не прошел аутентификацию.`);
      return res.status(401).json({ success: false, message: 'Неверные учетные данные' });
    }

    // Получение информации о пользователе
    const userInfo = await findUser(ad, username);
    if (!userInfo) {
      console.log(`Пользователь ${username} не найден.`);
      return res.status(404).json({ success: false, message: 'Пользователь не найден' });
    }

    // Получение групп пользователя
    const groupMembership = await getUserGroupMembership(ad, userInfo.distinguishedName);

    // Проверка прав доступа
    const hasAdminRights = groupMembership.some(group => 
      group.toLowerCase().includes('admin') || 
      group.toLowerCase().includes('superadmin')
    );

    if (!hasAdminRights) {
      return res.status(403).json({ success: false, message: 'Недостаточно прав для доступа к системе инвентаризации' });
    }

    // Генерация JWT токена
    const token = jwt.sign(
      { 
        username: username, 
        displayName: userInfo.displayName || userInfo.cn,
        email: userInfo.mail || userInfo.userPrincipalName,
        groups: groupMembership.map(group => group.toLowerCase())
      },
      config.jwtSecret,
      { expiresIn: '24h' }
    );

    // Ответ с успешной аутентификацией и токеном
    res.json({
      success: true,
      token: token,
      data: {
        username: username,
        displayName: userInfo.displayName || userInfo.cn,
        email: userInfo.mail || userInfo.userPrincipalName,
        groups: groupMembership.map(group => group.toLowerCase())
      }
    });
  } catch (err) {
    console.error('Ошибка при обработке аутентификации и данных пользователя:', err.stack);
    return res.status(500).json({ success: false, message: 'Ошибка сервера' });
  }
}

export async function logout(req, res) {
  // В случае с JWT токенами на клиентской стороне просто удаляем токен
  // На сервере можно реализовать черный список токенов при необходимости
  res.json({ success: true, message: 'Выход из системы выполнен успешно' });
}

async function authenticateUser(ad, username, password) {
  return new Promise((resolve, reject) => {
    ad.authenticate(username, password, (err, auth) => {
      if (err) {
        console.error('Ошибка аутентификации:', err);
        return reject(new Error('Ошибка аутентификации.'));
      }
      console.log(`Аутентификация для пользователя ${username}:`, auth);
      resolve({ authenticated: auth });
    });
  });
}

async function findUser(ad, username) {
  return new Promise((resolve, reject) => {
    ad.findUser(username, (err, user) => {
      if (err) {
        console.error('Ошибка при поиске пользователя:', err);
        return reject(err);
      }
      if (!user) {
        console.log(`Пользователь ${username} не найден.`);
        return reject(new Error('Пользователь не найден.'));
      }
      console.log('Пользователь найден:', user);
      resolve(user);
    });
  });
}

async function getUserGroupMembership(ad, distinguishedName) {
  return new Promise((resolve, reject) => {
    // Группы, которые дают доступ к системе инвентаризации
    const groupsToCheck = [
      'WG_MTGSales_ROP',
      'WG_MTGSales_SV',
      'WG_MTGSales_Admin',
      'WG_MTGSales_ETP',
      'IT-Admins',
      'Inventory-Admins'
    ];

    ad.isUserMemberOf(distinguishedName, groupsToCheck, (err, isMemberOf) => {
      if (err) {
        console.error('Ошибка при проверке членства в группах:', err.stack);
        return reject(err);
      }

      let validGroups = [];
      for (let key in isMemberOf) {
        if (typeof key === 'string' && typeof isMemberOf[key] === 'boolean' && isMemberOf[key]) {
          validGroups.push(key.toLowerCase());
        }
      }
      resolve(validGroups);
    });
  });
}
