const express = require('express');
const programsController = require('../controllers/programsController');
const router = express.Router();

router.get('/', programsController.getAllPrograms);

//router.get('/', programsController.getMaxId);

router.post('/', programsController.createProgram);

module.exports = router;