const express = require('express');
const userEngagementController = require('../controllers/userEngagementController');
const router = express.Router();

router.get('/', userEngagementController.getUserEngagement);

module.exports = router;