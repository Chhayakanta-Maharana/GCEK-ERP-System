import React, { useState } from 'react';
import axios from 'axios';

const StudentManagement = ({ branch: hodBranch }) => {
    const [branch, setBranch] = useState(hodBranch || 'CSE');
    const [semester, setSemester] = useState('5th Sem');
    const [section, setSection] = useState('Sec A');
    const [csvData, setCsvData] = useState('');
    const [file, setFile] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [responseMsg, setResponseMsg] = useState('');

    const handleImport = async () => {
        if (!file && !csvData.trim()) {
            setResponseMsg('Please select a file or paste CSV data first.');
            return;
        }

        try {
            setIsLoading(true);
            setResponseMsg('');

            if (file) {
                const formData = new FormData();
                formData.append('branch', branch);
                formData.append('semester', semester);
                formData.append('section', section);
                formData.append('file', file);

                const response = await axios.post('http://localhost:5000/api/students/upload', formData, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
                setResponseMsg(`Success: ${response.data.message} (${response.data.count} students imported)`);
                setFile(null);

            } else {
                // Existing CSV Parser
                const lines = csvData.split('\n').filter(line => line.trim() !== '');
                const students = lines.map(line => {
                    const parts = line.split(',').map(p => p.trim());
                    return {
                        regdNo: parts[0] || 'UNKNOWN',
                        name: parts[1] || 'Unknown Student',
                        phoneNumber: parts[2] || '',
                        email: parts[3] || ''
                    };
                });

                if (students[0] && students[0].regdNo.toLowerCase().includes('reg')) {
                    students.shift();
                }

                const payload = { branch, semester, section, students };
                const response = await axios.post('http://localhost:5000/api/students/import', payload);
                setResponseMsg(`Success: ${response.data.message} (${response.data.count} students imported)`);
                setCsvData('');
            }
        } catch (error) {
            console.error("Import failed:", error);
            setResponseMsg(error.response?.data?.message || 'Error: Failed to import students.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold dark:text-white mb-2">Student Imports</h2>
                <p className="text-slate-500 dark:text-slate-400 text-sm">Bulk import real student data for attendance tracking.</p>
            </div>

            <div className="bg-white dark:bg-surface-dark rounded-xl border border-slate-200 dark:border-border-dark p-6 shadow-sm">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">Branch</label>
                        <select
                            value={branch}
                            onChange={(e) => setBranch(e.target.value)}
                            disabled={!!hodBranch}
                            className={`w-full bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-border-dark text-sm rounded-lg px-4 py-2.5 outline-none dark:text-white ${hodBranch ? 'opacity-70 cursor-not-allowed' : ''}`}
                        >
                            <option value="CSE">CSE</option>
                            <option value="ME">Mechanical Engg.</option>
                            <option value="CE">Civil Engg.</option>
                            <option value="EE">Electrical Engg.</option>
                            <option value="T&E">Textile Engg.</option>
                        </select>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">Semester</label>
                        <select
                            value={semester}
                            onChange={(e) => setSemester(e.target.value)}
                            className="w-full bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-border-dark text-sm rounded-lg px-4 py-2.5 outline-none dark:text-white"
                        >
                            <option value="1st Sem">1st Sem</option>
                            <option value="2nd Sem">2nd Sem</option>
                            <option value="3rd Sem">3rd Sem</option>
                            <option value="4th Sem">4th Sem</option>
                            <option value="5th Sem">5th Sem</option>
                            <option value="6th Sem">6th Sem</option>
                            <option value="7th Sem">7th Sem</option>
                            <option value="8th Sem">8th Sem</option>
                        </select>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">Section</label>
                        <select
                            value={section}
                            onChange={(e) => setSection(e.target.value)}
                            className="w-full bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-border-dark text-sm rounded-lg px-4 py-2.5 outline-none dark:text-white"
                        >
                            <option value="Sec A">Section A</option>
                            <option value="Sec B">Section B</option>
                            <option value="None">None</option>
                        </select>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block flex justify-between">
                            <span>Upload File (Excel/CSV/PDF)</span>
                            {file && <span className="text-rose-500 cursor-pointer hover:underline" onClick={() => setFile(null)}>Clear File</span>}
                        </label>
                        <input
                            type="file"
                            accept=".xlsx, .xls, .csv, application/pdf"
                            onChange={(e) => setFile(e.target.files[0])}
                            className="w-full bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-border-dark text-sm rounded-lg p-2.5 outline-none dark:text-white file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-bold file:bg-primary file:text-white hover:file:bg-primary/90 transition-all cursor-pointer"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                            Or Paste CSV Data
                        </label>
                        <textarea
                            value={csvData}
                            disabled={!!file}
                            onChange={(e) => setCsvData(e.target.value)}
                            placeholder={file ? "File selected. Clear file to type." : "RegdNo, Name, PhoneNumber, EmailId\n210123001, Aman Kumar Rath, 9876543210, aman@gcek.ac.in"}
                            className="w-full h-32 bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-border-dark text-sm rounded-lg p-4 outline-none font-mono dark:text-white custom-scrollbar resize-none disabled:opacity-50"
                        ></textarea>
                    </div>
                </div>

                <div className="mt-6 flex items-center justify-between">
                    <div>
                        {responseMsg && (
                            <p className={`text-sm font-bold ${responseMsg.includes('Success') ? 'text-emerald-500' : 'text-rose-500'}`}>
                                {responseMsg}
                            </p>
                        )}
                    </div>
                    <button
                        onClick={handleImport}
                        disabled={isLoading}
                        className={`px-6 py-2.5 rounded-lg text-sm font-bold shadow-lg flex items-center gap-2 transition-all text-white
                            ${isLoading ? 'bg-primary/50 cursor-not-allowed' : 'bg-primary hover:brightness-110 shadow-primary/20'}
                        `}
                    >
                        {isLoading ? (
                            <span className="material-symbols-outlined animate-spin">refresh</span>
                        ) : (
                            <span className="material-symbols-outlined">upload_file</span>
                        )}
                        {isLoading ? 'Importing...' : 'Import Students'}
                    </button>
                </div>

                <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/10 border border-blue-200 dark:border-blue-800/50 rounded-lg text-xs text-blue-800 dark:text-blue-300">
                    <strong className="block mb-1">CSV Format Guide:</strong>
                    <code className="block mb-1 font-mono">RegistrationNo, StudentName, PhoneNumber, EmailId</code>
                    <p>The <strong>EmailId</strong> column is strictly required for OTP-based student login. For Excel uploads, ensure Column D contains the email address.</p>
                    <p className="mt-1">Importing for the same Branch + Semester + Section will <strong>overwrite</strong> the previous cohort data.</p>
                </div>
            </div>
        </div>
    );
};

export default StudentManagement;
