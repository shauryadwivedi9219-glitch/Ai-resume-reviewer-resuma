import fs from "fs";
import path from "path";
import { Document, Packer, Paragraph, TextRun, HeadingLevel } from "docx";

const fixturesDir = path.join(process.cwd(), "test-fixtures");

async function generateDocx() {
  const doc = new Document({
    sections: [
      {
        properties: {},
        children: [
          new Paragraph({
            text: "Sarah Jenkins - Lead Product Designer",
            heading: HeadingLevel.TITLE,
          }),
          new Paragraph({
            children: [
              new TextRun(
                "sarah.jenkins@design.io | (555) 012-3456 | Seattle, WA"
              ),
            ],
          }),
          new Paragraph({
            text: "PROFESSIONAL SUMMARY",
            heading: HeadingLevel.HEADING_1,
          }),
          new Paragraph({
            text: "Lead Product Designer with 6+ years driving enterprise SaaS UX, multi-platform design systems, and user research. Proven track record increasing user task completion by 42%.",
          }),
          new Paragraph({
            text: "EXPERIENCE",
            heading: HeadingLevel.HEADING_1,
          }),
          new Paragraph({
            text: "Principal UX Designer at CloudWave Inc (2020 – Present)",
          }),
          new Paragraph({
            text: "• Spearheaded redesign of core analytics console, boosting customer NPS from +28 to +64.",
          }),
          new Paragraph({
            text: "• Established multi-brand design tokens reducing frontend handoff friction by 35%.",
          }),
          new Paragraph({
            text: "EDUCATION",
            heading: HeadingLevel.HEADING_1,
          }),
          new Paragraph({
            text: "B.S. in Human-Computer Interaction – University of Washington",
          }),
          new Paragraph({
            text: "SKILLS: Figma, User Research, Design Systems, Prototyping, Accessibility (WCAG 2.1 AA)",
          }),
        ],
      },
    ],
  });

  const buffer = await Packer.toBuffer(doc);
  fs.writeFileSync(path.join(fixturesDir, "valid-resume.docx"), buffer);
  console.log("valid-resume.docx generated successfully");
}

generateDocx();
