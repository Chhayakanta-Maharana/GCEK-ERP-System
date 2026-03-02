import React, { createContext, useState, useContext } from 'react';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const [user, setUser] = useState({
        id: null,
        name: 'Sandeep Kumar',
        role: 'B.Tech, CSE',
        semester: '6th Semester',
        department: 'Computer Science & Engineering',
        email: 'sandeep.k@gcek.ac.in',
        phone: '+91 98765 43210',
        bio: 'Aspiring Software Engineer | Tech Enthusiast',
        teachingAssignments: [],
        profileImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA72mIiUi8Kuy-TGJSnozxpAbOJBI_RQJLU0Ee8hefgRxkM0jdBjoUekPcXfAQ4fiaWpiZJDm1NekyUXmouJiykqw7GI_sU4mh24DuYGafli2RXnWmb55D9KKkrFj3y422Bz_Y-DZsbGeMp0X-hUN-knoT2SXfn275TYussvYYv1WBks4PFPZPgHoPmyoeLAdu8wJCSGSnwfTV5Ob3Qi6G0H_EQ1nzFzJ7Bv2QAloIYiUPUHGSGBmXfncJoWdUIQl1i6hpOpWeZtAE',
        accessInfo: {
            tier: 'Student Portal', // Default
            canEditTimetable: false
        }
    });

    const login = (userData) => {
        let canEdit = false;
        if (['Hod Portal', 'Dean Portal', 'Principal Portal'].includes(userData.tier || userData.role)) {
            // HOD can potentially edit or view
            // Requirement specifies HOD only views, let's keep canEdit false unless TimeTable Management
        }
        if (userData.assignedRole === 'TimeTable Management' || userData.role === 'TimeTable Management') {
            canEdit = true;
        }

        setUser(prev => ({
            ...prev,
            id: userData.id || prev.id,
            name: userData.name || prev.name,
            role: userData.role || prev.role,
            assignedRole: userData.assignedRole,
            department: userData.department,
            teachingAssignments: userData.teachingAssignments || [],
            accessInfo: {
                tier: userData.tier || userData.role,
                canEditTimetable: canEdit
            }
        }));
    };

    const updateUser = (newDetails) => {
        setUser((prev) => ({ ...prev, ...newDetails }));
    };

    return (
        <UserContext.Provider value={{ user, updateUser, login }}>
            {children}
        </UserContext.Provider>
    );
};

export const useUser = () => useContext(UserContext);
