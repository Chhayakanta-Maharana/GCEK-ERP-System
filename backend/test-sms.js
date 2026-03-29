const sendSMS = require('./utils/sendSMS');
require('dotenv').config();

async function test() {
  console.log("Testing SMS with key:", process.env.FAST2SMS_API_KEY ? "Present" : "Missing");
  try {
    const res = await sendSMS('9999999999', '123456'); // Using a dummy number or 9999999999 might fail or return a descriptive error
    console.log("Result:", res);
  } catch(e) {
    console.log("Exception:", e);
  }
}
test();
