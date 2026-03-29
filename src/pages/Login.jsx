import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Eye, EyeOff, AlertCircle } from 'lucide-react';
import { useUser } from '../context/UserContext';
import axios from "axios";
const Login = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const restrictedTier = location.state?.tier;

    const [accessTier, setAccessTier] = useState(restrictedTier || 'Dean Portal');
    const [department, setDepartment] = useState('CSE'); // Default department
    const [semester, setSemester] = useState('1'); // Default semester
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');

    // View State
    const [viewMode, setViewMode] = useState('login'); // 'login', 'login-otp', 'forgot-password', 'reset-password', 'quick-login', 'quick-login-otp'
    const [loginTab, setLoginTab] = useState('email'); // 'email' | 'quick'
    const [otp, setOtp] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [successMsg, setSuccessMsg] = useState('');

    // Quick Login (Student/Faculty OTP) state
    const [quickId, setQuickId] = useState('');
    const [quickEmail, setQuickEmail] = useState('');
    const [quickType, setQuickType] = useState('Student'); // 'Student' | 'Faculty'
    const [quickOtp, setQuickOtp] = useState('');
    const [quickLoading, setQuickLoading] = useState(false);

    useEffect(() => {
        if (restrictedTier) {
            setAccessTier(restrictedTier);
        }
    }, [restrictedTier]);

    const { login } = useUser();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccessMsg('');

        try {
            // convert dropdown value to backend role format
            const roleMap = {
                "Student Portal": "Student",
                "Faculty Portal": "Faculty",
                "Dean Portal": "Dean",
                "Hod Portal": "HOD",
                "Principal Portal": "Principal",
                };

            const backendRole = roleMap[accessTier];

            const response = await axios.post(
                "http://localhost:5000/api/auth/login",
                {
                    email,
                    password,
                    role: backendRole,
                    department: (backendRole === 'Faculty' || backendRole === 'HOD' || backendRole === 'Student') ? department : undefined,
                    semester: backendRole === 'Student' ? semester : undefined
                }
            );

            if (response.data.requireOtp) {
                setSuccessMsg("OTP sent to your email!");
                setViewMode('login-otp');
            }
        } catch (error) {
            setError(
                error.response?.data?.message || "Login failed"
            );
        }
    };

    const handleVerifyOtp = async (e) => {
        e.preventDefault();
        setError('');
        setSuccessMsg('');

        try {
            const response = await axios.post(
                "http://localhost:5000/api/auth/verify-otp",
                {
                    email,
                    otp
                }
            );

            // store token
            localStorage.setItem("token", response.data.token);

            // update context
            login({
                id: response.data.id,
                role: response.data.role,
                name: response.data.name,
                email: response.data.email || email, // email from response or from login state
                assignedRole: response.data.assignedRole,
                department: response.data.department,
                semester: response.data.semester,
                teachingAssignments: response.data.teachingAssignments,
                phone: response.data.phone || '',
                bio: response.data.bio || '',
                profileImage: response.data.profileImage || '',
                regdNo: response.data.regdNo,
            });

            // role based navigation
            switch (response.data.role) {
                case "Student":
                    navigate("/student");
                    break;
                case "Faculty":
                    navigate("/faculty");
                    break;
                case "Dean":
                    navigate("/dean");
                    break;
                case "HOD":
                    navigate("/hod");
                    break;
                case "Principal":
                    navigate("/principal");
                    break;
                case "Admin":
                    navigate("/admin");
                    break;
                default:
                    navigate("/student");
            }

        } catch (error) {
            setError(
                error.response?.data?.message || "OTP verification failed"
            );
        }
    };

    // ============ QUICK LOGIN HANDLERS ============
    const handleQuickLoginRequest = async (e) => {
        e.preventDefault();
        setError('');
        setSuccessMsg('');
        setQuickLoading(true);
        try {
            const response = await axios.post('http://localhost:5000/api/auth/otp-login-request', {
                id: quickId,
                email: quickEmail,
                type: quickType
            });
            
            setSuccessMsg(response.data.message || 'OTP sent successfully!');
            setViewMode('quick-login-otp');
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.message || 'Failed to send OTP. Check your details.');
        } finally {
            setQuickLoading(false);
        }
    };

    const handleQuickLoginVerify = async (e) => {
        e.preventDefault();
        setError('');
        setQuickLoading(true);
        try {
            const response = await axios.post('http://localhost:5000/api/auth/otp-login-verify', {
                id: quickId,
                otp: quickOtp,
                type: quickType
            });

            localStorage.setItem('token', response.data.token);
            login({
                id: response.data.user.id,
                name: response.data.user.name,
                role: response.data.user.role,
                email: response.data.user.email,
                assignedRole: response.data.user.assignedRole,
                department: response.data.user.department,
                regdNo: response.data.user.regdNo,
                facultyId: response.data.user.facultyId
            });
            const dest = response.data.user.role === 'Faculty' ? '/faculty' : '/student';
            navigate(dest);
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.message || err.message || 'Invalid or expired OTP.');
        } finally {
            setQuickLoading(false);
        }
    };

    const handleForgotPassword = async (e) => {
        e.preventDefault();
        setError('');
        setSuccessMsg('');

        try {
            const response = await axios.post("http://localhost:5000/api/auth/forgot-password", { email });
            setSuccessMsg(response.data.message || "OTP sent to your email!");
            setViewMode('reset-password');
        } catch (err) {
            setError(err.response?.data?.message || "Failed to send reset OTP");
        }
    };

    const handleResetPassword = async (e) => {
        e.preventDefault();
        setError('');
        setSuccessMsg('');

        try {
            const response = await axios.post("http://localhost:5000/api/auth/reset-password", {
                email,
                otp,
                newPassword: newPassword
            });
            setSuccessMsg(response.data.message || "Password reset successfully!");
            setViewMode('login');
        } catch (err) {
            setError(err.response?.data?.message || "Failed to reset password");
        }
    };

    return (
        <div className="min-h-screen bg-white dark:bg-background-dark text-[#0d121b] dark:text-gray-400 font-sans selection:bg-primary/30 transition-colors duration-300 flex items-center justify-center p-4">
            <div className="bg-white dark:bg-[#0F1419] rounded-2xl shadow-2xl w-full max-w-md transform transition-all">
                {/* Header */}
                <div className="relative h-32 bg-gradient-to-r from-primary/10 to-accent-neon/10 dark:from-primary/20 dark:to-accent-neon/20 rounded-t-2xl flex items-center justify-center p-6">
                    <div className="flex flex-col gap-1 text-center">
                        <h2 className="text-3xl font-black text-[#0d121b] dark:text-white">GCEK Portal</h2>
                        <p className="text-xs font-bold uppercase tracking-wider text-primary dark:text-accent-neon">Enterprise ERP Environment</p>
                    </div>
                </div>

                {/* Tab Indicator - only show on normal login views */}
                {(viewMode === 'login' || viewMode === 'forgot-password' || viewMode === 'quick-login' || viewMode === 'quick-login-otp') && (
                    <div className="px-6 pt-6">
                        <div className="flex gap-0 relative bg-gray-100 dark:bg-surface-dark rounded-xl p-1">
                            <button
                                type="button"
                                onClick={() => { setLoginTab('email'); setViewMode('login'); setError(''); setSuccessMsg(''); }}
                                className={`flex-1 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-all ${
                                    loginTab === 'email'
                                        ? 'bg-white dark:bg-background-dark text-primary dark:text-accent-neon shadow-sm'
                                        : 'text-gray-500 dark:text-gray-400 hover:text-gray-700'
                                }`}
                            >
                                Email / Password
                            </button>
                            <button
                                type="button"
                                onClick={() => { setLoginTab('quick'); setViewMode('quick-login'); setError(''); setSuccessMsg(''); }}
                                className={`flex-1 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-all ${
                                    loginTab === 'quick'
                                        ? 'bg-white dark:bg-background-dark text-primary dark:text-accent-neon shadow-sm'
                                        : 'text-gray-500 dark:text-gray-400 hover:text-gray-700'
                                }`}
                            >
                                Student / Faculty Login
                            </button>
                        </div>
                    </div>
                )}

                {/* Error Message */}
                {error && (
                    <div className="mx-6 mt-6 p-3 bg-red-500/10 border border-red-500/50 rounded-lg flex items-center gap-3 text-red-500">
                        <AlertCircle size={18} />
                        <p className="text-sm font-medium">{error}</p>
                    </div>
                )}

                {/* Success Message */}
                {successMsg && (
                    <div className="mx-6 mt-6 p-3 bg-green-500/10 border border-green-500/50 rounded-lg flex items-center gap-3 text-green-500">
                        <AlertCircle size={18} />
                        <p className="text-sm font-medium">{successMsg}</p>
                    </div>
                )}

                {/* Form Content */}
                {viewMode === 'login' ? (
                    <form onSubmit={handleSubmit} className="p-6 space-y-5">
                        {/* Access Tier Dropdown */}
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-400 mb-2">
                                Access Tier
                            </label>
                            <select
                                value={accessTier}
                                onChange={(e) => setAccessTier(e.target.value)}
                                className="w-full px-4 py-3 bg-gray-100 dark:bg-surface-dark border border-gray-300 dark:border-white/10 rounded-lg text-[#0d121b] dark:text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all cursor-pointer"
                            >
                                {restrictedTier ? (
                                    <option className="bg-white text-gray-900 dark:bg-surface-dark dark:text-white">{restrictedTier}</option>
                                ) : (
                                    <>
                                        <option className="bg-white text-gray-900 dark:bg-surface-dark dark:text-white">Dean Portal</option>
                                        <option className="bg-white text-gray-900 dark:bg-surface-dark dark:text-white">Hod Portal</option>
                                        <option className="bg-white text-gray-900 dark:bg-surface-dark dark:text-white">Principal Portal</option>
                                    </>
                                )}
                            </select>
                        </div>

                        {/* Department / Branch Dropdown - for HOD */}
                        {accessTier === 'Hod Portal' && (
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-400 mb-2">
                                    Department / Branch
                                </label>
                                <select
                                    value={department}
                                    onChange={(e) => setDepartment(e.target.value)}
                                    className="w-full px-4 py-3 bg-gray-100 dark:bg-surface-dark border border-gray-300 dark:border-white/10 rounded-lg text-[#0d121b] dark:text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all cursor-pointer"
                                >
                                    <option className="bg-white text-gray-900 dark:bg-surface-dark dark:text-white">CSE</option>
                                    <option className="bg-white text-gray-900 dark:bg-surface-dark dark:text-white">Mechanical</option>
                                    <option className="bg-white text-gray-900 dark:bg-surface-dark dark:text-white">Electrical</option>
                                    <option className="bg-white text-gray-900 dark:bg-surface-dark dark:text-white">Civil</option>
                                    <option className="bg-white text-gray-900 dark:bg-surface-dark dark:text-white">Basic Science and Humanities</option>
                                </select>
                            </div>
                        )}

                        {/* Identity Email */}
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-400 mb-2">
                                Identity Email
                            </label>
                            <input
                                type="email"
                                placeholder="username@gcek.ac.in"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-4 py-3 bg-gray-100 dark:bg-white/5 border border-gray-300 dark:border-white/10 rounded-lg text-[#0d121b] dark:text-white placeholder-gray-500 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                            />
                        </div>

                        {/* Credential Key */}
                        <div>
                            <div className="flex items-center justify-between mb-2">
                                <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-400">
                                    Credential Key
                                </label>
                                <button type="button" onClick={() => { setViewMode('forgot-password'); setError(''); setSuccessMsg(''); }} className="text-xs text-primary hover:text-primary/80 font-bold transition-colors">
                                    Forgot Password?
                                </button>
                            </div>
                            <div className="relative">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full px-4 py-3 bg-gray-100 dark:bg-white/5 border border-gray-300 dark:border-white/10 rounded-lg text-[#0d121b] dark:text-white placeholder-gray-500 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all pr-10"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        {/* Remember Me */}
                        <div className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                id="remember"
                                className="w-4 h-4 cursor-pointer accent-primary"
                            />
                            <label htmlFor="remember" className="text-xs text-gray-600 dark:text-gray-400 cursor-pointer font-medium">
                                Remember me for 7 days
                            </label>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            className="w-full h-12 bg-gradient-to-r from-primary to-accent-neon text-white font-bold rounded-lg hover:brightness-110 transition-all mt-6 cursor-pointer"
                        >
                            Access Portal
                        </button>

                        {/* Google OAuth Button */}
                        <div className="relative flex items-center justify-center mt-6">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-gray-300 dark:border-white/10"></div>
                            </div>
                            <div className="relative px-4 text-xs font-bold uppercase tracking-wider text-gray-500 bg-white dark:bg-[#0F1419]">
                                Or
                            </div>
                        </div>

                        <a
                            href="http://localhost:5000/api/auth/google"
                            className="w-full h-12 mt-6 bg-white dark:bg-[#1a1f24] border border-gray-300 dark:border-white/10 text-[#0d121b] dark:text-white font-bold rounded-lg hover:bg-gray-50 dark:hover:bg-white/5 transition-all flex items-center justify-center gap-3 cursor-pointer"
                        >
                            <svg className="w-5 h-5" viewBox="0 0 24 24">
                                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                            </svg>
                            Continue with Google
                        </a>
                    </form>
                ) : viewMode === 'quick-login' ? (
                    /* ===== QUICK LOGIN (Student / Faculty OTP) ===== */
                    <form onSubmit={handleQuickLoginRequest} className="p-6 space-y-5">
                        <div className="flex rounded-xl overflow-hidden border border-gray-200 dark:border-border-dark">
                            <button
                                type="button"
                                onClick={() => setQuickType('Student')}
                                className={`flex-1 py-2.5 text-sm font-bold transition-colors ${
                                    quickType === 'Student'
                                        ? 'bg-primary text-white'
                                        : 'bg-gray-50 dark:bg-surface-dark text-gray-500 dark:text-gray-400'
                                }`}
                            >🎓 Student</button>
                            <button
                                type="button"
                                onClick={() => setQuickType('Faculty')}
                                className={`flex-1 py-2.5 text-sm font-bold transition-colors ${
                                    quickType === 'Faculty'
                                        ? 'bg-primary text-white'
                                        : 'bg-gray-50 dark:bg-surface-dark text-gray-500 dark:text-gray-400'
                                }`}
                            >👨‍🏫 Faculty</button>
                        </div>

                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-400 mb-2">
                                {quickType === 'Student' ? 'Registration No.' : 'Faculty ID'}
                            </label>
                            <input required type="text"
                                placeholder={quickType === 'Student' ? 'e.g. 210123001' : 'e.g. FAC123'}
                                value={quickId}
                                onChange={e => setQuickId(e.target.value)}
                                className="w-full px-4 py-3 bg-gray-100 dark:bg-white/5 border border-gray-300 dark:border-white/10 rounded-lg text-[#0d121b] dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary transition-all font-mono" />
                        </div>

                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-400 mb-2">Registered Email</label>
                            <input required type="email" placeholder="example@gcekbpatna.ac.in" value={quickEmail}
                                onChange={e => setQuickEmail(e.target.value)}
                                className="w-full px-4 py-3 bg-gray-100 dark:bg-white/5 border border-gray-300 dark:border-white/10 rounded-lg text-[#0d121b] dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary transition-all" />
                        </div>

                        <button type="submit" disabled={quickLoading}
                            className="w-full h-12 bg-gradient-to-r from-primary to-accent-neon text-white font-bold rounded-lg hover:brightness-110 transition-all mt-2 cursor-pointer disabled:opacity-60">
                            {quickLoading ? 'Sending OTP...' : 'Send OTP via Email'}
                        </button>
                    </form>
                ) : viewMode === 'quick-login-otp' ? (
                    /* ===== QUICK LOGIN OTP VERIFY ===== */
                    <form onSubmit={handleQuickLoginVerify} className="p-6 space-y-6">
                        <div className="text-center mb-4">
                            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                                <span className="material-symbols-outlined text-3xl text-primary">smartphone</span>
                            </div>
                            <h3 className="text-xl font-bold text-[#0d121b] dark:text-white mb-1">Enter Your OTP</h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400">Check your registered email inbox</p>
                        </div>

                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-400 mb-2">6-Digit OTP</label>
                            <input required type="text" placeholder="123456" value={quickOtp}
                                onChange={e => setQuickOtp(e.target.value)}
                                maxLength={6}
                                className="w-full px-4 py-3 text-center tracking-[0.5em] text-2xl font-bold bg-gray-100 dark:bg-white/5 border border-gray-300 dark:border-white/10 rounded-lg text-[#0d121b] dark:text-white focus:outline-none focus:ring-2 focus:ring-primary transition-all" />
                        </div>

                        <button type="submit" disabled={quickLoading}
                            className="w-full h-12 bg-gradient-to-r from-primary to-accent-neon text-white font-bold rounded-lg hover:brightness-110 transition-all cursor-pointer disabled:opacity-60">
                            {quickLoading ? 'Verifying...' : 'Verify & Login'}
                        </button>
                        <button type="button" onClick={() => { setViewMode('quick-login'); setError(''); setSuccessMsg(''); }}
                            className="w-full h-12 bg-transparent border border-gray-300 dark:border-white/10 text-gray-600 dark:text-gray-400 font-bold rounded-lg hover:bg-gray-50 dark:hover:bg-white/5 transition-all cursor-pointer">
                            ← Change Details
                        </button>
                    </form>
                ) : viewMode === 'login-otp' ? (
                    <form onSubmit={handleVerifyOtp} className="p-6 space-y-6">
                        <div className="text-center mb-6">
                            <h3 className="text-xl font-bold text-[#0d121b] dark:text-white mb-2">Login Verification</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                We've sent a 6-digit OTP to {email}
                            </p>
                        </div>

                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-400 mb-2">
                                Enter OTP
                            </label>
                            <input
                                type="text"
                                placeholder="123456"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value)}
                                maxLength={6}
                                className="w-full px-4 py-3 text-center tracking-[0.5em] text-2xl font-bold bg-gray-100 dark:bg-white/5 border border-gray-300 dark:border-white/10 rounded-lg text-[#0d121b] dark:text-white placeholder-gray-500 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full h-12 bg-gradient-to-r from-primary to-accent-neon text-white font-bold rounded-lg hover:brightness-110 transition-all mt-6 cursor-pointer"
                        >
                            Verify & Login
                        </button>

                        <button
                            type="button"
                            onClick={() => { setViewMode('login'); setError(''); setSuccessMsg(''); }}
                            className="w-full h-12 bg-transparent border border-gray-300 dark:border-white/10 text-gray-600 dark:text-gray-400 font-bold rounded-lg hover:bg-gray-50 dark:hover:bg-white/5 transition-all mt-4 cursor-pointer"
                        >
                            Back to Login
                        </button>
                    </form>
                ) : viewMode === 'forgot-password' ? (
                    <form onSubmit={handleForgotPassword} className="p-6 space-y-6">
                        <div className="text-center mb-6">
                            <h3 className="text-xl font-bold text-[#0d121b] dark:text-white mb-2">Reset Password</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                Enter your email to receive a password reset OTP
                            </p>
                        </div>
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-400 mb-2">
                                Identity Email
                            </label>
                            <input
                                type="email"
                                placeholder="username@gcek.ac.in"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-4 py-3 bg-gray-100 dark:bg-white/5 border border-gray-300 dark:border-white/10 rounded-lg text-[#0d121b] dark:text-white placeholder-gray-500 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                            />
                        </div>
                        <button
                            type="submit"
                            className="w-full h-12 bg-gradient-to-r from-primary to-accent-neon text-white font-bold rounded-lg hover:brightness-110 transition-all mt-6 cursor-pointer"
                        >
                            Send Reset OTP
                        </button>
                        <button
                            type="button"
                            onClick={() => { setViewMode('login'); setError(''); setSuccessMsg(''); }}
                            className="w-full h-12 bg-transparent border border-gray-300 dark:border-white/10 text-gray-600 dark:text-gray-400 font-bold rounded-lg hover:bg-gray-50 dark:hover:bg-white/5 transition-all mt-4 cursor-pointer"
                        >
                            Back to Login
                        </button>
                    </form>
                ) : (
                    <form onSubmit={handleResetPassword} className="p-6 space-y-6">
                        <div className="text-center mb-6">
                            <h3 className="text-xl font-bold text-[#0d121b] dark:text-white mb-2">Set New Password</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                Enter the 6-digit OTP sent to {email} and your new password
                            </p>
                        </div>

                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-400 mb-2">
                                Enter OTP
                            </label>
                            <input
                                type="text"
                                placeholder="123456"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value)}
                                maxLength={6}
                                className="w-full px-4 py-3 text-center tracking-[0.5em] text-xl font-bold bg-gray-100 dark:bg-white/5 border border-gray-300 dark:border-white/10 rounded-lg text-[#0d121b] dark:text-white placeholder-gray-500 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all mb-4"
                            />

                            <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-400 mb-2">
                                New Password
                            </label>
                            <input
                                type="password"
                                placeholder="••••••••"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                                className="w-full px-4 py-3 bg-gray-100 dark:bg-white/5 border border-gray-300 dark:border-white/10 rounded-lg text-[#0d121b] dark:text-white placeholder-gray-500 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full h-12 bg-gradient-to-r from-primary to-accent-neon text-white font-bold rounded-lg hover:brightness-110 transition-all mt-6 cursor-pointer"
                        >
                            Reset & Login
                        </button>

                        <button
                            type="button"
                            onClick={() => { setViewMode('login'); setError(''); setSuccessMsg(''); setOtp(''); setNewPassword(''); }}
                            className="w-full h-12 bg-transparent border border-gray-300 dark:border-white/10 text-gray-600 dark:text-gray-400 font-bold rounded-lg hover:bg-gray-50 dark:hover:bg-white/5 transition-all mt-4 cursor-pointer"
                        >
                            Cancel
                        </button>
                    </form>
                )}

                {/* Footer Note */}
                <div className="px-6 py-4 border-t border-gray-200 dark:border-white/10 text-center">
                    <p className="text-xs text-gray-600 dark:text-gray-500">
                        © 2024 GCEK ERP System. All rights reserved.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
