import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useUser } from '../context/UserContext';

const LeaveApplication = () => {
    const { user } = useUser();
    const [purpose, setPurpose] = useState('');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [category, setCategory] = useState('no');
    const [specialRecognition, setSpecialRecognition] = useState('none');

    const [documentFile, setDocumentFile] = useState(null);
    const [documentName, setDocumentName] = useState('');
    const [documentSize, setDocumentSize] = useState('');

    const [duration, setDuration] = useState(0);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Fetch latest user leave history to show status
    const [leaveHistory, setLeaveHistory] = useState([]);
    const [latestLeave, setLatestLeave] = useState(null);

    // Calculate duration whenever dates change
    useEffect(() => {
        if (startDate && endDate) {
            const start = new Date(startDate);
            const end = new Date(endDate);
            if (end >= start) {
                const diffTime = Math.abs(end - start);
                const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
                setDuration(diffDays);
            } else {
                setDuration(0);
            }
        } else {
            setDuration(0);
        }
    }, [startDate, endDate]);

    // Fetch user's previous leaves
    const fetchLeaves = async () => {
        const studentId = user?.regdNo || user?.id;
        if (!studentId) return;
        try {
            const res = await axios.get(`http://localhost:5000/api/leaves/student/${studentId}`);
            setLeaveHistory(res.data);
            if (res.data.length > 0) {
                setLatestLeave(res.data[0]); // highest sorted by date
            }
        } catch (error) {
            console.error("Failed to fetch leave history:", error);
        }
    };

    useEffect(() => {
        fetchLeaves();
    }, [user]);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.type !== 'application/pdf') {
                alert('Only PDF files are allowed!');
                e.target.value = '';
                return;
            }
            setDocumentFile(file);
            setDocumentName(file.name);
            setDocumentSize((file.size / (1024 * 1024)).toFixed(2) + ' MB');
        }
    };

    const removeFile = () => {
        setDocumentFile(null);
        setDocumentName('');
        setDocumentSize('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!startDate || !endDate || !purpose || !documentFile) {
            alert('Please fill out all mandatory fields and upload a PDF document.');
            return;
        }

        if (duration <= 0) {
            alert('End date must be greater than or equal to start date.');
            return;
        }

        setIsSubmitting(true);
        try {
            const formData = new FormData();
            formData.append('studentRegdNo', user?.regdNo || user?.id || 'std-1');
            formData.append('studentName', user?.fullName || user?.name || 'Student');
            formData.append('branch', user?.department ? user.department.split(' ')[0] : 'CSE');
            formData.append('semester', user?.semester || '1st Sem');
            formData.append('startDate', startDate);
            formData.append('endDate', endDate);
            formData.append('category', category);
            formData.append('specialRecognition', specialRecognition);
            formData.append('purpose', purpose);
            formData.append('document', documentFile);

            await axios.post('http://localhost:5000/api/leaves/apply', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            alert('Leave application submitted successfully!');
            // Reset form
            setStartDate('');
            setEndDate('');
            setPurpose('');
            setCategory('no');
            setSpecialRecognition('none');
            removeFile();
            fetchLeaves(); // Refresh history
        } catch (error) {
            console.error('Submission failed:', error);
            alert(error.response?.data?.message || 'Failed to submit application.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="w-full h-full overflow-y-auto overflow-x-hidden custom-scrollbar relative">
            <main className="max-w-6xl mx-auto pb-10">
                <header className="mb-8">
                    <h1 className="text-3xl md:text-4xl font-bold mb-2 text-slate-900 dark:text-white">
                        Leave Application Portal
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 text-sm md:text-base">
                        Submit and track your academic leave requests.
                    </p>
                </header>

                <section className="bg-white dark:bg-surface-dark p-6 md:p-8 rounded-2xl border border-slate-200 dark:border-border-dark mb-8">
                    <form className="space-y-8" onSubmit={handleSubmit}>
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            <div className="space-y-6 lg:col-span-2">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="group">
                                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Application Date</label>
                                        <div className="relative">
                                            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-primary/70 text-xl">calendar_today</span>
                                            <input className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-border-dark rounded-xl text-slate-600 dark:text-slate-400 font-medium outline-none" readOnly type="text" value={new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })} />
                                        </div>
                                    </div>
                                    <div className="hidden md:block"></div>
                                    <div className="group">
                                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 text-primary/80">Start Date</label>
                                        <div className="relative">
                                            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-primary text-xl">event</span>
                                            <input
                                                className="w-full pl-12 pr-4 py-3 bg-white dark:bg-background-dark border border-slate-200 dark:border-border-dark focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all rounded-xl text-slate-900 dark:text-white font-medium"
                                                type="date"
                                                value={startDate}
                                                onChange={(e) => setStartDate(e.target.value)}
                                            />
                                        </div>
                                    </div>
                                    <div className="group">
                                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">End Date</label>
                                        <div className="relative">
                                            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-primary text-xl">event_busy</span>
                                            <input
                                                className="w-full pl-12 pr-4 py-3 bg-white dark:bg-background-dark border border-slate-200 dark:border-border-dark focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all rounded-xl text-slate-900 dark:text-white font-medium"
                                                type="date"
                                                value={endDate}
                                                onChange={(e) => setEndDate(e.target.value)}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="lg:col-span-1">
                                <div className="bg-gradient-to-br from-primary to-blue-600 h-full rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden shadow-lg shadow-primary/20">
                                    <div className="absolute inset-0 bg-white/5 opacity-20"></div>
                                    <div className="relative z-10">
                                        <div className="flex items-center justify-between mb-6">
                                            <span className="text-white/90 font-bold text-sm tracking-widest uppercase">Total Duration</span>
                                            <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
                                                <span className="material-symbols-outlined text-white text-xl block">calculate</span>
                                            </div>
                                        </div>
                                        <div className="flex items-baseline gap-2">
                                            <span className="text-6xl font-black text-white tracking-tighter">
                                                {duration < 10 ? `0${Math.max(0, duration)}` : duration}
                                            </span>
                                            <span className="text-lg font-bold text-white/80 uppercase tracking-wider">Days</span>
                                        </div>
                                    </div>
                                    <div className="relative z-10 bg-black/20 backdrop-blur-sm rounded-xl p-4 mt-8 border border-white/10">
                                        <div className="flex justify-between items-center mb-2">
                                            <p className="text-[10px] text-white/80 uppercase font-bold tracking-widest">Calculated</p>
                                            <span className="text-[10px] text-white/70 font-mono">100%</span>
                                        </div>
                                        <div className="h-1.5 bg-white/20 rounded-full overflow-hidden">
                                            <div className="w-full h-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="group">
                                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Leave Category</label>
                                <div className="relative">
                                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-primary text-xl">medical_services</span>
                                    <select
                                        className="w-full pl-12 pr-10 py-3 bg-white dark:bg-background-dark border border-slate-200 dark:border-border-dark focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all rounded-xl cursor-pointer text-slate-900 dark:text-slate-200 font-medium appearance-none"
                                        value={category}
                                        onChange={(e) => setCategory(e.target.value)}
                                    >
                                        <option value="no">Personal / Casual</option>
                                        <option value="yes">Medical Grounds</option>
                                    </select>
                                    <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none">expand_more</span>
                                </div>
                            </div>
                            <div className="lg:col-span-2 group">
                                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Special Recognition</label>
                                <div className="relative">
                                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-primary text-xl">verified</span>
                                    <select
                                        className="w-full pl-12 pr-10 py-3 bg-white dark:bg-background-dark border border-slate-200 dark:border-border-dark focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all rounded-xl appearance-none cursor-pointer text-slate-900 dark:text-slate-200 font-medium"
                                        value={specialRecognition}
                                        onChange={(e) => setSpecialRecognition(e.target.value)}
                                    >
                                        <option value="none">Not Applicable</option>
                                        <option value="ncc">National Cadet Corps (NCC)</option>
                                        <option value="sports">University Sports Representation</option>
                                        <option value="others">Institutional Duty</option>
                                    </select>
                                    <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none">expand_more</span>
                                </div>
                            </div>
                            <div className="lg:col-span-3 group">
                                <div className="flex justify-between items-end mb-2 ml-1">
                                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest">Purpose of Leave</label>
                                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{purpose.length} / 200 Characters</span>
                                </div>
                                <div className="relative">
                                    <span className="material-symbols-outlined absolute left-4 top-4 text-primary text-xl">description</span>
                                    <textarea
                                        className="w-full pl-12 pr-6 py-4 bg-white dark:bg-background-dark border border-slate-200 dark:border-border-dark focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all rounded-xl min-h-[140px] resize-none custom-scrollbar text-slate-900 dark:text-slate-200 placeholder:text-slate-400"
                                        maxLength="200"
                                        placeholder="State your reason with professional clarity..."
                                        value={purpose}
                                        onChange={(e) => setPurpose(e.target.value)}
                                    ></textarea>
                                </div>
                            </div>
                            <div className="lg:col-span-3">
                                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 ml-1">Documentation <span className="text-red-500 text-lg leading-3">*</span></label>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {!documentFile ? (
                                        <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-slate-300 dark:border-border-dark rounded-xl cursor-pointer bg-slate-50 dark:bg-background-dark hover:bg-slate-100 dark:hover:bg-surface-dark transition-colors group">
                                            <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                                <span className="material-symbols-outlined text-3xl text-primary mb-2 group-hover:scale-110 transition-transform">cloud_upload</span>
                                                <p className="text-sm text-slate-500 dark:text-slate-400"><span className="font-semibold text-primary">Upload PDF</span> or drag files</p>
                                            </div>
                                            <input className="hidden" type="file" accept="application/pdf" onChange={handleFileChange} />
                                        </label>
                                    ) : (
                                        <div className="p-4 bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-border-dark rounded-xl flex items-center gap-4 h-32">
                                            <div className="w-12 h-12 shrink-0 bg-emerald-500/10 rounded-lg flex items-center justify-center text-emerald-500">
                                                <span className="material-symbols-outlined text-2xl">check_circle</span>
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex justify-between mb-1">
                                                    <span className="text-sm font-semibold text-slate-900 dark:text-slate-200 truncate">{documentName}</span>
                                                    <span className="text-xs text-slate-500 shrink-0 ml-2">{documentSize}</span>
                                                </div>
                                                <div className="w-full h-1.5 bg-slate-200 dark:bg-border-dark rounded-full overflow-hidden">
                                                    <div className="w-full h-full bg-emerald-500"></div>
                                                </div>
                                            </div>
                                            <button onClick={removeFile} className="p-2 hover:bg-slate-200 dark:hover:bg-surface-dark rounded-lg text-slate-500 transition-colors shrink-0" type="button" title="Remove File">
                                                <span className="material-symbols-outlined text-lg block">close</span>
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                        <div className="pt-4">
                            <button disabled={isSubmitting} className={`w-full lg:w-auto bg-primary text-white font-bold py-3 px-8 rounded-xl shadow-lg shadow-primary/20 flex items-center justify-center gap-3 transition-colors ${isSubmitting ? 'opacity-70 cursor-wait' : 'hover:bg-primary/90'}`} type="submit">
                                {isSubmitting ? (
                                    <span className="material-symbols-outlined text-xl animate-spin">refresh</span>
                                ) : (
                                    <span className="material-symbols-outlined text-xl transition-transform">send</span>
                                )}
                                <span>{isSubmitting ? 'Submitting...' : 'Submit Leave Application'}</span>
                            </button>
                        </div>
                    </form>
                </section>

                {latestLeave && (
                    <section className="bg-white dark:bg-surface-dark p-6 md:p-8 rounded-2xl border border-slate-200 dark:border-border-dark shadow-sm">
                        <div className="flex justify-between items-center mb-10">
                            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest text-center">Live Approval Hierarchy</h3>
                            {latestLeave.status === 'Rejected' && (
                                <span className="px-3 py-1 bg-red-100 text-red-600 rounded-full text-xs font-bold uppercase tracking-wide">Rejected</span>
                            )}
                            {latestLeave.status === 'Approved' && (
                                <span className="px-3 py-1 bg-emerald-100 text-emerald-600 rounded-full text-xs font-bold uppercase tracking-wide">Approved</span>
                            )}
                        </div>
                        <div className="relative max-w-4xl mx-auto px-4">
                            <div className="hidden sm:block absolute top-[40px] left-0 w-full h-[2px] bg-slate-200 dark:bg-border-dark z-0">
                                <div
                                    className="h-full bg-primary transition-all duration-1000"
                                    style={{
                                        width: latestLeave.status === 'Rejected' ? '12.5%' :
                                            latestLeave.status === 'Pending_HOD' ? '12.5%' :
                                                latestLeave.status === 'Pending_Dean' ? '37.5%' :
                                                    latestLeave.status === 'Pending_Principal' ? '62.5%' :
                                                        '100%'
                                    }}>
                                </div>
                            </div>
                            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-4 gap-8">
                                {/* Student Node */}
                                <div className="flex flex-col items-center">
                                    <div className="relative mb-4 text-white">
                                        <div className="w-20 h-20 rounded-2xl bg-primary flex items-center justify-center ring-[8px] ring-white dark:ring-surface-dark">
                                            <span className="material-symbols-outlined text-4xl">person</span>
                                        </div>
                                        <div className="absolute -bottom-2 -right-2 w-7 h-7 bg-emerald-500 rounded-full border-[3px] border-white dark:border-surface-dark flex items-center justify-center">
                                            <span className="material-symbols-outlined text-[12px] text-white font-bold">check</span>
                                        </div>
                                    </div>
                                    <div className="text-center">
                                        <span className="block text-sm font-bold text-slate-900 dark:text-white mb-1">Student</span>
                                        <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Submitted</span>
                                    </div>
                                </div>

                                {/* HOD Node */}
                                <div className="flex flex-col items-center">
                                    <div className="relative mb-4">
                                        <div className={`w-20 h-20 rounded-2xl flex items-center justify-center ring-[8px] ring-white dark:ring-surface-dark transition-colors ${['Pending_Dean', 'Pending_Principal', 'Approved'].includes(latestLeave.status)
                                            ? 'bg-primary text-white'
                                            : latestLeave.status === 'Pending_HOD'
                                                ? 'bg-amber-100 dark:bg-amber-500/10 border-2 border-amber-500 text-amber-500'
                                                : 'bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-border-dark text-slate-400'
                                            }`}>
                                            <span className="material-symbols-outlined text-4xl">account_balance</span>
                                        </div>
                                        {['Pending_Dean', 'Pending_Principal', 'Approved'].includes(latestLeave.status) && (
                                            <div className="absolute -bottom-2 -right-2 w-7 h-7 bg-emerald-500 rounded-full border-[3px] border-white dark:border-surface-dark flex items-center justify-center">
                                                <span className="material-symbols-outlined text-[12px] text-white font-bold">check</span>
                                            </div>
                                        )}
                                        {latestLeave.status === 'Pending_HOD' && (
                                            <div className="absolute -top-3 -right-3 px-2.5 py-1 bg-amber-500 text-[9px] font-bold text-white uppercase tracking-wider rounded-md shadow-sm">
                                                Pending
                                            </div>
                                        )}
                                        {latestLeave.status === 'Rejected' && latestLeave.rejectionReason?.includes('HOD') && (
                                            <div className="absolute -top-3 -right-3 px-2.5 py-1 bg-red-500 text-[9px] font-bold text-white uppercase tracking-wider rounded-md shadow-sm">
                                                Rejected
                                            </div>
                                        )}
                                    </div>
                                    <div className="text-center">
                                        <span className="block text-sm font-bold text-slate-900 dark:text-white mb-1">HOD</span>
                                        <span className={`text-[10px] font-bold uppercase tracking-wide ${latestLeave.status === 'Pending_HOD' ? 'text-amber-500' : 'text-slate-400'}`}>Dept. Verification</span>
                                    </div>
                                </div>

                                {/* Dean Node */}
                                <div className="flex flex-col items-center">
                                    <div className="relative mb-4">
                                        <div className={`w-20 h-20 rounded-2xl flex items-center justify-center ring-[8px] ring-white dark:ring-surface-dark transition-colors ${['Pending_Principal', 'Approved'].includes(latestLeave.status)
                                            ? 'bg-primary text-white'
                                            : latestLeave.status === 'Pending_Dean'
                                                ? 'bg-amber-100 dark:bg-amber-500/10 border-2 border-amber-500 text-amber-500'
                                                : 'bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-border-dark text-slate-400'
                                            }`}>
                                            <span className="material-symbols-outlined text-4xl">school</span>
                                        </div>
                                        {['Pending_Principal', 'Approved'].includes(latestLeave.status) && (
                                            <div className="absolute -bottom-2 -right-2 w-7 h-7 bg-emerald-500 rounded-full border-[3px] border-white dark:border-surface-dark flex items-center justify-center">
                                                <span className="material-symbols-outlined text-[12px] text-white font-bold">check</span>
                                            </div>
                                        )}
                                        {latestLeave.status === 'Pending_Dean' && (
                                            <div className="absolute -top-3 -right-3 px-2.5 py-1 bg-amber-500 text-[9px] font-bold text-white uppercase tracking-wider rounded-md shadow-sm">
                                                Pending
                                            </div>
                                        )}
                                        {latestLeave.status === 'Rejected' && latestLeave.rejectionReason?.includes('Dean') && (
                                            <div className="absolute -top-3 -right-3 px-2.5 py-1 bg-red-500 text-[9px] font-bold text-white uppercase tracking-wider rounded-md shadow-sm">
                                                Rejected
                                            </div>
                                        )}
                                    </div>
                                    <div className="text-center">
                                        <span className="block text-sm font-bold text-slate-900 dark:text-white mb-1">Dean Office</span>
                                        <span className={`text-[10px] font-bold uppercase tracking-wide ${latestLeave.status === 'Pending_Dean' ? 'text-amber-500' : 'text-slate-400'}`}>Academic Audit</span>
                                    </div>
                                </div>

                                {/* Principal Node */}
                                <div className="flex flex-col items-center">
                                    <div className="relative mb-4">
                                        <div className={`w-20 h-20 rounded-2xl flex items-center justify-center ring-[8px] ring-white dark:ring-surface-dark transition-colors ${latestLeave.status === 'Approved'
                                            ? 'bg-primary text-white'
                                            : latestLeave.status === 'Pending_Principal'
                                                ? 'bg-amber-100 dark:bg-amber-500/10 border-2 border-amber-500 text-amber-500'
                                                : 'bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-border-dark text-slate-400'
                                            }`}>
                                            <span className="material-symbols-outlined text-4xl">verified_user</span>
                                        </div>
                                        {latestLeave.status === 'Approved' && (
                                            <div className="absolute -bottom-2 -right-2 w-7 h-7 bg-emerald-500 rounded-full border-[3px] border-white dark:border-surface-dark flex items-center justify-center">
                                                <span className="material-symbols-outlined text-[12px] text-white font-bold">check</span>
                                            </div>
                                        )}
                                        {latestLeave.status === 'Pending_Principal' && (
                                            <div className="absolute -top-3 -right-3 px-2.5 py-1 bg-amber-500 text-[9px] font-bold text-white uppercase tracking-wider rounded-md shadow-sm">
                                                Pending
                                            </div>
                                        )}
                                        {latestLeave.status === 'Rejected' && latestLeave.rejectionReason?.includes('Principal') && (
                                            <div className="absolute -top-3 -right-3 px-2.5 py-1 bg-red-500 text-[9px] font-bold text-white uppercase tracking-wider rounded-md shadow-sm">
                                                Rejected
                                            </div>
                                        )}
                                    </div>
                                    <div className="text-center">
                                        <span className="block text-sm font-bold text-slate-900 dark:text-white mb-1">Principal</span>
                                        <span className={`text-[10px] font-bold uppercase tracking-wide ${latestLeave.status === 'Pending_Principal' ? 'text-amber-500' : 'text-slate-400'}`}>Final Sanction</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                )}
            </main>
        </div>
    );
};

export default LeaveApplication;
