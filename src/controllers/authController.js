const authService = require("../services/authService");
const { success, error } = require("../utils/response");

class AuthController {
  async register(req, res) {
    try {
      const { name, email, password } = req.body;
      const user = await authService.register(name, email, password);
      return success(res, user, "User registered successfully");
    } catch (err) {
      return error(res, err.message, 400);
    }
  }

  async login(req, res) {
    try {
      const { email, password } = req.body;
      const user = await authService.login(email, password);
      return success(res, user, "Login successful");
    } catch (err) {
      return error(res, err.message, 401);
    }
  }
}

module.exports = new AuthController();
