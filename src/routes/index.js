const express = require('express');
const router = express.Router();

router.use('/auth', require('./authRoutes'));
router.use('/users', require('./userRoutes'));
router.use('/polls', require('./pollRoutes'));
router.use('/votes', require('./voteRoutes'));

module.exports = router;
