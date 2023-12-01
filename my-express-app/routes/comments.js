const express = require('express');
const commentsController = require('../controllers/commentsController');
const router = express.Router();

router.get('/:blogId', commentsController.getCommentsForBlog);

module.exports = router;