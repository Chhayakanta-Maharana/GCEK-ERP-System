const Student = require('../models/Student');
const fs = require('fs');
const xlsx = require('xlsx');
const pdfParse = require('pdf-parse');
const { adminCreateUserHelper } = require('./authController');

exports.uploadStudentsFile = async (req, res) => {
    try {
        const { branch, semester, section } = req.body;
        const file = req.file;

        if (!branch || !semester || !section || !file) {
            return res.status(400).json({ message: "Branch, semester, section, and file are required." });
        }

        let parsedStudents = [];

        if (file.mimetype.includes('excel') || file.mimetype.includes('spreadsheet') || file.originalname.endsWith('.xlsx') || file.originalname.endsWith('.xls') || file.originalname.endsWith('.csv')) {
            const workbook = xlsx.readFile(file.path);
            const sheetName = workbook.SheetNames[0];
            const data = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName], { header: 1 });

            for (let i = 1; i < data.length; i++) {
                const row = data[i];
                // Try grabbing at least two columns
                if (row.length >= 2 && row[0]) {
                    parsedStudents.push({ 
                        regdNo: String(row[0]).trim(), 
                        name: String(row[1]).trim(),
                        phoneNumber: row[2] ? String(row[2]).trim() : '',
                        email: row[3] ? String(row[3]).trim() : ''
                    });
                }
            }
        }
        else if (file.mimetype === 'application/pdf' || file.originalname.endsWith('.pdf')) {
            const dataBuffer = fs.readFileSync(file.path);
            const data = await pdfParse(dataBuffer);
            const lines = data.text.split('\n');
            // Assuming tabular data format extracting numbers like 210123001 Name
            const studentRegex = /(\d{8,15})\s+(.+)/;
            lines.forEach(line => {
                const match = line.match(studentRegex);
                if (match) {
                    parsedStudents.push({ 
                        regdNo: match[1].trim(), 
                        name: match[2].trim(),
                        phoneNumber: '' // PDF regex usually doesn't have phone
                    });
                }
            });
        } else {
            fs.unlinkSync(file.path);
            return res.status(400).json({ message: "Unsupported file type. Please upload Excel (.xlsx) or PDF (.pdf)." });
        }

        if (parsedStudents.length === 0) {
            fs.unlinkSync(file.path);
            return res.status(400).json({ message: "Could not extract student data. Ensure the document has Registration Number followed by Name." });
        }

        await Student.deleteMany({ branch, semester, section });

        const studentDocs = parsedStudents.map(s => ({
            name: s.name,
            regdNo: s.regdNo,
            phoneNumber: s.phoneNumber,
            email: s.email,
            branch,
            semester,
            section
        }));

        await Student.insertMany(studentDocs);

        // Create User records for these students so they can login
        for (const s of studentDocs) {
            await adminCreateUserHelper({
                fullName: s.name,
                email: s.email || `${s.regdNo}@gcekbpatna.ac.in`, // Use provided email or fallback
                role: 'Student',
                department: s.branch,
                regdNo: s.regdNo,
                phone: s.phoneNumber
            });
        }

        if (fs.existsSync(file.path)) fs.unlinkSync(file.path);

        res.status(201).json({ message: "Students imported successfully via file.", count: studentDocs.length });
    } catch (error) {
        console.error("Error bulk importing students via file:", error);
        if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
        res.status(500).json({ message: "Server error during file import.", error: error.message });
    }
};

exports.bulkImportStudents = async (req, res) => {
    try {
        const { branch, semester, section, students } = req.body;

        if (!branch || !semester || !section || !students || !Array.isArray(students)) {
            return res.status(400).json({ message: "Invalid request payload. Ensure branch, semester, section, and an array of students are provided." });
        }

        // Delete existing students in this exact branch/semester/section pool to replace with the fresh list
        await Student.deleteMany({ branch, semester, section });

        // Map the payload to include branch, semester, and section for each student
        const studentDocs = students.map(s => ({
            name: s.name,
            regdNo: s.regdNo,
            phoneNumber: s.phoneNumber,
            email: s.email,
            branch,
            semester,
            section
        }));

        await Student.insertMany(studentDocs);

        // Create User records for these students so they can login
        for (const s of studentDocs) {
            await adminCreateUserHelper({
                fullName: s.name,
                email: s.email || `${s.regdNo}@gcekbpatna.ac.in`, // Use explicitly provided email or fallback
                role: 'Student',
                department: s.branch,
                regdNo: s.regdNo,
                phone: s.phoneNumber
            });
        }

        res.status(201).json({ message: "Students imported successfully.", count: studentDocs.length });
    } catch (error) {
        console.error("Error bulk importing students:", error);
        res.status(500).json({ message: "Server error during student import.", error: error.message });
    }
};

exports.getStudentsByClass = async (req, res) => {
    try {
        const { branch, semester, section } = req.query;

        const query = {};
        if (branch) query.branch = branch;
        if (section) query.section = section;

        if (semester) {
            const sem = semester.trim();
            const semVariants = [sem];

            // Accept either "5th" or "5th Sem" (and vice-versa)
            if (!/\bsem\b$/i.test(sem)) {
                semVariants.push(`${sem} Sem`);
            } else {
                semVariants.push(sem.replace(/\s*sem$/i, '').trim());
            }

            // If semester includes digits, match any value containing that digit (e.g. "5" or "5th").
            const digitMatch = sem.match(/\d+/);
            if (digitMatch) {
                const digit = digitMatch[0];
                semVariants.push(new RegExp(`\\b${digit}\\b`, 'i'));
            }

            // Also allow substring matches so things like "Semester 5" still work.
            semVariants.push(new RegExp(sem.replace(/\s+/g, '.*'), 'i'));

            query.semester = { $in: semVariants };
        }

        const students = await Student.find(query).sort({ regdNo: 1 });
        res.status(200).json(students);
    } catch (error) {
        console.error("Error fetching students:", error);
        res.status(500).json({ message: "Server error fetching students.", error: error.message });
    }
};

