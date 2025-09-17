// src/middlewares/AuthMiddleware.js
const jwt = require('jsonwebtoken');

class AuthMiddleware {
  static protect(req, res, next) {
    const auth = req.headers.authorization;
    if (!auth || !auth.startsWith('Bearer ')) return res.status(401).json({ message: 'Not authenticated' });
    const token = auth.split(' ')[1];
    try {
      const payload = jwt.verify(token, process.env.JWT_SECRET || 'secretkey');
      req.user = payload;
      next();
    } catch (err) {
      return res.status(401).json({ message: 'Invalid token' });
    }
  }
}

module.exports = AuthMiddleware;
