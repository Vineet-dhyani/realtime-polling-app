const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

class UserService {
  constructor() {
    this.prisma = new PrismaClient();
  }

  async createUser({ name, email, password }) {
    const existing = await this.prisma.user.findUnique({ where: { email } });
    if (existing) throw Object.assign(new Error('Email already registered'), { status: 409 });

    const hash = await bcrypt.hash(password, 10);
    const user = await this.prisma.user.create({ data: { name, email, passwordHash: hash } });
    const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET || 'secretkey', { expiresIn: '7d' });
    return { user: { id: user.id, name: user.name, email: user.email }, token };
  }

  async getUser(id) {
    const user = await this.prisma.user.findUnique({ where: { id }, select: { id: true, name: true, email: true, createdAt: true } });
    if (!user) throw Object.assign(new Error('User not found'), { status: 404 });
    return user;
  }
}

module.exports = new UserService();
