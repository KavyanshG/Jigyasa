const express = require('express');
const router = express.Router();

const notificationController = require('../controllers/notification.controller');

// update notification status
router.put('/:notificationId/update', notificationController.updateNotificationStatus);

module.exports = router;