import fs from "fs";
import path from "path";

const BASE_URL = "http://localhost:3000";
const fixturesDir = path.join(process.cwd(), "test-fixtures");

async function testEdgeCases() {
  console.log("=== STARTING EDGE CASE & ERROR HANDLING TESTS ===");
  const results = [];

  // Helper for form data
  async function submitFile(filename, extraFields = {}) {
    const filePath = path.join(fixturesDir, filename);
    const fileBuffer = fs.readFileSync(filePath);
    const mime = filename.endsWith(".pdf")
      ? "application/pdf"
      : filename.endsWith(".docx")
      ? "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      : filename.endsWith(".png")
      ? "image/png"
      : "text/plain";

    const blob = new Blob([fileBuffer], { type: mime });
    const formData = new FormData();
    formData.append("file", blob, filename);
    for (const [k, v] of Object.entries(extraFields)) {
      formData.append(k, v);
    }

    const res = await fetch(`${BASE_URL}/api/review`, {
      method: "POST",
      body: formData,
    });
    const status = res.status;
    let data;
    try {
      data = await res.json();
    } catch {
      data = null;
    }
    return { status, data };
  }

  // Helper for JSON
  async function submitJson(payload) {
    const res = await fetch(`${BASE_URL}/api/review`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const status = res.status;
    let data;
    try {
      data = await res.json();
    } catch {
      data = null;
    }
    return { status, data };
  }

  // Test 1: Valid PDF
  const test1 = await submitFile("valid-resume.pdf");
  console.log(
    "1. Valid PDF upload:",
    test1.status === 200 && test1.data?.review ? "PASS" : "FAIL",
    `Score: ${test1.data?.review?.overallScore}`
  );
  results.push({ name: "Valid PDF Upload", pass: test1.status === 200 });

  // Test 2: Valid DOCX
  const test2 = await submitFile("valid-resume.docx", {
    targetRole: "Product Designer",
    experienceLevel: "Senior",
  });
  console.log(
    "2. Valid DOCX upload:",
    test2.status === 200 && test2.data?.review ? "PASS" : "FAIL",
    `Score: ${test2.data?.review?.overallScore}`
  );
  results.push({ name: "Valid DOCX Upload", pass: test2.status === 200 });

  // Test 3: Empty file (0 bytes)
  const test3 = await submitFile("empty-file.pdf");
  console.log(
    "3. Empty file (0 bytes):",
    test3.status === 400 && test3.data?.error?.includes("empty") ? "PASS" : "FAIL",
    `Message: "${test3.data?.error}"`
  );
  results.push({ name: "Empty file detection", pass: test3.status === 400 });

  // Test 4: Oversized file (> 5MB)
  const test4 = await submitFile("oversized-5.5mb.pdf");
  console.log(
    "4. Oversized file (> 5MB):",
    test4.status === 400 && test4.data?.error?.includes("5 MB") ? "PASS" : "FAIL",
    `Message: "${test4.data?.error}"`
  );
  results.push({ name: "Oversized file limit", pass: test4.status === 400 });

  // Test 5: Scanned / image-only PDF
  const test5 = await submitFile("scanned-image-only.pdf");
  console.log(
    "5. Scanned / image-only PDF:",
    test5.status === 400 &&
      (test5.data?.error?.includes("scanned") ||
        test5.data?.error?.includes("selectable text"))
      ? "PASS"
      : "FAIL",
    `Message: "${test5.data?.error}"`
  );
  results.push({ name: "Scanned PDF detection", pass: test5.status === 400 });

  // Test 6: Unsupported file type (.png)
  const test6 = await submitFile("unsupported-photo.png");
  console.log(
    "6. Unsupported file type (.png):",
    test6.status === 400 && test6.data?.error?.includes("Unsupported") ? "PASS" : "FAIL",
    `Message: "${test6.data?.error}"`
  );
  results.push({ name: "Unsupported file type", pass: test6.status === 400 });

  // Test 7: Very short resume (a few lines)
  const test7 = await submitJson({ resumeText: "John Doe\njohn@test.com" });
  console.log(
    "7. Very short resume text:",
    test7.status === 400 && test7.data?.error?.includes("complete resume") ? "PASS" : "FAIL",
    `Message: "${test7.data?.error}"`
  );
  results.push({ name: "Very short resume validation", pass: test7.status === 400 });

  // Test 8: Very long resume (4+ pages / ~2000 words)
  const longParagraph =
    "Engineered distributed microservices with Kafka, React, and Redis. Led cross-functional agile teams to deliver cloud migrations with 99.99% uptime. Managed continuous delivery pipelines and optimized database index performance for high-throughput queries. Mentored associate developers on test automation standards and design patterns.\n";
  const longResume = "ALEX CHEN RESUME\n" + longParagraph.repeat(60);
  const test8 = await submitJson({ resumeText: longResume });
  console.log(
    "8. Very long resume text (4+ pages):",
    test8.status === 200 && test8.data?.review ? "PASS" : "FAIL",
    `Estimated pages: ${test8.data?.meta?.estimatedPageCount}`
  );
  results.push({ name: "Very long resume handling", pass: test8.status === 200 });

  // Test 9: With vs Without Job Description
  const withJd = await submitJson({
    resumeText:
      "Alexander Chen\nSoftware Engineer with React, Next.js, and TypeScript.\nNimbus Cloud Technologies: Built enterprise dashboards for 40,000 users.\nEducation: BS in Computer Science.",
    jobDescription:
      "Looking for Senior Frontend Engineer with React, Next.js, and TypeScript experience.",
  });
  const withoutJd = await submitJson({
    resumeText:
      "Alexander Chen\nSoftware Engineer with React, Next.js, and TypeScript.\nNimbus Cloud Technologies: Built enterprise dashboards for 40,000 users.\nEducation: BS in Computer Science.",
  });
  console.log(
    "9a. With Job Description (jobMatch present):",
    withJd.status === 200 && withJd.data?.review?.jobMatch !== null ? "PASS" : "FAIL"
  );
  console.log(
    "9b. Without Job Description (jobMatch is null):",
    withoutJd.status === 200 && withoutJd.data?.review?.jobMatch === null ? "PASS" : "FAIL"
  );
  results.push({
    name: "Job Description conditional logic",
    pass:
      withJd.data?.review?.jobMatch !== null &&
      withoutJd.data?.review?.jobMatch === null,
  });

  // Test 10: All 4 experience levels
  const levels = ["Student", "Entry", "Mid", "Senior"];
  let allLevelsPass = true;
  for (const lvl of levels) {
    const res = await submitJson({
      resumeText:
        "Alexander Chen\nSoftware Engineer with React, Next.js, and TypeScript.\nNimbus Cloud Technologies: Built enterprise dashboards for 40,000 users.\nEducation: BS in Computer Science.",
      experienceLevel: lvl,
    });
    if (res.status !== 200 || res.data?.meta?.experienceLevel !== lvl) {
      allLevelsPass = false;
    }
  }
  console.log("10. All experience levels supported:", allLevelsPass ? "PASS" : "FAIL");
  results.push({ name: "Experience level matrix", pass: allLevelsPass });

  console.log("\n=== ALL TEST RESULTS ===");
  console.table(results);
}

testEdgeCases();
