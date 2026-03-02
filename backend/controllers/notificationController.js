const Notification = require('../models/Notification');
const Student = require('../models/Student');

exports.getStudentNotifications = async (req, res) => {
    try {
        const { regdNo } = req.params;

        // Fetch student details to get their semester and branch
        const student = await Student.findOne({ regdNo });
        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }

        // Logic to fetch relevant notifications
        // 1. Where recipient is student's regdNo
        // 2. Where recipient is 'all', and branch/semester match, or are 'all'

        let semesterQuery = 'all';
        if (student.semester) {
            semesterQuery = student.semester;
        }

        const notifications = await Notification.find({
            $or: [
                { recipient: regdNo },
                {
                    recipient: 'all',
                    branch: { $in: ['all', student.branch] },
                    semester: { $in: ['all', semesterQuery] }
                }
            ]
        }).sort({ date: -1 }).limit(50); // Fetch latest 50 notifications

        // Add 'isRead' field for the frontend
        const notificationsWithReadStatus = notifications.map(notif => {
            const notifObj = notif.toObject();
            notifObj.isRead = notif.readBy.includes(regdNo);
            return notifObj;
        });

        res.status(200).json(notificationsWithReadStatus);

    } catch (error) {
        console.error("Get Student Notifications Error:", error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
};

exports.markAsRead = async (req, res) => {
    try {
        const { notificationId } = req.params;
        const { regdNo } = req.body;

        if (!regdNo) {
            return res.status(400).json({ message: "Student registration number is required" });
        }

        const notification = await Notification.findById(notificationId);
        if (!notification) {
            return res.status(404).json({ message: "Notification not found" });
        }

        if (!notification.readBy.includes(regdNo)) {
            notification.readBy.push(regdNo);
            await notification.save();
        }

        res.status(200).json({ message: "Notification marked as read" });
    } catch (error) {
        console.error("Mark Notification Read Error:", error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
};
