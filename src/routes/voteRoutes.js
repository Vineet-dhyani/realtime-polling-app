const express = require('express');
const { body } = require('express-validator');
const Validate = require('../middlewares/Validate');
const VoteController = require('../controllers/voteController');

const router = express.Router();

router.post('/', [
  body('userId').isInt().toInt(),
  body('pollOptionId').isInt().toInt()
], Validate.run, VoteController.cast);

module.exports = router;
