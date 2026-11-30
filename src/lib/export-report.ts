import { jsPDF } from "jspdf";
import { ReviewResponsePayload } from "@/lib/schemas";

export function buildTextSummary(payload: ReviewResponsePayload): string {
  const { review, meta } = payload;
  const lines: string[] = [];

  lines.push("RESUMA — EXECUTIVE SUMMARY");
  lines.push("=".repeat(42));
  lines.push(
    `Overall Score: ${review.overallScore}/100 (${review.gradeLabel})`
  );
  if (meta.targetRole) lines.push(`Target Role: ${meta.targetRole}`);
  if (meta.experienceLevel)
    lines.push(`Experience Level: ${meta.experienceLevel}`);
  lines.push(
    `Length: ${review.formattingAndLength.wordCount} words (~${review.formattingAndLength.estimatedPageCount} page${
      review.formattingAndLength.estimatedPageCount === 1 ? "" : "s"
    })`
  );
  lines.push("");
  lines.push("VERDICT");
  lines.push(review.verdict);
  lines.push("");

  if (review.jobMatch) {
    lines.push(`JOB MATCH: ${review.jobMatch.matchPercentage}%`);
    lines.push(review.jobMatch.summary);
    lines.push("");
  }

  lines.push("SCORE BREAKDOWN");
  const breakdownEntries: Array<[string, { score: number; explanation: string }]> = [
    ["ATS Compatibility", review.scoreBreakdown.atsCompatibility],
    ["Content Quality", review.scoreBreakdown.contentQuality],
    ["Impact & Quantification", review.scoreBreakdown.impactAndQuantification],
    ["Clarity & Conciseness", review.scoreBreakdown.clarityAndConciseness],
    ["Formatting & Layout", review.scoreBreakdown.formattingAndLayout],
    ["Grammar & Spelling", review.scoreBreakdown.grammarAndSpelling],
    ["Keyword Relevance", review.scoreBreakdown.keywordRelevance],
    ["Professional Tone", review.scoreBreakdown.professionalTone],
    ["Section Completeness", review.scoreBreakdown.sectionCompleteness],
    ["Role / Seniority Fit", review.scoreBreakdown.roleSeniorityFit],
  ];
  breakdownEntries.forEach(([label, dim]) => {
    lines.push(`- ${label}: ${dim.score}/100 — ${dim.explanation}`);
  });
  lines.push("");

  lines.push("TOP 5 PRIORITY FIXES");
  review.topPriorityFixes.forEach((fix) => {
    lines.push(`${fix.rank}. [${fix.impact}] ${fix.title} (${fix.section})`);
    lines.push(`   Issue: ${fix.issue}`);
    lines.push(`   Fix: ${fix.concreteFix}`);
  });
  lines.push("");

  lines.push(
    `ATS STATUS: ${review.atsAnalysis.compatibilityStatus} — ${review.atsAnalysis.summary}`
  );
  lines.push(
    `KEYWORDS: ${review.keywordAnalysis.matchPercentage}% match (${review.keywordAnalysis.keywordsFound.length} found, ${review.keywordAnalysis.keywordsMissing.length} missing)`
  );
  if (review.keywordAnalysis.keywordsMissing.length > 0) {
    lines.push(
      `Missing Keywords: ${review.keywordAnalysis.keywordsMissing.join(", ")}`
    );
  }
  lines.push("");

  lines.push("ACTION CHECKLIST");
  review.actionChecklist.forEach((item) => {
    lines.push(`[ ] (${item.priority}) ${item.task}`);
  });

  return lines.join("\n");
}

