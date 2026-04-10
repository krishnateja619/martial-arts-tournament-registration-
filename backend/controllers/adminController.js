const Participant = require('../models/Participant');

// @desc    Get all participants
// @route   GET /api/admin/participants
// @access  Private/Admin
const getAllParticipants = async (req, res) => {
    try {
        // Populate user details (name, email)
        const participants = await Participant.find().populate('userId', 'name email');
        res.status(200).json(participants);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update participant status
// @route   PUT /api/admin/participants/:id/status
// @access  Private/Admin
const updateParticipantStatus = async (req, res) => {
    try {
        const { status } = req.body;
        
        if (!['pending', 'approved', 'rejected'].includes(status)) {
            return res.status(400).json({ message: 'Invalid status' });
        }

        const participant = await Participant.findById(req.params.id);

        if (!participant) {
            return res.status(404).json({ message: 'Participant not found' });
        }

        participant.status = status;
        await participant.save();

        res.status(200).json(participant);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete a participant
// @route   DELETE /api/admin/participants/:id
// @access  Private/Admin
const deleteParticipant = async (req, res) => {
    try {
        const participant = await Participant.findById(req.params.id);

        if (!participant) {
            return res.status(404).json({ message: 'Participant not found' });
        }

        await participant.deleteOne();
        res.status(200).json({ id: req.params.id, message: 'Participant removed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getAllParticipants,
    updateParticipantStatus,
    deleteParticipant
};
