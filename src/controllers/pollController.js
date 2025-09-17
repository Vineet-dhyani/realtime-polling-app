const PollService = require('../services/PollService');

class PollController {
  static async create(req, res, next) {
    try {
      const payload = req.body;
      const poll = await PollService.createPoll(payload);
      res.status(201).json(poll);
    } catch (err) { next(err); }
  }

  static async get(req, res, next) {
    try {
      const id = Number(req.params.id);
      const poll = await PollService.getPoll(id);
      res.json(poll);
    } catch (err) { next(err); }
  }

  static async list(req, res, next) {
    try {
      const polls = await PollService.getAll();
      res.json(polls);
    } catch (err) { next(err); }
  }

  static async publish(req, res, next) {
    try {
      const id = Number(req.params.id);
      const { isPublished } = req.body;
      const poll = await PollService.publishPoll(id, isPublished);
      res.json(poll);
    } catch (err) { next(err); }
  }
}

module.exports = PollController;
