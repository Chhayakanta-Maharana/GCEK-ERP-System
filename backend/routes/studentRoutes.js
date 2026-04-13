const express = require('express');
const router = express.Router();
const multer = require('multer');
const studentController = require('../controllers/studentController');
const { protect } = require('../middleware/authMiddleware');

const upload = multer({ dest: 'uploads/' });

router.post('/import', studentController.bulkImportStudents);
router.post('/upload', upload.single('file'), studentController.uploadStudentsFile);
router.post('/add', studentController.addSingleStudent);
router.get('/', studentController.getStudentsByClass);
router.get('/list', studentController.listStudentsByBranch);
router.put('/:id', studentController.updateStudent);
router.delete('/bulk', studentController.bulkDeleteStudents);
router.delete('/:id', studentController.deleteStudent);

module.exports = router;
