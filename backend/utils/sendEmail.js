const nodemailer = require("nodemailer");

// Verify environment variables
if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
  console.warn('[Email] WARNING: EMAIL_USER or EMAIL_PASS not set in environment variables');
}

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
  connectionTimeout: 10000,  // 10 seconds
  socketTimeout: 10000,      // 10 seconds
});

// Test transporter connection on startup
transporter.verify((error, success) => {
  if (error) {
    console.error('[Email] Transporter verification failed:', error.message);
  } else {
    console.log('[Email] Transporter is ready to send emails');
  }
});

const sendEmail = async (options) => {
  if (!options || !options.email) {
    throw new Error('Email address is required');
  }
  
  try {
    return await transporter.sendMail({
      from: `"GCEK Portal" <${process.env.EMAIL_USER}>`,
      to: options.email,
      subject: options.subject,
      text: options.message,
      html: options.html,
    });
  } catch (err) {
    console.error('[Email] Error sending email:', err.message);
    throw err;
  }
};

module.exports = sendEmail;