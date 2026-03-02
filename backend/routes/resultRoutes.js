const express = require('express');
const router = express.Router();
const resultController = require('../controllers/resultController');

router.post('/upload', resultController.uploadResult);
router.get('/export', resultController.exportResult);
router.get('/uploaded', resultController.getUploadedResults);
router.get('/student/:regdNo', resultController.getStudentResult);
router.delete('/:id', resultController.deleteResult);

module.exports = router;
