// src/middlewares/Validate.js
const { validationResult } = require('express-validator');

class Validate {
  static run(req, res, next) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array().map(e => ({ param: e.param, msg: e.msg })) });
    }
    next();
  }
}

module.exports = Validate;
