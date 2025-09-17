const express = require('express');
const { body, param } = require('express-validator');
const Validate = require('../middlewares/Validate');
const PollController = require('../controllers/pollController');
const AuthMiddleware = require('../middlewares/AuthMiddleware');

const router = express.Router();

router.post('/', [
  body('creatorId').isInt().toInt(),
  body('question').isString().trim().notEmpty(),
  body('options').isArray({ min: 2 }),
  body('options.*').isString().trim().notEmpty()
], Validate.run, PollController.create);

router.get('/', PollController.list);
router.get('/:id', [param('id').isInt().toInt()], Validate.run, PollController.get);

router.patch('/:id/publish', [param('id').isInt().toInt(), body('isPublished').isBoolean()], Validate.run, PollController.publish);

module.exports = router;
