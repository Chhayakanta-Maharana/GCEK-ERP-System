# GCEK ERP System: Student & HOD Dashboard Documentation
## Comprehensive Overview for Project Presentation

---

## Table of Contents
1. [System Architecture Overview](#system-architecture-overview)
2. [Student Dashboard](#student-dashboard)
3. [HOD Dashboard](#hod-dashboard)
4. [Interconnection Between Student & HOD](#interconnection-between-student--hod)
5. [Backend Implementation](#backend-implementation)
6. [Frontend Integration](#frontend-integration)
7. [Data Flow Diagram](#data-flow-diagram)

---

## System Architecture Overview

### Technology Stack
- **Frontend**: React.js with Tailwind CSS, Vite
- **Backend**: Node.js with Express.js
- **Database**: MongoDB
- **Authentication**: Passport.js with OAuth
- **Real-time Communication**: WebSockets (via axios)

### Key System Components
```
┌─────────────────────────────────────────────────┐
│        GCEK ERP System Architecture              │
├─────────────────────────────────────────────────┤
│  Frontend (React) ──> Express Server (Node.js)  │
│         ↓                      ↓                 │
│   UI Components      Business Logic & Routes    │
│   (Dashboards)       ↓                          │
│                      MongoDB Database            │
│                      (Students, Faculty, HOD)   │
└─────────────────────────────────────────────────┘
```

---

## Student Dashboard

### Purpose
The Student Dashboard serves as the central hub for students to view their academic information, attendance, results, and submit leave/feedback applications.

### Key Features

#### 1. **Dashboard Overview**
- **Welcome Section**: Personalized greeting with quick action buttons
- **Quick Statistics**:
  - Attendance Percentage
  - CGPA (Cumulative Grade Point Average)
  - Course Status
  - Pending Notifications

#### 2. **Attendance Module**
- View overall attendance percentage
- Track subject-wise attendance
- Apply for attendance extensions
- Historical attendance records

#### 3. **Results & Performance**
- View semester results and marks
- CGPA calculation and tracking
- Subject-wise performance analysis
- SGPA (Semester Grade Point Average)

#### 4. **My Courses**
- List of enrolled courses
- Course credits and descriptions
- Associated faculty information
- Course schedules

#### 5. **Timetable**
- Class schedule view
- Room/Lab locations
- Faculty information
- Exam dates and times

#### 6. **Leave Application**
- Submit leave requests
- Track leave status
- View leave history
- Approved/Pending leave count

#### 7. **Feedback & Feedback Responses**
- Submit course/faculty feedback
- View previous feedback responses
- Track feedback submission status

#### 8. **AI Assistant**
- Get personalized academic guidance
- Query about courses, attendance, results
- AI-powered chatbot for common queries

#### 9. **Messaging Hub**
- Direct messaging with faculty
- Notification messages
- Communication history

#### 10. **Profile Settings**
- Update personal information
- Change password
- Notification preferences
- Account management

### Student Dashboard Component Structure
```
StudentDashboard.jsx
├── DashboardHeader (User Info & Navigation)
├── Sidebar (Navigation Menu)
├── DashboardOverview (Main Content Area)
│   ├── Welcome Section with Stats
│   ├── Quick Statistics Cards
│   ├── Recent Activities
│   └── Shortcuts to Important Modules
├── Attendance Component
├── Results Component
├── Timetable Component
├── MyCourses Component
├── LeaveApplication Component
├── FeedbackStudent Component
├── AIAssistant Component
├── MessagingHub Component
└── ProfileSettings Component
```

---

## HOD Dashboard

### Purpose
The Head of Department (HOD) Dashboard is an administrative interface for department management, faculty oversight, course coordination, and student performance monitoring.

### Key Features

#### 1. **Department Overview**
- Total student count in department
- Faculty list with details
- Department statistics
- Key performance metrics

#### 2. **Faculty Management**
- View all faculty in department
- Faculty performance metrics
- Class allocation status
- Faculty information updates

#### 3. **Course Management**
- Create and manage courses
- Define course credits and prerequisites
- Assign faculty to courses
- Course scheduling

#### 4. **Student Records**
- View all students in department
- Student details and academic records
- Performance tracking
- Student engagement metrics

#### 5. **Timetable Management**
- Create and manage class schedules
- Room/Lab allocation
- Conflict resolution
- Faculty availability management

#### 6. **Feedback Analysis**
- Review course feedback
- Faculty performance feedback
- Student suggestions
- Generate feedback reports

#### 7. **Leave Approvals**
- Review student leave applications
- Faculty leave requests
- Approve/Reject leave with reasons
- Track leave quotas

#### 8. **Academic Leave Management**
- Manage extended academic leaves
- Semester leaves
- Special leaves for students

#### 9. **Notice Board**
- Post department notices
- Academic announcements
- Important circulars
- Event information

#### 10. **Reports & Analytics**
- Department performance reports
- Student performance analytics
- Attendance reports
- Course completion status

#### 11. **Hierarchy Management**
- Manage department structure
- Define reporting hierarchy
- Section management
- Semester organization

#### 12. **AI Assistant**
- Generate analytics reports
- Get insights on department performance
- Predictive analytics

### HOD Dashboard Component Structure
```
HODDashboard.jsx
├── DashboardHeader (User Info & Navigation)
├── Sidebar (Navigation Menu with Sections)
│   ├── Department Overview
│   ├── Faculty Management
│   ├── Course Management
│   ├── Time Table
│   ├── Student Records
│   ├── Feedback Analysis
│   ├── Leave Approvals
│   ├── Academic Leave
│   ├── Notice Board
│   ├── Reports & Analytics
│   ├── Hierarchy Management
│   └── AI Assistant
├── Overview Section
│   ├── Faculty List (Filtered by Department)
│   ├── Student Count
│   ├── Department Statistics
│   └── Key Metrics
├── Faculty Management Component
├── Course Management Component
├── Timetable Component
├── Student Management Component
├── Feedback Manager Component
├── Leave Approvals Component
├── LeaveApplication Component (for academic leave)
├── Notice Board Component
├── ReportsAnalytics Component
└── HierarchyManagement Component
```

---

## Interconnection Between Student & HOD

### How They're Connected

```
                    ┌──────────────────────┐
                    │   MongoDB Database   │
                    │  (Shared Data Model) │
                    └──────────────────────┘
                             ▲
                ┌────────────┴────────────┐
                │                         │
            ┌───▼────────┐        ┌──────▼──────┐
            │   Student  │        │     HOD     │
            │ Dashboard  │◄──────►│   Dashboard │
            └────────────┘        └─────────────┘
                │                        │
                │ Views Own              │ Views Department
                │ • Attendance           │ • All Students
                │ • Results              │ • Faculty Performance
                │ • Courses              │ • Department Stats
                │ • Schedule             │ • Course Allocation
                │ • Leave               │ • Leave Approvals
                │                        │ • Analytics
```

### Specific Interconnections

#### 1. **Attendance Data Flow**
```
Faculty marks attendance
        ↓
Attendance stored in DB
        ↓
Student views their attendance
        ↓
HOD analyzes department-wide attendance
```

#### 2. **Leave Application Flow**
```
Student submits leave request
        ↓
Stored in LeaveApplication collection
        ↓
HOD receives notification & approves/rejects
        ↓
Student receives status update
```

#### 3. **Result & Performance Flow**
```
Faculty submits results
        ↓
Results stored in Result & SemesterResult collections
        ↓
Student views their CGPA/SGPA
        ↓
HOD analyzes department performance
```

#### 4. **Course Registration Flow**
```
HOD creates courses & assigns faculty
        ↓
Courses stored in Course collection
        ↓
Students enroll in courses
        ↓
Attendance tracked per course per student
```

#### 5. **Feedback Flow**
```
Students submit feedback on courses/faculty
        ↓
Feedback stored in FeedbackResponse collection
        ↓
HOD reviews feedback analytics
        ↓
HOD makes management decisions based on feedback
```

---

## Backend Implementation

### Architecture

```
backend/
├── server.js (Main Express server)
├── config/
│   └── passport.js (OAuth & Session Configuration)
├── controllers/ (Business Logic)
├── models/ (Database Schemas)
├── routes/ (API Endpoints)
├── middleware/ (Authentication & Authorization)
└── utils/ (Helper Functions)
```

### Server Configuration (backend/server.js)

```javascript
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const session = require("express-session");
const passport = require("passport");

const app = express();

// CORS Configuration for frontend connection
app.use(cors({
  origin: ["http://localhost:5173", "https://gcek-erp-system.vercel.app"],
  credentials: true
}));

// Middleware
app.use(express.json());
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { secure: true, sameSite: "none" }
}));

app.use(passport.initialize());
app.use(passport.session());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI);

// API Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/students", require("./routes/studentRoutes"));
app.use("/api/attendance", require("./routes/attendanceRoutes"));
app.use("/api/semester-results", require("./routes/semesterResultRoutes"));
app.use("/api/courses", require("./routes/courseRoutes"));
app.use("/api/feedback", require("./routes/feedbackRoutes"));
app.use("/api/leaves", require("./routes/leaveRoutes"));
app.use("/api/users", require("./routes/userRoutes"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
```

### Key Database Models

#### 1. **Student Model** (backend/models/Student.js)
```javascript
const studentSchema = new Schema({
  name: String,
  regdNo: { type: String, unique: true },
  email: String,
  phoneNumber: String,
  branch: String,          // Department/Program
  semester: Number,
  section: String,
  gpa: Number,
  createdAt: { type: Date, default: Date.now }
});
```

#### 2. **Attendance Model** (backend/models/Attendance.js)
```javascript
const attendanceSchema = new Schema({
  facultyId: mongoose.Schema.Types.ObjectId,  // Faculty marking attendance
  subject: String,
  branch: String,
  semester: Number,
  section: String,
  date: Date,
  records: [{
    studentId: String,
    regdNo: String,
    status: { type: String, enum: ['Present', 'Absent'] }
  }],
  createdAt: { type: Date, default: Date.now }
});
```

#### 3. **SemesterResult Model** (backend/models/SemesterResult.js)
```javascript
const semesterResultSchema = new Schema({
  studentId: mongoose.Schema.Types.ObjectId,
  regdNo: String,
  semester: Number,
  sgpa: Number,           // Semester Grade Point Average
  cgpa: Number,          // Cumulative Grade Point Average
  totalCredits: Number,
  results: [{
    courseId: String,
    courseName: String,
    credits: Number,
    grade: String,
    marks: Number
  }],
  createdAt: { type: Date, default: Date.now }
});
```

#### 4. **Course Model** (backend/models/Course.js)
```javascript
const courseSchema = new Schema({
  name: String,
  code: { type: String, unique: true },
  description: String,
  credits: Number,
  branch: String,
  semester: Number,
  facultyId: mongoose.Schema.Types.ObjectId,
  capacity: Number,
  createdAt: { type: Date, default: Date.now }
});
```

#### 5. **LeaveApplication Model** (backend/models/LeaveApplication.js)
```javascript
const leaveSchema = new Schema({
  studentId: mongoose.Schema.Types.ObjectId,
  leaveType: { type: String, enum: ['Medical', 'Personal', 'Academic'] },
  startDate: Date,
  endDate: Date,
  reason: String,
  status: { type: String, enum: ['Pending', 'Approved', 'Rejected'], default: 'Pending' },
  hodApproval: Boolean,
  hodRemarks: String,
  createdAt: { type: Date, default: Date.now }
});
```

### Key Controller Functions

#### 1. **Attendance Controller** (backend/controllers/attendanceController.js)

```javascript
// Mark Attendance (Called by Faculty)
exports.markAttendance = async (req, res) => {
  try {
    const { facultyId, subject, branch, semester, section, date, records } = req.body;

    // Validate date - can't mark attendance after 6 PM
    const parsedDate = new Date(date);
    const today = new Date();
    const hr = today.getHours();

    if (hr >= 18 && parsedDate.getDate() === today.getDate()) {
      return res.status(403).json({ 
        message: "Attendance submission deadline (6 PM) has passed" 
      });
    }

    // Check if attendance already exists
    let attendance = await Attendance.findOne({
      facultyId,
      subject,
      branch,
      semester,
      date: { $gte: parsedDate, $lt: new Date(parsedDate.getTime() + 24*60*60*1000) }
    });

    if (attendance) {
      attendance.records = records;
      await attendance.save();
      return res.status(200).json({ 
        message: "Attendance updated successfully", 
        attendance 
      });
    }

    // Create new attendance record
    attendance = new Attendance({
      facultyId, subject, branch, semester, section, date: parsedDate, records
    });

    await attendance.save();
    res.status(201).json({ message: "Attendance marked successfully", attendance });

  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

// Get Student Attendance
exports.getStudentAttendance = async (req, res) => {
  try {
    const { regdNo } = req.params;

    // Fetch all attendance records for this student
    const attendanceRecords = await Attendance.find({
      "records.regdNo": regdNo
    });

    let totalClasses = 0;
    let presentClasses = 0;

    attendanceRecords.forEach(record => {
      record.records.forEach(student => {
        if (student.regdNo === regdNo) {
          totalClasses++;
          if (student.status === 'Present') presentClasses++;
        }
      });
    });

    const overallPercentage = totalClasses > 0 
      ? ((presentClasses / totalClasses) * 100).toFixed(2)
      : 0;

    res.json({
      regdNo,
      overallPercentage,
      presentClasses,
      totalClasses,
      attendanceRecords
    });

  } catch (error) {
    res.status(500).json({ message: "Error fetching attendance" });
  }
};

// Get Department Attendance (HOD View)
exports.getDepartmentAttendance = async (req, res) => {
  try {
    const { branch, semester } = req.query;

    const attendanceBySubject = await Attendance.aggregate([
      {
        $match: { branch, semester: parseInt(semester) }
      },
      {
        $group: {
          _id: "$subject",
          totalRecords: { $sum: 1 },
          averageAttendance: { $avg: "$averageAttendance" }
        }
      }
    ]);

    res.json(attendanceBySubject);

  } catch (error) {
    res.status(500).json({ message: "Error fetching department attendance" });
  }
};
```

#### 2. **SemesterResult Controller** (backend/controllers/semesterResultController.js)

```javascript
// Get Student CGPA
exports.getStudentCGPA = async (req, res) => {
  try {
    const { studentId } = req.params;

    const results = await SemesterResult.find({ studentId });

    if (!results.length) {
      return res.json([]);
    }

    // Calculate CGPA
    let totalCredits = 0;
    let totalWeightedGPA = 0;

    results.forEach(result => {
      result.results.forEach(courseResult => {
        totalCredits += courseResult.credits;
        totalWeightedGPA += courseResult.gpa * courseResult.credits;
      });
    });

    const cgpa = (totalWeightedGPA / totalCredits).toFixed(2);

    res.json({
      studentId,
      cgpa,
      semesterResults: results
    });

  } catch (error) {
    res.status(500).json({ message: "Error fetching CGPA" });
  }
};

// HOD - Get Department Performance
exports.getDepartmentPerformance = async (req, res) => {
  try {
    const { branch, semester } = req.query;

    const results = await SemesterResult.find({
      'results.branch': branch,
      semester
    });

    // Calculate statistics
    const stats = {
      totalStudents: results.length,
      averageCGPA: (results.reduce((acc, r) => acc + r.cgpa, 0) / results.length).toFixed(2),
      topPerformers: results.sort((a, b) => b.cgpa - a.cgpa).slice(0, 10),
      courseWisePerformance: calculateCourseStats(results)
    };

    res.json(stats);

  } catch (error) {
    res.status(500).json({ message: "Error fetching performance data" });
  }
};
```

#### 3. **Student Controller** (backend/controllers/studentController.js)

```javascript
// Get All Students (HOD View - Department Filter)
exports.getStudentsByDepartment = async (req, res) => {
  try {
    const { branch } = req.query;

    const students = await Student.find({ branch });

    res.json(students);

  } catch (error) {
    res.status(500).json({ message: "Error fetching students" });
  }
};

// Get Student Details (Student View)
exports.getStudentDetails = async (req, res) => {
  try {
    const { studentId } = req.params;

    const student = await Student.findById(studentId);

    res.json(student);

  } catch (error) {
    res.status(500).json({ message: "Error fetching student details" });
  }
};
```

#### 4. **Leave Application Controller** (backend/controllers/leaveController.js)

```javascript
// Student submits leave
exports.submitLeave = async (req, res) => {
  try {
    const { studentId, leaveType, startDate, endDate, reason } = req.body;

    const leave = new LeaveApplication({
      studentId,
      leaveType,
      startDate,
      endDate,
      reason,
      status: 'Pending'
    });

    await leave.save();

    res.status(201).json({ 
      message: "Leave application submitted successfully",
      leave 
    });

  } catch (error) {
    res.status(500).json({ message: "Error submitting leave" });
  }
};

// HOD approves/rejects leave
exports.approveLeave = async (req, res) => {
  try {
    const { leaveId } = req.params;
    const { status, remarks } = req.body;

    const leave = await LeaveApplication.findByIdAndUpdate(
      leaveId,
      {
        status,
        hodApproval: status === 'Approved' ? true : false,
        hodRemarks: remarks
      },
      { new: true }
    );

    res.json({ 
      message: `Leave ${status} by HOD`,
      leave 
    });

  } catch (error) {
    res.status(500).json({ message: "Error approving leave" });
  }
};

// Get Department Leave Applications (HOD View)
exports.getPendingLeaves = async (req, res) => {
  try {
    const leaves = await LeaveApplication.find({ status: 'Pending' })
      .populate('studentId', 'name regdNo');

    res.json(leaves);

  } catch (error) {
    res.status(500).json({ message: "Error fetching leaves" });
  }
};
```

---

## Frontend Integration

### API Configuration

The frontend uses Axios for HTTP requests to the backend:

```javascript
// Frontend API Base URL
const API_BASE = 'http://localhost:5000/api';

// Axios instances with default headers
const axiosInstance = axios.create({
  baseURL: API_BASE,
  withCredentials: true  // For session cookies
});
```

### Student Dashboard API Calls

#### 1. **Fetch Student CGPA** (StudentDashboard.jsx)

```javascript
const DashboardOverview = ({ user, onNavigate }) => {
  const [cgpa, setCgpa] = useState('N/A');

  React.useEffect(() => {
    const fetchCgpa = async () => {
      if (!user?.id) return;
      try {
        const response = await axios.get(
          `http://localhost:5000/api/semester-results/student/${user.id}`
        );
        const results = response.data || [];
        if (results.length > 0) {
          const avg = (results.reduce((acc, curr) => acc + curr.sgpa, 0) / results.length).toFixed(2);
          setCgpa(avg);
        }
      } catch (err) {
        console.error("Failed to fetch student CGPA", err);
      }
    };
    fetchCgpa();
  }, [user]);

  return (
    <div>
      <h2>Your CGPA: {cgpa}</h2>
    </div>
  );
};
```

#### 2. **Fetch Student Attendance** (StudentDashboard.jsx)

```javascript
React.useEffect(() => {
  const fetchAttendance = async () => {
    if (!user?.regdNo) return;
    try {
      const response = await axios.get(
        `http://localhost:5000/api/attendance/student/${user.regdNo}`
      );
      if (response.data && response.data.overallPercentage !== undefined) {
        setAttendancePercent(response.data.overallPercentage);
      }
    } catch (err) {
      console.error("Failed to fetch student attendance", err);
    }
  };
  fetchAttendance();
}, [user]);
```

#### 3. **Submit Leave Application** (LeaveApplication.jsx)

```javascript
const submitLeaveApplication = async () => {
  try {
    const response = await axios.post(
      'http://localhost:5000/api/leaves/submit',
      {
        studentId: user.id,
        leaveType: selectedType,
        startDate: startDate,
        endDate: endDate,
        reason: reason
      }
    );
    
    alert("Leave application submitted successfully");
    // Refresh leave list
    fetchLeaves();
  } catch (error) {
    alert("Error submitting leave: " + error.message);
  }
};
```

### HOD Dashboard API Calls

#### 1. **Fetch Department Overview** (HODDashboard.jsx)

```javascript
const fetchOverviewData = async () => {
  setLoadingOverview(true);
  try {
    // Fetch Faculty for this HOD's department
    const facultyRes = await axios.get(
      `http://localhost:5000/api/users?role=Faculty&department=${user.department}`
    );
    setFacultyList(facultyRes.data);

    // Fetch Students for this HOD's department
    const studentsRes = await axios.get(
      `http://localhost:5000/api/students?branch=${user.department}`
    );
    setStudentCount(studentsRes.data.length);

  } catch (error) {
    console.error("Error fetching overview data:", error);
  } finally {
    setLoadingOverview(false);
  }
};

useEffect(() => {
  if (user?.department && activeSection === 'overview') {
    fetchOverviewData();
  }
}, [user, activeSection]);
```

#### 2. **Get Department Performance** (HODDashboard.jsx)

```javascript
const fetchDepartmentPerformance = async () => {
  try {
    const response = await axios.get(
      `http://localhost:5000/api/semester-results/department?branch=${user.department}&semester=${currentSemester}`
    );
    
    setPerformanceStats({
      averageCGPA: response.data.averageCGPA,
      topPerformers: response.data.topPerformers,
      courseAnalysis: response.data.courseWisePerformance
    });
  } catch (error) {
    console.error("Error fetching performance data:", error);
  }
};
```

#### 3. **Fetch Pending Leave Applications** (LeaveApprovals.jsx)

```javascript
const fetchPendingLeaves = async () => {
  try {
    const response = await axios.get(
      `http://localhost:5000/api/leaves/department/pending?branch=${user.department}`
    );
    setPendingLeaves(response.data);
  } catch (error) {
    console.error("Error fetching leaves:", error);
  }
};

const approveLeave = async (leaveId, status, remarks) => {
  try {
    const response = await axios.post(
      `http://localhost:5000/api/leaves/${leaveId}/approve`,
      { status, remarks }
    );
    
    alert(`Leave ${status} successfully`);
    fetchPendingLeaves();  // Refresh list
  } catch (error) {
    alert("Error updating leave status");
  }
};
```

#### 4. **Fetch Department Attendance Statistics** (HODDashboard.jsx)

```javascript
const fetchAttendanceStats = async () => {
  try {
    const response = await axios.get(
      `http://localhost:5000/api/attendance/department?branch=${user.department}&semester=${currentSemester}`
    );
    
    setAttendanceStats(response.data);  // Subject-wise attendance
  } catch (error) {
    console.error("Error fetching attendance stats:", error);
  }
};
```

---

## Data Flow Diagram

### Student Viewing Their Information

```
┌─────────────────────────────────────────────────────────┐
│          STUDENT DASHBOARD - Data Flow                  │
└─────────────────────────────────────────────────────────┘

1. Student Logs In
   ├─> Authentication verified via Passport.js
   └─> User context loaded with Student role

2. Student Dashboard Renders (StudentDashboard.jsx)
   ├─> useEffect triggers API calls
   │
   ├─> API Call 1: Fetch CGPA
   │   ├─> Frontend: GET /api/semester-results/student/{studentId}
   │   ├─> Backend: semesterResultController.getStudentCGPA()
   │   ├─> Query: SemesterResult.find({ studentId })
   │   ├─> Calculate: CGPA from all semester records
   │   └─> Response: { studentId, cgpa, semesterResults }
   │
   ├─> API Call 2: Fetch Attendance
   │   ├─> Frontend: GET /api/attendance/student/{regdNo}
   │   ├─> Backend: attendanceController.getStudentAttendance()
   │   ├─> Query: Attendance.find({ "records.regdNo": regdNo })
   │   ├─> Calculate: Present vs Total classes
   │   └─> Response: { regdNo, overallPercentage, presentClasses }
   │
   ├─> API Call 3: Fetch Courses
   │   ├─> Frontend: GET /api/courses/student/{studentId}
   │   ├─> Backend: courseController.getStudentCourses()
   │   └─> Response: List of enrolled courses with faculty
   │
   └─> API Call 4: Fetch Notifications
       ├─> Frontend: GET /api/notifications/student/{studentId}
       ├─> Backend: notificationController.getStudentNotifications()
       └─> Response: Pending notifications

3. Display Dashboard with Data
   ├─> Welcome Card with personalized greeting
   ├─> Stats Cards displaying CGPA, Attendance %
   ├─> Recent Activities section
   └─> Quick action buttons for each module
```

### HOD Viewing Department Information

```
┌─────────────────────────────────────────────────────────┐
│           HOD DASHBOARD - Data Flow                     │
└─────────────────────────────────────────────────────────┘

1. HOD Logs In
   ├─> Authentication verified via Passport.js
   ├─> User context loaded with HOD role
   └─> Department automatically extracted from user

2. HOD Dashboard Renders (HODDashboard.jsx)
   ├─> useEffect triggers API calls for overview
   │
   ├─> API Call 1: Fetch Faculty in Department
   │   ├─> Frontend: GET /api/users?role=Faculty&department={deptName}
   │   ├─> Backend: userController.getUsers()
   │   ├─> Query: User.find({ role: 'Faculty', department })
   │   └─> Response: Array of faculty with details
   │
   ├─> API Call 2: Fetch Students in Department
   │   ├─> Frontend: GET /api/students?branch={deptName}
   │   ├─> Backend: studentController.getStudentsByDepartment()
   │   ├─> Query: Student.find({ branch })
   │   └─> Response: Array of students with count
   │
   ├─> API Call 3: Fetch Department Performance
   │   ├─> Frontend: GET /api/semester-results/department?branch={dept}&semester={sem}
   │   ├─> Backend: semesterResultController.getDepartmentPerformance()
   │   ├─> Query: SemesterResult.aggregate()
   │   ├─> Calculate: Average CGPA, top performers
   │   └─> Response: Performance statistics
   │
   └─> API Call 4: Fetch Pending Leave Applications
       ├─> Frontend: GET /api/leaves/department/pending?branch={dept}
       ├─> Backend: leaveController.getPendingLeaves()
       ├─> Query: LeaveApplication.find({ status: 'Pending' })
       └─> Response: Array of pending leaves with student info

3. Display HOD Dashboard with Sections
   ├─> Overview showing faculty count, student count
   ├─> Faculty Management section
   ├─> Student Records section
   ├─> Course Management section
   ├─> Timetable Management section
   ├─> Leave Approvals section
   ├─> Feedback Analysis section
   ├─> Reports & Analytics section
   └─> Notice Board section
```

### Leave Application Process (Student to HOD)

```
┌─────────────────────────────────────────────────────────┐
│       LEAVE APPLICATION - Complete Flow                 │
└─────────────────────────────────────────────────────────┘

STEP 1: Student Submits Leave
  └─> LeaveApplication.jsx
      ├─> User fills form: dates, type, reason
      └─> onClick Submit:
          POST /api/leaves/submit
          {
            studentId: user.id,
            leaveType: 'Medical',
            startDate: '2024-01-15',
            endDate: '2024-01-17',
            reason: 'Medical emergency'
          }

STEP 2: Backend Processes Leave Submission
  └─> leaveController.submitLeave()
      ├─> Create LeaveApplication document
      ├─> Set status: 'Pending'
      ├─> Store in MongoDB
      └─> Response: { message: "Leave submitted", leave }

STEP 3: Notification to HOD
  └─> Notification created in Notification collection
      ├─> Recipients: HOD of student's department
      ├─> Type: 'Leave Application'
      └─> Trigger real-time notification

STEP 4: HOD Reviews Leave Applications
  └─> HODDashboard.jsx - LeaveApprovals component
      ├─> Fetch: GET /api/leaves/department/pending
      └─> Display pending leaves with student info

STEP 5: HOD Approves/Rejects Leave
  └─> LeaveApprovals.jsx
      ├─> onClick Approve/Reject:
          POST /api/leaves/{leaveId}/approve
          {
            status: 'Approved',  // or 'Rejected'
            remarks: 'Approved by HOD'
          }

STEP 6: Backend Updates Leave Status
  └─> leaveController.approveLeave()
      ├─> Update LeaveApplication document
      ├─> Set: status, hodApproval, hodRemarks
      ├─> Store in MongoDB
      └─> Response: { message: "Leave Approved", leave }

STEP 7: Student Notified
  └─> Notification pushed to student
      ├─> Email sent to student
      ├─> Dashboard notification displayed
      └─> Leave status updated in StudentDashboard
```

---

## Key Connections & Data Sharing

### 1. **Shared Data Models**
| Model | Accessed By | Purpose |
|-------|-----------|---------|
| Student | Student (own), HOD (all in dept) | Student information |
| Attendance | Student (own), Faculty (mark), HOD (dept-wide) | Attendance tracking |
| SemesterResult | Student (own), HOD (analytics) | Academic performance |
| Course | Student (view), HOD (manage), Faculty (teach) | Course information |
| LeaveApplication | Student (submit), HOD (approve) | Leave management |
| FeedbackResponse | Student (submit), HOD (analyze) | Feedback collection |

### 2. **Authentication & Authorization**
```javascript
// Role-based Access Control
- Student: Can only view/edit their own data
- HOD: Can view all data for their department
- Faculty: Can mark attendance and upload results
- Principal: Can view system-wide analytics

// Implementation in ProtectedRoute.jsx
<ProtectedRoute allowedRoles={['Student']}>
  <StudentDashboard />
</ProtectedRoute>

<ProtectedRoute allowedRoles={['HOD']}>
  <HODDashboard />
</ProtectedRoute>
```

### 3. **Real-time Updates**
- When faculty marks attendance, students can view it immediately
- When HOD approves leave, students receive notifications
- When results are uploaded, students get instant updates

### 4. **Department Filtering**
```javascript
// All HOD queries filter by department
GET /api/students?branch=${user.department}
GET /api/users?role=Faculty&department=${user.department}
GET /api/attendance/department?branch=${user.department}
```

---

## API Endpoints Summary

### Student APIs
```
GET  /api/attendance/student/{regdNo}       - Get student attendance
GET  /api/semester-results/student/{studentId} - Get CGPA
GET  /api/courses/student/{studentId}       - Get enrolled courses
GET  /api/leaves/student/{studentId}        - Get leave history
POST /api/leaves/submit                     - Submit leave application
GET  /api/feedback/student/{studentId}      - Get feedback status
GET  /api/notifications/student/{studentId} - Get notifications
```

### HOD APIs
```
GET  /api/students?branch={dept}            - Get all students in dept
GET  /api/users?role=Faculty&department={dept} - Get all faculty
GET  /api/semester-results/department?...   - Get performance analytics
GET  /api/attendance/department?...         - Get attendance stats
GET  /api/leaves/department/pending         - Get pending leaves
POST /api/leaves/{leaveId}/approve          - Approve/reject leave
GET  /api/feedback/department                - Get feedback analytics
POST /api/courses                           - Create/update courses
GET  /api/timetable/department              - Get timetable
```

---

## Presentation Key Points

### For Students
1. **Centralized Access**: All academic information in one dashboard
2. **Real-time Updates**: Attendance, grades, and notifications updated instantly
3. **Easy Leave Management**: Simple submit and track process
4. **Course Information**: Know schedules, faculty, and course details
5. **Performance Tracking**: Monitor CGPA and subject-wise performance

### For HOD
1. **Department Oversight**: Complete visibility of department metrics
2. **Student Management**: Track performance and attendance
3. **Faculty Coordination**: Manage courses and timetables
4. **Administrative Tasks**: Leave approvals, feedback analysis
5. **Analytics & Reports**: Data-driven decision making
6. **Quick Actions**: Approve/reject leaves, manage notices

### System Benefits
1. **Integrated Data**: All information in centralized database
2. **Efficiency**: Automated workflows and approvals
3. **Transparency**: Clear communication between students and HOD
4. **Scalability**: Can handle large number of students and courses
5. **Security**: Role-based access control and authentication

---

## Conclusion

The GCEK ERP System successfully interconnects Student and HOD dashboards through a well-designed backend architecture. Students access personalized academic information while HODs manage department-wide operations. The system uses MongoDB for data storage, Node.js/Express for API services, and React for frontend, creating a seamless experience for all users.

The data flow ensures that all stakeholders (Students, Faculty, HOD) can access relevant information in real-time while maintaining data integrity and security through role-based access control.
