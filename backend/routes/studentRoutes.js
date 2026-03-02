const express = require('express');
const router = express.Router();
const multer = require('multer');
const studentController = require('../controllers/studentController');

const upload = multer({ dest: 'uploads/' });

router.post('/import', studentController.bulkImportStudents);
router.post('/upload', upload.single('file'), studentController.uploadStudentsFile);
router.get('/', studentController.getStudentsByClass);

module.exports = router;
