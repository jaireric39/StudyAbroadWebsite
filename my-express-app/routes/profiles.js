const express = require('express');
const profilesController = require('../controllers/profilesController');
const router = express.Router();

router.get('/', profilesController.getAllProfiles);
router.post('/', profilesController.createProfile);

module.exports = router;