export function downloadPdfReport(payload: ReviewResponsePayload) {
  const { review, meta } = payload;
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 44;
  const maxWidth = pageWidth - margin * 2;
  let y = 52;

  const ensureSpace = (needed: number) => {
    if (y + needed > pageHeight - 48) {
      doc.addPage();
      y = 52;
    }
  };

  const addHeading = (text: string) => {
    ensureSpace(34);
    y += 8;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.setTextColor(30, 41, 59);
    doc.text(text, margin, y);
    y += 6;
    doc.setDrawColor(226, 232, 240);
    doc.line(margin, y, pageWidth - margin, y);
    y += 14;
  };

  const addParagraph = (
    text: string,
    opts?: { bold?: boolean; size?: number; color?: [number, number, number]; indent?: number }
  ) => {
    const size = opts?.size ?? 10;
    const indent = opts?.indent ?? 0;
    doc.setFont("helvetica", opts?.bold ? "bold" : "normal");
    doc.setFontSize(size);
    const [r, g, b] = opts?.color ?? [51, 65, 85];
    doc.setTextColor(r, g, b);

    const wrapped = doc.splitTextToSize(text, maxWidth - indent) as string[];
    const lineHeight = size * 1.42;
    for (const line of wrapped) {
      ensureSpace(lineHeight + 4);
      doc.text(line, margin + indent, y);
      y += lineHeight;
    }
    y += 4;
  };

  // Title Banner
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.setTextColor(20, 20, 19);
  doc.text("Resuma — Full Audit Report", margin, y);
  y += 20;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(100, 116, 139);
  const metaParts = [
    meta.fileName ? `File: ${meta.fileName}` : "Source: Pasted text",
    meta.targetRole ? `Role: ${meta.targetRole}` : null,
    meta.experienceLevel ? `Level: ${meta.experienceLevel}` : null,
    `Words: ${review.formattingAndLength.wordCount}`,
  ].filter(Boolean);
  doc.text(metaParts.join("  •  "), margin, y);
  y += 24;

  // Overall Score Box
  doc.setFillColor(244, 245, 255);
  doc.roundedRect(margin, y, maxWidth, 54, 8, 8, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.setTextColor(79, 70, 229);
  doc.text(`${review.overallScore}/100`, margin + 16, y + 26);
  doc.setFontSize(12);
  doc.setTextColor(20, 20, 19);
  doc.text(`Grade: ${review.gradeLabel}`, margin + 100, y + 26);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  doc.text(
    `ATS Status: ${review.atsAnalysis.compatibilityStatus}   |   Keyword Match: ${review.keywordAnalysis.matchPercentage}%   |   Quantification: ${review.quantificationAudit.quantificationRate}%`,
    margin + 16,
    y + 44
  );
  y += 70;

  addParagraph(review.verdict, { size: 10.5 });

  if (review.jobMatch) {
    addHeading(`Job Description Match (${review.jobMatch.matchPercentage}%)`);
    addParagraph(review.jobMatch.summary);
    if (review.jobMatch.requirementsMet.length > 0) {
      addParagraph("Requirements Met:", { bold: true });
      review.jobMatch.requirementsMet.forEach((req) =>
        addParagraph(`• ${req}`, { indent: 10 })
      );
    }
    if (review.jobMatch.requirementsMissing.length > 0) {
      addParagraph("Requirements Missing:", { bold: true });
      review.jobMatch.requirementsMissing.forEach((req) =>
        addParagraph(`• ${req}`, { indent: 10 })
      );
    }
  }

  addHeading("10-Dimension Score Breakdown");
  const dimensions: Array<[string, { score: number; explanation: string }]> = [
    ["ATS Compatibility", review.scoreBreakdown.atsCompatibility],
    ["Content Quality", review.scoreBreakdown.contentQuality],
    ["Impact & Quantification", review.scoreBreakdown.impactAndQuantification],
    ["Clarity & Conciseness", review.scoreBreakdown.clarityAndConciseness],
    ["Formatting & Layout", review.scoreBreakdown.formattingAndLayout],
    ["Grammar & Spelling", review.scoreBreakdown.grammarAndSpelling],
    ["Keyword Relevance", review.scoreBreakdown.keywordRelevance],
    ["Professional Tone", review.scoreBreakdown.professionalTone],
    ["Section Completeness", review.scoreBreakdown.sectionCompleteness],
    ["Role / Seniority Fit", review.scoreBreakdown.roleSeniorityFit],
  ];
  dimensions.forEach(([label, dim]) => {
    addParagraph(`${label}: ${dim.score}/100 — ${dim.explanation}`);
  });

  addHeading("Top 5 Priority Fixes");
  review.topPriorityFixes.forEach((fix) => {
    addParagraph(
      `${fix.rank}. [${fix.impact} Impact] ${fix.title} (${fix.section})`,
      { bold: true }
    );
    addParagraph(`Issue: ${fix.issue}`, { indent: 12 });
    addParagraph(`Fix: ${fix.concreteFix}`, { indent: 12 });
  });

  addHeading("Strengths");
  review.strengths.forEach((s) => {
    addParagraph(`• ${s.title}: ${s.explanation}`, { bold: true });
    addParagraph(`"${s.quotedExample}"`, { indent: 12, color: [100, 116, 139] });
  });

  addHeading("Section-by-Section Summary");
  review.sectionAnalysis.sections.forEach((sec) => {
    addParagraph(
      `${sec.sectionName} (${sec.present ? `${sec.score}/100` : "Missing"})`,
      { bold: true }
    );
    if (sec.suggestedImprovements.length > 0) {
      sec.suggestedImprovements.forEach((imp) =>
        addParagraph(`→ ${imp}`, { indent: 12 })
      );
    }
  });

  if (review.bulletRewrites.length > 0) {
    addHeading("Bullet-Point Rewrites");
    review.bulletRewrites.forEach((b, idx) => {
      addParagraph(`${idx + 1}. ${b.roleOrContext}`, { bold: true });
      addParagraph(`Original: ${b.original}`, {
        indent: 12,
        color: [153, 27, 27],
      });
      addParagraph(`Improved: ${b.improved}`, {
        indent: 12,
        color: [6, 95, 70],
      });
      addParagraph(`Why: ${b.whyBetter}`, { indent: 12 });
    });
  }

  addHeading("ATS & Keyword Audit");
  addParagraph(
    `ATS Status: ${review.atsAnalysis.compatibilityStatus} — ${review.atsAnalysis.summary}`
  );
  addParagraph(
    `Keywords Found (${review.keywordAnalysis.keywordsFound.length}): ${
      review.keywordAnalysis.keywordsFound.join(", ") || "None"
    }`
  );
  addParagraph(
    `Keywords Missing (${review.keywordAnalysis.keywordsMissing.length}): ${
      review.keywordAnalysis.keywordsMissing.join(", ") || "None"
    }`
  );

  addHeading("Recruiter's 6-Second Scan & Red Flags");
  addParagraph(review.sixSecondScan.verdict);
  if (review.redFlags.flags.length > 0) {
    review.redFlags.flags.forEach((rf) => {
      addParagraph(`[${rf.severity}] ${rf.flag}: ${rf.howToAddress}`, {
        indent: 10,
      });
    });
  } else {
    addParagraph(review.redFlags.summary);
  }

  addHeading("Likely Interview Questions");
  review.likelyInterviewQuestions.forEach((q, idx) => {
    addParagraph(`${idx + 1}. ${q.question}`, { bold: true });
    addParagraph(`Tip: ${q.answeringTip}`, { indent: 12 });
  });

  addHeading("Action Checklist");
  review.actionChecklist.forEach((item) => {
    addParagraph(`[ ] (${item.priority}) ${item.task}`);
  });

  const slug = meta.fileName
    ? meta.fileName.replace(/\.[^.]+$/, "").replace(/[^a-z0-9-_]+/gi, "-")
    : "resume";
  doc.save(`${slug}-resuma-report.pdf`);
}
