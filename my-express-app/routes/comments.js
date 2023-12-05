const express = require('express');
const commentsController = require('../controllers/commentsController');
const router = express.Router();

router.get('/:blogId', commentsController.getCommentsForBlog);
router.put('/:id', commentsController.updateComment);
router.post('/', commentsController.createComment);

module.exports = router;