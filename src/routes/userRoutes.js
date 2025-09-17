const express = require('express');
const { body, param } = require('express-validator');
const Validate = require('../middlewares/Validate');
const UserController = require('../controllers/userController');

const router = express.Router();

router.post('/', [
  body('name').isString().trim().notEmpty(),
  body('email').isEmail(),
  body('password').isLength({ min: 6 })
], Validate.run, UserController.create);

router.get('/:id', [param('id').isInt().toInt()], Validate.run, UserController.get);

module.exports = router;
