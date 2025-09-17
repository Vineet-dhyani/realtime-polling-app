const prisma = require("../../prisma/client");
const bcrypt = require("bcryptjs");

class AuthService {
  async register(name, email, password) {
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) throw new Error("Email already in use");

    const passwordHash = await bcrypt.hash(password, 10);
    return prisma.user.create({
      data: { name, email, passwordHash }
    });
  }

  async login(email, password) {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) throw new Error("User not found");

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) throw new Error("Invalid credentials");

    return user;
  }
}

module.exports = new AuthService();
