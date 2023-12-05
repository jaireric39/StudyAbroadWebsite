const express = require('express');
const blogsController = require('../controllers/blogsController');
const router = express.Router();

router.get('/', blogsController.getAllBlogs);
router.get('/:id', blogsController.getBlogById);
router.put('/:id', blogsController.updateBlog);

module.exports = router;