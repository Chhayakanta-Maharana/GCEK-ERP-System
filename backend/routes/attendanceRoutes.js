const express = require('express');
const router = express.Router();
const attendanceController = require('../controllers/attendanceController');

router.post('/mark', attendanceController.markAttendance);
router.post('/ensure', attendanceController.ensureAttendanceForDay);
router.get('/stats', attendanceController.getAttendanceStats);
router.get('/institutional-stats', attendanceController.getInstitutionalStats);
router.get('/student/:regdNo', attendanceController.getStudentAttendance);
router.get('/export', attendanceController.exportAttendance);
router.get('/sheet', attendanceController.getAttendanceSheet);
router.put('/update', attendanceController.updateAttendanceCell);

// Staff Attendance
router.post('/staff-mark', attendanceController.markStaffAttendance);
router.get('/staff-summary', attendanceController.getStaffAttendanceSummary);

module.exports = router;
