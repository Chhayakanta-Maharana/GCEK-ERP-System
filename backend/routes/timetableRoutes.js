const express = require("express");
const router = express.Router();
const timetableController = require("../controllers/timetableController");

router.get("/", timetableController.getTimetable);
router.post("/", timetableController.saveTimetable);
router.post("/upload", timetableController.uploadTimetable); // Might need multer later

module.exports = router;
