const LeaveApplication = require('../models/LeaveApplication');
const Notification = require('../models/Notification');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Ensure uploads directory exists
const uploadDir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

// Set up multer storage
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadDir); // Save in backend/uploads directory
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, 'leave-' + uniqueSuffix + path.extname(file.originalname));
    }
});

// File filter to only accept PDF
const fileFilter = (req, file, cb) => {
    if (file.mimetype === 'application/pdf') {
        cb(null, true);
    } else {
        cb(new Error('Only PDF files are allowed!'), false);
    }
};

const upload = multer({ storage: storage, fileFilter: fileFilter });
exports.uploadMiddleware = upload.single('document');

// Apply for leave (Student)
exports.applyLeave = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'Document upload (PDF) is mandatory.' });
        }

        const { studentRegdNo, studentName, branch, semester, startDate, endDate, category, specialRecognition, purpose } = req.body;

        // Calculate duration on backend just to be safe
        const start = new Date(startDate);
        const end = new Date(endDate);
        const diffTime = Math.abs(end - start);
        const durationDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1; // inclusive of start and end date

        const documentUrl = `/uploads/${req.file.filename}`;

        const leaveApp = new LeaveApplication({
            studentRegdNo,
            studentName,
            branch,
            semester,
            startDate: start,
            endDate: end,
            durationDays,
            category: category || 'no',
            specialRecognition: specialRecognition || 'none',
            purpose,
            documentUrl
        });

        await leaveApp.save();

        // Optionally send a notification to HOD
        try {
            const notif = new Notification({
                recipient: 'HOD', // Just a placeholder strategy, we might broadcast it to the role
                title: 'New Leave Application',
                message: `${studentName} (${studentRegdNo}) applied for ${durationDays} days leave.`,
                type: 'LEAVE',
                branch: branch
            });
            await notif.save();
        } catch (err) {
            console.error("Notif error", err);
        }

        res.status(201).json({ message: 'Leave application submitted successfully', leaveApp });
    } catch (error) {
        console.error("Apply Error:", error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// Get student's own leaves
exports.getStudentLeaves = async (req, res) => {
    try {
        const { regdNo } = req.params;
        const leaves = await LeaveApplication.find({ studentRegdNo: regdNo }).sort({ appliedOn: -1 });
        res.status(200).json(leaves);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// Get pending leaves for authorities
exports.getPendingLeaves = async (req, res) => {
    try {
        const { role, branch } = req.query; // role can be 'HOD', 'Dean', 'Principal'

        let statusFilter = '';
        let query = {};

        if (role === 'HOD') {
            statusFilter = 'Pending_HOD';
            query = { status: statusFilter };
            if (branch) query.branch = branch; // HOD only sees their branch
        } else if (role === 'Dean') {
            statusFilter = 'Pending_Dean';
            query = { status: statusFilter };
        } else if (role === 'Principal') {
            statusFilter = 'Pending_Principal';
            query = { status: statusFilter };
        } else {
            return res.status(400).json({ message: 'Invalid role.' });
        }

        const leaves = await LeaveApplication.find(query).sort({ appliedOn: 1 });
        res.status(200).json(leaves);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// Update leave status (Approve/Reject)
exports.updateLeaveStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { action, role, reason } = req.body; // action: 'approve' | 'reject'

        const leaveApp = await LeaveApplication.findById(id);
        if (!leaveApp) return res.status(404).json({ message: 'Application not found' });

        if (action === 'reject') {
            leaveApp.status = 'Rejected';
            leaveApp.rejectionReason = reason || 'Rejected by ' + role;
            await leaveApp.save();

            // Notify Student
            await Notification.create({
                recipient: leaveApp.studentRegdNo,
                title: 'Leave Application Rejected',
                message: `Your leave application has been rejected.`,
                type: 'LEAVE_REJECT'
            });

            return res.status(200).json({ message: 'Leave rejected.', leaveApp });
        }

        if (action === 'approve') {
            if (role === 'HOD' && leaveApp.status === 'Pending_HOD') {
                leaveApp.status = 'Pending_Dean';
            } else if (role === 'Dean' && leaveApp.status === 'Pending_Dean') {
                leaveApp.status = 'Pending_Principal';
            } else if (role === 'Principal' && leaveApp.status === 'Pending_Principal') {
                leaveApp.status = 'Approved';

                // Notify Student
                await Notification.create({
                    recipient: leaveApp.studentRegdNo,
                    title: 'Leave Application Accepted',
                    message: `Your leave application has been accepted.`,
                    type: 'LEAVE_APPROVE'
                });
            } else {
                return res.status(400).json({ message: 'Invalid state transition.' });
            }

            await leaveApp.save();
            return res.status(200).json({ message: 'Leave approved successfully.', leaveApp });
        }

    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};
