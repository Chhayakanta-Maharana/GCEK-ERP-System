import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { ModalProvider } from './context/ModalContext';
import { UserProvider } from './context/UserContext';
import Home from './pages/Home';
import Login from './pages/Login';
import HODDashboard from './pages/HODDashboard';
import SignIn from './pages/SignIn';
import OAuthSuccess from './pages/OAuthSuccess';

import StudentDashboard from './pages/StudentDashboard';

import PrincipalDashboard from './pages/PrincipalDashboard';
import DeanDashboard from './pages/DeanDashboard';
import MessagingHub from './pages/MessagingHub';
import FacultyDashboard from './pages/FacultyDashboard';
import RegistrarDashboard from './pages/RegistrarDashboard';
import TermsAndConditions from './pages/TermsAndConditions';
import NotFound from './pages/NotFound';

function App() {
  return (
    <Router>
      <ThemeProvider>
        <ModalProvider>
          <UserProvider>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signin" element={<SignIn />} />
              <Route path="/oauth-success" element={<OAuthSuccess />} />
              <Route path="/hod" element={<HODDashboard />} />
              <Route path="/student" element={<StudentDashboard />} />
              <Route path="/faculty" element={<FacultyDashboard />} />
              <Route path="/principal" element={<PrincipalDashboard />} />
              <Route path="/dean" element={<DeanDashboard />} />
              <Route path="/registrar" element={<RegistrarDashboard />} />
              <Route path="/messages" element={<MessagingHub />} />
              <Route path="/terms" element={<TermsAndConditions />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </UserProvider>
        </ModalProvider>
      </ThemeProvider>
    </Router>
  );
}

export default App;
