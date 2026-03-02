const mongoose = require('mongoose');

const LeaveApplicationSchema = new mongoose.Schema({
    studentRegdNo: { type: String, required: true },
    studentName: { type: String, required: true },
    branch: { type: String, required: true },
    semester: { type: String }, // Good for context if needed
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    durationDays: { type: Number, required: true },
    category: { type: String, required: true, enum: ['no', 'yes'] }, // matches personal/casual and medical grounds from UI
    specialRecognition: { type: String, default: 'none' },
    purpose: { type: String, required: true, maxlength: 200 },
    documentUrl: { type: String, required: true }, // URL path to uploaded PDF
    status: {
        type: String,
        enum: ['Pending_HOD', 'Pending_Dean', 'Pending_Principal', 'Approved', 'Rejected'],
        default: 'Pending_HOD'
    },
    rejectionReason: { type: String },
    appliedOn: { type: Date, default: Date.now }
});

module.exports = mongoose.model('LeaveApplication', LeaveApplicationSchema);
