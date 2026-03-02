import React, { useState, useEffect } from 'react';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import axios from 'axios';
import { useUser } from '../context/UserContext';

const Results = () => {
    const { user } = useUser();
    const [liveResults, setLiveResults] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchResults = async () => {
            if (!user?.regdNo) return;
            try {
                const response = await axios.get(`http://localhost:5000/api/result/student/${user.regdNo}`);
                setLiveResults(response.data || []);
            } catch (error) {
                console.error("Failed to fetch live results:", error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchResults();
    }, [user]);

    // Mock Data for Results
    const semesterResults = [
        { semester: 1, sgpa: 8.2, credits: 20, status: 'Pass', backlogs: 0 },
        { semester: 2, sgpa: 8.0, credits: 22, status: 'Pass', backlogs: 0 },
        { semester: 3, sgpa: 7.8, credits: 24, status: 'Pass', backlogs: 1 },
        { semester: 4, sgpa: 8.5, credits: 21, status: 'Pass', backlogs: 0 },
        { semester: 5, sgpa: 8.4, credits: 23, status: 'Pass', backlogs: 0 },
    ];

    const currentCGPA = (semesterResults.reduce((acc, curr) => acc + curr.sgpa, 0) / semesterResults.length).toFixed(2);
    const totalBacklogs = semesterResults.reduce((acc, curr) => acc + curr.backlogs, 0);

    const handleExportPDF = () => {
        const doc = new jsPDF();

        // Header
        doc.setFontSize(20);
        doc.setTextColor(41, 128, 185); // Blue color
        doc.text("Government College of Engineering, Kalahandi", 105, 15, { align: "center" });

        doc.setFontSize(14);
        doc.setTextColor(100);
        doc.text("Student Result Report", 105, 25, { align: "center" });

        // Student Details
        doc.setFontSize(10);
        doc.setTextColor(0);
        doc.text(`Name: ${user.name}`, 14, 40);
        doc.text(`Roll No: 2001202023`, 14, 45); // Mock Roll No
        doc.text(`Branch: ${user.department}`, 14, 50);
        doc.text(`Semester: ${user.semester}`, 14, 55);

        // Stats
        doc.setFontSize(12);
        doc.text(`Current CGPA: ${currentCGPA}`, 150, 40);
        doc.text(`Active Backlogs: ${totalBacklogs}`, 150, 48);

        // Table
        const tableColumn = ["Semester", "SGPA", "Credits", "Status", "Backlogs"];
        const tableRows = semesterResults.map(result => [
            result.semester,
            result.sgpa,
            result.credits,
            result.status,
            result.backlogs
        ]);

        doc.autoTable({
            head: [tableColumn],
            body: tableRows,
            startY: 65,
            theme: 'grid',
            headStyles: { fillColor: [41, 128, 185] },
        });

        // Footer
        const date = new Date().toLocaleDateString();
        doc.setFontSize(8);
        doc.text(`Generated on: ${date}`, 14, doc.internal.pageSize.height - 10);

        doc.save(`${user.name.replace(' ', '_')}_Results.pdf`);
    };

    return (
        <div className="space-y-6 animate-fade-in-up">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Academic Results</h2>
                    <p className="text-slate-500 dark:text-slate-400">View your performance across all semesters.</p>
                </div>
                <button
                    onClick={handleExportPDF}
                    className="px-4 py-2 bg-rose-500 text-white rounded-lg hover:bg-rose-600 transition-colors flex items-center gap-2 shadow-lg shadow-rose-500/20"
                >
                    <span className="material-symbols-outlined">picture_as_pdf</span>
                    Export PDF
                </button>
            </div>

            {/* Key Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg">
                    <p className="text-blue-100 text-sm font-medium mb-1">Current CGPA</p>
                    <h3 className="text-4xl font-bold">{currentCGPA}</h3>
                    <p className="text-blue-100 text-xs mt-2">Aggregated up to 5th Sem</p>
                </div>
                <div className="bg-white dark:bg-surface-dark rounded-xl p-6 border border-slate-200 dark:border-border-dark shadow-sm">
                    <div className="flex items-start justify-between">
                        <div>
                            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-1">Total Backlogs</p>
                            <h3 className={`text-4xl font-bold ${totalBacklogs > 0 ? 'text-red-500' : 'text-emerald-500'}`}>
                                {totalBacklogs}
                            </h3>
                            <p className="text-slate-400 text-xs mt-2">{totalBacklogs === 0 ? 'All Clear!' : 'Need attention'}</p>
                        </div>
                        <div className={`p-3 rounded-full ${totalBacklogs > 0 ? 'bg-red-50 dark:bg-red-900/10 text-red-500' : 'bg-emerald-50 dark:bg-emerald-900/10 text-emerald-500'}`}>
                            <span className="material-symbols-outlined">{totalBacklogs > 0 ? 'warning' : 'verified'}</span>
                        </div>
                    </div>
                </div>
                <div className="bg-white dark:bg-surface-dark rounded-xl p-6 border border-slate-200 dark:border-border-dark shadow-sm">
                    <div className="flex items-start justify-between">
                        <div>
                            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-1">Total Credits</p>
                            <h3 className="text-4xl font-bold text-slate-900 dark:text-white">
                                {semesterResults.reduce((acc, curr) => acc + curr.credits, 0)}
                            </h3>
                            <p className="text-slate-400 text-xs mt-2">Earned so far</p>
                        </div>
                        <div className="p-3 rounded-full bg-purple-50 dark:bg-purple-900/10 text-purple-500">
                            <span className="material-symbols-outlined">workspace_premium</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Semester Wise List */}
            <div className="bg-white dark:bg-surface-dark rounded-xl border border-slate-200 dark:border-border-dark overflow-hidden">
                <div className="p-6 border-b border-slate-200 dark:border-border-dark">
                    <h3 className="font-bold text-lg dark:text-white">Semester-wise Performance</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50 dark:bg-background-dark/50 text-slate-500 dark:text-slate-400 text-sm uppercase tracking-wider">
                                <th className="px-6 py-4 font-semibold">Semester</th>
                                <th className="px-6 py-4 font-semibold">SGPA</th>
                                <th className="px-6 py-4 font-semibold">Credits</th>
                                <th className="px-6 py-4 font-semibold">Status</th>
                                <th className="px-6 py-4 font-semibold">Backlogs</th>
                                <th className="px-6 py-4 font-semibold text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-border-dark">
                            {semesterResults.map((result) => (
                                <tr key={result.semester} className="hover:bg-slate-50 dark:hover:bg-background-dark/50 transition-colors">
                                    <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">Semester {result.semester}</td>
                                    <td className="px-6 py-4 font-bold text-slate-700 dark:text-slate-300">{result.sgpa}</td>
                                    <td className="px-6 py-4 text-slate-500 dark:text-slate-400">{result.credits}</td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${result.status === 'Pass'
                                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-400'
                                            : 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                                            }`}>
                                            {result.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        {result.backlogs > 0 ? (
                                            <span className="text-red-500 font-bold">{result.backlogs}</span>
                                        ) : (
                                            <span className="text-slate-400">-</span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="text-primary hover:text-primary/70 text-sm font-medium hover:underline">
                                            View Marksheet
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {/* Live Exam Scores (Real Data) */}
                <div className="bg-white dark:bg-surface-dark rounded-xl border border-slate-200 dark:border-border-dark overflow-hidden mt-8">
                    <div className="p-6 border-b border-slate-200 dark:border-border-dark flex justify-between items-center">
                        <h3 className="font-bold text-lg dark:text-white flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary">analytics</span>
                            Recent Exam Scores
                        </h3>
                    </div>
                    {isLoading ? (
                        <div className="p-12 text-center text-slate-400 animate-pulse">Loading exam scores...</div>
                    ) : liveResults.length === 0 ? (
                        <div className="p-12 text-center text-slate-500">
                            <span className="material-symbols-outlined text-4xl mb-2 opacity-50">description</span>
                            <p>No individual exam scores uploaded for you yet.</p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-slate-50 dark:bg-background-dark/50 text-slate-500 dark:text-slate-400 text-sm uppercase tracking-wider">
                                        <th className="px-6 py-4 font-semibold">Date</th>
                                        <th className="px-6 py-4 font-semibold">Subject</th>
                                        <th className="px-6 py-4 font-semibold">Exam Type</th>
                                        <th className="px-6 py-4 font-semibold">Marks Obtained</th>
                                        <th className="px-6 py-4 font-semibold">Max Marks</th>
                                        <th className="px-6 py-4 font-semibold">Percentage</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-200 dark:divide-border-dark">
                                    {liveResults.map((result, idx) => {
                                        const percentage = result.maxMarks > 0 ? ((result.marksObtained / result.maxMarks) * 100).toFixed(1) : 0;
                                        let badgeColor = 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-400';
                                        if (percentage < 40) badgeColor = 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'; // Fail
                                        else if (percentage < 60) badgeColor = 'bg-amber-100 text-amber-800 dark:bg-amber-900/20 dark:text-amber-400'; // Avg

                                        return (
                                            <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-background-dark/50 transition-colors">
                                                <td className="px-6 py-4 text-slate-500 dark:text-slate-400">{new Date(result.date).toLocaleDateString()}</td>
                                                <td className="px-6 py-4 font-bold text-slate-700 dark:text-slate-300">{result.subject}</td>
                                                <td className="px-6 py-4 text-slate-500 dark:text-slate-400">{result.examType}</td>
                                                <td className="px-6 py-4 font-bold">{result.marksObtained}</td>
                                                <td className="px-6 py-4 text-slate-500">{result.maxMarks}</td>
                                                <td className="px-6 py-4">
                                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${badgeColor}`}>
                                                        {percentage}%
                                                    </span>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Results;
