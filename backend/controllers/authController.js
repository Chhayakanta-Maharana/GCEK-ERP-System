const User = require("../models/User");
const Student = require("../models/Student");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const sendEmail = require("../utils/sendEmail");

const generateOTP = () =>
  Math.floor(100000 + Math.random() * 900000).toString();

// ================= SIGNUP =================
exports.signup = async (req, res) => {
  try {
    const { fullName, email, password, role, department, semester } = req.body;

    let user = await User.findOne({ email });

    if (user && user.isVerified) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    if (!user) {
      user = new User({
        fullName,
        email,
        password: hashedPassword,
        role,
        department,
        semester,
      });
    } else {
      user.password = hashedPassword;
      user.fullName = fullName;
      user.role = role || user.role;
      user.department = department || user.department;
      user.semester = semester || user.semester;
    }

    const otp = generateOTP();
    user.otp = otp;
    user.otpExpires = Date.now() + 10 * 60 * 1000; // 10 min
    user.isVerified = false;

    await user.save();

    await sendEmail({
      email: user.email,
      subject: "GCEK Portal - Verification OTP",
      message: `Your OTP is ${otp}`,
      html: `
        <h2>GCEK ERP Verification</h2>
        <p>Your OTP is:</p>
        <h1>${otp}</h1>
        <p>This OTP expires in 10 minutes.</p>
      `,
    });

    res.status(200).json({
      message: "OTP sent to your email",
      requireOtp: true,
      email: user.email,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================= LOGIN =================
exports.login = async (req, res) => {
  try {
    const { email, password, role, department, semester } = req.body;

    const user = await User.findOne({ email });

    if (!user)
      return res.status(400).json({ message: "Invalid credentials" });

    if (!user.isVerified)
      return res.status(403).json({ message: "Please verify your account first" });

    if (user.role !== role)
      return res.status(403).json({ message: "Access tier mismatch" });

    if ((role === 'Faculty' || role === 'HOD') && department) {
      if (user.department && user.department !== department) {
        return res.status(403).json({ message: `Access denied. Registered under ${user.department}, but trying to access ${department}.` });
      }
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch)
      return res.status(400).json({ message: "Invalid credentials" });

    const otp = generateOTP();
    user.otp = otp;
    user.otpExpires = Date.now() + 10 * 60 * 1000;

    // If student provides semester and department on login, update it
    if (role === 'Student') {
      if (department) user.department = department;
      if (semester) user.semester = semester;
    }

    await user.save();

    await sendEmail({
      email: user.email,
      subject: "GCEK Portal - Login OTP",
      message: `Your login OTP is ${otp}`,
      html: `
        <h2>GCEK ERP Login</h2>
        <p>Your OTP is:</p>
        <h1>${otp}</h1>
        <p>This OTP expires in 10 minutes.</p>
      `,
    });

    res.json({
      message: "OTP sent to your email",
      requireOtp: true,
      email: user.email,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================= VERIFY OTP =================
exports.verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const user = await User.findOne({ email });

    if (!user)
      return res.status(400).json({ message: "User not found" });

    if (user.otp !== otp || user.otpExpires < Date.now())
      return res.status(400).json({ message: "Invalid or expired OTP" });

    user.isVerified = true;
    user.otp = undefined;
    user.otpExpires = undefined;
    user.isLoggedIn = true;
    user.lastLogin = new Date();

    // Auto-link regdNo if student and missing
    if (user.role === 'Student' && !user.regdNo) {
      try {
        const studentDetail = await Student.findOne({ 
          name: { $regex: new RegExp(`^${user.fullName}$`, 'i') } 
        });
        if (studentDetail) {
          user.regdNo = studentDetail.regdNo;
          if (!user.department) user.department = studentDetail.branch;
          if (!user.semester) user.semester = studentDetail.semester;
        }
      } catch (err) {
        console.error("Error auto-linking student during OTP verify:", err);
      }
    }

    await user.save();

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      message: "OTP verified successfully",
      token,
      role: user.role,
      id: user._id,
      name: user.fullName,
      email: user.email,
      regdNo: user.regdNo,
      assignedRole: user.assignedRole,
      department: user.department,
      semester: user.semester,
      teachingAssignments: user.teachingAssignments,
      phone: user.phone,
      bio: user.bio,
      profileImage: user.profileImage,
      regdNo: user.regdNo,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================= GOOGLE CALLBACK =================
exports.googleCallback = async (req, res) => {
  try {
    // req.user is provided perfectly by Passport
    const user = req.user;

    // Issue a proper JWT token for our frontend to ingest
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    // Redirect to the frontend success handler page with params
    const teachingData = encodeURIComponent(JSON.stringify(user.teachingAssignments || []));
    // Auto-link regdNo if student and missing
    if (user.role === 'Student' && !user.regdNo) {
      try {
        const studentDetail = await Student.findOne({ 
          name: { $regex: new RegExp(`^${user.fullName}$`, 'i') } 
        });
        if (studentDetail) {
          user.regdNo = studentDetail.regdNo;
          if (!user.department) user.department = studentDetail.branch;
          if (!user.semester) user.semester = studentDetail.semester;
          await user.save();
        }
      } catch (err) {
        console.error("Error auto-linking student during OAuth:", err);
      }
    }

    const redirectUrl = `http://localhost:5173/oauth-success?token=${token}&role=${user.role}&id=${user._id}&name=${encodeURIComponent(user.fullName)}&email=${user.email}&regdNo=${user.regdNo || ''}&assignedRole=${encodeURIComponent(user.assignedRole || 'None')}&department=${encodeURIComponent(user.department || '')}&teachingAssignments=${teachingData}`;
    res.redirect(redirectUrl);

  } catch (error) {
    res.redirect("http://localhost:5173/login?error=oauth_failed");
  }
};

// ================= FORGOT PASSWORD =================
exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const otp = generateOTP();
    user.otp = otp;
    user.otpExpires = Date.now() + 10 * 60 * 1000; // 10 minutes

    await user.save();

    await sendEmail({
      email: user.email,
      subject: "GCEK Portal - Password Reset OTP",
      message: `Your password reset OTP is ${otp}`,
      html: `
        <h2>GCEK ERP Password Reset</h2>
        <p>Your OTP to reset password is:</p>
        <h1>${otp}</h1>
        <p>This OTP expires in 10 minutes.</p>
        <p>If you did not request this, please ignore this email.</p>
      `,
    });

    res.json({
      message: "OTP sent to your email",
      requireOtp: true,
      email: user.email,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================= RESET PASSWORD =================
exports.resetPassword = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.otp !== otp || user.otpExpires < Date.now()) {
      return res.status(400).json({ message: "Invalid or expired OTP" });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;
    user.otp = undefined;
    user.otpExpires = undefined;

    await user.save();

    res.json({ message: "Password reset successfully. You can now login." });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};