const express = require('express');
const router = express.Router();
const { 
    getAllParticipants, 
    updateParticipantStatus, 
    deleteParticipant 
} = require('../controllers/adminController');
const { protect, admin } = require('../middleware/authMiddleware');

// All routes here are protected and require admin role
router.use(protect, admin);

router.route('/participants')
    .get(getAllParticipants);

router.route('/participants/:id/status')
    .put(updateParticipantStatus);

router.route('/participants/:id')
    .delete(deleteParticipant);

module.exports = router;
