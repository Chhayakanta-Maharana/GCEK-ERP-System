require('dotenv').config();
const { GoogleGenerativeAI } = require("@google/generative-ai");
const fs = require('fs');

async function test() {
    try {
        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        const result = await model.generateContent("hello");
        const response = await result.response;
        fs.writeFileSync('gemini_out.json', JSON.stringify({ success: true, text: response.text() }));
    } catch (e) {
        fs.writeFileSync('gemini_out.json', JSON.stringify({
            success: false,
            message: e.message,
            status: e.status,
            statusText: e.statusText,
            details: e.errorDetails
        }, null, 2));
    }
}
test();
