import React, { useState, useEffect } from 'react';
import { useUser } from '../context/UserContext';

const ProfileSettings = () => {
    const { user, updateUser } = useUser();
    const [formData, setFormData] = useState(user);
    const [isEditing, setIsEditing] = useState(false);
    const [message, setMessage] = useState('');

    const isStudent = user?.accessInfo?.tier === 'Student Portal';

    useEffect(() => {
        setFormData(user);
    }, [user]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        updateUser(formData);
        setIsEditing(false);
        setMessage('Profile updated successfully!');
        setTimeout(() => setMessage(''), 3000);
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6 animate-fade-in-up">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white">My Profile</h2>
                    <p className="text-slate-500 dark:text-slate-400">Manage your personal information and account settings.</p>
                </div>
                {!isEditing && (
                    <button
                        onClick={() => setIsEditing(true)}
                        className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors flex items-center gap-2"
                    >
                        <span className="material-symbols-outlined text-sm">edit</span>
                        Edit Profile
                    </button>
                )}
            </div>

            {message && (
                <div className="p-4 bg-emerald-50 dark:bg-emerald-900/10 text-emerald-600 dark:text-emerald-400 rounded-lg flex items-center gap-2 border border-emerald-200 dark:border-emerald-800">
                    <span className="material-symbols-outlined">check_circle</span>
                    {message}
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Profile Card */}
                <div className="lg:col-span-1">
                    <div className="bg-white dark:bg-surface-dark rounded-xl border border-slate-200 dark:border-border-dark p-6 flex flex-col items-center text-center">
                        <div className="relative group">
                            <div className="size-32 rounded-full overflow-hidden border-4 border-slate-100 dark:border-border-dark/50">
                                <img src={formData.profileImage} alt="Profile" className="w-full h-full object-cover" />
                            </div>
                            {isEditing && (
                                <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                                    <span className="material-symbols-outlined text-white">camera_alt</span>
                                </div>
                            )}
                        </div>
                        <h3 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">{user.name}</h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400">{user.role}</p>

                        <div className="mt-6 w-full space-y-3">
                            <div className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-background-dark/50 rounded-lg text-left">
                                <span className="material-symbols-outlined text-slate-400">school</span>
                                <div>
                                    <p className="text-xs text-slate-500">Department</p>
                                    <p className="text-sm font-semibold dark:text-slate-200">{user.department}</p>
                                </div>
                            </div>
                            {isStudent && (
                                <div className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-background-dark/50 rounded-lg text-left">
                                    <span className="material-symbols-outlined text-slate-400">history_edu</span>
                                    <div>
                                        <p className="text-xs text-slate-500">Semester</p>
                                        <p className="text-sm font-semibold dark:text-slate-200">{user.semester}</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Edit Form */}
                <div className="lg:col-span-2">
                    <form onSubmit={handleSubmit} className="bg-white dark:bg-surface-dark rounded-xl border border-slate-200 dark:border-border-dark p-6 space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                    className="w-full px-4 py-2 rounded-lg bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-border-dark focus:ring-2 focus:ring-primary/50 outline-none transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Role / Designation</label>
                                <input
                                    type="text"
                                    name="role"
                                    value={formData.role}
                                    onChange={handleChange}
                                    disabled={!isEditing} // Typically readonly, but allowed here for demo
                                    className="w-full px-4 py-2 rounded-lg bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-border-dark focus:ring-2 focus:ring-primary/50 outline-none transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                    className="w-full px-4 py-2 rounded-lg bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-border-dark focus:ring-2 focus:ring-primary/50 outline-none transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Phone Number</label>
                                <input
                                    type="text"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                    className="w-full px-4 py-2 rounded-lg bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-border-dark focus:ring-2 focus:ring-primary/50 outline-none transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Department</label>
                                <select
                                    name="department"
                                    value={formData.department}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                    className="w-full px-4 py-2 rounded-lg bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-border-dark focus:ring-2 focus:ring-primary/50 outline-none transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                                >
                                    <option>Computer Science & Engineering</option>
                                    <option>Mechanical Engineering</option>
                                    <option>Electrical Engineering</option>
                                    <option>Civil Engineering</option>
                                    <option>Mining Engineering</option>
                                </select>
                            </div>
                            {isStudent && (
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Semester</label>
                                    <select
                                        name="semester"
                                        value={formData.semester}
                                        onChange={handleChange}
                                        disabled={!isEditing}
                                        className="w-full px-4 py-2 rounded-lg bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-border-dark focus:ring-2 focus:ring-primary/50 outline-none transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                                    >
                                        <option>1st Semester</option>
                                        <option>2nd Semester</option>
                                        <option>3rd Semester</option>
                                        <option>4th Semester</option>
                                        <option>5th Semester</option>
                                        <option>6th Semester</option>
                                        <option>7th Semester</option>
                                        <option>8th Semester</option>
                                    </select>
                                </div>
                            )}
                            <div className="col-span-1 md:col-span-2 space-y-2">
                                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Profile Image URL</label>
                                <input
                                    type="text"
                                    name="profileImage"
                                    value={formData.profileImage}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                    placeholder="https://..."
                                    className="w-full px-4 py-2 rounded-lg bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-border-dark focus:ring-2 focus:ring-primary/50 outline-none transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                                />
                            </div>
                            <div className="col-span-1 md:col-span-2 space-y-2">
                                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Bio</label>
                                <textarea
                                    name="bio"
                                    value={formData.bio}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                    rows="3"
                                    className="w-full px-4 py-2 rounded-lg bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-border-dark focus:ring-2 focus:ring-primary/50 outline-none transition-all disabled:opacity-60 disabled:cursor-not-allowed resize-none"
                                />
                            </div>
                        </div>

                        {isEditing && (
                            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-border-dark">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setIsEditing(false);
                                        setFormData(user); // Reset changes
                                    }}
                                    className="px-6 py-2 text-slate-600 dark:text-slate-400 font-medium hover:bg-slate-100 dark:hover:bg-background-dark rounded-lg transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-6 py-2 bg-primary text-white font-medium rounded-lg shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all hover:translate-y-[-1px]"
                                >
                                    Save Changes
                                </button>
                            </div>
                        )}
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ProfileSettings;
