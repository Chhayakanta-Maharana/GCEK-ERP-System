import React, { useState } from 'react';
import { useUser } from '../context/UserContext';
import Timetable from '../components/Timetable';
import ProfileSettings from '../components/ProfileSettings';
import StudentPerformance from '../components/StudentPerformance';
import AIAssistant from '../components/AIAssistant';
import LeaveApprovals from '../components/LeaveApprovals';
import { Bell, X, Check } from 'lucide-react';

const DeanDashboard = () => {
    const [activeSection, setActiveSection] = useState('overview');
    const { user } = useUser();
    const [showNotifications, setShowNotifications] = useState(false);
    const [notifications, setNotifications] = useState([
        { id: 1, title: 'Department Budget', message: 'CSE Dept budget proposal pending review.', time: '1h ago', read: false },
        { id: 2, title: 'New Faculty', message: 'Onboarding for Dr. S. Gupta completed.', time: '3h ago', read: false },
        { id: 3, title: 'System Alert', message: 'Server maintenance scheduled for tonight.', time: '5h ago', read: true },
    ]);

    const markAsRead = (id) => {
        setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
    };
    return (
        <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display transition-colors duration-200">
            <div className="flex h-screen overflow-hidden">
                {/* Sidebar Navigation */}
                <aside className="w-64 flex-shrink-0 bg-white dark:bg-background-dark border-r border-slate-200 dark:border-border-dark flex flex-col">
                    <div className="p-6 flex items-center gap-3">
                        <div className="size-10 bg-primary rounded-lg flex items-center justify-center text-white">
                            <span className="material-symbols-outlined">account_balance</span>
                        </div>
                        <div>
                            <h1 className="text-lg font-bold leading-tight">GCEK ERP</h1>
                            <p className="text-xs text-slate-500 dark:text-slate-400">Administration Portal</p>
                        </div>
                    </div>
                    <nav className="flex-1 px-4 space-y-2 mt-4 overflow-y-auto custom-scrollbar">
                        <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-primary text-white">
                            <span className="material-symbols-outlined fill-[1]">analytics</span>
                            <p className="text-sm font-semibold">Institution Analytics</p>
                        </div>
                        <div
                            onClick={() => setActiveSection('timetable')}
                            className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-surface-dark transition-colors cursor-pointer text-slate-600 dark:text-slate-400"
                        >
                            <span className="material-symbols-outlined">calendar_today</span>
                            <p className="text-sm font-medium">Time Table Master</p>
                        </div>
                        <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-surface-dark transition-colors cursor-pointer text-slate-600 dark:text-slate-400">
                            <span className="material-symbols-outlined">forum</span>
                            <p className="text-sm font-medium">Communication Hub</p>
                        </div>
                        <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-surface-dark transition-colors cursor-pointer text-slate-600 dark:text-slate-400">
                            <p className="text-sm font-medium">Reports</p>
                        </div>
                        <div
                            onClick={() => setActiveSection('performance')}
                            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-colors ${activeSection === 'performance' ? 'bg-primary/10 text-primary' : 'hover:bg-slate-100 dark:hover:bg-surface-dark text-slate-600 dark:text-slate-400'}`}
                        >
                            <span className="material-symbols-outlined">bar_chart</span>
                            <p className="text-sm font-medium">Student Performance</p>
                        </div>
                        <div
                            onClick={() => setActiveSection('leaves')}
                            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-colors ${activeSection === 'leaves' ? 'bg-primary/10 text-primary' : 'hover:bg-slate-100 dark:hover:bg-surface-dark text-slate-600 dark:text-slate-400'}`}
                        >
                            <span className="material-symbols-outlined">receipt_long</span>
                            <p className="text-sm font-medium">Leave Approvals</p>
                        </div>
                        <div
                            onClick={() => setActiveSection('ai-assistant')}
                            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-colors ${activeSection === 'ai-assistant' ? 'bg-primary/10 text-primary' : 'hover:bg-slate-100 dark:hover:bg-surface-dark text-slate-600 dark:text-slate-400'}`}
                        >
                            <span className="material-symbols-outlined">smart_toy</span>
                            <p className="text-sm font-medium">AI Assistant</p>
                        </div>
                        <div className="pt-4 mt-4 border-t border-slate-200 dark:border-border-dark">
                            <p className="px-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Institutional Hierarchy</p>
                            <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-surface-dark transition-colors cursor-pointer text-slate-600 dark:text-slate-400">
                                <span className="material-symbols-outlined">school</span>
                                <p className="text-sm font-medium">Deans & HODs</p>
                            </div>
                            <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-surface-dark transition-colors cursor-pointer text-slate-600 dark:text-slate-400">
                                <span className="material-symbols-outlined">group_work</span>
                                <p className="text-sm font-medium">Faculty Senate</p>
                            </div>
                        </div>
                    </nav>
                    <div className="p-4">
                        <div className="bg-surface-dark/50 dark:bg-surface-dark p-4 rounded-xl border border-border-dark">
                            <div className="flex items-center gap-3 mb-3">
                                <div
                                    className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 border-2 border-primary"
                                    style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA72mIiUi8Kuy-TGJSnozxpAbOJBI_RQJLU0Ee8hefgRxkM0jdBjoUekPcXfAQ4fiaWpiZJDm1NekyUXmouJiykqw7GI_sU4mh24DuYGafli2RXnWmb55D9KKkrFj3y422Bz_Y-DZsbGeMp0X-hUN-knoT2SXfn275TYussvYYv1WBks4PFPZPgHoPmyoeLAdu8wJCSGSnwfTV5Ob3Qi6G0H_EQ1nzFzJ7Bv2QAloIYiUPUHGSGBmXfncJoWdUIQl1i6hpOpWeZtAE")' }}
                                ></div>
                                <div className="flex flex-col overflow-hidden">
                                    <h1 className="text-white text-sm font-semibold truncate">{user?.name || 'Dr. A. Verma'}</h1>
                                    <p className="text-[#92a4c9] text-[10px] font-medium uppercase tracking-tight">Dean Academics, GCEK</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setActiveSection('settings')}
                                className="w-full flex items-center justify-center gap-2 rounded-lg py-2 bg-slate-700 hover:bg-slate-600 text-white text-xs font-bold transition-all"
                            >
                                <span className="material-symbols-outlined text-sm">settings</span>
                                Admin Settings
                            </button>
                        </div>
                    </div>
                </aside>

                {/* Main Content Area */}
                <main className="flex-1 flex flex-col overflow-hidden bg-background-light dark:bg-background-dark">
                    <header className="h-16 flex items-center justify-between px-8 bg-white dark:bg-background-dark border-b border-slate-200 dark:border-border-dark">
                        <div className="flex items-center gap-6">
                            <h2 className="text-lg font-bold tracking-tight">Dean Oversight</h2>
                            <div className="relative group">
                                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">search</span>
                                <input
                                    className="pl-10 pr-4 py-2 w-80 bg-slate-100 dark:bg-surface-dark border-none rounded-lg text-sm focus:ring-2 focus:ring-primary/50 transition-all outline-none text-slate-200"
                                    placeholder="Search departments, faculty, audits..."
                                    type="text"
                                />
                            </div>
                        </div>
                        <div className="flex items-center gap-3 relative">
                            <div className="flex items-center px-3 py-1 bg-emerald-500/10 text-emerald-500 rounded-full border border-emerald-500/20 text-xs font-semibold">
                                <span className="size-2 bg-emerald-500 rounded-full animate-pulse mr-2"></span>
                                System Live
                            </div>
                            <button
                                onClick={() => setShowNotifications(!showNotifications)}
                                className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-surface-dark rounded-lg transition-colors relative"
                            >
                                <Bell className="size-5" />
                                {notifications.some(n => !n.read) && (
                                    <span className="absolute top-2 right-2.5 size-2 bg-red-500 rounded-full border-2 border-white dark:border-background-dark"></span>
                                )}
                            </button>

                            {/* Notifications Dropdown */}
                            {showNotifications && (
                                <div className="absolute top-12 right-0 w-80 bg-white dark:bg-surface-dark rounded-xl shadow-xl border border-slate-200 dark:border-border-dark z-50 overflow-hidden animate-fade-in-up">
                                    <div className="p-3 border-b border-slate-200 dark:border-border-dark flex justify-between items-center">
                                        <h3 className="font-semibold text-sm">Notifications</h3>
                                        <button onClick={() => setShowNotifications(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                                            <X size={16} />
                                        </button>
                                    </div>
                                    <div className="max-h-64 overflow-y-auto">
                                        {notifications.length === 0 ? (
                                            <div className="p-4 text-center text-sm text-slate-500">No new notifications</div>
                                        ) : (
                                            notifications.map(notification => (
                                                <div key={notification.id} className={`p-3 border-b border-slate-100 dark:border-border-dark/50 hover:bg-slate-50 dark:hover:bg-background-dark/50 transition-colors ${!notification.read ? 'bg-blue-50/50 dark:bg-blue-900/10' : ''}`}>
                                                    <div className="flex justify-between items-start mb-1">
                                                        <span className={`text-xs font-bold ${!notification.read ? 'text-primary' : 'text-slate-700 dark:text-slate-300'}`}>{notification.title}</span>
                                                        <span className="text-[10px] text-slate-400">{notification.time}</span>
                                                    </div>
                                                    <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">{notification.message}</p>
                                                    {!notification.read && (
                                                        <button onClick={() => markAsRead(notification.id)} className="mt-2 text-[10px] text-primary font-medium hover:underline flex items-center gap-1">
                                                            <Check size={12} /> Mark as read
                                                        </button>
                                                    )}
                                                </div>
                                            ))
                                        )}
                                    </div>
                                    {notifications.length > 0 && (
                                        <button onClick={() => setNotifications([])} className="w-full p-2 text-xs text-center text-slate-500 hover:bg-slate-50 dark:hover:bg-background-dark/50 transition-colors border-t border-slate-200 dark:border-border-dark">
                                            Clear all
                                        </button>
                                    )}
                                </div>
                            )}

                            <div className="h-8 w-px bg-slate-200 dark:border-border-dark mx-2"></div>
                            <button
                                onClick={() => setActiveSection('settings')}
                                className={`flex items-center gap-2 p-1 pr-3 hover:bg-slate-100 dark:hover:bg-surface-dark rounded-lg transition-colors ${activeSection === 'settings' ? 'bg-slate-100 dark:bg-surface-dark' : ''}`}
                            >
                                <div className="size-8 bg-primary/20 text-primary rounded-full flex items-center justify-center">
                                    <span className="material-symbols-outlined text-xl">admin_panel_settings</span>
                                </div>
                                <span className="text-sm font-medium dark:text-slate-100">Super Admin</span>
                            </button>
                        </div>
                    </header>
                    <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
                        {activeSection === 'timetable' ? (
                            <Timetable />
                        ) : activeSection === 'performance' ? (
                            <StudentPerformance />
                        ) : activeSection === 'leaves' ? (
                            <LeaveApprovals role="Dean" />
                        ) : activeSection === 'settings' || activeSection === 'profile' ? (
                            <ProfileSettings />

                        ) : activeSection === 'ai-assistant' ? (
                            <div className="h-full w-full rounded-2xl overflow-hidden border border-slate-200 dark:border-border-dark shadow-sm">
                                <AIAssistant />
                            </div>
                        ) : (
                            <>
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                                    <div className="bg-gradient-to-br from-primary/20 to-surface-dark p-8 rounded-2xl border border-primary/30 shadow-xl relative overflow-hidden group">
                                        <div className="absolute top-0 right-0 p-8 text-primary/10">
                                            <span className="material-symbols-outlined text-9xl">insights</span>
                                        </div>
                                        <div className="relative z-10">
                                            <div className="flex items-center gap-3 mb-4">
                                                <span className="material-symbols-outlined text-primary">show_chart</span>
                                                <h3 className="text-xl font-bold dark:text-white">Overall College Performance</h3>
                                            </div>
                                            <div className="flex items-baseline gap-4 mb-6">
                                                <h4 className="text-5xl font-black dark:text-white">--%</h4>
                                                <span className="text-emerald-500 flex items-center gap-1 font-bold">
                                                    Pending
                                                </span>
                                            </div>
                                            <div className="space-y-4 max-w-sm">
                                                <div className="flex justify-between text-sm">
                                                    <span className="text-slate-400">Academic Excellence</span>
                                                    <span className="font-bold dark:text-white">--%</span>
                                                </div>
                                                <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                                                    <div className="h-full bg-primary" style={{ width: '0%' }}></div>
                                                </div>
                                                <div className="flex justify-between text-sm">
                                                    <span className="text-slate-400">Research & Innovation</span>
                                                    <span className="font-bold dark:text-white">--%</span>
                                                </div>
                                                <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                                                    <div className="h-full bg-emerald-500" style={{ width: '0%' }}></div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="bg-white dark:bg-surface-dark p-8 rounded-2xl border border-slate-200 dark:border-border-dark shadow-xl">
                                        <div className="flex justify-between items-start mb-6">
                                            <div className="flex items-center gap-3">
                                                <span className="material-symbols-outlined text-amber-500">how_to_reg</span>
                                                <h3 className="text-xl font-bold dark:text-white">Staff Attendance</h3>
                                            </div>
                                            <div className="px-3 py-1 bg-amber-500/10 text-amber-500 text-xs font-bold rounded-full">Real-time Data</div>
                                        </div>
                                        <div className="grid grid-cols-2 gap-8">
                                            <div>
                                                <p className="text-slate-400 text-sm mb-1">Teaching Staff</p>
                                                <h4 className="text-3xl font-bold dark:text-white">--/--</h4>
                                                <p className="text-xs text-slate-500 font-bold mt-2">--% Presence</p>
                                            </div>
                                            <div className="border-l border-border-dark pl-8">
                                                <p className="text-slate-400 text-sm mb-1">Non-Teaching</p>
                                                <h4 className="text-3xl font-bold dark:text-white">--/--</h4>
                                                <p className="text-xs text-slate-500 font-bold mt-2">--% Presence</p>
                                            </div>
                                        </div>
                                        <div className="mt-8 flex gap-2">
                                            <div className="h-1 flex-1 bg-emerald-500 rounded-full"></div>
                                            <div className="h-1 flex-1 bg-emerald-500 rounded-full"></div>
                                            <div className="h-1 flex-1 bg-emerald-500 rounded-full"></div>
                                            <div className="h-1 flex-1 bg-emerald-500 rounded-full"></div>
                                            <div className="h-1 flex-1 bg-amber-500 rounded-full"></div>
                                            <div className="h-1 flex-1 bg-slate-700 rounded-full"></div>
                                        </div>
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                                    <div className="xl:col-span-2 space-y-6">
                                        <div className="bg-white dark:bg-surface-dark rounded-xl border border-slate-200 dark:border-border-dark overflow-hidden">
                                            <div className="p-6 border-b border-slate-200 dark:border-border-dark flex justify-between items-center">
                                                <div>
                                                    <h3 className="text-lg font-bold dark:text-white">Time Table Management</h3>
                                                    <p className="text-xs text-slate-400">Centralized Oversight & Conflict Resolution</p>
                                                </div>
                                                <div className="flex gap-2">
                                                    <button className="px-4 py-2 bg-primary text-white text-xs font-bold rounded-lg hover:bg-primary/90 transition-all flex items-center gap-2">
                                                        <span className="material-symbols-outlined text-sm">edit</span>
                                                        Edit Master
                                                    </button>
                                                    <button className="px-4 py-2 bg-slate-700 text-white text-xs font-bold rounded-lg hover:bg-slate-600 transition-all">
                                                        Update Permissions
                                                    </button>
                                                </div>
                                            </div>
                                            <div className="overflow-x-auto">
                                                <table className="w-full text-left">
                                                    <thead>
                                                        <tr className="bg-slate-50 dark:bg-background-dark/50 text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wider">
                                                            <th className="px-6 py-4 font-bold">Department</th>
                                                            <th className="px-6 py-4 font-bold">Status</th>
                                                            <th className="px-6 py-4 font-bold">Last Updated</th>
                                                            <th className="px-6 py-4 font-bold">Conflict Check</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody className="divide-y divide-slate-100 dark:divide-border-dark">
                                                        <tr className="hover:bg-slate-50/50 dark:hover:bg-background-dark/30 transition-colors">
                                                            <td className="px-6 py-4">
                                                                <span className="text-sm font-semibold dark:text-white">Computer Science (CSE)</span>
                                                            </td>
                                                            <td className="px-6 py-4">
                                                                <span className="px-2 py-1 bg-emerald-500/10 text-emerald-500 text-[10px] font-bold rounded">FINALIZED</span>
                                                            </td>
                                                            <td className="px-6 py-4 text-sm text-slate-400">Oct 24, 2023 • 10:20 AM</td>
                                                            <td className="px-6 py-4">
                                                                <span className="flex items-center gap-1 text-emerald-500 text-sm font-bold">
                                                                    <span className="material-symbols-outlined text-sm">check_circle</span> 0 Conflicts
                                                                </span>
                                                            </td>
                                                        </tr>
                                                        <tr className="hover:bg-slate-50/50 dark:hover:bg-background-dark/30 transition-colors">
                                                            <td className="px-6 py-4">
                                                                <span className="text-sm font-semibold dark:text-white">Electrical Engineering (EE)</span>
                                                            </td>
                                                            <td className="px-6 py-4">
                                                                <span className="px-2 py-1 bg-amber-500/10 text-amber-500 text-[10px] font-bold rounded">IN REVIEW</span>
                                                            </td>
                                                            <td className="px-6 py-4 text-sm text-slate-400">Oct 23, 2023 • 04:15 PM</td>
                                                            <td className="px-6 py-4">
                                                                <span className="flex items-center gap-1 text-amber-500 text-sm font-bold">
                                                                    <span className="material-symbols-outlined text-sm">warning</span> 2 Conflicts
                                                                </span>
                                                            </td>
                                                        </tr>
                                                        <tr className="hover:bg-slate-50/50 dark:hover:bg-background-dark/30 transition-colors">
                                                            <td className="px-6 py-4">
                                                                <span className="text-sm font-semibold dark:text-white">Mechanical Engineering (ME)</span>
                                                            </td>
                                                            <td className="px-6 py-4">
                                                                <span className="px-2 py-1 bg-rose-500/10 text-rose-500 text-[10px] font-bold rounded">PENDING</span>
                                                            </td>
                                                            <td className="px-6 py-4 text-sm text-slate-400">Oct 20, 2023 • 09:00 AM</td>
                                                            <td className="px-6 py-4">
                                                                <span className="flex items-center gap-1 text-slate-500 text-sm">
                                                                    <span className="material-symbols-outlined text-sm">hourglass_empty</span> Not Started
                                                                </span>
                                                            </td>
                                                        </tr>
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="bg-white dark:bg-surface-dark p-6 rounded-xl border border-slate-200 dark:border-border-dark">
                                                <h4 className="text-sm font-bold mb-4 uppercase text-slate-400 tracking-wider">Placement Conversion Rate</h4>
                                                <div className="flex items-end gap-2 h-24">
                                                    <div className="w-full bg-primary/20 rounded-t h-[60%] hover:bg-primary transition-all"></div>
                                                    <div className="w-full bg-primary/20 rounded-t h-[75%] hover:bg-primary transition-all"></div>
                                                    <div className="w-full bg-primary rounded-t h-[90%] transition-all"></div>
                                                    <div className="w-full bg-primary/20 rounded-t h-[65%] hover:bg-primary transition-all"></div>
                                                    <div className="w-full bg-primary/20 rounded-t h-[80%] hover:bg-primary transition-all"></div>
                                                </div>
                                                <div className="flex justify-between mt-2 text-[10px] font-bold text-slate-500">
                                                    <span>2019</span><span>2020</span><span>2021</span><span>2022</span><span>2023</span>
                                                </div>
                                            </div>
                                            <div className="bg-white dark:bg-surface-dark p-6 rounded-xl border border-slate-200 dark:border-border-dark">
                                                <h4 className="text-sm font-bold mb-4 uppercase text-slate-400 tracking-wider">Research Publications</h4>
                                                <div className="flex items-center gap-4">
                                                    <div className="size-20 rounded-full border-8 border-primary border-t-transparent animate-spin-slow flex items-center justify-center">
                                                        <span className="text-xs font-bold text-primary">124</span>
                                                    </div>
                                                    <div>
                                                        <p className="text-xs text-slate-400">Total Scopus Indexed</p>
                                                        <p className="text-xl font-bold dark:text-white">+18% vs Last Year</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="space-y-6">
                                        <div className="bg-white dark:bg-surface-dark p-6 rounded-xl border border-slate-200 dark:border-border-dark shadow-sm h-full flex flex-col">
                                            <div className="flex items-center justify-between mb-6">
                                                <h3 className="text-lg font-bold dark:text-white">Communication Hub</h3>
                                                <button className="p-2 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-all">
                                                    <span className="material-symbols-outlined">add_comment</span>
                                                </button>
                                            </div>
                                            <div className="mb-6 p-4 bg-slate-100 dark:bg-background-dark/50 rounded-lg border border-border-dark/50">
                                                <p className="text-xs font-bold text-slate-400 uppercase mb-3">Create Institutional Group</p>
                                                <input className="w-full bg-white dark:bg-surface-dark border-border-dark rounded-md text-sm mb-3 focus:ring-1 focus:ring-primary dark:text-white" placeholder="Group Name..." type="text" />
                                                <div className="flex flex-wrap gap-2 mb-4">
                                                    <button className="px-2 py-1 bg-blue-500/10 text-blue-500 text-[10px] font-bold rounded-full border border-blue-500/30 flex items-center gap-1">
                                                        <span className="material-symbols-outlined text-[10px]">add</span> Deans
                                                    </button>
                                                    <button className="px-2 py-1 bg-purple-500/10 text-purple-500 text-[10px] font-bold rounded-full border border-purple-500/30 flex items-center gap-1">
                                                        <span className="material-symbols-outlined text-[10px]">add</span> HODs
                                                    </button>
                                                    <button className="px-2 py-1 bg-emerald-500/10 text-emerald-500 text-[10px] font-bold rounded-full border border-emerald-500/30 flex items-center gap-1">
                                                        <span className="material-symbols-outlined text-[10px]">add</span> Students
                                                    </button>
                                                </div>
                                                <button
                                                    className="w-full py-2 bg-primary text-white text-xs font-bold rounded shadow-lg hover:shadow-primary/20 transition-all"
                                                >
                                                    Launch Communication Group
                                                </button>
                                            </div>
                                            <div className="flex-1 space-y-4 overflow-y-auto custom-scrollbar pr-2">
                                                <p className="text-xs font-bold text-slate-400 uppercase">Active Directives</p>
                                                <div className="p-3 border border-border-dark rounded-lg hover:bg-slate-50 dark:hover:bg-background-dark/30 cursor-pointer">
                                                    <div className="flex items-center gap-3 mb-2">
                                                        <div className="size-2 bg-red-500 rounded-full"></div>
                                                        <span className="text-xs font-bold text-red-500 uppercase">Urgent</span>
                                                        <span className="text-[10px] text-slate-500 ml-auto">2m ago</span>
                                                    </div>
                                                    <p className="text-sm font-semibold dark:text-white">Annual Budget Submission</p>
                                                    <p className="text-xs text-slate-400 mt-1">All Deans must submit the department budgets by friday.</p>
                                                </div>
                                                <div className="p-3 border border-border-dark rounded-lg hover:bg-slate-50 dark:hover:bg-background-dark/30 cursor-pointer">
                                                    <div className="flex items-center gap-3 mb-2">
                                                        <div className="size-2 bg-blue-500 rounded-full"></div>
                                                        <span className="text-xs font-bold text-blue-500 uppercase">Policy</span>
                                                        <span className="text-[10px] text-slate-500 ml-auto">4h ago</span>
                                                    </div>
                                                    <p className="text-sm font-semibold dark:text-white">NAAC Peer Team Visit</p>
                                                    <p className="text-xs text-slate-400 mt-1">Institutional readiness protocols have been updated.</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default DeanDashboard;
