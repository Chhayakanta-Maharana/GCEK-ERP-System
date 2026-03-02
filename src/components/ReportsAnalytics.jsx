import React, { useState, useEffect } from 'react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
    LineChart, Line
} from 'recharts';
import { Download, TrendingUp, Users, BookOpen, FileSpreadsheet } from 'lucide-react';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import axios from 'axios';
import AttendanceSheet from './AttendanceSheet';

const ReportsAnalytics = () => {
    const [activeTab, setActiveTab] = useState('analytics'); // 'analytics', 'students', 'faculty', 'attendance'
    const [selectedSemester, setSelectedSemester] = useState('All');
    const [realStats, setRealStats] = useState({ totalClasses: "0", overallPercentage: "0", totalStudents: "0", facultyCount: "0" });
    const [studentsData, setStudentsData] = useState([]);
    const [attendanceData, setAttendanceData] = useState([]);
    const [semesterPerformance, setSemesterPerformance] = useState([]);
    const [facultyData, setFacultyData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            setLoading(true);
            try {
                const params = { branch: 'CSE' };
                if (selectedSemester !== 'All') {
                    params.semester = `${selectedSemester} Sem`; // e.g. "5th Sem"
                }

                // Fetch Attendance Stats
                const response = await axios.get('http://localhost:5000/api/attendance/stats', { params });

                setRealStats({
                    totalClasses: response.data.totalClasses.toString(),
                    overallPercentage: response.data.overallPercentage.toString(),
                    totalStudents: response.data.totalStudents.toString(),
                    facultyCount: response.data.facultyCount.toString()
                });

                if (response.data.studentsData) setStudentsData(response.data.studentsData);
                if (response.data.attendanceData) setAttendanceData(response.data.attendanceData);
                if (response.data.semesterPerformance) setSemesterPerformance(response.data.semesterPerformance);
                if (response.data.facultyData) setFacultyData(response.data.facultyData);

            } catch (error) {
                console.error("Failed to fetch real attendance stats:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, [selectedSemester]);

    // --- Mock Data ---

    // overview Stats
    const stats = [
        { title: "Total Students Analyzed", value: realStats.totalStudents, icon: <Users size={20} />, color: "bg-blue-500" },
        { title: "Avg Attendance", value: `${realStats.overallPercentage}%`, icon: <TrendingUp size={20} />, color: "bg-emerald-500" },
        { title: "Classes Conducted", value: realStats.totalClasses, icon: <BookOpen size={20} />, color: "bg-purple-500" },
        { title: "Faculty Members", value: realStats.facultyCount, icon: <Users size={20} />, color: "bg-orange-500" },
    ];

    // Data mapped directly to state variables avoiding hardcoded mock variables

    // --- PDF Export Logic ---

    const exportStudentReport = () => {
        const doc = new jsPDF();
        doc.text("Student Performance Report", 14, 15);
        doc.setFontSize(10);
        doc.text(`Semester: ${selectedSemester} | Department: CSE`, 14, 22);

        const tableColumn = ["Roll No", "Name", "Semester", "Attendance (%)", "CGPA", "Status"];
        const tableRows = [];

        const filteredStudents = studentsData.filter(student =>
            (selectedSemester === 'All' || student.sem === selectedSemester)
        );

        filteredStudents.forEach(student => {
            const tableRow = [
                student.roll,
                student.name,
                student.sem,
                `${student.att}%`,
                student.cgpa,
                student.status
            ];
            tableRows.push(tableRow);
        });

        doc.autoTable({
            head: [tableColumn],
            body: tableRows,
            startY: 25,
            theme: 'grid',
        });

        doc.save(`Student_Report_${new Date().toISOString().slice(0, 10)}.pdf`);
    };

    const exportFacultyReport = () => {
        const doc = new jsPDF();
        doc.text("Faculty Performance Report", 14, 15);

        const tableColumn = ["Name", "Designation", "Department", "Classes Taken", "Student Rating"];
        const tableRows = [];

        facultyData.forEach(fac => {
            const tableRow = [
                fac.name,
                fac.desig,
                fac.dept,
                fac.classes,
                fac.rating
            ];
            tableRows.push(tableRow);
        });

        doc.autoTable({
            head: [tableColumn],
            body: tableRows,
            startY: 25,
            theme: 'striped',
            headStyles: { fillColor: [66, 133, 244] }
        });

        doc.save(`Faculty_Report_${new Date().toISOString().slice(0, 10)}.pdf`);
    };

    if (loading) {
        return (
            <div className="flex h-full items-center justify-center p-12 text-center text-slate-500">
                <div className="flex flex-col items-center">
                    <span className="material-symbols-outlined animate-spin text-4xl mb-3 text-primary">progress_activity</span>
                    <p className="font-semibold">Loading real-time analytics data...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            {/* Header / Tabs */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200 dark:border-border-dark pb-4">
                <div>
                    <h1 className="text-2xl font-bold dark:text-white">Reports & Analytics</h1>
                    <p className="text-slate-500 text-sm">Comprehensive insights and exportable reports</p>
                </div>
                <div className="flex bg-slate-100 dark:bg-background-dark p-1 rounded-lg">
                    {['analytics', 'students', 'faculty', 'attendance'].map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${activeTab === tab
                                ? 'bg-white dark:bg-surface-dark shadow-sm text-primary'
                                : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
                                }`}
                        >
                            {tab === 'attendance' ? 'Registers' : tab.charAt(0).toUpperCase() + tab.slice(1)}
                        </button>
                    ))}
                </div>
            </div>

            {/* Content Sections */}

            {/* 1. Analytics Dashboard */}
            {activeTab === 'analytics' && (
                <div className="space-y-6">
                    {/* KPI Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {stats.map((stat, idx) => (
                            <div key={idx} className="bg-white dark:bg-surface-dark p-4 rounded-xl shadow-sm border border-slate-100 dark:border-border-dark flex items-center gap-4">
                                <div className={`p-3 rounded-lg text-white ${stat.color}`}>
                                    {stat.icon}
                                </div>
                                <div>
                                    <p className="text-slate-500 text-xs font-medium uppercase">{stat.title}</p>
                                    <h3 className="text-2xl font-bold dark:text-white">{stat.value}</h3>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Charts Row 1 */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* Attendance Trends */}
                        <div className="bg-white dark:bg-surface-dark p-6 rounded-xl shadow-sm border border-slate-100 dark:border-border-dark h-[300px]">
                            <h3 className="font-bold mb-4 dark:text-slate-200">Attendance Trends (Last 5 Months)</h3>
                            <div style={{ width: '100%', height: 'calc(100% - 40px)' }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <LineChart data={attendanceData}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94A3B8' }} />
                                        <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94A3B8' }} />
                                        <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                                        <Legend />
                                        <Line type="monotone" dataKey="student" name="Student %" stroke="#3B82F6" strokeWidth={3} />
                                        <Line type="monotone" dataKey="faculty" name="Faculty %" stroke="#10B981" strokeWidth={3} />
                                    </LineChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* Semester Performance */}
                        <div className="bg-white dark:bg-surface-dark p-6 rounded-xl shadow-sm border border-slate-100 dark:border-border-dark h-[300px]">
                            <h3 className="font-bold mb-4 dark:text-slate-200">Semester-wise Performance</h3>
                            <div style={{ width: '100%', height: 'calc(100% - 40px)' }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={semesterPerformance}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94A3B8' }} />
                                        <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94A3B8' }} />
                                        <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                                        <Legend />
                                        <Bar dataKey="avgCGPA" name="Avg CGPA" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
                                        <Bar dataKey="attendance" name="Avg Attendance %" fill="#F59E0B" radius={[4, 4, 0, 0]} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Attendance Register Tab content */}
            {activeTab === 'attendance' && (
                <div className="space-y-6 animate-fade-in-up">
                    <div className="bg-white dark:bg-surface-dark rounded-xl border border-slate-200 dark:border-border-dark p-6">
                        <div className="flex flex-col md:flex-row gap-4 mb-6">
                            <div className="flex-1">
                                <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-2 block">Semester</label>
                                <select
                                    className="w-full bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-border-dark text-sm rounded-lg px-4 py-2.5 outline-none dark:text-white"
                                    value={selectedSemester}
                                    onChange={(e) => setSelectedSemester(e.target.value)}
                                >
                                    <option value="All" disabled>Select Semester</option>
                                    <option value="1st">1st Semester</option>
                                    <option value="2nd">2nd Semester</option>
                                    <option value="3rd">3rd Semester</option>
                                    <option value="4th">4th Semester</option>
                                    <option value="5th">5th Semester</option>
                                    <option value="6th">6th Semester</option>
                                    <option value="7th">7th Semester</option>
                                    <option value="8th">8th Semester</option>
                                </select>
                            </div>
                            <div className="flex-1">
                                <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-2 block">Subject</label>
                                <select
                                    className="w-full bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-border-dark text-sm rounded-lg px-4 py-2.5 outline-none dark:text-white"
                                    id="hod-subject-select"
                                >
                                    <option value="COA">Computer Organization & Architecture (COA)</option>
                                    <option value="OS">Operating Systems (OS)</option>
                                    <option value="CN">Computer Networks (CN)</option>
                                </select>
                            </div>
                        </div>

                        {selectedSemester !== 'All' ? (
                            <AttendanceSheet
                                branch="CSE"
                                semester={`${selectedSemester} Sem`}
                                subject={document.getElementById('hod-subject-select')?.value || 'COA'}
                            />
                        ) : (
                            <div className="p-8 text-center text-slate-500 border border-dashed border-slate-300 dark:border-slate-700 rounded-lg">
                                Please select a semester to view the interactive attendance register.
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* 2. Student Reports */}
            {activeTab === 'students' && (
                <div className="bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-slate-100 dark:border-border-dark overflow-hidden">
                    <div className="p-6 border-b border-slate-100 dark:border-border-dark flex flex-col sm:flex-row justify-between items-center gap-4">
                        <div className="flex items-center gap-4">
                            <h2 className="font-bold text-lg dark:text-white">Student Reports</h2>
                            <select
                                className="p-2 bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-border-dark rounded-lg text-sm focus:outline-none"
                                value={selectedSemester}
                                onChange={(e) => setSelectedSemester(e.target.value)}
                            >
                                <option value="All">All Semesters</option>
                                <option value="1st">1st Semester</option>
                                <option value="2nd">2nd Semester</option>
                                <option value="3rd">3rd Semester</option>
                                <option value="4th">4th Semester</option>
                                <option value="5th">5th Semester</option>
                                <option value="6th">6th Semester</option>
                                <option value="7th">7th Semester</option>
                                <option value="8th">8th Semester</option>
                            </select>
                        </div>
                        <button
                            onClick={exportStudentReport}
                            className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors text-sm font-medium"
                        >
                            <Download size={16} />
                            Export PDF
                        </button>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-slate-50 dark:bg-background-dark/50 text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wider">
                                <tr>
                                    <th className="px-6 py-4 font-bold">Roll No</th>
                                    <th className="px-6 py-4 font-bold">Name</th>
                                    <th className="px-6 py-4 font-bold">Semester</th>
                                    <th className="px-6 py-4 font-bold">Attendance</th>
                                    <th className="px-6 py-4 font-bold">CGPA</th>
                                    <th className="px-6 py-4 font-bold">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-border-dark">
                                {studentsData
                                    .filter(s => selectedSemester === 'All' || s.sem === selectedSemester)
                                    .map((student) => (
                                        <tr key={student.id} className="hover:bg-slate-50/50 dark:hover:bg-background-dark/30 transition-colors">
                                            <td className="px-6 py-4 text-sm font-mono text-slate-600 dark:text-slate-400">{student.roll}</td>
                                            <td className="px-6 py-4 font-medium dark:text-slate-200">{student.name}</td>
                                            <td className="px-6 py-4 text-sm text-slate-500">{student.sem}</td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-16 h-2 bg-slate-100 dark:bg-background-dark rounded-full overflow-hidden">
                                                        <div
                                                            className={`h-full rounded-full ${student.att >= 75 ? 'bg-emerald-500' : 'bg-rose-500'}`}
                                                            style={{ width: `${student.att}%` }}
                                                        />
                                                    </div>
                                                    <span className="text-xs font-bold">{student.att}%</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-sm font-bold dark:text-slate-300">{student.cgpa}</td>
                                            <td className="px-6 py-4">
                                                <span className={`px-2 py-1 rounded text-xs font-bold ${student.status === 'Excellent' ? 'bg-emerald-100 text-emerald-700' :
                                                    student.status === 'Good' ? 'bg-blue-100 text-blue-700' :
                                                        'bg-rose-100 text-rose-700'
                                                    }`}>
                                                    {student.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* 3. Faculty Reports */}
            {activeTab === 'faculty' && (
                <div className="bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-slate-100 dark:border-border-dark overflow-hidden">
                    <div className="p-6 border-b border-slate-100 dark:border-border-dark flex justify-between items-center">
                        <h2 className="font-bold text-lg dark:text-white">Faculty Performance Reports</h2>
                        <button
                            onClick={exportFacultyReport}
                            className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors text-sm font-medium"
                        >
                            <Download size={16} />
                            Export PDF
                        </button>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-slate-50 dark:bg-background-dark/50 text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wider">
                                <tr>
                                    <th className="px-6 py-4 font-bold">Faculty Name</th>
                                    <th className="px-6 py-4 font-bold">Designation</th>
                                    <th className="px-6 py-4 font-bold">Department</th>
                                    <th className="px-6 py-4 font-bold">Classes Taken</th>
                                    <th className="px-6 py-4 font-bold">Student Rating</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-border-dark">
                                {facultyData.map((fac) => (
                                    <tr key={fac.id} className="hover:bg-slate-50/50 dark:hover:bg-background-dark/30 transition-colors">
                                        <td className="px-6 py-4 font-medium dark:text-slate-200">{fac.name}</td>
                                        <td className="px-6 py-4 text-sm text-slate-500">{fac.desig}</td>
                                        <td className="px-6 py-4 text-sm text-slate-500">{fac.dept}</td>
                                        <td className="px-6 py-4 text-sm font-bold dark:text-slate-300">{fac.classes}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-1 text-orange-400 font-bold text-sm">
                                                <span>{fac.rating}</span>
                                                <span className="material-symbols-outlined text-sm">star</span>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ReportsAnalytics;
