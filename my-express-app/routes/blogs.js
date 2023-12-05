const express = require('express');
const blogsController = require('../controllers/blogsController');
const router = express.Router();

router.get('/', blogsController.getAllBlogs); // Route for getting all blogs with pagination
router.get('/:id', blogsController.getBlogById); // Route for getting a single blog by ID
router.delete('/:id', blogsController.deleteBlog);
router.post('/', blogsController.createBlog);

module.exports = router;