import React, { useState } from 'react';

const MessagingHub = ({ userRole = 'Student' }) => {
    const [selectedChat, setSelectedChat] = useState(0);
    const [isGroupModalOpen, setIsGroupModalOpen] = useState(false);

    // Check if user has admin privileges
    const isAdmin = ['Principal', 'Dean', 'HOD'].some(role => userRole.includes(role));

    const chats = [
        { id: 1, name: 'Dept. of CSE Faculty', time: '10:45 AM', message: 'Dr. Sharma: Please review the semester...', type: 'faculty', unread: 0 },
        { id: 2, name: 'Principal-HOD-Dean', time: 'Yesterday', message: 'Principal: Emergency meeting in block A...', type: 'admin', unread: 0 },
        { id: 3, name: '3rd Year Students', time: 'Monday', message: "Student Rep: Sir, what's the lab timing?", type: 'student', unread: 12 },
        { id: 4, name: 'Lab Staff Committee', time: 'Oct 12', message: 'Inventory updated for Oct...', type: 'staff', unread: 0 },
    ];

    const messages = [
        { id: 1, sender: 'Dr. Sharma', text: 'Please review the semester lesson plans by EOD.', time: '10:45 AM', isMe: false },
        { id: 2, sender: 'You', text: 'Sure, I will submit mine by 4 PM.', time: '10:46 AM', isMe: true },
        { id: 3, sender: 'Prof. Das', text: 'Is the format same as last year?', time: '10:50 AM', isMe: false },
    ];

    return (
        <div className="flex h-full w-full bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display overflow-hidden rounded-xl border border-slate-200 dark:border-border-dark shadow-sm">
            {/* Chat List */}
            <div className="w-80 border-r border-slate-200 dark:border-border-dark flex flex-col bg-white dark:bg-background-dark/50 flex-shrink-0">
                <div className="p-4 border-b border-slate-200 dark:border-border-dark">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-bold dark:text-white">Chats</h2>
                        <div className="flex gap-1">
                            {isAdmin && (
                                <button
                                    onClick={() => setIsGroupModalOpen(true)}
                                    className="p-2 hover:bg-slate-100 dark:hover:bg-surface-dark rounded-full text-slate-500 dark:text-slate-400 transition-colors"
                                    title="Create Group"
                                >
                                    <span className="material-symbols-outlined">group_add</span>
                                </button>
                            )}
                            <button className="p-2 hover:bg-slate-100 dark:hover:bg-surface-dark rounded-full text-slate-500 dark:text-slate-400 transition-colors">
                                <span className="material-symbols-outlined">more_vert</span>
                            </button>
                        </div>
                    </div>
                    <div className="relative">
                        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">search</span>
                        <input
                            className="w-full bg-slate-100 dark:bg-surface-dark border-none rounded-lg py-2 pl-9 pr-4 text-sm focus:ring-1 focus:ring-primary placeholder-slate-400 text-slate-900 dark:text-slate-200"
                            placeholder="Search groups..."
                            type="text"
                        />
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto custom-scrollbar">
                    {chats.map((chat) => (
                        <div
                            key={chat.id}
                            onClick={() => setSelectedChat(chat.id)}
                            className={`p-4 flex items-center gap-3 cursor-pointer transition-colors border-l-4 ${selectedChat === chat.id
                                    ? 'bg-primary/5 dark:bg-surface-dark border-primary'
                                    : 'hover:bg-slate-50 dark:hover:bg-surface-dark border-transparent'
                                }`}
                        >
                            <div className={`size-12 rounded-full flex items-center justify-center shrink-0 ${chat.type === 'faculty' ? 'bg-primary/20 text-primary' :
                                    chat.type === 'admin' ? 'bg-purple-500/20 text-purple-500' :
                                        chat.type === 'student' ? 'bg-amber-500/20 text-amber-500' :
                                            'bg-emerald-500/20 text-emerald-500'
                                }`}>
                                <span className="material-symbols-outlined">
                                    {chat.type === 'faculty' ? 'engineering' :
                                        chat.type === 'admin' ? 'policy' :
                                            chat.type === 'student' ? 'groups_3' : 'science'}
                                </span>
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-center mb-0.5">
                                    <h3 className="text-sm font-bold truncate dark:text-white">{chat.name}</h3>
                                    <span className="text-[10px] text-slate-500">{chat.time}</span>
                                </div>
                                <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{chat.message}</p>
                            </div>
                            {chat.unread > 0 && (
                                <div className="size-5 bg-primary rounded-full flex items-center justify-center text-[10px] font-bold text-white shrink-0">
                                    {chat.unread}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 flex flex-col bg-slate-50 dark:bg-[#0b121f] min-w-0 relative">
                <div className="h-16 flex-shrink-0 border-b border-slate-200 dark:border-border-dark px-6 flex items-center justify-between bg-white/80 dark:bg-background-dark/80 backdrop-blur-md sticky top-0 z-10 w-full">
                    <div className="flex items-center gap-3">
                        <div className="size-10 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
                            <span className="material-symbols-outlined">engineering</span>
                        </div>
                        <div>
                            <h2 className="text-sm font-bold dark:text-white">Dept. of CSE Faculty</h2>
                            <p className="text-[10px] text-emerald-500 font-medium">42 Members • 12 Online</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        {isAdmin && (
                            <button className="p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-surface-dark rounded-full transition-colors" title="Add Members">
                                <span className="material-symbols-outlined">person_add</span>
                            </button>
                        )}
                        <button className="p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-surface-dark rounded-full transition-colors">
                            <span className="material-symbols-outlined">videocam</span>
                        </button>
                        <button className="p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-surface-dark rounded-full transition-colors">
                            <span className="material-symbols-outlined">search</span>
                        </button>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar bg-slate-50 dark:bg-[#0b121f]">
                    {messages.map((msg) => (
                        <div key={msg.id} className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'}`}>
                            {!msg.isMe && (
                                <div className="size-8 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs font-bold mr-2 shrink-0">
                                    {msg.sender.charAt(0)}
                                </div>
                            )}
                            <div className={`max-w-[70%] rounded-2xl p-3 text-sm shadow-sm ${msg.isMe
                                    ? 'bg-primary text-white rounded-tr-none'
                                    : 'bg-white dark:bg-surface-dark text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-border-dark rounded-tl-none'
                                }`}>
                                {!msg.isMe && <p className="text-[10px] font-bold text-primary dark:text-accent-neon mb-1">{msg.sender}</p>}
                                <p>{msg.text}</p>
                                <p className={`text-[10px] mt-1 text-right ${msg.isMe ? 'text-primary-100' : 'text-slate-400'}`}>{msg.time}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="p-4 bg-white dark:bg-surface-dark border-t border-slate-200 dark:border-border-dark">
                    <div className="flex items-end gap-3 bg-slate-100 dark:bg-background-dark border border-slate-200 dark:border-border-dark rounded-xl p-2">
                        <button className="p-2 text-slate-400 hover:text-primary transition-colors">
                            <span className="material-symbols-outlined">add_circle</span>
                        </button>
                        <textarea
                            placeholder="Type a message..."
                            className="flex-1 bg-transparent border-none focus:ring-0 text-slate-900 dark:text-white placeholder-slate-400 resize-none max-h-32 py-2 text-sm"
                            rows="1"
                            style={{ minHeight: '40px' }}
                        />
                        <button className="p-2 text-slate-400 hover:text-primary transition-colors">
                            <span className="material-symbols-outlined">mic</span>
                        </button>
                        <button className="p-2 bg-primary text-white rounded-lg shadow-sm hover:bg-primary/90 transition-all">
                            <span className="material-symbols-outlined">send</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Create Group Modal */}
            {isGroupModalOpen && (
                <div className="absolute inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
                    <div className="bg-white dark:bg-surface-dark w-full max-w-md rounded-2xl shadow-2xl border border-slate-200 dark:border-border-dark overflow-hidden animation-scale-in">
                        <div className="p-4 border-b border-slate-200 dark:border-border-dark flex justify-between items-center">
                            <h3 className="font-bold text-lg dark:text-white">Create New Group</h3>
                            <button onClick={() => setIsGroupModalOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                                <span className="material-symbols-outlined">close</span>
                            </button>
                        </div>
                        <div className="p-6 space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">Group Name</label>
                                <input className="w-full bg-slate-100 dark:bg-background-dark border-none rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-primary dark:text-white" placeholder="e.g., Faculty Senate 2024" />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-2">Add Participants</label>
                                <div className="space-y-2 max-h-40 overflow-y-auto custom-scrollbar">
                                    {['Dr. S. K. Pradhan (Dean)', 'Prof. R. Sahu (HOD)', 'All Faculty (CSE)', 'All Students (3rd Year)'].map((p, i) => (
                                        <label key={i} className="flex items-center gap-3 p-2 hover:bg-slate-50 dark:hover:bg-background-dark/50 rounded-lg cursor-pointer">
                                            <input type="checkbox" className="rounded text-primary focus:ring-primary bg-slate-200 dark:bg-border-dark border-transparent" />
                                            <span className="text-sm dark:text-slate-200">{p}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>
                        <div className="p-4 border-t border-slate-200 dark:border-border-dark bg-slate-50 dark:bg-background-dark/50 flex justify-end gap-3">
                            <button onClick={() => setIsGroupModalOpen(false)} className="px-4 py-2 text-sm font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-border-dark rounded-lg transition-colors">Cancel</button>
                            <button onClick={() => setIsGroupModalOpen(false)} className="px-4 py-2 text-sm font-bold text-white bg-primary hover:bg-primary/90 rounded-lg transition-colors shadow-lg shadow-primary/20">Create Group</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MessagingHub;
