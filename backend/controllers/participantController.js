const Participant = require('../models/Participant');

// @desc    Create/Submit participant registration
// @route   POST /api/participant/register
// @access  Private (Participant)
const submitRegistration = async (req, res) => {
    try {
        const { age, gender, martialArt, weightCategory, beltLevel, phone } = req.body;

        // Check if user already submitted an application
        const existingApp = await Participant.findOne({ userId: req.user.id });
        
        if (existingApp) {
            return res.status(400).json({ message: 'Application already submitted' });
        }

        const participant = await Participant.create({
            userId: req.user.id,
            age,
            gender,
            martialArt,
            weightCategory,
            beltLevel,
            phone,
            status: 'pending' // default
        });

        res.status(201).json(participant);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get current user's registration status
// @route   GET /api/participant/status
// @access  Private
const getRegistrationStatus = async (req, res) => {
    try {
        const participant = await Participant.findOne({ userId: req.user.id });

        if (!participant) {
            return res.status(404).json({ message: 'No registration found' });
        }

        res.status(200).json(participant);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update participant registration
// @route   PUT /api/participant/update
// @access  Private
const updateRegistration = async (req, res) => {
    try {
        const participant = await Participant.findOne({ userId: req.user.id });

        if (!participant) {
            return res.status(404).json({ message: 'No registration found' });
        }

        // Only allow update if not approved/rejected, or depending on business logic
        if (participant.status !== 'pending') {
            return res.status(400).json({ message: 'Cannot update after application has been processed' });
        }

        const updatedParticipant = await Participant.findOneAndUpdate(
            { userId: req.user.id },
            req.body,
            { new: true, runValidators: true }
        );

        res.status(200).json(updatedParticipant);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

module.exports = {
    submitRegistration,
    getRegistrationStatus,
    updateRegistration
};
