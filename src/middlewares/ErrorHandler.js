// src/middlewares/ErrorHandler.js
class ErrorHandler {
  static notFound(req, res, next) {
    res.status(404).json({ status: 404, message: 'Route not found' });
  }

  static handle(err, req, res, next) {
    console.error(err);
    const status = err.status || 500;
    const message = err.message || 'Internal Server Error';
    const payload = { status, message };
    if (process.env.NODE_ENV !== 'production' && err.stack) payload.stack = err.stack;
    res.status(status).json(payload);
  }
}

module.exports = ErrorHandler;
