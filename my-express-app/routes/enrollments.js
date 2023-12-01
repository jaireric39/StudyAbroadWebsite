const express = require('express');
const enrollmentsController = require('../controllers/enrollmentsController');
const router = express.Router();

router.get('/', enrollmentsController.getAllEnrollments);

module.exports = router;