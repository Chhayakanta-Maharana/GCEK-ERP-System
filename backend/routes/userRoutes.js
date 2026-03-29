const express = require("express");
const { getUsers, assignFacultyRole, updateProfile, adminCreateUser, bulkImportUsers, updateUser, deleteUser } = require("../controllers/userController");

const router = express.Router();

router.get("/", getUsers);
router.put("/:id/assign", assignFacultyRole);
router.patch("/:id/profile", updateProfile);
router.post("/admin-create", adminCreateUser);
router.post("/bulk-import", bulkImportUsers);

// Admin/Principal Management
router.patch("/:id", updateUser);
router.delete("/:id", deleteUser);

module.exports = router;

