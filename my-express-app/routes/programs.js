const express = require('express');
const programsController = require('../controllers/programsController');
const router = express.Router();

router.get('/', programsController.getAllPrograms);

module.exports = router;