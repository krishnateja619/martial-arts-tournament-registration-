const mongoose = require('mongoose');

const participantSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    age: {
        type: Number,
        required: [true, 'Please add age']
    },
    gender: {
        type: String,
        required: [true, 'Please add gender'],
        enum: ['Male', 'Female', 'Other']
    },
    martialArt: {
        type: String,
        required: [true, 'Please specify the martial art type']
    },
    weightCategory: {
        type: String,
        required: [true, 'Please specify weight category']
    },
    beltLevel: {
        type: String,
        required: [true, 'Please specify belt level']
    },
    phone: {
        type: String,
        required: [true, 'Please add phone number']
    },
    status: {
        type: String,
        enum: ['pending', 'approved', 'rejected'],
        default: 'pending'
    }
}, {
    timestamps: true
});

const Participant = mongoose.model('Participant', participantSchema);
module.exports = Participant;
