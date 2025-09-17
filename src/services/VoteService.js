const { PrismaClient } = require('@prisma/client');

class VoteService {
  constructor(socketServer) {
    this.prisma = new PrismaClient();
    this.socketServer = socketServer;
  }

  async castVote({ userId, pollOptionId }) {
    const option = await this.prisma.pollOption.findUnique({ where: { id: pollOptionId } });
    if (!option) {
      throw Object.assign(new Error('Invalid pollOptionId'), { status: 400 });
    }

    const pollId = option.pollId;

    // 🔒 Atomic cast-or-update (upsert)
    const vote = await this.prisma.vote.upsert({
      where: {
        unique_user_poll_vote: { userId, pollId }
      },
      update: {
        pollOptionId
      },
      create: {
        userId,
        pollId,
        pollOptionId
      }
    });

    // Broadcast fresh counts
    this.socketServer.broadcastPollUpdate(pollId).catch(err => {
      console.error('socket broadcast error', err);
    });

    return {
      id: vote.id,
      pollId,
      pollOptionId,
      createdAt: vote.createdAt
    };
  }
}

module.exports = VoteService;
