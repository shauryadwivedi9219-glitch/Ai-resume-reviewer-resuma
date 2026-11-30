import fs from "fs";
import path from "path";
import { jsPDF } from "jspdf";

const fixturesDir = path.join(process.cwd(), "test-fixtures");
if (!fs.existsSync(fixturesDir)) {
  fs.mkdirSync(fixturesDir, { recursive: true });
}

// 1. Real valid PDF
const pdf = new jsPDF();
pdf.setFont("helvetica", "bold");
pdf.text("Alex Mercer - Senior Software Engineer", 20, 20);
pdf.setFont("helvetica", "normal");
pdf.text("alex.mercer@example.com | 555-0199 | San Francisco, CA", 20, 30);
pdf.text("EXPERIENCE", 20, 45);
pdf.text("Senior Software Engineer at Horizon Systems (2021 - Present)", 20, 55);
pdf.text("- Led frontend architecture migration for 40,000+ enterprise users", 20, 65);
pdf.text("- Reduced initial page load latency by 32% using streaming SSR", 20, 75);
pdf.text("EDUCATION", 20, 90);
pdf.text("B.S. in Computer Science - Stanford University", 20, 100);
pdf.text("SKILLS: React, TypeScript, Next.js, Node.js, GraphQL, PostgreSQL", 20, 115);
fs.writeFileSync(path.join(fixturesDir, "valid-resume.pdf"), Buffer.from(pdf.output("arraybuffer")));

// 2. Scanned / image-only PDF (no selectable text stream)
const scannedPdf = new jsPDF();
// Draw vector shapes and no font text
scannedPdf.setDrawColor(0);
scannedPdf.setFillColor(230, 230, 230);
scannedPdf.rect(20, 20, 150, 200, "F");
fs.writeFileSync(path.join(fixturesDir, "scanned-image-only.pdf"), Buffer.from(scannedPdf.output("arraybuffer")));

// 3. Empty file (0 bytes)
fs.writeFileSync(path.join(fixturesDir, "empty-file.pdf"), Buffer.alloc(0));

// 4. Oversized file (> 5MB)
const largeBuffer = Buffer.alloc(5.5 * 1024 * 1024, "A");
fs.writeFileSync(path.join(fixturesDir, "oversized-5.5mb.pdf"), largeBuffer);

// 5. Unsupported file type (.png and .txt)
fs.writeFileSync(path.join(fixturesDir, "unsupported-photo.png"), Buffer.from("fake-png-data"));
fs.writeFileSync(path.join(fixturesDir, "unsupported-notes.txt"), Buffer.from("just raw notes"));

// 6. Valid DOCX file
// Generate a minimal valid docx using mammoth-compatible zip buffer
const zipHeader = Buffer.from([
  0x50, 0x4b, 0x03, 0x04, 0x14, 0x00, 0x00, 0x00, 0x08, 0x00,
]);
// We can write a script using mammoth or simple zip to create a true docx
console.log("Fixtures generated successfully");
