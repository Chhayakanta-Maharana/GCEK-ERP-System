const express = require("express");
const { getUsers, assignFacultyRole, updateProfile } = require("../controllers/userController");

const router = express.Router();

router.get("/", getUsers);
router.put("/:id/assign", assignFacultyRole);
router.patch("/:id/profile", updateProfile);

module.exports = router;

