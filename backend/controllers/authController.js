const User = require("../models/User");
const Student = require("../models/Student");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const sendEmail = require("../utils/sendEmail");
const StaffAttendance = require("../models/StaffAttendance");

const generateOTP = () =>
  Math.floor(100000 + Math.random() * 900000).toString();

// ================= HELPERS =================
const adminCreateUser = async ({ fullName, email, role, department, designation, phone, regdNo, facultyId }) => {
  let user = await User.findOne({ email });
  
  if (user) {
    if (role) user.role = role;
    if (department) user.department = department;
    if (designation) user.designation = designation;
    if (phone) user.phone = phone;
    if (regdNo) user.regdNo = regdNo;
    if (facultyId) user.facultyId = facultyId;
    await user.save();
    return user;
  }

  const defaultPassword = "Welcome@123";
  const hashedPassword = await bcrypt.hash(defaultPassword, 10);

  user = new User({
    fullName,
    email,
    password: hashedPassword,
    role: role || 'Faculty',
    department,
    designation,
    phone,
    regdNo,
    facultyId,
    isApproved: true,
  });

  await user.save();
  return user;
};

exports.adminCreateUserHelper = adminCreateUser;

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
    user.otpExpires = Date.now() + 10 * 60 * 1000;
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

    await user.save();

    if (user.role === 'Principal') {
      try {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const existing = await StaffAttendance.findOne({ 
          userId: user._id, 
          date: { $gte: today, $lt: new Date(today.getTime() + 24 * 60 * 60 * 1000) } 
        });
        if (!existing) {
          await new StaffAttendance({
            userId: user._id,
            date: today,
            status: 'Present',
            verificationStatus: 'Verified',
            metadata: { backgroundDetected: 'Login Triggered', faceMatched: true }
          }).save();
        }
      } catch (attErr) {
        console.error("Error auto-marking Principal attendance:", attErr);
      }
    }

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
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================= GOOGLE CALLBACK =================
exports.googleCallback = async (req, res) => {
  try {
    const user = req.user;
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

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

    if (user.role === 'Principal') {
      try {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const existing = await StaffAttendance.findOne({ 
          userId: user._id, 
          date: { $gte: today, $lt: new Date(today.getTime() + 24 * 60 * 60 * 1000) } 
        });
        if (!existing) {
          await new StaffAttendance({
            userId: user._id,
            date: today,
            status: 'Present',
            verificationStatus: 'Verified',
            metadata: { backgroundDetected: 'Login Triggered', faceMatched: true }
          }).save();
        }
      } catch (attErr) {
        console.error("Error auto-marking Principal attendance (Google):", attErr);
      }
    }

    const teachingDataEncoded = encodeURIComponent(JSON.stringify(user.teachingAssignments || []));
    const redirectUrl = `http://localhost:5173/oauth-success?token=${token}&role=${user.role}&id=${user._id}&name=${encodeURIComponent(user.fullName)}&email=${user.email}&regdNo=${user.regdNo || ''}&assignedRole=${encodeURIComponent(user.assignedRole || 'None')}&department=${encodeURIComponent(user.department || '')}&teachingAssignments=${teachingDataEncoded}`;
    res.redirect(redirectUrl);
  } catch (error) {
    console.error("Google Callback Error:", error);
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
    user.otpExpires = Date.now() + 10 * 60 * 1000;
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
      `,
    });

    res.json({ message: "OTP sent to your email", requireOtp: true, email: user.email });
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

    user.password = await bcrypt.hash(newPassword, 10);
    user.otp = undefined;
    user.otpExpires = undefined;
    await user.save();

    res.json({ message: "Password reset successfully. You can now login." });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================= GET PROFILE =================
exports.getProfile = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json(req.user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================= STUDENT & FACULTY OTP LOGIN =================

// Request OTP for Login
exports.otpLoginRequest = async (req, res) => {
  try {
    const { id, email, type } = req.body; // type: 'Student' or 'Faculty'

    if (!id || !email) {
      return res.status(400).json({ message: "ID and Email are required." });
    }

    let userObj = null;
    const otp = generateOTP();
    const otpExpires = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    if (type === 'Student') {
      // Find student in Student model or User model depending on your logic
      // Generally, just use Student to verify they exist in the master record
      userObj = await Student.findOne({ regdNo: id });

      if (!userObj) {
        return res.status(404).json({ message: "Student record not found." });
      }

      userObj.otp = otp;
      userObj.otpExpires = otpExpires;
      await userObj.save();
    } else {
      // Find faculty in User model
      userObj = await User.findOne({ 
        facultyId: id,
        role: "Faculty"
      });

      if (!userObj) {
        return res.status(404).json({ message: "Faculty record not found." });
      }

      userObj.otp = otp;
      userObj.otpExpires = otpExpires;
      await userObj.save();
    }

    // ===== Email Delivery =====
    const targetEmail = userObj.email || email;
    try {
      await sendEmail({
        email: targetEmail,
        subject: "GCEK Portal – Your Login OTP",
        html: `<div style="font-family:sans-serif;max-width:480px;margin:auto;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden"><div style="background:linear-gradient(135deg,#6366f1,#8b5cf6);padding:24px;text-align:center"><h1 style="color:#fff;margin:0;font-size:22px">GCEK Portal</h1><p style="color:#e0e7ff;margin:4px 0 0;font-size:12px">One-Time Password</p></div><div style="padding:32px;text-align:center"><p style="color:#475569;font-size:14px">Your login OTP is:</p><div style="font-size:42px;font-weight:900;letter-spacing:12px;color:#6366f1;padding:16px 0">${otp}</div><p style="color:#94a3b8;font-size:12px">Expires in <strong>10 minutes</strong>. Do not share it.</p></div></div>`
      });
      console.log(`[OTP] Email sent to ${targetEmail}`);
    } catch (emailErr) {
      console.error('[OTP] Email delivery failed:', emailErr.message);
      return res.status(500).json({ message: "Failed to send OTP to email. Please contact admin." });
    }

    res.status(200).json({ message: "OTP sent securely to your registered email." });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// ================= OTP LOGIN VERIFY =================
exports.otpLoginVerify = async (req, res) => {
  try {
    const { id, type, otp } = req.body;

    if (!id || !otp) {
      return res.status(400).json({ message: "ID and OTP are required." });
    }

    let finalUser = null;
    if (type === 'Student') {
      finalUser = await Student.findOne({ regdNo: id });
    } else {
      finalUser = await User.findOne({ facultyId: id, role: "Faculty" });
    }

    if (!finalUser) {
      return res.status(404).json({ message: "User record not found." });
    }

    if (finalUser.otp !== otp || finalUser.otpExpires < Date.now()) {
      return res.status(400).json({ message: "Invalid or expired OTP." });
    }

    // Mark as verified and clear OTP
    finalUser.isVerified = true;
    finalUser.otp = undefined;
    finalUser.otpExpires = undefined;
    finalUser.isLoggedIn = true;
    finalUser.lastLogin = new Date();
    await finalUser.save();

    // Ensure they exist in User collection if they are a student
    if (type === 'Student') {
      let authUser = await User.findOne({ regdNo: id });
      if (!authUser) {
        authUser = await User.create({
          fullName: finalUser.name,
          role: "Student",
          regdNo: finalUser.regdNo,
          department: finalUser.branch,
          semester: finalUser.semester,
          phone: finalUser.phoneNumber,
          email: finalUser.email || `${finalUser.regdNo}@gcekbpatna.ac.in`,
          isApproved: true,
          isVerified: true
        });
        finalUser = authUser;
      } else {
        authUser.isVerified = true;
        await authUser.save();
        finalUser = authUser;
      }
    }

    const token = jwt.sign({ id: finalUser._id, role: finalUser.role }, process.env.JWT_SECRET, { expiresIn: "7d" });

    res.status(200).json({
      message: "OTP verified successfully.",
      token,
      user: {
        id: finalUser._id,
        name: finalUser.fullName || finalUser.name,
        email: finalUser.email,
        role: finalUser.role,
        assignedRole: finalUser.assignedRole,
        department: finalUser.department,
        regdNo: finalUser.regdNo,
        facultyId: finalUser.facultyId
      }
    });

  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};