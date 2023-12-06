const express = require('express');
const profilesController = require('../controllers/profilesController');
const router = express.Router();

router.get('/', profilesController.getAllProfiles);
router.get('/:id', profilesController.getProfileById);
router.post('/', profilesController.createProfile);
router.put('/:id', profilesController.updateProfile);

module.exports = router;