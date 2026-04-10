const express = require('express');
const router = express.Router();
const { 
    submitRegistration, 
    getRegistrationStatus, 
    updateRegistration 
} = require('../controllers/participantController');
const { protect } = require('../middleware/authMiddleware');

router.route('/register')
    .post(protect, submitRegistration);

router.route('/status')
    .get(protect, getRegistrationStatus);

router.route('/update')
    .put(protect, updateRegistration);

module.exports = router;
