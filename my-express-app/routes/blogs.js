const express = require('express');
const blogsController = require('../controllers/blogsController');
const router = express.Router();

router.get('/', blogsController.getAllBlogs);
router.get('/:id', blogsController.getBlogById);
router.put('/:id', blogsController.updateBlog);
router.delete('/:id', blogsController.deleteBlog);
router.post('/', blogsController.createBlog);

module.exports = router;