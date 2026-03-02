const ClassSession = require("../models/ClassSession");

exports.getSessions = async (req, res) => {
    try {
        const { facultyId, subject, branch, semester } = req.query;

        if (!facultyId || !subject) {
            return res.status(400).json({ message: "FacultyId and subject are required" });
        }

        const sessions = await ClassSession.find({
            facultyId,
            subject,
            ...(branch && { branch }),
            ...(semester && { semester })
        }).sort({ date: -1 });

        res.json(sessions);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.addSession = async (req, res) => {
    try {
        const { facultyId, subject, branch, semester, topic, date } = req.body;

        if (!facultyId || !subject || !topic) {
            return res.status(400).json({ message: "facultyId, subject, and topic are required" });
        }

        const newSession = new ClassSession({
            facultyId,
            subject,
            branch,
            semester,
            topic,
            date: date ? new Date(date) : new Date()
        });

        await newSession.save();
        res.status(201).json({ message: "Session added successfully", session: newSession });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
