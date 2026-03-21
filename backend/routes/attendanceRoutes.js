const express = require('express');
const router = express.Router();
const attendanceController = require('../controllers/attendanceController');

router.post('/mark', attendanceController.markAttendance);
router.post('/ensure', attendanceController.ensureAttendanceForDay);
router.get('/stats', attendanceController.getAttendanceStats);
router.get('/student/:regdNo', attendanceController.getStudentAttendance);
router.get('/export', attendanceController.exportAttendance);
router.get('/sheet', attendanceController.getAttendanceSheet);
router.put('/update', attendanceController.updateAttendanceCell);

module.exports = router;
