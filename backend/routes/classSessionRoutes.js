const express = require("express");
const router = express.Router();
const classSessionController = require("../controllers/classSessionController");

router.get("/", classSessionController.getSessions);
router.post("/", classSessionController.addSession);

module.exports = router;
