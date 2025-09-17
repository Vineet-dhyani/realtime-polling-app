const UserService = require('../services/UserService');

class UserController {
  static async create(req, res, next) {
    try {
      const { name, email, password } = req.body;
      const result = await UserService.createUser({ name, email, password });
      res.status(201).json(result);
    } catch (err) { next(err); }
  }

  static async get(req, res, next) {
    try {
      const id = Number(req.params.id);
      const user = await UserService.getUser(id);
      res.json(user);
    } catch (err) { next(err); }
  }
}

module.exports = UserController;
