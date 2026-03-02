const express = require("express");
const { getUsers, assignFacultyRole } = require("../controllers/userController");

const router = express.Router();

router.get("/", getUsers);
router.put("/:id/assign", assignFacultyRole);

module.exports = router;
