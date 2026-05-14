/**
 * Generates docs/GCEK_ERP_Interview_Prep.pdf from docs/GCEK_ERP_Interview_Prep.md
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { jsPDF } from "jspdf";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const mdPath = path.join(root, "docs", "GCEK_ERP_Interview_Prep.md");
const outPath = path.join(root, "docs", "GCEK_ERP_Interview_Prep.pdf");

const raw = fs.readFileSync(mdPath, "utf8");
const doc = new jsPDF({ unit: "mm", format: "a4", orientation: "portrait" });

const pageHeight = doc.internal.pageSize.getHeight();
const pageWidth = doc.internal.pageSize.getWidth();
const margin = 14;
const maxWidth = pageWidth - margin * 2;
const bodyLH = 4.8;
const h1Size = 13;
const h2Size = 10.5;
const bodySize = 9;

function ensureSpace(needed) {
  if (y + needed > pageHeight - margin) {
    doc.addPage();
    y = margin;
  }
}

let y = margin;

function writeWrapped(text, fontSize, fontStyle, lineHeight) {
  doc.setFont("helvetica", fontStyle);
  doc.setFontSize(fontSize);
  const wrapped = doc.splitTextToSize(text, maxWidth);
  for (const w of wrapped) {
    ensureSpace(lineHeight);
    doc.text(w, margin, y);
    y += lineHeight;
  }
}

const lines = raw.split(/\r?\n/);

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];

  if (line.trim() === "") {
    y += 2;
    continue;
  }

  if (/^-{3,}$/.test(line.trim())) {
    y += 3;
    continue;
  }

  if (line.startsWith("# ") && !line.startsWith("## ")) {
    y += 3;
    ensureSpace(8);
    writeWrapped(line.slice(2).trim(), h1Size, "bold", 6);
    y += 2;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(bodySize);
    continue;
  }

  if (line.startsWith("## ") && !line.startsWith("### ")) {
    y += 2;
    writeWrapped(line.slice(3).trim(), h2Size, "bold", 5.2);
    y += 1;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(bodySize);
    continue;
  }

  if (line.startsWith("### ")) {
    y += 1;
    writeWrapped(line.slice(4).trim(), bodySize + 0.5, "bold", bodyLH);
    y += 0.5;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(bodySize);
    continue;
  }

  if (line.startsWith("|") && line.includes("|")) {
    doc.setFont("courier", "normal");
    doc.setFontSize(7.5);
    const wrapped = doc.splitTextToSize(line, maxWidth);
    for (const w of wrapped) {
      ensureSpace(4);
      doc.text(w, margin, y);
      y += 3.8;
    }
    doc.setFont("helvetica", "normal");
    doc.setFontSize(bodySize);
    continue;
  }

  if (line.startsWith("- ") || line.startsWith("* ")) {
    const bullet = "• " + line.slice(2).trim();
    writeWrapped(bullet, bodySize, "normal", bodyLH);
    continue;
  }

  if (/^\d+\.\s/.test(line)) {
    writeWrapped(line.trim(), bodySize, "normal", bodyLH);
    continue;
  }

  if (line.startsWith("**") && line.endsWith("**") && line.length > 4) {
    const inner = line.slice(2, -2);
    writeWrapped(inner, bodySize, "bold", bodyLH);
    doc.setFont("helvetica", "normal");
    continue;
  }

  writeWrapped(line.trim(), bodySize, "normal", bodyLH);
}

doc.save(outPath);
console.log("Wrote:", outPath);
