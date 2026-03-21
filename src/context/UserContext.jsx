import React, { createContext, useState, useContext } from 'react';

const UserContext = createContext();

const emptyUser = {
    id: null,
    name: '',
    role: '',
    email: '',
    assignedRole: '',
    department: '',
    semester: '',
    teachingAssignments: [],
    phone: '',
    bio: '',
    profileImage: '',
    regdNo: '',
    accessInfo: {
        tier: '',
        canEditTimetable: false
    }
};

export const UserProvider = ({ children }) => {
    const [user, setUser] = useState(emptyUser);

    const login = (userData) => {
        const canEdit = userData.assignedRole === 'TimeTable Management' || userData.role === 'TimeTable Management';

        setUser({
            id: userData.id || null,
            name: userData.name || '',
            role: userData.role || '',
            email: userData.email || '',
            assignedRole: userData.assignedRole || '',
            department: userData.department || '',
            semester: userData.semester || '',
            teachingAssignments: userData.teachingAssignments || [],
            phone: userData.phone || '',
            bio: userData.bio || '',
            profileImage: userData.profileImage || '',
            regdNo: userData.regdNo || '',
            accessInfo: {
                tier: userData.tier || userData.role,
                canEditTimetable: canEdit
            }
        });
    };

    const updateUser = (newDetails) => {
        setUser((prev) => ({ ...prev, ...newDetails }));
    };

    const logout = () => {
        setUser(emptyUser);
        localStorage.removeItem('token');
    };

    return (
        <UserContext.Provider value={{ user, updateUser, login, logout }}>
            {children}
        </UserContext.Provider>
    );
};

export const useUser = () => useContext(UserContext);
