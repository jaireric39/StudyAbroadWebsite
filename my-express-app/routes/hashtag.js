const express = require('express');
const hashtagController = require('../controllers/hashtagController');
const router = express.Router();

router.get('/', hashtagController.getAllHashtags);

module.exports = router;