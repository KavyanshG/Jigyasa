const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
    notificationId: {
        type: Number,
        required: true,
        unique: true
    },
    volunteerId: {
        type: Number,
        required: true
    },
    message: {
        type: String,
        required: true
    },
    date: {
        type: Date,
        default: Date.now
    },
    // acceptStatus: {
    //     type: Number,
    //     default: 0 // 0: pending, 1: accepted, 2: rejected
    // }
});

const Notification = mongoose.model('Notification', notificationSchema);
module.exports = Notification;