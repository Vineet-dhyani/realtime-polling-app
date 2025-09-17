const VoteServiceClass = require('../services/VoteService');
const SocketServer = require('../utils/SocketServer');

class VoteController {
  static voteService = new VoteServiceClass(SocketServer); // inject socket server

  static async cast(req, res, next) {
    try {
      const { userId, pollOptionId } = req.body;
      const result = await VoteController.voteService.castVote({ userId, pollOptionId });
      res.status(201).json(result);
    } catch (err) { next(err); }
  }
}

module.exports = VoteController;
