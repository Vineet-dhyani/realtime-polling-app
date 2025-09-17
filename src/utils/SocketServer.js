const { Server } = require('socket.io');
const { PrismaClient } = require('@prisma/client');

class SocketServer {
  constructor() {
    this.io = null;
    this.prisma = new PrismaClient();
  }

  init(server) {
    if (this.io) return this.io;

    this.io = new Server(server, {
      cors: { origin: '*', methods: ['GET', 'POST'] }
    });

    this.io.on('connection', (socket) => {
      console.log('socket connected', socket.id);

      socket.on('join_poll', ({ pollId }) => {
        if (!pollId) return;
        socket.join(this.roomName(pollId));
      });

      socket.on('leave_poll', ({ pollId }) => {
        if (!pollId) return;
        socket.leave(this.roomName(pollId));
      });

      socket.on('disconnect', () => {
        console.log('socket disconnected', socket.id);
      });
    });

    return this.io;
  }

  roomName(pollId) {
    return `poll_${pollId}`;
  }

  async broadcastPollUpdate(pollId) {
    if (!this.io) return;

    // ✅ use _count to get vote totals per option
    const options = await this.prisma.pollOption.findMany({
      where: { pollId },
      include: {
        _count: { select: { votes: true } }
      }
    });

    const payload = options.map(o => ({
      id: o.id,
      text: o.text,
      votes: o._count.votes
    }));

    this.io.to(this.roomName(pollId)).emit('poll_update', {
      pollId,
      options: payload
    });
  }
}

module.exports = new SocketServer();
