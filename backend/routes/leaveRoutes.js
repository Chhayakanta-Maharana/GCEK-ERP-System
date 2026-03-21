const express = require('express');
const router = express.Router();
const leaveController = require('../controllers/leaveController');

// Apply for leave (Student) with pdf document
router.post('/apply', leaveController.uploadMiddleware, leaveController.applyLeave);

// Get student's leave history
router.get('/student/:regdNo', leaveController.getStudentLeaves);

// Get pending leaves for authorities (HOD, Dean, Principal -> via ?role=... query parameter)
router.get('/pending', leaveController.getPendingLeaves);

// Update leave status
router.patch('/:id/status', leaveController.updateLeaveStatus);

// Get a single leave by ID
router.get('/:id', leaveController.getLeaveById);

module.exports = router;
