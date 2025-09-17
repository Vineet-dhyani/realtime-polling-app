const { PrismaClient } = require('@prisma/client');

class PollService {
  constructor() {
    this.prisma = new PrismaClient();
  }

  async createPoll({ creatorId, question, options }) {
    const user = await this.prisma.user.findUnique({ where: { id: creatorId } });
    if (!user) throw Object.assign(new Error('creatorId invalid'), { status: 400 });

    const poll = await this.prisma.poll.create({
      data: {
        question,
        creatorId,
        options: { create: options.map(t => ({ text: t })) }
      },
      include: { options: true }
    });
    return poll;
  }

  async getPoll(id) {
    const poll = await this.prisma.poll.findUnique({
      where: { id },
      include: {
        options: { include: { votes: true } },
        creator: { select: { id: true, name: true } }
      }
    });
    if (!poll) throw Object.assign(new Error('Poll not found'), { status: 404 });

    const options = poll.options.map(o => ({ id: o.id, text: o.text, votes: o.votes.length }));
    return {
      id: poll.id, question: poll.question, isPublished: poll.isPublished,
      creator: poll.creator, options, createdAt: poll.createdAt, updatedAt: poll.updatedAt
    };
  }

  async getAll() {
    const polls = await this.prisma.poll.findMany({ include: { creator: { select: { id: true, name: true } } }, orderBy: { createdAt: 'desc' } });
    return polls;
  }

  async publishPoll(id, isPublished) {
    const poll = await this.prisma.poll.update({ where: { id }, data: { isPublished } });
    return poll;
  }
}

module.exports = new PollService();
