const express = require('express');
const recommendationsController = require('../controllers/recommendationsController');
const router = express.Router();

router.get('/:userId', recommendationsController.getRecommendations);

module.exports = router;