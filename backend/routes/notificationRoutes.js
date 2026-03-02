const express = require('express');
const router = express.Router();
const notificationController = require('../controllers/notificationController');

// Get all notifications for a student
router.get('/student/:regdNo', notificationController.getStudentNotifications);

// Mark notification as read
router.post('/:notificationId/read', notificationController.markAsRead);

module.exports = router;
