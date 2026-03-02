import React, { useState } from 'react';

const Attendance = () => {
    // Mock Data for Attendance
    const attendanceData = {
        overall: 85,
        present: 45,
        total: 53,
        absent: 8,
        subjects: [
            {
                id: 1,
                name: 'Operating Systems',
                code: 'CS401',
                faculty: 'Dr. S. K. Pradhan',
                totalClasses: 12,
                attended: 10,
                percentage: 83,
                status: 'On Track',
                color: 'blue'
            },
            {
                id: 2,
                name: 'Database Management Systems',
                code: 'CS402',
                faculty: 'Prof. Anjali Mishra',
                totalClasses: 14,
                attended: 12,
                percentage: 85,
                status: 'On Track',
                color: 'emerald'
            },
            {
                id: 3,
                name: 'Theory of Computation',
                code: 'CS403',
                faculty: 'Prof. S. Jena',
                totalClasses: 10,
                attended: 9,
                percentage: 90,
                status: 'Excellent',
                color: 'purple'
            },
            {
                id: 4,
                name: 'Computer Networks',
                code: 'CS404',
                faculty: 'Dr. R. K. Das',
                totalClasses: 12,
                attended: 9,
                percentage: 75,
                status: 'Needs Improvement',
                color: 'amber'
            },
            {
                id: 5,
                name: 'Design and Analysis of Algorithms',
                code: 'CS405',
                faculty: 'Prof. Amit Kumar',
                totalClasses: 5,
                attended: 5,
                percentage: 100,
                status: 'Excellent',
                color: 'emerald'
            }
        ],
        recentHistory: [
            { date: 'Oct 24', subject: 'Operating Systems', status: 'Present', time: '10:00 AM' },
            { date: 'Oct 24', subject: 'DBMS', status: 'Present', time: '11:15 AM' },
            { date: 'Oct 23', subject: 'Computer Networks', status: 'Absent', time: '02:00 PM' },
            { date: 'Oct 23', subject: 'Theory of Computation', status: 'Present', time: '10:00 AM' },
            { date: 'Oct 22', subject: 'DAA', status: 'Present', time: '09:00 AM' },
        ]
    };

    const [expandedSubject, setExpandedSubject] = useState(null);

    const toggleSubject = (id) => {
        if (expandedSubject === id) {
            setExpandedSubject(null);
        } else {
            setExpandedSubject(id);
        }
    };

    return (
        <div className="space-y-6">
            <header className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-2xl font-bold dark:text-white">My Attendance</h2>
                    <p className="text-slate-500 dark:text-slate-400">Track your daily attendance and subject-wise details.</p>
                </div>
                <div className="flex gap-2">
                    <div className="px-4 py-2 bg-white dark:bg-surface-dark rounded-lg border border-slate-200 dark:border-border-dark flex flex-col items-center">
                        <span className="text-[10px] uppercase font-bold text-slate-400">Overall</span>
                        <span className={`text-xl font-bold ${attendanceData.overall >= 75 ? 'text-emerald-500' : 'text-amber-500'}`}>{attendanceData.overall}%</span>
                    </div>
                </div>
            </header>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white dark:bg-surface-dark p-6 rounded-xl border border-slate-200 dark:border-border-dark shadow-sm">
                    <div className="flex items-center gap-4">
                        <div className="size-12 rounded-full bg-blue-500/10 text-blue-500 flex items-center justify-center">
                            <span className="material-symbols-outlined">calendar_month</span>
                        </div>
                        <div>
                            <p className="text-sm text-slate-500 dark:text-slate-400">Total Classes</p>
                            <p className="text-2xl font-bold dark:text-white">{attendanceData.total}</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white dark:bg-surface-dark p-6 rounded-xl border border-slate-200 dark:border-border-dark shadow-sm">
                    <div className="flex items-center gap-4">
                        <div className="size-12 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
                            <span className="material-symbols-outlined">check_circle</span>
                        </div>
                        <div>
                            <p className="text-sm text-slate-500 dark:text-slate-400">Present</p>
                            <p className="text-2xl font-bold dark:text-white">{attendanceData.present}</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white dark:bg-surface-dark p-6 rounded-xl border border-slate-200 dark:border-border-dark shadow-sm">
                    <div className="flex items-center gap-4">
                        <div className="size-12 rounded-full bg-rose-500/10 text-rose-500 flex items-center justify-center">
                            <span className="material-symbols-outlined">cancel</span>
                        </div>
                        <div>
                            <p className="text-sm text-slate-500 dark:text-slate-400">Absent</p>
                            <p className="text-2xl font-bold dark:text-white">{attendanceData.absent}</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Subject Wise Attendance */}
                <div className="lg:col-span-2 space-y-4">
                    <h3 className="text-lg font-bold dark:text-white mb-2">Subject-wise Details</h3>
                    {attendanceData.subjects.map((subject) => (
                        <div key={subject.id} className="bg-white dark:bg-surface-dark rounded-xl border border-slate-200 dark:border-border-dark overflow-hidden transition-all duration-200 hover:shadow-md">
                            <div
                                className="p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 cursor-pointer"
                                onClick={() => toggleSubject(subject.id)}
                            >
                                <div className="flex items-center gap-4">
                                    <div className={`size-10 rounded-lg flex items-center justify-center font-bold text-white bg-${subject.color}-500`}>
                                        {subject.code.substring(0, 2)}
                                    </div>
                                    <div>
                                        <h4 className="font-bold dark:text-white">{subject.name}</h4>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">{subject.code} • {subject.faculty}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-6 w-full sm:w-auto justify-between sm:justify-end">
                                    <div className="flex flex-col items-end">
                                        <span className={`text-lg font-bold ${subject.percentage >= 75 ? 'text-emerald-500' : 'text-amber-500'}`}>
                                            {subject.percentage}%
                                        </span>
                                        <span className="text-[10px] text-slate-400 font-medium uppercase">{subject.status}</span>
                                    </div>
                                    <span className={`material-symbols-outlined text-slate-400 transition-transform ${expandedSubject === subject.id ? 'rotate-180' : ''}`}>
                                        expand_more
                                    </span>
                                </div>
                            </div>

                            {/* Expanded Details */}
                            {expandedSubject === subject.id && (
                                <div className="px-5 pb-5 pt-0 border-t border-slate-100 dark:border-border-dark/50 bg-slate-50/50 dark:bg-background-dark/30">
                                    <div className="mt-4 grid grid-cols-3 gap-4 text-center">
                                        <div className="p-2 bg-white dark:bg-surface-dark rounded-lg border border-slate-200 dark:border-border-dark">
                                            <p className="text-[10px] text-slate-400 uppercase">Classes Held</p>
                                            <p className="font-bold dark:text-white">{subject.totalClasses}</p>
                                        </div>
                                        <div className="p-2 bg-white dark:bg-surface-dark rounded-lg border border-slate-200 dark:border-border-dark">
                                            <p className="text-[10px] text-slate-400 uppercase">Attended</p>
                                            <p className="font-bold text-emerald-500">{subject.attended}</p>
                                        </div>
                                        <div className="p-2 bg-white dark:bg-surface-dark rounded-lg border border-slate-200 dark:border-border-dark">
                                            <p className="text-[10px] text-slate-400 uppercase">Missed</p>
                                            <p className="font-bold text-rose-500">{subject.totalClasses - subject.attended}</p>
                                        </div>
                                    </div>
                                    <div className="mt-4">
                                        <p className="text-xs font-bold text-slate-500 mb-2">Recent Classes</p>
                                        <div className="space-y-2">
                                            {/* Mock recent classes for this subject */}
                                            <div className="flex justify-between text-sm p-2 rounded hover:bg-slate-100 dark:hover:bg-background-dark/50">
                                                <span className="text-slate-600 dark:text-slate-300">Oct 24, 2023 - Lecture 12</span>
                                                <span className="text-emerald-500 font-bold text-xs uppercase">Present</span>
                                            </div>
                                            <div className="flex justify-between text-sm p-2 rounded hover:bg-slate-100 dark:hover:bg-background-dark/50">
                                                <span className="text-slate-600 dark:text-slate-300">Oct 22, 2023 - Lecture 11</span>
                                                <span className="text-emerald-500 font-bold text-xs uppercase">Present</span>
                                            </div>
                                            <div className="flex justify-between text-sm p-2 rounded hover:bg-slate-100 dark:hover:bg-background-dark/50">
                                                <span className="text-slate-600 dark:text-slate-300">Oct 20, 2023 - Lecture 10</span>
                                                <span className="text-rose-500 font-bold text-xs uppercase">Absent</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* Right Panel - Recent History */}
                <div className="space-y-6">
                    <div className="bg-white dark:bg-surface-dark rounded-xl border border-slate-200 dark:border-border-dark p-6">
                        <h3 className="text-lg font-bold mb-4 dark:text-white">Recent Log</h3>
                        <div className="relative border-l-2 border-slate-200 dark:border-border-dark ml-3 space-y-6 pl-6 pb-2">
                            {attendanceData.recentHistory.map((record, index) => (
                                <div key={index} className="relative">
                                    <div className={`absolute -left-[31px] top-1 size-4 rounded-full border-2 border-white dark:border-background-dark ${record.status === 'Present' ? 'bg-emerald-500' : 'bg-rose-500'}`}></div>
                                    <div className="flex flex-col">
                                        <span className="text-xs font-bold text-slate-400 mb-0.5">{record.date} • {record.time}</span>
                                        <span className="text-sm font-bold dark:text-white">{record.subject}</span>
                                        <span className={`text-xs font-bold uppercase mt-1 ${record.status === 'Present' ? 'text-emerald-500' : 'text-rose-500'}`}>{record.status}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl p-6 text-white text-center">
                        <span className="material-symbols-outlined text-4xl mb-2 opacity-80">sentiment_satisfied</span>
                        <h4 className="font-bold text-lg mb-1">Keep it up!</h4>
                        <p className="text-blue-100 text-sm mb-4">Your attendance is above the 75% mandatory requirement.</p>
                        <button className="bg-white text-blue-600 text-xs font-bold px-4 py-2 rounded-lg shadow-sm hover:translate-y-[-1px] transition-transform">View Guidelines</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Attendance;
