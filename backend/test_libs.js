import { createRequire } from "module";
const require = createRequire(import.meta.url);
import { GoogleGenerativeAI } from "@google/generative-ai";

console.log("GoogleGenerativeAI:", GoogleGenerativeAI);

try {
    const multer = require("multer");
    console.log("Multer loaded");
} catch (e) {
    console.error("Multer failed", e);
}

try {
    const pdfParse = require("pdf-parse");
    console.log("PDF Parse loaded");
} catch (e) {
    console.error("PDF Parse failed", e);
}

try {
    const xlsx = require("xlsx");
    console.log("XLSX loaded");
} catch (e) {
    console.error("XLSX failed", e);
}
