import jwt from 'jsonwebtoken';
import { config } from '../config/itamConfig.js';

export const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (!token) {
    return res.status(401).json({ success: false, message: 'Access token required' });
  }

  jwt.verify(token, config.jwtSecret, (err, user) => {
    if (err) {
      return res.status(403).json({ success: false, message: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
};

export const authorizeAdmin = (req, res, next) => {
  const userGroups = req.user.groups || [];
  const hasAdminRights = userGroups.some(group => 
    group.toLowerCase().includes('admin') || 
    group.toLowerCase().includes('superadmin')
  );
  
  if (!hasAdminRights) {
    return res.status(403).json({ success: false, message: 'Admin rights required' });
  }
  
  next();
};