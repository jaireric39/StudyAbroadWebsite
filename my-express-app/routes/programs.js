const express = require('express');
const programsController = require('../controllers/programsController');
const router = express.Router();

router.get('/', programsController.getAllPrograms);

router.delete('/:id', programsController.deleteProgram);

router.post('/', programsController.createProgram);

module.exports = router;