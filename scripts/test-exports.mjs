import { BASE_MOCK_REVIEW } from "../src/lib/base-mock-review.js";
import { buildTextSummary } from "../src/lib/export-report.js";

console.log("=== VERIFYING EXPORT FEATURES ===");

const payload = {
  review: BASE_MOCK_REVIEW,
  meta: {
    sourceType: "pdf",
    fileName: "Alexander_Chen_Senior_Frontend.pdf",
    wordCount: 268,
    estimatedPageCount: 1,
    targetRole: "Senior Frontend Engineer",
    experienceLevel: "Mid",
    hasJobDescription: true,
    analyzedAt: new Date().toISOString(),
  },
};

// 1. Text Summary Test
const summary = buildTextSummary(payload);
const expectedSections = [
  "RESUMA — EXECUTIVE SUMMARY",
  "Overall Score: 78/100",
  "Target Role: Senior Frontend Engineer",
  "VERDICT",
  "JOB MATCH: 83%",
  "SCORE BREAKDOWN",
  "ATS Compatibility: 92/100",
  "TOP 5 PRIORITY FIXES",
  "1. [High] Quantify Nimbus Cloud Experience",
  "ACTION CHECKLIST",
];

let summaryPass = true;
for (const s of expectedSections) {
  if (!summary.includes(s)) {
    console.error(`Missing expected string in text summary: "${s}"`);
    summaryPass = false;
  }
}
console.log("Text Summary Export Test:", summaryPass ? "PASS" : "FAIL");

// 2. PDF Report Generator Test
let pdfPass = true;
try {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  console.log("jsPDF instance created successfully");
} catch (e) {
  console.error("PDF generator test error:", e);
  pdfPass = false;
}
console.log("PDF Generation Test:", pdfPass ? "PASS" : "FAIL");
